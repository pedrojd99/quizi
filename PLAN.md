# Plan Quizy v1.0

> Documento maestro del producto. Última actualización: 2026-05-16.
> Rama: `desarrollo`. Cualquier cambio importante de estrategia se anota aquí.

---

## 1. Visión

**Quizy es el Duolingo de los tests para estudiantes.** Genera tests con IA a partir de cualquier material (PDFs, apuntes, vídeos, imágenes) y convierte el estudio individual en una competición de clase.

**Diferencia con apps de oposiciones:** Quizy no es para opositores. Es para estudiantes de Primaria, ESO, Bachillerato, Universidad y autoaprendizaje. Mercado masivo, no nicho.

**Claim:** "Sube tus apuntes. La IA genera el test. Tu clase compite contigo."

---

## 2. Mercado y posicionamiento

### Público objetivo (decidido 2026-05-16 — v2 lo focaliza)

- **Primario**: **Bachillerato España, 15-18 años**. Vive en TikTok, detecta el chantaje emocional desde 2017, paga 5€/mes si la app es buena.
- **Secundario** (después de validar primario): ESO, Selectividad, primeros años universidad.
- **Terciario** (Fase 4 del roadmap): profesores y academias (plan Profesor + Centro).

**Por qué focalizar Bachillerato y no "Primaria-Universidad":**
- Es la edad donde el estudio es intenso y el dinero existe (los padres pagan)
- Es la edad donde TikTok/Instagram funcionan como canal #1 (Knowunity comprobado)
- Es la edad donde la presión de clase tiene sentido (28 personas en aula real)
- Es la edad donde la mascota no infantiliza si está bien diseñada
- Una vez ganado este nicho, las edades adyacentes (3º-4º ESO, 1º-2º universidad) caen solas

### Mercado geográfico
- **Fase 1**: España (mercado conocido, idioma nativo)
- **Fase 2**: Latinoamérica hispanohablante (México, Argentina, Colombia, Chile)
- **Fase 3**: Portugal, Brasil, Italia, Francia, EEUU (ya tenemos i18n para 6 idiomas)

### Competidores y posicionamiento

| App | Lo que hace | Tamaño / valoración | Por qué no son Quizy |
|---|---|---|---|
| **Knowunity** | App alemana de estudio + IA homework solver + comunidad de estudiantes que comparten apuntes | 10M+ descargas · 4,6★ · 117K reviews | Foco en compartir apuntes y resolver dudas. No genera tests desde apuntes propios. |
| **Quizlet** | Plataforma histórica de flashcards + 8 modos de estudio + biblioteca pública | 60M+ usuarios · 4,6★ · 888K reviews | Tests genéricos creados a mano por la comunidad. IA reciente, no es su core. |
| **Quizify AI** | Generador de tests desde PDF con IA (competidor directo) | 100K+ descargas · 3,8★ · 491 reviews | Calidad cuestionable (3,8★), sin clases, sin sistema social. |
| Quizizz | Tests en clase, gamificados | Popular en aulas | Profesor crea preguntas a mano |
| Kahoot | Quiz competitivos en aula | Popular en aulas | Misma limitación, foco aula presencial |
| Brainly | Resuelve dudas concretas | Comunidad de Q&A | No es de tests |
| ChatGPT | Genera tests si lo pides | Genérico | No es producto, no tiene clases, no es viral |

**Hueco que ocupa Quizy:** "el único que genera tests automáticos DE TUS APUNTES y tu clase compite contigo".

### 2.1 Aprendizajes clave de los líderes

**De Knowunity (10M descargas):**
- Crecimiento brutal en TikTok/Instagram con vídeos cortos de la app en acción. Marketing de contenidos en redes sociales es lo que les llevó de 0 a 10M usuarios en pocos años.
- Streak diario y gamificación ligera mantienen retención
- Comunidad: seguir a otros estudiantes, ver sus apuntes — efecto red real
- AI homework helper: subes foto del ejercicio, te explica paso a paso
- Free tier muy generoso, Premium (~5-10€/mes) da IA ilimitada
- Expansión geográfica gradual: empezaron en Alemania, luego Italia, España, UK
- Han levantado ~40M€ de inversión total

