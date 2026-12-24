// Keeps this one page available without the internet. The newest version is used whenever the network answers.
const CACHE = 'avaa-1';
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.add(new Request('./', { cache: 'reload' }))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const fresh = await fetch(e.request, { signal: AbortSignal.timeout(4000) });
      if (fresh.ok) await cache.put('./', fresh.clone());
      return fresh;
    } catch {
      return (await cache.match('./')) || Response.error();
    }
  })());
});
