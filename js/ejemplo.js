const EJEMPLO_FRAGMENTOS = {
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

const EJEMPLO_PREGUNTAS = [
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
        palabrasClave: ["estira", "contrac", "relaj"],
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
    },
    {
        tipo: "completar",
        tema: "Métodos",
        referencia: "5-METODOS",
        enunciado: "El Stretching de Bob Anderson y el FNP son métodos de entrenamiento de la flexibilidad ____.",
        respuestasValidas: ["estática", "estatica"],
        explicacion: "El apartado 5 del temario se titula \"Métodos de entrenamiento de la Flexibilidad estática\", e incluye ambos métodos."
    }
];

