// Lectura de documentos en el navegador y llamadas a la IA
const PROXY_URL = 'https://gemini-proxy.pedrojimenezdiaz.workers.dev/';

const librerias = {};
function cargarLibreria(ruta) {
    if (!librerias[ruta]) {
        librerias[ruta] = new Promise((resolver, rechazar) => {
            const s = document.createElement('script');
            s.src = ruta;
            s.onload = resolver;
            s.onerror = () => { delete librerias[ruta]; s.remove(); rechazar(new Error(t('errLibreria'))); };
            document.head.appendChild(s);
        });
    }
    return librerias[ruta];
}

async function leerArchivo(file) {
    const nombre = file.name.toLowerCase();
    if (file.type.startsWith('image/')) return { tipo: 'imagen', nombre: file.name, ...(await prepararImagen(file)) };
    let contenido;
    if (/\.(txt|md)$/.test(nombre) || file.type === 'text/plain') contenido = await file.text();
    else if (nombre.endsWith('.pdf') || file.type === 'application/pdf') contenido = await textoPdf(file);
    else if (nombre.endsWith('.docx')) contenido = await textoDocx(file);
    else if (nombre.endsWith('.pptx')) contenido = await textoPptx(file);
    else if (/\.(doc|ppt)$/.test(nombre)) throw new Error(t('errAntiguo'));
    else throw new Error(t('errFormato'));
    if (contenido.trim().length < 30) throw new Error(t(nombre.endsWith('.pdf') ? 'errEscaneado' : 'errVacio'));
    return { tipo: 'texto', nombre: file.name, contenido: contenido.trim() };
}

async function textoPdf(file) {
    await cargarLibreria('vendor/pdf.min.js');
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'vendor/pdf.worker.min.js';
    // isEvalSupported: false evita que un PDF manipulado ejecute código (CVE-2024-4367)
    const pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer(), isEvalSupported: false }).promise;
    const paginas = [];
    for (let i = 1; i <= pdf.numPages; i++) {
        const contenido = await (await pdf.getPage(i)).getTextContent();
        paginas.push(contenido.items.map(x => x.str + (x.hasEOL ? '\n' : '')).join(''));
    }
    pdf.destroy();
    return paginas.join('\n\n');
}

async function textoDocx(file) {
    await cargarLibreria('vendor/mammoth.min.js');
    return (await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() })).value;
}

async function textoPptx(file) {
    await cargarLibreria('vendor/jszip.min.js');
    const zip = await JSZip.loadAsync(await file.arrayBuffer());
    const num = n => parseInt(n.match(/\d+/)[0]);
    const nombres = Object.keys(zip.files).filter(n => /^ppt\/slides\/slide\d+\.xml$/.test(n)).sort((a, b) => num(a) - num(b));
    const diapositivas = [];
    for (const n of nombres) {
        const xml = new DOMParser().parseFromString(await zip.files[n].async('text'), 'application/xml');
        const parrafos = [...xml.getElementsByTagNameNS('*', 'p')]
            .map(p => [...p.getElementsByTagNameNS('*', 't')].map(x => x.textContent).join('')).filter(x => x.trim());
        diapositivas.push(parrafos.join('\n'));
    }
    return diapositivas.join('\n\n');
}

// Las fotos de móvil pesan demasiado para la API: se reducen en vez de rechazarlas
async function prepararImagen(file) {
    const LADO = 2000;
    let mapa;
    try { mapa = await createImageBitmap(file); } catch (e) { throw new Error(t('errImagen')); }
    const escala = Math.min(1, LADO / Math.max(mapa.width, mapa.height));
    const lienzo = document.createElement('canvas');
    lienzo.width = Math.round(mapa.width * escala);
    lienzo.height = Math.round(mapa.height * escala);
    const ctx = lienzo.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, lienzo.width, lienzo.height);
    ctx.drawImage(mapa, 0, 0, lienzo.width, lienzo.height);
    mapa.close();
    return { contenido: lienzo.toDataURL('image/jpeg', 0.85), mimeType: 'image/jpeg' };
}

