// Morse-Trainer – Offline-Cache. Bei jedem Update VERSION hochzählen.
const VERSION = 'v3';
const CACHE = 'morse-trainer-' + VERSION;
const FILES = [
  './', 'index.html', 'manifest.webmanifest',
  'apple-touch-icon.png', 'icon-192.png', 'icon-512.png',
  'fonts/archivo-latin-400-normal.woff2',
  'fonts/archivo-latin-600-normal.woff2',
  'fonts/archivo-latin-800-normal.woff2'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('morse-trainer-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
