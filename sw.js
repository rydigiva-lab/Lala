const V='kas-v1',CDN=['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js','https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(['/','/config.js','/manifest.json','/icon-192.png','/icon-512.png']).catch(()=>{});await Promise.all(CDN.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r)).catch(()=>{})));self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(CDN.includes(r.url)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{caches.open(V).then(c=>c.put(r,x.clone()));return x})));return}
 if(u.origin!==location.origin)return;
 e.respondWith(fetch(r).then(x=>{if(x.ok)caches.open(V).then(c=>c.put(r.mode==='navigate'?'/':r,x.clone()));return x}).catch(()=>caches.match(r.mode==='navigate'?'/':r).then(m=>m||caches.match('/'))))});