**De Quizlet (60M+ usuarios, líder histórico):**
- **Biblioteca pública de tests**: cualquiera publica uno, otros lo encuentran. Genera tráfico SEO enorme ("test biología 4 ESO" → Quizlet ranquea). Esto es lo que hizo Quizlet imparable.
- **8 modos de estudio** sobre el mismo material: Flashcards, Learn, Write, Spell, Test, Match, Gravity, Live. Diversifica la experiencia y triplica el tiempo en app.
- Integraciones con LMS escolares (Google Classroom, Canvas) — venta a institutos
- Quizlet Plus a 47,88$/año (~44€) demuestra que estudiantes SÍ pagan a ese precio
- "Magic Notes" (resúmenes IA) y "Q-Chat" (tutor IA) son sus features Premium recientes

**De Quizify AI (competidor directo, mediocre):**
- 3,8 estrellas con solo 491 reviews tras 100K descargas → mucha gente prueba y abandona
- Está sirviendo de canario: el mercado existe (gente busca tests-desde-PDF con IA) pero el producto no convence
- Quizy puede comerse este mercado simplemente siendo mejor: calidad de preguntas + UX moderno + sistema de clases

### 2.2 Lo que ESTAS apps nos dicen del mercado

1. **Hay mercado MASIVO.** Knowunity tiene 10M usuarios solo en Europa joven. Quizlet 60M globales.
2. **Los estudiantes SÍ pagan.** Quizlet Plus a 44€/año funciona desde hace años.
3. **La distribución es por redes sociales.** TikTok/Instagram con vídeos cortos es el canal #1 para captar estudiantes hoy.
4. **La biblioteca pública es ineludible.** Todos los líderes (Quizlet, Knowunity) tienen contenido generado por usuarios indexable.
5. **Múltiples modos de estudio** son lo que hace Quizlet pegajosa — no basta con "test".
6. **El competidor directo (Quizify AI) es flojo.** La oportunidad está abierta para una app de generación PDF→quiz que sí cuide la calidad y el social.

---

## 3. Los cuatro pilares del producto

### 3.1 Generador de tests con IA (existe, pulir)

**Lo que YA hace:**
- Sube PDF, Word, PowerPoint, TXT, URL, imágenes, vídeo de YouTube
- IA genera preguntas (4 tipos: opción múltiple, verdadero/falso, completar, respuesta corta)
- 6 idiomas
- Configurable por nivel educativo (Primaria → Universidad → Adultos)
- Modo flashcard, temporizador, penalizaciones, hints
- Resultado con gráficos, repaso de fallos, mascota animada
- PWA instalable

**Lo que hay que pulir (Fase 1 del roadmap):**
- Reorganizar el `index.html` (4.900 líneas en un archivo es inviable a futuro). Separar en archivos JS, CSS, HTML
- Optimizar tiempo de carga inicial (carga ahora ~2MB de golpe)
- Mejorar manejo de errores en uploads (PDFs grandes, formatos raros)
- Mejorar calidad de las preguntas IA (revisar el prompt, validar antes de mostrar)
- Modo oscuro
- Accesibilidad (ARIA labels reales, navegación por teclado completa, lectores de pantalla)
- **Adoptar el sistema visual v2 (electric + blob mascot)** — paquete completo en `design-v2/` con 8 pantallas mockup + análisis competitivo + panel de tweaks. Detalles en la nueva sección 3.7 más abajo.

**Múltiples modos de estudio sobre el mismo material (inspirado en Quizlet, Fase 4 del roadmap):**
El test no puede ser el único modo. Quizlet tiene 8 modos y eso es lo que hace que la gente vuelva. Para Quizy v1 nos quedamos con estos 5:
- **Test** (ya existe) — examen formal con puntuación
- **Flashcards** (ya existe, pulir) — tarjetas que volteas
- **Learn mode** (NUEVO) — algoritmo que prioriza las preguntas que fallas. Empieza con MCQ, sube a escribir respuesta completa cuando dominas
- **Write mode** (NUEVO) — escribes la respuesta a mano (texto libre). Ideal para definiciones
- **Match game** (NUEVO) — arrastrar para emparejar concepto-definición, contrarreloj. Muy adictivo
- **Speed quiz** (NUEVO) — modo contrarreloj con preguntas relámpago. Para grupos en clase

