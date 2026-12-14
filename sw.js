// Service worker Eco Genius: menyimpan semua file game di HP supaya bisa dimainkan tanpa internet.
// Naikkan angka versi setiap kali file game diubah supaya HP mengambil versi terbaru.
const CACHE = 'eco-genius-v9';
const FILES = ['./', 'index.html', 'style.css', 'config.js', 'data.js', 'game.js',
  'rudi.png', 'rani.png', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest'];

self.addEventListener('install', e => {
  // Simpan file satu per satu: kalau ada satu file gagal, file lain tetap tersimpan
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f =>
    fetch(new Request(f, { cache: 'reload' })).then(r => r.ok ? c.put(f, r) : null).catch(() => null))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return; // kiriman game log ke Google Sheets tidak disentuh
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // Google Sheets langsung ke internet
  const fromCache = () => caches.match(req, { ignoreSearch: true })
    .then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()));
  // Ambil versi terbaru dari internet. Kalau offline atau internet lambat (lebih dari 4 detik), pakai simpanan di HP.
  e.respondWith(new Promise(resolve => {
    let done = false;
    const finish = r => { if (!done) { done = true; resolve(r); } };
    const timer = setTimeout(() => fromCache().then(r => { if (r && r.type !== 'error') finish(r); }), 4000);
    fetch(req).then(res => {
      clearTimeout(timer);
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      finish(res);
    }).catch(() => { clearTimeout(timer); fromCache().then(finish); });
  }));
});
