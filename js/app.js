// ============================================================
// BANCO DE PREGUNTAS sobre el PDF de Flexibilidad (ADM)
// Tipos: opcion-multiple, verdadero-falso, completar, respuesta-corta
// ============================================================
// Fragmentos del PDF por temas (apartados 1-6). Se enlazan desde cada pregunta.
const fragmentosPdf = {
    "1-DEFINICION": {
        titulo: "1. Definición de Flexibilidad",
        subtitulo: "Apartado 1 del temario",
        texto: `"Capacidad de mover el cuerpo o algunas de sus partes con <mark>gran amplitud y sin producir daño</mark>".

Se incluye en el calentamiento y vuelta a la calma o puede dedicarse una sesión completa a estiramientos, muy frecuente tras una sesión de entrenamiento intenso.`
    },
    "2-COMPONENTES": {
        titulo: "2. Componentes de la Flexibilidad",
        subtitulo: "Apartado 2 del temario",
        texto: `▪ <mark>Movilidad articular</mark>: capacidad de ejecución de movimientos de una articulación con máxima amplitud. Una articulación está formada, principalmente, por <mark>segmentos óseos (huesos), tendones y ligamentos</mark>.

▪ <mark>Elasticidad muscular</mark>: es la capacidad que poseen los músculos para elongarse y posteriormente volver a su estado original. Los esguinces y roturas musculares se producen porque el ligamento o músculo no vuelven a su estado original.

Flexibilidad = movilidad articular + elasticidad muscular`
    },
    "3-FACTORES": {
        titulo: "3. Factores que mejoran o limitan la Flexibilidad",
        subtitulo: "Apartado 3 del temario",
        texto: `▪ <mark>Edad</mark>: las personas con la edad van perdiendo flexibilidad. Desde el nacimiento y en los primeros años de vida es cuando se posee la mayor flexibilidad.

▪ <mark>Sexo</mark>: las mujeres son más flexibles que los hombres debido a su menor masa muscular.

▪ <mark>Hora del día</mark>: por la mañana la flexibilidad es bastante reducida, hacia el mediodía las condiciones mejoran.

▪ <mark>Temperatura ambiente</mark>: cuanto menor es la temperatura exterior, menor es el grado de flexibilidad. En los días de frío, los calentamientos deben ser más largos.

▪ <mark>Fatiga</mark>: el cansancio general y local generan un aumento de la tensión muscular. La realización de estiramientos favorecerá los procesos de recuperación.

▪ <mark>Actividad del individuo</mark>: una actividad baja implica disminución de la flexibilidad.`
    },
    "4-TIPOS": {
        titulo: "4. Tipos de Flexibilidad",
        subtitulo: "Apartado 4 del temario",
        texto: `Según la cantidad de movimiento implicada:

▪ <mark>Flexibilidad estática</mark>: ejercicios que persiguen una mejora de la elongación muscular. Se realizan sin movimiento en la articulación, manteniendo el estiramiento un tiempo determinado.

▪ <mark>Flexibilidad dinámica</mark>: ejercicios cuyo fin es mejorar la movilidad articular. Se realiza con movilizaciones articulares, alternando fases de acortamiento muscular con fases de estiramiento de corta duración. Al llegar a la posición final se sigue insistiendo, en ocasiones rebotando, lo que aumenta el riesgo de lesión si no se hace con control.

Según el tipo de fuerza responsable del movimiento:

▪ <mark>Flexibilidad pasiva</mark>: ejercicio que se realiza con la colaboración de otra persona, la utilización de medios materiales o la fuerza de gravedad.

▪ <mark>Flexibilidad activa</mark>: el individuo posee un total control del movimiento y no existe ayuda externa.`
    },
    "5-METODOS": {
        titulo: "5. Métodos de entrenamiento de la Flexibilidad estática",
        subtitulo: "Apartado 5 del temario",
        texto: `<mark>5.1. Stretching de Bob Anderson</mark>:
Consiste en mantener una tensión moderada sobre el músculo sin producir dolor. Mantener la posición durante 6"-90" (segundos), aproximadamente 20".

<mark>5.2. FNP (Facilitación Neuromuscular Propioceptiva)</mark>:
Consiste en realizar:
1. Estiramiento del músculo deseado.
2. Contracción del músculo (poner "duro" el músculo, hacer fuerza, sin moverlo) durante 6"-20".
3. Relajación durante 2"-3".
4. Estiramiento del músculo 6"-20" (normalmente con la ayuda de un compañero).`
    },
    "6-BENEFICIOS": {
        titulo: "6. Beneficios de la Flexibilidad",
        subtitulo: "Apartado 6 del temario",
        texto: `▪ <mark>Aumenta la extensión o amplitud del movimiento</mark>.
▪ <mark>Mejora la coordinación</mark>.
▪ <mark>Previene lesiones</mark>. Ayudará a tener ligamentos más flexibles, menos contracturas…
▪ <mark>Fortalece la musculatura</mark> de la articulación y proporciona mayor estabilidad.
▪ <mark>Facilita la circulación</mark>.
▪ <mark>Alivia los síntomas de estrés</mark> (reduce la tensión muscular) y ayuda a relajar la mente.`
    },
    "7-EJERCICIOS": {
        titulo: "7. Ejercicios prácticos de Flexibilidad estática",
        subtitulo: "Apartado 7 del temario (indicaciones generales)",
        texto: `Indicaciones generales:

● <mark>Alcanzar la posición idónea sin dolor y mantener 20 ó 30 segundos</mark>.
● <mark>No hacer rebotes</mark>, si no sabes controlarlos.
● Los músculos deben estar relajados y tu respiración normal.
● La posición debe ser estable y no hacer equilibrios, sobre todo si se está cansado/a.
● <mark>Siempre hay que trabajar los dos lados del cuerpo</mark>.
● <mark>Hay que ir alternando las diversas zonas musculares</mark>.

Ejemplos de estiramientos clásicos:
• Aductores → sentado, plantas de los pies juntas, empujando rodillas al suelo.
• Isquiotibiales → pierna extendida, tronco hacia la pierna.
• Lumbares y glúteos → tumbado boca arriba abrazando rodillas al pecho.
• Gemelo → pierna atrasada contra la pared, talón en el suelo.
• Cuádriceps → de pie, llevar talón al glúteo.
• Pectoral / bíceps → con apoyo en una pared (pasivo).
• Abdominales y dorsales → colgado de una barra (pasivo, fdg).`
    }
};

