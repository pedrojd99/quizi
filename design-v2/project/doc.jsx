// doc.jsx — Main scrolling analysis document

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": ["#6B5BFF", "#D6FF3E", "#FF4D8F"],
  "withMascot": true,
  "density": "regular",
  "resultsStyle": "wrapped"
}/*EDITMODE-END*/;

const PALETTES = [
  ["#6B5BFF", "#D6FF3E", "#FF4D8F"],     // Electric — default
  ["#FF6B35", "#FFD93D", "#1A1A2E"],     // Wuolah-cousin (warm)
  ["#1FD37A", "#0F0E12", "#FFE85C"],     // Anti-Duolingo dark
  ["#2A6FDB", "#FF4D8F", "#FAF7F0"],     // Quizlet-cousin (clean)
];

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply palette as CSS vars on :root
  React.useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--q-primary', t.palette[0]);
    r.style.setProperty('--q-lime', t.palette[1]);
    r.style.setProperty('--q-pop', t.palette[2]);
  }, [t.palette]);

  const {
    Phone, Browser, Icon, Mascot,
    OnboardingMobile, OnboardingMobile2,
    HomeMobile, HomeWeb,
    UploadMobile, UploadWeb,
    QuizMobile, QuizWeb,
    ResultsWrappedMobile, ResultsEditorialMobile, ResultsWeb,
    StreakMobile,
    LibraryMobile, LibraryWeb,
    SocialMobile, SocialWeb,
  } = window;

  return (
    <div className="doc">
      <Hero />
      <Positioning />
      <CompetitorMap />
      <WinningPatterns />
      <AntiPatterns />
      <VisualSystem palette={t.palette} />
      <SectionDivider />

      {/* ────── Mockups ────── */}
      <ScreenSection
        num="06" tag="Pantalla 01"
        title="Onboarding."
        rationale="Primera impresión radical: no preguntamos demografía. Una promesa, un botón. La mascota humaniza sin volverla infantil."
        rationale2="Inspiración: la primera pantalla de Duolingo (claridad), el pun de copy de Linear, el contraste tipográfico de un editorial.">
        <div className="v-stage" style={{ gridTemplateColumns: '320px 320px', gap: 24 }}>
          <div>
            <OnboardingMobile withMascot={t.withMascot}/>
            <div className="v-cap">Welcome · iOS</div>
          </div>
          <div>
            <OnboardingMobile2 />
            <div className="v-cap">Primer apunte · iOS</div>
          </div>
        </div>
      </ScreenSection>

      <ScreenSection
        num="07" tag="Pantalla 02"
        title="Home / dashboard."
        cream
        rationale="Una sola misión visible por día. Sin scroll infinito. Sin notificaciones tipo dopamina. La racha vive arriba a la derecha — visible pero no agobiante."
        rationale2="Tomamos de Duolingo la misión-del-día, de Brainscape la honestidad del «esto te falta», pero rechazamos el feed estilo Knowunity. Quizy no es un TikTok, es una hora de estudio.">
        <div className="v-stage">
          <div>
            <HomeMobile withMascot={t.withMascot} density={t.density}/>
            <div className="v-cap">Home · iOS</div>
          </div>
          <div>
            <HomeWeb />
            <div className="v-cap">Home · Web</div>
          </div>
        </div>
      </ScreenSection>

      <ScreenSection
        num="08" tag="Pantalla 03"
        title="PDF → IA."
        rationale="El momento clave: pasar del PDF al test. Visualizamos lo que hace la IA en lugar de un spinner negro. Detectamos temas y dejamos al estudiante elegir qué quiere que le pregunten."
        rationale2="Mindgrasp y StudyFetch tiran de gradientes y sparkles. Nosotros: progreso honesto + control. La IA no es magia: es un colega que ha leído tu PDF.">
        <div className="v-stage">
          <div>
            <UploadMobile />
            <div className="v-cap">Generando · iOS</div>
          </div>
          <div>
            <UploadWeb />
            <div className="v-cap">Configurar · Web</div>
          </div>
        </div>
      </ScreenSection>

      <ScreenSection
        num="09" tag="Pantalla 04"
        title="Hacer el quiz."
        cream
        rationale="La pregunta es la estrella. Tipografía display grande, opciones grandes (44px+), un solo CTA. Sin distracciones."
        rationale2="Kahoot mete colores y música; Quizlet mete pestañas; nosotros — silencio editorial. La energía vive en los resultados, no aquí.">
        <div className="v-stage">
          <div>
            <QuizMobile />
            <div className="v-cap">Jugar · iOS</div>
          </div>
          <div>
            <QuizWeb />
            <div className="v-cap">Jugar · Web</div>
          </div>
        </div>
      </ScreenSection>

      {/* Results — switches between two styles */}
      <ScreenSection
        num="10" tag="Pantalla 05 · La crítica"
        title="Resultados, viral."
        rationale={t.resultsStyle === 'wrapped'
          ? "Estilo Wrapped: 9:16 ratio, gradientes saturados, número gigante. Hecho para captura de pantalla + stories. Cada quiz acabado = una pieza compartible."
          : "Estilo editorial: boletín de notas con nota equivalente (8,5/10) + desglose por tema. Para padres y profes. Quita el azúcar y deja la información."}
        rationale2="OFRECEMOS LAS DOS — el usuario elige. Quizlet/Kahoot tienen una sola pantalla aburrida. La nuestra trabaja para que la compartan en Instagram."
        toggleRight={
          <PillToggle
            value={t.resultsStyle}
            options={[
              { id: 'wrapped',   label: 'Wrapped (viral)' },
              { id: 'editorial', label: 'Editorial (preciso)' },
            ]}
            onChange={(v) => setTweak('resultsStyle', v)}
          />
        }>
        <div className="v-stage">
          <div>
            {t.resultsStyle === 'wrapped' ? <ResultsWrappedMobile /> : <ResultsEditorialMobile />}
            <div className="v-cap">{t.resultsStyle === 'wrapped' ? 'Wrapped · iOS' : 'Editorial · iOS'}</div>
          </div>
          <div>
            <ResultsWeb />
            <div className="v-cap">Resultados · Web (combina ambos)</div>
          </div>
        </div>
      </ScreenSection>

      <ScreenSection
        num="11" tag="Pantalla 06"
        title="Racha. Sin chantaje."
        cream
        rationale="Duolingo perfeccionó la racha pero la convirtió en arma de presión. Nosotros la mostramos como progreso, no amenaza. El «congelado gratis» es honesto: la vida pasa."
        rationale2="Aprendemos del calendario tipo GitHub-contributions: ver la racha entera te recuerda que YA hiciste algo, no solo lo que falta hoy.">
        <div className="v-stage">
          <div>
            <StreakMobile withMascot={t.withMascot}/>
            <div className="v-cap">Racha · iOS</div>
          </div>
          <div className="col" style={{ gap: 20, color: 'rgba(245,242,234,0.85)' }}>
            <h4 className="h4" style={{ color: 'var(--cream)' }}>Decisión de producto: no notificación pasivo-agresiva.</h4>
            <p className="body-l" style={{ color: 'rgba(245,242,234,0.78)' }}>
              Cuando rompes la racha, no recibes <em className="serif-italic">«Duo está triste»</em>. Recibes <strong>«te devolvemos un día gratis»</strong>. Una vez al mes.
            </p>
            <p className="body-l" style={{ color: 'rgba(245,242,234,0.78)' }}>
              Los estudiantes españoles de bachillerato son cínicos: detectan el chantaje emocional desde 2017. Si Quizy quiere que vuelvan, tiene que tratarles como adultos.
            </p>
            <div className="row" style={{ marginTop: 8 }}>
              <span className="tag">SIN PUSH AGRESIVO</span>
              <span className="tag">CONGELADO GRATIS 1×MES</span>
              <span className="tag">CALENDARIO COMPLETO</span>
            </div>
          </div>
        </div>
      </ScreenSection>

      <ScreenSection
        num="12" tag="Pantalla 07"
        title="Biblioteca pública."
        rationale="48.000 tests, sí, pero la jerarquía es brutal: 1 trending + 8 top + categorías. Anti-Wuolah: nada de listas infinitas con titles tipo «examen 1». Curamos."
        rationale2="Cada test lleva creador, plays, y un color de tag. La biblioteca es la herramienta de adquisición — un buen test en TikTok lleva a Quizy más que un anuncio.">
        <div className="v-stage">
          <div>
            <LibraryMobile />
            <div className="v-cap">Biblio · iOS</div>
          </div>
          <div>
            <LibraryWeb />
            <div className="v-cap">Biblio · Web</div>
          </div>
        </div>
      </ScreenSection>

      <ScreenSection
        num="13" tag="Pantalla 08"
        title="Clase social. Liga semanal."
        cream
        rationale="«Tu clase» es la unidad social, no «amigos globales». Cada 1º Bach-A es una liga. Termina el martes 23:59 para que el lunes haya gasolina."
        rationale2="Pódium real (no «top 100»), retos 1-a-1 entre amigos, y feed de logros pequeños. Knowunity es masivo y borroso; nosotros somos 28 personas en un aula.">
        <div className="v-stage">
          <div>
            <SocialMobile />
            <div className="v-cap">Liga · iOS</div>
          </div>
          <div>
            <SocialWeb />
            <div className="v-cap">Mi clase · Web</div>
          </div>
        </div>
      </ScreenSection>

      <Footer />

      <TweaksPanel title="Tweaks · Quizy">
        <TweakSection label="Paleta" />
        <TweakColor
          label="Sistema"
          value={t.palette}
          options={PALETTES}
          onChange={(v) => setTweak('palette', v)}
        />

        <TweakSection label="Identidad" />
        <TweakToggle
          label="Mostrar mascota"
          value={t.withMascot}
          onChange={(v) => setTweak('withMascot', v)}
        />
        <TweakRadio
          label="Densidad"
          value={t.density}
          options={['compact', 'regular', 'comfy']}
          onChange={(v) => setTweak('density', v)}
        />

        <TweakSection label="Resultados (P05)" />
        <TweakRadio
          label="Estilo"
          value={t.resultsStyle}
          options={[
            { value: 'wrapped',   label: 'Wrapped' },
            { value: 'editorial', label: 'Editorial' },
          ]}
          onChange={(v) => setTweak('resultsStyle', v)}
        />
      </TweaksPanel>
    </div>
  );
}

