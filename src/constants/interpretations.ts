// src/constants/interpretations.ts
//
// Interpretación psicológica de cada nivel de la Escala de conductas riesgosas.
//
// Fuente: "Recomendaciones - Conductas Riesgosas Revisado y aportes Dr.
// Grajeda" (Word), que da un texto por nivel para cada dominio. El texto va
// palabra por palabra: son las definiciones de los autores y el administrador
// las cita tal cual.
//
// Falta, porque el documento no la trae, la interpretación del total de
// conductas riesgosas: la pantalla muestra su puntaje y nivel sin texto debajo.
import type { Level } from "@/lib/scoring"
import type { Mode } from "@/constants/questions"

export interface Interpretation {
  // Nombre que el instrumento le da al nivel, cuando lo tiene.
  label?: string
  description: string
}

// Interpretación del total de conductas riesgosas (0–104).
export const TOTAL_INTERPRETATIONS: Partial<Record<Level, Interpretation>> = {}

// Interpretación de cada dominio por nivel.
export const MODE_INTERPRETATIONS: Partial<
  Record<Mode, Partial<Record<Level, Interpretation>>>
> = {
  sustancias: {
    BAJO: {
      description:
        "El evaluado mantiene límites protectores sólidos frente al consumo de alcohol, tabaco o sustancias psicoactivas, empleando estrategias de afrontamiento funcionales ante el estrés académico o social. Se recomienda sostener estas prácticas preventivas, reforzar sus redes de apoyo saludables y continuar priorizando actividades recreativas libres de sustancias.",
    },
    MEDIO: {
      description:
        "Se observa una tendencia ocasional a recurrir a sustancias psicoactivas o alcohol como vía de escape o socialización ante presiones universitarias. Se sugiere identificar las situaciones disparadoras (exámenes, frustraciones o presión de pares), establecer límites claros de consumo previo a eventos sociales y reemplazar el uso de sustancias por técnicas de regulación fisiológica o actividad física.",
    },
    ALTO: {
      description:
        "El evaluado presenta un patrón frecuente de consumo de riesgo que compromete su salud física, seguridad personal y desempeño académico. Para reducir estas conductas, deberá realizar las siguientes actividades durante los próximos días:",
    },
  },
  evitacionAcademica: {
    BAJO: {
      description:
        "El estudiante demuestra responsabilidad académica, compromiso ético y capacidad de autorregulación frente a las evaluaciones y trabajos grupales. Se recomienda mantener sus hábitos de planificación y continuar fortaleciendo sus estrategias de aprendizaje autónomo.",
    },
    MEDIO: {
      description:
        "Se evidencian episodios aislados de evitación, procrastinación o descuido ético ante la sobrecarga universitaria. Se aconseja dividir las tareas complejas en bloques manejables, establecer cronogramas semanales claros y comunicar oportunamente cualquier dificultad a sus docentes o equipos de trabajo",
    },
    ALTO: {
      description:
        "Existe un patrón marcado de evitación académica, incumplimiento y vulneración de normas éticas que pone en grave riesgo su permanencia universitaria. Para revertir estas conductas, deberá ejecutar las siguientes actividades:",
    },
  },
  saludSomatica: {
    BAJO: {
      description:
        "El evaluado mantiene rutinas saludables de alimentación, descanso, atención médica e interacción social presencial que protegen su equilibrio psicofisiológico. Se recomienda preservar estos hábitos de autocuidado incluso en semanas de alta demanda académica.",
    },
    MEDIO: {
      description:
        "Se detectan desajustes ocasionales en los horarios de sueño, alimentación o contacto social debido a exigencias universitarias o uso de pantallas. Se sugiere estructurar horarios fijos de comida y descanso, y no postergar consultas médicas ante malestares persistentes.",
    },
    ALTO: {
      description:
        "Existe una negligencia severa hacia las necesidades biológicas básicas y el autocuidado físico, aumentando el riesgo de agotamiento crónico y deterioro somático. Para revertir estas conductas, deberá realizar las siguientes actividades:",
    },
  },
  riesgosInterpersonales: {
    BAJO: {
      description:
        "El evaluado gestiona sus conflictos interpersonales de manera pacífica y mantiene criterios sólidos de autoprotección física, sexual y digital. Se recomienda conservar estas conductas de cuidado personal y límites saludables en sus relaciones.",
    },
    MEDIO: {
      description:
        "Se observan situaciones puntuales de vulnerabilidad interpersonal, digital o sexual que requieren mayor prevención. Se aconseja reforzar la comunicación asertiva para evitar escaladas de conflicto, utilizar siempre métodos de protección y aplicar filtros de seguridad en entornos digitales y festivos.",
    },
    ALTO: {
      description:
        "El evaluado se expone de forma recurrente a situaciones de alto peligro físico, violencia, vulnerabilidad sexual o exposición digital íntima. Para reducir estos riesgos, deberá ejecutar las siguientes actividades:",
    },
  },
  finanzas: {
    BAJO: {
      description:
        "El evaluado administra sus recursos económicos con planificación, prioriza sus gastos esenciales y evita el endeudamiento impulsivo. Se recomienda continuar llevando un presupuesto mensual y fomentar el hábito del ahorro preventivo.",
    },
    MEDIO: {
      description:
        "Se presentan episodios ocasionales de gastos impulsivos en ocio o desajuste presupuestario hacia fin de mes. Se sugiere registrar los gastos diarios en una aplicación o libreta, separar el dinero fijo al inicio del mes y establecer un tope semanal para entretenimiento.",
    },
    ALTO: {
      description:
        "Existe una grave desorganización financiera e impulsividad económica que compromete la continuidad de sus estudios, su alimentación y su estabilidad patrimonial. Para corregir estas conductas, deberá realizar las siguientes actividades:",
    },
  },
  autoagresion: {
    BAJO: {
      description:
        "El evaluado demuestra habilidades funcionales de regulación emocional y tolerancia a la frustración, afrontando las crisis académicas o personales sin recurrir a conductas autolesivas ni al aislamiento extremo. Se recomienda continuar fortaleciendo sus estrategias saludables de manejo del estrés, mantener una relación equilibrada con la alimentación y preservar la comunicación abierta con sus redes de apoyo.",
    },
    MEDIO: {
      description:
        "Se observan dificultades ocasionales para tolerar el malestar emocional intenso, manifestadas en episodios puntuales de aislamiento social, desregulación alimentaria o impulsos autodestructivos ante situaciones de alta frustración. Se sugiere aplicar técnicas breves de calma fisiológica y distracción saludable frente a emociones agudas, evitar el encierro prolongado y compartir lo que siente con personas de confianza antes de que el malestar escale.",
    },
    ALTO: {
      description:
        "Existe un patrón crítico de desregulación emocional e intolerancia al malestar que se expresa mediante conductas autoagresivas, ingesta riesgosa de medicamentos, aislamiento absoluto o purgas alimentarias, comprometiendo gravemente su integridad física y psicológica. Para contener estas conductas de inmediato y fortalecer su seguridad personal, deberá realizar las siguientes actividades durante los próximos días:",
    },
  },
}

export const interpretacionDeDominio = (
  mode: Mode,
  level: Level
): Interpretation | undefined => MODE_INTERPRETATIONS[mode]?.[level]

// Presenta las actividades de un dominio que abrió plan.
export const PLAN_INVITACION =
  "Con el propósito de reducir las conductas de riesgo de este dominio, se recomienda seguir con las siguientes actividades durante los próximos días."

// Se muestra al completar todas las actividades del primer intento, junto al
// botón para repetir el test al que invita. Texto provisional, a validar por el
// equipo cuando llegue el programa.
export const SPEECH_FINALIZACION: string[] = [
  "¡Felicidades! Has culminado el programa de actividades. El tiempo que le has dedicado demuestra un gran nivel de compromiso contigo mismo.",
  "Para poder revisar tu avance, te invitamos a completar nuevamente el test y obtener una nueva representación de tus resultados.",
  "¡Muchos éxitos!",
]
