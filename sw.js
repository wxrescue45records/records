// Keeps the page on the phone so it opens without a signal. The list itself is kept by the page.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open('marks').then(k=>k.put('page',c)))}return r}).catch(async()=>await caches.match('page')||Response.error()));
});
