const CACHE_NAME = 'notanih-pwa-v17';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './logo.svg',
  './qris.png',
  './icons/icon-192.png',
  './vendor/tailwind.css',
  './vendor/html2canvas.min.js',
  './vendor/xlsx.full.min.js',
  './vendor/jsqr.min.js',
  './vendor/qrcode.min.js'
];

// Jika satu file gagal diambil, instalasi gagal dan versi lama tetap dipakai.
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key.startsWith('notanih-') && key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  // Halaman: utamakan jaringan supaya selalu versi terbaru, pakai cache saat offline.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('./index.html')));
    return;
  }

  // Aset: tampilkan dari cache, lalu perbarui cache di belakang layar.
  e.respondWith(
    caches.open(CACHE_NAME).then((cache) => cache.match(req).then((cached) => {
      const fresh = fetch(req).then((res) => {
        if (res.ok) cache.put(req, res.clone());
        return res;
      });
      if (!cached) return fresh;
      e.waitUntil(fresh.catch(() => {}));
      return cached;
    }))
  );
});
