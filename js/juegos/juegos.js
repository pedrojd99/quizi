// Los juegos. Cada uno: need(pools) devuelve lo que falta (o '') y play(stage, modo) lo ejecuta.
const lack = (n, min, clave) => (n >= min ? '' : T(clave, { n: min - n }));
const oneWord = p => p.terms.filter(t => /^[\p{L}]{3,14}$/u.test(t.termino));
const readTime = text => Core.words(text) / 3.2;
const spaced = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');

const GAMES = [
// ---------- Rosco ----------
{
    id: 'rosco', color: 'blue',
    format: n => T('Aciertos', { n }),
    need: p => lack(Core.buildRing(p.terms).length, 6, 'FaltanTerminos'),
    modes: S => {
        const duel = Core.buildDuel(S.pools.terms)[0].length;
        return [{ id: 'solo', name: T('Jugar') }, { id: 'duelo', name: T('Duelo'), off: duel < 6 ? T('DueloFaltan') : '' }];
    },
    play(S, mode) {
        const pool = S.pick(S.pools.terms, S.pools.terms.length);
        const duel = mode === 'duelo';
        const all = pool.map(t => t.termino);
        const players = (duel ? Core.buildDuel(pool) : [Core.buildRing(pool)]).map((ring, i) => ({ name: T('Jugador', { n: i + 1 }), ring, i: 0, ok: 0, bad: 0, done: false }));
        let me = 0, locked = false;
        const P = () => players[me];

        const ringEl = h('div', { class: 'ring' });
        const big = h('div', { class: 'ring-big' }), mode_ = h('div', { class: 'ring-mode' }), time = h('div', { class: 'ring-time' });
        const clue = h('p', { class: 'clue', 'aria-live': 'polite' });
        const input = h('input', { type: 'text', class: 'j-campo', 'aria-label': T('tuRespuesta'), placeholder: T('Escribe'), autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'send' });
        const note = h('div', { class: 'note', 'aria-live': 'assertive' });
        const okC = S.cell(T('aciertos'), 0), badC = S.cell(T('fallos'), 0), who = duel ? S.cell(T('Turno'), '') : null;
        const send = h('button', { class: 'btn', type: 'submit' }, T('Responder')), pass = h('button', { class: 'btn-sec', type: 'button', onclick: () => doPass() }, T('Paso'));
        const board = h('div', { class: 'rosco' }, ringEl,
            h('div', { class: 'rosco-side' }, S.hud(who, okC, badC), clue,
                h('form', { class: 'answer', onsubmit: e => { e.preventDefault(); guess(); } }, input, h('div', { class: 'fila' }, pass, send)), note));

        players.forEach(p => { p.clock = S.clock(S.secs(Math.max(50, p.ring.length * 7)), c => { if (p === P()) { time.textContent = UI.clock(c.left); time.classList.toggle('low', c.left < 15); if (c.running && c.left < 10 && Math.ceil(c.left) !== p.beep) { p.beep = Math.ceil(c.left); Sound.tick(); } } }, () => { p.done = true; locked = true; Sound.boom(); note.className = 'note bad'; note.textContent = T('TiempoAgotado'); S.after(1200, () => turn(true)); }); p.clock.pause(); });

        function paint() {
            const p = P(), cur = p.ring[p.i], n = p.ring.length;
            ringEl.replaceChildren(...p.ring.map((x, k) => {
                const [cx, cy] = Art.polar(50, 50, 45, k * 360 / n);
                return h('span', { class: `letra ${x.state} ${k === p.i ? 'now' : ''}`, style: `left:${cx}%;top:${cy}%` }, x.L);
            }), h('div', { class: 'ring-mid' }, time, big, mode_));
            time.textContent = UI.clock(p.clock.left);
            big.textContent = cur.L;
            mode_.textContent = T(cur.mode);
            clue.textContent = cur.t.def;
            okC.set(p.ok); badC.set(p.bad);
            if (who) who.set(p.name);
        }
        function ask() {
            locked = false; input.value = ''; input.readOnly = false; note.textContent = ''; note.className = 'note';
            paint(); P().clock.resume(); input.focus({ preventScroll: true });
            const c = P().ring[P().i];
            Voice.say(`${T(c.mode)} ${c.L}. ${c.t.def}`);
        }
        function advance() {
            const p = P(), n = p.ring.length;
            for (let k = 1; k <= n; k++) { const j = (p.i + k) % n; if (!p.ring[j].state || p.ring[j].state === 'pass') { p.i = j; return; } }
            p.done = true;
        }
        // En el duelo el turno cambia al fallar o pasar; si el otro ha terminado, sigue el mismo
        function turn(change) {
            if (players.every(p => p.done)) return finish();
            const other = players[1 - me];
            if (duel && other && !other.done && (change || P().done)) { me = 1 - me; return handoff(); }
            if (P().done) return finish();
            ask();
        }
        function handoff() {
            S.paint(h('div', { class: 'handoff' }, h('p', {}, T('PasaMovil')), h('h2', {}, T('TurnoDe', { x: P().name })),
                h('p', { class: 'meta' }, players.map(p => `${p.name}: ${T('Aciertos', { n: p.ok })}`).join(' · ')),
                h('button', { class: 'btn', onclick: () => { S.paint(board); ask(); } }, T('Listo'))));
            S.box.querySelector('.btn').focus();
        }
        function guess() {
            if (locked || !input.value.trim()) return;
            const p = P(), cur = p.ring[p.i], res = Core.check(input.value, cur.t, all);
            locked = true; input.readOnly = true; p.clock.pause();
            if (!duel) S.record(cur.t, !!res, cur.t.termino);
            cur.state = res ? 'ok' : 'bad';
            p[res ? 'ok' : 'bad']++;
            paint();
            if (res) { Sound.ok(); UI.buzz(15); note.className = 'note good'; note.textContent = res === 'casi' ? T('SeEscribe', { x: cur.t.termino }) : ''; }
            else { Sound.bad(); UI.buzz([40, 30, 80]); note.className = 'note bad'; note.textContent = T('Era', { x: cur.t.termino }); }
            advance();
            S.after(res === 'exacta' ? 350 : 1900, () => turn(!res));
        }
        function doPass() {
            if (locked) return;
            P().ring[P().i].state = 'pass'; P().clock.pause(); Sound.pass(); locked = true;
            advance(); S.after(150, () => turn(true));
        }
        function finish() {
            if (duel) {
                const [a, b] = players, d = a.ok - b.ok || b.bad - a.bad;
                return S.end({ score: 0, keep: false, review: false, win: d !== 0, label: d ? T('Gana', { x: (d > 0 ? a : b).name }) : T('Empate'), sub: players.map(p => `${p.name}: ${T('Aciertos', { n: p.ok })}, ${T('Fallos', { n: p.bad })}`).join(' · ') });
            }
            const p = P(), n = p.ring.length;
            S.end({ score: p.ok, win: p.ok >= n * .8, label: T('AdeB', { a: p.ok, b: n }), sub: `${T('Fallos', { n: p.bad })} · ${T('SinContestar', { n: n - p.ok - p.bad })}` });
        }
        if (duel) return handoff();
        S.paint(board); ask();
    }
},
// ---------- Escalera ----------
{
    id: 'escalera', color: 'yellow',
    format: n => T('Puntos', { n: spaced(n) }),
    need: p => lack(p.mc.length, 5, 'FaltanPreguntas'),
    play(S) {
        const prizes = [100, 200, 300, 500, 1000, 2000, 4000, 8000, 16000, 32000];
        const qs = S.pick(S.pools.mc, 10).sort((a, b) => a.nivel - b.nivel || a.texto.length - b.texto.length);
        const safe = [2, 6].filter(x => x < qs.length - 1);
        const used = {};
        let i = 0;
        const money = lvl => (lvl < 0 ? 0 : prizes[lvl]);
        function render() {
            const q = qs[i];
            let ask;
            const say = h('div', { class: 'say', 'aria-live': 'polite' });
            const helps = [
                ['fifty', '50:50', () => ask.fifty()],
                ['call', T('Llamada'), () => {
                    const open = ask.buttons.map((b, p) => p).filter(p => !ask.buttons[p].disabled), wrong = open.filter(p => p !== ask.right);
                    const sure = !wrong.length || Math.random() < .8;
                    say.textContent = sure ? T('LlamadaSi', { x: 'ABCD'[ask.right] }) : T('LlamadaNo', { x: 'ABCD'[wrong[Math.floor(Math.random() * wrong.length)]] });
                }],
                ['crowd', T('Publico'), () => {
                    const v = ask.buttons.map((b, p) => (b.disabled ? 0 : (p === ask.right ? 45 : 5) + Math.random() * 35)), sum = v.reduce((a, b) => a + b, 0);
                    say.replaceChildren(h('div', { class: 'votes' }, v.map((x, p) => h('div', { class: 'vote' }, h('i', { style: `height:${Math.round(x / sum * 60)}px` }), h('b', {}, `${'ABCD'[p]} ${Math.round(x / sum * 100)} %`)))));
                }]
            ].map(([id, name, run]) => h('button', { class: 'help', disabled: !!used[id], onclick: e => { if (ask.done) return; used[id] = true; e.currentTarget.disabled = true; Sound.pass(); run(); } }, name));
            const walk = i > 0 && h('button', { class: 'btn-sec', onclick: () => { if (!ask.done) finish(i - 1, T('Plantado')); } }, T('Plantarme', { x: spaced(money(i - 1)) }));
            ask = S.choice(q, { onAnswer: ok => {
                helps.forEach(b => { b.disabled = true; });
                if (walk) walk.disabled = true;
                if (ok) return S.proceed(ask.note, true, `${T('correcto')}: ${T('Puntos', { n: spaced(prizes[i]) })}`, () => { if (i === qs.length - 1) finish(i, T('Arriba')); else { i++; render(); } });
                const floor = safe.filter(s => s < i).pop();
                S.proceed(ask.note, false, q.exp || `${T('laCorrecta')}: ${q.ops[q.ok]}`, () => finish(floor === undefined ? -1 : floor, T('Caido', { n: i + 1 })), T('VerResultado'));
            } });
            S.paint(h('ol', { class: 'steps', 'aria-label': T('Peldano', { a: i + 1, b: qs.length }) }, qs.map((_, k) => h('li', { class: `${k < i ? 'past' : ''} ${k === i ? 'now' : ''} ${safe.includes(k) ? 'safe' : ''}`, style: `--h:${k}` }, h('span', {}, k === i || safe.includes(k) || k === qs.length - 1 ? spaced(prizes[k]) : '')))),
                ask.el, say, h('div', { class: 'fila helps' }, helps), walk || '');
        }
        const finish = (lvl, sub) => S.end({ score: money(lvl), win: lvl === qs.length - 1, label: T('Puntos', { n: spaced(money(lvl)) }), sub });
        render();
    }
},
// ---------- Verdadero o falso ----------
{
    id: 'swipe', color: 'pink',
    format: n => T('Puntos', { n: spaced(n) }),
    need: p => lack(p.vf.length, 4, 'FaltanPreguntas'),
    play(S) {
        const deck = S.pick(S.pools.vf, 40).filter((x, i, a) => a.findIndex(y => y.id === x.id) === i).slice(0, 20);
        let i = 0, score = 0, run = 0, best = 0, lives = 3, right = 0, clock, busy, card;
        const note = h('div', { class: 'note', 'aria-live': 'polite' });
        const face = c => [h('p', { class: 'meta' }, c.tema), h('p', { class: 'sw-q' }, c.texto), c.resp && h('p', { class: 'sw-a' }, c.resp)];
        function render() {
            if (i >= deck.length || lives <= 0) return S.end({ score, win: lives > 0, label: T('Puntos', { n: spaced(score) }), sub: `${T('aciertos')}: ${T('AdeB', { a: right, b: i })} · ${T('MejorRacha', { n: best })}` });
            const c = deck[i], bar = h('i');
            busy = false; note.textContent = ''; note.className = 'note';
            card = h('div', { class: 'sw-card' }, h('span', { class: 'stamp no' }, T('f')), h('span', { class: 'stamp yes' }, T('v')), face(c));
            S.paint(S.hud(S.cell(T('Marcador'), score), S.cell(T('Racha'), run), S.lives(lives, 3)), h('div', { class: 'bar' }, bar),
                h('div', { class: 'deck' }, deck[i + 1] && h('div', { class: 'sw-card under' }), card),
                h('div', { class: 'fila' }, h('button', { class: 'btn j-falso', onclick: () => answer(false) }, T('f')), h('button', { class: 'btn j-verdadero', onclick: () => answer(true) }, T('v'))), note);
            drag(card);
            Voice.say(c.texto + (c.resp ? '. ' + c.resp : ''));
            if (clock) clock.stop();
            clock = S.clock(S.secs(5 + readTime(c.texto + ' ' + c.resp)), k => { bar.style.transform = `scaleX(${k.total === Infinity ? 1 : k.left / k.total})`; }, () => answer(null));
        }
        function answer(v) {
            if (busy) return;
            busy = true; clock.stop();
            const c = deck[i], ok = v === c.ok;
            S.record(c, ok, c.resp ? c.buena : T(c.ok ? 'v' : 'f'), !!c.resp);
            S.box.querySelectorAll('.btn').forEach(b => { b.disabled = true; });
            i++;
            if (ok) {
                run++; best = Math.max(best, run); right++; score += 10 + run * 2; Sound.ok(); UI.buzz(15);
                card.classList.add('out'); card.style.transform = `translateX(${v ? 130 : -130}%) rotate(${v ? 18 : -18}deg)`;
                S.after(300, render);
            } else {
                run = 0; lives--; Sound.bad(); UI.buzz(60); card.style.transform = ''; card.classList.add('wrong');
                S.proceed(note, false, `${v === null ? T('TiempoAgotado') + '. ' : ''}${T(c.ok ? 'EraV' : 'EraF')} ${c.exp || (c.resp && !c.ok ? `${T('laCorrecta')}: ${c.buena}` : '')}`, render);
            }
        }
        function drag(el) {
            let x0 = null, dx = 0;
            const show = () => { el.style.transform = dx ? `translateX(${dx}px) rotate(${dx / 20}deg)` : ''; el.style.setProperty('--yes', Math.max(0, Math.min(1, dx / 90))); el.style.setProperty('--no', Math.max(0, Math.min(1, -dx / 90))); };
            const end = () => { if (x0 === null) return; x0 = null; el.classList.remove('drag'); const d = dx; dx = 0; if (Math.abs(d) > 90) { answer(d > 0); el.style.setProperty('--yes', 0); el.style.setProperty('--no', 0); } else show(); };
            el.addEventListener('pointerdown', e => { if (busy) return; x0 = e.clientX; el.setPointerCapture(e.pointerId); el.classList.add('drag'); });
            el.addEventListener('pointermove', e => { if (x0 !== null) { dx = e.clientX - x0; show(); } });
            el.addEventListener('pointerup', end);
            el.addEventListener('pointercancel', () => { dx = 0; end(); });
        }
        S.on(window, 'keydown', e => { if (e.repeat || $('dialog[open]')) return; if (e.key === 'ArrowRight') answer(true); if (e.key === 'ArrowLeft') answer(false); });
        render();
    }
},
// ---------- Bomba ----------
{
    id: 'bomba', color: 'red',
    format: n => T('Puntos', { n: spaced(n) }),
    need: p => lack(p.mc.length, 4, 'FaltanPreguntas'),
    play(S) {
        const qs = S.pick(S.pools.mc, 12);
        let i = 0, pot = 0, off = 0, lives = 3;
        function render() {
            if (i >= qs.length || lives <= 0) return S.end({ score: pot, win: off === qs.length, label: T('Puntos', { n: spaced(pot) }), sub: T('Bombas', { a: off, b: qs.length }) });
            const q = qs[i], digits = h('span', { class: 'digits' });
            const bomb = h('div', { class: 'bomb', html: Art.svg('0 0 200 120', `<path class="fuse-bg" d="M116 34C126 4 168 2 188 22"/><path class="fuse" d="M116 34C126 4 168 2 188 22" pathLength="100"/><g class="sparky"><circle r="9" fill="${Art.colors.YEL}"/><circle r="4.5" fill="${Art.colors.BLANCO}"/></g><circle cx="92" cy="72" r="44" fill="${Art.colors.RED}"/><rect x="103" y="24" width="22" height="16" rx="3" transform="rotate(26 114 32)" fill="${Art.colors.RED}"/><path d="M62 62a34 34 0 0 1 18-20" fill="none" stroke="${Art.colors.BLANCO}" stroke-width="6" stroke-linecap="round"/><rect x="64" y="58" width="56" height="32" rx="6" fill="${Art.colors.INK}"/>`) });
            bomb.append(digits);
            const fuse = bomb.querySelector('.fuse'), spark = bomb.querySelector('.sparky');
            const clock = S.clock(S.secs(Math.max(7, 9 - i * .4 + readTime(q.texto + ' ' + q.ops.join(' ')))), c => {
                const f = c.total === Infinity ? 1 : c.left / c.total;
                digits.textContent = c.total === Infinity ? '∞' : c.left.toFixed(1).replace('.', ',');
                fuse.style.strokeDashoffset = 100 * (1 - f);
                const pt = fuse.getPointAtLength(fuse.getTotalLength() * f);
                spark.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
                bomb.classList.toggle('hot', c.left < 3.5);
                const s = Math.ceil(c.left); if (s <= 3 && s !== bomb.beep) { bomb.beep = s; Sound.tick(); }
            }, () => { late = true; ask.timeout(); });
            let late = false;
            const ask = S.choice(q, { wires: true, onAnswer: ok => {
                clock.stop();
                if (ok) { off++; pot += 300 + i * 50; bomb.classList.add('safe'); i++; return S.proceed(ask.note, true, T('Desactivada'), render); }
                lives--; i++; Sound.boom(); bomb.classList.add('blown'); S.box.classList.add('shake'); S.after(500, () => S.box.classList.remove('shake'));
                S.proceed(ask.note, false, `${late ? T('SinMecha') + ' ' : ''}${q.exp || `${T('laCorrecta')}: ${q.ops[q.ok]}`}`, render, lives ? T('SiguienteBomba') : T('VerResultado'));
            } });
            S.paint(S.hud(S.cell(T('Bomba'), `${i + 1}/${qs.length}`), S.cell(T('Marcador'), spaced(pot)), S.lives(lives, 3)), bomb, ask.el);
        }
        render();
    }
},
// ---------- Pista ----------
{
    id: 'pista', color: 'aqua',
    format: n => T('Puntos', { n: spaced(n) }),
    need: p => lack(p.terms.length, 4, 'FaltanTerminos'),
    play(S) {
        const qs = S.pick(S.pools.terms, 6), all = S.pools.terms.map(t => t.termino);
        let i = 0, total = 0;
        function render() {
            if (i >= qs.length) return S.end({ score: total, win: total >= qs.length * 60, label: T('Puntos', { n: spaced(total) }), sub: T('Maximo', { n: qs.length * 100 }) });
            const t = qs[i], chars = [...t.termino];
            const gaps = keep => chars.map((c, k) => (/[\p{L}\p{N}]/u.test(c) ? (keep(k) ? c.toUpperCase() : '_') : c === ' ' ? '\u2003' : c)).join(' ');
            const clues = [
                () => [h('small', {}, T('TemaX', { x: t.tema })), h('span', { class: 'gaps', 'aria-label': T('Letras', { n: Core.letters(t.termino).length }) }, gaps(() => false))],
                () => t.def,
                () => h('span', { class: 'gaps' }, gaps(k => k === 0)),
                () => h('span', { class: 'gaps' }, gaps(k => k % 2 === 0))
            ];
            let shown = 1, done = false;
            const pts = () => 125 - shown * 25;
            const list = h('ol', { class: 'clues', 'aria-live': 'polite' }), worth = S.cell(T('EnJuego'), 100), note = h('div', { class: 'note', 'aria-live': 'assertive' });
            const input = h('input', { type: 'text', class: 'j-campo', 'aria-label': T('tuRespuesta'), placeholder: T('QueEs'), autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'send' });
            const more = h('button', { class: 'btn-sec', type: 'button', onclick: () => { shown++; Sound.pass(); paint(); input.focus({ preventScroll: true }); } }, T('OtraPista'));
            const give = h('button', { class: 'btn-sec', type: 'button', onclick: () => close(false) }, T('NoLoSe'));
            function paint() {
                list.replaceChildren(...clues.map((c, k) => h('li', { class: k < shown ? '' : 'shut' }, k < shown ? c() : T('Tapada'))));
                worth.set(pts()); more.hidden = shown >= clues.length; give.hidden = !more.hidden;
                if (shown === 2) Voice.say(t.def);
            }
            function close(res) {
                if (done) return;
                done = true; input.readOnly = true; S.box.querySelectorAll('form button').forEach(b => { b.disabled = true; });
                S.record(t, !!res, t.termino);
                const gain = pts(); i++;
                if (res) { total += gain; Sound.ok(); } else { Sound.bad(); UI.buzz(60); }
                S.proceed(note, !!res, res ? `${t.termino}: +${gain}` : `${T('Era', { x: t.termino })}. ${t.def}`, render);
            }
            S.paint(S.hud(S.cell(T('Palabra'), `${i + 1}/${qs.length}`), worth, S.cell(T('Total'), total)), list,
                h('form', { class: 'answer', onsubmit: e => { e.preventDefault(); if (input.value.trim()) close(Core.check(input.value, t, all)); } }, input,
                    h('div', { class: 'fila' }, more, give, h('button', { class: 'btn', type: 'submit' }, T('Responder')))), note);
            paint(); input.focus({ preventScroll: true });
        }
        render();
    }
},
// ---------- Quesitos ----------
{
    id: 'quesitos', color: 'lime',
    format: n => T('Puntos', { n: spaced(n) }),
    need: p => lack(p.mc.length, 6, 'FaltanPreguntas'),
    play(S) {
        const colors = [Art.colors.YEL, Art.colors.RED, Art.colors.BLUE, Art.colors.PINK, Art.colors.AQUA, Art.colors.GRIS];
        const by = {};
        S.pick(S.pools.mc, S.pools.mc.length).forEach(q => (by[q.tema] = by[q.tema] || []).push(q));
        const cats = Object.keys(by).sort((a, b) => by[b].length - by[a].length).slice(0, 6);
        const parts = Array.from({ length: 6 }, (_, i) => ({ cat: cats[i % cats.length], got: false }));
        const asked = new Set();
        let fails = 0;
        const next = cat => {
            const free = by[cat].filter(q => !asked.has(q.id));
            const q = free[0] || Core.shuffle(S.pools.mc.filter(x => !asked.has(x.id)))[0] || Core.shuffle(by[cat])[0];
            asked.add(q.id);
            return q;
        };
        function board() {
            const won = parts.filter(p => p.got).length;
            if (won === 6 || fails >= 4) return S.end({ score: Math.max(0, won * 100 - fails * 25), win: won === 6, label: T('QuesitosDe', { n: won }), sub: fails ? T('Fallos', { n: fails }) : T('SinFallos') });
            const wheel = h('div', { class: 'rueda', html: Art.svg('0 0 200 200', parts.map((p, i) => `<path data-i="${i}" class="${p.got ? 'got' : 'free'}" d="${Art.wedge(100, 100, 94, i * 60 + 1.5, i * 60 + 58.5)}" fill="${colors[i]}"/>`).join('') + `<circle cx="100" cy="100" r="18" fill="${Art.colors.PAPEL}"/>`) });
            wheel.addEventListener('click', e => { const i = e.target.dataset && e.target.dataset.i; if (i !== undefined && !parts[i].got) question(+i); });
            S.paint(S.hud(S.cell(T('quesitosNombre'), `${won}/6`), S.lives(4 - fails, 4)), h('div', { class: 'rueda-caja' }, wheel,
                h('div', { class: 'rueda-lista' }, h('p', { class: 'meta' }, T('Elige')), parts.map((p, i) => h('button', { class: 'slice-btn' + (p.got ? ' got' : ''), style: `--s:${colors[i]}`, disabled: p.got, onclick: () => question(i) }, h('i'), p.cat, p.got && h('small', {}, T('Ganado')))))));
        }
        function question(i) {
            Sound.pass();
            const q = next(parts[i].cat);
            const ask = S.choice(q, { onAnswer: ok => {
                if (ok) { parts[i].got = true; return S.proceed(ask.note, true, T('QuesitoGanado'), board); }
                fails++; S.proceed(ask.note, false, q.exp || `${T('laCorrecta')}: ${q.ops[q.ok]}`, board, T('VolverRueda'));
            } });
            S.paint(S.hud(S.cell(T('quesitosNombre'), `${parts.filter(p => p.got).length}/6`), S.lives(4 - fails, 4)), h('div', { class: 'strip', style: `background:${colors[i]}` }), ask.el);
        }
        board();
    }
},
// ---------- Globos (ahorcado) ----------
{
    id: 'globos', color: 'sky',
    format: n => T('Puntos', { n: spaced(n) }),
    need: p => lack(oneWord(p).length, 3, 'FaltanTerminos'),
    play(S) {
        const qs = S.pick(oneWord(S.pools), 6);
        let i = 0, total = 0, press = () => {};
        S.on(window, 'keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || $('dialog[open]')) return; const L = Core.fold(e.key).toUpperCase(); if (Core.ABC.includes(L)) press(L); });
        const pos = [[62, 40], [138, 40], [100, 26], [80, 62], [120, 62], [100, 74]], cols = [Art.colors.RED, Art.colors.YEL, Art.colors.PINK, Art.colors.LIME, Art.colors.AQUA, Art.colors.ORA];
        function render() {
            if (i >= qs.length) return S.end({ score: total, win: total >= qs.length * 45, label: T('Puntos', { n: spaced(total) }), sub: T('AdeB', { a: S.log.filter(x => x.ok).length, b: qs.length }) });
            const t = qs[i], word = [...t.termino], found = new Set();
            let miss = 0, done = false;
            const sky = h('div', { class: 'sky', html: Art.svg('0 0 200 190', `<g class="float2">${pos.map(([x, y], k) => `<g class="ball" data-k="${k}"><path d="M${x} ${y + 20}L100 138" stroke="${Art.colors.LINEA}" stroke-width="1.5"/><ellipse cx="${x}" cy="${y}" rx="17" ry="20" fill="${cols[k]}"/><path d="M${x - 7} ${y - 6}a9 10 0 0 1 6-7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/></g>`).join('')}<g class="rider"><g transform="translate(77 128)">${owlSVG('feliz', 46)}</g></g></g>`) });
            const glyphs = word.map(() => h('span', { class: 'glyph' }));
            const note = h('div', { class: 'note', 'aria-live': 'polite' }), left = S.cell(T('globosNombre'), 6);
            const row = h('div', { class: 'word', role: 'img' }, glyphs);
            const paint = () => { glyphs.forEach((g, k) => { g.textContent = found.has(Core.fold(word[k]).toUpperCase()) ? word[k].toUpperCase() : ''; }); row.setAttribute('aria-label', word.map(c => (found.has(Core.fold(c).toUpperCase()) ? c : T('Hueco'))).join(' ')); };
            const keys = h('div', { class: 'keys' }, Core.ABC.map(L => h('button', { class: 'key', 'data-l': L, onclick: () => press(L) }, L)));
            press = L => {
                const b = keys.querySelector(`[data-l="${L}"]`);
                if (done || b.disabled) return;
                b.disabled = true;
                const target = word.map(c => Core.fold(c).toUpperCase());
                if (target.includes(L)) {
                    found.add(L); b.classList.add('good'); paint();
                    if (target.every(c => found.has(c))) return close(true);
                    Sound.tick();
                } else {
                    b.classList.add('bad'); Sound.pop(); UI.buzz(30);
                    sky.querySelector(`[data-k="${5 - miss}"]`).classList.add('popped');
                    miss++; left.set(6 - miss);
                    if (miss === 6) close(false);
                }
            };
            function close(ok) {
                done = true; keys.classList.add('off');
                S.record(t, ok, t.termino);
                const gain = 60 - miss * 8;
                i++;
                if (ok) { total += gain; Sound.ok(); } else { sky.classList.add('fall'); Sound.boom(); word.forEach((c, k) => { if (!glyphs[k].textContent) { glyphs[k].textContent = c.toUpperCase(); glyphs[k].classList.add('miss'); } }); }
                S.proceed(note, ok, ok ? `${t.termino}: +${gain}` : T('Era', { x: t.termino }), render);
            }
            S.paint(S.hud(S.cell(T('Palabra'), `${i + 1}/${qs.length}`), left, S.cell(T('Marcador'), total)), h('div', { class: 'globos' }, sky, h('div', {}, h('p', { class: 'clue' }, t.def), row, keys, note)));
            paint(); Voice.say(t.def);
        }
        render();
    }
},
// ---------- Ruleta ----------
{
    id: 'ruleta', color: 'orange',
    format: n => T('Puntos', { n: spaced(n) }),
    need: p => lack(p.terms.length, 3, 'FaltanTerminos'),
    play(S) {
        const segs = [100, 250, 'Quiebra', 150, 500, 200, 800, '−150'];
        const cols = [Art.colors.YEL, Art.colors.AQUA, '#2f4f49', Art.colors.PINK, Art.colors.LIME, Art.colors.SKY, Art.colors.RED, Art.colors.GRIS];
        const step = 360 / segs.length, VOW = 'AEIOU';
        const qs = S.pick(S.pools.terms, 4);
        let i = 0, bank = 0;
        function render() {
            if (i >= qs.length) return S.end({ score: bank, win: bank >= qs.length * 800, label: T('Puntos', { n: spaced(bank) }), sub: T('Paneles', { a: S.log.filter(x => x.ok).length, b: qs.length }) });
            const t = qs[i], chars = [...t.termino], key = chars.map(c => Core.fold(c).toUpperCase());
            const isL = L => Core.ABC.includes(L), asked = new Set();
            let rot = 0, cash = 0, spins = 8, value = 0, phase = 'idle';
            const wheel = h('div', { class: 'wheel', html: Art.svg('0 0 200 200', segs.map((s, k) => {
                const [x, y] = Art.polar(100, 100, s === 'Quiebra' ? 76 : 66, k * step), dark = s === 'Quiebra';
                return `<path d="${Art.wedge(100, 100, 98, (k - .5) * step, (k + .5) * step)}" fill="${cols[k]}"/><text x="${x}" y="${y}" transform="rotate(${k * step} ${x} ${y})" text-anchor="middle" dominant-baseline="middle" class="svgd" font-size="${s === 'Quiebra' ? 10 : 19}" fill="${dark ? Art.colors.BLANCO : Art.colors.INK}">${dark ? T('Quiebra') : s}</text>`;
            }).join('') + `<circle cx="100" cy="100" r="17" fill="${Art.colors.INK}"/>`) });
            const cashC = S.cell(T('EnJuego'), 0), spinC = S.cell(T('Tiradas'), spins), note = h('div', { class: 'note', 'aria-live': 'polite' });
            const slots = chars.map((c, k) => h('span', { class: isL(key[k]) ? 'slot' : c === ' ' ? 'slot gap' : 'slot open' }, isL(key[k]) || c === ' ' ? '' : c));
            const spinB = h('button', { class: 'btn', onclick: spin }, T('Girar')), vowB = h('button', { class: 'btn-sec', onclick: () => { phase = 'vowel'; upd(); say(T('EligeVocal')); } }, T('Vocal'));
            const pad = h('div', { class: 'keys' }, Core.ABC.map(L => h('button', { class: 'key', onclick: () => letter(L) }, L)));
            const input = h('input', { type: 'text', class: 'j-campo', 'aria-label': T('ResolverPanel'), placeholder: T('ResolverPanel'), autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'send' });
            const solveB = h('button', { class: 'btn-sec', type: 'submit' }, T('Resolver')), quit = h('button', { class: 'btn-texto', type: 'button', onclick: () => { if (phase !== 'spin' && phase !== 'over') close(false); } }, T('Rendirme'));
            const say = (txt, cls = '') => { note.className = 'note ' + cls; note.textContent = txt; };
            const hidden = () => key.filter(L => isL(L) && !asked.has(L));
            function upd() {
                cashC.set(spaced(cash)); spinC.set(spins);
                const consLeft = Core.ABC.some(L => !VOW.includes(L) && !asked.has(L)) && hidden().some(L => !VOW.includes(L));
                spinB.disabled = phase !== 'idle' || spins <= 0 || !consLeft;
                vowB.disabled = phase !== 'idle' || cash < 100 || [...VOW].every(L => asked.has(L));
                solveB.disabled = phase === 'spin' || phase === 'over';
                [...pad.children].forEach((b, k) => { const L = Core.ABC[k], v = VOW.includes(L); b.disabled = asked.has(L) || !((phase === 'cons' && !v) || (phase === 'vowel' && v)); b.classList.toggle('good', asked.has(L) && key.includes(L)); });
                slots.forEach((s, k) => { if (isL(key[k]) && asked.has(key[k])) { s.textContent = chars[k].toUpperCase(); s.classList.add('open'); } });
            }
            function spin() {
                if (phase !== 'idle') return;
                phase = 'spin'; spins--; upd(); say('');
                const k = Math.floor(Math.random() * segs.length), ms = UI.calm() ? 50 : 3000;
                // La porción k queda centrada bajo la aguja, con un desvío que no sale de ella
                rot = Math.ceil(rot / 360) * 360 + 360 * 4 - k * step + (Math.random() - .5) * step * .7;
                wheel.style.transition = `transform ${ms}ms cubic-bezier(.12,.7,.14,1)`; wheel.style.transform = `rotate(${rot}deg)`; wheel.dataset.k = k;
                if (!UI.calm()) for (let n = 0; n < 16; n++) S.after(ms * Math.pow(n / 16, 2) * .9, Sound.tick);
                S.after(ms + 80, () => {
                    const s = segs[k];
                    if (typeof s === 'number') { value = s; phase = 'cons'; say(T('PorLetra', { n: s })); }
                    else { phase = 'idle'; if (s === 'Quiebra') cash = 0; else cash = Math.max(0, cash - 150); Sound.bad(); say(T(s === 'Quiebra' ? 'QuiebraMsg' : 'Pierdes'), 'bad'); dry(); }
                    upd();
                });
            }
            const dry = () => { if (spins <= 0) say(`${note.textContent} ${T('SinTiradas')}`, note.classList.contains('bad') ? 'bad' : ''); };
            function letter(L) {
                const v = phase === 'vowel';
                if ((phase !== 'cons' && !v) || asked.has(L)) return;
                asked.add(L);
                const n = key.filter(x => x === L).length;
                if (v) cash -= 100; else cash += value * n;
                phase = 'idle';
                if (n) { Sound.ok(); say(`${T('Hay', { n, x: L })}${v ? '' : `: +${value * n}`}`, 'good'); } else { Sound.bad(); say(T('NoHay', { x: L }), 'bad'); }
                upd();
                if (!hidden().length) return close(true, 0);
                dry();
            }
            function solve() {
                if (!input.value.trim() || phase === 'spin' || phase === 'over') return;
                // Aquí se compara con la palabra completa: una errata no resuelve el panel
                if (Core.check(input.value, { termino: t.termino }) === 'exacta') return close(true, 200 + hidden().length * 50);
                Sound.bad(); input.value = '';
                if (spins <= 0) return close(false);
                spins--; upd(); say(T('NoEsEso'), 'bad'); dry();
            }
            function close(ok, bonus = 0) {
                phase = 'over'; key.forEach(L => asked.add(L)); upd(); input.disabled = true; quit.hidden = true;
                S.record(t, ok, t.termino); i++;
                if (ok) { bank += cash + bonus; Sound.win(); } else Sound.bad();
                S.proceed(note, ok, ok ? T('Resuelto', { x: spaced(cash + bonus) }) : T('Era', { x: t.termino }), render);
            }
            S.paint(S.hud(S.cell(T('Panel'), `${i + 1}/${qs.length}`), cashC, spinC, S.cell(T('Total'), spaced(bank))),
                h('div', { class: 'ruleta' }, h('div', { class: 'wheel-box' }, h('i', { class: 'needle' }), wheel),
                    h('div', {}, h('p', { class: 'clue' }, t.def), h('div', { class: 'panel' }, slots), note, h('div', { class: 'fila' }, spinB, vowB), pad,
                        h('form', { class: 'answer line', onsubmit: e => { e.preventDefault(); solve(); } }, input, solveB), quit)));
            upd(); Voice.say(t.def);
        }
        render();
    }
},
// ---------- Parejas ----------
{
    id: 'parejas', color: 'cream',
    format: n => T('Puntos', { n: spaced(n) }),
    need: p => lack(p.terms.length, 4, 'FaltanTerminos'),
    play(S) {
        const pool = S.pick(S.pools.terms, 15), size = Math.min(5, pool.length), rounds = [];
        for (let k = 0; k + 4 <= pool.length && rounds.length < 3; k += size) if (pool.slice(k, k + size).length >= 4) rounds.push(pool.slice(k, k + size));
        let r = 0, fails = 0, secs = 0;
        const timed = S.ritmo !== 'libre', t0 = S.clock(1e6, c => { secs = Math.round(1e6 - c.left); const el = S.box.querySelector('.par-time b'); if (el) el.textContent = UI.clock(secs); }, () => {});
        function render() {
            if (r >= rounds.length) {
                t0.stop();
                const n = rounds.flat().length, score = Math.max(10, n * 100 - fails * 40 - (timed ? Math.round(secs * 4 / S.secs(1)) : 0));
                return S.end({ score, win: fails <= 1, label: T('Puntos', { n: spaced(score) }), sub: `${T('ParejasEn', { n, x: UI.clock(secs) })} · ${T('Fallos', { n: fails })}` });
            }
            const set = rounds[r], failed = new Set();
            let sel = null, left = set.length;
            const fC = S.cell(T('fallos'), fails), time = S.cell(T('Tiempo'), UI.clock(secs));
            time.classList.add('par-time');
            const mk = (t, side) => { const b = h('button', { class: 'tile ' + side, 'aria-pressed': 'false', onclick: () => tap({ t, side, b }) }, side === 'term' ? t.termino : t.def); return b; };
            function tap(x) {
                if (sel && sel.b === x.b) { x.b.setAttribute('aria-pressed', 'false'); sel = null; return; }
                if (!sel || sel.side === x.side) { if (sel) sel.b.setAttribute('aria-pressed', 'false'); sel = x; x.b.setAttribute('aria-pressed', 'true'); Sound.tick(); return; }
                const a = sel; sel = null;
                a.b.setAttribute('aria-pressed', 'false');
                if (a.t.id === x.t.id) {
                    [a.b, x.b].forEach(b => { b.disabled = true; b.classList.add('done'); }); Sound.ok(); UI.buzz(15);
                    if (!failed.has(x.t.id)) S.record(x.t, true, x.t.termino, true);
                    if (!--left) { r++; S.after(500, render); }
                } else {
                    fails++; fC.set(fails); Sound.bad(); UI.buzz(60);
                    // El fallo se apunta una vez al término que se estaba emparejando
                    const term = a.side === 'term' ? a.t : x.t;
                    if (!failed.has(term.id)) { failed.add(term.id); S.record(term, false, term.termino); }
                    [a.b, x.b].forEach(b => { b.classList.add('miss'); S.after(450, () => b.classList.remove('miss')); });
                }
            }
            S.paint(S.hud(S.cell(T('Ronda'), `${r + 1}/${rounds.length}`), time, fC),
                h('div', { class: 'pairs' }, h('div', {}, Core.shuffle(set).map(t => mk(t, 'term'))), h('div', {}, Core.shuffle(set).map(t => mk(t, 'def')))));
        }
        render();
    }
}
];
