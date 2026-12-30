const root=self.registration.scope,prefix='days-'+root,cache=prefix+'0c5f15f02b4fbac',files=['./','./index.html','./icon.png','./icon512.png','./winter.svg','./manifest.webmanifest'].map(x=>new URL(x,root).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{let c=await caches.open(cache);await c.addAll(files.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting()})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith(prefix)&&k!==cache)await caches.delete(k);await self.clients.claim()})()))
self.addEventListener('fetch',e=>{let url=new URL(e.request.url);url.search=url.hash='';if(e.request.method!=='GET'||!files.includes(url.href))return
e.respondWith((async()=>{let c=await caches.open(cache);try{let r=await fetch(e.request,{cache:"no-cache"});if(r.ok){await c.put(url.href,r.clone());return r}}catch{}return await c.match(url.href)||Response.error()})())})
