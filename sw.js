const CACHE = 'quizy-v5';
const APP = [
    './', 'index.html', 'manifest.json', 'css/app.css', 'css/juegos.css',
    'js/i18n.js', 'js/motor.js', 'js/datos.js', 'js/fuentes.js', 'js/mascota.js', 'js/ejemplo.js', 'js/estudio.js', 'js/app.js',
    'js/historia/base.js', 'js/historia/agrupacion1.js', 'js/historia/agrupacion2.js', 'js/historia/agrupacion3a.js', 'js/historia/agrupacion3b.js', 'js/historia/documentos.js',
    'js/juegos/textos.js', 'js/juegos/nucleo.js', 'js/juegos/arte.js', 'js/juegos/escenario.js', 'js/juegos/juegos.js', 'js/juegos/sala.js',
    'fonts/gabarito.woff2', 'fonts/atkinson-400.woff2', 'fonts/atkinson-700.woff2',
    'vendor/pdf.min.js', 'vendor/pdf.worker.min.js', 'vendor/mammoth.min.js', 'vendor/jszip.min.js',
    'icon-180.png', 'icon-192.png', 'icon-512.png'
];

self.addEventListener('install', e => {
    // Sin caché HTTP, para no mezclar archivos de versiones distintas
    e.waitUntil(caches.open(CACHE)
        .then(c => c.addAll(APP.map(u => new Request(u, { cache: 'reload' }))))
        .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
    e.waitUntil(caches.keys()
        .then(ks => Promise.all(ks.filter(k => k.startsWith('quizy-') && k !== CACHE).map(k => caches.delete(k))))
        .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
    const url = new URL(e.request.url);
    if (e.request.method !== 'GET' || url.origin !== location.origin) return;
    const guardada = () => caches.match(e.request, { ignoreSearch: true });
    const red = () => fetch(e.request).then(r => {
        if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copia))); }
        return r;
    });
    // Librerías y fuentes no cambian; el resto va primero a la red para recibir actualizaciones
    const fija = /\/(vendor|fonts)\//.test(url.pathname);
    e.respondWith(fija
        ? guardada().then(r => r || red())
        : red().catch(() => guardada().then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
