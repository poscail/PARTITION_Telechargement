const nameCache='partition-essai-iphone-d9973a3957d6b36e';
const entry=new URL('./',self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const r=await fetch(entry,{cache:'reload'});
 if(!r.ok||r.redirected||!(await r.clone().text()).includes('id="envelope"'))throw Error('Copie indisponible');
 await (await caches.open(nameCache)).put(entry,r);
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const old of await caches.keys())if(old.startsWith('partition-essai-iphone-')&&old!==nameCache)await caches.delete(old);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method==='GET'&&u.origin+u.pathname===entry&&e.request.mode==='navigate')
  e.respondWith(fetch(e.request).catch(async()=>await (await caches.open(nameCache)).match(entry)||Response.error()));
});
