// Dibujos de los juegos (rotuladores sobre papel), sonido sintetizado y voz.
const Art = (() => {
    const INK = '#14312e', BLANCO = '#fff', GRIS = '#bfd0cc', LINEA = 'var(--tinta)', PAPEL = 'var(--papel)';
    const YEL = '#ffd84d', RED = '#ff7d6b', BLUE = '#86aef2', PINK = '#f59bb4', AQUA = '#66cdbd', LIME = '#bfdc5a', ORA = '#ffad5c', SKY = '#97d3f0';
    const polar = (cx, cy, r, g) => { const a = (g - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)].map(n => +n.toFixed(2)); };
    const wedge = (cx, cy, r, a0, a1) => { const [x0, y0] = polar(cx, cy, r, a0), [x1, y1] = polar(cx, cy, r, a1); return `M${cx} ${cy}L${x0} ${y0}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}Z`; };
    const svg = (caja, cuerpo, clase) => `<svg viewBox="${caja}" class="${clase || ''}" aria-hidden="true" focusable="false">${cuerpo}</svg>`;
    const trazo = `stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"`;

    // Van siempre sobre el color del juego, así que usan tinta fija y no la del tema
    const escenas = {
        // Las burbujas de la hoja de examen, rellenándose una a una
        rosco: () => Array.from({ length: 14 }, (_, i) => { const [x, y] = polar(60, 40, 30, i * 360 / 14); return `<circle class="e-burbuja" style="animation-delay:${(i * 0.16).toFixed(2)}s" cx="${x}" cy="${y}" r="5" fill="${BLANCO}" ${trazo}/>`; }).join('')
            + `<text x="60" y="49.500" text-anchor="middle" class="svgd" font-size="28" fill="${INK}">A</text>`,
        escalera: () => [0, 1, 2, 3, 4].map(i => `<rect class="e-peldano" style="animation-delay:${i * 0.28}s" x="${13 + i * 19}" y="${58 - i * 11}" width="19" height="${24 + i * 11}" fill="${BLANCO}" ${trazo}/>`).join('') + `<circle class="e-salto" cx="22.500" cy="50" r="6" fill="${INK}"/>`,
        swipe: () => `<rect x="42" y="18" width="36" height="48" rx="5" fill="${INK}"/><g class="e-vaiven"><rect x="42" y="14" width="36" height="48" rx="5" fill="${BLANCO}" ${trazo}/><path d="M52 38l6 7 11-13" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M24 34l-8 6 8 6M96 34l8 6-8 6" fill="none" ${trazo}/>`,
        bomba: () => `<path d="M66 26c4-14 18-14 24-6" fill="none" ${trazo}/><path class="e-chispa" d="M91 10l2 6 6-2-3 6 5 4-6 1 0 6-5-4-5 3 2-6-5-3 6-1z" fill="${YEL}" stroke="${INK}" stroke-width="1.500" stroke-linejoin="round"/><circle cx="54" cy="46" r="25" fill="${INK}"/><rect x="58" y="19" width="14" height="10" rx="2" transform="rotate(24 65 24)" fill="${INK}"/><path d="M40 40a17 17 0 0 1 9-10" fill="none" stroke="${BLANCO}" stroke-width="4" stroke-linecap="round"/>`,
        pista: () => [0, 1, 2, 3].map(i => `<rect class="e-destapa" style="animation-delay:${i * 0.5}s" x="20" y="${13 + i * 14}" width="${[34, 80, 52, 66][i]}" height="9" rx="4.500" fill="${i === 1 ? YEL : BLANCO}"/>`).join('') + `<g class="e-lupa"><circle cx="78" cy="40" r="14" fill="#ffffff66" stroke="${INK}" stroke-width="5"/><path d="M88 51l11 12" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>`,
        quesitos: () => [BLANCO, RED, BLANCO, YEL, BLANCO, AQUA].map((c, i) => `<path class="e-porcion" style="animation-delay:${i * 0.3}s" d="${wedge(60, 40, 32, i * 60, i * 60 + 60)}" fill="${c}" ${trazo}/>`).join('') + `<circle cx="60" cy="40" r="6" fill="${INK}"/>`,
        globos: () => `<g class="e-flota"><path d="M44 34l14 20M60 30v24M76 34L62 54" fill="none" stroke="${INK}" stroke-width="1.500"/>${[[44, 24, RED], [76, 24, YEL], [60, 17, BLANCO]].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="13" fill="${c}" ${trazo}/>`).join('')}<g transform="translate(49 50)">${owlSVG('feliz', 22)}</g></g>`,
        ruleta: () => `<g class="e-gira">${[BLANCO, INK, BLANCO, RED, BLANCO, INK, BLANCO, YEL].map((c, i) => `<path d="${wedge(60, 43, 30, i * 45, i * 45 + 45)}" fill="${c}" ${trazo}/>`).join('')}</g><circle cx="60" cy="43" r="6" fill="${INK}"/><path d="M52 3h16l-8 15z" fill="${INK}" stroke="${BLANCO}" stroke-width="1.500"/>`,
        parejas: () => [[27, 8], [65, 8], [27, 43], [65, 43]].map(([x, y], i) => { const par = i === 0 || i === 3; return `<g class="${par ? 'e-voltea' : ''}"><rect x="${x}" y="${y}" width="28" height="29" rx="5" fill="${par ? BLANCO : INK}" ${trazo}/>${par ? `<circle cx="${x + 14}" cy="${y + 14.5}" r="6.500" fill="${INK}"/>` : ''}</g>`; }).join('')
    };
    return { escena: id => svg('0 0 120 80', escenas[id](), 'escena'), polar, wedge, svg, colors: { INK, BLANCO, GRIS, LINEA, PAPEL, YEL, RED, AQUA, BLUE, PINK, LIME, ORA, SKY } };
})();

const Sound = (() => {
    let ctx = null;
    function tono(freq, dur, tipo, vol, espera, hasta) {
        if (datos.prefs().jSonido === false) return;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        ctx = ctx || new AC();
        if (ctx.state === 'suspended') ctx.resume();
        const d = dur || 0.12, i = ctx.currentTime + (espera || 0), o = ctx.createOscillator(), g = ctx.createGain();
        o.type = tipo || 'triangle';
        o.frequency.setValueAtTime(freq, i);
        if (hasta) o.frequency.exponentialRampToValueAtTime(hasta, i + d);
        g.gain.setValueAtTime(vol || 0.1, i);
        g.gain.exponentialRampToValueAtTime(0.0001, i + d);
        o.connect(g).connect(ctx.destination);
        o.start(i);
        o.stop(i + d);
    }
    return {
        ok() { tono(660, 0.09); tono(990, 0.16, 'triangle', 0.1, 0.08); },
        bad() { tono(190, 0.28, 'sawtooth', 0.05, 0, 90); },
        tick() { tono(1200, 0.03, 'square', 0.02); },
        pass() { tono(440, 0.08); tono(330, 0.1, 'triangle', 0.08, 0.07); },
        pop() { tono(900, 0.07, 'triangle', 0.12, 0, 200); },
        boom() { tono(120, 0.6, 'sawtooth', 0.12, 0, 30); },
        start() { [392, 523, 659].forEach((f, i) => tono(f, 0.1, 'triangle', 0.09, i * 0.09)); },
        win() { [523, 659, 784, 1047].forEach((f, i) => tono(f, 0.18, 'triangle', 0.1, i * 0.11)); }
    };
})();

const Voice = {
    available: 'speechSynthesis' in window,
    idioma: 'es-ES',
    say(txt) {
        if (!Voice.available || !datos.prefs().jVoz) return;
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(txt.replace(/_+/g, ' … '));
        u.lang = Voice.idioma;
        speechSynthesis.speak(u);
    },
    stop() { if (Voice.available) speechSynthesis.cancel(); }
};
