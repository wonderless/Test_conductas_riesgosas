// src/constants/recommendations.ts
//
// Planes de actividades de la Escala de conductas riesgosas.
//
// Fuente: "Recomendaciones - Conductas Riesgosas Revisado y aportes Dr.
// Grajeda" (Word). El catálogo se generó a partir de ese documento y desde
// entonces se edita a mano. Reglas que hay que respetar al tocarlo:
//
//   · Una recomendación por ítem, en el dominio al que pertenece el ítem en
//     questions.ts, con `id` "recItemN" y `relatedQuestion` N.
//   · `title` es el enunciado del ítem tal como está en questions.ts. El
//     documento lo redacta en infinitivo ("Manejar vehículos…"); manda el
//     instrumento.
//   · El texto de cada ejercicio es el del documento, palabra por palabra: son
//     ejercicios clínicos y una paráfrasis los altera. El `title` de un
//     ejercicio es la etiqueta que el documento pone delante de los dos puntos
//     ("Ejercicio de reestructuración cognitiva: …"); los pocos ejercicios que
//     no traen etiqueta van sin título, en lugar de con uno inventado.
//   · Cada plan dura DOS días, con una espera de 12 horas entre ellos.
//   · Las claves de retroalimentación son "itemNQ1", "itemNQ2"…: identifican la
//     respuesta en Firestore y no pueden repetirse. El documento añade
//     "(SÍ / NO)" a cada pregunta; se quita porque la pantalla ya pone los
//     botones.
//
// A un participante solo se le abren los ítems que cumplen la regla de
// questions.ts (INTERVENTION_LEVEL e ITEM_INTERVENTION_MIN_SCORE).
import { questionText, type Mode } from "@/constants/questions"

export interface FeedbackQuestion {
  // Texto de la pregunta, que se responde SÍ / NO.
  question: string
  // Clave con la que se guarda la respuesta en Firestore.
  key: string
}

// El cuerpo de un ejercicio es una sucesión de párrafos y listas, porque en el
// documento original los hay intercalados: un párrafo que presenta, la lista de
// puntos y otro párrafo que cierra. Aplanarlo a una sola cadena perdía las
// viñetas y dejaba la pantalla plana.
export type ActivityBlock =
  | { tipo: "parrafo"; texto: string }
  | { tipo: "lista"; puntos: string[] }

// Imagen que acompaña a un ejercicio. Solo algunos la llevan. El archivo va en
// public/imagenes/actividades/. `width` y `height` son las medidas reales del
// archivo en píxeles: con ellas el navegador reserva el hueco con la
// proporción correcta antes de que cargue, y la imagen se muestra entera, sin
// recortes. `alt` la describe en una línea para quien usa lector de pantalla.
export interface ImagenDeActividad {
  src: string
  alt: string
  width: number
  height: number
}

export interface Activity {
  // Etiqueta del ejercicio en el documento. Opcional: unos pocos no la traen.
  title?: string
  cuerpo: ActivityBlock[]
  imagen?: ImagenDeActividad
}

export interface DayActivities {
  day: number
  activities: Activity[]
}

export interface RecommendationItem {
  id: string
  // Ítem del instrumento que abre esta recomendación.
  relatedQuestion: number
  // Enunciado de ese ítem, que es también el título del plan.
  title: string
  days: DayActivities[]
  feedbackQuestions: FeedbackQuestion[]
}

