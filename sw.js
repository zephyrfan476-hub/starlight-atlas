// Starlight Atlas 2.5 — Offline-First PWA Service Worker
const CACHE_NAME = 'starlight-atlas-v2.5';
const APP_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/tailwindcss.min.js',
  './assets/d3-array.min.js',
  './assets/d3-geo.min.js',
  './assets/topojson-client.min.js',
  './assets/world-data.js',
  './assets/geo-cities-zh.js',
  './assets/audio-storage.js',
  './assets/exif-gps.js',
  './assets/share-studio.js',
  './assets/app.js',
  './assets/icon-180.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Network-first so GitHub Pages updates arrive immediately when online,
// falling back seamlessly to offline cache in Airplane Mode!
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((resp) => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return resp;
      })
      .catch(() => caches.match(event.request).then((hit) => hit || caches.match('./index.html')))
  );
});
