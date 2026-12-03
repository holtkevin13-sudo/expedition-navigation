const BASE=new URL('./',self.location.href);const CACHE='expedition-navigation-v19-'+BASE.pathname;
const FILES=['./index.html','./nav.js?v=19','./nav.css?v=19','./icon.svg','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(new URL(f,BASE),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))return;const c=()=>caches.open(CACHE);if(e.request.mode==='navigate'&&(u.pathname===BASE.pathname||u.pathname===new URL('./index.html',BASE).pathname)){e.respondWith(fetch(e.request).catch(()=>c().then(x=>x.match(new URL('./index.html',BASE)))));return;}if(FILES.some(f=>u.href===new URL(f,BASE).href))e.respondWith(c().then(x=>x.match(e.request)).then(r=>r||fetch(e.request)));});
