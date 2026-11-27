const CACHE_NAME = 'kisan-saathi-v12';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './supabase-config.js',
  './manifest.json',
  './icon.svg'  /* FIX: icon added to cache */
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((k) => {
          if (k !== CACHE_NAME) return caches.delete(k);
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  e.respondWith(
    fetch(e.request).then((res) => {
      if (res.ok) {
        const responseToCache = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(e.request, responseToCache));
      }
      return res;
    }).catch(async () => {
      const cached = await caches.match(e.request);
      if (cached) return cached;
      if (e.request.mode === 'navigate') {
        const cachedPage = await caches.match('./index.html');
        if (cachedPage) return cachedPage;
      }
      return Response.error();
    })
  );
});