let bancoPreguntas = [
    // ----- DEFINICIÓN -----
    {
        tipo: "opcion-multiple",
        tema: "Definición",
        referencia: "1-DEFINICION",
        enunciado: "¿Cuál es la definición correcta de flexibilidad?",
        opciones: [
            "Capacidad de mover el cuerpo o algunas de sus partes con gran amplitud y sin producir daño",
            "Capacidad de generar la mayor fuerza posible en el menor tiempo",
            "Capacidad de mantener una postura durante un tiempo prolongado",
            "Capacidad de resistir el cansancio durante un esfuerzo"
        ],
        correcta: 0,
        explicacion: "La flexibilidad se define como la capacidad de mover el cuerpo o algunas de sus partes con gran amplitud y sin producir daño."
    },
    {
        tipo: "verdadero-falso",
        tema: "Definición",
        referencia: "1-DEFINICION",
        enunciado: "Los ejercicios de flexibilidad sólo se realizan en sesiones independientes, nunca en el calentamiento o la vuelta a la calma.",
        correcta: false,
        explicacion: "Falso. Se incluye tanto en el calentamiento como en la vuelta a la calma, y también puede dedicarse una sesión completa a estiramientos."
    },
    // ----- COMPONENTES -----
    {
        tipo: "opcion-multiple",
        tema: "Componentes",
        referencia: "2-COMPONENTES",
        enunciado: "La flexibilidad es el resultado de la suma de dos componentes. ¿Cuáles son?",
        opciones: [
            "Fuerza muscular + resistencia aeróbica",
            "Movilidad articular + elasticidad muscular",
            "Velocidad + coordinación",
            "Equilibrio + agilidad"
        ],
        correcta: 1,
        explicacion: "Flexibilidad = movilidad articular + elasticidad muscular."
    },
    {
        tipo: "completar",
        tema: "Componentes",
        referencia: "2-COMPONENTES",
        enunciado: "La ____ es la capacidad de ejecución de movimientos de una articulación con máxima amplitud.",
        respuestasValidas: ["movilidad articular", "movilidad-articular"],
        explicacion: "La movilidad articular es la capacidad de ejecución de movimientos de una articulación con máxima amplitud."
    },
    {
        tipo: "completar",
        tema: "Componentes",
        referencia: "2-COMPONENTES",
        enunciado: "La ____ es la capacidad que poseen los músculos para elongarse y posteriormente volver a su estado original.",
        respuestasValidas: ["elasticidad muscular", "elasticidad-muscular"],
        explicacion: "La elasticidad muscular es la capacidad de los músculos para elongarse y volver a su estado original."
    },
    {
        tipo: "verdadero-falso",
        tema: "Componentes",
        referencia: "2-COMPONENTES",
        enunciado: "Los esguinces y roturas musculares se producen porque el ligamento o músculo no vuelven a su estado original.",
        correcta: true,
        explicacion: "Verdadero. Esa es justamente la causa que recoge el temario."
    },
    {
        tipo: "respuesta-corta",
        tema: "Componentes",
        referencia: "2-COMPONENTES",
        enunciado: "¿Qué tres elementos forman, principalmente, una articulación?",
        respuestasValidas: ["huesos tendones ligamentos", "segmentos óseos tendones ligamentos", "huesos, tendones y ligamentos", "segmentos oseos tendones y ligamentos"],
        palabrasClave: ["hueso", "tendon", "ligament"],
        explicacion: "Una articulación está formada principalmente por segmentos óseos (huesos), tendones y ligamentos."
    },
    // ----- FACTORES -----
    {
        tipo: "opcion-multiple",
        tema: "Factores",
        referencia: "3-FACTORES",
        enunciado: "¿En qué momento de la vida se posee la mayor flexibilidad?",
        opciones: [
            "En la adolescencia",
            "En la edad adulta tras entrenarla",
            "Desde el nacimiento y en los primeros años de vida",
            "Hacia los 40 años, con la maduración muscular"
        ],
        correcta: 2,
        explicacion: "Desde el nacimiento y en los primeros años de vida es cuando se posee la mayor flexibilidad."
    },
    {
        tipo: "verdadero-falso",
        tema: "Factores",
        referencia: "3-FACTORES",
        enunciado: "Las mujeres son más flexibles que los hombres debido a su menor masa muscular.",
        correcta: true,
        explicacion: "Verdadero, según el temario."
    },
    {
        tipo: "opcion-multiple",
        tema: "Factores",
        referencia: "3-FACTORES",
        enunciado: "¿Cómo afecta la temperatura ambiente a la flexibilidad?",
        opciones: [
            "No la afecta en absoluto",
            "Cuanto menor es la temperatura, mayor es la flexibilidad",
            "Cuanto menor es la temperatura, menor es la flexibilidad",
            "Sólo la afecta en deportistas de alto nivel"
        ],
        correcta: 2,
        explicacion: "Cuanto menor es la temperatura exterior, menor es el grado de flexibilidad. Por eso en días fríos los calentamientos deben ser más largos."
    },
    {
        tipo: "opcion-multiple",
        tema: "Factores",
        referencia: "3-FACTORES",
        enunciado: "Respecto a la hora del día y la flexibilidad, ¿qué afirmación es correcta?",
        opciones: [
            "Por la mañana la flexibilidad es máxima",
            "Por la mañana la flexibilidad es bastante reducida; mejora hacia el mediodía",
            "La hora del día no influye",
            "Por la noche la flexibilidad es la más baja del día"
        ],
        correcta: 1,
        explicacion: "Por la mañana la flexibilidad es bastante reducida; hacia el mediodía las condiciones mejoran."
    },
    {
        tipo: "verdadero-falso",
        tema: "Factores",
        referencia: "3-FACTORES",
        enunciado: "Realizar estiramientos tras la fatiga favorece los procesos de recuperación.",
        correcta: true,
        explicacion: "Verdadero. El cansancio aumenta la tensión muscular y los estiramientos favorecen la recuperación."
    },
    {
        tipo: "respuesta-corta",
        tema: "Factores",
        referencia: "3-FACTORES",
        enunciado: "Cita al menos tres factores que mejoran o limitan la flexibilidad.",
        respuestasValidas: [],
        palabrasClave: ["edad", "sexo", "hora", "temperatura", "fatiga", "actividad"],
        minimoClaves: 3,
        explicacion: "Los factores recogidos son: edad, sexo, hora del día, temperatura ambiente, fatiga y actividad del individuo."
    },
    // ----- TIPOS DE FLEXIBILIDAD -----
    {
        tipo: "opcion-multiple",
        tema: "Tipos",
        referencia: "4-TIPOS",
        enunciado: "Según la cantidad de movimiento implicada, la flexibilidad puede ser:",
        opciones: [
            "Activa o pasiva",
            "Estática o dinámica",
            "Lenta o rápida",
            "Voluntaria o involuntaria"
        ],
        correcta: 1,
        explicacion: "Según la cantidad de movimiento implicada, la flexibilidad puede ser estática o dinámica."
    },
    {
        tipo: "opcion-multiple",
        tema: "Tipos",
        referencia: "4-TIPOS",
        enunciado: "Según el tipo de fuerza responsable del movimiento, la flexibilidad puede ser:",
        opciones: [
            "Estática o dinámica",
            "Voluntaria o refleja",
            "Pasiva o activa",
            "Larga o corta"
        ],
        correcta: 2,
        explicacion: "Según la fuerza responsable del movimiento, la flexibilidad es pasiva o activa."
    },
    {
        tipo: "verdadero-falso",
        tema: "Tipos",
        referencia: "4-TIPOS",
        enunciado: "La flexibilidad estática se realiza sin movimiento en la articulación, manteniendo el estiramiento un tiempo determinado.",
        correcta: true,
        explicacion: "Verdadero. La estática busca mejorar la elongación muscular sin movimiento articular."
    },
    {
        tipo: "verdadero-falso",
        tema: "Tipos",
        referencia: "4-TIPOS",
        enunciado: "La flexibilidad dinámica se hace con movilizaciones articulares y, al llegar a la posición final, no se debe insistir nunca para evitar lesiones.",
        correcta: false,
        explicacion: "Falso. En la dinámica, al llegar a la posición final, sí se sigue insistiendo, en ocasiones rebotando, aunque eso aumenta el riesgo de lesión si no se controla."
    },
    {
        tipo: "completar",
        tema: "Tipos",
        referencia: "4-TIPOS",
        enunciado: "La flexibilidad ____ se realiza con la colaboración de otra persona, medios materiales o la fuerza de gravedad.",
        respuestasValidas: ["pasiva"],
        explicacion: "En la flexibilidad pasiva existe una ayuda externa (compañero, material o gravedad)."
    },
    {
        tipo: "completar",
        tema: "Tipos",
        referencia: "4-TIPOS",
        enunciado: "En la flexibilidad ____ el individuo posee un total control del movimiento y no existe ayuda externa.",
        respuestasValidas: ["activa"],
        explicacion: "En la flexibilidad activa no hay ayuda externa."
    },
    {
        tipo: "opcion-multiple",
        tema: "Tipos",
        referencia: "4-TIPOS",
        enunciado: "¿Qué tipo de flexibilidad busca mejorar principalmente la elongación muscular?",
        opciones: [
            "Dinámica",
            "Estática",
            "Balística",
            "Refleja"
        ],
        correcta: 1,
        explicacion: "La flexibilidad estática persigue una mejora de la elongación muscular."
    },
    // ----- MÉTODOS DE ENTRENAMIENTO -----
    {
        tipo: "opcion-multiple",
        tema: "Métodos",
        referencia: "5-METODOS",
        enunciado: "¿En qué consiste el Stretching de Bob Anderson?",
        opciones: [
            "Realizar rebotes en la posición final del estiramiento",
            "Mantener una tensión moderada sobre el músculo, sin producir dolor, durante 6\"-90\" (unos 20\")",
            "Contraer y relajar el músculo de forma alterna",
            "Estirar sólo con ayuda de un compañero"
        ],
        correcta: 1,
        explicacion: "El Stretching de Bob Anderson consiste en mantener una tensión moderada sin dolor durante 6\"-90\", aproximadamente 20\"."
    },
    {
        tipo: "completar",
        tema: "Métodos",
        referencia: "5-METODOS",
        enunciado: "Las siglas FNP significan Facilitación Neuromuscular ____.",
        respuestasValidas: ["propioceptiva"],
        explicacion: "FNP = Facilitación Neuromuscular Propioceptiva."
    },
    {
        tipo: "respuesta-corta",
        tema: "Métodos",
        referencia: "5-METODOS",
        enunciado: "Indica en orden los 4 pasos básicos del método FNP.",
        respuestasValidas: [],
        palabrasClave: ["estira", "contrac", "relaj", "estira"],
        minimoClaves: 3,
        explicacion: "1) Estiramiento del músculo. 2) Contracción del músculo (6\"-20\"). 3) Relajación (2\"-3\"). 4) Estiramiento del músculo (6\"-20\")."
    },
    {
        tipo: "opcion-multiple",
        tema: "Métodos",
        referencia: "5-METODOS",
        enunciado: "En el método FNP, ¿cuánto tiempo se mantiene la fase de contracción del músculo?",
        opciones: [
            "1-2 segundos",
            "2-3 segundos",
            "6-20 segundos",
            "60-90 segundos"
        ],
        correcta: 2,
        explicacion: "La fase de contracción del músculo dura 6\"-20\"."
    },
    {
        tipo: "opcion-multiple",
        tema: "Métodos",
        referencia: "5-METODOS",
        enunciado: "En el método FNP, ¿cuánto dura la fase de relajación?",
        opciones: [
            "2-3 segundos",
            "6-20 segundos",
            "20-30 segundos",
            "60 segundos"
        ],
        correcta: 0,
        explicacion: "La fase de relajación dura 2\"-3\"."
    },
    // ----- BENEFICIOS -----
    {
        tipo: "respuesta-corta",
        tema: "Beneficios",
        referencia: "6-BENEFICIOS",
        enunciado: "Cita al menos tres beneficios de trabajar la flexibilidad.",
        respuestasValidas: [],
        palabrasClave: ["amplitud", "coordin", "lesion", "estabilidad", "circulacion", "estres", "muscul"],
        minimoClaves: 3,
        explicacion: "Beneficios: aumenta la amplitud de movimiento, mejora la coordinación, previene lesiones, fortalece la musculatura y da estabilidad articular, facilita la circulación y alivia el estrés."
    },
    {
        tipo: "verdadero-falso",
        tema: "Beneficios",
        referencia: "6-BENEFICIOS",
        enunciado: "Trabajar la flexibilidad ayuda a relajar la mente y reducir la tensión muscular.",
        correcta: true,
        explicacion: "Verdadero. Alivia los síntomas de estrés y ayuda a relajar la mente."
    },
    {
        tipo: "opcion-multiple",
        tema: "Beneficios",
        referencia: "6-BENEFICIOS",
        enunciado: "¿Cuál de los siguientes NO es un beneficio recogido en el temario sobre la flexibilidad?",
        opciones: [
            "Mejora la coordinación",
            "Aumenta de forma directa la fuerza máxima de las piernas",
            "Previene lesiones",
            "Facilita la circulación"
        ],
        correcta: 1,
        explicacion: "Aunque la flexibilidad fortalece la musculatura de la articulación, el temario no la presenta como un método para aumentar directamente la fuerza máxima."
    },
    // ----- EJERCICIOS PRÁCTICOS -----
    {
        tipo: "opcion-multiple",
        tema: "Ejercicios",
        referencia: "7-EJERCICIOS",
        enunciado: "Según las indicaciones del temario, ¿cuánto tiempo se debe mantener cada estiramiento estático?",
        opciones: [
            "5 segundos",
            "10 segundos",
            "20 o 30 segundos",
            "1 minuto y medio"
        ],
        correcta: 2,
        explicacion: "El temario indica alcanzar la posición sin dolor y mantenerla 20 o 30 segundos."
    },
    {
        tipo: "verdadero-falso",
        tema: "Ejercicios",
        referencia: "7-EJERCICIOS",
        enunciado: "Para una correcta sesión de estiramientos, hay que trabajar solamente el lado dominante del cuerpo.",
        correcta: false,
        explicacion: "Falso. Siempre hay que trabajar los dos lados del cuerpo."
    },
    {
        tipo: "verdadero-falso",
        tema: "Ejercicios",
        referencia: "7-EJERCICIOS",
        enunciado: "Durante los estiramientos los músculos deben estar relajados y la respiración debe ser normal.",
        correcta: true,
        explicacion: "Verdadero. Es una de las recomendaciones básicas del temario."
    },
    {
        tipo: "opcion-multiple",
        tema: "Ejercicios",
        referencia: "7-EJERCICIOS",
        enunciado: "El gesto de empujar contra una pared con la pierna atrasada, manteniendo el talón en el suelo, estira principalmente:",
        opciones: [
            "El cuádriceps",
            "El gemelo de la pierna atrasada",
            "El bíceps femoral de la pierna adelantada",
            "El glúteo"
        ],
        correcta: 1,
        explicacion: "Es el estiramiento clásico de gemelo (pierna atrasada) contra la pared."
    },
    {
        tipo: "opcion-multiple",
        tema: "Ejercicios",
        referencia: "7-EJERCICIOS",
        enunciado: "Sentado en el suelo con las plantas de los pies juntas y empujando las rodillas hacia el suelo, ¿qué grupo muscular estiramos principalmente?",
        opciones: [
            "Cuádriceps",
            "Aductores",
            "Gemelos",
            "Dorsales"
        ],
        correcta: 1,
        explicacion: "La postura de \"mariposa\" sentado estira principalmente los aductores."
    },
    {
        tipo: "completar",
        tema: "Ejercicios",
        referencia: "4-TIPOS",
        enunciado: "Un estiramiento que se apoya en un muro y aprovecha la fuerza de la gravedad se considera flexibilidad ____.",
        respuestasValidas: ["pasiva"],
        explicacion: "Cualquier estiramiento con ayuda externa (muro, gravedad, compañero, banda) se considera pasivo."
    },
    {
        tipo: "verdadero-falso",
        tema: "Ejercicios",
        referencia: "7-EJERCICIOS",
        enunciado: "Es recomendable hacer rebotes con fuerza durante los estiramientos aunque no se sepa controlarlos.",
        correcta: false,
        explicacion: "Falso. El temario indica expresamente: \"No hacer rebotes, si no sabes controlarlos\"."
    },
    {
        tipo: "opcion-multiple",
        tema: "Ejercicios",
        referencia: "7-EJERCICIOS",
        enunciado: "Tumbado boca arriba abrazando las rodillas hacia el pecho, ¿qué zona se estira sobre todo?",
        opciones: [
            "Pectorales y bíceps",
            "Cuádriceps",
            "Lumbares y glúteos",
            "Gemelos"
        ],
        correcta: 2,
        explicacion: "Esa postura estira la zona lumbar y los glúteos."
    },
    {
        tipo: "opcion-multiple",
        tema: "Ejercicios",
        referencia: "4-TIPOS",
        enunciado: "Si una persona se cuelga de una barra dejando caer su peso, ¿qué tipo de flexibilidad está practicando?",
        opciones: [
            "Activa estática",
            "Pasiva (usa la fuerza de la gravedad)",
            "Activa dinámica",
            "FNP"
        ],
        correcta: 1,
        explicacion: "Colgarse de una barra es un estiramiento pasivo (usa la fuerza de gravedad)."
    },
    {
        tipo: "verdadero-falso",
        tema: "Ejercicios",
        referencia: "7-EJERCICIOS",
        enunciado: "Durante un estiramiento es preferible buscar el dolor intenso para conseguir mayor amplitud.",
        correcta: false,
        explicacion: "Falso. Hay que alcanzar la posición idónea SIN dolor."
    },
    {
        tipo: "respuesta-corta",
        tema: "Ejercicios",
        referencia: "7-EJERCICIOS",
        enunciado: "¿Qué hay que hacer entre las distintas zonas musculares al planificar una sesión de estiramientos?",
        respuestasValidas: ["alternar", "ir alternando", "alternarlas", "alternarlos", "alternar las zonas", "alternar zonas musculares"],
        palabrasClave: ["altern"],
        explicacion: "Hay que ir alternando las diversas zonas musculares."
    },
    // ===== PREGUNTAS ADICIONALES =====
    // ----- DEFINICIÓN -----
    {
        tipo: "completar",
        tema: "Definición",
        referencia: "1-DEFINICION",
        enunciado: "Flexibilidad es la capacidad de mover el cuerpo con gran amplitud y sin producir ____.",
        respuestasValidas: ["daño", "dano", "dañó"],
        explicacion: "La definición exacta termina diciendo \"sin producir daño\"."
    },
    {
        tipo: "verdadero-falso",
        tema: "Definición",
        referencia: "1-DEFINICION",
        enunciado: "Después de un entrenamiento intenso es frecuente dedicar una sesión completa a estiramientos.",
        correcta: true,
        explicacion: "Verdadero. Es una práctica habitual recogida en el temario."
    },
    {
        tipo: "opcion-multiple",
        tema: "Definición",
        referencia: "1-DEFINICION",
        enunciado: "¿En qué dos momentos típicos de una sesión de actividad física se incluyen ejercicios de flexibilidad?",
        opciones: [
            "Solo durante la parte principal",
            "Calentamiento y vuelta a la calma",
            "Únicamente en sesiones de competición",
            "Antes y durante la comida"
        ],
        correcta: 1,
        explicacion: "Se incluyen tanto en el calentamiento como en la vuelta a la calma."
    },
    // ----- COMPONENTES -----
    {
        tipo: "verdadero-falso",
        tema: "Componentes",
        referencia: "2-COMPONENTES",
        enunciado: "La movilidad articular y la elasticidad muscular son componentes independientes que no se combinan.",
        correcta: false,
        explicacion: "Falso. La flexibilidad es precisamente la suma de movilidad articular + elasticidad muscular."
    },
    {
        tipo: "opcion-multiple",
        tema: "Componentes",
        referencia: "2-COMPONENTES",
        enunciado: "¿Qué describe mejor la elasticidad muscular?",
        opciones: [
            "Capacidad del músculo de generar máxima fuerza",
            "Capacidad del músculo de elongarse y volver a su estado original",
            "Capacidad de las articulaciones de moverse con amplitud",
            "Capacidad del músculo de mantenerse contraído mucho tiempo"
        ],
        correcta: 1,
        explicacion: "La elasticidad muscular es la capacidad de elongarse y volver al estado original."
    },
    {
        tipo: "completar",
        tema: "Componentes",
        referencia: "2-COMPONENTES",
        enunciado: "Los segmentos óseos de una articulación son, en otras palabras, los ____.",
        respuestasValidas: ["huesos", "hueso"],
        explicacion: "Los segmentos óseos son los huesos que forman la articulación."
    },
    {
        tipo: "opcion-multiple",
        tema: "Componentes",
        referencia: "2-COMPONENTES",
        enunciado: "Cuando un músculo se desgarra y no recupera su forma original, ¿qué componente de la flexibilidad ha fallado?",
        opciones: [
            "La movilidad articular",
            "La elasticidad muscular",
            "La coordinación neuromuscular",
            "La fuerza explosiva"
        ],
        correcta: 1,
        explicacion: "Las roturas musculares se producen porque el músculo no recupera su estado original — fallo de elasticidad muscular."
    },
    // ----- FACTORES -----
    {
        tipo: "opcion-multiple",
        tema: "Factores",
        referencia: "3-FACTORES",
        enunciado: "¿Por qué con la edad se va perdiendo flexibilidad?",
        opciones: [
            "Por aumento de la grasa corporal exclusivamente",
            "Por adquirir mayor masa muscular y rigidez articular",
            "Porque los huesos se vuelven más largos",
            "Por descenso de la temperatura corporal"
        ],
        correcta: 1,
        explicacion: "Con los años se adquiere mayor masa muscular y rigidez articular, lo que reduce la amplitud de movimiento."
    },
    {
        tipo: "verdadero-falso",
        tema: "Factores",
        referencia: "3-FACTORES",
        enunciado: "La pérdida de flexibilidad con la edad es igual en todas las personas, independientemente de su actividad física.",
        correcta: false,
        explicacion: "Falso. El descenso es más pronunciado dependiendo de la actividad física del individuo."
    },
    {
        tipo: "completar",
        tema: "Factores",
        referencia: "3-FACTORES",
        enunciado: "La fatiga, ya sea general o local, genera un aumento de la ____ muscular.",
        respuestasValidas: ["tensión", "tension"],
        explicacion: "El cansancio aumenta la tensión muscular."
    },
    {
        tipo: "opcion-multiple",
        tema: "Factores",
        referencia: "3-FACTORES",
        enunciado: "Si entrenas a primera hora de la mañana, ¿qué precaución especial debes tomar?",
        opciones: [
            "Reducir el calentamiento a la mitad",
            "Hacer un calentamiento más largo y cuidadoso de lo habitual",
            "Eliminar los estiramientos por completo",
            "Realizar sólo flexibilidad dinámica con rebotes"
        ],
        correcta: 1,
        explicacion: "Por la mañana la flexibilidad es reducida, así que el calentamiento debe ser más largo y cuidadoso."
    },
    {
        tipo: "verdadero-falso",
        tema: "Factores",
        referencia: "3-FACTORES",
        enunciado: "Una persona sedentaria suele tener menos flexibilidad que una persona físicamente activa.",
        correcta: true,
        explicacion: "Verdadero. Una actividad baja implica disminución de la flexibilidad."
    },
    {
        tipo: "respuesta-corta",
        tema: "Factores",
        referencia: "3-FACTORES",
        enunciado: "¿Qué efecto tienen los estiramientos sobre los procesos de recuperación tras el ejercicio?",
        respuestasValidas: ["los favorece", "favorece la recuperación", "favorecen", "ayudan", "los favorecen", "favorece"],
        palabrasClave: ["favor"],
        explicacion: "Los estiramientos favorecen los procesos de recuperación."
    },
    // ----- TIPOS -----
    {
        tipo: "verdadero-falso",
        tema: "Tipos",
        referencia: "4-TIPOS",
        enunciado: "La flexibilidad estática implica movilizaciones articulares continuas.",
        correcta: false,
        explicacion: "Falso. La estática se realiza SIN movimiento articular; las movilizaciones articulares son propias de la dinámica."
    },
    {
        tipo: "opcion-multiple",
        tema: "Tipos",
        referencia: "4-TIPOS",
        enunciado: "¿Cuál es el objetivo principal de la flexibilidad dinámica?",
        opciones: [
            "Mejorar la elongación muscular",
            "Mejorar la movilidad articular",
            "Aumentar la masa muscular",
            "Disminuir la frecuencia cardíaca"
        ],
        correcta: 1,
        explicacion: "La dinámica busca mejorar la movilidad articular."
    },
    {
        tipo: "opcion-multiple",
        tema: "Tipos",
        referencia: "4-TIPOS",
        enunciado: "Un estiramiento realizado con la ayuda de un compañero se considera flexibilidad…",
        opciones: [
            "Activa",
            "Estática activa",
            "Pasiva",
            "Refleja"
        ],
        correcta: 2,
        explicacion: "Cualquier ayuda externa (compañero, material, gravedad) clasifica el estiramiento como pasivo."
    },
    {
        tipo: "verdadero-falso",
        tema: "Tipos",
        referencia: "4-TIPOS",
        enunciado: "Estirar el gemelo usando una banda elástica tirando del pie se considera flexibilidad activa.",
        correcta: false,
        explicacion: "Falso. El uso de un material externo (banda elástica) lo convierte en pasivo."
    },
    {
        tipo: "completar",
        tema: "Tipos",
        referencia: "4-TIPOS",
        enunciado: "En la flexibilidad estática se realiza el ejercicio sin ____ en la articulación.",
        respuestasValidas: ["movimiento"],
        explicacion: "La estática se hace sin movimiento articular, manteniendo la postura."
    },
    {
        tipo: "opcion-multiple",
        tema: "Tipos",
        referencia: "4-TIPOS",
        enunciado: "En la flexibilidad dinámica, al llegar a la posición final el temario indica que:",
        opciones: [
            "Hay que detenerse inmediatamente",
            "Se sigue insistiendo, a veces con rebotes, lo que aumenta el riesgo de lesión",
            "Se debe mantener 90 segundos exactos",
            "Se debe reducir la amplitud progresivamente"
        ],
        correcta: 1,
        explicacion: "En la dinámica se sigue insistiendo, en ocasiones rebotando, lo que aumenta el riesgo de lesión si no se controla."
    },
    // ----- MÉTODOS -----
    {
        tipo: "opcion-multiple",
        tema: "Métodos",
        referencia: "5-METODOS",
        enunciado: "En el Stretching de Bob Anderson, ¿qué nivel de tensión debe sentirse?",
        opciones: [
            "Tensión moderada SIN producir dolor",
            "Dolor intenso pero soportable",
            "Ninguna tensión, sólo relajación",
            "Tensión máxima hasta el límite del dolor"
        ],
        correcta: 0,
        explicacion: "Tensión moderada sin producir dolor — esa es la clave del método."
    },
    {
        tipo: "verdadero-falso",
        tema: "Métodos",
        referencia: "5-METODOS",
        enunciado: "El stretching de Bob Anderson es un método de flexibilidad estática.",
        correcta: true,
        explicacion: "Verdadero. El apartado 5 del temario se titula \"Métodos de entrenamiento de la flexibilidad ESTÁTICA\", incluyendo Bob Anderson."
    },
    {
        tipo: "opcion-multiple",
        tema: "Métodos",
        referencia: "5-METODOS",
        enunciado: "¿Cuál es el primer paso del método FNP?",
        opciones: [
            "Contracción del músculo durante 6-20\"",
            "Relajación 2-3\"",
            "Estiramiento del músculo deseado",
            "Aplicar frío en la zona"
        ],
        correcta: 2,
        explicacion: "El primer paso del FNP es estirar el músculo deseado."
    },
    {
        tipo: "opcion-multiple",
        tema: "Métodos",
        referencia: "5-METODOS",
        enunciado: "¿Cuál es el último paso del método FNP?",
        opciones: [
            "Relajación de 2-3 segundos",
            "Estiramiento del músculo 6-20\" (normalmente con ayuda de un compañero)",
            "Contracción isométrica de 6-20\"",
            "Cambiar a otro grupo muscular"
        ],
        correcta: 1,
        explicacion: "El cuarto y último paso del FNP es un nuevo estiramiento de 6-20\", normalmente con ayuda de un compañero."
    },
    {
        tipo: "verdadero-falso",
        tema: "Métodos",
        referencia: "5-METODOS",
        enunciado: "Durante la fase de contracción del FNP se mueve activamente el músculo.",
        correcta: false,
        explicacion: "Falso. Se pone \"duro\" el músculo, se hace fuerza, pero SIN moverlo (contracción isométrica)."
    },
    {
        tipo: "completar",
        tema: "Métodos",
        referencia: "5-METODOS",
        enunciado: "En el método FNP, la fase de relajación dura entre 2 y ____ segundos.",
        respuestasValidas: ["3", "tres"],
        explicacion: "La fase de relajación dura 2\"-3\"."
    },
    {
        tipo: "opcion-multiple",
        tema: "Métodos",
        referencia: "5-METODOS",
        enunciado: "¿Cuál es la duración aproximada recomendada en el Stretching de Bob Anderson?",
        opciones: [
            "5 segundos",
            "20 segundos aproximadamente",
            "Más de 2 minutos",
            "Hasta sentir dolor agudo"
        ],
        correcta: 1,
        explicacion: "El rango es 6\"-90\", aproximadamente 20\"."
    },
    // ----- BENEFICIOS -----
    {
        tipo: "verdadero-falso",
        tema: "Beneficios",
        referencia: "6-BENEFICIOS",
        enunciado: "La flexibilidad facilita la circulación sanguínea.",
        correcta: true,
        explicacion: "Verdadero. Es uno de los beneficios listados en el temario."
    },
    {
        tipo: "opcion-multiple",
        tema: "Beneficios",
        referencia: "6-BENEFICIOS",
        enunciado: "¿Qué efecto tiene la flexibilidad sobre las contracturas?",
        opciones: [
            "Las aumenta",
            "Las previene y las reduce",
            "No tiene ningún efecto",
            "Sólo influye en deportistas profesionales"
        ],
        correcta: 1,
        explicacion: "La flexibilidad previene lesiones y ayuda a tener ligamentos más flexibles y menos contracturas."
    },
    {
        tipo: "verdadero-falso",
        tema: "Beneficios",
        referencia: "6-BENEFICIOS",
        enunciado: "Trabajar la flexibilidad fortalece la musculatura de la articulación y aporta mayor estabilidad.",
        correcta: true,
        explicacion: "Verdadero. Es uno de los beneficios listados."
    },
    {
        tipo: "opcion-multiple",
        tema: "Beneficios",
        referencia: "6-BENEFICIOS",
        enunciado: "¿Qué efecto tiene la flexibilidad sobre la coordinación?",
        opciones: [
            "La empeora",
            "No influye",
            "La mejora",
            "Sólo la influye en niños"
        ],
        correcta: 2,
        explicacion: "La flexibilidad mejora la coordinación."
    },
    {
        tipo: "respuesta-corta",
        tema: "Beneficios",
        referencia: "6-BENEFICIOS",
        enunciado: "Cita los dos efectos que tiene la flexibilidad sobre el estrés y la mente.",
        respuestasValidas: [],
        palabrasClave: ["estres", "relaj", "tension"],
        minimoClaves: 2,
        explicacion: "Alivia los síntomas de estrés (reduce la tensión muscular) y ayuda a relajar la mente."
    },
    // ----- EJERCICIOS -----
    {
        tipo: "verdadero-falso",
        tema: "Ejercicios",
        referencia: "7-EJERCICIOS",
        enunciado: "Durante un estiramiento es importante mantener equilibrios complejos, especialmente si se está cansado.",
        correcta: false,
        explicacion: "Falso. La posición debe ser estable y no hacer equilibrios, sobre todo si se está cansado/a."
    },
    {
        tipo: "opcion-multiple",
        tema: "Ejercicios",
        referencia: "7-EJERCICIOS",
        enunciado: "De pie, llevando el talón hacia el glúteo y sujetando el tobillo, ¿qué músculo se estira principalmente?",
        opciones: [
            "Gemelo",
            "Cuádriceps",
            "Isquiotibial",
            "Glúteo"
        ],
        correcta: 1,
        explicacion: "Llevar el talón al glúteo flexionando la rodilla estira principalmente el cuádriceps."
    },
    {
        tipo: "opcion-multiple",
        tema: "Ejercicios",
        referencia: "7-EJERCICIOS",
        enunciado: "Sentado, con una pierna extendida y la otra flexionada, inclinándose hacia la pierna extendida tocando el pie, ¿qué se estira sobre todo?",
        opciones: [
            "Cuádriceps",
            "Isquiotibiales",
            "Aductores",
            "Tríceps"
        ],
        correcta: 1,
        explicacion: "Esta postura clásica estira los isquiotibiales de la pierna extendida."
    },
    {
        tipo: "opcion-multiple",
        tema: "Ejercicios",
        referencia: "4-TIPOS",
        enunciado: "Cuando un compañero ayuda a estirar tu pierna mientras estás tumbado, hablamos de flexibilidad…",
        opciones: [
            "Activa estática",
            "Pasiva (ayudante)",
            "Dinámica con rebotes",
            "Refleja"
        ],
        correcta: 1,
        explicacion: "Hay ayuda externa (compañero), por tanto es pasiva con ayudante."
    },
    {
        tipo: "verdadero-falso",
        tema: "Ejercicios",
        referencia: "7-EJERCICIOS",
        enunciado: "Hay que mantener una respiración acelerada durante los estiramientos para movilizar más oxígeno.",
        correcta: false,
        explicacion: "Falso. La respiración debe ser NORMAL, no acelerada."
    },
    {
        tipo: "completar",
        tema: "Ejercicios",
        referencia: "7-EJERCICIOS",
        enunciado: "La posición de un estiramiento debe ser ____ y no se deben hacer equilibrios.",
        respuestasValidas: ["estable"],
        explicacion: "La posición debe ser estable y no hacer equilibrios."
    },
    {
        tipo: "opcion-multiple",
        tema: "Ejercicios",
        referencia: "7-EJERCICIOS",
        enunciado: "Inclinar el tronco hacia delante con un apoyo en un muro, ¿qué músculos estira (estiramiento pasivo)?",
        opciones: [
            "Cuádriceps",
            "Dorsales",
            "Gemelos",
            "Bíceps"
        ],
        correcta: 1,
        explicacion: "Inclinar el tronco con apoyo en un muro y aprovechando la fuerza de la gravedad estira los dorsales."
    },
    {
        tipo: "opcion-multiple",
        tema: "Ejercicios",
        referencia: "7-EJERCICIOS",
        enunciado: "Apoyando un brazo extendido en una pared y rotando el tronco hacia el lado contrario, ¿qué músculos se estiran principalmente?",
        opciones: [
            "Cuádriceps y aductores",
            "Pectoral, bíceps y músculos del antebrazo",
            "Gemelo y sóleo",
            "Glúteos y lumbares"
        ],
        correcta: 1,
        explicacion: "Es el estiramiento pasivo clásico de pectoral, bíceps y músculos del antebrazo contra la pared."
    },
    {
        tipo: "verdadero-falso",
        tema: "Ejercicios",
        referencia: "7-EJERCICIOS",
        enunciado: "Está bien dejar un solo lado del cuerpo sin estirar si vamos con prisa.",
        correcta: false,
        explicacion: "Falso. Siempre hay que trabajar los dos lados del cuerpo."
    },
    // ===== PREGUNTAS PRÁCTICAS / SITUACIONES REALES (3º ESO) =====
    {
        tipo: "opcion-multiple",
        tema: "Caso práctico",
        referencia: "4-TIPOS",
        enunciado: "🏫 María, al final de la clase de Educación Física, aguanta 25 segundos en cada postura sin moverse. ¿Qué tipo de flexibilidad está trabajando?",
        opciones: [
            "Dinámica",
            "Estática",
            "Refleja",
            "Balística"
        ],
        correcta: 1,
        explicacion: "Mantener la postura sin movimiento es flexibilidad estática."
    },
    {
        tipo: "opcion-multiple",
        tema: "Caso práctico",
        referencia: "3-FACTORES",
        enunciado: "⏰ Carlos se levanta a las 7:30 y va directamente al polideportivo. ¿Qué debería hacer para evitar lesionarse?",
        opciones: [
            "Saltarse el calentamiento, ya está despierto",
            "Hacer un calentamiento más largo y cuidadoso de lo habitual",
            "Empezar a entrenar al máximo desde el primer minuto",
            "Hacer rebotes fuertes para activar los músculos"
        ],
        correcta: 1,
        explicacion: "Por la mañana la flexibilidad es reducida. Hay que compensar con un calentamiento más largo y cuidadoso."
    },
    {
        tipo: "verdadero-falso",
        tema: "Caso práctico",
        referencia: "3-FACTORES",
        enunciado: "🏃 Pedro nota agujetas tras un partido de fútbol. Si hace estiramientos suaves, le ayudará a recuperarse mejor.",
        correcta: true,
        explicacion: "Verdadero. Los estiramientos favorecen los procesos de recuperación tras la fatiga."
    },
    {
        tipo: "opcion-multiple",
        tema: "Caso práctico",
        referencia: "7-EJERCICIOS",
        enunciado: "🦵 En clase haces la postura de la \"mariposa\" (sentado, plantas de los pies juntas, empujando las rodillas al suelo). ¿Qué músculos estás estirando?",
        opciones: [
            "Cuádriceps",
            "Gemelos",
            "Aductores",
            "Dorsales"
        ],
        correcta: 2,
        explicacion: "La postura de la mariposa estira principalmente los aductores (parte interna del muslo)."
    },
    {
        tipo: "opcion-multiple",
        tema: "Caso práctico",
        referencia: "4-TIPOS",
        enunciado: "🤝 Un compañero te empuja suavemente la espalda mientras intentas tocarte los pies sentado. ¿Qué tipo de flexibilidad estás haciendo?",
        opciones: [
            "Activa",
            "Pasiva",
            "Dinámica con rebotes",
            "Refleja"
        ],
        correcta: 1,
        explicacion: "Como hay ayuda externa (compañero), es flexibilidad pasiva."
    },
    {
        tipo: "verdadero-falso",
        tema: "Caso práctico",
        referencia: "3-FACTORES",
        enunciado: "❄️ Si tenéis EF en el patio un día de mucho frío, conviene calentar MENOS para no perder tiempo.",
        correcta: false,
        explicacion: "Falso. Cuanto menor es la temperatura, menor es la flexibilidad, por eso los calentamientos en días fríos deben ser MÁS LARGOS."
    },
    {
        tipo: "opcion-multiple",
        tema: "Caso práctico",
        referencia: "7-EJERCICIOS",
        enunciado: "💥 Te lesionas haciendo rebotes incontrolados intentando llegar a los pies. ¿Qué consejo del temario NO has respetado?",
        opciones: [
            "Trabajar los dos lados del cuerpo",
            "No hacer rebotes si no sabes controlarlos",
            "Respirar de forma normal",
            "Alternar zonas musculares"
        ],
        correcta: 1,
        explicacion: "El temario es muy claro: \"No hacer rebotes, si no sabes controlarlos\"."
    },
    {
        tipo: "opcion-multiple",
        tema: "Caso práctico",
        referencia: "3-FACTORES",
        enunciado: "👴 Tu abuelo de 70 años ya no se ata bien los cordones porque no llega cómodamente al pie. ¿Qué factor explica eso?",
        opciones: [
            "Ha perdido fuerza en las manos",
            "Con la edad se pierde flexibilidad por mayor masa muscular y rigidez articular",
            "Es por la altura",
            "Es porque no respira bien"
        ],
        correcta: 1,
        explicacion: "Con los años se adquiere más masa muscular y rigidez articular, perdiendo amplitud de movimiento."
    },
    {
        tipo: "opcion-multiple",
        tema: "Caso práctico",
        referencia: "5-METODOS",
        enunciado: "🧘 En clase os enseñan esta secuencia: 1) Estiramos el músculo, 2) Lo \"apretamos\" sin moverlo 10\", 3) Descansamos 3\", 4) Volvemos a estirarlo. ¿Qué método estáis usando?",
        opciones: [
            "Stretching de Bob Anderson",
            "FNP (Facilitación Neuromuscular Propioceptiva)",
            "Estiramiento dinámico",
            "Calentamiento articular"
        ],
        correcta: 1,
        explicacion: "Esos son los 4 pasos exactos del método FNP."
    },
    {
        tipo: "opcion-multiple",
        tema: "Caso práctico",
        referencia: "5-METODOS",
        enunciado: "🧎 Tu profe dice: \"Aguantad la postura 20 segundos sin dolor, respiración normal\". ¿Qué método sigue?",
        opciones: [
            "FNP",
            "Stretching de Bob Anderson",
            "Estiramiento balístico",
            "Movilidad dinámica"
        ],
        correcta: 1,
        explicacion: "Tensión moderada sin dolor durante unos 20\" es el Stretching de Bob Anderson."
    },
    {
        tipo: "opcion-multiple",
        tema: "Caso práctico",
        referencia: "3-FACTORES",
        enunciado: "👧 Tu prima de 5 años se sienta con las piernas totalmente abiertas sin esfuerzo. ¿Por qué a ti te cuesta más?",
        opciones: [
            "Porque ella entrena más",
            "Porque la mayor flexibilidad se tiene desde el nacimiento y los primeros años de vida",
            "Porque ella es más alta",
            "Porque tú tienes menos fuerza"
        ],
        correcta: 1,
        explicacion: "La mayor flexibilidad se posee desde el nacimiento y los primeros años de vida; se va perdiendo con la edad."
    },
    {
        tipo: "opcion-multiple",
        tema: "Caso práctico",
        referencia: "4-TIPOS",
        enunciado: "🧗 En la espaldera te apoyas con una pierna en alto y dejas caer el tronco hacia delante. ¿Qué tipo de flexibilidad es?",
        opciones: [
            "Activa, porque tú decides la postura",
            "Pasiva, porque usas la fuerza de la gravedad y un apoyo",
            "Dinámica con rebotes",
            "Refleja"
        ],
        correcta: 1,
        explicacion: "Usar la gravedad y un apoyo externo (espaldera) es flexibilidad pasiva."
    },
    {
        tipo: "verdadero-falso",
        tema: "Caso práctico",
        referencia: "6-BENEFICIOS",
        enunciado: "💪 Si Sara estira a diario, tendrá menos contracturas y se lesionará menos jugando al voleibol.",
        correcta: true,
        explicacion: "Verdadero. La flexibilidad previene lesiones y reduce las contracturas."
    },
    {
        tipo: "opcion-multiple",
        tema: "Caso práctico",
        referencia: "7-EJERCICIOS",
        enunciado: "⚽ Jugando al fútbol estiras la pierna para llegar a un balón y notas un \"tirón\" en la parte de atrás del muslo. ¿Qué músculos has elongado bruscamente?",
        opciones: [
            "Cuádriceps",
            "Isquiotibiales",
            "Aductores",
            "Gemelos"
        ],
        correcta: 1,
        explicacion: "Los isquiotibiales están en la parte posterior del muslo y son los que se elongan al extender la pierna así."
    },
    {
        tipo: "opcion-multiple",
        tema: "Caso práctico",
        referencia: "7-EJERCICIOS",
        enunciado: "🚶 Para estirar el gemelo, apoyas las manos en la pared y dejas una pierna atrasada con el talón pegado al suelo. ¿Qué pierna se estira?",
        opciones: [
            "La adelantada",
            "La atrasada",
            "Las dos por igual",
            "Ninguna, sólo trabajan los brazos"
        ],
        correcta: 1,
        explicacion: "El gemelo de la pierna ATRASADA es el que se estira."
    },
    {
        tipo: "opcion-multiple",
        tema: "Caso práctico",
        referencia: "7-EJERCICIOS",
        enunciado: "🤸 Si haces SÓLO la pierna derecha porque vas con prisa al recreo, ¿qué norma del temario incumples?",
        opciones: [
            "No hacer rebotes",
            "Respiración normal",
            "Trabajar siempre los dos lados del cuerpo",
            "Posición estable"
        ],
        correcta: 2,
        explicacion: "Siempre hay que trabajar los dos lados del cuerpo."
    },
    {
        tipo: "opcion-multiple",
        tema: "Caso práctico",
        referencia: "7-EJERCICIOS",
        enunciado: "🏋️ Te cuelgas de la barra del parque dejando caer todo tu peso. ¿Qué se estira y de qué tipo es?",
        opciones: [
            "Cuádriceps, activo",
            "Abdominales y dorsales, pasivo (barra y fuerza de gravedad)",
            "Gemelos, dinámico",
            "Bíceps, refleja"
        ],
        correcta: 1,
        explicacion: "Colgarse de una barra estira abdominales y dorsales aprovechando la fuerza de gravedad — es pasivo."
    },
    {
        tipo: "opcion-multiple",
        tema: "Caso práctico",
        referencia: "1-DEFINICION",
        enunciado: "🤔 Tu hermano dice: \"Tengo mucha flexibilidad porque puedo correr muy rápido\". ¿Es correcto?",
        opciones: [
            "Sí, correr rápido implica más flexibilidad",
            "No, la flexibilidad es la capacidad de mover el cuerpo con gran amplitud, no de correr rápido",
            "Sólo si corre más de 20 km/h",
            "Sí, pero sólo en mujeres"
        ],
        correcta: 1,
        explicacion: "La flexibilidad es la capacidad de mover el cuerpo con gran amplitud y sin daño, no tiene que ver con la velocidad."
    },
    {
        tipo: "opcion-multiple",
        tema: "Caso práctico",
        referencia: "7-EJERCICIOS",
        enunciado: "🧎‍♀️ Tumbado boca arriba abrazas las rodillas hacia el pecho durante 25\". ¿Qué zonas trabajas y de qué tipo es?",
        opciones: [
            "Cuádriceps, dinámica",
            "Lumbares y glúteos, estática activa",
            "Gemelos, pasiva",
            "Pectorales, FNP"
        ],
        correcta: 1,
        explicacion: "Esa postura estira lumbares y glúteos. Mantener 25\" sin movimiento la convierte en estática y, como no hay ayuda externa, es activa."
    },
    {
        tipo: "opcion-multiple",
        tema: "Caso práctico",
        referencia: "6-BENEFICIOS",
        enunciado: "😌 Después de un examen estresante, Lucía hace 10 minutos de estiramientos. ¿Qué beneficio puede notar?",
        opciones: [
            "Aumentar su fuerza máxima",
            "Aliviar el estrés y relajar la mente",
            "Subir de altura",
            "Mejorar la vista"
        ],
        correcta: 1,
        explicacion: "La flexibilidad alivia los síntomas de estrés (reduce la tensión muscular) y ayuda a relajar la mente."
    }
];

