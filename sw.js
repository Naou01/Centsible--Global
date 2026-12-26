const CACHE = 'centsible-offline-v3';

const SHELL = [
  './',
  './index.html',
  './style.css',
  './boot.js',
  './app.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter(
            (key) =>
              key.startsWith('centsible-offline-') &&
              key !== CACHE
          )
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  // Always request the newest HTML page first.
  // Use the cached page when offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();

            caches.open(CACHE)
              .then((cache) =>
                cache.put('./index.html', copy)
              );
          }

          return response;
        })
        .catch(async () => {
          return (
            (await caches.match('./index.html')) ||
            (await caches.match('./'))
          );
        })
    );

    return;
  }

  // Use cached resources when available and refresh them.
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkUpdate = fetch(request).then((response) => {
        if (
          response &&
          response.ok &&
          response.type === 'basic'
        ) {
          const copy = response.clone();

          caches.open(CACHE)
            .then((cache) =>
              cache.put(request, copy)
            );
        }

        return response;
      });

      return (
        cached ||
        networkUpdate.catch(() =>
          caches.match('./index.html')
        )
      );
    })
  );
});
