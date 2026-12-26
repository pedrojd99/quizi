// Quizy, el robot. SVG con luz de estudio: foco principal arriba a la izquierda,
// contraluz a la derecha y sombra de contacto. Las capas se separan al mover el puntero.
let quizyN = 0;

const QUIZY_CARAS = {
    feliz: {
        ojos: '<g class="q-parpadeo"><rect x="66" y="82" width="17" height="27" rx="8.5"/><rect x="117" y="82" width="17" height="27" rx="8.5"/></g>',
        boca: '<path d="M88 117q12 11 24 0"/>'
    },
    animar: {
        ojos: '<g class="q-parpadeo"><rect x="66" y="82" width="17" height="27" rx="8.5"/></g><path class="q-trazo" d="M115 97q10.500-12 21 0"/>',
        boca: '<path d="M87 115q14 14 27 -1"/>'
    },
    celebrar: {
        ojos: '<path class="q-trazo" d="M63 100q11.500-19 23 0M114 100q11.500-19 23 0"/>',
        boca: '<path class="q-lleno" d="M84 111h32q-2 17-16 17t-16-17z"/>'
    },
    triste: {
        ojos: '<g class="q-parpadeo"><path class="q-ojo" d="M65 93q8-1 19-8v14a9.500 9.500 0 0 1-19 0zM135 93q-8-1-19-8v14a9.500 9.500 0 0 0 19 0z"/></g>',
        boca: '<path d="M90 122q10-8 20 0"/>'
    },
    pensar: {
        ojos: '<g class="q-mirada"><rect x="67" y="80" width="17" height="22" rx="8.5"/><rect x="118" y="80" width="17" height="22" rx="8.5"/></g>',
        boca: '<path d="M94 119h12"/>'
    }
};

function quizyBrazo(id, lado, pose) {
    const giro = { arriba: 126, saluda: 112, reposo: 14, caido: 5 }[pose];
    const espejo = lado === 'd' ? 'translate(200 0) scale(-1 1)' : '';
    return `<g transform="${espejo}"><g transform="rotate(${giro} 58 165)"><g class="q-brazo ${pose === 'saluda' ? 'q-saluda' : ''}">
        <rect x="46" y="158" width="23" height="45" rx="11.500" fill="url(#br${id})"/>
        <rect x="50" y="163" width="5" height="28" rx="2.500" fill="#fff" opacity=".38"/>
        <circle cx="57.500" cy="205" r="13" fill="url(#ma${id})"/>
        <ellipse cx="53" cy="200" rx="4.500" ry="3.500" fill="#fff" opacity=".8"/>
        <path d="M46 193q11.500 5 23 0" fill="none" stroke="#043b37" stroke-width="2" opacity=".45"/>
    </g></g></g>`;
}

