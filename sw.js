/* كارت الخير – service worker. VERSION changes on every build so old caches are dropped. */
const V='kk-202612310322';
const CORE=['./','./index.html','./manifest.webmanifest','./logo.png','./logo-sm.png','./dental-logo.png','./dental-poster.jpg','./edu-logo.png','./svc-logo.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(u.pathname.endsWith('/admin.html')||u.pathname.includes('/rest/')||u.pathname.includes('/auth/'))return; /* admin & API never cached */
 if(r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/')){e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put('./index.html',c))}return res}).catch(()=>caches.match('./index.html')));return}
 if(u.pathname.endsWith('.mp4'))return; /* videos stream from network; not cached */
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok&&res.status==200){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})));
});
