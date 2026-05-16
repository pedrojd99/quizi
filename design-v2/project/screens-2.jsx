// screens-2.jsx — Quiz play, Results (2 styles), Streak, Library, Social

const { Phone: Phone2, Browser: Browser2, Icon: Icon2, Mascot: Mascot2 } = window;

/* ═══════════════════════════════════════════════════════════════════ */
/* 4. QUIZ PLAY                                                          */
/* ═══════════════════════════════════════════════════════════════════ */

const QuizMobile = () => (
  <Phone2 screenBg="var(--q-cream)">
    <div style={{ padding: '8px 20px 0', display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Top: progress + timer */}
      <div style={{ paddingTop: 6, marginBottom: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <Icon2 name="x" size={20} color="rgba(15,14,18,0.5)"/>
          <div style={{ flex: 1, height: 8, background: 'rgba(15,14,18,0.08)', borderRadius: 8, margin: '0 14px', overflow: 'hidden' }}>
            <div style={{ width: '35%', height: '100%', background: 'var(--q-lime)', borderRadius: 8 }}/>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700 }}>
            <Icon2 name="clock" size={13}/>0:34
          </div>
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(15,14,18,0.5)', textAlign: 'center' }}>
          7 / 20 · Romanticismo
        </div>
      </div>

      <div style={{ marginBottom: 16 }}>
        <span className="q-chip" style={{ background: 'rgba(107,91,255,0.10)', color: 'var(--q-primary)' }}>
          OPCIÓN MÚLTIPLE
        </span>
      </div>

      <h2 style={{
        fontFamily: 'var(--font-display)', fontWeight: 700,
        fontSize: 24, lineHeight: 1.15, letterSpacing: '-0.02em',
        margin: '0 0 24px', textWrap: 'balance',
      }}>
        ¿Quién escribió <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400 }}>"Don Juan Tenorio"</em>?
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[
          { l: 'A', t: 'Gustavo Adolfo Bécquer', state: 'idle' },
          { l: 'B', t: 'José Zorrilla',          state: 'selected' },
          { l: 'C', t: 'Mariano José de Larra',  state: 'idle' },
          { l: 'D', t: 'José de Espronceda',     state: 'idle' },
        ].map(opt => (
          <div key={opt.l} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '14px 14px', borderRadius: 14,
            background: opt.state === 'selected' ? 'var(--q-ink)' : 'white',
            color: opt.state === 'selected' ? 'var(--q-cream)' : 'var(--q-ink)',
            border: opt.state === 'selected' ? '2px solid var(--q-ink)' : '2px solid transparent',
            boxShadow: opt.state === 'selected' ? 'none' : '0 0 0 1px rgba(15,14,18,0.05)',
          }}>
            <div style={{
              width: 28, height: 28, borderRadius: 8,
              background: opt.state === 'selected' ? 'var(--q-lime)' : 'rgba(15,14,18,0.05)',
              color: opt.state === 'selected' ? 'var(--q-ink)' : 'var(--q-ink)',
              fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 13,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>{opt.l}</div>
            <span style={{ flex: 1, fontSize: 14, fontWeight: 600, lineHeight: 1.3 }}>{opt.t}</span>
            {opt.state === 'selected' && <div style={{ width: 18, height: 18, borderRadius: '50%', border: '2px solid var(--q-lime)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--q-lime)' }}/></div>}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 'auto', paddingBottom: 28, paddingTop: 20 }}>
        <button className="q-btn lg full" style={{ background: 'var(--q-ink)' }}>
          Comprobar
        </button>
      </div>
    </div>
  </Phone2>
);