export const allRecommendations: Record<Mode, RecommendationItem[]> = {
  sustancias: [
    {
      id: "recItem1",
      relatedQuestion: 1,
      title: questionText(1),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de identificación de disparadores (Análisis funcional)",
              cuerpo: [{ tipo: "parrafo", texto: "Toma una hoja y escribe las tres situaciones universitarias recientes que te generaron mayor frustración (ej. una mala nota, discusión grupal). Al lado, anota qué sentiste y qué conducta de consumo realizaste. Reconocer el puente entre la emoción y el consumo es el primer paso para romperlo." }],
            },
            {
              title: "Ejercicio de parada fisiológica (Respiración 4-7-8)",
              cuerpo: [{ tipo: "parrafo", texto: "Cuando salgas de una mala experiencia académica y sientas el impulso de consumir, detente antes de dirigirte a comprar o reunirse a beber. Inhala por la nariz en 4 segundos, retén el aire 7 segundos y exhala lentamente por la boca en 8 segundos. Repite 4 ciclos para bajar la activación emocional aguda." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Identifica el pensamiento automático \"Necesito tomar algo para olvidar este mal día\" o \"Me lo merezco por todo el estrés\". Cierra los ojos y repite 5 veces con intervalos de 5 segundos: \"El alcohol o las sustancias no resuelven el problema académico; solo anestesian la emoción y empeoran mi rendimiento mañana\"." }],
            },
            {
              title: "Ejercicio de conducta alternativa incompatible",
              cuerpo: [{ tipo: "parrafo", texto: "Elabora una lista de 3 acciones inmediatas que puedas hacer tras un mal día en la universidad que sean incompatibles con el consumo (ej. ir a entrenar o correr 30 minutos, llamar a un familiar de confianza, ducharte con agua fría y ver una serie). Aplica una de ellas hoy mismo." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que identificar la emoción previa te ayuda a frenar el impulso de consumir tras un mal día?", key: "item1Q1" },
        { question: "¿Notaste que aplicar una actividad alternativa reduce la urgencia de recurrir al alcohol o sustancias?", key: "item1Q2" },
        { question: "¿Piensas que ahora eres más consciente de que consumir ante la frustración posterga la solución de tus problemas?", key: "item1Q3" },
      ],
    },
    {
      id: "recItem2",
      relatedQuestion: 2,
      title: questionText(2),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de planificación preventiva (Control de estímulos)",
              cuerpo: [{ tipo: "parrafo", texto: "Antes de asistir a cualquier reunión donde habrá consumo, define por escrito tu \"Plan de Retorno Seguro\". Si llevas vehículo, déjalo en casa o entrega las llaves a alguien sobrio antes de empezar. Configura en tu celular el acceso directo a aplicaciones de transporte seguro y guarda un fondo intocable para el pasaje de vuelta." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Desafía las creencias \"Yo controlo bien, aunque haya tomado un poco\" o \"No pasa nada, vive cerca\". Repite 5 veces en voz alta: \"Los reflejos se alteran desde el primer trago; subir a un vehículo con un conductor bajo efectos de sustancias pone en riesgo mi vida y la de otros\"." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de entrenamiento asertivo",
              cuerpo: [{ tipo: "parrafo", texto: "Practica frente al espejo una respuesta firme y breve para negarte a subir al auto de un amigo que ha bebido: \"Agradezco el aventón, pero hoy prefiero pedir un taxi por mi seguridad; nos vemos mañana\"." }],
            },
            {
              title: "Contrato conductual de seguridad",
              cuerpo: [{ tipo: "parrafo", texto: "Escribe en una nota de tu celular: \"En ninguna circunstancia conduciré ni subiré como pasajero si el conductor ha consumido alcohol o drogas, sin importar la distancia\". Léelo antes de salir de casa el fin de semana." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que definir tu transporte de regreso antes de salir reduce el riesgo de tomar decisiones impulsivas?", key: "item2Q1" },
        { question: "¿Notaste que tener una frase preparada facilita decir \"no\" a un conductor que ha consumido?", key: "item2Q2" },
        { question: "¿Piensas que ahora eres más consciente de las consecuencias irreversibles de conducir o viajar bajo efectos de sustancias?", key: "item2Q3" },
      ],
    },
    {
      id: "recItem3",
      relatedQuestion: 3,
      title: questionText(3),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de análisis de costo-beneficio",
              cuerpo: [{ tipo: "parrafo", texto: "En una hoja dividida en dos columnas, escribe los supuestos \"beneficios\" inmediatos de consumir la noche previa (ej. \"me relaja un rato\") y en la otra los costos reales al día siguiente (ej. \"bloqueo mental, fatiga, baja calificación, culpa\"). Observa el desequilibrio objetivo." }],
            },
            {
              title: "Ejercicio de control ambiental",
              cuerpo: [{ tipo: "parrafo", texto: "La noche previa a una evaluación, retira de tu habitación cualquier bebida alcohólica, cigarrillo o sustancia, y evita reunirte con compañeros que acostumbren \"estudiar tomando\" o celebrar antes de rendir el examen." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de auto-instrucciones",
              cuerpo: [{ tipo: "parrafo", texto: "Antes de iniciar tu repaso nocturno, escribe y repite 5 veces: \"Primero, repaso mis apuntes libres de sustancias; segundo, descanso mi mente para consolidar la memoria; tercero, rindo mi examen con lucidez y celebro después de entregar\"." }],
            },
            {
              title: "Protocolo de desconexión saludable",
              cuerpo: [{ tipo: "parrafo", texto: "Reemplaza el consumo nocturno por una infusión relajante (manzanilla o tilo) y 10 minutos de estiramiento suave 30 minutos antes de dormir para reducir la ansiedad pre-examen sin afectar tu arquitectura del sueño." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que posponer cualquier celebración o consumo para después del examen protege tu rendimiento académico?", key: "item3Q1" },
        { question: "¿Notaste que evaluar los costos reales de consumir antes de estudiar reduce el deseo de hacerlo?", key: "item3Q2" },
        { question: "¿Piensas que ahora eres más consciente de que las sustancias interfieren directamente con la memoria y la concentración?", key: "item3Q3" },
      ],
    },
    {
      id: "recItem4",
      relatedQuestion: 4,
      title: questionText(4),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de psicoeducación y registro",
              cuerpo: [{ tipo: "parrafo", texto: "Investiga y anota en tu cuaderno 3 efectos fisiológicos reales de mezclar depresores con estimulantes o fármacos (ej. ocultamiento de la intoxicación alcohólica, taquicardia severa, fallo hepático o respiratorio)." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Sustituye la creencia \"Con un energizante se me baja lo mareado y aguanto más\" por: \"Mezclar sustancias no anula sus efectos; solo engaña a mi cuerpo y multiplica el riesgo de una intoxicación grave\". Repítelo 5 veces con convicción." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de regla de exclusividad (Control conductual)",
              cuerpo: [{ tipo: "parrafo", texto: "Establece la regla estricta de \"una sola bebida no alcohólica intercalada\". Si consumes alguna bebida, intercala obligatoriamente un vaso grande de agua pura después de cada toma y prohíbete absolutamente combinarla con bebidas energéticas o medicamentos sin prescripción." }],
            },
            {
              title: "Señalización preventiva",
              cuerpo: [{ tipo: "parrafo", texto: "Si tomas algún medicamento regular, coloca una etiqueta visible en su caja que diga: \"No mezclar con alcohol ni energizantes\"." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que conocer los riesgos fisiológicos de mezclar sustancias te ayuda a evitar estas combinaciones?", key: "item4Q1" },
        { question: "¿Notaste que intercalar agua pura reduce la impulsividad al beber?", key: "item4Q2" },
        { question: "¿Piensas que ahora eres más consciente de que combinar energizantes o fármacos con alcohol es altamente peligroso?", key: "item4Q3" },
      ],
    },
  ],
  evitacionAcademica: [
    {
      id: "recItem5",
      relatedQuestion: 5,
      title: questionText(5),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de descomposición de tareas (Regla del 20%)",
              cuerpo: [{ tipo: "parrafo", texto: "Toma el trabajo pendiente más próximo y divídelo en 5 micro-tareas de 15 minutos cada una. Comprométete hoy a completar al menos el primer 20% (ej. portada, índice e introducción) para romper el bloqueo de la hoja en blanco." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Identifica el pensamiento perfeccionista o derrotista \"Si no lo hago perfecto, mejor no entrego nada\". Reemplázalo repitiendo 5 veces: \"Un avance estructurado y honesto siempre vale más que un cero; cada punto sumado construye mi aprobación\"." }],
            },
            {
              title: "Ejercicio de recompensa",
              cuerpo: [{ tipo: "parrafo", texto: "por cada acción que hagas cumpliendo una micro tarea piensas estoy logrando avanzar, esto es muy bueno, soy capaz de hacerlo. Al culminar toda la tarea detente y piensa “lo logré”, “fui capaz de hacerlo”. Consume algo que te guste y no sea dañino como una fruta, una golosina o un helado." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de simulación de examen (Auto-instrucciones)",
              cuerpo: [{ tipo: "parrafo", texto: "Frente a una pregunta difícil, escribe y practica esta secuencia: \"1. Leo todo el examen y marco lo que sí sé. 2. Respondo primero lo fácil para ganar confianza. 3. En las preguntas difíciles, escribo al menos los conceptos clave relacionados sin dejar espacios vacíos\"." }],
            },
            {
              title: "Contrato de entrega anticipada",
              cuerpo: [{ tipo: "parrafo", texto: "En una hoja en blanco escribe “me comprometo a entregar mi trabajo 12 horas antes del cierre oficial de la plataforma para revisar que el archivo esté completo y legible”. Firma debajo de este compromiso." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que dividir un trabajo en micro-tareas de 15 minutos te ayuda a superar el bloqueo inicial?", key: "item5Q1" },
        { question: "¿Notaste que responder primero lo que sabes, reduce la ansiedad de dejar un examen en blanco?", key: "item5Q2" },
        { question: "¿Piensas que ahora eres más consciente de que evitar la entrega solo agrava tu situación académica?", key: "item5Q3" },
      ],
    },
    {
      id: "recItem6",
      relatedQuestion: 6,
      title: questionText(6),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de exposición en imaginación",
              cuerpo: [{ tipo: "parrafo", texto: "Cierra los ojos durante 3 minutos e imagina el escenario que temes (olvidar una parte de la exposición o encontrar una pregunta difícil). Luego, visualízate respirando hondo, mirando las notas que has escrito previamente para que te sirvan de apoyo y hablando seguro y con calma frente al(la) profesor (a). Enfrentar mentalmente el miedo reduce la conducta de escape." }],
            },
            {
              title: "Ejercicio de encadenamiento hacia atrás",
              cuerpo: [{ tipo: "parrafo", texto: "Anota la hora exacta del examen o exposición. Resta el tiempo de traslado real más 20 minutos de margen de seguridad, y programa 3 alarmas consecutivas en tu celular para asegurar tu salida puntual." }],
            },
            {
              cuerpo: [{ tipo: "parrafo", texto: "Cuando te vengan imágenes de situaciones que podrían pasar dando un examen o exponiendo y te da miedo porque piensas que ello podría pasar, quédate con esa imagen y dale otro giro por ejemplo un giro cómico con otros personajes de la situación, de esta manera sustituye el miedo por situaciones cómicas del mismo escenario para que la mente suelte pensamientos catastróficos" }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Sustituye el pensamiento \"Como no estudié al 100%, mejor falto y veo cómo lo arreglo después\" por: \"Faltar garantiza el fracaso; presentarme me da la oportunidad de aprobar, aprender cómo es que evalúa el docente y mantener mi compromiso\". Repítelo 5 veces." }],
            },
            {
              title: "Compromiso social",
              cuerpo: [{ tipo: "parrafo", texto: "Escribe hoy a un compañero de clase o de grupo confirmando: \"Mañana nos vemos 50 minutos antes en el aula para repasar antes del examen/exposición\"." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que acordar llegar antes con un compañero te compromete a no faltar el día de la evaluación?", key: "item6Q1" },
        { question: "¿Notaste que preparar un margen de tiempo extra reduce la ansiedad del dia del examen?", key: "item6Q2" },
        { question: "¿Piensas que ahora eres más consciente de que faltar es una forma de evitación que perjudica tu historial académico y notas?", key: "item6Q3" },
      ],
    },
    {
      id: "recItem7",
      relatedQuestion: 7,
      title: questionText(7),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de técnica de parafraseo (Regla de lectura oculta)",
              cuerpo: [{ tipo: "parrafo", texto: "Lee un párrafo de una fuente académica, cierra el libro o minimiza la ventana, y escribe con tus propias palabras la idea principal que comprendiste. Luego, añade la cita del autor. Repite este ejercicio con 3 párrafos hoy." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Desafía la excusa \"Todos copian y nadie se da cuenta\" o \"No tengo tiempo para redactar\". Repite 5 veces: \"El plagio destruye mi credibilidad profesional; redactar con mis palabras desarrolla mi propio criterio y me protege de sanciones\"." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de auto-instrucciones para citar",
              cuerpo: [{ tipo: "parrafo", texto: "Antes de entregar cualquier trabajo escrito, aplica este checklist obligatorio: \"1. ¿He puesto entre comillas cualquier frase textual y la pagina de donde se extrajo? 2. ¿He incluido el apellido y año del autor o autores en cada idea tomada de una fuente? 3. ¿He escrito todo mi trabajo y no he copiado irresponsablemente textos de otros autores?\". He revisado que todo lo citado este en el formato correcto y además se encuentre en las referencias. He revisado cada referencia y comprobado que están citadas y además redactadas en el formato correcto exigido por el(la) docente (APA, Vancouver, etc.)" }],
            },
            {
              title: "Práctica de síntesis",
              cuerpo: [{ tipo: "parrafo", texto: "Toma un trabajo antiguo donde hayas copiado fragmentos y reescribe hoy mismo una página completa aplicando el parafraseo honesto." }],
            },
            {
              title: "Resumen con tus propias palabras",
              cuerpo: [{ tipo: "parrafo", texto: "lo que has entendido lo armas en un mapa conceptual con palabras claves haciendo esfuerzo por recodar conceptos, luego aquello explícaselo a alguien más en términos sencillos sin memorizar" }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que leer un párrafo y redactarlo sin mirar la fuente te ayuda a evitar el plagio?", key: "item7Q1" },
        { question: "¿Notaste que usar un checklist de citas y referencias te da mayor seguridad al entregar tus trabajos?", key: "item7Q2" },
        { question: "¿Piensas que ahora eres más consciente de las consecuencias académicas y éticas de presentar trabajo ajeno como propio?", key: "item7Q3" },
      ],
    },
    {
      id: "recItem8",
      relatedQuestion: 8,
      title: questionText(8),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de entrenamiento asertivo y comunicación temprana",
              cuerpo: [{ tipo: "parrafo", texto: "Si sientes que no puedes cumplir con tu parte, prohíbete desaparecer o dejar de responder mensajes. Redacta un mensaje honesto para tu grupo: \"Chicos, estoy teniendo dificultad con este punto; ¿podemos revisarlo 10 minutos hoy para reajustar mi parte y cumplir a tiempo?\"." }],
            },
            {
              title: "Ejercicio de contrato de roles",
              cuerpo: [{ tipo: "parrafo", texto: "Al iniciar un trabajo grupal, exige que se anote por escrito en el chat del grupo: nombre de cada integrante, tarea específica asignada y fecha límite interna (al menos 24 horas antes de la entrega final)." }],
            },
            {
              cuerpo: [{ tipo: "parrafo", texto: "Anotar en Google calendario las fechas de entregas y coloca horarios en la cual vas a trabajar" }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Cambia el pensamiento \"Ellos igual lo van a terminar para no desaprobar\" por: \"Mi responsabilidad profesional empieza en el aula; abandonar a mi equipo daña mi reputación y sobrecarga injustamente a mis compañeros\". Repítelo 5 veces." }],
            },
            {
              title: "Micro-entrega de avance",
              cuerpo: [{ tipo: "parrafo", texto: "Envía hoy al grupo un avance parcial de tu sección (aunque sea un esquema o borrador) para mantener activa tu vinculación y compromiso con el equipo." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que establecer acuerdos escritos desde el inicio evita que abandones el trabajo grupal?", key: "item8Q1" },
        { question: "¿Notaste que pedir ayuda a tiempo al equipo es más efectivo que desaparecer cuando te sientes abrumado?", key: "item8Q2" },
        { question: "¿Piensas que ahora eres más consciente del impacto negativo que tiene dejar tu carga a los demás?", key: "item8Q3" },
      ],
    },
  ],
  saludSomatica: [
    {
      id: "recItem9",
      relatedQuestion: 9,
      title: questionText(9),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de control de estímulos y planificación",
              cuerpo: [{ tipo: "parrafo", texto: "Programa 3 alarmas fijas en tu celular (Desayuno, Almuerzo y Cena) con tono distinto al de tus notificaciones, etiquetadas como \"Combustible obligatorio para mi cerebro\". Prepara la noche anterior un snack saludable (frutos secos, fruta o sándwich) y guárdalo en tu mochila para evitar ayunos prolongados fuera de casa." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Identifica la creencia \"No tengo tiempo para comer\" o \"Si como ahora me da sueño y pierdo el ritmo\". Repite 5 veces: \"Pasar más de 18 horas sin comer deteriora mi atención y daña mi organismo; hacer una pausa de 20 minutos para alimentarme mejora mi rendimiento\"." }],
            },
            {
              cuerpo: [{ tipo: "parrafo", texto: "Analizar las consecuencias a largo plazo de mantener ese ritmo frente a los beneficios a corto plazo y compara en vez de verlo como pérdida de tiempo lo reestructuras hacia el rendimiento que estas priorizando: Mi cerebro necesita glucosa y nutrientes para fijar lo que estoy estudiando; parar 15 minutos a comer es parte de mi preparación, no una pérdida de tiempo" }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de auto-instrucciones",
              cuerpo: [{ tipo: "parrafo", texto: "Al sonar tu alarma de comida, ejecuta esta secuencia: \"1. Guardo lo que estoy haciendo. 2. Me alejo de la pantalla o cuadernos. 3. Ingiero mis alimentos con calma durante al menos 15 minutos\"." }],
            },
            {
              title: "Relajación muscular breve",
              cuerpo: [{ tipo: "parrafo", texto: "Tensa y suelta los hombros, la mandíbula y el abdomen durante 30 segundos antes de comer para liberar la tensión acumulada por la postura de estudio." }],
            },
            {
              title: "Autorregistro alimentario",
              cuerpo: [{ tipo: "parrafo", texto: "Anota al final del día las horas exactas en las que ingeriste tus comidas y verifica que no haya transcurrido un lapso mayor a 5-6 horas entre ellas durante el día." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que llevar alimento en tu mochila evita que pases horas excesivas sin comer?", key: "item9Q1" },
        { question: "¿Notaste que respetar tus horarios de comida mantiene más estable tu nivel de energía y concentración?", key: "item9Q2" },
        { question: "¿Piensas que ahora eres más consciente de que el ayuno prolongado afecta tu salud física y mental?", key: "item9Q3" },
      ],
    },
    {
      id: "recItem10",
      relatedQuestion: 10,
      title: questionText(10),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de desconexión digital (Control de estímulos)",
              cuerpo: [{ tipo: "parrafo", texto: "Establece una \"hora de toque de queda digital\" 45 minutos antes de tu hora de dormir. Deja el celular o consola fuera de tu cama y activa el modo descanso en tus dispositivos para evitar maratones nocturnos de ocio o estudio improductivo. Lo ideal es que duermas entre las 10 y 11 de la noche." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Desafía el mito \"Amanecerme es la única forma de terminar\" o \"De noche rindo más\". Repite 5 veces: \"Estar despierto más de 24 horas equivale cognitivamente a estar ebrio; dormir consolidará lo que estudié y evitará que colapsé mañana\"." }],
            },
            {
              title: "Técnica de la \"Bajada de Cortina\" (Cierre cognitivo)",
              cuerpo: [{ tipo: "parrafo", texto: "Dedica 5 minutos a escribir en un papel lo que quedó pendiente para mañana y el primer paso exacto para retomarlo. Esto descarga la memoria de trabajo y evita que te quedes despierto por ansiedad de olvidar algo." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de planificación inversiva",
              cuerpo: [{ tipo: "parrafo", texto: "Para evitar amanecidas por tareas acumuladas, divide cualquier entrega próxima en bloques de 45 minutos distribuidos en los 3 días previos, fijando como regla innegociable apagar luces a la medianoche." }],
            },
            {
              title: "Protocolo de inducción al sueño",
              cuerpo: [{ tipo: "parrafo", texto: "Acuéstate a tu hora fijada y realiza 5 ciclos de respiración diafragmática lenta (4 segundos inhalar, 6 segundos exhalar) manteniendo los ojos cerrados sin revisar la hora." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que fijar una hora límite para apagar las pantallas te ayuda a evitar amanecidas?", key: "item10Q1" },
        { question: "¿Notaste que descansar adecuadamente te permite resolver tareas en menos tiempo al día siguiente?", key: "item10Q2" },
        { question: "¿Piensas que ahora eres más consciente del daño cognitivo y físico de pasar más de 24 horas sin dormir?", key: "item10Q3" },
      ],
    },
    {
      id: "recItem11",
      relatedQuestion: 11,
      title: questionText(11),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de inventario de recursos de salud (Control conductual)",
              cuerpo: [{ tipo: "parrafo", texto: "Investiga hoy mismo los horarios, ubicación y requisitos del servicio médico universitario (tópico o clínica universitaria) o del centro de salud más cercano a tu domicilio. Guarda el número o enlace de citas en tus favoritos." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Sustituye las creencias \"Ya se me va a pasar solo\", \"No tengo tiempo para ir al doctor\" o \"Me tomo cualquier pastilla y sigo\" por: \"El dolor persistente es una señal de alerta de mi cuerpo; atenderlo a tiempo evita complicaciones graves que sí detendrían mis estudios\". Repítelo 5 veces." }],
            },
            {
              title: "Debate de la falta de tiempo",
              cuerpo: [{ tipo: "parrafo", texto: "Si piensas \"No tengo tiempo para perder en una consulta\", reemplázalo por: \"Estar enfermo o con dolor reduce mi productividad al 50% todos los días. Invertir 2 horas hoy me devuelve días enteros de rendimiento\"." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de regla de los 3 días (Auto-instrucciones)",
              cuerpo: [{ tipo: "parrafo", texto: "Escribe en una nota visible: \"Si un dolor o malestar físico dura más de 72 horas, agendo obligatoriamente una consulta médica sin automedicarme\". Si actualmente tienes alguna molestia pendiente, saca tu cita hoy mismo." }],
            },
            {
              title: "Compromiso con red de apoyo",
              cuerpo: [{ tipo: "parrafo", texto: "Comunica a un familiar o amigo cercano si presentas algún síntoma persistente para que te acompañe o te recuerde acudir a evaluación profesional." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que tener identificados los servicios médicos de tu universidad facilita acudir a tiempo?", key: "item11Q1" },
        { question: "¿Notaste que postergar la atención médica por \"falta de tiempo\" puede agravar un problema de salud?", key: "item11Q2" },
        { question: "¿Piensas que ahora eres más consciente de la importancia de escuchar las señales físicas de tu cuerpo?", key: "item11Q3" },
      ],
    },
    {
      id: "recItem12",
      relatedQuestion: 12,
      title: questionText(12),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Apertura sensorial inmediata",
              cuerpo: [{ tipo: "parrafo", texto: "Apenas te levantes, abre completamente las cortinas o persianas y ventila la habitación durante 10 minutos. La luz natural regula el ritmo circadiano y reduce la sensación de letargo." }],
            },
            {
              title: "Ejercicio de activación conductual gradual",
              cuerpo: [{ tipo: "parrafo", texto: "Comprométete hoy a salir de tu habitación y de tu vivienda durante al menos 20 minutos a luz del día. Realiza una actividad sencilla que implique presencia física en un entorno social (ej. caminar por un parque, comprar en una tienda local o estudiar en la biblioteca)." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Identifica el pensamiento \"No tengo ganas de ver a nadie\" o \"Aquí encerrado estoy más cómodo\". Repite 5 veces: \"El aislamiento prolongado alimenta el desánimo y la desconexión; salir y tener contacto humano real oxigena mi mente y protege mi bienestar integral dándome salud\"." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de interacción presencial programada",
              cuerpo: [{ tipo: "parrafo", texto: "Contacta a un compañero, amigo o familiar y acuerda una actividad cara a cara breve (tomar un café, almorzar juntos o repasar un tema en la facultad)." }],
            },
            {
              title: "Regla de las 24 horas",
              cuerpo: [{ tipo: "parrafo", texto: "Establece como norma personal no pasar nunca un día completo encerrado en tu dormitorio; si no tienes clases, programa al menos una salida breve al aire libre cada tarde." }],
            },
            {
              cuerpo: [{ tipo: "parrafo", texto: "Durante esa salida (o en las áreas comunes si vives acompañado), realiza una interacción cara a cara mínima pero real: mira a los ojos, sonríe levemente y di \"Buenos días ¿qué tal?\" , a un vecino o a un familiar ." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que salir al aire libre, aunque sea 20 minutos mejora tu estado de ánimo?", key: "item12Q1" },
        { question: "¿Notaste que mantener interacciones cara a cara reduce la sensación de encierro o apatía?", key: "item12Q2" },
        { question: "¿Piensas que ahora eres más consciente de que el aislamiento prolongado es un factor de riesgo para tu salud mental?", key: "item12Q3" },
      ],
    },
  ],
  riesgosInterpersonales: [
    {
      id: "recItem13",
      relatedQuestion: 13,
      title: questionText(13),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de identificación de señales y control de estímulos",
              cuerpo: [{ tipo: "parrafo", texto: "Anota 3 situaciones, lugares o personas que son propensas a discusiones (alcohol, burlas, agresiones). Define para cada una tu “señal de alerta corporal” (puños apretados, voz elevada) y establece una regla de retirarse físicamente 10 minutos en cuanto logres identificarlo." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Cuestiona las creencias como “Si no respondo con golpes me verán débil” o “se lo merece”. Repite 5 veces: “Agredir físicamente me expone a lesiones, denuncias, sanciones e incluso la cárcel; retirarme a tiempo demuestra lo fuerte que soy y me protege”." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de asertividad",
              cuerpo: [{ tipo: "parrafo", texto: "Redacta y ensaya en voz alta las frases: “Me molesta que…, necesito que …, prefiero continuar esta conversación cuando estemos más calmados”. Puedes practicar frente a un espejo o con un amigo." }],
            },
            {
              title: "Ejercicio de auto-instrucciones y respiración",
              cuerpo: [{ tipo: "parrafo", texto: "Ante una discusión, ejecuta esta secuencia: “1. Noto mi señal de alerta. 2. Respiro 5 veces (4 segundos inhalar, 6 segundos exhalar). 3. Me alejo del conflicto. 4 retomo la conversación cuando mi cuerpo está en calma”." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que identificar tus señales corporales de alerta te ayuda a retirarte antes de que una discusión escale?", key: "item13Q1" },
        { question: "¿Notaste que expresar tu molestia con una frase asertiva reduce la tensión frente al otro?", key: "item13Q2" },
        { question: "¿Piensas que ahora eres más consciente de las consecuencias físicas y legales de agredir o ser agredido?", key: "item13Q3" },
      ],
    },
    {
      id: "recItem14",
      relatedQuestion: 14,
      title: questionText(14),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de control de estímulos y planificación",
              cuerpo: [{ tipo: "parrafo", texto: "Arma tu “kit de protección”, coloca preservativos en tu billetera o mochila y verifica la fecha de vencimiento. No dependas de que la otra persona los tenga; la protección es tu responsabilidad." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Identifica creencias como “cuando una pareja ocasional no pasa nada”, “Se pierde sensibilidad” o “si lo pido genero desconfianza”. Repite 5 veces: “Usar preservativos me protege de infecciones y embarazos no planificados”; “cuidarme es un acto de responsabilidad, no de desconfianza”." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de asertividad y toma de decisión previa",
              cuerpo: [{ tipo: "parrafo", texto: "Ensaya en voz alta la frase “Sin preservativo no hay relación sexual” y una respuesta ante la insistencia “mi decisión no cambia, usamos protección o me iré”. Define de antemano tu regla: si no hay método de barrera, la situación se detiene." }],
            },
            {
              title: "Ejercicio de salud preventiva",
              cuerpo: [{ tipo: "parrafo", texto: "Agenda una consulta o prueba de tamizaje de ITS/ VIH en un establecimiento de salud. Anota la fecha en tu calendario y 3 preguntas que le realizarías al profesional de salud." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que llevar contigo preservativos facilita que te protejas en situaciones de intimidad?", key: "item14Q1" },
        { question: "¿Notaste que ensayar tu frase de negociación te da más seguridad para sostener tu decisión?", key: "item14Q2" },
        { question: "¿Piensas que ahora eres más consciente de los riesgos de salud de las relaciones sexuales sin protección?", key: "item14Q3" },
      ],
    },
    {
      id: "recItem15",
      relatedQuestion: 15,
      title: questionText(15),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de verificación previa",
              cuerpo: [{ tipo: "parrafo", texto: "Antes de cualquier encuentro, exige una videollamada, revisa que el perfil tenga historial y contactos en común, comprueba que las fotos no sean de otra persona. Si se niega a verificarse, no hay encuentro." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Desafía las ideas “Se ve muy amable, no me haría daño” o “Si desconfío, lo voy a ofender”. Repite 5 veces: “Conocer a alguien por internet no garantiza su identidad ni sus intenciones; tomar precauciones es cuidarme”." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de plan de seguridad",
              cuerpo: [{ tipo: "parrafo", texto: "Fija como regla que el primer encuentro sea de día, en un lugar público y concurrido, con transporte propio. Comparte con una persona de confianza datos como el nombre, el perfil, lugar, hora y activa tu ubicación en tiempo real durante la cita." }],
            },
            {
              title: "Ejercicio de auto-instrucciones",
              cuerpo: [{ tipo: "parrafo", texto: "Antes de salir repite esta secuencia: “1. Aviso a mi contacto de confianza. 2. Verifico que el lugar sea público. 3. Si me siento incómodo(a) o presionado (a), me retiro del lugar de forma prudente”." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que verificar la identidad de una persona antes de verla reduce tu exposición a situaciones peligrosas?", key: "item15Q1" },
        { question: "¿Notaste que compartir tu ubicación y datos de la cita con alguien de confianza te da mayor seguridad?", key: "item15Q2" },
        { question: "¿Piensas que ahora eres más consciente de los riesgos de reunirte a solas con personas conocidas solo por internet?", key: "item15Q3" },
      ],
    },
    {
      id: "recItem16",
      relatedQuestion: 16,
      title: questionText(16),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de control de estímulos y regla de espera",
              cuerpo: [{ tipo: "parrafo", texto: "Aplica la “regla de las 24 horas” ninguna foto o video íntimo se envía sin meditarlo al menos un día. Desactiva la copia automática de tus fotos en la nube y revisa la privacidad de tus aplicaciones de mensajería." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Identifica creencias como “Es de confianza no lo difundirá”, “Es solo esta vez” o “todos lo hacen”. Repite 5 veces: “Una vez enviado, ya no controlo este contenido”; “compartir material íntimo mío o ajeno puede dañar mi reputación o la de otros”, y “difundir fotos de otros sin su consentimiento es un delito”." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de análisis de consecuencias y alternativas",
              cuerpo: [{ tipo: "parrafo", texto: "Escribe 3 consecuencias posibles de que ese contenido llegue a personas no deseadas como familia, docentes y compañeros. Luego define dos formas seguras de mantener la intimidad con tu pareja sin dejar registros digitales (conversaciones, encuentros, mensajes sin imágenes)." }],
            },
            {
              title: "Ejercicio de plan de acción ante filtraciones",
              cuerpo: [{ tipo: "parrafo", texto: "Anota los pasos a seguir si un contenido íntimo se difunde: guardar capturas como evidencia, reportar el contenido en la plataforma. bloquear el emisor y pedir apoyo a una persona de confianza o a una instancia de denuncia. Si recibes contenido de un tercero, no lo reenvíes ni lo almacenes." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que esperar 24 horas antes de enviar contenido íntimo te ayuda a tomar una mejor decisión?", key: "item16Q1" },
        { question: "¿Notaste que tener alternativas seguras para la intimidad reduce la necesidad de compartir imágenes?", key: "item16Q2" },
        { question: "¿Piensas que ahora eres más consciente de las consecuencias de difundir contenido íntimo propio o de otras personas?", key: "item16Q3" },
      ],
    },
    {
      id: "recItem17",
      relatedQuestion: 17,
      title: questionText(17),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de control de estímulos",
              cuerpo: [{ tipo: "parrafo", texto: "Adopta la regla “Mi bebida es de mi control”, pide o sírvete tú mismo, abre los envases personalmente, no dejes tu vaso sin vigilancia y si lo hiciste, deséchalo y pide uno nuevo. Designa a un amigo de confianza como un “compañero de cuidado” que permanecerá contigo durante la reunión." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Cuestiona las creencias como “Rechazar es de mala educación” o “Es una fiesta en la que no pasará nada”. Repite cinco veces: “Rechazar algo que no me sirvieron o abrieron frente a mí no es mala educación sino una decisión para mi seguridad”; “mucha gente ha sufrido violaciones, extirpación de órganos o incluso han muerto por consumir algo durante una reunion”." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de asertividad",
              cuerpo: [{ tipo: "parrafo", texto: "Ensaya en voz alta tres formas breves de rechazar: “No gracias, prefiero la mía”, “Estoy bien así” y “Ya tengo una bebida”. Practica sostener la negativa cordial sin dar mayores explicaciones." }],
            },
            {
              title: "Ejercicio de autoinstrucciones y plan de salida",
              cuerpo: [{ tipo: "parrafo", texto: "Acuerda con tu “compañero de cuidado” una señal discreta de aviso. Ante mareo repentino, sabor extraño o pérdida de control, ejecuta: “1. Dejo de consumir. 2. Aviso a mi compañero. 3. Me traslado a un lugar seguro y pido ayuda”." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que servirte y abrir tú mismo tus bebidas reduce la posibilidad de que las manipulen y te dopen?", key: "item17Q1" },
        { question: "¿Notaste que tener frases ensayadas para rechazar facilita decir “no” sin sentirte incómodo (a) o parecer maleducado (a)?", key: "item17Q2" },
        { question: "¿Piensas que ahora eres más consciente de los riesgos de aceptar bebidas o alimentos de desconocidos (as) en una reunión?", key: "item17Q3" },
      ],
    },
  ],
  finanzas: [
    {
      id: "recItem18",
      relatedQuestion: 18,
      title: questionText(18),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de separación física de fondos (Control de estímulos)",
              cuerpo: [{ tipo: "parrafo", texto: "Apenas recibas dinero destinado a estudios o alimentación, transfiérelo de inmediato a una cuenta separada sin tarjeta de débito vinculada a compras rápidas, o realiza el pago directo de la pensión/matrícula ese mismo día." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Identifica la creencia \"Luego veo cómo lo repongo\" o \"Si apuesto un poco lo duplico para pagar\". Repite 5 veces: \"El dinero de mi educación y comida es sagrado; usarlo en ocio o apuestas pone en riesgo mi bienestar y futuro profesional\"." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de presupuesto blindado",
              cuerpo: [{ tipo: "parrafo", texto: "En una hoja, divide tus ingresos mensuales en tres bloques estrictos: 1) Estudios y vivienda, 2) Alimentación y transporte, 3) Ocio (máximo 10%). Comprométete a no mover jamás dinero de los bloques 1 y 2 hacia el bloque 3." }],
            },
            {
              title: "Bloqueo de plataformas de apuesta",
              cuerpo: [{ tipo: "parrafo", texto: "Si utilizas aplicaciones o páginas de apuestas, cierra tu cuenta o activa la autoexclusión y elimina las aplicaciones de tu teléfono hoy mismo." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que pagar o apartar el dinero de estudios y comida el primer día evita que lo gastes impulsivamente?", key: "item18Q1" },
        { question: "¿Notaste que reconocer la trampa de \"recuperar dinero apostando\" protege tu economía?", key: "item18Q2" },
        { question: "¿Piensas que ahora eres más consciente de las consecuencias académicas de desviar tu presupuesto básico?", key: "item18Q3" },
      ],
    },
    {
      id: "recItem19",
      relatedQuestion: 19,
      title: questionText(19),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de inventario de deudas",
              cuerpo: [{ tipo: "parrafo", texto: "Anota en una hoja con exactitud cuánto debes actualmente y a quiénes (amigos, familiares o prestamistas), junto con los intereses o plazos. Mirar el monto total de forma objetiva frena la tendencia a seguir pidiendo prestado." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Desafía el pensamiento \"No me puedo perder esta fiesta, luego pago\" o \"Pedir prestado es normal\". “los prestamistas me pueden dañar si no les pago”. Repite 5 veces: \"Si no tengo dinero en efectivo para salir hoy, significa que no puedo costearlo; endeudarme por ocio hipoteca mi tranquilidad\"." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de entrenamiento asertivo",
              cuerpo: [{ tipo: "parrafo", texto: "Practica frente al espejo una respuesta tranquila y sin vergüenza para rechazar salidas cuando no tienes presupuesto: \"Gracias por invitar, pero este fin de semana estoy ajustando mis gastos; nos vemos en la universidad\"." }],
            },
            {
              title: "Alternativas de ocio gratuito",
              cuerpo: [{ tipo: "parrafo", texto: "Haz una lista de 4 actividades recreativas de costo cero (ej. deporte en campus, maratón de películas en casa, caminata en grupo) para proponer a tus amigos en lugar de fiestas costosas." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que rechazar con naturalidad una invitación cuando no tienes presupuesto te evita pedir dinero prestado?", key: "item19Q1" },
        { question: "¿Notaste que proponer planes gratuitos te permite socializar sin endeudarte?", key: "item19Q2" },
        { question: "¿Piensas que ahora eres más consciente del riesgo personal y relacional de recurrir a prestamistas o amigos para fiestas?", key: "item19Q3" },
      ],
    },
    {
      id: "recItem20",
      relatedQuestion: 20,
      title: questionText(20),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de dosificación semanal (Técnica de los 4 sobres)",
              cuerpo: [{ tipo: "parrafo", texto: "Divide el dinero disponible para tus gastos variables del mes en 4 partes exactamente iguales (Semana 1, Semana 2, Semana 3 y Semana 4). Guarda las semanas 2, 3 y 4 en sobres separados o cuentas distintas, dejando accesible únicamente el monto de la semana en curso." }],
            },
            {
              title: "Ejercicio de registro diario",
              cuerpo: [{ tipo: "parrafo", texto: "Durante los próximos 7 días, anota cada gasto que realices (incluso los pequeños como cafés, snacks o pasajes) en una nota de tu celular antes de dormir." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Sustituye la idea \"Ahora que tengo plata aprovecho y compro todo lo que quiero\" por: \"El mes tiene 30 días, no 7; administrar mi dinero por semanas me garantiza tranquilidad hasta fin de mes\". Repítelo 5 veces." }],
            },
            {
              title: "Regla de espera de 24 horas",
              cuerpo: [{ tipo: "parrafo", texto: "Antes de realizar cualquier compra no esencial que supere el 10% de tu presupuesto semanal, espera 24 horas obligatorias para evaluar si realmente lo necesitas." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que dividir tu dinero mensual en 4 asignaciones semanales evita que te quedes sin fondos rápidamente?", key: "item20Q1" },
        { question: "¿Notaste que anotar tus gastos diarios te hace más consciente de en qué se va tu dinero?", key: "item20Q2" },
        { question: "¿Piensas que ahora eres más consciente de la importancia de planificar tus gastos para todo el mes?", key: "item20Q3" },
      ],
    },
    {
      id: "recItem21",
      relatedQuestion: 21,
      title: questionText(21),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de fricción conductual (Control de estímulos)",
              cuerpo: [{ tipo: "parrafo", texto: "Elimina tus tarjetas de crédito guardadas en aplicaciones de compras rápidas, delivery o tiendas online. Guarda la tarjeta física en un lugar de difícil acceso en tu casa (no en tu billetera) y desinstala las aplicaciones de préstamos rápidos de tu celular." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Desafía la ilusión \"El crédito es dinero extra\" o \"Ya veré de dónde saco para la cuota\". Repite 5 veces: \"Una tarjeta o app de crédito no es una extensión de mi sueldo; comprar sin tener ingresos para pagar es fabricar una crisis futura\"; “usar las tarjetas de crédito solo enriquecen a los dueños y a mí me harán más pobre”; “los costos del producto que comprare con mi tarjeta de crédito serán mayores que el costo real, eso es un robo y no permitiré que me roben”" }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de cálculo de costo real",
              cuerpo: [{ tipo: "parrafo", texto: "Toma una compra reciente hecha a crédito y calcula cuánto terminarás pagando en total sumando intereses y comisiones. Escribe esa cifra en grande para visualizar el costo real de la impulsividad." }],
            },
            {
              title: "Plan de congelamiento",
              cuerpo: [{ tipo: "parrafo", texto: "Declara un \"mes de cero deudas nuevas\", comprometiéndote a pagar únicamente con efectivo o débito disponible hasta estabilizar tus cuentas." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que borrar tus tarjetas de las apps y dejarlas fuera de tu billetera frena las compras impulsivas?", key: "item21Q1" },
        { question: "¿Notaste que calcular los intereses reales te ayuda a valorar mejor tu dinero?", key: "item21Q2" },
        { question: "¿Piensas que ahora eres más consciente de que usar crédito sin ingresos genera un sobreendeudamiento grave?", key: "item21Q3" },
      ],
    },
    {
      id: "recItem22",
      relatedQuestion: 22,
      title: questionText(22),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de inventario de herramientas vitales",
              cuerpo: [{ tipo: "parrafo", texto: "Haz una lista de tus herramientas indispensables para estudiar y trabajar (laptop, celular, libros técnicos). Escribe al lado de cada una cuánto tiempo y dinero te costaría reponerla y qué pasaría con tu ciclo universitario si la pierdes." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Sustituye el pensamiento \"Solo lo empeño por unos días y luego lo saco\" por: \"Mis herramientas de estudio son mi patrimonio productivo; sacrificarlas por entretenimiento o deudas de ocio compromete mi carrera\". Repítelo 5 veces." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de transparencia y apoyo familiar",
              cuerpo: [{ tipo: "parrafo", texto: "Si tienes algún objeto actualmente empeñado o una deuda urgente, habla hoy mismo con un familiar de confianza para buscar un plan de rescate ordenado en lugar de seguir perdiendo patrimonio." }],
            },
            {
              title: "Compromiso de intangibilidad",
              cuerpo: [{ tipo: "parrafo", texto: "Escribe en una tarjeta dentro de la funda de tu laptop o cuaderno: \"Herramienta de estudio intransferible: prohibido vender, empeñar o garantizar por gastos de ocio\"." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que reconocer el valor productivo de tus herramientas de estudio evita que las pongas en riesgo?", key: "item22Q1" },
        { question: "¿Notaste que pedir orientación familiar ante una deuda es más saludable que empeñar tus pertenencias?", key: "item22Q2" },
        { question: "¿Piensas que ahora eres más consciente del impacto que tiene perder tus materiales académicos por gastos de ocio?", key: "item22Q3" },
      ],
    },
  ],
  autoagresion: [
    {
      id: "recItem23",
      relatedQuestion: 23,
      title: questionText(23),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de protocolo de seguridad ambiental (Control de estímulos)",
              cuerpo: [{ tipo: "parrafo", texto: "Retira de inmediato de tu habitación o alcance directo cualquier objeto cortante o elemento que hayas utilizado o podría ser usado para lastimarte, entregándolos a un familiar de confianza o guardándolos bajo llave lejos de tu espacio diario." }],
            },
            {
              title: "Ejercicio de sustitución sensorial intensa (Técnica TIP)",
              cuerpo: [{ tipo: "parrafo", texto: "Cuando sientas una emoción abrumadora y el impulso de lastimarte, aplica un estímulo físico intenso pero seguro para \"reiniciar\" tu sistema nervioso: sostén un cubo de hielo en la mano hasta que se derrita, sumerge el rostro en agua muy fría durante 15 segundos, muerde un limón o realiza ejercicios físicos." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de reestructuración cognitiva y compasiva",
              cuerpo: [{ tipo: "parrafo", texto: "Identifica el pensamiento \"Lastimarme es la única forma de aliviar lo que siento\". Repite 5 veces: \"El dolor físico no resuelve el dolor emocional; merezco cuidarme y existen formas seguras de atravesar esta emoción sin hacerme daño\"." }],
            },
            {
              title: "Activación de red profesional",
              cuerpo: [{ tipo: "parrafo", texto: "Agenda hoy mismo una cita en el servicio de psicología, tutoría o bienestar universitario de tu escuela, facultad, universidad, instituto o colegio, o comunícate con la línea de orientación psicológica o de salud mental de tu país" }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que aplicar estímulos sensoriales fríos (como el hielo) ayuda a frenar el impulso de lastimarte en momentos de crisis?", key: "item23Q1" },
        { question: "¿Notaste que alejar los objetos de riesgo de tu habitación te brinda mayor protección?", key: "item23Q2" },
        { question: "¿Piensas que ahora eres más consciente de la importancia de buscar acompañamiento profesional para regular el dolor emocional?", key: "item23Q3" },
      ],
    },
    {
      id: "recItem24",
      relatedQuestion: 24,
      title: questionText(24),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de resguardo farmacológico (Control de estímulos)",
              cuerpo: [{ tipo: "parrafo", texto: "Entrega hoy mismo tus medicamentos a un familiar o persona de confianza para que te administre únicamente las dosis diarias prescritas, evitando tener frascos o blísteres completos en tu dormitorio." }],
            },
            {
              title: "Ejercicio de tarjeta de crisis (Plan de acción inmediata)",
              cuerpo: [{ tipo: "parrafo", texto: "Escribe en una tarjeta física y en el fondo de pantalla de tu celular 3 números de emergencia (un familiar cercano, un amigo de confianza y la línea nacional de atención en crisis/salud mental) bajo el título: \"Antes de tomar cualquier decisión impulsiva, llamo a uno de estos números\". Ojo mucha gente se ha salvado gracias al llamado oportuno de un familiar o amigo." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Sustituye la idea \"Quiero apagar mi mente y dejar de sentir\" por: \"Esta crisis emocional es intensa pero temporal; alterar mi conciencia o dañar mi cuerpo no es la salida, pedir ayuda sí lo es\". Repítelo 5 veces." }],
            },
            {
              title: "Compromiso de atención médica/psicológica",
              cuerpo: [{ tipo: "parrafo", texto: "Comunica lo ocurrido a un profesional de la salud o familiar hoy mismo para ajustar tu tratamiento y recibir contención directa." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que delegar el control de tus medicamentos a alguien de confianza reduce el riesgo de ingesta impulsiva?", key: "item24Q1" },
        { question: "¿Notaste que tener a la mano una tarjeta con teléfonos de emergencia facilita pedir ayuda en un momento crítico?", key: "item24Q2" },
        { question: "¿Piensas que ahora eres más consciente de que el malestar emocional puede tratarse de forma segura con apoyo profesional?", key: "item24Q3" },
      ],
    },
    {
      id: "recItem25",
      relatedQuestion: 25,
      title: questionText(25),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de \"Mensaje Puente\" (Comunicación mínima)",
              cuerpo: [{ tipo: "parrafo", texto: "Si sientes necesidad de espacio tras una frustración, prohíbete bloquear contactos o desaparecer sin avisar. Prepara hoy un mensaje predeterminado para enviarlo en esos momentos: \"Tuve un día difícil y necesito unas horas para calmarme, pero estoy bien; te escribo más tarde\"." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Desafía el pensamiento \"Nadie me entiende, mejor me cierro completamente\" o \"Soy una carga si cuento mis problemas\". Repite 5 veces: \"Pedir un espacio breve es sano, pero bloquear a quienes me quieren me deja indefenso; mantener un hilo de contacto protege mi bienestar\"." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de desbloqueo y reconexión",
              cuerpo: [{ tipo: "parrafo", texto: "Revisa tu teléfono hoy y desbloquea a los familiares o amigos cercanos que hayas bloqueado recientemente. Envía un saludo breve a uno de ellos para restablecer el canal de comunicación." }],
            },
            {
              title: "Acuerdo de contacto seguro",
              cuerpo: [{ tipo: "parrafo", texto: "Elige a una persona de máxima confianza y acuerda con ella que, si alguna vez te sientes frustrado, puedes enviarle un emoji específico para que sepa que necesitas compañía o simplemente que te escuche sin juzgarte." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que enviar un mensaje breve avisando que necesitas calma evita preocupaciones innecesarias y el aislamiento total?", key: "item25Q1" },
        { question: "¿Notaste que mantener abierto al menos un canal con alguien de confianza reduce la sensación de soledad?", key: "item25Q2" },
        { question: "¿Piensas que ahora eres más consciente de que tus redes de apoyo son un recurso protector frente a la frustración?", key: "item25Q3" },
      ],
    },
    {
      id: "recItem26",
      relatedQuestion: 26,
      title: questionText(26),
      days: [
        {
          day: 1,
          activities: [
            {
              title: "Ejercicio de pausa post-ingesta (Retraso de respuesta)",
              cuerpo: [{ tipo: "parrafo", texto: "Después de cada comida principal, comprométete a no ingresar al baño durante los siguientes 45 minutos. Permanece acompañado en un espacio común (sala, comedor o con amigos) realizando una actividad tranquila (conversar, leer o ver un programa) para atravesar el pico de ansiedad post-comida." }],
            },
            {
              title: "Ejercicio de reestructuración cognitiva",
              cuerpo: [{ tipo: "parrafo", texto: "Identifica la creencia \"Si vomito compenso lo que comí y controlo mi cuerpo\". Repite 5 veces: \"Provocarme el vómito no controla mi peso de forma saludable; destruye mi esófago, mis dientes y desequilibra mi corazón. Nutrirme es cuidar mi vida\"." }],
            },
          ],
        },
        {
          day: 2,
          activities: [
            {
              title: "Ejercicio de alimentación consciente y acompañada",
              cuerpo: [{ tipo: "parrafo", texto: "Planifica hoy al menos dos comidas en compañía de familiares o amigos en un entorno tranquilo, evitando comer a escondidas o frente a pantallas que desconecten tu percepción de saciedad." }],
            },
            {
              title: "Búsqueda de atención especializada",
              cuerpo: [{ tipo: "parrafo", texto: "Agenda hoy mismo una consulta con el área de psicología y nutrición de bienestar universitario para abordar la relación con la comida y la imagen corporal de manera profesional y sin juicios." }],
            },
          ],
        },
      ],
      feedbackQuestions: [
        { question: "¿Crees que permanecer acompañado durante 45 minutos después de comer ayuda a frenar el impulso de purga?", key: "item26Q1" },
        { question: "¿Notaste que conocer los daños físicos reales del vómito provocado reduce la idea de que es un método válido de control?", key: "item26Q2" },
        { question: "¿Piensas que ahora eres más consciente de la necesidad de recibir apoyo profesional para cuidar tu salud alimentaria?", key: "item26Q3" },
      ],
    },
  ],
}