// ============================================================
// LÓGICA DEL TEST
// ============================================================
let preguntasActuales = [];
let indiceActual = 0;
let aciertos = 0;
let respuestasUsuario = [];
let configActual = {};

function barajar(array) {
    const a = array.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// ============================================================
// BÚHO MASCOTA
// ============================================================
// MASCOTA v2: blob abstracto (sustituye al búho-robot anterior)
// Misma firma owlSVG(exp, w) para compatibilidad con todas las llamadas existentes.
function owlSVG(exp, w) {
    w = w || 100;
    // Mapeo expresión -> color + animación
    var color = '';
    var mood = '';
    var anim = '';
    switch (exp) {
        case 'feliz':    color = 'lime'; anim = 'animado-flotando';   break;
        case 'celebrar': color = 'lime'; anim = 'animado-celebrando'; mood = 'celebrar'; break;
        case 'triste':   color = 'pop';  anim = 'animado-triste';     mood = 'triste';   break;
        case 'animar':   color = '';     anim = 'animado-flotando';   break;
        case 'sorpresa': color = 'lime'; anim = 'animado-saltando';   mood = 'sorpresa'; break;
        default:         color = '';     anim = '';
    }
    return '<span class="blob ' + color + ' ' + mood + ' ' + anim +
           '" style="font-size:' + w + 'px;" aria-hidden="true">' +
           '<span class="smile"></span>' +
           '</span>';
}

// Función legacy para no romper código antiguo (devuelve algo inerte)
function _owlSVG_legacy_unused(exp, w) {
    w = w || 100;
    var h = Math.round(w * 1.22);
    var animClass = { feliz:'buho-flotando', celebrar:'buho-celebrando', triste:'buho-triste', animar:'buho-flotando', sorpresa:'buho-saltando' };

    // Cara del robot según expresión (ojos grandes y expresivos)
    var pantalla = {
        feliz:
            '<path d="M22,43 Q34,29 46,43" fill="none" stroke="#ccfbf1" stroke-width="5.5" stroke-linecap="round"/>'
          + '<path d="M54,43 Q66,29 78,43" fill="none" stroke="#ccfbf1" stroke-width="5.5" stroke-linecap="round"/>'
          + '<circle cx="34" cy="32" r="3" fill="#ccfbf1" opacity="0.7"/>'
          + '<circle cx="66" cy="32" r="3" fill="#ccfbf1" opacity="0.7"/>'
          + '<ellipse cx="20" cy="54" rx="9" ry="5" fill="#fda4af" opacity="0.5"/>'
          + '<ellipse cx="80" cy="54" rx="9" ry="5" fill="#fda4af" opacity="0.5"/>'
          + '<path d="M34,58 Q50,70 66,58" fill="none" stroke="#ccfbf1" stroke-width="4" stroke-linecap="round"/>',

        celebrar:
            '<line x1="34" y1="28" x2="34" y2="54" stroke="#fbbf24" stroke-width="4.5" stroke-linecap="round"/>'
          + '<line x1="22" y1="34" x2="46" y2="48" stroke="#fbbf24" stroke-width="4.5" stroke-linecap="round"/>'
          + '<line x1="22" y1="48" x2="46" y2="34" stroke="#fbbf24" stroke-width="4.5" stroke-linecap="round"/>'
          + '<line x1="66" y1="28" x2="66" y2="54" stroke="#fbbf24" stroke-width="4.5" stroke-linecap="round"/>'
          + '<line x1="54" y1="34" x2="78" y2="48" stroke="#fbbf24" stroke-width="4.5" stroke-linecap="round"/>'
          + '<line x1="54" y1="48" x2="78" y2="34" stroke="#fbbf24" stroke-width="4.5" stroke-linecap="round"/>'
          + '<path d="M32,60 Q50,72 68,60" fill="none" stroke="#ccfbf1" stroke-width="4.5" stroke-linecap="round"/>',

        triste:
            '<path d="M22,40 Q34,56 46,40" fill="none" stroke="#ccfbf1" stroke-width="5.5" stroke-linecap="round"/>'
          + '<path d="M54,40 Q66,56 78,40" fill="none" stroke="#ccfbf1" stroke-width="5.5" stroke-linecap="round"/>'
          + '<path d="M36,62 Q50,54 64,62" fill="none" stroke="#ccfbf1" stroke-width="4" stroke-linecap="round"/>'
          + '<line x1="28" y1="56" x2="24" y2="68" stroke="#93c5fd" stroke-width="3" stroke-linecap="round" opacity="0.9"/>'
          + '<line x1="72" y1="56" x2="76" y2="68" stroke="#93c5fd" stroke-width="3" stroke-linecap="round" opacity="0.9"/>',

        animar:
            '<path d="M22,38 Q34,50 46,38" fill="none" stroke="#ccfbf1" stroke-width="5.5" stroke-linecap="round"/>'
          + '<path d="M54,43 Q66,29 78,43" fill="none" stroke="#ccfbf1" stroke-width="5.5" stroke-linecap="round"/>'
          + '<circle cx="66" cy="32" r="3" fill="#ccfbf1" opacity="0.7"/>'
          + '<ellipse cx="22" cy="53" rx="9" ry="5" fill="#fda4af" opacity="0.5"/>'
          + '<path d="M38,58 Q52,68 64,58" fill="none" stroke="#ccfbf1" stroke-width="4" stroke-linecap="round"/>',

        sorpresa:
            '<circle cx="34" cy="40" r="12" fill="none" stroke="#ccfbf1" stroke-width="4"/>'
          + '<circle cx="66" cy="40" r="12" fill="none" stroke="#ccfbf1" stroke-width="4"/>'
          + '<circle cx="34" cy="40" r="5" fill="#ccfbf1"/>'
          + '<circle cx="66" cy="40" r="5" fill="#ccfbf1"/>'
          + '<ellipse cx="50" cy="60" rx="7" ry="6" fill="none" stroke="#ccfbf1" stroke-width="3.5"/>'
    };

    // Brazos — dibujados ANTES del cuerpo para que se integren en los laterales
    var brazoBrazo = exp === 'celebrar'
        ? '<rect x="-2" y="82" width="18" height="34" rx="9" fill="#2d3748" transform="rotate(-52, 7, 92)"/>'
        + '<rect x="-3" y="70" width="18" height="13" rx="7" fill="#4a5568" transform="rotate(-52, 7, 77)"/>'
        + '<rect x="84" y="82" width="18" height="34" rx="9" fill="#2d3748" transform="rotate(52, 93, 92)"/>'
        + '<rect x="85" y="70" width="18" height="13" rx="7" fill="#4a5568" transform="rotate(52, 93, 77)"/>'
        : '<rect x="-3" y="90" width="18" height="34" rx="9" fill="#2d3748"/>'
        + '<rect x="-4" y="122" width="20" height="13" rx="7" fill="#4a5568"/>'
        + '<rect x="85" y="90" width="18" height="34" rx="9" fill="#2d3748"/>'
        + '<rect x="84" y="122" width="20" height="13" rx="7" fill="#4a5568"/>';

    var extras = exp === 'celebrar'
        ? '<text x="0" y="24" font-size="16">⚡</text><text x="82" y="18" font-size="16">✨</text>' : '';

    h = Math.round(w * 1.40);

    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 140" width="' + w + '" height="' + h + '" class="buho-svg ' + (animClass[exp]||'buho-flotando') + '">'
        + '<ellipse cx="50" cy="137" rx="26" ry="4" fill="rgba(0,0,0,0.10)"/>'
        // Birrete
        + '<rect x="24" y="12" width="52" height="9" rx="4" fill="#1a202c"/>'
        + '<polygon points="50,2 14,14 50,20 86,14" fill="#1a202c"/>'
        + '<line x1="78" y1="14" x2="84" y2="30" stroke="#f59e0b" stroke-width="2.5"/>'
        + '<circle cx="84" cy="32" r="5.5" fill="#f59e0b"/>'
        + '<circle cx="84" cy="32" r="2.5" fill="#fde68a"/>'
        // Cabeza
        + '<rect x="8" y="18" width="84" height="62" rx="28" fill="#2d3748"/>'
        + '<rect x="12" y="20" width="76" height="22" rx="22" fill="white" opacity="0.05"/>'
        // Pantalla
        + '<rect x="14" y="24" width="72" height="52" rx="20" fill="#0d9488"/>'
        + '<rect x="14" y="24" width="72" height="52" rx="20" fill="none" stroke="#14b8a6" stroke-width="2" opacity="0.8"/>'
        + '<rect x="18" y="26" width="64" height="16" rx="12" fill="white" opacity="0.08"/>'
        // Expresión
        + (pantalla[exp] || pantalla.feliz)
        // Cuello
        + '<rect x="36" y="80" width="28" height="9" rx="4" fill="#4a5568"/>'
        // BRAZOS antes del cuerpo (quedan integrados)
        + brazoBrazo
        // Cuerpo MÁS LARGO
        + '<rect x="12" y="87" width="76" height="48" rx="20" fill="#2d3748"/>'
        // Panel interior
        + '<rect x="18" y="92" width="64" height="38" rx="14" fill="#1a202c"/>'
        // Luces
        + '<circle cx="34" cy="105" r="6" fill="#f59e0b" opacity="0.9"/><circle cx="34" cy="105" r="2.8" fill="#fde68a"/>'
        + '<circle cx="50" cy="105" r="6" fill="#0d9488" opacity="0.9"/><circle cx="50" cy="105" r="2.8" fill="#5eead4"/>'
        + '<circle cx="66" cy="105" r="6" fill="#ef4444" opacity="0.7"/><circle cx="66" cy="105" r="2.8" fill="#fca5a5"/>'
        // Barra de carga
        + '<rect x="24" y="118" width="52" height="5" rx="2.5" fill="#374151"/>'
        + '<rect x="24" y="118" width="36" height="5" rx="2.5" fill="#14b8a6"/>'
        // Piernas
        + '<rect x="25" y="133" width="20" height="7" rx="5" fill="#2d3748"/>'
        + '<rect x="55" y="133" width="20" height="7" rx="5" fill="#2d3748"/>'
        // Pies
        + '<rect x="20" y="137" width="26" height="4" rx="3" fill="#4a5568"/>'
        + '<rect x="54" y="137" width="26" height="4" rx="3" fill="#4a5568"/>'
        + extras + '</svg>';
}

function owlWrap(exp, w, burbuja, claseExtra) {
    var anim = { feliz:'buho-flotando', celebrar:'buho-celebrando', triste:'buho-triste', animar:'buho-flotando', sorpresa:'buho-saltando' };
    var html = '<div class="buho-wrap ' + (anim[exp]||'buho-flotando') + ' ' + (claseExtra||'') + '">'
             + owlSVG(exp, w);
    if (burbuja) html += '<div class="buho-burbuja">' + burbuja + '</div>';
    html += '</div>';
    return html;
}

function mostrarBuhoMiniAcierto() {
    var el = document.getElementById('buhoMini');
    if (!el) return;
    el.innerHTML = owlSVG('celebrar', 72);
    el.classList.add('visible');
    setTimeout(function() { el.classList.remove('visible'); }, 1800);
}

// ============================================================
// SISTEMA DE IDIOMAS (i18n)
// ============================================================
const I18N = {
    es: {
        titulo:'Generador de tests con IA', subtitulo:'Sube tus apuntes · La IA crea las preguntas · Tú estudias mejor',
        misProyectos:'📚 Mis proyectos', nuevoProyecto:'+ Nuevo proyecto',
        fuentesContenido:'Fuentes de contenido', configuracion:'Configuración',
        tabArchivo:'📄 Archivo', tabTexto:'📝 Texto', tabUrl:'🌐 Enlace web',
        dropTexto:'Arrastra aquí tu archivo o pulsa para seleccionar',
        textoPlaceholder:'Pega aquí los apuntes que quieras estudiar...',
        urlPlaceholder:'https://es.wikipedia.org/wiki/...',
        urlInfo:'El sistema descargará y extraerá el texto de la página web.',
        añadirFuente:'+ Añadir esta fuente', añadirInfo:'Puedes combinar varios archivos, textos y enlaces.',
        fuentesAñadidas:'Fuentes añadidas:', sinFuentes:'Añade al menos una fuente para generar el test.',
        nivelLabel:'Nivel educativo:', numPreguntasLabel:'Nº de preguntas a generar:',
        idiomaLabel:'Idioma de las preguntas:',
        nivPrimaria:'Primaria', nivBachillerato:'Bachillerato', nivUniversidad:'Universidad', nivAdultos:'Adultos / general',
        generar:'🤖 Generar preguntas con IA', usarEjemplo:'o usa el test prevalidado de ejemplo (Flexibilidad 3º ESO)',
        guardarProyecto:'Guardar proyecto', guardarInfo:'Se han generado <strong>%n</strong> preguntas. Ponle un nombre:',
        guardarBtn:'Guardar y empezar test', cancelar:'Cancelar',
        configurarTest:'Configura tu test', configurarInfo:'Elige cuántas preguntas y qué tipos quieres.',
        volverProyectos:'← Volver a mis proyectos', empezar:'Empezar test',
        otroDoc:'📄 Otro documento', nuevoTest:'Nuevo test', revisarRespuestas:'Revisar respuestas',
        leyendo:'Leyendo el documento...', generando:'Generando preguntas con IA... esto tarda 10-30 segundos.',
        seleccionaArchivo:'Selecciona un archivo primero.', escribeTexto:'Escribe o pega el texto primero.',
        urlInvalida:'Introduce una URL válida (empieza por https://).',
        proyectoSinNombre:'Escribe un nombre para el proyecto.', preguntas:'preguntas',
        eliminarConfirm:'¿Eliminar este proyecto? Esta acción no se puede deshacer.',
        aciertos:'Aciertos', fallos:'Fallos', total:'Total',
        nivExcelente:'¡Excelente!', nivBien:'¡Muy bien!', nivRegular:'Aprobado, hay que repasar', nivSuspenso:'Suspenso, repasa el tema',
        abandonar:'Abandonar', comprobar:'Comprobar', siguiente:'Siguiente',
        numPreguntasConfig:'Número de preguntas', todas:'Todas',
        tipoLabel:'Tipo de cuestionario', correccionLabel:'Corrección', ordenLabel:'Orden de las preguntas',
        tipoMixto:'Mixto (todos los tipos)', tipoMultiple:'Solo opción múltiple', tipoVF:'Solo verdadero/falso',
        tipoCompletar:'Solo rellenar huecos', tipoRespCorta:'Solo respuesta corta',
        corrInmediata:'Inmediata tras cada pregunta', corrFinal:'Solo al final',
        ordenAleatorio:'Aleatorio', ordenSecuencial:'Secuencial (por temas)',
        flashcardLabel:'🃏 Modo Flashcard', tiempoLabel:'⏱ Tiempo límite (min):',
        penLabel:'❌ Penalización por error', penInfo:'Afecta a la nota final. Las respuestas en blanco no penalizan.',
        penSin:'Sin penalización', pen025:'–0,25 por error', pen05:'–0,5 por error',
        pen1:'–1 por error (igual que un acierto)', penTercio:'–1 por cada 3 errores', penCuarto:'–1 por cada 4 errores',
        quizyHola:'¡Hola! Soy', quizySubtexto:'Sube tus apuntes y te genero un test al instante',
        quizyHolaNuevo:'¡Hola de nuevo! 👋',
        quizyTienes:'Tienes {n} proyecto guardado. ¿Cuál estudias hoy?',
        quizyTienesPl:'Tienes {n} proyectos guardados. ¿Cuál estudias hoy?',
        quizyEmpiezaTitulo:'¡Empieza creando tu primer proyecto!',
        quizyEmpiezaInfo:'Pulsa <strong>+ Nuevo proyecto</strong>, sube tus apuntes y la IA generará las preguntas por ti.',
        quizyCargarTexto:'Añade archivos, imágenes, enlaces web o vídeos de YouTube. Luego elige el idioma, nivel y dificultad. ¡Yo genero las preguntas! 🚀',
    },
    en: {
        titulo:'AI Test Generator', subtitulo:'Upload your notes · AI creates the questions · You study better',
        misProyectos:'📚 My projects', nuevoProyecto:'+ New project',
        fuentesContenido:'Content sources', configuracion:'Configuration',
        tabArchivo:'📄 File', tabTexto:'📝 Text', tabUrl:'🌐 Web link',
        dropTexto:'Drag your file here or click to select',
        textoPlaceholder:'Paste your study notes here...',
        urlPlaceholder:'https://en.wikipedia.org/wiki/...',
        urlInfo:'The system will download and extract the text from the page.',
        añadirFuente:'+ Add this source', añadirInfo:'You can combine multiple files, texts and links.',
        fuentesAñadidas:'Added sources:', sinFuentes:'Add at least one source to generate the test.',
        nivelLabel:'Educational level:', numPreguntasLabel:'Number of questions to generate:',
        idiomaLabel:'Question language:',
        nivPrimaria:'Primary school', nivBachillerato:'High school', nivUniversidad:'University', nivAdultos:'Adults / general',
        generar:'🤖 Generate questions with AI', usarEjemplo:'or use the prevalidated example test (Flexibility)',
        guardarProyecto:'Save project', guardarInfo:'<strong>%n</strong> questions generated. Give this project a name:',
        guardarBtn:'Save and start test', cancelar:'Cancel',
        configurarTest:'Configure your test', configurarInfo:'Choose how many questions and what types you want.',
        volverProyectos:'← Back to my projects', empezar:'Start test',
        otroDoc:'📄 New document', nuevoTest:'New test', revisarRespuestas:'Review answers',
        leyendo:'Reading the document...', generando:'Generating questions with AI... this takes 10-30 seconds.',
        seleccionaArchivo:'Select a file first.', escribeTexto:'Write or paste text first.',
        urlInvalida:'Enter a valid URL (starts with https://).',
        proyectoSinNombre:'Please write a name for the project.', preguntas:'questions',
        eliminarConfirm:'Delete this project? This action cannot be undone.',
        aciertos:'Correct', fallos:'Wrong', total:'Total',
        nivExcelente:'Excellent!', nivBien:'Well done!', nivRegular:'Pass, keep studying', nivSuspenso:'Failed, review the topic',
        abandonar:'Abandon', comprobar:'Check', siguiente:'Next',
        numPreguntasConfig:'Number of questions', todas:'All',
        tipoLabel:'Question type', correccionLabel:'Correction', ordenLabel:'Question order',
        tipoMixto:'Mixed (all types)', tipoMultiple:'Multiple choice only', tipoVF:'True/False only',
        tipoCompletar:'Fill in the blank only', tipoRespCorta:'Short answer only',
        corrInmediata:'Immediate after each question', corrFinal:'Only at the end',
        ordenAleatorio:'Random', ordenSecuencial:'Sequential (by topic)',
        flashcardLabel:'🃏 Flashcard mode', tiempoLabel:'⏱ Time limit (min):',
        penLabel:'❌ Penalty for wrong answers', penInfo:'Affects the final score. Blank answers do not penalise.',
        penSin:'No penalty', pen025:'–0.25 per error', pen05:'–0.5 per error',
        pen1:'–1 per error (same as a correct answer)', penTercio:'–1 per 3 errors', penCuarto:'–1 per 4 errors',
        quizyHola:"Hello! I'm", quizySubtexto:"Upload your notes and I'll generate a test instantly",
        quizyHolaNuevo:'Welcome back! 👋',
        quizyTienes:'You have {n} saved project. Which one are you studying today?',
        quizyTienesPl:'You have {n} saved projects. Which one are you studying today?',
        quizyEmpiezaTitulo:'Start by creating your first project!',
        quizyEmpiezaInfo:'Click <strong>+ New project</strong>, upload your notes and AI will generate the questions for you.',
        quizyCargarTexto:"Add files, images, web links or YouTube videos. Then choose the language, level and difficulty. I'll generate the questions! 🚀",
    },
    fr: {
        titulo:'Générateur de tests IA', subtitulo:'Téléchargez vos notes · L\'IA crée les questions · Vous étudiez mieux',
        misProyectos:'📚 Mes projets', nuevoProyecto:'+ Nouveau projet',
        fuentesContenido:'Sources de contenu', configuracion:'Configuration',
        tabArchivo:'📄 Fichier', tabTexto:'📝 Texte', tabUrl:'🌐 Lien web',
        dropTexto:'Faites glisser votre fichier ici ou cliquez pour sélectionner',
        textoPlaceholder:'Collez vos notes de cours ici...',
        urlPlaceholder:'https://fr.wikipedia.org/wiki/...',
        urlInfo:'Le système téléchargera et extraira le texte de la page.',
        añadirFuente:'+ Ajouter cette source', añadirInfo:'Vous pouvez combiner plusieurs fichiers, textes et liens.',
        fuentesAñadidas:'Sources ajoutées :', sinFuentes:'Ajoutez au moins une source pour générer le test.',
        nivelLabel:'Niveau scolaire :', numPreguntasLabel:'Nombre de questions à générer :',
        idiomaLabel:'Langue des questions :',
        nivPrimaria:'École primaire', nivBachillerato:'Lycée', nivUniversidad:'Université', nivAdultos:'Adultes / général',
        generar:'🤖 Générer des questions avec IA', usarEjemplo:'ou utilisez le test d\'exemple prévalidé',
        guardarProyecto:'Enregistrer le projet', guardarInfo:'<strong>%n</strong> questions générées. Donnez un nom à ce projet :',
        guardarBtn:'Enregistrer et commencer', cancelar:'Annuler',
        configurarTest:'Configurer votre test', configurarInfo:'Choisissez combien de questions et quels types vous voulez.',
        volverProyectos:'← Retour à mes projets', empezar:'Commencer le test',
        otroDoc:'📄 Nouveau document', nuevoTest:'Nouveau test', revisarRespuestas:'Revoir les réponses',
        leyendo:'Lecture du document...', generando:'Génération des questions... cela prend 10-30 secondes.',
        seleccionaArchivo:'Sélectionnez d\'abord un fichier.', escribeTexto:'Écrivez ou collez du texte d\'abord.',
        urlInvalida:'Entrez une URL valide (commence par https://).',
        proyectoSinNombre:'Veuillez écrire un nom pour le projet.', preguntas:'questions',
        eliminarConfirm:'Supprimer ce projet ? Cette action est irréversible.',
        aciertos:'Correct', fallos:'Erreurs', total:'Total',
        nivExcelente:'Excellent !', nivBien:'Très bien !', nivRegular:'Passable, continuez', nivSuspenso:'Échec, révisez le sujet',
        abandonar:'Abandonner', comprobar:'Vérifier', siguiente:'Suivant',
        numPreguntasConfig:'Nombre de questions', todas:'Toutes',
        tipoLabel:'Type de questionnaire', correccionLabel:'Correction', ordenLabel:'Ordre des questions',
        tipoMixto:'Mixte (tous les types)', tipoMultiple:'QCM uniquement', tipoVF:'Vrai/Faux uniquement',
        tipoCompletar:'Remplir les trous uniquement', tipoRespCorta:'Réponse courte uniquement',
        corrInmediata:'Immédiate après chaque question', corrFinal:'Seulement à la fin',
        ordenAleatorio:'Aléatoire', ordenSecuencial:'Séquentiel (par thème)',
        flashcardLabel:'🃏 Mode Flashcard', tiempoLabel:'⏱ Limite de temps (min) :',
        penLabel:'❌ Pénalité pour erreur', penInfo:'Affecte la note finale. Les réponses vides ne pénalisent pas.',
        penSin:'Sans pénalité', pen025:'–0,25 par erreur', pen05:'–0,5 par erreur',
        pen1:'–1 par erreur (idem bonne réponse)', penTercio:'–1 par 3 erreurs', penCuarto:'–1 par 4 erreurs',
        quizyHola:'Bonjour ! Je suis', quizySubtexto:'Télécharge tes notes et je génère un test instantanément',
        quizyHolaNuevo:'Bon retour ! 👋',
        quizyTienes:"Tu as {n} projet enregistré. Lequel étudies-tu aujourd'hui ?",
        quizyTienesPl:"Tu as {n} projets enregistrés. Lequel étudies-tu aujourd'hui ?",
        quizyEmpiezaTitulo:'Commence par créer ton premier projet !',
        quizyEmpiezaInfo:"Clique sur <strong>+ Nouveau projet</strong>, télécharge tes notes et l'IA génèrera les questions.",
        quizyCargarTexto:"Ajoute des fichiers, images, liens ou vidéos YouTube. Choisis la langue, le niveau et la difficulté. Je génère les questions ! 🚀",
    },
    de: {
        titulo:'KI-Testgenerator', subtitulo:'Lade deine Notizen hoch · KI erstellt die Fragen · Du lernst besser',
        misProyectos:'📚 Meine Projekte', nuevoProyecto:'+ Neues Projekt',
        fuentesContenido:'Inhaltsquellen', configuracion:'Konfiguration',
        tabArchivo:'📄 Datei', tabTexto:'📝 Text', tabUrl:'🌐 Weblink',
        dropTexto:'Datei hierher ziehen oder klicken zum Auswählen',
        textoPlaceholder:'Füge hier deine Lernnotizen ein...',
        urlPlaceholder:'https://de.wikipedia.org/wiki/...',
        urlInfo:'Das System lädt den Text der Seite automatisch herunter.',
        añadirFuente:'+ Diese Quelle hinzufügen', añadirInfo:'Du kannst mehrere Dateien, Texte und Links kombinieren.',
        fuentesAñadidas:'Hinzugefügte Quellen:', sinFuentes:'Füge mindestens eine Quelle hinzu.',
        nivelLabel:'Bildungsniveau:', numPreguntasLabel:'Anzahl der zu generierenden Fragen:',
        idiomaLabel:'Fragensprache:',
        nivPrimaria:'Grundschule', nivBachillerato:'Gymnasium', nivUniversidad:'Universität', nivAdultos:'Erwachsene / allgemein',
        generar:'🤖 Fragen mit KI generieren', usarEjemplo:'oder Beispieltest verwenden',
        guardarProyecto:'Projekt speichern', guardarInfo:'<strong>%n</strong> Fragen generiert. Gib diesem Projekt einen Namen:',
        guardarBtn:'Speichern und Test starten', cancelar:'Abbrechen',
        configurarTest:'Test konfigurieren', configurarInfo:'Wähle wie viele Fragen und welche Typen du möchtest.',
        volverProyectos:'← Zurück zu meinen Projekten', empezar:'Test starten',
        otroDoc:'📄 Neues Dokument', nuevoTest:'Neuer Test', revisarRespuestas:'Antworten überprüfen',
        leyendo:'Dokument wird gelesen...', generando:'Fragen werden generiert... dauert 10-30 Sekunden.',
        seleccionaArchivo:'Wähle zuerst eine Datei aus.', escribeTexto:'Schreibe oder füge zuerst Text ein.',
        urlInvalida:'Gib eine gültige URL ein (beginnt mit https://).',
        proyectoSinNombre:'Bitte einen Namen für das Projekt eingeben.', preguntas:'Fragen',
        eliminarConfirm:'Dieses Projekt löschen? Diese Aktion kann nicht rückgängig gemacht werden.',
        aciertos:'Richtig', fallos:'Falsch', total:'Gesamt',
        nivExcelente:'Ausgezeichnet!', nivBien:'Sehr gut!', nivRegular:'Bestanden, weiter lernen', nivSuspenso:'Nicht bestanden, wiederholen',
        abandonar:'Abbrechen', comprobar:'Prüfen', siguiente:'Weiter',
        numPreguntasConfig:'Anzahl der Fragen', todas:'Alle',
        tipoLabel:'Fragentyp', correccionLabel:'Korrektur', ordenLabel:'Reihenfolge',
        tipoMixto:'Gemischt (alle Typen)', tipoMultiple:'Nur Multiple Choice', tipoVF:'Nur Wahr/Falsch',
        tipoCompletar:'Nur Lückentexte', tipoRespCorta:'Nur Kurzantwort',
        corrInmediata:'Sofort nach jeder Frage', corrFinal:'Nur am Ende',
        ordenAleatorio:'Zufällig', ordenSecuencial:'Sequenziell (nach Thema)',
        flashcardLabel:'🃏 Karteikartenmodus', tiempoLabel:'⏱ Zeitlimit (Min.):',
        penLabel:'❌ Abzug bei Fehler', penInfo:'Beeinflusst die Endnote. Leere Antworten ziehen nichts ab.',
        penSin:'Kein Abzug', pen025:'–0,25 pro Fehler', pen05:'–0,5 pro Fehler',
        pen1:'–1 pro Fehler (wie eine richtige)', penTercio:'–1 pro 3 Fehler', penCuarto:'–1 pro 4 Fehler',
        quizyHola:'Hallo! Ich bin', quizySubtexto:'Lade deine Notizen hoch und ich erstelle sofort einen Test',
        quizyHolaNuevo:'Willkommen zurück! 👋',
        quizyTienes:'Du hast {n} gespeichertes Projekt. Welches lernst du heute?',
        quizyTienesPl:'Du hast {n} gespeicherte Projekte. Welches lernst du heute?',
        quizyEmpiezaTitulo:'Beginne mit deinem ersten Projekt!',
        quizyEmpiezaInfo:'Klicke auf <strong>+ Neues Projekt</strong>, lade deine Notizen hoch und die KI erstellt die Fragen.',
        quizyCargarTexto:'Füge Dateien, Bilder, Weblinks oder YouTube-Videos hinzu. Wähle Sprache, Niveau und Schwierigkeit. Ich erstelle die Fragen! 🚀',
    },
    it: {
        titulo:'Generatore di test con IA', subtitulo:'Carica i tuoi appunti · L\'IA crea le domande · Tu studi meglio',
        misProyectos:'📚 I miei progetti', nuevoProyecto:'+ Nuovo progetto',
        fuentesContenido:'Fonti di contenuto', configuracion:'Configurazione',
        tabArchivo:'📄 File', tabTexto:'📝 Testo', tabUrl:'🌐 Link web',
        dropTexto:'Trascina il file qui o clicca per selezionare',
        textoPlaceholder:'Incolla qui i tuoi appunti di studio...',
        urlPlaceholder:'https://it.wikipedia.org/wiki/...',
        urlInfo:'Il sistema scaricherà ed estrarrà il testo dalla pagina.',
        añadirFuente:'+ Aggiungi questa fonte', añadirInfo:'Puoi combinare più file, testi e link.',
        fuentesAñadidas:'Fonti aggiunte:', sinFuentes:'Aggiungi almeno una fonte per generare il test.',
        nivelLabel:'Livello scolastico:', numPreguntasLabel:'Numero di domande da generare:',
        idiomaLabel:'Lingua delle domande:',
        nivPrimaria:'Scuola elementare', nivBachillerato:'Liceo', nivUniversidad:'Università', nivAdultos:'Adulti / generale',
        generar:'🤖 Genera domande con IA', usarEjemplo:'o usa il test di esempio prevalidato',
        guardarProyecto:'Salva progetto', guardarInfo:'<strong>%n</strong> domande generate. Dai un nome a questo progetto:',
        guardarBtn:'Salva e inizia il test', cancelar:'Annulla',
        configurarTest:'Configura il tuo test', configurarInfo:'Scegli quante domande e quali tipi vuoi.',
        volverProyectos:'← Torna ai miei progetti', empezar:'Inizia il test',
        otroDoc:'📄 Nuovo documento', nuevoTest:'Nuovo test', revisarRespuestas:'Rivedi le risposte',
        leyendo:'Lettura del documento...', generando:'Generazione delle domande... ci vogliono 10-30 secondi.',
        seleccionaArchivo:'Seleziona prima un file.', escribeTexto:'Scrivi o incolla prima il testo.',
        urlInvalida:'Inserisci un URL valido (inizia con https://).',
        proyectoSinNombre:'Scrivi un nome per il progetto.', preguntas:'domande',
        eliminarConfirm:'Eliminare questo progetto? Questa azione non può essere annullata.',
        aciertos:'Corretti', fallos:'Errori', total:'Totale',
        nivExcelente:'Eccellente!', nivBien:'Molto bene!', nivRegular:'Sufficiente, continua', nivSuspenso:'Insufficiente, ripassa',
        abandonar:'Abbandona', comprobar:'Controlla', siguiente:'Avanti',
        numPreguntasConfig:'Numero di domande', todas:'Tutte',
        tipoLabel:'Tipo di questionario', correccionLabel:'Correzione', ordenLabel:'Ordine delle domande',
        tipoMixto:'Misto (tutti i tipi)', tipoMultiple:'Solo scelta multipla', tipoVF:'Solo vero/falso',
        tipoCompletar:'Solo completamento', tipoRespCorta:'Solo risposta breve',
        corrInmediata:'Immediata dopo ogni domanda', corrFinal:'Solo alla fine',
        ordenAleatorio:'Casuale', ordenSecuencial:'Sequenziale (per tema)',
        flashcardLabel:'🃏 Modalità Flashcard', tiempoLabel:'⏱ Limite di tempo (min):',
        penLabel:'❌ Penalità per errore', penInfo:'Influisce sul voto finale. Le risposte vuote non penalizzano.',
        penSin:'Nessuna penalità', pen025:'–0,25 per errore', pen05:'–0,5 per errore',
        pen1:'–1 per errore (come una risposta giusta)', penTercio:'–1 per 3 errori', penCuarto:'–1 per 4 errori',
        quizyHola:'Ciao! Sono', quizySubtexto:"Carica i tuoi appunti e genero subito un test",
        quizyHolaNuevo:'Bentornato! 👋',
        quizyTienes:'Hai {n} progetto salvato. Quale studi oggi?',
        quizyTienesPl:'Hai {n} progetti salvati. Quale studi oggi?',
        quizyEmpiezaTitulo:'Inizia creando il tuo primo progetto!',
        quizyEmpiezaInfo:"Clicca su <strong>+ Nuovo progetto</strong>, carica i tuoi appunti e l'IA genererà le domande.",
        quizyCargarTexto:'Aggiungi file, immagini, link web o video YouTube. Scegli lingua, livello e difficoltà. Io genero le domande! 🚀',
    },
    pt: {
        titulo:'Gerador de testes com IA', subtitulo:'Carrega os teus apontamentos · A IA cria as perguntas · Tu estudas melhor',
        misProyectos:'📚 Os meus projetos', nuevoProyecto:'+ Novo projeto',
        fuentesContenido:'Fontes de conteúdo', configuracion:'Configuração',
        tabArchivo:'📄 Ficheiro', tabTexto:'📝 Texto', tabUrl:'🌐 Link web',
        dropTexto:'Arrasta o teu ficheiro aqui ou clica para selecionar',
        textoPlaceholder:'Cola aqui os teus apontamentos de estudo...',
        urlPlaceholder:'https://pt.wikipedia.org/wiki/...',
        urlInfo:'O sistema irá descarregar e extrair o texto da página.',
        añadirFuente:'+ Adicionar esta fonte', añadirInfo:'Podes combinar vários ficheiros, textos e links.',
        fuentesAñadidas:'Fontes adicionadas:', sinFuentes:'Adiciona pelo menos uma fonte para gerar o teste.',
        nivelLabel:'Nível de ensino:', numPreguntasLabel:'Nº de perguntas a gerar:',
        idiomaLabel:'Idioma das perguntas:',
        nivPrimaria:'Ensino primário', nivBachillerato:'Ensino secundário', nivUniversidad:'Universidade', nivAdultos:'Adultos / geral',
        generar:'🤖 Gerar perguntas com IA', usarEjemplo:'ou usa o teste de exemplo pré-validado',
        guardarProyecto:'Guardar projeto', guardarInfo:'<strong>%n</strong> perguntas geradas. Dá um nome a este projeto:',
        guardarBtn:'Guardar e começar teste', cancelar:'Cancelar',
        configurarTest:'Configurar o teu teste', configurarInfo:'Escolhe quantas perguntas e que tipos queres.',
        volverProyectos:'← Voltar aos meus projetos', empezar:'Começar teste',
        otroDoc:'📄 Novo documento', nuevoTest:'Novo teste', revisarRespuestas:'Rever respostas',
        leyendo:'A ler o documento...', generando:'A gerar perguntas... demora 10-30 segundos.',
        seleccionaArchivo:'Seleciona primeiro um ficheiro.', escribeTexto:'Escreve ou cola texto primeiro.',
        urlInvalida:'Introduz um URL válido (começa por https://).',
        proyectoSinNombre:'Escreve um nome para o projeto.', preguntas:'perguntas',
        eliminarConfirm:'Eliminar este projeto? Esta ação não pode ser desfeita.',
        aciertos:'Corretas', fallos:'Erradas', total:'Total',
        nivExcelente:'Excelente!', nivBien:'Muito bem!', nivRegular:'Aprovado, continua', nivSuspenso:'Reprovado, revisa o tema',
        abandonar:'Abandonar', comprobar:'Verificar', siguiente:'Seguinte',
        numPreguntasConfig:'Número de perguntas', todas:'Todas',
        tipoLabel:'Tipo de questionário', correccionLabel:'Correção', ordenLabel:'Ordem das perguntas',
        tipoMixto:'Misto (todos os tipos)', tipoMultiple:'Só escolha múltipla', tipoVF:'Só verdadeiro/falso',
        tipoCompletar:'Só completar espaços', tipoRespCorta:'Só resposta curta',
        corrInmediata:'Imediata após cada pergunta', corrFinal:'Só no final',
        ordenAleatorio:'Aleatória', ordenSecuencial:'Sequencial (por tema)',
        flashcardLabel:'🃏 Modo Flashcard', tiempoLabel:'⏱ Limite de tempo (min):',
        penLabel:'❌ Penalização por erro', penInfo:'Afeta a nota final. As respostas em branco não penalizam.',
        penSin:'Sem penalização', pen025:'–0,25 por erro', pen05:'–0,5 por erro',
        pen1:'–1 por erro (igual a uma correta)', penTercio:'–1 por cada 3 erros', penCuarto:'–1 por cada 4 erros',
        quizyHola:'Olá! Eu sou', quizySubtexto:'Carrega os teus apontamentos e gero um teste instantaneamente',
        quizyHolaNuevo:'Bem-vindo de volta! 👋',
        quizyTienes:'Tens {n} projeto guardado. Qual estudas hoje?',
        quizyTienesPl:'Tens {n} projetos guardados. Qual estudas hoje?',
        quizyEmpiezaTitulo:'Começa por criar o teu primeiro projeto!',
        quizyEmpiezaInfo:'Clica em <strong>+ Novo projeto</strong>, carrega os teus apontamentos e a IA gerará as perguntas.',
        quizyCargarTexto:'Adiciona ficheiros, imagens, links web ou vídeos do YouTube. Escolhe idioma, nível e dificuldade. Eu gero as perguntas! 🚀',
    }
};

let idiomaUI = localStorage.getItem('generador_idioma_ui') || 'es';

function t(key) {
    var v = I18N[idiomaUI] && I18N[idiomaUI][key] !== undefined ? I18N[idiomaUI][key] : undefined;
    if (v !== undefined) return v;
    var f = I18N['es'] && I18N['es'][key] !== undefined ? I18N['es'][key] : undefined;
    return f !== undefined ? f : key;
}

function cambiarIdiomaUI(lang) {
    idiomaUI = lang;
    localStorage.setItem('generador_idioma_ui', lang);
    document.querySelectorAll('.bandera').forEach(b => {
        b.classList.toggle('activa', b.dataset.lang === lang);
    });
    aplicarTraducciones();
}

function aplicarTraducciones() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll('[data-i18n-tab]').forEach(el => {
        // Busca un span hijo con data-i18n o actualiza solo el primer nodo de texto
        const span = el.querySelector('[data-i18n]');
        if (span) { span.textContent = t(el.dataset.i18nTab); }
        else {
            const nodo = [...el.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
            if (nodo) nodo.textContent = t(el.dataset.i18nTab) + ' ';
        }
    });
    // Opciones de selects con data-i18n-opt
    document.querySelectorAll('[data-i18n-opt]').forEach(function(opt) {
        opt.textContent = t(opt.dataset.i18nOpt);
    });
    // Re-renderizar elementos dinámicos
    var btnGenerar = document.getElementById('btnGenerar');
    if (btnGenerar) btnGenerar.textContent = t('generar');
    renderizarFuentes();
    renderizarProyectos(); // incluye renderizarBienvenidaQuizy
    // Si el panel de carga está visible, actualizar también a Quizy ahí
    if (document.getElementById('panel-cargar').style.display !== 'none') {
        renderizarQuizyCargar();
    }
    // Título del header
    var h1 = document.querySelector('header h1');
    if (h1) h1.textContent = t('titulo');
}

// ============================================================
// MULTI-FUENTE
// ============================================================
let fuentesActuales = [];

async function autoAñadirArchivo(input) {
    const file = input.files[0];
    if (!file) return;
    document.getElementById('dropIcono').textContent = '⏳';
    document.getElementById('dropTextoEl').textContent = 'Leyendo ' + file.name + '...';
    try {
        mostrarCarga(t('leyendo'));
        const contenido = await leerArchivo(file);
        ocultarCarga();
        fuentesActuales.push({ tipo: 'texto', nombre: '📄 ' + file.name, contenido });
        input.value = '';
        document.getElementById('dropIcono').textContent = '✅';
        document.getElementById('dropTextoEl').textContent = 'Añadido. Pulsa para añadir otro archivo.';
        renderizarFuentes();
    } catch(e) {
        ocultarCarga();
        document.getElementById('dropIcono').textContent = '❌';
        document.getElementById('dropTextoEl').textContent = 'Error: ' + (e.message || 'No se pudo leer el archivo');
        input.value = '';
        console.error(e);
    }
}

async function autoAñadirImagenes(input) {
    const archivos = Array.from(input.files);
    if (!archivos.length) return;
    for (const file of archivos) {
        if (file.size > 4 * 1024 * 1024) {
            alert(`"${file.name}" supera los 4 MB. Redúcela antes de subirla.`);
            continue;
        }
        try {
            const dataUrl = await fileToBase64(file);
            const objUrl = URL.createObjectURL(file);
            fuentesActuales.push({ tipo: 'imagen', nombre: '🖼️ ' + file.name, contenido: dataUrl, mimeType: file.type, preview: objUrl });
        } catch(e) {
            alert('Error al leer "' + file.name + '": ' + e.message);
        }
    }
    input.value = '';
    renderizarFuentes();
    renderizarGridImagenes();
}

function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = e => resolve(e.target.result);
        r.onerror = reject;
        r.readAsDataURL(file);
    });
}

