const CACHE="eesti-8e2b70d2d0", FILES=["./","favicon.ico","icons/pohi-180.png","icons/pohi-192.png","icons/pohi-32.png","icons/pohi-512.png","icons/siil-180.png","icons/siil-192.png","icons/siil-32.png","icons/siil-512.png","pohi.webmanifest","pohiseadus.html","siil.html","siil.webmanifest"];
self.addEventListener("install",e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener("activate",e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET"||new URL(r.url).origin!==location.origin) return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    const net=fetch(r,{cache:"no-cache"}).then(res=>{ if(res.ok) c.put(r,res.clone()); return res; });
    const timeout=new Promise(ok=>setTimeout(ok,3000));
    try{ const res=await Promise.race([net,timeout]); if(res) return res; }catch(err){}
    return (await c.match(r,{ignoreSearch:true})) || (await c.match("./")) || net;
  })());
});
