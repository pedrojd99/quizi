# Revisión diseño app

_Started 2026-05-15 20:19 UTC_

---

## User

https://taupe-mochi-2fe891.netlify.app/ tengo esta app. revisa el diseño

## Assistant

_[tool: write_file]_

_[tool: web_fetch]_

Voy a revisar visualmente la app antes de darte mi análisis. Déjame intentar capturar las pantallas reales.

_[tool: show_html]_

_[tool: show_html]_

_[tool: save_screenshot]_

_[tool: view_image]_

_[tool: delete_file]_

El iframe está bloqueado (X-Frame-Options), así que no puedo ver la app visualmente. He podido leer la estructura y todos los textos. Te dejo aquí una **revisión crítica** basada en eso. Si quieres, después te hago mockups de las partes más flojas.# Revisión de diseño — Quizy

## 🔴 Problemas estructurales (los importantes)

**1. La home no vende nada.**
"Generador de tests con IA / Sube tus apuntes · La IA crea las preguntas · Tú estudias mejor" + un botón "Instalar app" y banderas. Falta:
- Un *hero* con captura/animación del producto en uso.
- Prueba social o "X tests generados".
- Un CTA primario claro ("Crear mi primer test" → directo al flujo, sin fricción de proyectos).

**2. Demasiados conceptos compitiendo en una sola pantalla.**
En la vista principal mezclas: proyectos, importar, nuevo proyecto, 5 fuentes de contenido (Archivo/Texto/Enlace/Imagen/YouTube), configuración (6 selects), bilingüe, dificultad, nivel educativo… Es una **sola pantalla con ~15 decisiones**. El usuario nuevo se bloquea.
👉 Sepáralo en 3 pasos: **(1) Fuente → (2) Ajustes mínimos → (3) Generar**. Los ajustes avanzados (idioma secundario, penalización, etc.) detrás de un "Más opciones".

**3. Dos pantallas de configuración (al generar y antes del test).**
"Configura tu test" después de generar las preguntas duplica decisiones (nº preguntas, tipo, orden, dificultad implícita por modo). Funde generación y primer test en un solo flujo, y deja la pantalla de "configurar test" solo para *re-jugar* desde un proyecto guardado.

## 🟡 UX y jerarquía

- **Emoji como sistema de iconos** (📚 📥 📄 📝 🌐 🖼️ 🎯 🃏 ⏱). Funciona como MVP pero rompe consistencia visual entre SO. Sustitúyelos por un set coherente (Lucide, Phosphor) y deja emoji solo para estados emocionales (festejos al acabar, etc.).
- **Banderas como selector de idioma de UI** mezcladas con el selector de idioma de las preguntas → confunde. Mueve el idioma de UI a un menú/ajustes; deja solo el idioma del *contenido* en el formulario.
- **Estado vacío de proyectos**: ahora mismo solo aparece "Mis proyectos" + Importar + Nuevo. Necesita un *empty state* con ilustración + "Crea tu primer test" prominente.
- **Botón "o usa el test prevalidado de ejemplo (Flexibilidad 3º ESO, 100 preguntas)"** es oro para onboarding pero está escondido como texto debajo de "Generar". Súbelo y conviértelo en una card destacada en la home.
- **Pantalla de test (Pregunta 1 de 10 · Comprobar · Siguiente)**: faltan microinteracciones críticas — atajos de teclado (1-4 / Enter), feedback inmediato visible, barra de progreso más prominente que el contador numérico.
- **"Abandonar"** como botón a la vista invita a abandonar. Llévalo a un menú "⋯".

## 🟡 Copy

- "Generador de tests con IA" es funcional pero genérico. Algo más concreto: *"Convierte tus apuntes en tests en 30 segundos"*.
- "Sube tus apuntes · La IA crea las preguntas · Tú estudias mejor" funciona, pero el último beneficio es pasivo. Mejor: *"…y tú apruebas"*.
- "📌 Añadiendo preguntas a:" es lenguaje de devs. → *"Añadir más contenido a [Nombre del proyecto]"*.
- "Procesando… No cierres esta pestaña." → añadir tiempo estimado y qué está haciendo ("Leyendo PDF…", "Generando 30 preguntas…").

## 🟢 Lo que está bien

- El alcance de fuentes (PDF, Word, PPT, texto, web, imagen, YouTube) es **un diferenciador real**. Hay que ponerlo más en valor en la home.
- Buenas opciones de gamificación: flashcard, penalización configurable, repasar errores, descargar — son cosas que profes valoran.
- PWA con prompt de instalación bien resuelto.
- Soporte multi-idioma y bilingüe: gran valor para mercado educativo.

## Prioridades sugeridas

| # | Cambio | Impacto |
|---|---|---|
| 1 | Rediseñar **landing/home** con hero + CTA + ejemplo en 1 clic | Alto (conversión) |
| 2 | Flujo de creación en **3 pasos** en vez de una pantalla densa | Alto (activación) |
| 3 | Sustituir emoji por **set de iconos coherente** | Medio (percepción de calidad) |
| 4 | Pulir **pantalla de test** (atajos, progreso, feedback) | Medio (retención) |
| 5 | Separar idioma de UI ↔ idioma de contenido | Bajo (claridad) |

