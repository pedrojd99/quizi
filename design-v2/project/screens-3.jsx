// screens-3.jsx — Library public + Social class/liga

const { Phone: Phone3, Browser: Browser3, Icon: Icon3, Mascot: Mascot3 } = window;

/* ═══════════════════════════════════════════════════════════════════ */
/* 7. PUBLIC LIBRARY                                                     */
/* ═══════════════════════════════════════════════════════════════════ */

const LibraryMobile = () => (
  <Phone3 screenBg="var(--q-cream)">
    <div style={{ padding: '8px 20px 0', display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <div style={{ paddingTop: 8, marginBottom: 12 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 28, letterSpacing: '-0.025em' }}>
          Biblioteca.
        </div>
        <div style={{ fontSize: 12, color: 'rgba(15,14,18,0.55)', marginTop: 2 }}>
          Tests subidos por estudiantes de España.
        </div>
      </div>

      {/* Search */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: 'white', borderRadius: 12, padding: '10px 12px',
        border: '1px solid rgba(15,14,18,0.06)', marginBottom: 14,
      }}>
        <Icon3 name="search" size={16} color="rgba(15,14,18,0.4)"/>
        <span style={{ flex: 1, fontSize: 13, color: 'rgba(15,14,18,0.4)' }}>"selectividad lengua 2024"</span>
        <Icon3 name="mic" size={15} color="rgba(15,14,18,0.4)"/>
      </div>

      {/* Categories */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 14, overflowX: 'auto' }}>
        {[
          { l: 'Todo', on: true },
          { l: 'Lengua', on: false },
          { l: 'Historia', on: false },
          { l: 'Mates', on: false },
          { l: 'Filosofía', on: false },
        ].map(c => (
          <div key={c.l} style={{
            padding: '6px 12px', borderRadius: 999, fontSize: 12, fontWeight: 600,
            background: c.on ? 'var(--q-ink)' : 'white',
            color: c.on ? 'var(--q-cream)' : 'var(--q-ink)',
            border: '1px solid rgba(15,14,18,0.08)',
            whiteSpace: 'nowrap', flexShrink: 0,
          }}>{c.l}</div>
        ))}
      </div>

      {/* Hero featured */}
      <div style={{
        background: 'var(--q-lime)', borderRadius: 16, padding: 16,
        marginBottom: 12, position: 'relative', overflow: 'hidden',
      }}>
        <span className="q-chip" style={{ background: 'rgba(15,14,18,0.10)', color: 'var(--q-ink)' }}>
          ⚡ TRENDING HOY
        </span>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em', lineHeight: 1.05, marginTop: 8, maxWidth: 220 }}>
          Selectividad Lengua — modelo 2024
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, fontSize: 11.5, color: 'rgba(15,14,18,0.6)' }}>
          <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'var(--q-primary)' }}/>
          <span>@martagm · 12.4k jugando</span>
        </div>
      </div>

      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em', color: 'rgba(15,14,18,0.5)', marginBottom: 8 }}>MÁS POPULARES</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[
          { t: 'Tabla periódica al 100%', a: '@quimica_es', plays: '8.2k', tag: 'Quím.', col: 'var(--q-primary)' },
          { t: 'Verbos irregulares — francés', a: '@profe_marc', plays: '5.1k', tag: 'Fran.', col: 'var(--q-pop)' },
          { t: 'Guerra Civil — completo', a: '@gemma.h', plays: '14.7k', tag: 'Hist.', col: 'var(--q-ink)' },
        ].map(q => (
          <div key={q.t} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            background: 'white', borderRadius: 12, padding: 10,
            border: '1px solid rgba(15,14,18,0.05)',
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: q.col, color: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 10, fontWeight: 700, fontFamily: 'var(--font-mono)', letterSpacing: '0.05em',
            }}>{q.tag}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{q.t}</div>
              <div style={{ fontSize: 11, color: 'rgba(15,14,18,0.5)', marginTop: 2 }}>{q.a} · {q.plays} jugando</div>
            </div>
            <Icon3 name="play" size={14} color="var(--q-primary)"/>
          </div>
        ))}
      </div>

      <div style={{ height: 90 }}/>
    </div>
  </Phone3>
);

