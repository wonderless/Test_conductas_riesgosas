// @vitest-environment jsdom
//
// Panel fijo "Tu programa de ítems" de la pantalla de resultados: el conteo
// de lo hecho y lo pendiente, el botón que lleva al siguiente ítem disponible
// y la lista desplegable.
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MODES, MODE_LABELS, modeQuestions, questions } from "@/constants/questions";
import type { Answers } from "@/lib/scoring";
import { catalogoDePrueba } from "@/test/catalogoDePrueba";
import { ResultsDisplay } from "./ResultsDisplay";

const simulado = vi.hoisted(() => ({
  userData: {} as Record<string, unknown>,
  updateDoc: vi.fn(async () => {}),
}));

vi.mock("@/constants/recommendations", async () => {
  const { catalogoDePrueba } = await import("@/test/catalogoDePrueba");
  return { allRecommendations: catalogoDePrueba() };
});
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("next/image", () => ({ default: () => null }));
vi.mock("@/lib/firebase/config", () => ({ db: {} }));
vi.mock("firebase/firestore", () => ({
  doc: () => ({}),
  getDoc: async () => ({ data: () => simulado.userData }),
  updateDoc: simulado.updateDoc,
}));
vi.mock("@/lib/celebracion", () => ({
  celebrarActividad: vi.fn(),
  celebrarDia: vi.fn(),
  celebrarFelicitacion: vi.fn(),
  celebrarMedalla: vi.fn(),
  celebrarRecomendacion: vi.fn(),
  celebrarPrograma: vi.fn(),
  celebrarRetroalimentacion: vi.fn(),
}));
vi.mock("@/lib/sonido", () => ({
  reproducirEfecto: vi.fn(async () => true),
  sonarCierre: vi.fn(async () => {}),
}));

// El dominio de autoagresión —el último de la pantalla— en ALTO, con sus
// cuatro ítems en 4: abre cuatro actividades. El resto, todo en 0. Se usa el
// último a propósito, para comprobar que el panel lleva a otro dominio.
const MODO = "autoagresion" as const;
const ANSWERS: Answers = Object.fromEntries(
  questions.map((q) => [q.id, modeQuestions[MODO].includes(q.id) ? 4 : 0])
);
const SIN_RIESGO: Answers = Object.fromEntries(questions.map((q) => [q.id, 0]));
const RECS = catalogoDePrueba()[MODO];

interface Progreso {
  currentDay: number;
  currentActivityIndex: number;
  completedActivities: number[];
  isCompleted: boolean;
  countdown: number | null;
  countdownStartTime: number | null;
}

const nueva = (): Progreso => ({
  currentDay: 1,
  currentActivityIndex: 0,
  completedActivities: [],
  isCompleted: false,
  countdown: null,
  countdownStartTime: null,
});
const hecha = (): Progreso => ({ ...nueva(), currentDay: 2, isCompleted: true });
// Día 1 culminado hace un minuto: el día 2 se abre dentro de casi 12 horas.
const enEspera = (): Progreso => ({
  ...nueva(),
  countdown: 43200,
  countdownStartTime: Date.now() - 60_000,
});

const participante = (
  progresos: Progreso[],
  extra: Record<string, unknown> = {}
) => ({
  answers: ANSWERS,
  testResults: { ya: "guardados" },
  lastTestDate: { toDate: () => new Date() },
  hasRetakenTest: false,
  recommendationProgress: {
    [MODO]: {
      currentQuestionIndex: 0,
      recommendationProgress: Object.fromEntries(
        RECS.map((rec, i) => [rec.id, progresos[i]])
      ),
    },
  },
  ...extra,
});

const montar = async () => {
  render(<ResultsDisplay userId="u1" />);
  await screen.findByText("Resultados: conductas riesgosas");
};

const indiceDelItem = (i: number) =>
  modeQuestions[MODO].indexOf(RECS[i].relatedQuestion);

// Con qué índice se guardó en Firestore el ítem visible del dominio.
const indicesGuardados = () =>
  simulado.updateDoc.mock.calls
    .map((llamada) => (llamada as unknown[])[1] as Record<string, unknown>)
    .map((datos) => datos[`recommendationProgress.${MODO}.currentQuestionIndex`])
    .filter((v) => v !== undefined);

const DOMINIO_VISIBLE = `Dominio ${MODES.length} de ${MODES.length}: ${MODE_LABELS[MODO]}`;

beforeEach(() => {
  simulado.updateDoc.mockReset();
  simulado.updateDoc.mockImplementation(async () => {});
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});

afterEach(cleanup);

