const C='core1-v7',A='core1-audio',FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon.svg','ct1.js','ct2.js','qt1.js','qt2.js','tt.js','lessons.js','voices.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==A).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin||u.pathname.endsWith('/version.json'))return;
 if(u.pathname.indexOf('/audio/')>=0){e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.status===200){const cp=res.clone();caches.open(A).then(c=>c.put(r,cp))}return res})));return}
 const key=r.mode==='navigate'?'index.html':r;
 e.respondWith(fetch(r).then(res=>{if(res.status===200){const cp=res.clone();caches.open(C).then(c=>c.put(key,cp))}return res}).catch(()=>caches.match(key).then(h=>h||caches.match(r))))});
