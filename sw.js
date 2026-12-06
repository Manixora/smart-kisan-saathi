const CACHE_NAME = 'kisan-saathi-v48';
const ASSETS = [
  './',
  './index.html',
  './login.html',
  './signup.html',
  './auth-page.js',
  './auth-design.css',
  './style.css',
  './script.js',
  './js/kisan-tools.js',
  './neon-config.js',
  './neon-auth-loader.js',
  './manifest.json',
  './logo.png',
  './icon.svg',
  './login-field.png',
  './splash-intro.mp4'
];

self.addEventListener('install', (e) => {
  // FIX: pehle cache.addAll() ek file fail hone par poora install fail kar deta tha.
  // Ab har file alag try hoti hai, ek na mile to baaki cache ho jati hain.
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        ASSETS.map((asset) =>
          cache.add(asset).catch((err) => console.warn('SW precache skipped:', asset, err))
        )
      )
    )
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
  if (url.pathname.startsWith('/api/')) {
    e.respondWith(fetch(e.request));
    return;
  }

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