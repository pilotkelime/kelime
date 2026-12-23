<<<<<<< HEAD
const C='kelime-v871',CORE=['./','index.html','lexora-theme.css','libshelf.css','libshelf.js','home.js','anki.js','ankidroid.js','ankiplus.js','lingq.js','phrsug.js','backup.js','drive-job.js','drive-up.js','gauth.js','vendor/jszip.min.js','vendor/sql-asm.js','restore-parts.js','sync.js','drive-picker.js','russian.js','library.js','tts.js','playlist.js','audiocache.js','audioalign.js','lingqlib.js','lqcats.js','feed.js','lemma.js','imgslots.js','gemdrive.js','depo.js','claudefix.js','importer.js','weblesson.js','themes.js','icons.js','shell.js','stats.js','editor.js','browser.js','ankistats.js','exporter.js','study.js','lingqcsv.js','ai.js','appearance.js','quiz.js','modes2.js','sentlevels.js','shadow.js','trash.js','test.js','manifest.webmanifest','lexora-192-v3.png','lexora-512-v3.png','lexora-icon.svg'];
=======
const C='kelime-v871',CORE=['./','index.html','lexora-theme.css','libshelf.css','libshelf.js','home.js','anki.js','ankidroid.js','ankiplus.js','lingq.js','phrsug.js','backup.js','drive-job.js','drive-up.js','gauth.js','vendor/jszip.min.js','vendor/sql-asm.js','restore-parts.js','sync.js','drive-picker.js','russian.js','library.js','tts.js','playlist.js','audiocache.js','audioalign.js','lingqlib.js','lqcats.js','feed.js','lemma.js','imgslots.js','gemdrive.js','yedek.js','depo.js','claudefix.js','importer.js','weblesson.js','themes.js','icons.js','shell.js','stats.js','editor.js','browser.js','ankistats.js','exporter.js','study.js','lingqcsv.js','ai.js','appearance.js','quiz.js','modes2.js','sentlevels.js','shadow.js','trash.js','test.js','manifest.webmanifest','lexora-192-v3.png','lexora-512-v3.png','lexora-icon.svg'];
>>>>>>> 5335ad2 (wip)
// Core files belong to one version. Optional resources never prevent an update.
const SCOPE=new URL(self.registration.scope),CORE_URLS=new Set(CORE.map(x=>new URL(x,SCOPE).href));
const FREQ=['freq-en.txt','freq-de.txt','freq-ru.txt','art-de.txt','phr-en.txt','phr-de.txt','phr-ru.txt'].map(x=>new URL(x,SCOPE).href);
const CDN=['https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js'];
const isHTML=r=>/\b(?:text\/html|application\/xhtml\+xml)\b/i.test(r.headers.get('content-type')||'');
const usable=(r,doc=false)=>!!r&&r.ok&&r.status!==206&&(doc?isHTML(r):!isHTML(r));
async function cacheOptional(c,url){
 const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),6000);
 try{const r=await fetch(url,{cache:'no-cache',signal:ac.signal,mode:'cors'});if(usable(r))await c.put(url,r)}catch(_){}finally{clearTimeout(timer)}
}
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(C);
 // Re-fetch the shell on install only. A warm HTTP cache may still hold the old build.
 await c.addAll([...CORE_URLS].map(url=>new Request(url,{cache:'reload'})));
 for(const url of CORE_URLS){
  const doc=url===SCOPE.href||url===new URL('index.html',SCOPE).href;
  const r=await c.match(url);
  if(!usable(r,doc))throw new Error('Invalid core response: '+url);
  if(doc&&'kelime-v'+/APPV=(\d+)/.exec(await r.text())?.[1]!==C)throw new Error('Invalid core response: wrong version '+url);
 }
 await Promise.all([...FREQ,...CDN].map(x=>cacheOptional(c,x)));await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.slice(0,7)==="kelime-"&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
const isAu=u=>u.origin===location.origin&&u.pathname.includes('/__audio/');
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!isAu(u))return;e.respondWith((async()=>{const r=await (await caches.open('lexora-audio')).match(u.origin+u.pathname);if(!r)return new Response('Ses bu cihazda yok',{status:404});const b=await r.blob(),ty=b.type||'audio/mpeg',rg=e.request.headers.get('range');if(!rg)return new Response(b,{status:200,headers:{'Content-Type':ty,'Content-Length':String(b.size),'Accept-Ranges':'bytes'}});const m=/bytes=(\d*)-(\d*)/.exec(rg)||[],s0=m[1]?+m[1]:0,en=Math.min(m[2]?+m[2]:b.size-1,b.size-1);return new Response(b.slice(s0,en+1),{status:206,headers:{'Content-Type':ty,'Content-Range':'bytes '+s0+'-'+en+'/'+b.size,'Content-Length':String(en-s0+1),'Accept-Ranges':'bytes'}})})())});
// Only application document navigations may fall back to index.html.
// A missing JSON/TXT/JS/image is an actual failed request, never a web page.
const unavailable=()=>new Response('Çevrimdışı: dosya bu cihazda yok.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
async function readCache(key,doc){
 try{const r=await (await caches.open(C)).match(key);return usable(r,doc)?r:null}catch(_){return null}
}
async function saveCache(key,r){try{await (await caches.open(C)).put(key,r.clone())}catch(_){}}
async function appFetch(req,key,doc,core,opaque){
 // Core cache-first prevents a newer HTML document from mixing with older JS.
 if(core){const cached=await readCache(key,doc);if(cached)return cached}
 try{
  const r=await fetch(req,opaque?{}:{cache:'no-cache'});
  if(r.status===206||(opaque&&r.type==='opaque'))return r; // unverified or partial: never cache
  if(usable(r,doc)){await saveCache(key,r);return r}
  // Keep the last good copy; HTTP errors must not corrupt the cache.
  const cached=await readCache(key,doc);
  if(cached&&(r.status>=500||r.ok))return cached;
  return r.ok?unavailable():r;
 }catch(_){return (await readCache(key,doc))||unavailable()}
}
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);if(req.method!=='GET'||isAu(u)||req.headers.get('range'))return;
 if(u.origin===SCOPE.origin&&u.pathname.startsWith(SCOPE.pathname)){
  const entry=u.pathname===SCOPE.pathname||u.pathname===new URL('index.html',SCOPE).pathname;
  const doc=entry&&req.mode==='navigate';
  if(req.mode==='navigate'&&!doc)return;
  const key=doc?new URL('index.html',SCOPE).href:req.url;
  const core=doc||CORE_URLS.has(key)||FREQ.includes(key);
  e.respondWith(appFetch(req,key,doc,core,false));
 }else if(CDN.includes(req.url)){
  // Pinned library scripts: only verified CORS responses are cached.
  e.respondWith(appFetch(req,req.url,false,true,req.mode==='no-cors'));
 }
});

// Classic workers must import all dependencies at installation.
if(typeof importScripts==='function')importScripts('vendor/jszip.min.js','drive-job.js','drive-up.js');
