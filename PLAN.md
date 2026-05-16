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

### Público objetivo
- **Primario**: estudiantes 12–22 años (ESO, Bachillerato, primeros años de uni)
- **Secundario**: profesores que quieren testar a sus alumnos sin trabajo manual
- **Terciario**: autoaprendizaje (idiomas, certificaciones, hobbies)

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
- **Adoptar el sistema visual del nuevo diseño (paper-editorial + jade + Instrument Serif)** — ya implementado en `Landing.html`, `Create.html`, `Test.html` de la rama desarrollo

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
- Cada test tiene autor, número de veces realizado, valoración media, fecha
- Sistema de likes/guardar favoritos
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

- [ ] **Nombre definitivo del producto.** ¿Quizy se queda? ¿Hay conflicto con Quizizz?
- [ ] **Dominio.** Comprar `quizy.app` o `quizy.es` o similar (~12€/año)
- [ ] **Logo y branding.** El actual (mascota robot/búho) funciona, pero ¿escalamos?
- [ ] **Modelo de menores.** ¿Aceptamos cuentas de menores de 14 años? Si sí → consentimiento parental obligatorio
- [ ] **Política de moderación de clases.** ¿Qué pasa si una clase se llena de contenido inapropiado? Reporte + revisión
- [ ] **¿Quitar mascota actual y rediseñar?** O ¿mantener y darle nombre/personalidad?
- [ ] **¿Permitir tests públicos (no de clase) en Marketplace?** Funcionaría como SEO orgánico potente
- [ ] **¿Versión nativa Android/iOS o seguimos PWA?** PWA tiene limitaciones en iOS (notificaciones push limitadas hasta hace poco)
- [ ] **Pricing testing.** Probar 4,99 vs 5,99 vs 6,99 con cohortes A/B

---

## Próximo paso concreto

**Fase 1 del roadmap, primera tarea:** reorganizar `index.html` separando JavaScript y CSS en archivos propios.

Razón: tocar un archivo de 4.900 líneas para añadir cuentas, clases, etc. va a ser un infierno. Primero separamos, luego construimos sobre estructura limpia.

Estimación: 1–2 sesiones. Sin cambios visuales para el usuario final. Solo refactor.

---

*Documento vivo. Cualquier decisión nueva se actualiza aquí. Versionado en Git.*