function renderizarGridImagenes() {
    const grid = document.getElementById('imagen-grid');
    if (!grid) return;
    const imagenes = fuentesActuales.filter(f => f.tipo === 'imagen');
    const thumbs = imagenes.map((f, i) => {
        const idxGlobal = fuentesActuales.indexOf(f);
        return `<div class="imagen-thumb-wrap">
            <img src="${f.preview}" alt="${f.nombre}">
            <button type="button" class="imagen-thumb-borrar" onclick="eliminarFuente(${idxGlobal})">✕</button>
        </div>`;
    }).join('');
    grid.innerHTML = thumbs + `<label class="btn-añadir-img" title="Añadir más imágenes">➕<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple onchange="autoAñadirImagenes(this)"></label>`;
    const btnGen = document.getElementById('btnGenerar');
    if (btnGen) btnGen.disabled = fuentesActuales.length === 0;
}

async function añadirFuente() {
    var _tabEl = document.querySelector('.tab-entrada.activa');
    const tabActiva = _tabEl ? _tabEl.dataset.tab : null;
    try {
        if (tabActiva === 'archivo') {
            // El archivo se añade automáticamente al seleccionarlo
            alert('Selecciona un archivo haciendo clic en la zona de arriba.');
            return;
        } else if (tabActiva === 'texto') {
            const texto = document.getElementById('textoEntrada').value.trim();
            if (!texto) { alert(t('escribeTexto')); return; }
            const preview = texto.slice(0, 45).replace(/\n/g, ' ') + (texto.length > 45 ? '…' : '');
            fuentesActuales.push({ tipo: 'texto', nombre: '📝 ' + preview, contenido: texto });
            document.getElementById('textoEntrada').value = '';
        } else if (tabActiva === 'url') {
            let url = document.getElementById('urlEntrada').value.trim();
            if (!url) { alert(t('urlInvalida')); return; }
            if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
            const host = (() => { try { return new URL(url).hostname; } catch(e) { return url; } })();
            fuentesActuales.push({ tipo: 'url', nombre: '🌐 ' + host, contenido: url });
            document.getElementById('urlEntrada').value = '';
        } else if (tabActiva === 'youtube') {
            let url = document.getElementById('youtubeEntrada').value.trim();
            if (!url) { alert('Introduce una URL de YouTube.'); return; }
            if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
            if (!/youtube\.com|youtu\.be/i.test(url)) { alert('La URL no parece ser de YouTube. Usa youtube.com o youtu.be'); return; }
            var _ytM = url.match(/(?:v=|youtu\.be\/|shorts\/)([a-zA-Z0-9_-]{11})/);
            const videoId = (_ytM && _ytM[1]) ? _ytM[1] : url;
            fuentesActuales.push({ tipo: 'url', nombre: '▶ YouTube: ' + videoId, contenido: url });
            document.getElementById('youtubeEntrada').value = '';
        }
        renderizarFuentes();
    } catch(e) { ocultarCarga(); alert(e.message); }
}