const QuizWeb = () => (
  <Browser2 url="quizy.app/jugar/romanticismo">
    <div style={{
      padding: '0', minHeight: 540,
      display: 'flex', flexDirection: 'column',
      background: 'var(--q-cream)',
    }}>
      {/* Slim top bar */}
      <div style={{ padding: '16px 36px', display: 'flex', alignItems: 'center', gap: 16, borderBottom: '1px solid rgba(15,14,18,0.06)' }}>
        <Icon2 name="x" size={18} color="rgba(15,14,18,0.5)"/>
        <div style={{ flex: 1, height: 6, background: 'rgba(15,14,18,0.08)', borderRadius: 8, overflow: 'hidden' }}>
          <div style={{ width: '35%', height: '100%', background: 'var(--q-lime)' }}/>
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(15,14,18,0.55)' }}>7/20</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700 }}>
          <Icon2 name="clock" size={14}/>0:34
        </div>
      </div>

      <div style={{ flex: 1, padding: '60px 80px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
        {/* Q */}
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(15,14,18,0.5)', letterSpacing: '0.1em' }}>
            PREGUNTA 7 / 20 · ROMANTICISMO
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 700,
            fontSize: 44, lineHeight: 1.05, letterSpacing: '-0.025em',
            margin: '14px 0 0', maxWidth: '14ch',
          }}>
            ¿Quién escribió <em style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400 }}>"Don Juan Tenorio"</em>?
          </h2>
          <div style={{ marginTop: 22, display: 'flex', gap: 8 }}>
            <span className="q-chip">OPCIÓN MÚLTIPLE</span>
            <span className="q-chip ink">+50 PTS</span>
          </div>
        </div>

        {/* A */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { l: 'A', t: 'Gustavo Adolfo Bécquer', state: 'idle' },
            { l: 'B', t: 'José Zorrilla',          state: 'selected' },
            { l: 'C', t: 'Mariano José de Larra',  state: 'idle' },
            { l: 'D', t: 'José de Espronceda',     state: 'idle' },
          ].map(opt => (
            <div key={opt.l} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '16px 18px', borderRadius: 14,
              background: opt.state === 'selected' ? 'var(--q-ink)' : 'white',
              color: opt.state === 'selected' ? 'var(--q-cream)' : 'var(--q-ink)',
              border: '1px solid rgba(15,14,18,0.06)',
            }}>
              <div style={{
                width: 30, height: 30, borderRadius: 8,
                background: opt.state === 'selected' ? 'var(--q-lime)' : 'rgba(15,14,18,0.05)',
                color: 'var(--q-ink)',
                fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 14,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{opt.l}</div>
              <span style={{ flex: 1, fontSize: 16, fontWeight: 600 }}>{opt.t}</span>
            </div>
          ))}
          <button className="q-btn lg full" style={{ background: 'var(--q-ink)', marginTop: 6 }}>
            Comprobar →
          </button>
        </div>
      </div>
    </div>
  </Browser2>
);

/* ═══════════════════════════════════════════════════════════════════ */
/* 5a. RESULTS — WRAPPED STYLE                                           */
/* ═══════════════════════════════════════════════════════════════════ */

