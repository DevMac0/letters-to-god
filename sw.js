const CACHE = 'letters-to-god-v1';

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.add(new Request('./', {cache: 'reload'})))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  const update = fetch('./', {cache: 'no-cache'}).then(async r => {
    if (r.ok && !r.redirected) await (await caches.open(CACHE)).put('./', r.clone());
    return r;
  });
  e.waitUntil(update.catch(() => {}));
  e.respondWith(caches.match('./').then(saved => saved || update));
});