function owlSVG(exp, w) {
    const id = 'q' + (++quizyN);
    const cara = QUIZY_CARAS[exp] || QUIZY_CARAS.feliz;
    const poses = {
        celebrar: ['arriba', 'arriba'], feliz: ['reposo', 'saluda'], animar: ['reposo', 'reposo'],
        triste: ['caido', 'caido'], pensar: ['reposo', 'reposo']
    }[exp] || ['reposo', 'reposo'];
    // Los brazos levantados pasan por delante de la cabeza
    const brazos = poses.map((p, i) => ({ svg: quizyBrazo(id, i ? 'd' : 'i', p), delante: p === 'arriba' || p === 'saluda' }));
    const rasgos = `${cara.ojos}<g class="q-trazo q-boca">${cara.boca}</g>`;

    return `<svg class="quizy quizy-${exp}" aria-hidden="true" focusable="false" viewBox="0 0 200 256" width="${w}" height="${Math.round(w * 1.28)}">
    <defs>
        <radialGradient id="ca${id}" cx=".32" cy=".18" r=".95"><stop offset="0" stop-color="#b8fff2"/><stop offset=".2" stop-color="#52dccb"/><stop offset=".5" stop-color="#17a698"/><stop offset=".78" stop-color="#0a756c"/><stop offset="1" stop-color="#04443f"/></radialGradient>
        <radialGradient id="cu${id}" cx=".33" cy=".2" r=".95"><stop offset="0" stop-color="#8ef4e5"/><stop offset=".28" stop-color="#2fc2b2"/><stop offset=".62" stop-color="#0c857b"/><stop offset="1" stop-color="#033b37"/></radialGradient>
        <linearGradient id="br${id}" x1="0" x2="1"><stop offset="0" stop-color="#5fe3d3"/><stop offset=".4" stop-color="#14a093"/><stop offset="1" stop-color="#04504a"/></linearGradient>
        <radialGradient id="ma${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#d5ebe8"/><stop offset="1" stop-color="#7da39e"/></radialGradient>
        <linearGradient id="bi${id}" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#d3e8e5"/><stop offset="1" stop-color="#76a19b"/></linearGradient>
        <radialGradient id="vi${id}" cx=".5" cy=".95" r="1"><stop offset="0" stop-color="#14645f"/><stop offset=".45" stop-color="#0a322f"/><stop offset="1" stop-color="#031412"/></radialGradient>
        <linearGradient id="re${id}" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity=".02"/></linearGradient>
        <linearGradient id="bs${id}" x1=".1" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#5a6f80"/><stop offset=".4" stop-color="#2c3b49"/><stop offset="1" stop-color="#121b24"/></linearGradient>
        <linearGradient id="bg${id}" x1="0" x2="1"><stop offset="0" stop-color="#3b4c5b"/><stop offset=".45" stop-color="#1b2631"/><stop offset="1" stop-color="#0a1016"/></linearGradient>
        <linearGradient id="or${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".5" stop-color="#ffc93d"/><stop offset="1" stop-color="#c47a06"/></linearGradient>
        <radialGradient id="so${id}"><stop offset="0" stop-color="#04201d" stop-opacity=".5"/><stop offset="1" stop-color="#04201d" stop-opacity="0"/></radialGradient>
        <filter id="b3${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
        <filter id="b7${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
        <clipPath id="cc${id}"><path d="M100 42c49 0 72 19 72 56s-23 55-72 55-72-18-72-55 23-56 72-56z"/></clipPath>
        <clipPath id="ck${id}"><path d="M100 146c30 0 43 16 43 45 0 28-16 43-43 43s-43-15-43-43c0-29 13-45 43-45z"/></clipPath>
        <clipPath id="cv${id}"><rect x="43" y="63" width="114" height="74" rx="33"/></clipPath>
    </defs>
    <ellipse class="q-sombra" cx="100" cy="245" rx="58" ry="9" fill="url(#so${id})"/>
    <g class="q-flota">
        <g><g fill="url(#bs${id})" stroke="#8fa9ba" stroke-opacity=".45"><rect x="67" y="222" width="29" height="20" rx="10"/><rect x="104" y="222" width="29" height="20" rx="10"/></g>
            <path d="M74 227q6-2 13 0M111 227q6-2 13 0" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".35" fill="none"/></g>
        ${brazos.filter(b => !b.delante).map(b => b.svg).join('')}
        <g clip-path="url(#ck${id})">
            <rect x="50" y="140" width="100" height="100" fill="url(#cu${id})"/>
            <ellipse cx="100" cy="150" rx="44" ry="17" fill="#022e2a" opacity=".75" filter="url(#b7${id})"/>
            <path d="M139 172q8 40-26 60" fill="none" stroke="#a9fff2" stroke-width="5" opacity=".55" filter="url(#b3${id})"/>
            <ellipse cx="73" cy="186" rx="7" ry="17" fill="#fff" opacity=".5" transform="rotate(12 73 186)" filter="url(#b3${id})"/>
        </g>
        <g class="q-pecho">
            <rect x="69" y="183" width="62" height="29" rx="14.500" fill="#032e2b" opacity=".55"/>
            <rect x="70" y="185" width="60" height="27" rx="13.500" fill="url(#bi${id})"/>
            <g fill="#fff" stroke="#cf5a76" stroke-width="2.200"><circle cx="83" cy="198.500" r="6"/><circle cx="117" cy="198.500" r="6"/></g>
            <circle cx="100" cy="198.500" r="7" fill="#14312e"/><circle cx="98" cy="196" r="1.900" fill="#fff" opacity=".75"/>
        </g>
        <g class="q-cabeza">
            <g><rect x="14" y="80" width="26" height="42" rx="12" fill="url(#bi${id})"/><rect x="160" y="80" width="26" height="42" rx="12" fill="url(#bi${id})"/>
                <rect x="18" y="87" width="4" height="22" rx="2" fill="#fff" opacity=".9"/><path d="M181 88v26" stroke="#4e7a74" stroke-width="3" stroke-linecap="round" opacity=".5"/></g>
            <g clip-path="url(#cc${id})">
                <rect x="24" y="38" width="152" height="118" fill="url(#ca${id})"/>
                <ellipse cx="104" cy="158" rx="66" ry="16" fill="#02332f" opacity=".7" filter="url(#b7${id})"/>
                <path d="M165 78q10 44-34 68" fill="none" stroke="#b6fff4" stroke-width="6" opacity=".65" filter="url(#b3${id})"/>
                <ellipse cx="62" cy="58" rx="27" ry="8" fill="#fff" opacity=".75" transform="rotate(-20 62 58)" filter="url(#b3${id})"/>
                <ellipse cx="104" cy="51" rx="52" ry="8" fill="#022e2a" opacity=".5" filter="url(#b3${id})"/>
            </g>
            <g class="q-visera">
                <rect x="39" y="59" width="122" height="82" rx="37" fill="#033a36" opacity=".6"/>
                <rect x="40" y="60" width="120" height="80" rx="36" fill="url(#bi${id})"/>
                <rect x="43" y="63" width="114" height="74" rx="33" fill="url(#vi${id})"/>
                <g clip-path="url(#cv${id})">
                    <g class="q-cara">
                        <g opacity=".75" filter="url(#b3${id})">${rasgos}</g>${rasgos}
                        <g fill="#ff8fa9" opacity=".6" filter="url(#b3${id})"><ellipse cx="59" cy="115" rx="8" ry="4.500"/><ellipse cx="141" cy="115" rx="8" ry="4.500"/></g>
                        ${exp === 'triste' ? '<path class="q-lagrima" d="M130 111q6 8 0 11.500q-6-3.500 0-11.500z"/>' : ''}
                    </g>
                    <path class="q-reflejo" d="M36 58h74q-34 14-46 52l-28 14z" fill="url(#re${id})"/>
                </g>
            </g>
            <g class="q-birrete">
                <path d="M61 34v17q39 15 78 0V34z" fill="url(#bg${id})"/>
                <path d="M100 5l68 23q3 1.500 0 3l-68 23-68-23q-3-1.500 0-3z" fill="#070c11" transform="translate(0 4)"/>
                <path d="M100 5l68 23q3 1.500 0 3l-68 23-68-23q-3-1.500 0-3z" fill="url(#bs${id})" stroke="#8fa9ba" stroke-opacity=".45"/>
                <path d="M100 7L36 28.500" stroke="#c4d6e2" stroke-width="1.600" stroke-linecap="round" opacity=".7"/>
                <ellipse cx="100" cy="29" rx="6" ry="3.500" fill="url(#or${id})"/>
                <g class="q-borla"><path d="M100 29q34 1 51 9v17" fill="none" stroke="url(#or${id})" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="151" cy="56" r="4.500" fill="url(#or${id})"/><path d="M147.500 59h7l2.500 17q-6 3-12 0z" fill="url(#or${id})"/>
                    <path d="M149.500 63l-1 13M153 63l1 13" stroke="#a86404" stroke-width="1" opacity=".6"/></g>
            </g>
        </g>
        ${brazos.filter(b => b.delante).map(b => b.svg).join('')}
        ${exp === 'celebrar' ? `<g class="q-chispas" fill="url(#or${id})"><path d="M20 38l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M182 58l2.200 6 6 2.200-6 2.200-2.200 6-2.200-6-6-2.200 6-2.200z"/><circle cx="36" cy="22" r="3"/><circle cx="178" cy="40" r="2.600"/></g>` : ''}
    </g></svg>`;
}

// La cabeza y la mirada siguen al puntero; cada capa se desplaza distinto y da profundidad
if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
    let pendiente = false;
    addEventListener('pointermove', ev => {
        if (pendiente) return;
        pendiente = true;
        requestAnimationFrame(() => {
            pendiente = false;
            document.querySelectorAll('.quizy').forEach(q => {
                const r = q.getBoundingClientRect();
                const lim = v => Math.max(-1, Math.min(1, v)).toFixed(3);
                q.style.setProperty('--mx', lim((ev.clientX - r.left - r.width / 2) / 320));
                q.style.setProperty('--my', lim((ev.clientY - r.top - r.height * 0.4) / 320));
            });
        });
    }, { passive: true });
}
