const CACHE_NAME = 'biologi-app-v1';
const FILES_TO_CACHE = [
  '/',
  '/ringkasan_biologi_lingkungan.html',
  '/bioteknologi-ringkasan.html',
  '/ekosistem-ringkasan.html',
  '/manifest.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES_TO_CACHE))
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => response || fetch(e.request))
  );
});