Cada modo se construye sobre las mismas preguntas generadas por la IA — solo cambia el rendering. Esto multiplica el tiempo en app sin multiplicar el coste de IA.

### 3.2 Sistema de clases (NUEVO — el núcleo del producto)

**Concepto clave:** la clase es la unidad social, no el usuario individual.

**Cómo funciona:**
- Cualquier usuario puede **crear una clase** con un código de 6 letras (ej. `ABCDEF`)
- Otros entran con ese código o un enlace (`quizy.app/c/ABCDEF`)
- Roles: **anfitrión** (quien la creó, puede borrarla) y **miembros**
- No hace falta que sea un profesor — un alumno puede crear "3ºB Biología" y compartir el código
- Los tests creados en una clase son visibles para todos los miembros
- Hay ranking de clase basado en las notas de los tests compartidos

**Por qué es importante:** la clase es lo que genera el efecto viral. Sin clase, Quizy es solo otra app de tests.

### 3.3 Growth loop viral (NUEVO — el motor de crecimiento)

Las siete pantallas clave (basadas en el sistema que ya diseñamos):

1. **Resultado individual con momento viral**
   - Nota grande + posición en clase (si pertenece a una)
   - Insight personal ("Has mejorado +12% respecto al último")
   - CTA gigante: "Compartir con mi clase"

2. **Compartir (estilo Duolingo + WhatsApp)**
   - Mensaje editable: "He sacado un 8,7 en el test de Biología. ¿Quién me supera?"
   - Botones: WhatsApp clase, enlace, QR
   - Toggle: "Mostrar ranking de clase"

3. **Landing de clase (sin registro)**
   - Cuando alguien abre el enlace: "María te ha retado en Biología"
   - "10 preguntas · 2 minutos · sin registro"
   - Ranking actual visible (presión social)

4. **Test competitivo**
   - Minimalista, rápido, feedback inmediato opcional
   - "Correcto +2 puntos", "Fallaste (pierdes 1 puesto)"

5. **Resultado post-reto**
   - Nuevo ranking visible
   - Insight social ("Has superado al creador del test")
   - CTA: "Compartir mi resultado"

6. **Feed de clase (adicción)**
   - "Juan ha subido al puesto #1"
   - "María ha fallado 3 preguntas seguidas"
   - "Nuevo test disponible de Física"
   - Crea regreso diario por presión social

7. **Loop automático**
   - Cada acción dispara la siguiente
   - Alumno hace test → comparte → clase entra → compiten → nueva nota → nuevo share

**Reglas del growth loop:**
- ❌ NUNCA pedir registro antes del primer test (rompe la magia)
- ❌ Nada de rankings globales — solo de clase
- ❌ Sin pantallas explicativas largas
- ✅ Compartir aparece SOLO en momento de orgullo
- ✅ Ranking de clase siempre visible
- ✅ Resultado = emoción + comparación, no solo nota

### 3.4 Cuentas y sincronización (NUEVO)

**Identidad mínima:** registro con email + contraseña, o magic link (sin contraseña, click en el correo).

**Para qué sirven las cuentas:**
- Guardar tus tests en la nube (no perderlos al cambiar de dispositivo)
- Pertenecer a clases
- Acumular puntos, racha, badges
- Activar plan de pago

**Para qué NO se necesitan:**
- Hacer el primer test (entry sin fricción)
- Unirse a una clase efímera por código (modo invitado, 24h)

### 3.5 Biblioteca pública y Tutor IA (NUEVO — inspirado en Quizlet y Knowunity)

Sin esto, Quizy es solo un generador. Con esto, Quizy es una plataforma.