// El panel está oculto por ahora (ver PANEL OCULTO en ResultsDisplay.tsx).
// Al volver a mostrarlo, cambie `describe.skip` por `describe`.
describe.skip("Panel 'Tu programa de ítems'", () => {
  it("el plan tiene las cuatro actividades del dominio en riesgo", () => {
    expect(RECS).toHaveLength(4);
  });

  it("cuenta las completadas y lista cada actividad con su estado", async () => {
    simulado.userData = participante([hecha(), enEspera(), nueva(), nueva()]);
    await montar();

    expect(screen.getByText("Tu programa de ítems")).toBeTruthy();
    expect(screen.getByText("1 de 4 ítems")).toBeTruthy();
    expect(screen.getByText("Te faltan 3 ítems.")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Ver todos mis ítems/ }));
    expect(screen.getByText("✓ Completada")).toBeTruthy();
    expect(screen.getByText(/⏳ Día 2 se abre a las/)).toBeTruthy();
    expect(screen.getAllByText("▶ Por empezar · Día 1 de 2")).toHaveLength(2);
  });

  it("'Continuar' lleva a la primera disponible, aunque esté en otro dominio", async () => {
    simulado.userData = participante([hecha(), enEspera(), nueva(), nueva()]);
    await montar();

    // Se arranca en el primer dominio, que no tiene actividades.
    expect(
      screen.getByText(`Dominio 1 de ${MODES.length}: ${MODE_LABELS.sustancias}`)
    ).toBeTruthy();

    fireEvent.click(
      screen.getByRole("button", { name: /Continuar con mis ítems/ })
    );

    expect(screen.getByText(DOMINIO_VISIBLE)).toBeTruthy();
    // Se salta la completada y la que está en espera.
    expect(indicesGuardados()).toEqual([indiceDelItem(2)]);
    expect(screen.getByRole("heading", { name: RECS[2].title })).toBeTruthy();
    await waitFor(() => expect(window.scrollTo).toHaveBeenCalled());
  });

  it("'Continuar' no reescribe el ítem si la actividad visible ya está disponible", async () => {
    simulado.userData = participante([nueva(), nueva(), nueva(), nueva()]);
    await montar();

    fireEvent.click(
      screen.getByRole("button", { name: /Continuar con mis ítems/ })
    );
    expect(screen.getByText(DOMINIO_VISIBLE)).toBeTruthy();
    expect(screen.getByRole("heading", { name: RECS[0].title })).toBeTruthy();
    expect(indicesGuardados()).toEqual([]);
  });

  it("una fila de la lista abre esa actividad y cierra la lista", async () => {
    simulado.userData = participante([nueva(), nueva(), nueva(), nueva()]);
    await montar();

    fireEvent.click(screen.getByRole("button", { name: /Ver todos mis ítems/ }));
    const lista = screen.getByRole("button", { name: /Ocultar la lista/ })
      .nextElementSibling as HTMLElement;
    const filas = within(lista).getAllByRole("listitem");
    expect(filas).toHaveLength(4);

    fireEvent.click(within(filas[3]).getByRole("button"));

    expect(indicesGuardados()).toEqual([indiceDelItem(3)]);
    expect(screen.getByText(DOMINIO_VISIBLE)).toBeTruthy();
    expect(screen.getByRole("heading", { name: RECS[3].title })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Ver todos mis ítems/ })).toBeTruthy();
  });

  it("con todo lo que queda en espera, dice a qué hora volver en vez del botón", async () => {
    simulado.userData = participante([hecha(), enEspera(), enEspera(), hecha()]);
    await montar();

    expect(screen.getByText(/Tu próximo ítem se abre a las/)).toBeTruthy();
    expect(
      screen.queryByRole("button", { name: /Continuar con mis ítems/ })
    ).toBeNull();
  });

  it("no aparece si ningún dominio salió en riesgo", async () => {
    simulado.userData = participante([], { answers: SIN_RIESGO });
    await montar();
    expect(screen.queryByText("Tu programa de ítems")).toBeNull();
  });

  it("no aparece con todas las actividades completadas", async () => {
    simulado.userData = participante([hecha(), hecha(), hecha(), hecha()]);
    await montar();
    expect(screen.queryByText("Tu programa de ítems")).toBeNull();
    expect(screen.getByRole("button", { name: "Realizar Test Otra Vez" })).toBeTruthy();
  });
});

describe("Orientaciones", () => {
  it("la tarjeta de un dominio con todo completado pasa de rojo a verde", async () => {
    simulado.userData = participante([hecha(), hecha(), hecha(), hecha()]);
    await montar();

    // En Orientaciones, la tarjeta del dominio terminado pasa de rojo a verde.
    const aviso = screen.getByText(/Completaste todas las actividades de este dominio/);
    const tarjeta = aviso.closest("li") as HTMLElement;
    expect(tarjeta.className).toContain("bg-green-100");
    expect(tarjeta.className).not.toContain("bg-red-50");
    expect(within(tarjeta).getByText(MODE_LABELS[MODO])).toBeTruthy();
  });
});
