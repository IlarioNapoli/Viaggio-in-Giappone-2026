const CACHE='giappone-pwa-v2';const SHELL=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
// Do not intercept OpenStreetMap tiles; let browser enforce standard HTTP caching.
if(u.hostname==='tile.openstreetmap.org')return;
if(u.origin===self.location.origin){e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request)));return;}
// External libraries may be available through normal browser HTTP cache; not guaranteed offline.
});