**Biblioteca pública de tests:**
- Cualquier usuario puede publicar uno de sus tests a la biblioteca pública (opcional, opt-in)
- Los demás usuarios buscan por asignatura, nivel, idioma — encuentran tests ya hechos
- Cada test tiene autor (`@username`), número de plays, color de tag por asignatura
- Sistema de likes/guardar favoritos
- **Curación obligatoria, anti-Wuolah (decidido en v2):** la pantalla muestra **1 trending + 8 top + categorías**. Nunca listas infinitas con titles tipo "examen 1". Sin curación, la biblioteca no es producto, es vertedero.
- **Este es el motor SEO**: cada test público es una URL indexable en Google
  - Ejemplo: `quizy.app/biblioteca/biologia-4-eso/fotosintesis-flujo-energia`
  - Cuando alguien busque "test fotosíntesis 4 ESO" → llega a Quizy → hace el test → considera registrarse
- Moderación: reportar contenido inadecuado, revisión IA antes de publicación
- Para profesores premium: marcar tests como "verificados" (signo de confianza)

**Tutor IA estilo "homework helper" (Knowunity):**
- Foto del ejercicio → IA lo lee y explica paso a paso
- Chat continuación: "explícame con otro ejemplo", "¿y si fuese...?", "no entiendo esto"
- Diferente a la generación de tests: aquí no creas test, resuelves dudas
- **Feature Premium** por excelencia: cara para nosotros (cada consulta = llamada a Claude), valor enorme para estudiante
- Limitar: 3 consultas/día en Estudiante, ilimitado en Premium

**Magic Notes (resúmenes IA):**
- Sube tus apuntes desordenados, IA te devuelve un resumen estructurado
- También Premium (Quizlet lo cobra como feature destacada)
- Puede generar luego un test automático sobre ese resumen → loop perfecto

### 3.6 Racha anti-chantaje (NUEVO — decisión clave de v2)

Duolingo perfeccionó la racha pero la convirtió en arma de presión emocional. Las notificaciones "Duo está triste" funcionan en niños de 10 años; **en bachilleratos cínicos de 17 años envenena la marca**.

**Reglas de la racha en Quizy (anti-Duolingo explícito):**

- **Si rompes la racha, te devolvemos UN día gratis.** Una vez al mes. Sin trucos, sin descargar suscripción premium. La vida pasa.
- **Sin notificaciones pasivo-agresivas.** Nada de "Quizy te echa de menos" o "tu profe te ha visto sin estudiar". Hay notificación push, sí, pero el copy es **honesto y corto** ("Toca 4 tests hoy").
- **Calendario completo visible** estilo GitHub contributions: ver toda la racha te recuerda que YA hiciste algo, no solo lo que falta hoy.
- **El número de racha es presencia, no amenaza.** Sale en home arriba a la derecha, no en pop-up.
- **Sin shame moves** tipo "los estudiantes que estudian X minutos al día sacan Y nota más". No usamos miedo.

Por qué esto importa: los estudiantes de bachillerato son hipersensibles al manipuleo emocional. Si Quizy no los trata como adultos, se van. Si los trata como adultos, vuelven.

### 3.7 Identidad visual y sistema de diseño v2 (NUEVO — decidido 2026-05-16)

Toda la sección anterior del plan asumía un sistema visual difuso. v2 cierra esto.

**Paleta (electric, decidida):**

| Token | Hex | Uso |
|---|---|---|
| `--q-primary` | `#6B5BFF` | Electric indigo. Marca acción (botones primarios) |
| `--q-lime` | `#D6FF3E` | Acid lime. Marca progreso, éxito, racha |
| `--q-pop` | `#FF4D8F` | Hot pink. Marca atención (errores, retos, urgencia) |
| `--q-ink` | `#0F0E12` | Negro casi puro. Carga el 80% de tipografía e UI |
| `--q-cream` | `#FAF7F0` | Crema/papel. Fondo principal |
| `--q-cream-2` | `#F0EBDC` | Crema sombra. Fondos secundarios |

**Regla cromática:** Ink + Cream cargan el 80% de la UI. Primary marca acción. Lime marca progreso/éxito. Pop marca atención. **Nada de gradientes excepto en la pantalla viral "Wrapped"**.

