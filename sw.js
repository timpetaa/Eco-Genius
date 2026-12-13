// Service worker Eco Genius: menyimpan file game agar bisa dimainkan tanpa internet.
// Naikkan angka versi setiap kali file game diubah supaya HP mengambil versi terbaru.
const CACHE = 'eco-genius-v1';
const FILES = ['./', 'index.html', 'css/style.css', 'js/config.js', 'js/data.js', 'js/game.js',
  'img/rudi.png', 'img/rani.png', 'icons/icon-192.png', 'icons/icon-512.png', 'manifest.webmanifest'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return; // kiriman game log ke Google Sheets tidak disentuh
  const url = new URL(req.url);
  const font = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !font) return; // permintaan ke Google Sheets langsung ke internet
  // Coba ambil versi terbaru dari internet, pakai simpanan jika sedang offline.
  e.respondWith(fetch(req).then(res => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