function eliminarFuente(idx) {
    fuentesActuales.splice(idx, 1);
    renderizarFuentes();
    renderizarGridImagenes();
}

function renderizarFuentes() {
    const zona = document.getElementById('lista-fuentes');
    if (!zona) return;
    const btnGen = document.getElementById('btnGenerar');
    if (fuentesActuales.length === 0) {
        zona.innerHTML = `<p class="fuentes-vacio">${t('sinFuentes')}</p>`;
        if (btnGen) btnGen.disabled = true;
        return;
    }
    if (btnGen) btnGen.disabled = false;
    zona.innerHTML = fuentesActuales.map((f, i) => `
        <div class="fuente-chip">
            <span title="${f.nombre}">${f.nombre.length > 38 ? f.nombre.slice(0,38)+'…' : f.nombre}</span>
            <button type="button" class="fuente-chip-borrar" onclick="eliminarFuente(${i})">✕</button>
        </div>`).join('');
}

// ============================================================
// GESTIÓN DE PROYECTOS (localStorage)
// ============================================================
const STORAGE_KEY = 'generador_tests_proyectos';
let preguntasPendientesGuardar = [];
let fragmentosPendientesGuardar = {};

function obtenerProyectos() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
    catch (e) { return []; }
}

function guardarProyecto(nombre, preguntas, fragmentos) {
    const proyectos = obtenerProyectos();
    const id = 'p_' + Date.now();
    proyectos.unshift({
        id,
        nombre: nombre.trim() || 'Proyecto sin nombre',
        fecha: new Date().toLocaleDateString('es-ES'),
        numPreguntas: preguntas.length,
        preguntas,
        fragmentos
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(proyectos));
    return id;
}

function eliminarProyecto(id) {
    if (!confirm(t('eliminarConfirm'))) return;
    const proyectos = obtenerProyectos().filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(proyectos));
    renderizarProyectos();
}

function cargarProyecto(id) {
    const proyecto = obtenerProyectos().find(p => p.id === id);
    if (!proyecto) return;
    bancoPreguntas = proyecto.preguntas;
    proyectoActualId = id; // Feature 3 & 6
    Object.keys(fragmentosPdf).forEach(k => { if (k.startsWith('_q_')) delete fragmentosPdf[k]; });
    Object.assign(fragmentosPdf, proyecto.fragmentos || {});
    irAPanelConfig();
}

function recopilarFragmentosActuales() {
    const frags = {};
    bancoPreguntas.forEach(p => {
        if (p.referencia && fragmentosPdf[p.referencia]) {
            frags[p.referencia] = fragmentosPdf[p.referencia];
        }
    });
    return frags;
}

