// The old portfolio (a Create React App site) may have installed a service worker that keeps
// serving its cached pages to returning visitors. This file replaces it with one that removes
// itself and clears its caches, so everyone sees the new site. Keep it at this exact path.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
      await self.registration.unregister();
      const pages = await self.clients.matchAll({ type: 'window' });
      pages.forEach((page) => page.navigate(page.url));
    })(),
  );
});
