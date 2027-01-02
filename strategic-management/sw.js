const VERSION='strategy-review-v3-2';
const ROOT=new URL('./',self.location.href).href;
const ASSET=new URL('study-content.js?v=20270102',ROOT).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(VERSION);
 const [res,data]=await Promise.all([fetch(new URL('index.html',ROOT),{cache:'reload'}),fetch(ASSET,{cache:'reload'})]);
 if(!res.ok||!data.ok||!(await res.clone().text()).includes('study-content.js?v=20270102')||!(await data.clone().text()).includes('NEW_QUESTIONS'))throw Error('Waiting for complete updated site');
 await Promise.all([cache.put(ROOT,res),cache.put(ASSET,data)]);await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('strategy-review-v')&&k!==VERSION)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);u.hash='';
 if(e.request.method!=='GET')return;
 let key=u.href===ASSET?ASSET:([ROOT,ROOT+'index.html'].includes(u.origin+u.pathname)?ROOT:null);
 if(!key)return;
 e.respondWith((async()=>{
  const cache=await caches.open(VERSION);
  try{const res=await fetch(e.request,{cache:'no-cache'});if(res.ok){await cache.put(key,res.clone());return res}return (await cache.match(key))||res}
  catch{return (await cache.match(key))||Response.error()}
 })())
});