function renderizarProyectos() {
    const proyectos = obtenerProyectos();
    const lista = document.getElementById('lista-proyectos');
    if (proyectos.length === 0) {
        lista.innerHTML = '<div class="proyectos-vacio">'
            + '<div style="display:flex;align-items:center;justify-content:center;gap:14px;margin-bottom:6px;">'
            + '<div class="quizy-robot-anim">' + owlSVG('feliz', 90) + '</div>'
            + '<div class="buho-burbuja-lado quizy-burbuja-anim">'
            + t('quizyHola') + ' <strong>Quizy</strong> 🎓'
            + '<br><small style="font-weight:400;opacity:0.85;" id="quizy-subtexto-vacio"></small>'
            + '<span style="display:inline-block;animation:cursor-parpadea 0.7s infinite;color:#0d9488;font-weight:700;" id="quizy-cursor-vacio">|</span>'
            + '</div>'
            + '</div>'
            + '<p style="margin-top:10px;"><strong>' + t('quizyEmpiezaTitulo') + '</strong></p>'
            + '<p>' + t('quizyEmpiezaInfo') + '</p>'
            + '</div>';

        // Typewriter en el estado vacío
        setTimeout(function() {
            var textoEl = document.getElementById('quizy-subtexto-vacio');
            var cursorEl = document.getElementById('quizy-cursor-vacio');
            if (!textoEl) return;
            var subtexto = t('quizySubtexto');
            var i = 0;
            var intervalo = setInterval(function() {
                if (i < subtexto.length) {
                    textoEl.textContent += subtexto.charAt(i);
                    i++;
                } else {
                    clearInterval(intervalo);
                    setTimeout(function() {
                        if (cursorEl && cursorEl.parentNode) cursorEl.style.display = 'none';
                    }, 3000);
                }
            }, 38);
        }, 700);
        return;
    }
    const erroresTodos = obtenerErrores();
    const statsTodos = obtenerStats();
    lista.innerHTML = proyectos.map(p => {
        const numErrores = (erroresTodos[p.id] || []).length;
        const badgeError = numErrores > 0 ? `<span class="badge-errores">${numErrores} errores</span>` : '';
        const histP = statsTodos[p.id];
        const ultimaNota = histP && histP.length > 0 ? `<span style="font-size:12px;color:#6b7280"> &nbsp;·&nbsp; Último: ${histP[histP.length-1].porcentaje}%</span>` : '';
        return `
        <div class="proyecto-card" onclick="cargarProyecto('${p.id}')">
            <div class="proyecto-icono">📘</div>
            <div class="proyecto-info">
                <h3>${p.nombre}${badgeError}</h3>
                <span>${p.numPreguntas} ${t('preguntas')} &nbsp;·&nbsp; ${p.fecha}${p.numPreguntas >= 100 ? ' &nbsp;·&nbsp; <strong style="color:#0d9488">máx.</strong>' : ''}${ultimaNota}</span>
            </div>
            <div class="proyecto-acciones">
                ${p.numPreguntas < 100 ? `<button type="button" class="proyecto-añadir-btn" onclick="btnAnadirAProyecto('${p.id}',event)" title="Añadir más preguntas">➕</button>` : ''}
                <button type="button" class="proyecto-borrar" onclick="btnEliminarProyecto('${p.id}',event)" title="Eliminar proyecto">🗑️</button>
            </div>
        </div>`;
    }).join('');

    // Sincronizar siempre el banner con el estado actual de proyectos
    renderizarBienvenidaQuizy();
}

function mostrarPanelProyectos() {
    document.getElementById('panel-proyectos').style.display = 'block';
    document.getElementById('panel-cargar').style.display = 'none';
    document.getElementById('panel-inicio').style.display = 'none';
    document.getElementById('panel-pregunta').style.display = 'none';
    document.getElementById('panel-resultados').style.display = 'none';
    renderizarBienvenidaQuizy();
    renderizarProyectos();
}

function renderizarBienvenidaQuizy() {
    var el = document.getElementById('robot-bienvenida');
    if (!el) return;
    var proyectos = obtenerProyectos();

    // Sin proyectos: el robot ya aparece en el estado vacío — ocultamos el banner
    if (proyectos.length === 0) {
        el.style.display = 'none';
        return;
    }
    el.style.display = '';

    var saludo = t('quizyHolaNuevo');
    var subtexto = t(proyectos.length === 1 ? 'quizyTienes' : 'quizyTienesPl').replace('{n}', proyectos.length);

    el.innerHTML = '<div class="quizy-robot-anim">' + owlSVG('feliz', 78) + '</div>'
        + '<div class="buho-burbuja-lado quizy-burbuja-anim">'
        + saludo
        + '<br><small style="font-weight:400;opacity:0.85;" id="quizy-subtexto"></small>'
        + '<span style="display:inline-block;animation:cursor-parpadea 0.7s infinite;opacity:1;color:#0d9488;font-weight:700;" id="quizy-cursor">|</span>'
        + '</div>';

    // Typewriter: empieza cuando termina la animación del bocadillo
    setTimeout(function() {
        var textoEl = document.getElementById('quizy-subtexto');
        var cursorEl = document.getElementById('quizy-cursor');
        if (!textoEl) return;
        var i = 0;
        var intervalo = setInterval(function() {
            if (i < subtexto.length) {
                textoEl.textContent += subtexto.charAt(i);
                i++;
            } else {
                clearInterval(intervalo);
                // Cursor parpadea 3 segundos más y desaparece
                setTimeout(function() {
                    if (cursorEl && cursorEl.parentNode) cursorEl.style.display = 'none';
                }, 3000);
            }
        }, 38);
    }, 900);
}

let proyectoEnEdicion = null;

function irAPanelCargar() {
    fuentesActuales = [];
    proyectoEnEdicion = null;
    document.getElementById('banner-edicion').style.display = 'none';
    renderizarFuentes();
    renderizarGridImagenes();
    document.getElementById('panel-proyectos').style.display = 'none';
    document.getElementById('panel-cargar').style.display = 'block';
    renderizarQuizyCargar();
}

function renderizarQuizyCargar() {
    var el = document.getElementById('quizy-cargar');
    if (!el) return;
    el.innerHTML = '<div class="quizy-robot-anim">' + owlSVG('animar', 72) + '</div>'
        + '<div class="buho-burbuja-lado quizy-burbuja-anim" style="max-width:260px;">'
        + t('quizyHola') + ' <strong>Quizy</strong> 🎓'
        + '<br><small style="font-weight:400;opacity:0.85;" id="quizy-txt-cargar"></small>'
        + '<span style="display:inline-block;animation:cursor-parpadea 0.7s infinite;color:#0d9488;font-weight:700;" id="quizy-cur-cargar">|</span>'
        + '</div>';

    setTimeout(function() {
        var textoEl = document.getElementById('quizy-txt-cargar');
        var cursorEl = document.getElementById('quizy-cur-cargar');
        if (!textoEl) return;
        var texto = t('quizyCargarTexto');
        var i = 0;
        var intervalo = setInterval(function() {
            if (i < texto.length) {
                textoEl.textContent += texto.charAt(i);
                i++;
            } else {
                clearInterval(intervalo);
                setTimeout(function() {
                    if (cursorEl && cursorEl.parentNode) cursorEl.style.display = 'none';
                }, 3000);
            }
        }, 30);
    }, 800);
}

function añadirAProyecto(id) {
    const proyecto = obtenerProyectos().find(p => p.id === id);
    if (!proyecto) return;
    proyectoEnEdicion = id;
    fuentesActuales = [];
    renderizarFuentes();

    const hueco = 100 - proyecto.numPreguntas;
    document.getElementById('banner-nombre-proyecto').textContent = proyecto.nombre;
    document.getElementById('banner-contador-preguntas').textContent =
        ` · ${proyecto.numPreguntas}/100 preguntas — puedes añadir hasta ${hueco} más`;
    document.getElementById('numGenerar').max = hueco;
    document.getElementById('numGenerar').value = Math.min(25, hueco);
    document.getElementById('banner-edicion').style.display = 'flex';

    document.getElementById('panel-proyectos').style.display = 'none';
    document.getElementById('panel-cargar').style.display = 'block';
}

function cancelarEdicionProyecto() {
    proyectoEnEdicion = null;
    document.getElementById('banner-edicion').style.display = 'none';
    document.getElementById('numGenerar').max = 100;
    mostrarPanelProyectos();
}

function mostrarModalNombre(numPreguntas) {
    if (proyectoEnEdicion) {
        const proyecto = obtenerProyectos().find(p => p.id === proyectoEnEdicion);
        const existentes = proyecto ? proyecto.numPreguntas : 0;
        const total = Math.min(100, existentes + numPreguntas);
        const añadidas = total - existentes;
        document.getElementById('numPreguntasGeneradas').textContent = añadidas;
        document.getElementById('inputNombreProyecto').closest('.modal-nombre-inner').querySelector('p').innerHTML =
            `Se añadirán <strong>${añadidas}</strong> preguntas a <strong>${(proyecto ? proyecto.nombre : '')}</strong>. Total: ${total}/100.`;
        document.getElementById('inputNombreProyecto').style.display = 'none';
        document.querySelector('[onclick="confirmarGuardarProyecto()"]').textContent = 'Añadir al proyecto';
    } else {
        document.getElementById('numPreguntasGeneradas').textContent = numPreguntas;
        document.getElementById('inputNombreProyecto').style.display = '';
        document.getElementById('inputNombreProyecto').value = '';
        document.querySelector('[onclick="confirmarGuardarProyecto()"]').textContent = t('guardarBtn');
    }
    document.getElementById('modalNombreProyecto').classList.add('activo');
    if (!proyectoEnEdicion) setTimeout(() => document.getElementById('inputNombreProyecto').focus(), 100);
}

function cerrarModalNombre() {
    document.getElementById('modalNombreProyecto').classList.remove('activo');
}

function confirmarGuardarProyecto() {
    if (proyectoEnEdicion) {
        // Modo añadir a proyecto existente
        cerrarModalNombre();
        const proyectos = obtenerProyectos();
        const idx = proyectos.findIndex(p => p.id === proyectoEnEdicion);
        if (idx === -1) { mostrarPanelProyectos(); return; }

        const existentes = proyectos[idx].preguntas || [];
        const merged = [...existentes, ...preguntasPendientesGuardar].slice(0, 100);
        proyectos[idx].preguntas = merged;
        proyectos[idx].numPreguntas = merged.length;
        proyectos[idx].fragmentos = Object.assign({}, proyectos[idx].fragmentos || {}, fragmentosPendientesGuardar);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(proyectos));

        // Restaurar fragmentos en memoria
        Object.assign(fragmentosPdf, fragmentosPendientesGuardar);
        bancoPreguntas = merged;
        proyectoActualId = proyectoEnEdicion; // Feature 3 & 6
        proyectoEnEdicion = null;
        document.getElementById('numGenerar').max = 100;
        irAPanelConfig();
        return;
    }

    // Modo nuevo proyecto
    const nombre = document.getElementById('inputNombreProyecto').value.trim();
    if (!nombre) {
        document.getElementById('inputNombreProyecto').focus();
        return;
    }
    cerrarModalNombre();
    const nuevoId = guardarProyecto(nombre, preguntasPendientesGuardar, fragmentosPendientesGuardar);
    bancoPreguntas = preguntasPendientesGuardar;
    proyectoActualId = nuevoId; // Feature 3 & 6
    irAPanelConfig();
}

// ============================================================
// PWA — Instalación como app
// ============================================================
var _pwaPrompt = null;

window.addEventListener('beforeinstallprompt', function(e) {
    e.preventDefault();
    _pwaPrompt = e;
    var btn = document.getElementById('btnInstalarPWA');
    if (btn) btn.style.display = 'inline-block';
});

window.addEventListener('appinstalled', function() {
    var btn = document.getElementById('btnInstalarPWA');
    if (btn) btn.style.display = 'none';
    _pwaPrompt = null;
});

function instalarPWA() {
    if (_pwaPrompt) {
        _pwaPrompt.prompt();
        _pwaPrompt.userChoice.then(function(r) {
            if (r.outcome === 'accepted') {
                var btn = document.getElementById('btnInstalarPWA');
                if (btn) btn.style.display = 'none';
            }
            _pwaPrompt = null;
        });
    }
}

function cerrarBannerIOS() {
    var b = document.getElementById('iosInstallBanner');
    if (b) b.style.display = 'none';
    localStorage.setItem('quizy_ios_banner_cerrado', '1');
}

// Detectar iOS Safari y mostrar banner si no se ha cerrado antes
(function() {
    var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    var standalone = window.navigator.standalone || window.matchMedia('(display-mode: standalone)').matches;
    var cerrado = localStorage.getItem('quizy_ios_banner_cerrado');
    if (isIOS && !standalone && !cerrado) {
        setTimeout(function() {
            var b = document.getElementById('iosInstallBanner');
            if (b) b.style.display = 'flex';
        }, 3000);
    }
})();

// Registrar Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('sw.js').catch(function() {});
    });
}

document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && document.getElementById('modalNombreProyecto').classList.contains('activo')) {
        confirmarGuardarProyecto();
    }
});

// ============================================================
// PANTALLA DE CARGA: PDF/TXT + proxy Cloudflare → Mistral
// ============================================================
const PROXY_URL = 'https://gemini-proxy.pedrojimenezdiaz.workers.dev/';

let bancoCurated = bancoPreguntas.slice(); // copia de las 100 preguntas prevalidadas
const fragmentosCurated = Object.assign({}, fragmentosPdf);
let textoDocumento = '';

function cambiarTabEntrada(tab) {
    document.querySelectorAll('.tab-entrada').forEach(t => t.classList.toggle('activa', t.dataset.tab === tab));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.toggle('activo', c.id === 'tab-' + tab));
}

function mostrarCarga(mensaje) {
    document.getElementById('estadoCargaTexto').textContent = mensaje;
    document.getElementById('estadoCarga').classList.add('activo');
}
function ocultarCarga() {
    document.getElementById('estadoCarga').classList.remove('activo');
}

async function leerArchivo(file) {
    if (!file) throw new Error('No has seleccionado ningún archivo.');
    const nombre = file.name.toLowerCase();
    if (nombre.endsWith('.txt') || file.type === 'text/plain') return await file.text();
    if (nombre.endsWith('.pdf') || file.type === 'application/pdf') return await extraerTextoPdf(file);
    if (nombre.endsWith('.docx')) return await extraerTextoDocx(file);
    if (nombre.endsWith('.doc')) throw new Error('Formato .doc no compatible. Ábrelo en Word y guárdalo como .docx');
    if (nombre.endsWith('.pptx')) return await extraerTextoPptx(file);
    if (nombre.endsWith('.ppt')) throw new Error('Formato .ppt no compatible. Ábrelo en PowerPoint y guárdalo como .pptx');
    throw new Error('Tipo de archivo no soportado. Usa PDF, Word (.docx), PowerPoint (.pptx) o TXT.');
}

async function extraerTextoDocx(file) {
    if (typeof mammoth === 'undefined') throw new Error('mammoth.js no se cargó. Conéctate a internet la primera vez.');
    const result = await mammoth.extractRawValue({ arrayBuffer: await file.arrayBuffer() });
    if (!result.value || result.value.trim().length < 10) throw new Error('No se pudo extraer texto del archivo Word.');
    return result.value;
}

async function extraerTextoPptx(file) {
    if (typeof JSZip === 'undefined') throw new Error('JSZip no se cargó. Conéctate a internet la primera vez.');
    const zip = await JSZip.loadAsync(await file.arrayBuffer());
    const slideFiles = Object.keys(zip.files)
        .filter(n => /^ppt\/slides\/slide\d+\.xml$/.test(n))
        .sort((a, b) => parseInt(a.match(/\d+/)[0]) - parseInt(b.match(/\d+/)[0]));
    if (!slideFiles.length) throw new Error('No se encontraron diapositivas en el archivo.');
    let texto = '';
    for (const sn of slideFiles) {
        const xml = await zip.files[sn].async('text');
        const re = /<a:t[^>]*>([\s\S]*?)<\/a:t>/g;
        const partes = [];
        let m;
        while ((m = re.exec(xml)) !== null) { if (m[1].trim()) partes.push(m[1].trim()); }
        if (partes.length) texto += partes.join(' ') + '\n\n';
    }
    if (!texto.trim()) throw new Error('No se pudo extraer texto de la presentación.');
    return texto;
}

async function extraerTextoPdf(file) {
    if (typeof pdfjsLib === 'undefined') {
        throw new Error('PDF.js no se ha podido cargar. Conéctate a internet la primera vez o usa un .txt / pega el texto.');
    }
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    const buf = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
    let texto = '';
    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const lineas = {};
        content.items.forEach(item => {
            const y = Math.round(item.transform[5]);
            lineas[y] = (lineas[y] || '') + item.str + ' ';
        });
        const yKeys = Object.keys(lineas).map(Number).sort((a, b) => b - a);
        texto += yKeys.map(y => lineas[y].trim()).filter(Boolean).join('\n') + '\n\n';
    }
    return texto.trim();
}


function adaptarPreguntaGemini(p, idx) {
    const referencia = '_q_' + idx;
    const q = {
        tipo: p.tipo,
        tema: p.tema || 'General',
        enunciado: p.enunciado || '',
        explicacion: p.explicacion || '',
        referencia
    };
    // Feature 4: pista
    if (p.pista) q.pista = p.pista;
    // Feature 10: enunciado secundario
    if (p.enunciadoSecundario) q.enunciadoSecundario = p.enunciadoSecundario;

    if (p.tipo === 'opcion-multiple') {
        q.opciones = Array.isArray(p.opciones) ? p.opciones : [];
        q.correcta = (typeof p.correcta === 'number') ? p.correcta : 0;
    } else if (p.tipo === 'verdadero-falso') {
        q.correcta = !!p.correctaBool;
    } else if (p.tipo === 'completar') {
        q.respuestasValidas = Array.isArray(p.respuestasValidas) ? p.respuestasValidas : [];
    } else if (p.tipo === 'respuesta-corta') {
        q.respuestasValidas = Array.isArray(p.respuestasValidas) ? p.respuestasValidas : [];
        q.palabrasClave = Array.isArray(p.palabrasClave) ? p.palabrasClave : [];
        q.minimoClaves = p.minimoClaves || 1;
    }
    // Guardar fragmento dinámicamente
    fragmentosPdf[referencia] = {
        titulo: q.tema,
        subtitulo: 'Fragmento del documento original',
        texto: p.fragmento || 'No se ha proporcionado fragmento de referencia.'
    };
    return q;
}