**El panel de tweaks ofrece 4 paletas seleccionables** por si más adelante hace falta variar (Electric, Wuolah-warm, Anti-Duolingo-dark, Quizlet-clean).

**Tipografía:**

- **Display**: Bricolage Grotesque (variable font, ancho 100-110). Titulares, números grandes, cifras de resultados.
- **Sans**: Geist. Body 14-16px, UI 12-14px. Neutral, alto en feature settings para legibilidad.
- **Mono**: Geist Mono. Labels, eyebrow text, metadata.
- **Serif italic**: Instrument Serif. **Solo en italic, solo en frases sueltas o decimales** ("8,5/10" donde el ,5 va en italic).

**Mascota: Blob (NO búho, NO cerebro):**

Forma orgánica, asexuada, sin especie reconocible. Aparece en home, racha y resultados — **nunca en el quiz mismo**. No es Duo, no es un búho, no tiene nombre todavía.

Razón: búho está saturado (Duo), cerebro está saturado (Brainly, Brainscape), libro es genérico. Una mascota abstracta no compite con nadie.

**Tono de voz (anti-AI-slop, anti-emoji):**

| Lo que sí | Lo que no |
|---|---|
| "Te has comido el Romanticismo." | "¡Excelente trabajo! 🎉" |
| "Acaba lo de ayer." | "✨ ¿Listo para más? ✨" |
| "Te devolvemos un día." | "Duo está triste..." |
| "Lo de ayer no contó. Hoy sí." | "¡No olvides estudiar hoy!" |

Reglas:
- Cómplice, no entusiasta
- Corto, sin párrafos
- Sin emojis (excepto en gestos puntuales)
- Sin sparkles ✨ ni adjetivos IA ("amazing!", "fantástico!")

**Las 8 pantallas ya diseñadas (en `design-v2/`):**

1. **Onboarding** — 2 variantes (welcome + selector de fuente). Empezar sin pedir demografía.
2. **Home** — Una misión visible por día ("Toca 4 tests hoy"). Racha arriba a la derecha. Para repasar abajo. Sin scroll infinito.
3. **Upload PDF → IA** — Progreso honesto ("Leyendo 23/23 · Detectando 4 temas · Generando 12/20") + selector de temas detectados. Sin sparkles.
4. **Quiz play** — Pregunta como protagonista (Bricolage 24-44px). Opciones grandes. Un solo CTA. Silencio editorial.
5. **Resultados — DOBLE estilo con toggle:**
   - **Wrapped (viral)**: 9:16, gradiente, número gigante. Listo para captura Instagram/Stories.
   - **Editorial (preciso)**: nota equivalente "8,5/10" + desglose por tema + "foco para mañana". Para padres y profes.
6. **Racha** — Calendario tipo GitHub + "congelado gratis 1×mes". Anti-chantaje (sección 3.6).
7. **Biblioteca pública** — Curada: 1 trending + 8 top + categorías. Cada test con creador y plays.
8. **Liga social** — "Tu clase 2º Bach-C" (28 personas). Pódium real (top 3 grandes, resto lista). Retos 1-a-1. Cierra martes 23:59 (lunes hay gasolina). Feed pequeño de logros.

---

## 4. Stack técnico

**Decisión: NO migrar Quizy a Next.js.** Lo mantenemos como PWA vanilla y le añadimos backend con SDKs. Es muchísimo menos trabajo que reescribir.

| Pieza | Tecnología | Coste plan free | Coste cuando crezcamos |
|---|---|---|---|
| Frontend | HTML/CSS/JS vanilla (lo que ya tienes) | 0€ | 0€ |
| Hosting | Netlify (ya conectado) | 0€ | 0€ hasta 100GB/mes |
| Base de datos + auth | Supabase | 0€ hasta 500MB y 50.000 usuarios | 25€/mes Pro |
| Pagos | Stripe Checkout | 0€ infra, 1,5% por transacción | igual |
| IA tests | Mistral (Cloudflare Worker actual) o Claude Sonnet 4.6 | Costos por uso | Mismo |
| Email transaccional | Resend | 0€ hasta 3.000 emails/mes | 20€/mes |
| Analítica | Plausible o Umami | 9€/mes (opcional) | igual |
| Notificaciones push | Web Push (gratis nativo en PWA) | 0€ | 0€ |

