/* global assets, shell, tools */
// Installed only on IDE visits. Toolchains enter storage as their workers request them.
self.addEventListener('install', event => {
  event.waitUntil(caches.open(shell).then(cache => cache.addAll(
    assets.map(path => new Request(path, {cache:path === '/' ? 'reload' : 'default'}))
  )));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (/^am-(shell|tools)-/.test(key) && key !== shell && key !== tools)
        await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (url.origin !== location.origin || request.method !== 'GET' || request.headers.has('range')) return;
  const path = url.pathname;
  if (request.mode === 'navigate' && path === '/') {
    event.respondWith(fetch(request).catch(() => caches.match('/',{cacheName:shell})));
    return;
  }
  // code-playpad owns these versioned Cache Storage entries (about 74 MB).
  if (/^\/ide\/(rust|linker)\//.test(path)) return;
  const compiler = path.startsWith('/ide/') || path === '/compiler.js';
  if (!compiler && !assets.includes(path)) return;
  const cache = caches.open(compiler ? tools : shell);
  const result = cache.then(async store => {
    const hit = await store.match(request, {ignoreSearch:!compiler});
    if (hit) return {response:hit};
    const response = await fetch(request);
    const saved = response.status === 200 && compiler &&
      !response.headers.get('content-type')?.includes('text/html')
      ? store.put(request,response.clone()).catch(() => undefined) : undefined;
    return {response,saved};
  });
  event.respondWith(result.then(r=>r.response));
  event.waitUntil(result.then(r=>r.saved));
});
