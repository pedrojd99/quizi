// screens.jsx — All 8 Quizy screen mockups (mobile + web variants)
// Naming convention: <Screen>Mobile and <Screen>Web

const { Phone, Browser, Icon, Mascot } = window;

/* ───────── Shared bits ───────── */

const QPhoneNav = ({ active = 'home' }) => (
  <div style={{
    position: 'absolute', left: 0, right: 0, bottom: 0,
    background: 'rgba(255,255,255,0.85)',
    backdropFilter: 'blur(12px)',
    borderTop: '1px solid rgba(15,14,18,0.06)',
    padding: '10px 20px 22px',
    display: 'flex', justifyContent: 'space-between',
    fontFamily: 'var(--font-sans)',
  }}>
    {[
      { id: 'home', icon: 'home', label: 'Inicio' },
      { id: 'lib',  icon: 'library', label: 'Biblio' },
      { id: 'add',  icon: 'plus', label: 'Crear' },
      { id: 'liga', icon: 'trophy', label: 'Liga' },
      { id: 'me',   icon: 'users', label: 'Yo' },
    ].map(t => (
      <div key={t.id} style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
        color: active === t.id ? 'var(--q-primary)' : 'rgba(15,14,18,0.4)',
        fontSize: 9, fontWeight: 600,
      }}>
        {t.id === 'add' ? (
          <div style={{
            width: 36, height: 28, borderRadius: 10,
            background: 'var(--q-ink)', color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name="plus" size={16} color="white"/>
          </div>
        ) : (
          <Icon name={t.icon} size={20} color={active === t.id ? 'var(--q-primary)' : 'rgba(15,14,18,0.5)'} />
        )}
        <span>{t.label}</span>
      </div>
    ))}
  </div>
);

const QWebNav = ({ active = 'home', logoColor = 'var(--q-ink)' }) => (
  <div style={{
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '20px 36px', borderBottom: '1px solid rgba(15,14,18,0.06)',
    fontFamily: 'var(--font-sans)',
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
      <div style={{
        fontFamily: 'var(--font-display)', fontWeight: 700,
        fontSize: 22, letterSpacing: '-0.02em', color: logoColor,
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <span style={{ width: 14, height: 14, borderRadius: '50%', background: 'var(--q-lime)', boxShadow: 'inset 0 0 0 3px var(--q-primary)' }} />
        Quizy
      </div>
      <nav style={{ display: 'flex', gap: 22, fontSize: 13, fontWeight: 500 }}>
        {['Inicio','Biblioteca','Mi clase','Liga'].map((l,i) => (
          <span key={l} style={{
            color: i === ['home','lib','class','liga'].indexOf(active) ? 'var(--q-ink)' : 'rgba(15,14,18,0.5)',
            cursor: 'pointer',
            position: 'relative',
            paddingBottom: 4,
            borderBottom: i === ['home','lib','class','liga'].indexOf(active) ? '2px solid var(--q-primary)' : '2px solid transparent',
          }}>{l}</span>
        ))}
      </nav>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600 }}>
        <Icon name="flame" size={16} color="#FF4D8F"/>
        <span>17</span>
      </div>
      <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--q-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13 }}>L</div>
    </div>
  </div>
);

/* ═══════════════════════════════════════════════════════════════════ */
/* 1. ONBOARDING                                                         */
/* ═══════════════════════════════════════════════════════════════════ */