---

¿Qué quieres que ataque primero? Puedo mockear:
- 🅰 **Landing rediseñada** (hero + ejemplo en 1 clic)
- 🅱 **Flujo de creación en 3 pasos** (prototipo interactivo)
- 🅲 **Pantalla de test rediseñada** con microinteracciones
- 🅳 **Sistema de iconografía** sustituyendo los emoji

## User

a

## Assistant

_[tool: list_files]_

_[tool: update_todos]_

Voy a por la landing. Diseño paper-editorial + accent teal-verde (manteniendo la identidad actual) con tipografía expresiva, hero que muestra el producto en acción, y CTA al test de ejemplo arriba del fold.

_[tool: write_file]_

_[tool: done]_

_[tool: save_screenshot]_

_[tool: view_image]_

_[tool: view_image]_

_[tool: view_image]_

_[tool: delete_file]_

Se ve sólido. Limpio los screenshots y lo dejo en manos del verificador.

_[tool: update_todos]_

_[tool: fork_verifier_agent]_

Listo. Resumen:

**Landing rediseñada** (`Landing.html`) — dirección paper-editorial con **Instrument Serif** + **Geist**, accent jade (manteniendo la identidad teal) y subrayado highlighter amarillo sobre las palabras clave. Decisiones que ataqué del análisis original:

- **Hero con producto visible**: composición de inputs (PDF + YouTube) → tarjeta de pregunta con la respuesta correcta marcada, más chips flotantes ("30 preguntas en 27s", tipos de pregunta).
- **Doble CTA**: "Crear mi primer test" (principal) + "Probar ejemplo · Flexibilidad 3º ESO" (el test prevalidado, ahora subido sobre el fold).
- **Trust strip** mostrando los 7 formatos soportados — el diferenciador real de Quizy.
- **Sección fuentes** con la YouTube card ampliada como hero feature (es lo más raro/llamativo que hace la app).
- **"Cómo funciona"** en 3 pasos sobre fondo tinta, números en serif itálico amarillo — visual rítmico.
- **Demo** con tarjeta de test grande mostrando timer, progreso, opciones, footer de stats.
- **Features grid** con borders en lugar de cards (más editorial, menos SaaS).

**Caveats / siguientes pasos posibles:**
- Sustituí los emoji de la app por **un set coherente solo en el hero/inputs**; en la rejilla de features y sources aún quedan algunos emoji como placeholder. Te recomiendo sustituirlos por Lucide/Phosphor si te gusta el resultado.
- No metí números/social proof inventados. Si tienes datos reales (tests generados, usuarios, profes), te hago un módulo en 5 min.
- ¿Quieres que añada **B) flujo de creación en 3 pasos** o **C) pantalla de test rediseñada** para ver cómo se traduce este lenguaje al producto?

## User

🅱 Flujo de creación en 3 pasos (prototipo interactivo)

## Assistant

_[tool: update_todos]_

_[tool: write_file]_

_[tool: str_replace_edit]_

Ahora enlazo los CTA de la landing al flujo de creación.

_[tool: str_replace_edit]_

_[tool: done]_

_[tool: save_screenshot]_

_[tool: view_image]_

_[tool: view_image]_

_[tool: view_image]_

_[tool: eval_js_user_view]_

_[tool: eval_js_user_view]_

_[tool: eval_js_user_view]_

_[tool: str_replace_edit]_

Encontrado — animaciones congeladas en el primer frame (browser throttling de iframes). Fix simple: quitar la animación de entrada y dejar el contenido visible por defecto.

_[tool: save_screenshot]_

_[tool: view_image]_

_[tool: eval_js_user_view]_

_[tool: save_screenshot]_

_[tool: view_image]_

_[tool: eval_js_user_view]_

_[tool: show_html]_

_[tool: save_screenshot]_

_[tool: view_image]_

_[tool: save_screenshot]_

_[tool: view_image]_

_[tool: view_image]_

_[tool: str_replace_edit]_

_[tool: save_screenshot]_

_[tool: view_image]_

_[tool: view_image]_

_[tool: delete_file]_

Funciona todo. Limpio y cierro.

_[tool: update_todos]_

_[tool: done]_

_[tool: fork_verifier_agent]_

Listo. **`Create.html`** — flujo de 3 pasos completamente interactivo, en el mismo lenguaje visual que la landing.

**Lo que monté:**

**Paso 1 — Fuente** · 5 tabs (Archivos / Texto / Enlace / Imagen / YouTube). Dropzone real (drag-and-drop + click), textarea con contador de palabras, validación de URL, contador "X caracteres · Y palabras", lista de fuentes añadidas con icono coloreado por tipo, botón ✕ para quitarlas. Callout negro con CTA al ejemplo cuando no hay nada.