const ResultsWrappedMobile = () => (
  <Phone2 screenBg="var(--q-ink)" dark>
    <div style={{
      height: '100%',
      background: 'linear-gradient(160deg, #6B5BFF 0%, #4B3DDB 60%, #FF4D8F 130%)',
      padding: '12px 20px 0',
      display: 'flex', flexDirection: 'column',
      color: 'white', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', right: -30, top: 80, width: 220, height: 220, borderRadius: '50%', background: 'rgba(214,255,62,0.18)', filter: 'blur(20px)' }}/>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8, marginBottom: 30, position: 'relative' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', opacity: 0.8 }}>QUIZY · WRAPPED</span>
        <Icon2 name="x" size={20} color="white"/>
      </div>

      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, opacity: 0.7, letterSpacing: '0.08em' }}>ROMANTICISMO · 20 PREGUNTAS</div>
        <div style={{
          fontFamily: 'var(--font-display)', fontWeight: 700,
          fontSize: 140, lineHeight: 0.85, letterSpacing: '-0.05em',
        }}>
          17<span style={{ fontSize: 60, opacity: 0.5 }}>/20</span>
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 28, letterSpacing: '-0.02em', lineHeight: 1.1, maxWidth: 240 }}>
          Te has comido el Romanticismo.
        </div>

        {/* Mini stats grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 16 }}>
          {[
            { k: 'TIEMPO', v: '4:12', sub: 'top 12%' },
            { k: 'RACHA', v: '+1 día', sub: '18 días' },
            { k: 'MEJOR EN', v: 'Bécquer', sub: '5/5' },
            { k: 'POS. CLASE', v: '#2', sub: 'sube 1' },
          ].map(s => (
            <div key={s.k} style={{
              background: 'rgba(255,255,255,0.10)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: 14, padding: 12,
              backdropFilter: 'blur(10px)',
            }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.1em', opacity: 0.6 }}>{s.k}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em', marginTop: 2 }}>{s.v}</div>
              <div style={{ fontSize: 11, opacity: 0.65 }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ paddingBottom: 28, paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 8, position: 'relative' }}>
        <button style={{
          background: 'var(--q-lime)', color: 'var(--q-ink)',
          border: 0, padding: '14px', borderRadius: 14,
          fontSize: 14, fontWeight: 700,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          <Icon2 name="share" size={16} color="var(--q-ink)"/> Compartir mi resultado
        </button>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ flex: 1, background: 'rgba(255,255,255,0.12)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', padding: '12px', borderRadius: 12, fontSize: 12, fontWeight: 600 }}>Repasar fallos</button>
          <button style={{ flex: 1, background: 'rgba(255,255,255,0.12)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', padding: '12px', borderRadius: 12, fontSize: 12, fontWeight: 600 }}>Hacer otra vez</button>
        </div>
      </div>
    </div>
  </Phone2>
);

/* 5b. RESULTS — EDITORIAL STYLE */

const ResultsEditorialMobile = () => (
  <Phone2 screenBg="var(--q-cream)">
    <div style={{ padding: '8px 20px 0', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 6, marginBottom: 18 }}>
        <Icon2 name="arrow-l" size={20}/>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em', color: 'rgba(15,14,18,0.5)' }}>BOLETÍN N.º 0042</span>
        <Icon2 name="share" size={18}/>
      </div>

      {/* Editorial header */}
      <div style={{ borderBottom: '1px solid var(--q-ink)', paddingBottom: 16, marginBottom: 16 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.12em', marginBottom: 8 }}>EXAMEN — ROMANTICISMO</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 88, lineHeight: 0.85, letterSpacing: '-0.04em' }}>8</span>
            <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 44 }}>,5</span>
            <span style={{ fontSize: 16, color: 'rgba(15,14,18,0.5)', marginLeft: 4 }}>/10</span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 11, color: 'rgba(15,14,18,0.5)' }}>17 ACIERTOS</div>
            <div style={{ fontSize: 11, color: 'rgba(15,14,18,0.5)' }}>3 FALLOS</div>
            <div style={{ fontSize: 11, color: 'rgba(15,14,18,0.5)' }}>4:12 MIN</div>
          </div>
        </div>
      </div>

      {/* Topic breakdown */}
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em', color: 'rgba(15,14,18,0.5)', marginBottom: 10 }}>POR TEMA</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
        {[
          { t: 'Contexto histórico', s: 6, m: 6 },
          { t: 'Características',    s: 7, m: 8 },
          { t: 'Autores principales',s: 4, m: 4 },
          { t: 'Obras representativas', s: 0, m: 2, weak: true },
        ].map(r => (
          <div key={r.t}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 4 }}>
              <span style={{ fontWeight: 600 }}>{r.t}</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: r.weak ? 'var(--q-pop)' : 'rgba(15,14,18,0.6)', fontWeight: 700 }}>{r.s}/{r.m}</span>
            </div>
            <div style={{ height: 6, background: 'rgba(15,14,18,0.08)', borderRadius: 6, overflow: 'hidden' }}>
              <div style={{ width: `${(r.s/r.m)*100}%`, height: '100%', background: r.weak ? 'var(--q-pop)' : 'var(--q-ink)' }}/>
            </div>
          </div>
        ))}
      </div>

      {/* Verdict */}
      <div style={{
        background: 'white', borderRadius: 14, padding: 14,
        border: '1px solid rgba(15,14,18,0.08)', marginBottom: 12,
      }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em', color: 'var(--q-pop)', marginBottom: 4 }}>FOCO PARA MAÑANA</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 17, letterSpacing: '-0.01em', lineHeight: 1.2 }}>
          Obras representativas — repasar 2 falladas.
        </div>
      </div>

      <div style={{ marginTop: 'auto', paddingBottom: 28, display: 'flex', gap: 8 }}>
        <button className="q-btn lg" style={{ flex: 1, background: 'var(--q-ink)' }}>Repasar fallos</button>
        <button className="q-btn lg ghost" style={{ flex: 1 }}>Otra vez</button>
      </div>
    </div>
  </Phone2>
);

