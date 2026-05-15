const CACHE = 'quizy-v1';
const APP_FILES = ['./index.html', './manifest.json'];

// Instalar: cachear el HTML principal
self.addEventListener('install', function(e) {
    e.waitUntil(
        caches.open(CACHE).then(function(cache) {
            return cache.addAll(APP_FILES).catch(function() {});
        })
    );
    self.skipWaiting();
});

// Activar: limpiar cachés antiguas
self.addEventListener('activate', function(e) {
    e.waitUntil(
        caches.keys().then(function(keys) {
            return Promise.all(
                keys.filter(function(k) { return k !== CACHE; })
                    .map(function(k) { return caches.delete(k); })
            );
        }).then(function() { return self.clients.claim(); })
    );
});

// Fetch: network-first para API y CDN, cache-first para el resto
self.addEventListener('fetch', function(e) {
    var url = e.request.url;

    // Siempre red para llamadas a la IA y recursos CDN que cambian
    if (url.includes('workers.dev') || url.includes('mistral.ai') ||
        url.includes('flagcdn.com') || url.includes('cdnjs.cloudflare.com') ||
        url.includes('mammoth') || url.includes('jszip')) {
        e.respondWith(
            fetch(e.request).catch(function() {
                return caches.match(e.request);
            })
        );
        return;
    }

    // Cache-first para el resto (HTML, assets locales)
    e.respondWith(
        caches.match(e.request).then(function(cached) {
            if (cached) return cached;
            return fetch(e.request).then(function(response) {
                if (response && response.status === 200 && response.type !== 'opaque') {
                    var clone = response.clone();
                    caches.open(CACHE).then(function(cache) {
                        cache.put(e.request, clone);
                    });
                }
                return response;
            });
        })
    );
});