async function generarConIA() {
    if (fuentesActuales.length === 0) { alert(t('sinFuentes')); return; }
    const num = Math.max(5, Math.min(100, parseInt(document.getElementById('numGenerar').value) || 25));
    const nivel = document.getElementById('nivelEducativo').value;
    var _idEl = document.getElementById('idiomaPreguntas');
    const idioma = _idEl ? _idEl.value : 'español';

    const textoCombinado = fuentesActuales.filter(f => f.tipo === 'texto').map(f => f.contenido).join('\n\n---\n\n');
    const urls = fuentesActuales.filter(f => f.tipo === 'url').map(f => f.contenido);
    const imagenes = fuentesActuales.filter(f => f.tipo === 'imagen').map(f => ({ data: f.contenido, mimeType: f.mimeType }));

    const payload = { num, nivel, idioma };
    // Feature 1: dificultad
    const difEl = document.getElementById('nivelDificultad');
    if (difEl) payload.dificultad = difEl.value;
    // Feature 10: idioma secundario
    const idiomaSecEl = document.getElementById('idiomaSecundario');
    if (idiomaSecEl && idiomaSecEl.value) payload.idiomaSecundario = idiomaSecEl.value;

    if (textoCombinado) payload.texto = textoCombinado;
    if (urls.length) payload.urls = urls;
    if (imagenes.length) payload.imagenes = imagenes;
    textoDocumento = textoCombinado || urls[0] || '';

    try {

        mostrarCarga(t('generando'));

        const resp = await fetch(PROXY_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!resp.ok) {
            const errText = await resp.text();
            let msg = 'Error ' + resp.status;
            try {
                const errJson = JSON.parse(errText);
                // Intentar leer el mensaje de Gemini directamente
                msg = (errJson && errJson.error && errJson.error.message)
                    || (errJson && errJson.error)
                    || msg;
            } catch (e) { msg = errText || msg; }
            if (resp.status === 429) {
                msg = 'Límite de peticiones alcanzado (HTTP 429).\n\nEsto suele pasar si la API key del Worker es incorrecta o fue revocada. Verifica en Cloudflare → Workers → gemini-proxy → Settings → Variables and Secrets que GEMINI_API_KEY tiene una clave válida y recién generada.\n\nDetalle: ' + msg;
            }
            if (resp.status === 403) {
                msg = 'Acceso denegado (HTTP 403). La API key puede ser inválida o no tener permisos para Gemini.\n\nDetalle: ' + msg;
            }
            if (resp.status === 500) {
                msg = 'Error en el servidor proxy (HTTP 500). Puede que falte configurar GEMINI_API_KEY en el Worker.\n\nDetalle: ' + msg;
            }
            throw new Error(msg);
        }

        const data = await resp.json();
        const jsonText = data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0] ? data.candidates[0].content.parts[0].text : null;
        if (!jsonText) throw new Error('La IA no devolvió contenido. Inténtalo de nuevo.');

        let respuesta;
        try { respuesta = JSON.parse(jsonText); }
        catch (e) { throw new Error('Respuesta de la IA no válida. Inténtalo de nuevo.'); }

        if (!respuesta || !Array.isArray(respuesta.preguntas) || respuesta.preguntas.length === 0) {
            throw new Error('La IA no generó preguntas. Prueba con un texto más largo o más detallado.');
        }

        // Feature 2: leer resumen
        resumenActual = Array.isArray(respuesta.resumen) ? respuesta.resumen : [];

        Object.keys(fragmentosPdf).forEach(k => { if (k.startsWith('_q_')) delete fragmentosPdf[k]; });

        preguntasPendientesGuardar = respuesta.preguntas
            .filter(p => p && p.tipo && p.enunciado)
            .map((p, idx) => adaptarPreguntaGemini(p, idx));

        fragmentosPendientesGuardar = recopilarFragmentosActuales();

        ocultarCarga();
        mostrarModalNombre(preguntasPendientesGuardar.length);
    } catch (err) {
        ocultarCarga();
        alert('No se pudo generar el test:\n\n' + err.message);
    }
}

function cargarEjemploPrevalidado() {
    preguntasPendientesGuardar = bancoCurated.slice();
    fragmentosPendientesGuardar = Object.assign({}, fragmentosCurated);
    Object.keys(fragmentosPdf).forEach(k => { if (k.startsWith('_q_')) delete fragmentosPdf[k]; });
    Object.assign(fragmentosPdf, fragmentosCurated);
    document.getElementById('inputNombreProyecto').value = 'Flexibilidad – 3º ESO';
    mostrarModalNombre(preguntasPendientesGuardar.length);
}

function irAPanelConfig() {
    document.getElementById('panel-cargar').style.display = 'none';
    document.getElementById('panel-pregunta').style.display = 'none';
    document.getElementById('panel-resultados').style.display = 'none';
    document.getElementById('panel-inicio').style.display = 'block';
    actualizarTotalDisponibles();
    mostrarResumenIA(); // Feature 2
}

function volverACarga() {
    mostrarPanelProyectos();
}

function ponerNumero(n) {
    document.getElementById('numPreguntas').value = n;
}

function actualizarTotalDisponibles() {
    const modo = document.getElementById('modoTest').value;
    let total = bancoPreguntas.length;
    if (modo !== 'mixto') {
        total = bancoPreguntas.filter(p => p.tipo === modo).length;
    }
    document.getElementById('textoTotalDisponibles').textContent = `(disponibles: ${total} — 0 = todas)`;
    document.getElementById('numPreguntas').max = total;
}

function empezarTest() {
    let num = parseInt(document.getElementById('numPreguntas').value);
    if (isNaN(num) || num < 0) num = 10;
    const modo = document.getElementById('modoTest').value;
    const feedback = document.getElementById('feedbackInmediato').value;
    const orden = document.getElementById('orden').value;

    // Feature 5 & 8: leer toggles
    const usarFlashcard = document.getElementById('modoFlashcard') && document.getElementById('modoFlashcard').checked;
    const usarTimer = document.getElementById('modoTemporizador') && document.getElementById('modoTemporizador').checked;
    var _timerEl = document.getElementById('minutosTemporizador');
    const minutosTimer = parseInt(_timerEl ? _timerEl.value : '10');

    configActual = { num, modo, feedback, orden, flashcard: usarFlashcard };

    let pool = bancoPreguntas.slice();
    if (modo !== 'mixto') {
        pool = pool.filter(p => p.tipo === modo);
    }

    if (pool.length === 0) {
        alert('No hay preguntas de ese tipo en el banco. Prueba con otro tipo.');
        return;
    }

    if (num > pool.length) {
        alert(`Solo hay ${pool.length} preguntas disponibles con esa configuración. Se usarán todas.`);
        num = 0;
    }

    if (orden === 'aleatorio') {
        pool = barajar(pool);
    }

    if (num > 0 && pool.length > num) {
        pool = pool.slice(0, num);
    }

    preguntasActuales = pool;
    indiceActual = 0;
    aciertos = 0;
    respuestasUsuario = [];
    mostrandoSecundario = false; // Feature 10: resetear toggle bilingüe

    document.getElementById('panel-inicio').style.display = 'none';
    document.getElementById('panel-resultados').style.display = 'none';
    document.getElementById('panel-pregunta').style.display = 'block';

    // Feature 8: iniciar temporizador
    detenerTemporizador();
    if (usarTimer && minutosTimer > 0) {
        iniciarTemporizador(minutosTimer * 60);
    }

    // Feature 5: modo flashcard
    if (usarFlashcard) {
        mostrarFlashcard(0);
    } else {
        mostrarPregunta();
    }
}

// ============================================================
// FEATURES NUEVAS
// ============================================================

// --- Variables globales nuevas ---
let resumenActual = [];
const ERRORES_KEY = 'generador_errores';
const STATS_KEY = 'generador_stats';
let proyectoActualId = null; // ID del proyecto en juego
let timerInterval = null;
let timerSegundosRestantes = 0;

// ============================================================
// FEATURE 2: Resumen IA
// ============================================================
function mostrarResumenIA() {
    const existente = document.getElementById('resumen-ia');
    if (existente) existente.remove();
    if (!resumenActual || resumenActual.length === 0) return;
    const div = document.createElement('div');
    div.id = 'resumen-ia';
    div.innerHTML = '<h3>📋 Resumen del documento</h3><ul>'
        + resumenActual.map(p => '<li>' + p + '</li>').join('')
        + '</ul>';
    const panelInicio = document.getElementById('panel-inicio');
    panelInicio.insertBefore(div, panelInicio.firstChild);
}

// ============================================================
// FEATURE 3: Repaso inteligente de errores
// ============================================================
function obtenerErrores() {
    try { return JSON.parse(localStorage.getItem(ERRORES_KEY) || '{}'); } catch(e) { return {}; }
}
function guardarErrores(errores) {
    localStorage.setItem(ERRORES_KEY, JSON.stringify(errores));
}
function registrarErroresTest(proyectoId, respuestasU) {
    if (!proyectoId) return;
    const errores = obtenerErrores();
    const enunciadosFallados = respuestasU
        .filter(r => !r.acierto)
        .map(r => r.pregunta.enunciado);
    if (enunciadosFallados.length > 0) {
        errores[proyectoId] = enunciadosFallados;
    } else {
        delete errores[proyectoId];
    }
    guardarErrores(errores);
}
function iniciarRepasoErrores() {
    if (!proyectoActualId) return;
    const errores = obtenerErrores();
    const enunciadosFallados = errores[proyectoActualId] || [];
    if (enunciadosFallados.length === 0) { mostrarToast('No hay errores guardados para este proyecto.'); return; }
    const preguntasError = bancoPreguntas.filter(p => enunciadosFallados.includes(p.enunciado));
    if (preguntasError.length === 0) { mostrarToast('Las preguntas con errores ya no están en el banco.'); return; }
    preguntasActuales = preguntasError;
    indiceActual = 0;
    aciertos = 0;
    respuestasUsuario = [];
    document.getElementById('panel-resultados').style.display = 'none';
    document.getElementById('panel-pregunta').style.display = 'block';
    mostrarPregunta();
}

// ============================================================
// FEATURE 4: Pistas (manejado en mostrarPregunta y aquí)
// ============================================================
function mostrarPista() {
    const p = preguntasActuales[indiceActual];
    const pistaTxt = document.getElementById('pista-texto');
    const btnPista = document.getElementById('btn-pista');
    if (pistaTxt && p.pista) {
        pistaTxt.textContent = p.pista;
        pistaTxt.style.display = 'block';
    }
    if (btnPista) btnPista.style.display = 'none';
}

// ============================================================
// FEATURE 5: Modo Flashcard
// ============================================================
function mostrarFlashcard(idx) {
    if (idx < 0) idx = 0;
    if (idx >= preguntasActuales.length) idx = preguntasActuales.length - 1;
    indiceActual = idx;
    var p = preguntasActuales[idx];
    var total = preguntasActuales.length;

    document.getElementById('contadorPregunta').textContent = 'Tarjeta ' + (idx + 1) + ' de ' + total;
    document.getElementById('barraProgreso').style.width = ((idx + 1) / total * 100) + '%';

    var etiqueta = document.getElementById('etiquetaTipo');
    etiqueta.className = 'etiqueta-tipo';
    etiqueta.textContent = '🃏 Repaso';

    document.getElementById('enunciado').innerHTML = '';
    document.getElementById('feedback').innerHTML = '';
    document.getElementById('btnComprobar').style.display = 'none';
    document.getElementById('btnSiguiente').style.display = 'none';
    var zonaHint = document.getElementById('zona-pista');
    if (zonaHint) zonaHint.style.display = 'none';

    var respuestaCorrecta = '';
    if (p.tipo === 'opcion-multiple') respuestaCorrecta = (p.opciones && p.opciones[p.correcta]) ? p.opciones[p.correcta] : '';
    else if (p.tipo === 'verdadero-falso') respuestaCorrecta = p.correcta ? 'Verdadero' : 'Falso';
    else if (p.respuestasValidas && p.respuestasValidas.length) respuestaCorrecta = p.respuestasValidas[p.respuestasValidas.length > 0 ? 0 : 0];

    var esPrimera = idx === 0;
    var esUltima = idx === total - 1;

    var zona = document.getElementById('zonaRespuesta');
    zona.innerHTML =
        '<div class="flashcard-container" onclick="voltearFlashcard()" title="Toca para ver la respuesta">' +
        '<div class="flashcard" id="flashcard">' +
        '<div class="flashcard-cara flashcard-frente">' +
        '<div class="fc-tema">' + (p.tema || '') + '</div>' +
        '<p class="fc-pregunta">' + p.enunciado + '</p>' +
        '<small class="fc-hint">👆 Toca para ver la respuesta</small>' +
        '</div>' +
        '<div class="flashcard-cara flashcard-dorso">' +
        '<div class="fc-tema" style="opacity:0.7">' + (p.tema || '') + '</div>' +
        '<p class="fc-respuesta">' + respuestaCorrecta + '</p>' +
        (p.explicacion ? '<p class="fc-explicacion">' + p.explicacion + '</p>' : '') +
        (p.referencia ? '<button type="button" class="btn-ver-texto" style="margin-top:12px;font-size:12px;" onclick="abrirFragmento(\'' + p.referencia + '\')">📖 Ver en el texto</button>' : '') +
        '</div></div></div>' +
        '<div class="fc-nav">' +
        '<button type="button" class="fc-btn-nav" onclick="mostrarFlashcard(' + (idx - 1) + ')" ' + (esPrimera ? 'disabled' : '') + '>⬅ Anterior</button>' +
        '<span class="fc-progreso">' + (idx + 1) + ' / ' + total + '</span>' +
        (esUltima
            ? '<button type="button" class="fc-btn-fin" onclick="mostrarPanelProyectos()">🏠 Volver al inicio</button>'
            : '<button type="button" class="fc-btn-nav fc-btn-siguiente" onclick="mostrarFlashcard(' + (idx + 1) + ')">Siguiente ➡</button>'
        ) +
        '</div>';
}

function voltearFlashcard() {
    var fc = document.getElementById('flashcard');
    if (fc) fc.classList.toggle('volteada');
}

// ============================================================
// FEATURE 6: Estadísticas de progreso
// ============================================================
function obtenerStats() {
    try { return JSON.parse(localStorage.getItem(STATS_KEY) || '{}'); } catch(e) { return {}; }
}
function guardarStat(proyectoId, porcentaje, aciertosN, totalN) {
    if (!proyectoId) return;
    const stats = obtenerStats();
    if (!stats[proyectoId]) stats[proyectoId] = [];
    stats[proyectoId].push({
        fecha: new Date().toLocaleDateString('es-ES'),
        porcentaje,
        aciertos: aciertosN,
        total: totalN
    });
    // Guardar máximo 20 entradas
    if (stats[proyectoId].length > 20) stats[proyectoId] = stats[proyectoId].slice(-20);
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
}
function mostrarHistorialStats(proyectoId) {
    const zona = document.getElementById('historial-stats');
    if (!zona || !proyectoId) return;
    const stats = obtenerStats();
    const historial = stats[proyectoId] || [];
    if (historial.length === 0) { zona.innerHTML = ''; return; }
    const barras = historial.map(h => {
        const alto = Math.max(4, Math.round(h.porcentaje * 40 / 100));
        const color = h.porcentaje >= 70 ? '#10b981' : h.porcentaje >= 50 ? '#f59e0b' : '#ef4444';
        return '<div class="stats-barra" style="height:' + alto + 'px; background:' + color + ';" title="' + h.fecha + ': ' + h.porcentaje + '%"></div>';
    }).join('');
    zona.innerHTML = '<p style="font-size:12px; color:#6b7280; margin-bottom:4px;">Historial de resultados</p>'
        + '<div class="stats-historial">' + barras + '</div>';
}

// ============================================================
// FEATURE 7: Reformular explicación
// ============================================================
async function reformularExplicacion() {
    const p = preguntasActuales[indiceActual];
    const btn = document.querySelector('.btn-reformular');
    if (!btn || !p) return;
    const respUsuario = respuestasUsuario[respuestasUsuario.length - 1];
    const respuestaCorrecta = p.tipo === 'opcion-multiple' ? p.opciones[p.correcta]
        : p.tipo === 'verdadero-falso' ? (p.correcta ? 'Verdadero' : 'Falso')
        : (p.respuestasValidas && p.respuestasValidas[0]) || '';

    btn.textContent = '⏳ Generando...';
    btn.disabled = true;

    try {
        const payload = {
            tipo: 'reformular',
            enunciado: p.enunciado,
            respuestaUsuario: respUsuario ? respUsuario.respuesta : '',
            respuestaCorrecta,
            explicacionOriginal: p.explicacion,
            idioma: configActual.idioma || 'español'
        };
        const resp = await fetch(PROXY_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (!resp.ok) throw new Error('Error ' + resp.status);
        const data = await resp.json();
        const texto = (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0] ? data.candidates[0].content.parts[0].text : null) || data.explicacion || '';
        let nueva = texto;
        try { const parsed = JSON.parse(texto); nueva = parsed.explicacion || texto; } catch(e) {}
        // Actualizar la explicación visible en el feedback
        const fb = document.getElementById('feedback');
        const parrafoExplicacion = fb ? fb.querySelector('.explicacion-reformulada') : null;
        if (parrafoExplicacion) {
            parrafoExplicacion.textContent = nueva;
        } else if (fb) {
            const span = document.createElement('div');
            span.className = 'explicacion-reformulada';
            span.style.cssText = 'margin-top:8px; padding:8px 12px; background:#f0fdf4; border-left:3px solid #10b981; border-radius:6px; font-size:14px;';
            span.textContent = nueva;
            // Insertar antes del btn-reformular
            const btnRef = fb.querySelector('.btn-reformular');
            if (btnRef) fb.insertBefore(span, btnRef);
            else fb.appendChild(span);
        }
        btn.textContent = '🔄 Explícamelo de otra manera';
        btn.disabled = false;
    } catch(e) {
        btn.textContent = '🔄 Explícamelo de otra manera';
        btn.disabled = false;
        mostrarToast('No se pudo reformular. Inténtalo de nuevo.');
    }
}

// ============================================================
// FEATURE 8: Temporizador
// ============================================================
function iniciarTemporizador(segundos) {
    timerSegundosRestantes = segundos;
    const wrap = document.getElementById('timer-wrap');
    const display = document.getElementById('timerDisplay');
    if (wrap) wrap.style.display = 'block';
    actualizarDisplayTimer();
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timerSegundosRestantes--;
        actualizarDisplayTimer();
        if (timerSegundosRestantes <= 0) {
            detenerTemporizador();
            mostrarToast('⏱ Tiempo agotado');
            mostrarResultados();
        }
    }, 1000);
}
function actualizarDisplayTimer() {
    const display = document.getElementById('timerDisplay');
    if (!display) return;
    const m = Math.floor(timerSegundosRestantes / 60);
    const s = timerSegundosRestantes % 60;
    display.textContent = '⏱ ' + String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
    if (timerSegundosRestantes <= 30) display.className = 'timer-display urgente';
    else display.className = 'timer-display';
}
function detenerTemporizador() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    const wrap = document.getElementById('timer-wrap');
    if (wrap) wrap.style.display = 'none';
}

// ============================================================
// FEATURE 9: Compartir test / Toast / Carga por URL
// ============================================================
function mostrarToast(msg) {
    let toast = document.getElementById('toast-global');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast-global';
        toast.className = 'toast-msg';
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('visible');
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => toast.classList.remove('visible'), 3000);
}

