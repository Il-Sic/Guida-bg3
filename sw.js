// Copia della guida per l'uso senza rete. Se cambia un file cambia anche il nome, e la copia vecchia viene sostituita.
const COPIA = 'guida-bg3-1.0.0-f1d4f37a';
const FILE = ["./", "index.html", "manifest.webmanifest", "icone/icona.svg", "icone/icona-180.png", "icone/icona-192.png", "icone/icona-512.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(COPIA).then(c => c.addAll(FILE.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('guida-bg3-') && k !== COPIA).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const chiave = e.request.mode === 'navigate' ? 'index.html' : e.request;
  e.respondWith(caches.open(COPIA).then(c => c.match(chiave, { ignoreSearch: true }).then(r => r || fetch(e.request).then(n => { if (n.ok) c.put(chiave, n.clone()); return n; }))));
});
