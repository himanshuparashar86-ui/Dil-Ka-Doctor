const CACHE_NAME = 'dil-ka-doctor-pwa-v1-guides-1';
const APP_SHELL = [
  './',
  './index.html',
  './lifestyle.html',
  './booklet.html',
  './know-heart.html',
  './diary.html',
  './contact.html',
  './book.html',
  './check.html',
  './care.html',
  './hf.html',
  './bp.html',
  './tracker.html',
  './qr.html',
  './install.html',
  './assets/css/design-system.css',
  './assets/fonts/inter.woff2',
  './assets/fonts/noto-sans-devanagari.woff2',
  './assets/img/female-doctor.jpg',
  './assets/img/dil-kumar-class.jpg',
  './assets/img/heart-anatomy.jpg',
  './assets/guides/heart-attack-hi-1.jpg',
  './assets/guides/heart-attack-hi-2.jpg',
  './assets/guides/heart-attack-hi-3.jpg',
  './assets/guides/heart-attack-hi-4.jpg',
  './assets/guides/heart-attack-hi-5.jpg',
  './assets/guides/heart-attack-hi-6.jpg',
  './assets/guides/alcohol-smoking-hi-1.jpg',
  './assets/guides/alcohol-smoking-hi-2.jpg',
  './assets/guides/alcohol-smoking-hi-3.jpg',
  './assets/guides/alcohol-smoking-hi-4.jpg',
  './assets/guides/alcohol-smoking-hi-5.jpg',
  './assets/guides/alcohol-smoking-hi-6.jpg',
  './assets/guides/bp-measure-1.jpg',
  './assets/guides/bp-measure-2.jpg',
  './assets/guides/bp-measure-3.jpg',
  './assets/guides/bp-measure-4.jpg',
  './assets/guides/bp-measure-5.jpg',
  './assets/guides/bp-measure-6.jpg',
  './assets/guides/diabetes-heart-hi-1.jpg',
  './assets/guides/diabetes-heart-hi-2.jpg',
  './assets/guides/diabetes-heart-hi-3.jpg',
  './assets/guides/diabetes-heart-hi-4.jpg',
  './assets/guides/diabetes-heart-hi-5.jpg',
  './assets/guides/diabetes-heart-hi-6.jpg',
  './assets/guides/diabetes-heart-en-1.jpg',
  './assets/guides/diabetes-heart-en-2.jpg',
  './assets/guides/diabetes-heart-en-3.jpg',
  './assets/guides/diabetes-heart-en-4.jpg',
  './assets/guides/diabetes-heart-en-5.jpg',
  './assets/guides/diabetes-heart-en-6.jpg',
  './assets/js/config.js',
  './assets/js/app-shell.js',
  './assets/js/diary-db.js',
  './assets/js/diary-ui.js',
  './assets/js/share-record.js',
  './assets/js/articles-service.js',
  './content/booklets-a.js',
  './content/booklets-b.js',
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