const OnboardingMobile = ({ withMascot = true }) => (
  <Phone screenBg="var(--q-cream)">
    <div style={{ padding: '24px 24px 0', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div style={{ display: 'flex', gap: 4 }}>
          {[0,1,2].map(i => (
            <div key={i} style={{ height: 4, width: 32, borderRadius: 4, background: i === 0 ? 'var(--q-ink)' : 'rgba(15,14,18,0.12)' }} />
          ))}
        </div>
        <span style={{ fontSize: 12, color: 'rgba(15,14,18,0.5)', fontFamily: 'var(--font-mono)' }}>SALTAR</span>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', gap: 28, paddingBottom: 60 }}>
        {withMascot && <Mascot size="xl" variant="primary"/>}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h1 style={{
            margin: 0,
            fontFamily: 'var(--font-display)', fontWeight: 700,
            fontSize: 36, lineHeight: 0.98, letterSpacing: '-0.03em',
            color: 'var(--q-ink)',
          }}>
            Tus apuntes.<br/>
            <span style={{ background: 'var(--q-lime)', padding: '0 6px', borderRadius: 6 }}>Tu test.</span><br/>
            Diez segundos.
          </h1>
          <p style={{ margin: 0, fontSize: 14, color: 'rgba(15,14,18,0.6)', maxWidth: 240, alignSelf: 'center', lineHeight: 1.5 }}>
            Sube un PDF, una foto, un audio.<br/>Te genera el test que te tomarían.
          </p>
        </div>
      </div>

      <div style={{ paddingBottom: 32, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button className="q-btn lg full" style={{ background: 'var(--q-ink)', color: 'var(--q-cream)' }}>
          Empezar →
        </button>
        <div style={{ textAlign: 'center', fontSize: 12, color: 'rgba(15,14,18,0.5)' }}>
          ¿Ya tienes cuenta? <b style={{ color: 'var(--q-ink)' }}>Inicia sesión</b>
        </div>
      </div>
    </div>
  </Phone>
);

const OnboardingMobile2 = () => (
  <Phone screenBg="var(--q-cream)">
    <div style={{ padding: '20px 24px 0', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Icon name="arrow-l" size={20} />
        <div style={{ display: 'flex', gap: 4 }}>
          {[0,1,2].map(i => (
            <div key={i} style={{ height: 4, width: 32, borderRadius: 4, background: i <= 2 ? 'var(--q-ink)' : 'rgba(15,14,18,0.12)' }} />
          ))}
        </div>
        <span style={{ width: 20 }} />
      </div>

      <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 26, lineHeight: 1.05, letterSpacing: '-0.025em', margin: '0 0 6px' }}>
        Sube tu primer<br/>apunte.
      </h2>
      <p style={{ fontSize: 13, color: 'rgba(15,14,18,0.55)', margin: '0 0 24px' }}>
        Elige cómo te llega el material a clase.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
        {[
          { icon: 'pdf', label: 'PDF o documento', sub: 'Sube apuntes del cole, libros', main: true },
          { icon: 'image', label: 'Foto de la pizarra', sub: 'Apunta lo que ve el profe' },
          { icon: 'mic', label: 'Audio de clase', sub: 'Graba 50 min, ya transcribo' },
          { icon: 'youtube', label: 'Vídeo de YouTube', sub: 'Pega URL y saco el test' },
        ].map(opt => (
          <div key={opt.label} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: 14, borderRadius: 14,
            background: opt.main ? 'var(--q-ink)' : 'white',
            color: opt.main ? 'var(--q-cream)' : 'var(--q-ink)',
            border: opt.main ? 'none' : '1px solid rgba(15,14,18,0.08)',
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: opt.main ? 'var(--q-lime)' : 'rgba(107,91,255,0.10)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: opt.main ? 'var(--q-ink)' : 'var(--q-primary)',
            }}>
              <Icon name={opt.icon} size={18} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{opt.label}</div>
              <div style={{ fontSize: 11.5, opacity: 0.6, marginTop: 1 }}>{opt.sub}</div>
            </div>
            <Icon name="arrow-r" size={16} color={opt.main ? 'var(--q-cream)' : 'rgba(15,14,18,0.4)'}/>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 'auto', paddingBottom: 32, fontSize: 11.5, textAlign: 'center', color: 'rgba(15,14,18,0.4)' }}>
        Plan gratis: 3 tests al día · sin tarjeta
      </div>
    </div>
  </Phone>
);

/* ═══════════════════════════════════════════════════════════════════ */
/* 2. HOME / DASHBOARD                                                   */
/* ═══════════════════════════════════════════════════════════════════ */

const HomeMobile = ({ withMascot = true, density = 'regular' }) => (
  <Phone screenBg="var(--q-cream)">
    <div style={{ padding: '8px 20px 0', display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Top: greeting + streak */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', paddingTop: 8, marginBottom: 18 }}>
        <div>
          <div style={{ fontSize: 12, color: 'rgba(15,14,18,0.5)' }}>Buenas, Lucía</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em' }}>Toca 4 tests hoy.</div>
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 4,
          padding: '6px 10px', borderRadius: 999,
          background: 'var(--q-ink)', color: 'var(--q-cream)',
          fontWeight: 700, fontSize: 13,
        }}>
          <Icon name="flame" size={14} color="var(--q-pop)"/>
          <span>17</span>
        </div>
      </div>

      {/* Hero: today's mission */}
      <div style={{
        background: 'var(--q-ink)', color: 'var(--q-cream)',
        borderRadius: 18, padding: 16, marginBottom: 14,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', right: -10, top: -10, opacity: 0.9 }}>
          {withMascot && <Mascot size="lg" variant="lime"/>}
        </div>
        <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', color: 'var(--q-lime)' }}>MISIÓN DE HOY</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em', marginTop: 6, lineHeight: 1.1, maxWidth: 180 }}>
          Acaba Romanticismo.
        </div>
        <div style={{ fontSize: 12, opacity: 0.65, marginTop: 4, marginBottom: 14 }}>12/20 preguntas · 4 min</div>
        <button className="q-btn lime" style={{ background: 'var(--q-lime)', color: 'var(--q-ink)', padding: '8px 14px', fontSize: 12, borderRadius: 10 }}>
          Continuar →
        </button>
      </div>

      {/* Section: para repasar */}
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em', color: 'rgba(15,14,18,0.5)', marginBottom: 8, marginTop: 4 }}>
        PARA REPASAR HOY
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[
          { name: 'La Regenta — capítulos 1-3', tag: 'Lengua', score: '5/10', pop: true },
          { name: 'Guerra Civil — bandos', tag: 'Historia', score: '8/10' },
          { name: 'Funciones cuadráticas', tag: 'Mates', score: '6/10' },
        ].map(q => (
          <div key={q.name} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            background: 'white', borderRadius: 12, padding: 10,
            border: '1px solid rgba(15,14,18,0.05)',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 9,
              background: q.pop ? 'var(--q-pop)' : 'var(--q-lime)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14,
              color: q.pop ? 'white' : 'var(--q-ink)',
            }}>
              {q.score.split('/')[0]}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{q.name}</div>
              <div style={{ fontSize: 11, color: 'rgba(15,14,18,0.5)', marginTop: 2 }}>{q.tag} · última: {q.score}</div>
            </div>
            <Icon name="arrow-r" size={14} color="rgba(15,14,18,0.3)"/>
          </div>
        ))}
      </div>

      <div style={{ height: 80 }}/>
    </div>
    <QPhoneNav active="home"/>
  </Phone>
);

