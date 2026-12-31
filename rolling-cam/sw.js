// 圏外でも起動できるように保存しておく。更新はネットがつながるときに取りにいく。
const NAME='rollingcam-v3',FILES=['./','./manifest.webmanifest','./camera-180.png','./camera-192.png','./camera-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('rollingcam-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r.mode==='navigate'?new Request(r.url,{cache:'no-cache'}):r).then(x=>{if(x.ok){const y=x.clone();caches.open(NAME).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?caches.match('./'):Response.error()))))});
