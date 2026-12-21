const CACHE_NAME = 'dl25-christmas-2026-v5';
const ASSETS = [
  './',
  './index.html',
  './manifest.json?v=christmas-2026',
  './icon-christmas-180.png',
  './icon-christmas-192.png',
  './icon-christmas-512.png',
  './christmas-welcome.css?v=2026-tree3',
  './christmas-welcome.js?v=2026-tree3',
  './christmas-tree.jpg',
  './christmas-tree.jpg?v=2026-tree3'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => 
      Promise.all(keys.filter(k => k !== CACHE_NAME && (k === 'dl25-v1' || k.startsWith('dl25-christmas-'))).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).catch(() => caches.match('./index.html')))
  );
});