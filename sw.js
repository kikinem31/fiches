const CACHE = 'mes-fiches-v3';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== 'mes-fiches-voix').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // recherche d'une nouvelle version : toujours le réseau (hors ligne, la copie gardée ferait croire qu'on est à jour)
  if (url.search === '?maj') return;
  // Google (connexion, API Drive) : jamais de cache
  if (url.origin !== location.origin && !/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return;
  if (req.mode === 'navigate' || (url.origin === location.origin && url.pathname.endsWith('.html'))) {
    // réseau d'abord pour recevoir les mises à jour, cache si hors ligne
    // chaque page est gardée sous sa propre adresse (avant, la page de confidentialité ou de présentation pouvait remplacer l'appli hors ligne)
    const root = new URL(self.registration.scope).pathname, isApp = url.pathname === root || url.pathname === root + 'index.html';
    // no-cache : revalide auprès du serveur, sinon le navigateur peut resservir l'ancienne page pendant 10 minutes
    e.respondWith(fetch(req, {cache: 'no-cache'}).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(isApp ? './index.html' : url.pathname, cp)); } return r; })
      .catch(() => caches.match(isApp ? './index.html' : url.pathname).then(hit => hit || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }
    return r;
  })));
});
