const C='kelime-v211',CORE=['./','index.html','lexora-theme.css','home.js','anki.js','lingq.js','backup.js','sync.js','drive-picker.js','library.js','lemma.js','importer.js','stats.js','editor.js','browser.js','ankistats.js','exporter.js','study.js','lingqcsv.js','ai.js','quiz.js','test.js','manifest.webmanifest','lexora-192-v3.png','lexora-512-v3.png','lexora-icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(u.origin===location.origin){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))}
  else if(u.hostname==='cdnjs.cloudflare.com'){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(C).then(x=>x.put(e.request,c));return n})))}});
