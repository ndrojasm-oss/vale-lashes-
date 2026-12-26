// Permite abrir la app sin internet. Primero la red; si falla, la copia guardada.
const V='vale-9b528dbaa8',A=["./", "index.html", "tema.js", "config.js", "puente.js", "app.js", "manifest.webmanifest", "icono-192.png", "icono-512.png", "fuentes/fuentes.css", "fuentes/bebas-neue-latin-400-normal.woff2", "fuentes/jost-latin-400-normal.woff2", "fuentes/jost-latin-500-normal.woff2", "fuentes/jost-latin-600-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vale-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(w=>w[0]?w[0].focus():self.clients.openWindow('./index.html#inicio')))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/__/')||!u.href.startsWith(self.registration.scope))return;
const red=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r});
e.respondWith(Promise.race([red,new Promise((_,n)=>setTimeout(n,4000))]).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):red))))});
