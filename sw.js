const C="khaana-v1", F=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting(); e.waitUntil(caches.open(C).then(c=>c.addAll(F)));});
// Internet ho to nayi file, na ho to saved file
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET") return;
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok){const x=r.clone(); caches.open(C).then(c=>c.put(e.request,x));} return r; }).catch(()=>caches.match(e.request)));
});