**Paso 2 — Ajustes** · resumen de fuentes arriba con stack de iconos y "Editar". Solo lo esencial visible (nº preguntas como chips, nivel educativo, idioma, dificultad). El valor seleccionado aparece en serif itálico jade a la derecha de cada label. Todo lo demás (tipo de pregunta, bilingüe, penalización, flashcard, corrección, orden, tiempo) detrás de **"+ Más opciones"** con un panel expandible animado.

**Paso 3 — Generación** · orbe con anillo girando + 4 fases de loading (Leyendo → Analizando → Generando → Validando), cada una con su tiempo simulado. Al acabar, transición a estado "Listo" con orbe jade, stats (10 preguntas · ~27s · 3º-4º ESO) y preview real de la primera pregunta. Doble CTA: "Empezar test" / "Ajustar antes".

**Detalles que añadí:**
- **Bottombar fija** con back/next, blur de fondo y status text (`1 fuente · 10 preguntas`) en el centro
- **Stepper** con estados pending / active / done (chequito jade)
- CTA primario **deshabilitado** y con copy contextual ("Añade una fuente" → "Continuar" → "Generar 10 preguntas")
- **`?sample=1`** en la URL salta directo al paso 2 con la fuente de ejemplo precargada — eso conecta con el botón "Probar ejemplo" de la landing.

**Caveats:**
- "Empezar test" abre un `alert` mock — el siguiente paso natural sería la **pantalla de test (C)** que te ofrecía antes. Si la quieres, te la monto con atajos de teclado, feedback inmediato, modo flashcard, etc.
- En `Generar preguntas con IA` hay un mock de 4.4s; el real será más largo. El componente ya soporta tiempos arbitrarios.

¿Sigo con **C) pantalla de test** para cerrar el círculo, o con **D) sistema de iconos** que sustituya los emoji?

## User

🅲 Pantalla de test rediseñada con microinteracciones

## Assistant

_[tool: update_todos]_

_[tool: write_file]_

_[tool: str_replace_edit]_

_[tool: show_html]_

_[tool: get_webview_logs]_

_[tool: save_screenshot]_

_[tool: view_image]_

_[tool: view_image]_

_[tool: eval_js_user_view]_

_[tool: eval_js_user_view]_

_[tool: show_to_user]_

_[tool: view_image]_

_[tool: save_screenshot]_

_[tool: view_image]_

_[tool: save_screenshot]_

_[tool: eval_js_user_view]_

_[tool: show_html]_

_[tool: save_screenshot]_

_[tool: save_screenshot]_

_[tool: save_screenshot]_

_[tool: save_screenshot]_

_[tool: view_image]_

_[tool: save_screenshot]_

_[tool: view_image]_

_[tool: view_image]_

_[tool: eval_js_user_view]_

_[tool: delete_file]_

Data confirma que todo renderiza. Limpio y verifico.

_[tool: update_todos]_

_[tool: snip]_

_[tool: done]_

_[tool: fork_verifier_agent]_

Listo. **`Test.html`** — pantalla de test completamente funcional con banco real de preguntas de Flexibilidad para que se pueda jugar end-to-end.

**Lo que tiene:**

**Gameplay**
- 6 preguntas reales (3 MCQ + 2 V/F + 1 fill-in) sobre Flexibilidad — el ejemplo prevalidado de la app
- Atajos de teclado: **A/B/C/D** o **1-4** para opciones, **V/F** para verdadero/falso, **Enter** para Comprobar y luego Siguiente. Tip contextual asomado sobre la CTA.
- **Corrección inmediata** con feedback inline: la opción correcta se pinta jade con highlighter amarillo sobre el texto, la incorrecta coral con ✕, las demás se atenúan.
- Bloque de feedback con explicación del concepto + puntuación (+1,00 / −0,50).
- Para fill-in: input grande estilo serif, normaliza acentos al comparar, hint debajo.

**Microinteracciones**
- Progress bar arriba con punto pulsante en el borde
- Timer que cambia a coral cuando se acerca al límite
- Stats en vivo en la bottombar (aciertos / fallos / respondidas)
- Hover en opciones que muestra la kbd letter como badge
- Modal de **abandonar** detrás del menú ⋯ (en lugar de un botón siempre visible que invitaba a abandonar)

**Resultados**
- Score ring SVG animado con nota en serif itálico jade
- Headline contextual ("Lo has clavado" / "Vas por buen camino" / "Toca repasar")
- Stats grid (aciertos · fallos · en blanco · total)
- **Desglose por pregunta** con badge de resultado
- CTAs: **Repasar los X fallos** (si hay), Nuevo test, Descargar PDF, Salir
- Reiniciar y "repasar errores" funcionan: el repaso te mete solo las falladas

**Caveats:**
- "Descargar PDF" es mock (alert)
- Modo flashcard no llegué a integrarlo como pantalla aparte — lo dejé en el roadmap porque añadía complejidad y no era el corazón del rediseño. Si lo quieres, lo monto como toggle en la bottombar que cambie el render a card flip.
- Banco de preguntas hardcodeado en el JS para el demo. En producción se inyecta dinámicamente.

Ya tienes el flujo completo en 3 archivos enlazados: **Landing → Create → Test → Resultados → vuelta a Landing**. Puedes navegarlo entero como si fuera la app real.