function leerEntradaTexto(valor) {
    const v = valor.trim();
    if (!v) return null;
    if (/^(https?:\/\/|www\.)\S+$/i.test(v) || /^(youtu\.be|(m\.)?youtube\.com)\/\S+$/i.test(v)) {
        try {
            const url = new URL(/^https?:/i.test(v) ? v : 'https://' + v);
            const yt = /(^|\.)(youtube\.com|youtu\.be)$/.test(url.hostname);
            return { tipo: 'url', yt, nombre: yt ? 'YouTube' : url.hostname.replace(/^www\./, ''), contenido: url.href };
        } catch (e) { /* no es una URL: se trata como texto */ }
    }
    return { tipo: 'texto', nombre: v.replace(/\s+/g, ' ').slice(0, 45), contenido: v };
}

async function pedirIA(cuerpo, senal) {
    if (!navigator.onLine) throw new Error(t('errSinRed'));
    let resp;
    try {
        resp = await fetch(PROXY_URL, {
            method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo), signal: senal
        });
    } catch (e) {
        if (e.name === 'AbortError') throw e;
        throw new Error(t('errSinRed'));
    }
    if (!resp.ok) {
        console.error('Quizy IA', resp.status, await resp.text().catch(() => ''));
        throw new Error(t(resp.status === 429 ? 'errLimite' : resp.status === 413 ? 'errGrande' : 'errServicio') + ' (' + resp.status + ')');
    }
    const data = await resp.json();
    const parte = data.candidates && data.candidates[0] && data.candidates[0].content
        && data.candidates[0].content.parts && data.candidates[0].content.parts[0];
    return (parte && parte.text) || data.explicacion || '';
}

async function generarPreguntas(fuentes, opciones, senal) {
    const cuerpo = Object.assign({}, opciones);
    const textos = fuentes.filter(f => f.tipo === 'texto').map(f => f.contenido).join('\n\n---\n\n');
    const urls = fuentes.filter(f => f.tipo === 'url').map(f => f.contenido);
    const imagenes = fuentes.filter(f => f.tipo === 'imagen').map(f => ({ data: f.contenido, mimeType: f.mimeType }));
    if (textos) cuerpo.texto = textos;
    if (urls.length) cuerpo.urls = urls;
    if (imagenes.length) cuerpo.imagenes = imagenes;

    let crudo;
    try { crudo = JSON.parse(await pedirIA(cuerpo, senal)); }
    catch (e) { if (e instanceof SyntaxError) throw new Error(t('errRespuesta')); throw e; }
    const r = adaptarRespuestaIA(crudo);
    if (!r.preguntas.length) throw new Error(t('errRespuesta'));
    return r;
}

async function reformular(p, respuestaUsuario, respuestaCorrecta, idioma) {
    const crudo = await pedirIA({
        tipo: 'reformular', enunciado: p.enunciado, respuestaUsuario, respuestaCorrecta,
        explicacionOriginal: p.explicacion, idioma
    });
    try { return JSON.parse(crudo).explicacion || crudo; } catch (e) { return crudo; }
}

// ---------- Compartir ----------
async function transformar(bytes, flujo) {
    return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(flujo)).arrayBuffer());
}
async function aEnlace(proyecto) {
    const json = JSON.stringify({ nombre: proyecto.nombre, preguntas: proyecto.preguntas.map(p => Object.assign({}, p, { referencia: undefined, id: undefined })) });
    const bytes = await transformar(new TextEncoder().encode(json), new CompressionStream('deflate-raw'));
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return location.origin + location.pathname + '#t=' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
async function desdeEnlace(hash) {
    const m = hash.match(/^#(t|test)=(.+)$/);
    if (!m) return null;
    const bin = atob(decodeURIComponent(m[2]).replace(/-/g, '+').replace(/_/g, '/'));
    let bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
    if (m[1] === 't') bytes = await transformar(bytes, new DecompressionStream('deflate-raw'));
    return JSON.parse(new TextDecoder().decode(bytes));
}