const HomeWeb = () => (
  <Browser url="quizy.app">
    <QWebNav active="home"/>
    <div style={{ padding: '36px 40px', display: 'grid', gridTemplateColumns: '1fr 280px', gap: 32, fontFamily: 'var(--font-sans)' }}>
      <div>
        <div style={{ fontSize: 13, color: 'rgba(15,14,18,0.5)' }}>Buenas, Lucía</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 42, lineHeight: 1, letterSpacing: '-0.025em', margin: '4px 0 24px' }}>
          Toca 4 tests hoy.<br/>
          <span style={{ color: 'rgba(15,14,18,0.35)' }}>Vas 1 de 4.</span>
        </h1>

        {/* Today hero card */}
        <div style={{
          background: 'var(--q-ink)', color: 'var(--q-cream)',
          borderRadius: 22, padding: 30, marginBottom: 24,
          display: 'grid', gridTemplateColumns: '1fr auto', gap: 20, alignItems: 'center',
          position: 'relative', overflow: 'hidden',
        }}>
          <div>
            <div style={{ fontSize: 11, fontFamily: 'var(--font-mono)', letterSpacing: '0.12em', color: 'var(--q-lime)' }}>MISIÓN DE HOY</div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 32, letterSpacing: '-0.025em', marginTop: 6, lineHeight: 1.05 }}>
              Acaba Romanticismo.
            </div>
            <div style={{ fontSize: 13, opacity: 0.65, marginTop: 6 }}>12/20 preguntas · 4 min · Lengua y Literatura</div>
            <button className="q-btn lime" style={{ marginTop: 18, background: 'var(--q-lime)', color: 'var(--q-ink)' }}>
              Continuar →
            </button>
          </div>
          <Mascot size="xl" variant="lime"/>
        </div>

        {/* Section: para repasar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 20, letterSpacing: '-0.015em' }}>Para repasar hoy</div>
          <a style={{ fontSize: 12, color: 'var(--q-primary)', fontWeight: 600 }}>Ver todo →</a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
          {[
            { name: 'La Regenta — caps. 1-3', tag: 'Lengua', score: 5, pop: true },
            { name: 'Guerra Civil — bandos', tag: 'Historia', score: 8 },
            { name: 'Funciones cuadráticas', tag: 'Mates', score: 6 },
            { name: 'Kant — imperativo cat.', tag: 'Filosofía', score: 7 },
          ].map(q => (
            <div key={q.name} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              background: 'white', borderRadius: 14, padding: 14,
              border: '1px solid rgba(15,14,18,0.06)',
            }}>
              <div style={{
                width: 42, height: 42, borderRadius: 10,
                background: q.pop ? 'var(--q-pop)' : 'var(--q-lime)',
                color: q.pop ? 'white' : 'var(--q-ink)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16,
              }}>{q.score}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{q.name}</div>
                <div style={{ fontSize: 11.5, color: 'rgba(15,14,18,0.5)', marginTop: 2 }}>{q.tag} · última nota: {q.score}/10</div>
              </div>
              <Icon name="arrow-r" size={16} color="rgba(15,14,18,0.3)"/>
            </div>
          ))}
        </div>
      </div>

      {/* Right rail: streak + class */}
      <aside style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ background: 'var(--q-lime)', borderRadius: 18, padding: 18 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em' }}>RACHA</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 6 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 44, letterSpacing: '-0.03em' }}>17</span>
            <span style={{ fontSize: 13, color: 'rgba(15,14,18,0.5)' }}>días</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 3, marginTop: 10 }}>
            {['L','M','X','J','V','S','D'].map((d,i) => (
              <div key={d} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 18, height: 18, borderRadius: 6, background: i <= 4 ? 'var(--q-ink)' : 'rgba(15,14,18,0.12)' }} />
                <span style={{ fontSize: 9, color: 'rgba(15,14,18,0.5)' }}>{d}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: 'white', borderRadius: 18, padding: 18, border: '1px solid rgba(15,14,18,0.06)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em', color: 'rgba(15,14,18,0.5)' }}>LIGA — 2º BACH-C</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em', marginTop: 2 }}>3ª posición</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
            {[
              { p: 1, name: 'Carlos M.', pts: '2.4k', me: false },
              { p: 2, name: 'Marina G.', pts: '2.1k', me: false },
              { p: 3, name: 'Tú',         pts: '1.9k', me: true },
              { p: 4, name: 'Diego R.',   pts: '1.7k', me: false },
            ].map(f => (
              <div key={f.p} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: f.me ? '6px 8px' : '6px 0', borderRadius: 8, background: f.me ? 'rgba(107,91,255,0.08)' : 'transparent' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, width: 12, color: 'rgba(15,14,18,0.5)' }}>{f.p}</span>
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: f.me ? 'var(--q-primary)' : '#ccc' }}/>
                <span style={{ fontSize: 12.5, fontWeight: f.me ? 700 : 500, flex: 1 }}>{f.name}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(15,14,18,0.6)' }}>{f.pts}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  </Browser>
);

