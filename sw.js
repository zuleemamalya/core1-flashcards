const C='core1-v5',A='core1-audio',FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon.svg','ct1.js','ct2.js','qt1.js','qt2.js','tt.js','lessons.js','voices.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==A).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
 const name=new URL(r.url).pathname.indexOf('/audio/')>=0?A:C;
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok&&res.status===200){const cp=res.clone();caches.open(name).then(c=>c.put(r,cp))}return res})))});