function compartirTest() {
    var proyecto = proyectoActualId ? (obtenerProyectos().find(function(p) { return p.id === proyectoActualId; })) : null;
    var nombre = proyecto ? proyecto.nombre : 'Test compartido';
    var data = {
        nombre: nombre,
        version: 1,
        preguntas: bancoPreguntas,
        fragmentos: proyecto ? (proyecto.fragmentos || {}) : {}
    };
    try {
        var json = JSON.stringify(data, null, 2);
        var blob = new Blob([json], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = nombre.replace(/[^a-z0-9áéíóúñ ]/gi, '_').slice(0, 50) + '.test.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        mostrarToast('📥 Fichero descargado — compártelo por WhatsApp, email o Drive');
    } catch(e) {
        mostrarToast('Error al exportar: ' + e.message);
    }
}

async function compartirWhatsApp() {
    var proyecto = proyectoActualId ? (obtenerProyectos().find(function(p) { return p.id === proyectoActualId; })) : null;
    var nombre = proyecto ? proyecto.nombre : 'Test compartido';
    var data = {
        nombre: nombre,
        version: 1,
        preguntas: bancoPreguntas,
        fragmentos: proyecto ? (proyecto.fragmentos || {}) : {}
    };
    var nombreFichero = nombre.replace(/[^a-z0-9áéíóúñ ]/gi, '_').slice(0, 50) + '.test.json';
    var json = JSON.stringify(data, null, 2);
    var blob = new Blob([json], { type: 'application/json' });

    var mensaje =
        '📚 *' + nombre + '* — Test de estudio\n\n' +
        'Te comparto este test generado con IA. Para usarlo:\n' +
        '1️⃣ Abre el *Generador de Tests con IA*\n' +
        '2️⃣ Pulsa *📥 Importar* en la pantalla de proyectos\n' +
        '3️⃣ Selecciona el fichero *' + nombreFichero + '* que te adjunto\n' +
        '4️⃣ ¡Empieza el test! 🎯';

    // MÓVIL: Web Share API → adjunta el fichero directamente al abrir WhatsApp
    if (navigator.share && navigator.canShare) {
        var file = new File([blob], nombreFichero, { type: 'application/json' });
        if (navigator.canShare({ files: [file] })) {
            try {
                await navigator.share({ title: nombre, text: mensaje, files: [file] });
                return; // éxito: el usuario eligió WhatsApp con fichero adjunto
            } catch(e) {
                if (e.name === 'AbortError') return; // usuario canceló
                // Si falla por otro motivo, caer al método de escritorio
            }
        }
    }

    // ESCRITORIO (o móvil sin soporte): descarga el fichero + abre WhatsApp Web con mensaje
    // El usuario debe adjuntar manualmente el fichero descargado
    var urlBlob = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = urlBlob;
    a.download = nombreFichero;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(urlBlob);

    var mensajeEscritorio = mensaje + '\n\n⚠️ _Adjunta manualmente el fichero ' + nombreFichero + ' que acaba de descargarse._';
    setTimeout(function() {
        window.open('https://wa.me/?text=' + encodeURIComponent(mensajeEscritorio), '_blank');
    }, 700);
}

function importarTest(input) {
    var file = input.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function(e) {
        try {
            var data = JSON.parse(e.target.result);
            if (!data || !Array.isArray(data.preguntas) || data.preguntas.length === 0) {
                alert('El fichero no contiene un test válido.');
                return;
            }
            // Restaurar fragmentos
            if (data.fragmentos) {
                Object.keys(fragmentosPdf).forEach(function(k) { if (k.startsWith('_q_')) delete fragmentosPdf[k]; });
                Object.assign(fragmentosPdf, data.fragmentos);
            }
            // Guardar como nuevo proyecto
            preguntasPendientesGuardar = data.preguntas;
            fragmentosPendientesGuardar = data.fragmentos || {};
            document.getElementById('inputNombreProyecto').value = data.nombre || 'Test importado';
            mostrarModalNombre(data.preguntas.length);
            mostrarToast('✅ Test importado correctamente');
        } catch(err) {
            alert('No se pudo leer el fichero: ' + err.message);
        }
    };
    reader.readAsText(file);
    input.value = '';
}

// ============================================================
// FEATURE 10: Toggle bilingüe
// ============================================================
let mostrandoSecundario = false;
function toggleBilingue() {
    const p = preguntasActuales[indiceActual];
    if (!p) return;
    mostrandoSecundario = !mostrandoSecundario;
    const enunciadoEl = document.getElementById('enunciado');
    if (!enunciadoEl) return;
    if (mostrandoSecundario && p.enunciadoSecundario) {
        enunciadoEl.innerHTML = p.enunciadoSecundario;
    } else {
        enunciadoEl.innerHTML = p.tipo === 'completar'
            ? p.enunciado.replace('____', '<span class="hueco"></span>')
            : p.enunciado;
    }
}

// Wrappers síncronos para funciones async (compatibilidad móvil)
function btnGenerar()     { generarConIA();      }
function btnWhatsApp()    { compartirWhatsApp(); }
function btnReformular()  { reformularExplicacion(); }

// Wrappers con stopPropagation para botones dentro de tarjetas clicables
function btnEliminarProyecto(id, e) { if(e){e.stopPropagation();} eliminarProyecto(id); }
function btnAnadirAProyecto(id, e)  { if(e){e.stopPropagation();} añadirAProyecto(id); }

document.addEventListener('DOMContentLoaded', function() {
    cambiarIdiomaUI(idiomaUI);
    // Feature 1: cargar dificultad guardada
    const difGuardada = localStorage.getItem('generador_dificultad');
    if (difGuardada) {
        const sel = document.getElementById('nivelDificultad');
        if (sel) sel.value = difGuardada;
    }
    // Feature 9: cargar desde hash
    cargarDesdeHash();
    if (!window.location.hash.startsWith('#test=')) {
        mostrarPanelProyectos();
    }
    actualizarTotalDisponibles();
    document.getElementById('modoTest').addEventListener('change', actualizarTotalDisponibles);
});

function mostrarPregunta() {
    const p = preguntasActuales[indiceActual];
    const total = preguntasActuales.length;
    document.getElementById('contadorPregunta').textContent = `Pregunta ${indiceActual + 1} de ${total}`;
    document.getElementById('barraProgreso').style.width = ((indiceActual) / total * 100) + '%';

    const etiqueta = document.getElementById('etiquetaTipo');
    etiqueta.className = 'etiqueta-tipo ' + p.tipo;
    const nombres = {
        'opcion-multiple': 'Opción múltiple',
        'verdadero-falso': 'Verdadero / Falso',
        'completar': 'Rellenar hueco',
        'respuesta-corta': 'Respuesta corta'
    };
    etiqueta.textContent = nombres[p.tipo];

    // Enunciado principal
    let enunciadoHtml = p.tipo === 'completar'
        ? p.enunciado.replace('____', '<span class="hueco"></span>')
        : p.enunciado;
    // Feature 10: botón bilingüe si hay enunciado secundario
    var _isEl = document.getElementById('idiomaSecundario');
    const idiomaSecundarioVal = _isEl ? _isEl.value : '';
    if (p.enunciadoSecundario && idiomaSecundarioVal) {
        enunciadoHtml += ` <button type="button" onclick="toggleBilingue()" class="btn-bilingue">🔄 ${idiomaSecundarioVal}</button>`;
    }
    document.getElementById('enunciado').innerHTML = enunciadoHtml;
    mostrandoSecundario = false;

    const zona = document.getElementById('zonaRespuesta');
    zona.innerHTML = '';
    document.getElementById('feedback').innerHTML = '';
    const btnComprobar = document.getElementById('btnComprobar');
    // Sólo mostrar "Comprobar" en preguntas de texto; en opción múltiple y V/F se corrige al clicar
    btnComprobar.style.display = (p.tipo === 'completar' || p.tipo === 'respuesta-corta') ? 'inline-block' : 'none';
    document.getElementById('btnSiguiente').style.display = 'none';

    if (p.tipo === 'opcion-multiple') {
        const ul = document.createElement('ul');
        ul.className = 'lista-opciones';
        const letras = ['A', 'B', 'C', 'D', 'E'];
        const indices = barajar(p.opciones.map((_, i) => i));
        ul.dataset.mapeo = JSON.stringify(indices);
        indices.forEach((origIdx, displayIdx) => {
            const li = document.createElement('li');
            li.className = 'opcion';
            li.dataset.idx = origIdx;
            li.innerHTML = `<span class="letra-opcion">${letras[displayIdx]}</span><span>${p.opciones[origIdx]}</span>`;
            li.onclick = () => seleccionarOpcion(li);
            ul.appendChild(li);
        });
        zona.appendChild(ul);
    } else if (p.tipo === 'verdadero-falso') {
        const ul = document.createElement('ul');
        ul.className = 'lista-opciones';
        [['V', 'Verdadero', true], ['F', 'Falso', false]].forEach(([letra, texto, valor]) => {
            const li = document.createElement('li');
            li.className = 'opcion';
            li.dataset.valor = valor;
            li.innerHTML = `<span class="letra-opcion">${letra}</span><span>${texto}</span>`;
            li.onclick = () => seleccionarOpcion(li);
            ul.appendChild(li);
        });
        zona.appendChild(ul);
    } else {
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'entrada-texto';
        input.id = 'inputRespuesta';
        input.placeholder = p.tipo === 'completar' ? 'Escribe la palabra que completa la frase…' : 'Escribe tu respuesta…';
        input.onkeydown = (e) => { if (e.key === 'Enter') comprobarRespuesta(); };
        zona.appendChild(input);
        setTimeout(() => input.focus(), 50);
    }

    // Feature 4: zona de pista (solo si la pregunta tiene pista y aún no se ha respondido)
    const feedbackEl = document.getElementById('feedback');
    const zonaExistente = document.getElementById('zona-pista');
    if (zonaExistente) zonaExistente.remove();
    if (p.pista) {
        const zonaPista = document.createElement('div');
        zonaPista.id = 'zona-pista';
        zonaPista.style.marginTop = '10px';
        zonaPista.innerHTML = '<button type="button" id="btn-pista" class="btn-pista" onclick="mostrarPista()">💡 Pista</button>'
            + '<div id="pista-texto" class="pista-texto"></div>';
        feedbackEl.parentNode.insertBefore(zonaPista, feedbackEl);
    }
}

function seleccionarOpcion(li) {
    if (li.classList.contains('bloqueada')) return;
    li.parentElement.querySelectorAll('.opcion').forEach(o => o.classList.remove('seleccionada'));
    li.classList.add('seleccionada');
    comprobarRespuesta();
}

function normalizar(texto) {
    return (texto || '')
        .toString()
        .toLowerCase()
        .normalize('NFD').replace(/[̀-ͯ]/g, '') // solo quita tildes/diacríticos
        .replace(/\s+/g, ' ')
        .trim();
}

function comprobarRespuesta() {
    const p = preguntasActuales[indiceActual];
    let respuestaUsuario = null;
    let acierto = false;

    if (p.tipo === 'opcion-multiple') {
        const sel = document.querySelector('.opcion.seleccionada');
        if (!sel) { alert('Selecciona una opción.'); return; }
        const idx = parseInt(sel.dataset.idx);
        respuestaUsuario = p.opciones[idx];
        acierto = idx === p.correcta;
        document.querySelectorAll('.opcion').forEach(o => {
            o.classList.add('bloqueada');
            const i = parseInt(o.dataset.idx);
            if (i === p.correcta) o.classList.add('correcta');
            else if (o.classList.contains('seleccionada') && i !== p.correcta) o.classList.add('incorrecta');
        });
    } else if (p.tipo === 'verdadero-falso') {
        const sel = document.querySelector('.opcion.seleccionada');
        if (!sel) { alert('Selecciona Verdadero o Falso.'); return; }
        const valor = sel.dataset.valor === 'true';
        respuestaUsuario = valor ? 'Verdadero' : 'Falso';
        acierto = valor === p.correcta;
        document.querySelectorAll('.opcion').forEach(o => {
            o.classList.add('bloqueada');
            const v = o.dataset.valor === 'true';
            if (v === p.correcta) o.classList.add('correcta');
            else if (o.classList.contains('seleccionada')) o.classList.add('incorrecta');
        });
    } else if (p.tipo === 'completar') {
        const valor = document.getElementById('inputRespuesta').value;
        if (!valor.trim()) { alert('Escribe una respuesta.'); return; }
        respuestaUsuario = valor;
        const norm = normalizar(valor);
        acierto = p.respuestasValidas.some(r => normalizar(r) === norm);
        document.getElementById('inputRespuesta').disabled = true;
    } else if (p.tipo === 'respuesta-corta') {
        const valor = document.getElementById('inputRespuesta').value;
        if (!valor.trim()) { alert('Escribe una respuesta.'); return; }
        respuestaUsuario = valor;
        const norm = normalizar(valor);
        if (p.respuestasValidas && p.respuestasValidas.some(r => normalizar(r) === norm)) {
            acierto = true;
        } else if (p.palabrasClave) {
            const minimo = p.minimoClaves || 1;
            const encontradas = p.palabrasClave.filter(c => norm.includes(normalizar(c)));
            acierto = encontradas.length >= minimo;
        }
        document.getElementById('inputRespuesta').disabled = true;
    }

    if (acierto) aciertos++;
    respuestasUsuario.push({ pregunta: p, respuesta: respuestaUsuario, acierto });

    // Animaciones
    if (acierto) {
        lanzarAnimacionAcierto();
    }

    if (configActual.feedback === 'inmediato') {
        const fb = document.getElementById('feedback');
        fb.className = 'feedback ' + (acierto ? 'acierto' : 'fallo');

        let respuestaCorrectaTexto = '';
        if (!acierto) {
            if (p.tipo === 'opcion-multiple') respuestaCorrectaTexto = p.opciones[p.correcta];
            else if (p.tipo === 'verdadero-falso') respuestaCorrectaTexto = p.correcta ? 'Verdadero' : 'Falso';
            else if (p.respuestasValidas && p.respuestasValidas.length) respuestaCorrectaTexto = p.respuestasValidas[0];
            else if (p.palabrasClave) respuestaCorrectaTexto = 'Tu respuesta debe incluir al menos ' + (p.minimoClaves || 1) + ' de estos conceptos: ' + p.palabrasClave.join(', ');
        }

        let html = '';
        if (acierto) {
            html = `<strong>🎉 ¡Correcto!</strong>${p.explicacion}`;
        } else {
            html = `<strong>✗ Incorrecto</strong>`;
            if (respuestaCorrectaTexto) {
                html += `<div style="margin:8px 0;"><b>Respuesta correcta:</b> ${respuestaCorrectaTexto}</div>`;
            }
            html += `<div><b>Por qué:</b> ${p.explicacion}</div>`;
        }
        if (p.referencia) {
            html += `<button type="button" class="btn-ver-texto" onclick="abrirFragmento('${p.referencia}')">Ver en el texto</button>`;
        }
        // Feature 7: botón reformular solo en fallos
        if (!acierto) {
            html += '<br><button type="button" class="btn-reformular" onclick="btnReformular()">🔄 Explícamelo de otra manera</button>';
        }
        fb.innerHTML = html;
    }

    // Feature 4: ocultar zona-pista al responder
    const zonaPista = document.getElementById('zona-pista');
    if (zonaPista) zonaPista.style.display = 'none';

    document.getElementById('btnComprobar').style.display = 'none';
    document.getElementById('btnSiguiente').style.display = 'inline-block';
    document.getElementById('btnSiguiente').textContent = (indiceActual === preguntasActuales.length - 1) ? 'Ver resultados' : 'Siguiente';
}

function lanzarAnimacionAcierto() {
    var check = document.getElementById('checkAcierto');
    check.classList.remove('activo');
    void check.offsetWidth;
    check.classList.add('activo');
    setTimeout(function() { check.classList.remove('activo'); }, 1300);
    lanzarConfeti();
    mostrarBuhoMiniAcierto();
}

function lanzarConfeti() {
    const colores = ['#0d9488', '#14b8a6', '#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#ec4899'];
    for (let i = 0; i < 40; i++) {
        const c = document.createElement('div');
        c.className = 'confeti';
        c.style.left = Math.random() * 100 + 'vw';
        c.style.background = colores[Math.floor(Math.random() * colores.length)];
        c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        c.style.width = (6 + Math.random() * 8) + 'px';
        c.style.height = (6 + Math.random() * 12) + 'px';
        c.style.animation = `caer-confeti ${1.5 + Math.random() * 1.5}s ease-in forwards`;
        c.style.animationDelay = (Math.random() * 0.3) + 's';
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 3500);
    }
}

function abrirFragmento(clave) {
    const frag = fragmentosPdf[clave];
    if (!frag) return;
    document.getElementById('modalTitulo').textContent = frag.titulo;
    document.getElementById('modalSubtitulo').textContent = frag.subtitulo;
    document.getElementById('modalTexto').innerHTML = frag.texto;
    document.getElementById('modalFragmento').classList.add('activo');
}

function cerrarFragmento() {
    document.getElementById('modalFragmento').classList.remove('activo');
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cerrarFragmento();
});

function siguientePregunta() {
    indiceActual++;
    if (indiceActual >= preguntasActuales.length) {
        mostrarResultados();
    } else {
        mostrarPregunta();
    }
}

function mostrarResultados() {
    // Feature 8: detener temporizador
    detenerTemporizador();

    document.getElementById('panel-pregunta').style.display = 'none';
    document.getElementById('panel-resultados').style.display = 'block';

    const total = preguntasActuales.length;
    const fallos = total - aciertos;

    // Calcular penalización
    var penSel = document.getElementById('penalizacion');
    var penVal = penSel ? penSel.value : '0';
    var puntosBrutos = aciertos;
    var descuento = 0;
    if (penVal === 'tercio')       descuento = fallos / 3;
    else if (penVal === 'cuarto')  descuento = fallos / 4;
    else                           descuento = parseFloat(penVal) * fallos;
    var puntosFinal = Math.max(0, puntosBrutos - descuento);
    var penalizacionActiva = penVal !== '0';
    const porcentaje = Math.round((puntosFinal / total) * 100);

    // Feature 3: guardar errores
    registrarErroresTest(proyectoActualId, respuestasUsuario);

    // Feature 6: guardar stats
    guardarStat(proyectoActualId, porcentaje, aciertos, total);

    document.getElementById('totalAciertos').textContent = aciertos;
    document.getElementById('totalFallos').textContent = penalizacionActiva ? fallos + ' (–' + descuento.toFixed(2).replace(/\.?0+$/, '') + ' pts)' : fallos;
    document.getElementById('totalPreguntas').textContent = total;
    document.getElementById('puntuacionNumero').textContent = porcentaje + '%';
    const circulo = document.getElementById('circuloPuntuacion');
    circulo.style.setProperty('--grados', (porcentaje * 3.6) + 'deg');
    if (porcentaje >= 80) { circulo.className = 'puntuacion-circulo circulo-excelente'; }
    else if (porcentaje >= 50) { circulo.className = 'puntuacion-circulo circulo-bien'; }
    else { circulo.className = 'puntuacion-circulo circulo-suspenso'; }

    const nivel = document.getElementById('nivelTexto');
    var owlExp, owlMsg;
    if (porcentaje >= 90) {
        nivel.textContent = t('nivExcelente'); nivel.className = 'nivel excelente';
        owlExp = 'celebrar'; owlMsg = '🎉 ' + t('nivExcelente');
    } else if (porcentaje >= 70) {
        nivel.textContent = t('nivBien'); nivel.className = 'nivel bien';
        owlExp = 'feliz'; owlMsg = '👍 ' + t('nivBien');
    } else if (porcentaje >= 50) {
        nivel.textContent = t('nivRegular'); nivel.className = 'nivel regular';
        owlExp = 'animar'; owlMsg = '💪 ¡Sigue practicando!';
    } else {
        nivel.textContent = t('nivSuspenso'); nivel.className = 'nivel suspenso';
        owlExp = 'triste'; owlMsg = '📚 ¡No te rindas, tú puedes!';
    }
    // Inyectar búho en resultados
    var zonaOwl = document.getElementById('buho-resultados');
    if (zonaOwl) zonaOwl.innerHTML = owlWrap(owlExp, 110, owlMsg);

    document.getElementById('zonaRevision').style.display = 'none';
    document.getElementById('zonaRevision').innerHTML = '';

    // Feature 6: mostrar historial
    mostrarHistorialStats(proyectoActualId);

    // Feature 3: mostrar/ocultar botón repasar errores
    const btnRepaso = document.getElementById('btnRepasoErrores');
    if (btnRepaso) {
        const errores = obtenerErrores();
        const hayErrores = proyectoActualId && (errores[proyectoActualId] || []).length > 0;
        btnRepaso.style.display = hayErrores ? 'inline-block' : 'none';
    }
}

function mostrarRevision() {
    const zona = document.getElementById('zonaRevision');
    if (zona.style.display === 'block') { zona.style.display = 'none'; return; }
    let html = '<h3>Revisión de respuestas</h3>';
    respuestasUsuario.forEach((r, i) => {
        let correctaTexto = '';
        if (r.pregunta.tipo === 'opcion-multiple') correctaTexto = r.pregunta.opciones[r.pregunta.correcta];
        else if (r.pregunta.tipo === 'verdadero-falso') correctaTexto = r.pregunta.correcta ? 'Verdadero' : 'Falso';
        else if (r.pregunta.respuestasValidas && r.pregunta.respuestasValidas.length) correctaTexto = r.pregunta.respuestasValidas[0];
        else if (r.pregunta.palabrasClave) correctaTexto = 'Debe incluir conceptos como: ' + r.pregunta.palabrasClave.join(', ');

        const botonRef = r.pregunta.referencia
            ? `<button type="button" class="btn-ver-texto" onclick="abrirFragmento('${r.pregunta.referencia}')">Ver en el texto</button>`
            : '';
        html += `<div class="revision-item ${r.acierto ? 'correcto' : 'incorrecto'}">
            <div class="pregunta-rev">${i + 1}. ${r.pregunta.enunciado.replace('____', '_____')}</div>
            <div class="respuesta-rev">Tu respuesta: <em>${r.respuesta}</em> ${r.acierto ? '✓' : '✗'}</div>
            ${!r.acierto && correctaTexto ? `<div class="correcta-rev">Respuesta correcta: ${correctaTexto}</div>` : ''}
            <div class="respuesta-rev" style="margin-top:6px;">${r.pregunta.explicacion}</div>
            ${botonRef}
        </div>`;
    });
    zona.innerHTML = html;
    zona.style.display = 'block';
}

function abandonarTest() {
    if (configActual && configActual.flashcard) {
        mostrarPanelProyectos();
        return;
    }
    if (confirm('¿Seguro que quieres abandonar el test? Se perderá el progreso.')) {
        volverInicio();
    }
}

function volverInicio() {
    document.getElementById('panel-pregunta').style.display = 'none';
    document.getElementById('panel-resultados').style.display = 'none';
    document.getElementById('panel-inicio').style.display = 'block';
}
