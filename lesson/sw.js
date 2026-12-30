// This worker only serves the presentation. Never intercept album, room or student data.
const root=self.registration.scope;
const html=root+'?v=1.3.1';
const bucket='pocket-album:lesson:'+new URL(root).pathname;
const inflight=new Map();

self.addEventListener('install',e=>e.waitUntil((async()=>{
  // Reuse the small HTML response from the initial navigation when HTTP caching allows it.
  try{
    const c=await caches.open(bucket);
    if(!await c.match(html)){
      const r=await fetch(html,{cache:'force-cache'});
      if(r.ok&&!r.redirected&&r.headers.get('content-type')?.includes('text/html'))await c.put(html,r);
    }
  }catch{/* A browser with storage disabled can still show the online lesson. */}
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));

async function localFirst(url){
  let cache;
  try{
    cache=await caches.open(bucket);
    const saved=await cache.match(url);
    if(saved)return saved;
  }catch{}
  if(!inflight.has(url)){
    const result=(async()=>{
      const r=await fetch(url);
      if(cache&&r.ok&&!r.redirected&&r.status===200){
        try{await cache.put(url,r.clone())}catch{}
      }
      return r;
    })().finally(()=>inflight.delete(url));
    inflight.set(url,result);
  }
  return (await inflight.get(url)).clone();
}
self.addEventListener('fetch',e=>{
  const {url,method,mode}=e.request;
  if(method!=='GET'||!url.startsWith(root)||e.request.headers.has('range'))return;
  const file=url.slice(root.length);
  if(mode==='navigate'){
    if(url===html)e.respondWith(localFirst(html));
    else if(url===root||url===root+'index.html')e.respondWith(fetch(e.request).catch(()=>localFirst(html)));
    return;
  }
  // URLs are immutable. App releases version the player, media names hash their contents.
  if(/^(?:(?:deck|player)\.js|style\.css)\?v=\d+\.\d+\.\d+$/.test(file)||
     /^[a-z]+-[0-9a-f]{10}\.(webp|png)$/.test(file))e.respondWith(localFirst(url));
});
