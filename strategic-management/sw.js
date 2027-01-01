const VERSION='strategy-review-v3-1';
const ROOT=new URL('./',self.location.href).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(VERSION);
 const res=await fetch(new URL('index.html',ROOT),{cache:'reload'});
 if(!res.ok||!(await res.clone().text()).includes('strategy-study-v3'))throw Error('Waiting for updated index');
 await cache.put(ROOT,res);await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('strategy-review-v')&&k!==VERSION)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);u.search='';u.hash='';
 if(e.request.method!=='GET'||![ROOT,ROOT+'index.html'].includes(u.href))return;
 e.respondWith((async()=>{
 const cache=await caches.open(VERSION);
 try{const res=await fetch(e.request,{cache:'no-cache'});
 if(res.ok&&(await res.clone().text()).includes('strategy-study-v3')){await cache.put(ROOT,res.clone());return res}
 return (await cache.match(ROOT))||res
 }catch{return (await cache.match(ROOT))||Response.error()}
 })())
});
