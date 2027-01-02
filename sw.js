const CACHE_NAME = 'dil-ka-doctor-pwa-v2-0-3';
const APP_SHELL = [
  './',
  './index.html',
  './recovery.html',
  './medicines.html',
  './learn.html',
  './diet.html',
  './activity.html',
  './followup.html',
  './emergency.html',
  './more.html',
  './book.html',
  './check.html',
  './care.html',
  './hf.html',
  './bp.html',
  './tracker.html',
  './qr.html',
  './install.html',
  './assets/css/design-system.css',
  './assets/fonts/noto-sans-devanagari.woff2',
  './assets/js/config.js',
  './assets/js/storage.js',
  './assets/js/search-index.js',
  './assets/js/app-shell.js',
  './content/translations.js',
  './content/medicines.js',
  './content/diet-charts.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './favicon-64.png',
  './dil-kumar-mascot.png',
  './icon-master.png',
  './qr-home.png',
  './qr-care.png',
  './qr-check.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copyRes = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copyRes));
          }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }).then((cached) => cached || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200) {
          const copyRes = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copyRes));
        }
        return res;
      });
    })
  );
});