/* Web result: split-screen (Wrapped left, editorial right) */
const ResultsWeb = () => (
  <Browser2 url="quizy.app/resultado/r-0042">
    <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', minHeight: 540 }}>
      {/* Left: shareable canvas */}
      <div style={{
        background: 'linear-gradient(150deg, #6B5BFF 0%, #4B3DDB 60%, #FF4D8F 130%)',
        color: 'white', padding: '40px 44px', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', right: -60, top: 100, width: 280, height: 280, borderRadius: '50%', background: 'rgba(214,255,62,0.18)', filter: 'blur(30px)' }}/>
        <div style={{ position: 'relative' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.14em' }}>QUIZY · WRAPPED</div>
          <div style={{ marginTop: 24, fontFamily: 'var(--font-mono)', fontSize: 12, opacity: 0.7, letterSpacing: '0.1em' }}>ROMANTICISMO</div>
          <div style={{
            fontFamily: 'var(--font-display)', fontWeight: 700,
            fontSize: 200, lineHeight: 0.82, letterSpacing: '-0.05em',
            marginTop: 6,
          }}>
            17<span style={{ fontSize: 80, opacity: 0.5 }}>/20</span>
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 36, letterSpacing: '-0.025em', lineHeight: 1.05, maxWidth: 360, marginTop: 8 }}>
            Te has comido el Romanticismo.
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, marginTop: 28 }}>
            {[
              { k: 'TIEMPO', v: '4:12' },
              { k: 'RACHA', v: '18 días' },
              { k: 'POS. CLASE', v: '#2' },
              { k: 'XP', v: '+520' },
            ].map(s => (
              <div key={s.k} style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.18)', borderRadius: 12, padding: 12 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.1em', opacity: 0.65 }}>{s.k}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em', marginTop: 2 }}>{s.v}</div>
              </div>
            ))}
          </div>

          <button style={{ marginTop: 32, background: 'var(--q-lime)', color: 'var(--q-ink)', border: 0, padding: '14px 22px', borderRadius: 14, fontWeight: 700, fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Icon2 name="share" size={16} color="var(--q-ink)"/> Compartir en historia
          </button>
        </div>
      </div>

      {/* Right: editorial detail */}
      <div style={{ background: 'var(--q-cream)', padding: '40px 44px', fontFamily: 'var(--font-sans)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em', color: 'rgba(15,14,18,0.5)' }}>BOLETÍN N.º 0042 · 17 NOV 2025</span>
          <Icon2 name="dots" size={18}/>
        </div>

        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.1em', marginBottom: 6 }}>NOTA EQUIVALENTE</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, borderBottom: '1px solid var(--q-ink)', paddingBottom: 14 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 86, lineHeight: 0.85, letterSpacing: '-0.04em' }}>8</span>
          <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 44 }}>,5</span>
          <span style={{ fontSize: 14, color: 'rgba(15,14,18,0.5)', marginLeft: 6 }}>/10 · NOTABLE</span>
        </div>

        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em', color: 'rgba(15,14,18,0.5)', margin: '20px 0 10px' }}>POR TEMA</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
          {[
            { t: 'Contexto histórico', s: 6, m: 6 },
            { t: 'Características del movimiento', s: 7, m: 8 },
            { t: 'Autores principales', s: 4, m: 4 },
            { t: 'Obras representativas', s: 0, m: 2, weak: true },
          ].map(r => (
            <div key={r.t}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                <span style={{ fontWeight: 600 }}>{r.t}</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: r.weak ? 'var(--q-pop)' : 'rgba(15,14,18,0.6)', fontWeight: 700 }}>{r.s}/{r.m}</span>
              </div>
              <div style={{ height: 6, background: 'rgba(15,14,18,0.08)', borderRadius: 6 }}>
                <div style={{ width: `${(r.s/r.m)*100}%`, height: '100%', background: r.weak ? 'var(--q-pop)' : 'var(--q-ink)', borderRadius: 6 }}/>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: 'white', border: '1px solid rgba(15,14,18,0.08)', borderRadius: 14, padding: 16, marginBottom: 14 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em', color: 'var(--q-pop)', marginBottom: 4 }}>FOCO PARA MAÑANA</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18, letterSpacing: '-0.01em', lineHeight: 1.2 }}>
            Obras representativas — 2 fallos en las preguntas 14 y 19.
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="q-btn lg" style={{ flex: 1, background: 'var(--q-ink)' }}>Repasar fallos</button>
          <button className="q-btn lg ghost" style={{ flex: 1 }}>Hacer otra vez</button>
        </div>
      </div>
    </div>
  </Browser2>
);

