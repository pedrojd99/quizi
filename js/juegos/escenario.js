// Ciclo de vida de una partida: presentación, marcador, preguntas de opciones, relojes y final.
const T = (clave, vars) => t(TXT['j' + clave] ? 'j' + clave : clave, vars);

function h(tag, props, ...hijos) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
        if (k.startsWith('aria-') && v != null) { el.setAttribute(k, v); continue; }
        if (v == null || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'html') el.innerHTML = v; // solo dibujos propios, nunca texto de las preguntas
        else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
        else if (k === 'style') el.style.cssText = v;
        else el.setAttribute(k, v === true ? '' : v);
    }
    el.append(...hijos.flat(Infinity).filter(x => x != null && x !== false && x !== ''));
    return el;
}

const UI = {
    calm: () => matchMedia('(prefers-reduced-motion: reduce)').matches,
    buzz(p) { if (navigator.vibrate) navigator.vibrate(p); },
    clock: s => (s === Infinity ? '∞' : `${Math.floor(Math.ceil(s) / 60)}:${String(Math.ceil(s) % 60).padStart(2, '0')}`),
    confetti() {
        if (UI.calm()) return;
        const c = Art.colors, colores = [c.YEL, c.RED, c.AQUA, c.BLUE, c.PINK, c.LIME];
        const caja = h('div', { class: 'confeti', 'aria-hidden': 'true' }, Array.from({ length: 60 }, (_, i) =>
            h('i', { style: `left:${Math.random() * 100}%;background:${colores[i % 6]};border-radius:${i % 3 ? '2px' : '50%'};animation-duration:${1.7 + Math.random() * 1.7}s;animation-delay:${Math.random() * 0.5}s;--dx:${Math.round(Math.random() * 160 - 80)}px` })));
        document.body.append(caja);
        setTimeout(() => caja.remove(), 4200);
    }
};

// Todo temporizador o escucha de una partida pasa por aquí: al salir muere con ella
class Stage {
    // fuente: { clave, pid, preguntas, conceptos }. fin: { otraVez, repasar, otros }
    constructor(box, game, fuente, fin) {
        Object.assign(this, { box, game, fuente, fin, alive: true, log: [], kills: [] });
        this.pools = Core.pools(fuente.preguntas, fuente.conceptos);
        this.antes = this.dominio();
        this.ritmo = datos.prefs().jRitmo || 'normal';
    }
    dominio() { return estadoProyecto(this.fuente, datos.srs(this.fuente.pid), hoy()).dominio; }
    destroy() { this.alive = false; this.limpiar(); }
    limpiar() { this.kills.forEach(f => f()); this.kills = []; Voice.stop(); }
    after(ms, fn) { const id = setTimeout(() => { if (this.alive) fn(); }, ms); this.kills.push(() => clearTimeout(id)); }
    on(destino, ev, fn) { destino.addEventListener(ev, fn); const off = () => destino.removeEventListener(ev, fn); this.kills.push(off); return off; }
    paint(...nodos) { this.box.replaceChildren(...nodos.flat().filter(Boolean)); }
    pick(lista, n) { return Core.pick(lista, datos.srs(this.fuente.pid), n, hoy()); }

    // El reloj se para con la pestaña oculta
    secs(s) { return { normal: s, relajado: s * 2, libre: Infinity }[this.ritmo]; }
    clock(total, alPasar, alAcabar) {
        let ultimo = performance.now();
        const c = { left: total, total, running: true, pause() { c.running = false; }, resume() { c.running = true; ultimo = performance.now(); }, stop() { clearInterval(id); c.running = false; } };
        const id = setInterval(() => {
            const ahora = performance.now(), d = ahora - ultimo;
            ultimo = ahora;
            if (!c.running || document.hidden || total === Infinity) return;
            c.left = Math.max(0, c.left - Math.min(d, 400) / 1000);
            alPasar(c);
            if (c.left <= 0) { c.stop(); alAcabar(); }
        }, 100);
        this.kills.push(() => clearInterval(id));
        alPasar(c);
        return c;
    }