/* ───────── Pill toggle (inline, for the results section) ───────── */

function PillToggle({ value, options, onChange }) {
  return (
    <div style={{
      display: 'inline-flex', padding: 4, gap: 4,
      background: 'rgba(15,14,18,0.06)',
      borderRadius: 999,
    }}>
      {options.map(o => (
        <button key={o.id} onClick={() => onChange(o.id)} style={{
          padding: '8px 14px', borderRadius: 999, border: 0,
          fontFamily: 'var(--font-mono)', fontSize: 10,
          letterSpacing: '0.08em', textTransform: 'uppercase',
          fontWeight: 700, cursor: 'pointer',
          background: value === o.id ? 'var(--ink)' : 'transparent',
          color: value === o.id ? 'var(--cream)' : 'rgba(15,14,18,0.55)',
        }}>{o.label}</button>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/* HERO                                                                  */
/* ═══════════════════════════════════════════════════════════════════ */

function Hero() {
  return (
    <header className="hero section dark" data-screen-label="00 Hero">
      <div className="container">
        <div className="hero-meta-row">
          <div className="brand-mark">
            <span className="brand-dot" />
            Quizy
          </div>
          <div className="hero-rule">
            <span><span className="dot"/> Design analysis</span>
            <span>v0.1</span>
            <span>Nov 2025</span>
          </div>
        </div>

        <div className="eyebrow">Documento de diseño · 21 competidores · 8 pantallas</div>
        <h1 className="display" style={{ marginTop: 24 }}>
          Los apuntes <span className="serif-italic" style={{ color: 'var(--q-lime)' }}>entran</span>.<br/>
          El test <span className="serif-italic" style={{ color: 'var(--q-lime)' }}>sale</span>.
        </h1>
        <p className="lead" style={{ marginTop: 36, color: 'rgba(245,242,234,0.72)' }}>
          Análisis competitivo de 21 apps de estudio + propuesta visual y de producto para
          <strong style={{ color: 'var(--cream)' }}> Quizy</strong>, una app que convierte PDFs, fotos, audios y vídeos en
          tests para estudiantes de bachillerato en España.
        </p>

        <div className="hero-foot">
          <div className="cell">
            <div className="k">PARA</div>
            <div className="v">Bachillerato España</div>
          </div>
          <div className="cell">
            <div className="k">FORMATO</div>
            <div className="v">Móvil + Web</div>
          </div>
          <div className="cell">
            <div className="k">PANTALLAS</div>
            <div className="v">8 + 2 variantes</div>
          </div>
          <div className="cell">
            <div className="k">TWEAKS</div>
            <div className="v">Paleta · Mascota · Resultados</div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/* POSITIONING                                                           */
/* ═══════════════════════════════════════════════════════════════════ */

function Positioning() {
  return (
    <section className="section cream" data-screen-label="01 Posicionamiento">
      <div className="container">
        <div className="sec-head">
          <div className="num">01 — Posicionamiento</div>
          <div className="title-block">
            <h2 className="h2">
              Quizify tiene 100k descargas y 3,8 estrellas.<br/>
              <span style={{ color: 'rgba(15,14,18,0.4)' }}>Eso es una pista, no un problema.</span>
            </h2>
            <p className="lead">
              El mercado de PDF→quiz con IA existe, está validado y es <em className="serif-italic">feo</em>. Quizy
              no necesita inventar la categoría: necesita ser el primer producto bonito, español, y diseñado
              para gente de 15-18 años que ya vive en TikTok.
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {[
            { k: 'PROBLEMA', v: 'Tomar apuntes ≠ estudiar. El paso entre leer y memorizar es enorme.' },
            { k: 'PROMESA', v: 'Sube cualquier material, recibe el test que te tomarían. En 10 segundos.' },
            { k: 'DIFERENCIA', v: 'Diseño que no infantiliza, mascota que no es un búho, y resultados compartibles de verdad.' },
          ].map(c => (
            <div key={c.k} style={{
              borderTop: '2px solid var(--ink)', paddingTop: 16,
            }}>
              <div className="eyebrow" style={{ marginBottom: 12 }}>{c.k}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 22, letterSpacing: '-0.02em', lineHeight: 1.15, textWrap: 'balance' }}>
                {c.v}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/* COMPETITOR MAP                                                        */
/* ═══════════════════════════════════════════════════════════════════ */

function CompetitorMap() {
  const clusters = [
    {
      color: '#6B5BFF',
      title: 'PDF → Quiz con IA',
      kicker: 'COMPETIDORES DIRECTOS',
      list: [
        { name: 'Quizify AI', takes: '3.8★', note: 'Lo más directo. Feo. La oportunidad.' },
        { name: 'StudyFetch', takes: 'AI-NATIVE', note: 'EEUU. Gradientes, sparkles, jargon.' },
        { name: 'Wisdolia', takes: 'EXTENSIÓN', note: 'Solo Chrome. Modelo limitado.' },
        { name: 'Coconote', takes: 'AUDIO', note: 'Graba clase → notas + quiz.' },
        { name: 'Mindgrasp AI', takes: 'MULTI', note: 'Resúmenes + notas + flashcards.' },
      ]
    },
    {
      color: '#FF4D8F',
      title: 'Plataformas masivas',
      kicker: 'REFERENTES DE DISEÑO',
      list: [
        { name: 'Quizlet', takes: '60M USERS', note: '8 modos sobre el mismo set. Biblioteca pública.' },
        { name: 'Knowunity', takes: '10M DL', note: 'Comunidad + AI helper. Marketing TikTok brutal.' },
        { name: 'StudySmarter', takes: 'EU', note: 'Plataforma europea con IA + universidad.' },
      ]
    },
    {
      color: '#D6FF3E',
      title: 'Quiz en aula',
      kicker: 'KAHOOT-STYLE',
      list: [
        { name: 'Quizizz', takes: 'PROFE', note: 'Gamificado, foco profesor, live mode.' },
        { name: 'Kahoot', takes: 'CLÁSICO', note: 'Música + podio + leaderboard tiempo real.' },
        { name: 'Blooket', takes: 'GAME', note: 'Personajes coleccionables. Viral K-12 EEUU.' },
      ]
    },
    {
      color: '#1FD37A',
      title: 'Homework solvers',
      kicker: 'MISMO PÚBLICO, OTRO USO',
      list: [
        { name: 'Photomath', takes: 'GOOGLE', note: 'Foto → solución. Adquirida ~400M$.' },
        { name: 'Socratic', takes: 'GOOGLE', note: 'AI homework helper, todas asignaturas.' },
        { name: 'Brainly', takes: '350M', note: 'Comunidad Q&A.' },
      ]
    },
    {
      color: '#FFB020',
      title: 'Spaced repetition',
      kicker: 'REFERENTES ALGORITMO',
      list: [
        { name: 'Anki', takes: 'OSS', note: 'SM-2. Comunidad técnica fanática.' },
        { name: 'Brainscape', takes: 'CBR', note: 'Confidence-based. Diseño limpio.' },
        { name: 'RemNote', takes: 'NOTION', note: 'Notas + SR integrado.' },
      ]
    },
    {
      color: '#2A6FDB',
      title: 'Mercado España',
      kicker: 'COMPETENCIA LOCAL',
      list: [
        { name: 'Wuolah', takes: '1.5M ES', note: 'Apuntes compartidos, revenue share.' },
        { name: 'Sherpa', takes: 'TUTOR', note: 'Foco padres + IA tutor.' },
        { name: 'Unybook', takes: 'MARKET', note: 'Apuntes universitarios marketplace.' },
        { name: 'Duolingo', takes: 'NORTE', note: 'Mascota + streak + gamificación. El benchmark.' },
      ]
    },
  ];

  return (
    <section className="section paper" data-screen-label="02 Mapa competitivo">
      <div className="container">
        <div className="sec-head">
          <div className="num">02 — Mapa</div>
          <div className="title-block">
            <h2 className="h2">21 apps. <span style={{ color: 'rgba(15,14,18,0.4)' }}>6 categorías. 1 hueco.</span></h2>
            <p className="lead">
              Hemos agrupado a los competidores por intención de uso, no por feature. Quizy juega en la columna 1
              (PDF→quiz con IA), roba aprendizajes de la 2 (plataformas masivas), evita la 3 (quiz en aula)
              y respeta la 6 (mercado local).
            </p>
          </div>
        </div>

        <div className="comp-grid">
          {clusters.map(cl => (
            <div key={cl.title} className="comp-cluster">
              <div className="cl-label">
                <span className="cl-dot" style={{ background: cl.color }}/>
                {cl.kicker}
              </div>
              <h3 className="cl-title">{cl.title}</h3>
              <div className="comp-list">
                {cl.list.map(c => (
                  <div key={c.name} className="comp-row">
                    <div className="name">{c.name}</div>
                    <div className="takes">{c.takes}</div>
                    <div className="note">{c.note}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/* WINNING PATTERNS                                                      */
/* ═══════════════════════════════════════════════════════════════════ */

function WinningPatterns() {
  const patterns = [
    {
      n: '01',
      t: 'Identidad propia — no logos, mascotas.',
      b: 'Duo (búho), Quizlet (estrella), Blooket (bichos coleccionables). Una mascota convierte a una app en un personaje al que volver. Sin mascota, un quiz es genérico. Quizy: blob abstracto que no compite con búhos ni cerebros.',
      tags: ['MASCOT', 'WORDMARK', 'COLOR ÚNICO']
    },
    {
      n: '02',
      t: 'Una misión al día.',
      b: 'Duolingo no te dice «toca cuando quieras». Te dice «hoy 1 lección». Esa fricción simplifica la decisión. Quizy: «4 tests hoy» como anchor del home. No infinite scroll de contenido sugerido.',
      tags: ['ANCHOR DIARIO', 'NO INFINITE SCROLL']
    },
    {
      n: '03',
      t: 'Resultados que se enseñan.',
      b: 'Spotify Wrapped, Strava splits, Apple Fitness rings. Después de cualquier actividad, el resultado tiene que ser una pieza visual lista para captura. Aquí es donde Kahoot, Quizlet y Quizify fracasan: muestran números aburridos. Quizy: 9:16, gradiente, número GIGANTE.',
      tags: ['9:16', 'SHARE-FIRST', 'PIEZA VISUAL']
    },
    {
      n: '04',
      t: 'Capa social pequeña, no global.',
      b: 'Strava-segments, Snapchat-friends, BeReal-clase. La presión sana viene de gente conocida. «Tu clase» (28 personas reales del aula) bate a un leaderboard global de 14k anónimos. Knowunity es masivo; Quizy es 2º Bach-C.',
      tags: ['TU CLASE', '~28 PERSONAS', 'RETOS 1-A-1']
    },
    {
      n: '05',
      t: 'Sistema de tonos, no de mensajes.',
      b: 'Linear escribe «You did it.» en vez de «Congratulations!». Apple escribe «Done.» en vez de «Submission successful». La voz consistente vale más que la consistencia visual. Quizy: párrafos cortos, voz cómplice, sin entusiasmo IA.',
      tags: ['CORTO', 'CÓMPLICE', 'SIN EMOJIS']
    },
  ];

  return (
    <section className="section dark" data-screen-label="03 Patrones ganadores">
      <div className="container">
        <div className="sec-head">
          <div className="num" style={{ color: 'var(--muted-dark)' }}>03 — Patrones</div>
          <div className="title-block">
            <h2 className="h2" style={{ color: 'var(--cream)' }}>
              5 cosas que <span style={{ color: 'var(--q-lime)' }}>todos los ganadores</span> hacen.
            </h2>
            <p className="lead" style={{ color: 'rgba(245,242,234,0.78)' }}>
              Mirando Duolingo, Quizlet, Kahoot, Brainscape, Photomath y BeReal, hay un patrón compartido — y casi ningún competidor directo lo cumple entero.
            </p>
          </div>
        </div>

        <div className="pattern-grid">
          {patterns.map(p => (
            <div key={p.n} className="pattern-card">
              <div className="pc-num">PATRÓN {p.n}</div>
              <div className="pc-title">{p.t}</div>
              <div className="pc-body">{p.b}</div>
              <div className="pc-tags">{p.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
            </div>
          ))}
          <div className="pattern-card" style={{ background: 'var(--q-lime)', color: 'var(--ink)' }}>
            <div className="pc-num" style={{ color: 'var(--ink)' }}>SÍNTESIS</div>
            <div className="pc-title" style={{ color: 'var(--ink)' }}>Quizy = identidad + misión + viral + clase + voz.</div>
            <div className="pc-body" style={{ color: 'rgba(15,14,18,0.7)' }}>
              Quizify tiene IA pero no tiene identidad ni viral. Duolingo tiene identidad pero no IA-PDF. Quizlet tiene biblioteca pero no clase social. El hueco existe.
            </div>
            <div className="pc-tags" style={{ marginTop: 'auto' }}>
              <span className="tag" style={{ borderColor: 'rgba(15,14,18,0.2)', color: 'rgba(15,14,18,0.65)' }}>EL HUECO</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/* ANTI-PATTERNS                                                         */
/* ═══════════════════════════════════════════════════════════════════ */

function AntiPatterns() {
  const antis = [
    { t: 'Verde Duolingo', b: 'Es zona prohibida visual. Cualquier app de estudio con verde lima parece un clon. Lo evitamos como categoría.' },
    { t: 'Gradiente IA genérico', b: 'StudyFetch, Mindgrasp, casi todo Y Combinator 2024. Púrpura → rosa → cyan. Significa «soy una IA». Nosotros usamos gradiente solo en la pantalla viral.' },
    { t: 'Iconografía de búho/libro/cerebro', b: 'Búho = Duo. Libro = todos. Cerebro = Brainly + Brainscape. Es léxico saturado. Mascota abstracta o letra.' },
    { t: 'Sparkles ✨ y emojis robóticos', b: 'AI slop. «✨ Te he generado tu quiz ✨». No. Voz humana, sin disfraz mágico.' },
    { t: 'Notificaciones pasivo-agresivas', b: '«Duo está triste», «Tu profe te ha visto sin estudiar». Funciona, pero envenena la marca a los 18 años.' },
    { t: 'Listas infinitas sin curación', b: 'Wuolah: 4.000 apuntes llamados «examen 1». Sin jerarquía la biblioteca no es producto.' },
  ];

  return (
    <section className="section cream" data-screen-label="04 Anti-patrones">
      <div className="container">
        <div className="sec-head">
          <div className="num">04 — Evitamos</div>
          <div className="title-block">
            <h2 className="h2">6 cosas que <span style={{ color: 'var(--q-pop)' }}>no haremos</span>.</h2>
            <p className="lead">
              Tan importante como saber qué hacen los ganadores es saber qué tropos saturados rechazamos. Quizy se define tanto por su <em className="serif-italic">no</em> como por su <em className="serif-italic">sí</em>.
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {antis.map(a => (
            <div key={a.t} className="anti-card">
              <div className="anti-strike" />
              <div className="anti-title">{a.t}</div>
              <div className="anti-body">{a.b}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/* VISUAL SYSTEM                                                         */
/* ═══════════════════════════════════════════════════════════════════ */

function VisualSystem({ palette }) {
  const { Mascot } = window;
  return (
    <section className="section paper" data-screen-label="05 Sistema visual">
      <div className="container">
        <div className="sec-head">
          <div className="num">05 — Sistema</div>
          <div className="title-block">
            <h2 className="h2">El sistema. <span style={{ color: 'rgba(15,14,18,0.4)' }}>Reglas, no plantillas.</span></h2>
            <p className="lead">
              4 colores, 3 tipografías, 1 mascota abstracta, 1 tono editorial. Suficiente para construir 8 pantallas sin perder coherencia, y suficiente personalidad para que un screenshot sea reconocible.
            </p>
          </div>
        </div>

        <div className="sys-grid">
          {/* Colors */}
          <div className="sys-card" style={{ gridColumn: 'span 7' }}>
            <div className="lbl">PALETA · 4 SWATCHES + 2 NEUTROS</div>
            <div className="swatch-row">
              <div className="swatch" style={{ background: palette[0], color: 'white' }}>PRIMARY · {palette[0]}</div>
              <div className="swatch on-light" style={{ background: palette[1], color: 'var(--ink)' }}>LIME · {palette[1]}</div>
              <div className="swatch" style={{ background: palette[2], color: 'white' }}>POP · {palette[2]}</div>
              <div className="swatch" style={{ background: 'var(--q-ink)', color: 'var(--q-cream)' }}>INK · #0F0E12</div>
            </div>
            <div className="swatch-row" style={{ marginTop: 8 }}>
              <div className="swatch on-light" style={{ background: '#FAF7F0', color: 'rgba(0,0,0,0.55)' }}>CREAM · #FAF7F0</div>
              <div className="swatch on-light" style={{ background: '#F0EBDC', color: 'rgba(0,0,0,0.55)' }}>CREAM-2 · #F0EBDC</div>
              <div className="swatch on-light" style={{ background: 'white', color: 'rgba(0,0,0,0.55)', border: '1px solid rgba(0,0,0,0.06)' }}>WHITE · #FFFFFF</div>
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 14, lineHeight: 1.5 }}>
              <strong>Reglas:</strong> Ink + Cream cargan el 80% de la UI. Primary marca acción. Lime marca progreso/éxito. Pop marca atención (rachas, retos, errores). Nada de gradientes excepto en la pantalla viral.
            </div>
          </div>

          {/* Mascot */}
          <div className="sys-card" style={{ gridColumn: 'span 5', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
            <div className="lbl">MASCOTA — BLOB</div>
            <div style={{ display: 'flex', gap: 18, alignItems: 'center', justifyContent: 'center', padding: '14px 0' }}>
              <Mascot size="lg" variant="primary"/>
              <Mascot size="lg" variant="lime"/>
              <Mascot size="lg" variant="pop"/>
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.5 }}>
              <strong>Blob.</strong> Forma orgánica, asexuada, sin especie reconocible. Aparece en home, racha y resultados — nunca en el quiz mismo. <em className="serif-italic">No es Duo. No es un búho. No tiene nombre todavía.</em>
            </div>
          </div>

          {/* Type */}
          <div className="sys-card" style={{ gridColumn: 'span 8' }}>
            <div className="lbl">TIPOGRAFÍA · 3 ROLES</div>
            <div className="type-stack">
              <div className="spec">
                <div className="role">DISPLAY</div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 56, lineHeight: 0.95, letterSpacing: '-0.03em', fontVariationSettings: '"wdth" 105' }}>
                    Bricolage Grotesque
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 6 }}>Titulares, números grandes, cifras de resultados. Variable font, ancho 100-110.</div>
                </div>
              </div>
              <div className="spec">
                <div className="role">SANS</div>
                <div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 22 }}>
                    Geist — todo lo demás. Body 14-16px. UI 12-14px.
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 6 }}>Body, UI, labels. Neutral, alto en feature settings para legibilidad.</div>
                </div>
              </div>
              <div className="spec">
                <div className="role">SERIF · ITAL</div>
                <div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400, fontSize: 28 }}>
                    Instrument Serif — para frases sueltas, énfasis, decimal de notas.
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 6 }}>Solo en italic, solo en piezas editoriales. Aporta el toque de revista a un producto digital.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Tone of voice */}
          <div className="sys-card" style={{ gridColumn: 'span 4' }}>
            <div className="lbl">TONO DE VOZ</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { y: 'Te has comido el Romanticismo.', n: '¡Excelente trabajo! 🎉' },
                { y: 'Acaba lo de ayer.', n: '✨ ¿Listo para más? ✨' },
                { y: 'Te devolvemos un día.', n: 'Duo está triste...' },
                { y: 'Lo de ayer no contó. Hoy sí.', n: '¡No olvides estudiar hoy!' },
              ].map((p,i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12.5, paddingBottom: 8, borderBottom: '1px dashed rgba(15,14,18,0.1)' }}>
                  <div style={{ color: 'var(--q-ink)', fontWeight: 600 }}>✓ {p.y}</div>
                  <div style={{ color: 'rgba(15,14,18,0.4)', textDecoration: 'line-through' }}>✗ {p.n}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionDivider() {
  return (
    <section style={{ background: 'var(--q-lime)', padding: '40px 0', color: 'var(--ink)' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <div className="eyebrow" style={{ color: 'var(--ink)' }}>PARTE II · MOCKUPS</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 28, letterSpacing: '-0.02em', lineHeight: 1 }}>
            8 pantallas. <span className="serif-italic" style={{ fontWeight: 400 }}>Móvil + web.</span>
          </div>
          <div className="eyebrow" style={{ color: 'var(--ink)' }}>USA TWEAKS PARA CAMBIAR PALETA</div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/* SCREEN SECTION                                                        */
/* ═══════════════════════════════════════════════════════════════════ */

function ScreenSection({ num, tag, title, rationale, rationale2, children, cream = false, toggleRight }) {
  return (
    <section className={`section ${cream ? 'cream' : 'dark'}`} data-screen-label={`${num} ${title}`}>
      <div className="container">
        <div className="screen-head">
          <div className="left">
            <span className="screen-tag">
              <span className="step">{num}</span> {tag}
            </span>
            <h2 className="h2" style={{ color: cream ? 'var(--ink)' : 'var(--cream)' }}>
              {title}
            </h2>
          </div>
          <div className="right">
            <p className="body-l" style={{ color: cream ? 'rgba(15,14,18,0.7)' : 'rgba(245,242,234,0.78)' }}>
              {rationale}
            </p>
            {rationale2 && (
              <p className="body-l" style={{ color: cream ? 'rgba(15,14,18,0.55)' : 'rgba(245,242,234,0.55)', fontSize: 14 }}>
                {rationale2}
              </p>
            )}
            {toggleRight && (
              <div style={{ marginTop: 4 }}>{toggleRight}</div>
            )}
          </div>
        </div>

        <div className={`viewer ${cream ? 'cream' : ''}`}>
          <div className="v-meta">
            <span>iOS · 16:9 · 320 / 1280</span>
            <span>QUIZY · {tag}</span>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════ */
/* FOOTER                                                                */
/* ═══════════════════════════════════════════════════════════════════ */

function Footer() {
  return (
    <footer className="foot" data-screen-label="14 Foot">
      <div className="container">
        <span>QUIZY · DESIGN ANALYSIS v0.1</span>
        <span>NOV 2025 · BACHILLERATO ESPAÑA</span>
        <span>21 COMPETIDORES · 8 PANTALLAS</span>
      </div>
    </footer>
  );
}

/* ───────── Mount ───────── */

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
