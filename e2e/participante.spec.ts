// e2e/participante.spec.ts
import { expect, test } from "@playwright/test";
import { MODE_LABELS, questions } from "../src/constants/questions";
import { allRecommendations } from "../src/constants/recommendations";
import {
  ADMIN,
  CLAVE,
  DATOS_PERSONALES,
  ETIQUETA_DE_PUNTAJE,
  respuestaPara,
} from "./datos";
import { aceptarConsentimiento, esperarRuta } from "./pasos";

test("participante: registro, test y resultados", async ({ page }, testInfo) => {
  const email = `participante-${testInfo.project.name}@e2e.test`;

  // Registro con el código del administrador sembrado.
  await aceptarConsentimiento(page);
  await page.getByRole("link", { name: "Regístrate aquí" }).click();
  await page.getByLabel("Código de Invitación").fill(ADMIN.codigo);
  await page.getByLabel("Correo Electrónico").fill(email);
  await page.getByLabel("Contraseña", { exact: true }).fill(CLAVE);
  await page.getByLabel("Confirmar Contraseña").fill(CLAVE);
  await page.getByRole("button", { name: "Siguiente" }).click();

  await page.getByLabel("Nombres").fill(DATOS_PERSONALES.nombres);
  await page.getByLabel("Apellidos").fill(DATOS_PERSONALES.apellidos);
  await page.getByLabel("Edad").fill(String(DATOS_PERSONALES.edad));
  await page.getByLabel("Sexo").selectOption(DATOS_PERSONALES.sexo);
  await page.getByLabel("Universidad").fill(DATOS_PERSONALES.universidad);
  await page.getByLabel("Carrera").fill(DATOS_PERSONALES.carrera);
  await page.getByLabel("Ciclo").fill(DATOS_PERSONALES.ciclo);
  await page.getByLabel("Departamento").selectOption(DATOS_PERSONALES.departamento);
  await page.getByRole("button", { name: "Registrarse" }).click();

  // Los 26 ítems.
  await esperarRuta(page, "/dashboard/user");
  await page.getByRole("button", { name: "Iniciar Test" }).click();
  await esperarRuta(page, "/test");

  for (const [indice, pregunta] of questions.entries()) {
    await expect(
      page.getByRole("heading", { name: `${indice + 1}. ${pregunta.text}` })
    ).toBeVisible();
    await page
      .getByRole("radio", {
        name: ETIQUETA_DE_PUNTAJE[respuestaPara(pregunta.id)],
        exact: true,
      })
      .check();
    const esLaUltima = indice === questions.length - 1;
    await page
      .getByRole("button", { name: esLaUltima ? "Finalizar Test" : "Siguiente" })
      .click();
  }

  // Resultados. El dominio de sustancias sale ALTO con sus cuatro ítems en 4,
  // así que abre un plan con las cuatro recomendaciones de ese dominio.
  await esperarRuta(page, "/results");
  await expect(
    page.getByRole("heading", { name: "Resultados: conductas riesgosas" })
  ).toBeVisible();
  const filaSustancias = page.getByRole("row", {
    name: new RegExp(MODE_LABELS.sustancias),
  });
  await expect(filaSustancias).toContainText("16 / 16");
  await expect(filaSustancias).toContainText("ALTO");
  await expect(
    page.getByRole("heading", { name: "Orientaciones y recomendaciones a seguir" })
  ).toBeVisible();

  // El plan del ítem 1: el día 1, la espera hasta el día 2 —5 segundos en las
  // pruebas, por NEXT_PUBLIC_UNLOCK_DELAY_SECONDS en playwright.config.ts—, una
  // recarga a mitad para comprobar que el progreso se guarda, y el día 2.
  const plan = allRecommendations.sustancias[0];
  const [dia1, dia2] = plan.days;
  await page.getByRole("button", { name: "Seguir orientaciones" }).click();
  await expect(page.getByRole("heading", { name: plan.title })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Día 1 de 2" })).toBeVisible();

  const completarDia = async (actividades: typeof dia1.activities) => {
    for (const [i, actividad] of actividades.entries()) {
      if (actividad.title) {
        await expect(
          page.getByRole("heading", { name: actividad.title, exact: true })
        ).toBeVisible();
      }
      const esLaUltima = i === actividades.length - 1;
      await page
        .getByRole("button", {
          name: esLaUltima ? "Culminar Día" : "Marcar Actividad Completada",
        })
        .click();
    }
  };

  await completarDia(dia1.activities);
  await expect(
    page.getByText("Has completado todas las actividades del Día 1.")
  ).toBeVisible();

  await page.reload();
  await page.getByRole("button", { name: "Seguir orientaciones" }).click();
  await expect(page.getByRole("heading", { name: "Día 2 de 2" })).toBeVisible({
    timeout: 20_000,
  });
  await completarDia(dia2.activities);

  // Al cerrar el día 2 se abren las preguntas de retroalimentación.
  await expect(page.getByRole("heading", { name: "Retroalimentación" })).toBeVisible();
  for (const pregunta of plan.feedbackQuestions) {
    await page
      .locator(`input[name="${pregunta.key}"][value="true"]`)
      .check();
  }
  await page.getByRole("button", { name: "Enviar Retroalimentación" }).click();
  await expect(page.getByRole("heading", { name: "Retroalimentación" })).toHaveCount(0);

  // Quedan las otras tres recomendaciones del dominio: mientras haya
  // actividades pendientes no hay segundo intento.
  await page.goto("/dashboard/user");
  await expect(page.getByRole("button", { name: "Ver mis resultados" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Iniciar Test" })).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Realizar el test otra vez" })
  ).toHaveCount(0);

  // Un participante no entra en el panel del administrador.
  await page.goto("/dashboard/admin");
  await esperarRuta(page, "/dashboard/user");
});