    // `suave`: acertar pudo ser suerte (50 % o emparejar por descarte). El fallo cuenta; el acierto no sube de caja.
    record(item, ok, respuesta, suave) {
        if (item.libre || (ok && suave)) datos.contarHoy();
        else datos.registrar(this.fuente.pid, item.id, ok);
        this.log.push({ id: item.id, ok, libre: item.libre, q: item.texto || item.def, a: respuesta, exp: item.exp });
    }

    intro() {
        const g = this.game, mejor = datos.record(this.fuente.clave, g.id, this.ritmo);
        const modos = g.modes ? g.modes(this) : [{ id: '', name: T('Jugar') }];
        this.paint(h('div', { class: 'intro' },
            h('div', { class: 'lamina', html: Art.escena(g.id) }),
            h('p', { class: 'intro-regla' }, T(g.id + 'Regla')),
            mejor !== undefined && h('p', { class: 'meta' }, T('TuRecord', { x: g.format(mejor) })),
            h('div', { class: 'pila' }, modos.map((m, i) => [
                h('button', { type: 'button', class: i ? 'btn-sec' : 'btn', disabled: !!m.off, onclick: () => { Sound.start(); g.play(this, m.id); } }, m.name),
                m.off && h('p', { class: 'meta' }, m.off)]))));
        this.box.querySelector('.btn').focus({ preventScroll: true });
    }

    hud(...celdas) { return h('div', { class: 'hud' }, celdas); }
    cell(nombre, valor) { const b = h('b', {}, valor); const el = h('span', { class: 'cell' }, h('small', {}, nombre), b); el.set = v => { b.textContent = v; }; return el; }
    lives(n, max) {
        return h('span', { class: 'lives', role: 'img', 'aria-label': T('Vidas', { a: n, b: max }), html: Array.from({ length: max }, (_, i) =>
            `<svg viewBox="0 0 24 24" class="${i < n ? '' : 'off'}"><path d="M12 20S4 15 4 9.300C4 6.400 6.200 5 8.200 5 10 5 11.300 6 12 7.400 12.700 6 14 5 15.800 5 17.800 5 20 6.400 20 9.300 20 15 12 20 12 20z"/></svg>`).join('') });
    }

