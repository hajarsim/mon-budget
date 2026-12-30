const V='budget-1',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('budget-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Réseau d'abord, copie enregistrée si hors connexion.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r}).catch(async()=>await caches.match(e.request)||Response.error()))});
