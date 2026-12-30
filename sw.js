/* KUB studio: usa a internet quando há (para receber atualizações) e a cópia guardada quando não há */
const C="kub-v1",BASE=["./","index.html","manifest.webmanifest","icone-192.png","icone-512.png"],EXTRA="https://cdnjs.cloudflare.com/ajax/libs/lamejs/1.2.1/lame.min.js";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all([...BASE,EXTRA].map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||!(u.origin===location.origin||/^(fonts\.(googleapis|gstatic)|cdnjs\.cloudflare)\.com$/.test(u.hostname)))return;
 e.respondWith(fetch(r).then(x=>{if(x.ok||x.type==="opaque"){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==="navigate"?caches.match("index.html"):Response.error()))))});
