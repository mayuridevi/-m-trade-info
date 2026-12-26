self.addEventListener("install",e=>e.waitUntil(caches.open("mti-v1").then(c=>c.addAll(["./","index.html","manifest.json"]))));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open("mti-v1").then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))});
