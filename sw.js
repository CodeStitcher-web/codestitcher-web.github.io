const CS_CACHE = 'codestitcher-pwa-v2';
const CS_ASSETS = [
  './',
  './index.html',
  './style.css',
  './codestitcher_pwa_512.png',
  './codestitcher_pwa_192.png',
  './codestitcher_pwa_icon.svg',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CS_CACHE).then((cache) => cache.addAll(CS_ASSETS)).catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CS_CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