/* ═══════════════════════════════════════════════════════════════════ */
/* 6. STREAK                                                             */
/* ═══════════════════════════════════════════════════════════════════ */

const StreakMobile = ({ withMascot = true }) => (
  <Phone2 screenBg="var(--q-cream)">
    <div style={{ padding: '8px 20px 0', display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 6, marginBottom: 14 }}>
        <Icon2 name="arrow-l" size={20}/>
        <span style={{ fontSize: 13, fontWeight: 600 }}>Mi racha</span>
        <Icon2 name="share" size={18}/>
      </div>

      <div style={{
        background: 'var(--q-pop)', borderRadius: 22, padding: 20,
        color: 'white', textAlign: 'center', marginBottom: 16,
        position: 'relative', overflow: 'hidden',
      }}>
        {withMascot && (
          <div style={{ position: 'absolute', right: -10, top: -10, opacity: 0.4 }}>
            <Mascot2 size="xl" variant="lime"/>
          </div>
        )}
        <div style={{ position: 'relative' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.14em', opacity: 0.85 }}>DÍA</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 110, lineHeight: 0.85, letterSpacing: '-0.04em' }}>17</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 18, letterSpacing: '-0.015em', marginTop: 6 }}>
            En racha. <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400 }}>No la pierdas.</span>
          </div>
        </div>
      </div>

      {/* Calendar grid */}
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em', color: 'rgba(15,14,18,0.5)', marginBottom: 8 }}>NOVIEMBRE</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
        {Array.from({ length: 30 }).map((_, i) => {
          const day = i + 1;
          const isOn = day >= 1 && day <= 17 && ![5, 9].includes(day);
          const isToday = day === 17;
          return (
            <div key={i} style={{
              aspectRatio: '1',
              borderRadius: 8,
              background: isOn ? 'var(--q-ink)' : 'rgba(15,14,18,0.06)',
              color: isOn ? 'var(--q-lime)' : 'rgba(15,14,18,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 10, fontWeight: 700, fontFamily: 'var(--font-mono)',
              border: isToday ? '2px solid var(--q-pop)' : 'none',
              position: 'relative',
            }}>
              {day}
            </div>
          );
        })}
      </div>

      {/* Weekly goal */}
      <div style={{ marginTop: 18, background: 'white', borderRadius: 14, padding: 14, border: '1px solid rgba(15,14,18,0.05)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 600 }}>Meta semanal</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(15,14,18,0.6)' }}>5 / 7 días</span>
        </div>
        <div style={{ height: 8, background: 'rgba(15,14,18,0.08)', borderRadius: 8, overflow: 'hidden' }}>
          <div style={{ width: '71%', height: '100%', background: 'var(--q-lime)' }}/>
        </div>
      </div>

      <div style={{ marginTop: 'auto', paddingBottom: 32, paddingTop: 16, textAlign: 'center', fontSize: 11.5, color: 'rgba(15,14,18,0.5)' }}>
        Si rompes la racha, te devolvemos 1 día gratis. <b style={{ color: 'var(--q-ink)' }}>Tu congelado: 1</b>
      </div>
    </div>
  </Phone2>
);

Object.assign(window, {
  QuizMobile, QuizWeb,
  ResultsWrappedMobile, ResultsEditorialMobile, ResultsWeb,
  StreakMobile,
});
