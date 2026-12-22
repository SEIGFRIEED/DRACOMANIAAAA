/* DRACOMANIA - service worker
   Objetivo: que la web se pueda INSTALAR como app (Android / PC) y que abra sin internet si ya se visito.
   Regla de oro: RED PRIMERO. Siempre se pide el archivo nuevo a internet; la copia guardada solo se usa si no hay conexion.
   Asi las actualizaciones (version.json, ?v=...) funcionan igual que antes. */
const CACHE = 'dracomania-v1';
const MAX_ENTRADAS = 400;          // tope para no llenar el telefono
const MAX_BYTES = 3 * 1024 * 1024; // no se guardan archivos de mas de 3 MB

self.addEventListener('install', () => { self.skipWaiting(); });

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const nombres = await caches.keys();
    await Promise.all(nombres.filter(n => n !== CACHE && n.startsWith('dracomania-')).map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

async function guardar(req, res) {
  try {
    const len = Number(res.headers.get('content-length') || 0);
    if (len > MAX_BYTES) return;
    const c = await caches.open(CACHE);
    await c.put(req, res);
    const ks = await c.keys();
    if (ks.length > MAX_ENTRADAS) await c.delete(ks[0]);
  } catch (err) { /* sin cache no pasa nada */ }
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;                 // servidores externos (online, fuentes, etc.) no se tocan
  if (req.headers.has('range')) return;                            // audio / video por partes: directo a la red
  if (/\/(version\.json|sw\.js)$/.test(url.pathname)) return;      // siempre de la red, igual que sin service worker
  if (/\.(mp4|webm|mp3|wav|ogg|m4a|zip)$/i.test(url.pathname)) return;  // pesados: no se guardan

  e.respondWith((async () => {
    try {
      const res = await fetch(req);
      if (res && res.ok && res.type === 'basic') e.waitUntil(guardar(req, res.clone()));
      return res;
    } catch (err) {
      const c = await caches.open(CACHE);
      const hit = await c.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === 'navigate') {
        const home = (await c.match('./', { ignoreSearch: true })) || (await c.match('index.html', { ignoreSearch: true }));
        if (home) return home;
      }
      return Response.error();
    }
  })());
});