**Coste total mensual de infraestructura:**
- Mientras no haya pagos: **0€**
- Con primeros 100 pagos: **~45€/mes** (Supabase Pro 25€ + Resend 20€)
- Con 1.000+ usuarios activos: **~80€/mes**

**Decisión sobre IA:** mantener Mistral por ahora (ya funciona). Migrar a Claude Sonnet 4.6 si la calidad del Mistral resulta insuficiente.

---

## 5. Monetización

### 5.1 Planes y precios

| Plan | Precio | Para quién | Qué incluye |
|---|---|---|---|
| **Gratis** | 0€ | Probador | 3 tests/mes generados con IA, 1 fuente por test, sin clases, datos locales |
| **Estudiante** | 4,99€/mes o **39€/año** (35% descuento anual) | Alumno individual | Tests ilimitados, todas las fuentes, sincronización entre dispositivos, unirse a clases ilimitadas, crear 1 clase propia |
| **Premium** | 9,99€/mes o **79€/año** | Estudiante competitivo | Estudiante + crear clases ilimitadas + estadísticas avanzadas + exportar resultados PDF + prioridad en cola IA |
| **Profesor** | 14,99€/mes o **119€/año** | Docente | Premium + panel de profesor + ver progreso individual de alumnos + asignar tests obligatorios + exportar notas |
| **Centro** | desde 49€/mes | Academias, institutos | Profesor + multilicencias + facturación con IVA + soporte prioritario |

### 5.2 Por qué estos precios

- **Mercado**: estudiantes adolescentes/jóvenes. No tienen el presupuesto de un opositor (49–129€/año del plan IIAPP).
- **Mensual SÍ aquí** (a diferencia de IIAPP): el público joven prefiere pagar 5€ al mes antes que 40€ de golpe.
- **Descuento anual generoso** (35%) para empujar fidelización y reducir churn.
- **Anclas psicológicas**: el plan Premium a 9,99€ hace que Estudiante a 4,99€ parezca "regalo".
- **Profesor** justifica 15€ porque salva 10h/semana de crear tests a mano.
- **Centro** es donde está el dinero serio. Un instituto con 500 alumnos = 200–500€/mes recurrente.

### 5.3 Estrategia de conversión

**Funnel viral → pago:**
1. Usuario llega por enlace de clase → hace test sin registro
2. Le pedimos email solo para guardar su progreso → registra cuenta gratis
3. Llega a límite (3 tests/mes) → muestra paywall
4. Mensaje del paywall: "Tu clase está activa. Únete con el plan Estudiante por 4,99€/mes para seguir compitiendo."

**Triggers concretos para mostrar paywall:**
- Generar el 4º test del mes
- Intentar crear una 2ª clase (gratis solo 1)
- Intentar exportar resultados a PDF
- Pulsar "Ver estadísticas avanzadas"

**Periodo de prueba:** 7 días de plan Premium gratis al registrarse. Sin pedir tarjeta. Si engancha, convierte.

**Anti-fricción:**
- Stripe Checkout integrado, no formulario propio (más confianza)
- Bizum + Apple Pay + Google Pay activados
- Cancelar suscripción visible (NO escondido, esto aumenta confianza neta)

---

## 6. Growth loop detallado (las 7 pantallas, ya descritas en 3.3)

Ver sección 3.3 arriba. Implementación detallada se hará en la Fase 4 del roadmap.

**Métricas del loop a vigilar:**
- **K-factor** (cuántos usuarios trae cada usuario invitado). Meta: K > 1
- **Tasa de invitación**: % de usuarios que comparten al menos 1 test/mes. Meta: ≥30%
- **Tasa de aceptación**: % de enlaces compartidos que se convierten en un test completado. Meta: ≥40%
- **Tiempo a primer test compartido**: cuánto tarda un usuario nuevo en compartir. Meta: <48h