/* ═══════════════════════════════════════════════════════════════════ */
/* 3. UPLOAD PDF → AI                                                    */
/* ═══════════════════════════════════════════════════════════════════ */

const UploadMobile = () => (
  <Phone screenBg="var(--q-cream)">
    <div style={{ padding: '8px 20px 0', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8, marginBottom: 16 }}>
        <Icon name="arrow-l" size={20}/>
        <span style={{ fontSize: 12, fontWeight: 600 }}>Nuevo test</span>
        <span style={{ width: 20 }}/>
      </div>

      {/* AI processing card */}
      <div style={{
        background: 'var(--q-ink)', color: 'var(--q-cream)',
        borderRadius: 18, padding: 18, marginBottom: 14,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--q-lime)' }}/>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em' }}>ANALIZANDO</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <Icon name="pdf" size={28} color="var(--q-lime)"/>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700 }}>Tema 7 — Romanticismo.pdf</div>
            <div style={{ fontSize: 11, opacity: 0.6 }}>23 páginas · 8.2 MB</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 2 }}>
          {[
            { l: 'Leyendo páginas', done: true, val: '23/23' },
            { l: 'Detectando temas', done: true, val: '4 temas' },
            { l: 'Generando preguntas', done: false, val: '12/20' },
          ].map(s => (
            <div key={s.l} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
              {s.done ? (
                <div style={{ width: 14, height: 14, borderRadius: '50%', background: 'var(--q-lime)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="check" size={10} color="var(--q-ink)"/>
                </div>
              ) : (
                <div style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid var(--q-lime)', borderRightColor: 'transparent', animation: 'spin 1s linear infinite' }}/>
              )}
              <span style={{ flex: 1, opacity: s.done ? 0.6 : 1 }}>{s.l}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, opacity: 0.55 }}>{s.val}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Detected topics */}
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em', color: 'rgba(15,14,18,0.5)', marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
        <span>HEMOS DETECTADO</span><span>SELECCIONA TEMAS</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[
          { t: 'Contexto histórico', n: 6, on: true },
          { t: 'Características del movimiento', n: 8, on: true },
          { t: 'Autores principales', n: 4, on: true },
          { t: 'Obras representativas', n: 7, on: false },
        ].map(t => (
          <div key={t.t} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: 12, borderRadius: 12,
            background: t.on ? 'white' : 'transparent',
            border: `1px solid ${t.on ? 'rgba(15,14,18,0.06)' : 'rgba(15,14,18,0.10)'}`,
          }}>
            <div style={{
              width: 18, height: 18, borderRadius: 6,
              background: t.on ? 'var(--q-ink)' : 'transparent',
              border: t.on ? 'none' : '1.5px solid rgba(15,14,18,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {t.on && <Icon name="check" size={11} color="var(--q-lime)"/>}
            </div>
            <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{t.t}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(15,14,18,0.5)' }}>{t.n} pregs.</span>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 'auto', paddingBottom: 32, paddingTop: 20 }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '14px 16px', borderRadius: 14, background: 'var(--q-ink)', color: 'var(--q-cream)',
        }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>Empezar el test (18 preguntas)</span>
          <Icon name="arrow-r" size={18} color="var(--q-lime)"/>
        </div>
      </div>
    </div>
  </Phone>
);

const UploadWeb = () => (
  <Browser url="quizy.app/nuevo">
    <QWebNav active="home"/>
    <div style={{ padding: '36px 40px', fontFamily: 'var(--font-sans)' }}>
      <div style={{ fontSize: 12, color: 'rgba(15,14,18,0.5)', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em' }}>NUEVO TEST · PASO 2 DE 3</div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 36, lineHeight: 1.05, letterSpacing: '-0.025em', margin: '6px 0 28px' }}>
        Hemos leído tu PDF.<br/>
        <span style={{ color: 'rgba(15,14,18,0.45)' }}>¿Qué quieres que te pregunte?</span>
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 28 }}>
        {/* Left: detected topics & doc preview */}
        <div>
          <div style={{ background: 'var(--q-ink)', color: 'var(--q-cream)', borderRadius: 18, padding: 20, marginBottom: 18, display: 'flex', alignItems: 'center', gap: 14 }}>
            <Icon name="pdf" size={28} color="var(--q-lime)"/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>Tema 7 — Romanticismo.pdf</div>
              <div style={{ fontSize: 11.5, opacity: 0.6 }}>23 páginas · 4 temas detectados · 8.2 MB</div>
            </div>
            <div style={{ background: 'var(--q-lime)', color: 'var(--q-ink)', padding: '4px 10px', borderRadius: 999, fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.08em', fontWeight: 600 }}>LISTO</div>
          </div>

          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em', color: 'rgba(15,14,18,0.5)', marginBottom: 10 }}>TEMAS DETECTADOS</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {[
              { t: 'Contexto histórico', sub: 'págs. 1-5', n: 6, on: true },
              { t: 'Características del movimiento', sub: 'págs. 6-11', n: 8, on: true },
              { t: 'Autores principales', sub: 'págs. 12-17', n: 4, on: true },
              { t: 'Obras representativas', sub: 'págs. 18-23', n: 7, on: false },
            ].map(t => (
              <div key={t.t} style={{
                display: 'flex', alignItems: 'flex-start', gap: 12,
                padding: 14, borderRadius: 14,
                background: t.on ? 'white' : 'transparent',
                border: `1px solid ${t.on ? 'rgba(15,14,18,0.08)' : 'rgba(15,14,18,0.12)'}`,
              }}>
                <div style={{
                  width: 18, height: 18, borderRadius: 6, marginTop: 2,
                  background: t.on ? 'var(--q-ink)' : 'transparent',
                  border: t.on ? 'none' : '1.5px solid rgba(15,14,18,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>{t.on && <Icon name="check" size={11} color="var(--q-lime)"/>}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{t.t}</div>
                  <div style={{ fontSize: 11.5, color: 'rgba(15,14,18,0.5)', marginTop: 2 }}>{t.sub} · {t.n} preguntas</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: config */}
        <aside style={{ background: 'var(--q-cream-2)', borderRadius: 18, padding: 22, height: 'fit-content' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em', marginBottom: 14 }}>CONFIGURACIÓN</div>

          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Nº de preguntas</div>
            <div style={{ display: 'flex', gap: 4 }}>
              {['10','18','25','40'].map((n,i) => (
                <div key={n} style={{
                  flex: 1, padding: '8px 0', textAlign: 'center',
                  borderRadius: 8, fontSize: 13, fontWeight: 700,
                  background: i === 1 ? 'var(--q-ink)' : 'white',
                  color: i === 1 ? 'var(--q-cream)' : 'var(--q-ink)',
                  border: '1px solid rgba(15,14,18,0.06)',
                }}>{n}</div>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Dificultad</div>
            <div style={{ display: 'flex', gap: 4 }}>
              {['Fácil','Media','Selectividad'].map((n,i) => (
                <div key={n} style={{
                  flex: 1, padding: '8px 0', textAlign: 'center',
                  borderRadius: 8, fontSize: 11.5, fontWeight: 600,
                  background: i === 2 ? 'var(--q-pop)' : 'white',
                  color: i === 2 ? 'white' : 'var(--q-ink)',
                  border: '1px solid rgba(15,14,18,0.06)',
                }}>{n}</div>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Tipo</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {[
                { l: 'Opción múltiple', on: true },
                { l: 'V/F', on: true },
                { l: 'Rellenar', on: false },
                { l: 'Pregunta abierta', on: false },
              ].map(t => (
                <div key={t.l} style={{
                  padding: '6px 10px', borderRadius: 999,
                  fontSize: 11.5, fontWeight: 600,
                  background: t.on ? 'var(--q-primary)' : 'white',
                  color: t.on ? 'white' : 'rgba(15,14,18,0.6)',
                  border: '1px solid rgba(15,14,18,0.06)',
                }}>{t.l}</div>
              ))}
            </div>
          </div>

          <button className="q-btn lg full">
            Generar test →
          </button>
          <div style={{ textAlign: 'center', fontSize: 11, color: 'rgba(15,14,18,0.5)', marginTop: 10 }}>Tardará unos 8 segundos</div>
        </aside>
      </div>
    </div>
  </Browser>
);

Object.assign(window, {
  OnboardingMobile, OnboardingMobile2,
  HomeMobile, HomeWeb,
  UploadMobile, UploadWeb,
});