    // Pregunta de opciones, con las burbujas de los tests. onAnswer(ok) se llama una sola vez.
    choice(q, { onAnswer, wires }) {
        const orden = Core.shuffle(q.ops.map((_, i) => i));
        const right = orden.indexOf(q.ok);
        let done = false;
        const buttons = orden.map((o, pos) => h('button', { type: 'button', class: 'opcion' + (wires ? ' cable w' + pos : ''), onclick: () => answer(pos) },
            h('span', { class: 'burbuja' }, 'ABCD'[pos]), h('span', { class: 'ot' }, q.ops[o])));
        const marcar = (pos, clase, signo) => { buttons[pos].classList.add(clase); buttons[pos].firstChild.textContent = signo; };
        const note = h('div', { class: 'note', 'aria-live': 'polite' });
        const reveal = () => { done = true; off(); buttons.forEach(b => { b.disabled = true; }); marcar(right, 'bien', '✓'); };
        const answer = pos => {
            if (done || buttons[pos].disabled) return;
            const ok = pos === right;
            reveal();
            if (ok) { UI.buzz(15); Sound.ok(); } else { marcar(pos, 'mal', '✕'); UI.buzz([40, 30, 80]); Sound.bad(); }
            this.record(q, ok, q.ops[q.ok]);
            onAnswer(ok);
        };
        const off = this.on(window, 'keydown', e => {
            if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || $('dialog[open]')) return;
            const i = 'abcd'.indexOf(e.key.toLowerCase()), n = '1234'.indexOf(e.key), p = i >= 0 ? i : n;
            if (p >= 0 && buttons[p]) answer(p);
        });
        return {
            el: h('div', { class: 'ask' }, h('p', { class: 'meta' }, q.tema), h('h2', { class: 'q' }, q.texto), h('div', { class: 'opciones' }, buttons), note),
            buttons, right, note,
            get done() { return done; },
            timeout: () => { if (done) return; reveal(); Sound.bad(); this.record(q, false, q.ops[q.ok]); onAnswer(false); },
            fifty: () => { Core.shuffle(buttons.map((_, p) => p).filter(p => p !== right)).slice(0, Math.max(0, buttons.length - 2)).forEach(p => { buttons[p].disabled = true; buttons[p].classList.add('fuera'); }); }
        };
    }

    // Tras un fallo se espera a que se lea la explicación; tras un acierto se sigue solo
    proceed(note, ok, texto, seguir, etiqueta) {
        note.className = 'note ' + (ok ? 'good' : 'bad');
        if (ok) { note.replaceChildren(texto); this.after(850, seguir); return; }
        let ido = false;
        const b = h('button', { type: 'button', class: 'btn', onclick: () => { if (!ido) { ido = true; seguir(); } } }, etiqueta || t('siguiente'));
        note.replaceChildren(h('p', {}, texto), b);
        this.after(250, () => b.focus());
    }

    end({ score, label, sub, win, keep = true, review = true }) {
        if (!this.alive) return;
        const g = this.game;
        const record = keep && datos.anotarRecord(this.fuente.clave, g.id, this.ritmo, score);
        const ahora = this.dominio();
        const fallos = Core.unique(this.log.filter(x => !x.ok));
        const repasables = fallos.filter(x => !x.libre);
        const bien = win || record;
        this.limpiar();
        if (bien) { UI.confetti(); Sound.win(); }
        const compartir = async () => {
            const text = T('CompartirTexto', { x: label, y: T(g.id + 'Nombre') });
            try { if (navigator.share) await navigator.share({ title: 'Quizy', text }); else { await navigator.clipboard.writeText(text); avisar(T('Copiado')); } }
            catch (e) { if (e.name !== 'AbortError') avisar(text); }
        };
        this.paint(h('div', { class: 'end' },
            h('div', { class: 'lamina robot', html: owlSVG(bien ? 'celebrar' : fallos.length > this.log.length / 2 ? 'triste' : 'animar', 128) }),
            record && h('p', { class: 'sello' }, T('NuevoRecord')),
            h('h2', { class: 'end-score', tabindex: '-1' }, label),
            h('p', { class: 'meta' }, sub),
            review && h('p', { class: 'meta' }, `${t('dominio')}: ${ahora}%`, ahora > this.antes && h('b', { class: 'solucion' }, ` (+${ahora - this.antes})`)),
            h('div', { class: 'pila' },
                h('button', { type: 'button', class: 'btn', onclick: this.fin.otraVez }, T('OtraVez')),
                review && repasables.length > 0 && h('button', { type: 'button', class: 'btn-sec', onclick: () => this.fin.repasar(repasables.map(x => x.id)) }, T('RepasarFallos', { n: repasables.length })),
                h('div', { class: 'fila' }, h('button', { type: 'button', class: 'btn-sec', onclick: this.fin.otros }, T('OtrosJuegos')), h('button', { type: 'button', class: 'btn-sec', onclick: compartir }, T('Compartir'))))),
        review && fallos.length > 0 && h('section', { class: 'fallados' }, h('h3', {}, T('LoFallado')),
            h('ul', {}, fallos.map(m => h('li', {}, h('p', {}, m.q), h('b', { class: 'solucion' }, m.a), m.exp && h('small', {}, m.exp))))));
        this.box.querySelector('.end-score').focus({ preventScroll: true });
        scrollTo(0, 0);
    }
}