---

## 7. Roadmap por fases

**Tiempo total estimado: 4-5 meses para MVP completo, lanzable y monetizable.**

### Fase 1 — Pulir lo existente (semanas 1–3)
- Reorganizar `index.html` en archivos separados
- Optimizar carga inicial
- Mejorar prompt de generación IA (calidad de preguntas)
- Modo oscuro
- Accesibilidad básica
- **Hito**: app más rápida, mantenible, sin cambios visuales drásticos

### Fase 2 — Backend y cuentas (semanas 4–6)
- Crear cuenta Supabase
- Diseñar tablas: `usuarios`, `tests`, `respuestas`, `clases`, `miembros_clase`
- Implementar registro/login en la app (magic link)
- Migrar datos del localStorage al backend (sincronización entre dispositivos)
- **Hito**: usuarios pueden crear cuenta y sus tests se guardan en la nube

### Fase 3 — Sistema de clases (semanas 7–9)
- Crear clase con código de 6 letras
- Unirse a clase por código o enlace
- Ver miembros de clase
- Compartir tests dentro de la clase
- Ranking básico por clase
- **Hito**: dos amigos pueden entrar en la misma clase y verse mutuamente

### Fase 4 — Growth loop UI (semanas 10–12)
- Pantalla de resultado viral
- Compartir con WhatsApp/enlace/QR
- Landing de clase sin registro
- Test competitivo
- Feed de actividad de clase
- **Hito**: el loop funciona de extremo a extremo

### Fase 5 — Monetización (semanas 13–14)
- Integrar Stripe
- Implementar los 4 planes con sus límites
- Paywall en los triggers definidos
- Periodo de prueba 7 días
- Página de gestión de suscripción
- **Hito**: alguien puede pagar y recibir lo que pagó

### Fase 6 — Pre-launch (semana 15)
- Página de aterrizaje pública
- Política de privacidad, términos, cookies REALES (necesarias para cobrar)
- Email funnel (bienvenida, fin de prueba, recordatorio)
- Notificaciones push para feed de clase
- Testeo con 10–20 amigos beta
- **Hito**: producto listo para que cualquier persona se registre y pague

### Fase 7 — Lanzamiento (semana 16+)
- Difusión por TikTok / Instagram (videos cortos del growth loop en acción)
- Alianza con 2–3 profesores influencers (1 mes gratis de Profesor a cambio de difusión)
- Producthunt + IndieHackers
- SEO básico (artículos tipo "cómo estudiar para selectividad", "test de biología 4º ESO")

---

## 8. KPIs y métricas

### Norte verdadero
**Usuarios activos en una clase** (no usuarios totales, no descargas). Si tienes 1.000 personas en 100 clases activas, eso es éxito. Si tienes 10.000 personas sin clases, no hay producto.

### Métricas de adquisición
- Visitantes únicos a landing
- Conversión visitante → cuenta creada
- Conversión cuenta → primer test

### Métricas de retención
- Día 1, 7, 30 retention (% de usuarios que vuelven)
- Frecuencia de uso (tests por semana por usuario)
- % de usuarios en una clase activa

### Métricas viralidad
- K-factor (definido arriba)
- Tasa de invitación
- Tasa de aceptación de invitaciones

### Métricas de monetización
- MRR (ingresos recurrentes mensuales)
- ARPU (ingreso medio por usuario de pago)
- Churn mensual
- LTV / CAC ratio (cuánto vale un usuario / cuánto cuesta conseguirlo)

---

## 9. Riesgos y mitigaciones

| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Calidad de preguntas IA insuficiente | Media | Alto | Validación humana de las primeras 200, mejorar prompt iterativo |
| Estudiantes no pagan (presupuesto 0) | Media | Alto | Plan Profesor + Centro que sí tiene presupuesto, freemium agresivo |
| Padres bloquean cuentas de menores | Baja | Medio | Permitir uso anónimo en clase, registro opcional, compliance LOPD-GDD menores |
| Apps competidoras copian growth loop | Alta | Medio | Velocidad de ejecución, marca, comunidad |
| Coste IA sube si hay escala | Media | Medio | Caché de preguntas generadas, batch nocturno, fallback a modelo barato |
| Quizizz/Kahoot añaden generación IA | Alta | Alto | Diferenciar con clases creadas por alumnos (no profesores), ser "el TikTok de tests" |
| No conseguir tracción inicial | Media | Alto | Pre-lanzamiento con beta cerrada (50–100 personas) para validar antes de gastar en difusión |

