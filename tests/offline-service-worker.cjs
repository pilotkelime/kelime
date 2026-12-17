// Execute the real worker in a VM with in-memory CacheStorage and simulated network.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const code=fs.readFileSync(__dirname+'/../sw.js','utf8'),scope='https://pilotkelime.github.io/kelime/',version=/const C='([^']+)'/.exec(code)[1];
const url=x=>new URL(x.url||x,scope).href;
const shell='<html>const APPV='+version.split('-v')[1]+';</html>';
const res=(body,status=200,type='text/plain')=>new Response(body,{status,headers:{'Content-Type':type}});
function fixture(){
 const stores=new Map(),events={},calls=[];let online=true,network=(u)=>res('network '+u),skip=0,claim=0,failPut=false;
 const cache=name=>{if(!stores.has(name))stores.set(name,new Map());const items=stores.get(name);return {
  match:async k=>items.get(url(k.url||k))?.clone(),
  put:async(k,v)=>{if(failPut)throw Error('quota');items.set(url(k.url||k),v.clone())},
  addAll:async keys=>{for(const k of keys){assert.equal(k.cache,'reload');const r=await fetcher(url(k));if(!r.ok)throw Error('core fetch failure');items.set(url(k),r.clone())}}
 }};
 const fetcher=async(req)=>{const u=url(req.url||req);calls.push(u);if(!online)throw Error('offline');return network(u)};
 const self={registration:{scope},addEventListener:(e,f)=>(events[e]??=[]).push(f),skipWaiting:async()=>{skip++},clients:{claim:async()=>{claim++}}};
 vm.runInNewContext(code,{self,location:{origin:new URL(scope).origin},URL,Request,Response,Headers,AbortController,setTimeout,clearTimeout,fetch:fetcher,caches:{open:async n=>cache(n),keys:async()=>[...stores.keys()],delete:async n=>stores.delete(n)}});
 function life(e){let p;events[e][0]({waitUntil:x=>p=x});return p}
 function request(path,{mode='cors',method='GET',headers={}}={}){let p;for(const f of events.fetch)f({request:{url:url(path),mode,method,headers:new Headers(headers)},respondWith:x=>{assert(!p,'two handlers responded');p=x}});return p}
 return {stores,calls,cache,request,life,network:f=>network=f,online:x=>online=x,skip:()=>skip,claim:()=>claim,failPut:x=>failPut=x};
}
const html=res=>res.headers.get('content-type').includes('html');
(async()=>{
 let f=fixture();await f.cache(version).put('index.html',res('<html>v513</html>',200,'text/html'));f.online(false);
 let r=await f.request('./?source=pwa',{mode:'navigate'});assert.equal(await r.text(),'<html>v513</html>');
 r=await f.request('freq-en.txt');assert.equal(r.status,503);assert(!html(r));r=await f.request('missing.js');assert.equal(r.status,503);assert(!html(r));r=await f.request('missing.png');assert.equal(r.status,503);
 assert.equal(f.request('different-page',{mode:'navigate'}),undefined);
 console.log('PASS: offline app navigation uses shell; uncached data, JS and image never receive HTML fallback.');
 f=fixture();await f.cache(version).put('home.js',res('old version JS',200,'application/javascript'));await f.cache(version).put('index.html',res('old version HTML',200,'text/html'));
 f.network(()=>res('new version'));r=await f.request('home.js');assert.equal(await r.text(),'old version JS');r=await f.request('./',{mode:'navigate'});assert.equal(await r.text(),'old version HTML');assert.equal(f.calls.length,0);
 console.log('PASS: installed core HTML and JS stay on the same cached version.');
 f=fixture();f.network(()=>res('<html>not a frequency list</html>',200,'text/html'));r=await f.request('freq-ru.txt');assert.equal(r.status,503);assert(!await f.cache(version).match('freq-ru.txt'));
 f.network(()=>res('not found',404));r=await f.request('freq-ru.txt');assert.equal(r.status,404);assert(!await f.cache(version).match('freq-ru.txt'));
 f.network(()=>res('в\nи\nна'));r=await f.request('freq-ru.txt');assert.equal(await r.text(),'в\nи\nна');f.online(false);r=await f.request('freq-ru.txt');assert.equal(await r.text(),'в\nи\nна');
 console.log('PASS: 200 HTML and 404 are not cached; successful frequency resource works offline.');
 f=fixture();await f.cache(version).put('extra.json',res('{"good":true}',200,'application/json'));f.network(()=>res('server failure',503));r=await f.request('extra.json');assert.equal(await r.text(),'{"good":true}');assert.equal(await (await f.cache(version).match('extra.json')).text(),'{"good":true}');
 f.network(()=>res('<html>wrong</html>',200,'text/html'));r=await f.request('extra.json');assert.equal(await r.text(),'{"good":true}');
 f.failPut(true);f.network(()=>res('online works'));r=await f.request('new-file.txt');assert.equal(await r.text(),'online works');
 console.log('PASS: cache errors, bad server responses, and storage quota do not poison or break valid content.');
 f=fixture();await f.cache('lexora-audio').put('__audio/test',res('abcdef',200,'audio/mpeg'));f.online(false);r=await f.request('__audio/test',{headers:{range:'bytes=1-3'}});assert.equal(r.status,206);assert.equal(await r.text(),'bcd');r=await f.request('__audio/missing');assert.equal(r.status,404);
 assert.equal(f.request('media.mp4',{headers:{range:'bytes=0-1'}}),undefined);assert.equal(f.request('index.html',{method:'POST'}),undefined);assert.equal(f.request('https://example.com/other'),undefined);
 console.log('PASS: stored audio and range playback remain unchanged; unrelated requests pass through.');
 f=fixture();f.network(u=>u===scope||u.endsWith('index.html')?res(shell,200,'text/html'):u.includes('freq-')||u.includes('cdnjs')?res('missing',404):res('core'));
 await f.life('install');assert.equal(f.skip(),1);await f.cache('kelime-v512').put('index.html',res('old'));await f.cache('lexora-audio').put('__audio/test',res('audio'));await f.cache('lexora-tts-audio-v1').put('tts',res('audio'));
 await f.life('activate');assert(!f.stores.has('kelime-v512'));assert(f.stores.has('lexora-audio'));assert(f.stores.has('lexora-tts-audio-v1'));assert.equal(f.claim(),1);
 console.log('PASS: optional files do not block install; activation keeps personal audio caches.');
 f=fixture();f.network(u=>u===scope||u.endsWith('index.html')?res(shell,200,'text/html'):u.endsWith('home.js')?res('<html>unexpected</html>',200,'text/html'):res('core'));await assert.rejects(f.life('install'),/Invalid core response/);assert.equal(f.skip(),0);
 f=fixture();await f.cache('kelime-v528').put('index.html',res('old'));
 f.network(u=>u===scope?res(shell,200,'text/html'):u.endsWith('index.html')?res('APPV=528',200,'text/html'):res('core'));
 await assert.rejects(f.life('install'),/wrong version/);assert.equal(f.skip(),0);
 assert.equal(await (await f.cache('kelime-v528').match('index.html')).text(),'old');
 console.log('PASS: stale index rejected without activating or deleting the prior cache.');
 console.log('PASS: invalid precached core response cannot activate new worker.');
 f=fixture();f.network(u=>u===scope||u.endsWith('index.html')?res(shell,200,'text/html'):res('valid'));await f.life('install');f.online(false);
 for(const path of ['freq-en.txt','freq-de.txt','freq-ru.txt','https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js','https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/sql-asm.js']){r=await f.request(path);assert.equal(await r.text(),'valid')}
 console.log('PASS: available optional word lists and import libraries are cached on install.');
})().catch(e=>{console.error(e);process.exitCode=1});