const LibraryWeb = () => (
  <Browser3 url="quizy.app/biblioteca">
    {/* Need nav imported — use minimal local nav */}
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '20px 36px', borderBottom: '1px solid rgba(15,14,18,0.06)',
      fontFamily: 'var(--font-sans)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 14, height: 14, borderRadius: '50%', background: 'var(--q-lime)', boxShadow: 'inset 0 0 0 3px var(--q-primary)' }}/>
          Quizy
        </div>
        <nav style={{ display: 'flex', gap: 22, fontSize: 13, fontWeight: 500 }}>
          <span style={{ color: 'rgba(15,14,18,0.5)' }}>Inicio</span>
          <span style={{ color: 'var(--q-ink)', paddingBottom: 4, borderBottom: '2px solid var(--q-primary)' }}>Biblioteca</span>
          <span style={{ color: 'rgba(15,14,18,0.5)' }}>Mi clase</span>
          <span style={{ color: 'rgba(15,14,18,0.5)' }}>Liga</span>
        </nav>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--q-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13 }}>L</div>
      </div>
    </div>

    <div style={{ padding: '36px 40px', fontFamily: 'var(--font-sans)' }}>
      {/* Hero band */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(15,14,18,0.5)', letterSpacing: '0.1em' }}>BIBLIOTECA PÚBLICA</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 56, lineHeight: 1, letterSpacing: '-0.03em', margin: '6px 0 0' }}>
            48.213 tests<br/>
            <span style={{ color: 'rgba(15,14,18,0.4)' }}>de tu instituto, y más allá.</span>
          </h1>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', background: 'white', borderRadius: 12, padding: '10px 14px', border: '1px solid rgba(15,14,18,0.08)', minWidth: 280 }}>
          <Icon3 name="search" size={16} color="rgba(15,14,18,0.4)"/>
          <span style={{ flex: 1, fontSize: 13, color: 'rgba(15,14,18,0.4)' }}>Buscar entre 48k tests…</span>
        </div>
      </div>

      {/* Featured row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 16, marginBottom: 28 }}>
        <div style={{ background: 'var(--q-lime)', borderRadius: 18, padding: 24, position: 'relative', overflow: 'hidden', minHeight: 200 }}>
          <span className="q-chip" style={{ background: 'rgba(15,14,18,0.10)', color: 'var(--q-ink)' }}>⚡ TRENDING HOY</span>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 32, letterSpacing: '-0.025em', lineHeight: 1, marginTop: 12, maxWidth: 280 }}>
            Selectividad Lengua — modelo 2024
          </div>
          <div style={{ position: 'absolute', bottom: 18, left: 24, display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
            <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--q-primary)' }}/>
            <span>@martagm · <b>12.4k</b> jugando ahora</span>
          </div>
        </div>
        {[
          { t: 'Tabla periódica al 100%', a: '@quimica_es', plays: '8.2k', col: 'var(--q-primary)' },
          { t: 'Guerra Civil — completo', a: '@gemma.h', plays: '14.7k', col: 'var(--q-ink)' },
        ].map(q => (
          <div key={q.t} style={{ background: 'white', border: '1px solid rgba(15,14,18,0.06)', borderRadius: 18, padding: 20 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: q.col, marginBottom: 14 }}/>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 20, letterSpacing: '-0.015em', lineHeight: 1.1 }}>{q.t}</div>
            <div style={{ fontSize: 12, color: 'rgba(15,14,18,0.5)', marginTop: 8 }}>{q.a} · {q.plays} plays</div>
          </div>
        ))}
      </div>

      {/* Categories with cards */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
        {['Todo','Lengua','Historia','Mates','Filosofía','Biología','Física','Inglés','Selectividad'].map((c,i) => (
          <div key={c} style={{
            padding: '8px 14px', borderRadius: 999, fontSize: 12, fontWeight: 600,
            background: i === 0 ? 'var(--q-ink)' : 'white',
            color: i === 0 ? 'var(--q-cream)' : 'var(--q-ink)',
            border: '1px solid rgba(15,14,18,0.08)',
          }}>{c}</div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {[
          { t: 'Verbos irregulares — francés', a: '@profe_marc', plays: '5.1k', col: 'var(--q-pop)', tag: 'FRAN.' },
          { t: 'Funciones derivables', a: '@mates_pro', plays: '3.4k', col: 'var(--q-primary)', tag: 'MATE.' },
          { t: 'Generación del 98', a: '@laude_uam', plays: '6.8k', col: 'var(--q-ink)', tag: 'LIT.' },
          { t: 'Sistema endocrino', a: '@bio_classroom', plays: '2.1k', col: '#1FD37A', tag: 'BIO.' },
          { t: 'Romanticismo — Bécquer', a: '@lit_ies', plays: '4.0k', col: 'var(--q-pop)', tag: 'LIT.' },
          { t: 'Vectores en R³', a: '@mates_pro', plays: '1.8k', col: 'var(--q-primary)', tag: 'MATE.' },
          { t: 'Kant — Crítica Razón Pura', a: '@filo_es', plays: '7.5k', col: 'var(--q-ink)', tag: 'FILO.' },
          { t: 'Revolución industrial', a: '@gemma.h', plays: '3.9k', col: 'var(--q-lime)', tag: 'HIST.', light: true },
        ].map(q => (
          <div key={q.t} style={{ background: 'white', border: '1px solid rgba(15,14,18,0.06)', borderRadius: 14, padding: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <div style={{
                padding: '4px 8px', borderRadius: 6, background: q.col, color: q.light ? 'var(--q-ink)' : 'white',
                fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.08em', fontWeight: 700,
              }}>{q.tag}</div>
              <Icon3 name="heart" size={13} color="rgba(15,14,18,0.3)"/>
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.25, minHeight: 38 }}>{q.t}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, fontSize: 11, color: 'rgba(15,14,18,0.5)' }}>
              <span>{q.a}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Icon3 name="play" size={10}/> {q.plays}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </Browser3>
);

/* ═══════════════════════════════════════════════════════════════════ */
/* 8. SOCIAL CLASS / LIGA                                                */
/* ═══════════════════════════════════════════════════════════════════ */

const SocialMobile = () => (
  <Phone3 screenBg="var(--q-cream)">
    <div style={{ padding: '8px 20px 0', display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <div style={{ paddingTop: 8, marginBottom: 4 }}>
        <div style={{ fontSize: 12, color: 'rgba(15,14,18,0.55)' }}>Tu clase</div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 26, letterSpacing: '-0.025em' }}>2º Bach-C</div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 6, marginTop: 10, marginBottom: 14, padding: 3, background: 'rgba(15,14,18,0.06)', borderRadius: 10 }}>
        {['Liga','Amigos','Retos'].map((t,i) => (
          <div key={t} style={{
            flex: 1, textAlign: 'center', padding: '6px 0',
            borderRadius: 8, fontSize: 12, fontWeight: 600,
            background: i === 0 ? 'white' : 'transparent',
            color: i === 0 ? 'var(--q-ink)' : 'rgba(15,14,18,0.5)',
            boxShadow: i === 0 ? '0 1px 2px rgba(0,0,0,0.04)' : 'none',
          }}>{t}</div>
        ))}
      </div>

      {/* League header */}
      <div style={{
        background: 'var(--q-ink)', color: 'var(--q-cream)',
        borderRadius: 16, padding: 14, marginBottom: 12,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.14em', color: 'var(--q-lime)' }}>LIGA SEMANAL · MARTES</div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 17, letterSpacing: '-0.015em', marginTop: 4 }}>3 días restantes</div>
          </div>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: 'var(--q-lime)', color: 'var(--q-ink)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22,
          }}>3º</div>
        </div>
      </div>

      {/* Leaderboard */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
        {[
          { p: 1, n: 'Carlos M.',   pts: 2410, me: false, up: true,  avatar: 'C', col: 'var(--q-pop)' },
          { p: 2, n: 'Marina G.',   pts: 2105, me: false, up: false, avatar: 'M', col: 'var(--q-primary)' },
          { p: 3, n: 'Tú',           pts: 1920, me: true,  up: true,  avatar: 'L', col: 'var(--q-lime)' },
          { p: 4, n: 'Diego R.',    pts: 1740, me: false, up: true,  avatar: 'D', col: '#1FD37A' },
          { p: 5, n: 'Aitana P.',   pts: 1620, me: false, up: false, avatar: 'A', col: '#FFB020' },
          { p: 6, n: 'Iván H.',     pts: 1490, me: false, up: false, avatar: 'I', col: '#888' },
        ].map(r => (
          <div key={r.p} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '10px 12px', borderRadius: 12,
            background: r.me ? 'rgba(214,255,62,0.4)' : 'white',
            border: r.me ? '1px solid var(--q-ink)' : '1px solid rgba(15,14,18,0.05)',
          }}>
            <span style={{ width: 16, fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(15,14,18,0.5)', fontWeight: 700 }}>{r.p}</span>
            <div style={{
              width: 30, height: 30, borderRadius: '50%', background: r.col,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: 12, color: r.col === 'var(--q-lime)' ? 'var(--q-ink)' : 'white',
            }}>{r.avatar}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: r.me ? 700 : 600 }}>{r.n}</div>
              {r.me && <div style={{ fontSize: 10.5, color: 'rgba(15,14,18,0.55)' }}>+185 hoy</div>}
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: 'rgba(15,14,18,0.7)' }}>{r.pts}</span>
            {r.up ? <span style={{ color: '#1FD37A', fontSize: 10 }}>▲</span> : <span style={{ color: 'rgba(15,14,18,0.3)', fontSize: 10 }}>—</span>}
          </div>
        ))}
      </div>

      {/* Challenge incoming */}
      <div style={{
        background: 'var(--q-pop)', color: 'white',
        borderRadius: 14, padding: 12, marginTop: 12, marginBottom: 90,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'white', color: 'var(--q-pop)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 12 }}>C</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 700 }}>Carlos te ha retado</div>
          <div style={{ fontSize: 11, opacity: 0.85 }}>Filosofía · Kant · 10 pregs</div>
        </div>
        <div style={{ background: 'white', color: 'var(--q-pop)', padding: '6px 10px', borderRadius: 8, fontSize: 11, fontWeight: 700 }}>JUGAR</div>
      </div>
    </div>
  </Phone3>
);

const SocialWeb = () => (
  <Browser3 url="quizy.app/mi-clase">
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '20px 36px', borderBottom: '1px solid rgba(15,14,18,0.06)',
      fontFamily: 'var(--font-sans)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 14, height: 14, borderRadius: '50%', background: 'var(--q-lime)', boxShadow: 'inset 0 0 0 3px var(--q-primary)' }}/>
          Quizy
        </div>
        <nav style={{ display: 'flex', gap: 22, fontSize: 13, fontWeight: 500 }}>
          <span style={{ color: 'rgba(15,14,18,0.5)' }}>Inicio</span>
          <span style={{ color: 'rgba(15,14,18,0.5)' }}>Biblioteca</span>
          <span style={{ color: 'var(--q-ink)', paddingBottom: 4, borderBottom: '2px solid var(--q-primary)' }}>Mi clase</span>
          <span style={{ color: 'rgba(15,14,18,0.5)' }}>Liga</span>
        </nav>
      </div>
      <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--q-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13 }}>L</div>
    </div>

    <div style={{ padding: '36px 40px', display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 28, fontFamily: 'var(--font-sans)' }}>
      <div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'rgba(15,14,18,0.5)', letterSpacing: '0.1em' }}>TU CLASE · 28 ESTUDIANTES</div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 44, lineHeight: 1, letterSpacing: '-0.025em', margin: '6px 0 24px' }}>
          2º Bach-C
        </h1>

        {/* Podium */}
        <div style={{
          background: 'var(--q-ink)', color: 'var(--q-cream)',
          borderRadius: 22, padding: 30, marginBottom: 22,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.12em', color: 'var(--q-lime)' }}>LIGA SEMANAL</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 24, letterSpacing: '-0.02em', marginTop: 4 }}>3 días restantes</div>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, opacity: 0.6 }}>Termina mar. 23:59</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr 1fr', gap: 12, alignItems: 'end' }}>
            {[
              { p: 2, n: 'Marina', pts: 2105, h: 80 },
              { p: 1, n: 'Carlos', pts: 2410, h: 110 },
              { p: 3, n: 'Lucía',  pts: 1920, h: 64, me: true },
            ].map(r => (
              <div key={r.p} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 50, height: 50, borderRadius: '50%', background: r.me ? 'var(--q-lime)' : r.p === 1 ? 'var(--q-pop)' : 'var(--q-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: r.me ? 'var(--q-ink)' : 'white' }}>{r.n[0]}</div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{r.n}{r.me && ' (tú)'}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, opacity: 0.7 }}>{r.pts}</div>
                <div style={{ width: '100%', height: r.h, background: r.me ? 'var(--q-lime)' : 'rgba(245,242,234,0.18)', borderRadius: '8px 8px 0 0', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 8, color: r.me ? 'var(--q-ink)' : 'var(--q-cream)', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em' }}>{r.p}º</div>
              </div>
            ))}
          </div>
        </div>

        {/* Rest of leaderboard */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {[
            { p: 4, n: 'Diego R.', pts: 1740, dom: 'Mates', up: 2 },
            { p: 5, n: 'Aitana P.', pts: 1620, dom: 'Historia', up: 0 },
            { p: 6, n: 'Iván H.', pts: 1490, dom: 'Filo.', up: -1 },
            { p: 7, n: 'Sara V.', pts: 1305, dom: 'Inglés', up: 3 },
          ].map(r => (
            <div key={r.p} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              background: 'white', borderRadius: 12, padding: '10px 14px',
              border: '1px solid rgba(15,14,18,0.05)',
            }}>
              <span style={{ width: 18, fontFamily: 'var(--font-mono)', fontSize: 12, color: 'rgba(15,14,18,0.5)', fontWeight: 700 }}>{r.p}</span>
              <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#ccc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 12, color: 'white' }}>{r.n[0]}</div>
              <span style={{ flex: 1, fontSize: 13.5, fontWeight: 600 }}>{r.n}</span>
              <span style={{ fontSize: 11, color: 'rgba(15,14,18,0.5)' }}>fuerte en {r.dom}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700, color: 'rgba(15,14,18,0.7)', width: 50, textAlign: 'right' }}>{r.pts}</span>
              <span style={{ fontSize: 10, color: r.up > 0 ? '#1FD37A' : r.up < 0 ? 'var(--q-pop)' : 'rgba(15,14,18,0.3)', width: 22 }}>{r.up > 0 ? `▲${r.up}` : r.up < 0 ? `▼${Math.abs(r.up)}` : '—'}</span>
            </div>
          ))}
        </div>
      </div>

      <aside style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ background: 'var(--q-pop)', color: 'white', borderRadius: 18, padding: 20 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.12em' }}>RETO PENDIENTE</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, letterSpacing: '-0.02em', marginTop: 8, lineHeight: 1.1 }}>
            Carlos te ha retado a Filosofía.
          </div>
          <div style={{ fontSize: 12, opacity: 0.85, marginTop: 8 }}>Kant — Crítica · 10 preguntas · 5 min</div>
          <button style={{ marginTop: 14, background: 'white', color: 'var(--q-pop)', border: 0, padding: '10px 16px', borderRadius: 10, fontWeight: 700, fontSize: 13 }}>Aceptar reto →</button>
        </div>

        <div style={{ background: 'white', border: '1px solid rgba(15,14,18,0.05)', borderRadius: 18, padding: 20 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.12em', color: 'rgba(15,14,18,0.5)' }}>HOY EN TU CLASE</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
            {[
              { who: 'Marina G.', what: 'sacó 10/10 en Latín' },
              { who: 'Diego R.', what: 'subió a 2º en Mates' },
              { who: 'Carlos M.', what: 'lleva racha de 32 días' },
            ].map(it => (
              <div key={it.who} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#ccc' }}/>
                <div style={{ fontSize: 12.5, lineHeight: 1.3 }}><b>{it.who}</b> {it.what}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: 'var(--q-lime)', borderRadius: 18, padding: 20 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.12em' }}>TU CLASE ESTUDIA</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 28, letterSpacing: '-0.025em', marginTop: 4, lineHeight: 1 }}>Selectividad.</div>
          <div style={{ fontSize: 12, marginTop: 6 }}>48 tests creados esta semana en tu clase.</div>
        </div>
      </aside>
    </div>
  </Browser3>
);

Object.assign(window, {
  LibraryMobile, LibraryWeb,
  SocialMobile, SocialWeb,
});