---

## 10. Decisiones pendientes (a resolver antes/durante el roadmap)

**Resueltas por v2 (2026-05-16) — ya no se discuten:**
- ~~Logo y branding~~ → sistema visual electric + tipografías + tokens decididos (sección 3.7)
- ~~Mascota~~ → blob abstracto. Sin nombre todavía, sin especie reconocible (sección 3.7)
- ~~Tests públicos / Marketplace~~ → SÍ, biblioteca pública curada como motor SEO (sección 3.5)
- ~~Target~~ → Bachillerato España 15-18 años (sección 2)

**Pendientes reales:**
- [ ] **Nombre definitivo del producto.** ¿Quizy se queda? Verificar conflicto con Quizizz, comprobar `.app` y `.es` disponibles.
- [ ] **Dominio.** Comprar `quizy.app` o `quizy.es` (~12€/año). Pendiente de validar nombre primero.
- [ ] **Nombre de la mascota blob.** Necesita uno (corto, ambiguo, español-friendly).
- [ ] **Modelo de menores.** ¿Aceptamos <14 años? Bachillerato típicamente 15+, pero alguno se cuela. RGPD requiere consentimiento parental.
- [ ] **Política de moderación de clases y biblioteca pública.** Reporte + revisión IA antes de publicación.
- [ ] **¿Versión nativa Android/iOS o seguimos PWA?** PWA tiene limitaciones en iOS (notificaciones push). Decisión recomendada: PWA primero, nativa después si MRR lo justifica.
- [ ] **Pricing testing.** Probar 4,99 vs 5,99 vs 6,99 con cohortes A/B una vez en producción.
- [ ] **Paleta secundaria del tweaks panel.** v2 ofrece 4 (Electric, Wuolah-warm, Anti-Duo-dark, Quizlet-clean). Decidir si las 4 quedan o solo Electric.
- [ ] **Implementación de las 8 pantallas de v2 a vanilla JS** (v2 está en React + Babel CDN, pero Quizy es vanilla). Decisión: ¿migrar a React, mantener vanilla y reescribir, o algún híbrido?

---

## Próximo paso concreto

**Antes de tocar código de producción, hay UNA decisión técnica que cierra el cuello de botella:**

¿La app refactorizada de Quizy va en **vanilla JS** (mantener stack actual, reescribir las 8 pantallas de v2 sin React) o en **React** (migrar para reutilizar directamente las JSX de v2)?

| Vanilla JS | React |
|---|---|
| ✅ Sin curva de aprendizaje | ❌ Tienes que aprender React |
| ✅ Hosting más ligero | ✅ Reutiliza las JSX de v2 directamente |
| ❌ Hay que reescribir 8 pantallas a mano | ✅ Copy-paste de los componentes del handoff |
| ❌ Más tiempo (~2x) | ❌ Setup inicial (Vite/Next, build, deploy) |

Decisión recomendada: **vanilla JS**, porque la curva de React es real y el resto del ecosistema (Supabase, Stripe) funciona perfecto sin framework. Las pantallas de v2 nos sirven como referencia visual pixel-perfect.

**Una vez decidido eso:**

1. Refactorizar `index.html` separando JS y CSS en archivos propios (Fase 1, 1-2 sesiones)
2. Adoptar el sistema visual v2 (variables CSS de la paleta electric, importar Bricolage Grotesque y Geist, sustituir mascota actual por blob abstracto)
3. Rehacer la pantalla de Quiz (la actual) con el diseño v2 de la pantalla 4
4. Seguir con Home, Upload, Resultados, etc. en orden

---

*Documento vivo. Cualquier decisión nueva se actualiza aquí. Versionado en Git.*
