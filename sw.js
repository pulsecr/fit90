const CACHE='fit90-v2.0.0';
const ASSETS=['./','./index.html','./style.css','./app.js','./manifest.json','./icon.png','./icon-192.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('fit90-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;e.respondWith((async()=>{const c=await caches.open(CACHE);if(req.mode==='navigate'){try{let res=await fetch(req);if(res.ok)await c.put('./index.html',res.clone());return res}catch{return await c.match('./index.html')||Response.error()}}const cached=await c.match(req);if(cached)return cached;let res=await fetch(req);return res})())});
