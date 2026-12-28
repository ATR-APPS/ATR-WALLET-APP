// Guarda la app (no los datos) para que abra al instante y también sin conexión.
// vite.config.ts rellena la versión y la lista de archivos al compilar.
const PREFIX = 'atr-wallet-';
const CACHE = PREFIX + 'b91d18cd1f';
const FILES = ["assets/SecurityModal-Cm3frJgg.js","assets/Wallet-CbA32FFG.js","assets/index-BM2aLAic.js","assets/index-CKJd22_Y.css"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', 'manifest.webmanifest', 'icons/icon-192.png', ...FILES])));
});

self.addEventListener('activate', (e) => {
  // El dominio se comparte con otras apps ATR: sólo se limpian las cachés de ésta.
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
  );
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') {
    e.respondWith(fetch(request).catch(() => caches.match('./', { cacheName: CACHE })));
  } else {
    e.respondWith(caches.match(request, { cacheName: CACHE }).then((hit) => hit ?? fetch(request)));
  }
});
