// Local regression tests: no Google account, no Drive calls, no personal data.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path'),root=path.join(__dirname,'..');
const sync=fs.readFileSync(path.join(root,'sync.js'),'utf8'),backup=fs.readFileSync(path.join(root,'backup.js'),'utf8');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');assert.match(html,/function flush\(p?\)\{[^\n]*lexoraRestoreStale/);/* v921: flush artık süren kaydı da bekleyen düz işlev (söz döndürür) */
const copy=v=>structuredClone(v);
function fixture(){
 const key='en:newcard',word={w:'newcard',tr:'yeni kart',sc:{reps:4}},D={words:{[key]:word},texts:[],courses:[],revlog:[]};
 const kv=new Map([['D',copy(D)]]),images=new Map([['a.jpg',new Blob(['before'])]]),remote={},local=new Map([['lexora-gsync','1'],['lexora-gclient','test.apps.googleusercontent.com']]);
 let failWrite=false,failCommit=false,failImages=false,blocked=false,allow=false,fetches=0;
 function db(map){return {transaction(){const ops=[],t={error:null,objectStore(){return{get(k){let r={};queueMicrotask(()=>{r.result=copy(map.get(k));r.onsuccess?.()});return r},put(v,k){ops.push(['put',k,copy(v)])},delete(k){ops.push(['delete',k])},openCursor(){let r={};queueMicrotask(()=>{r.result=null;r.onsuccess?.()});return r}}},abort(){t.aborted=true}};queueMicrotask(()=>{if(t.aborted||((failWrite&&ops.some(o=>o[1]==='restoreRecovery'))||(failCommit&&ops.some(o=>o[1]==='D')))){t.error=Error('mock storage failure');t.onabort?.();return}for(const [op,k,v] of ops){if(op==='put')map.set(k,v);else map.delete(k)}t.oncomplete?.()});return t}}}
 const c={D,window:null,booted:true,DV:0,noSave:false,saving:false,saveT:null,cur:0,urls:{},dataUrls:{},navigator:{locks:{request:async(name,opts,fn)=>fn(blocked?null:{name})}},confirm:()=>allow,document:{addEventListener(){},body:{classList:{contains(){return false}}}},localStorage:{getItem:k=>local.get(k),setItem:(k,v)=>local.set(k,v),removeItem:k=>local.delete(k)},setTimeout:(f,t)=>{if(t===20||t===50)queueMicrotask(f);return 0},setInterval(){},clearTimeout(){},dataDb:async()=>db(kv),dataPut:async d=>kv.set('D',copy(d)),idb:async()=>db(images),save(){c.DV++},flush:async()=>{},draw(){},go(){},toast(){},putImgs:async a=>{if(failImages)throw Error('mock image write error');for(const [k,v] of a)images.set(k,v)},fakeList:async()=>{fetches++;return Object.entries(remote).map(([name,f])=>({name,id:name,appProperties:{h:f.h}}))},fakePut:async(name,body,type,id,props)=>{remote[name]={data:JSON.parse(body),h:props.h};return name},fakeText:async id=>JSON.stringify(remote[id].data)};
 c.window=c;vm.createContext(c);
 // Substitute only network boundary and UI progress; exercise real restore and merge code.
 vm.runInContext(sync.replace('const getText=','let getText=').replace('window.syncDebug={','list=fakeList;put=fakePut;getText=fakeText;setMsg=()=>{};window.testRun=run;window.syncDebug={'),c);
 vm.runInContext(backup,c);
 const hash=o=>c.syncDebug.h53(JSON.stringify(o)),name='w-'+c.syncDebug.shard(key),h=hash({[key]:word});remote[name]={data:{[key]:copy(word)},h};kv.set('sync',{wh:{[key]:hash(word)},sh:{[name]:h}});
 return {c,kv,images,remote,name,key,local,fetches:()=>fetches,failWrite:v=>failWrite=v,failCommit:v=>failCommit=v,failImages:v=>failImages=v,blocked:v=>blocked=v,allow:v=>allow=v};
}
const old=()=>({words:{},texts:[],courses:[],revlog:[]});
(async()=>{
 let f=fixture();await f.c.safeRestore(old(),[['a.jpg',new Blob(['after'])]]);
 assert.equal(f.local.get('lexora-restore-paused'),'1');assert.equal(f.kv.has('sync'),false);assert.equal(Object.keys(f.c.D.words).length,0);
 assert(f.kv.get('restoreRecovery').data.words[f.key]);assert.equal(await f.kv.get('restoreRecovery').images[0][1].text(),'before');
 await f.c.syncDebug.auto();await f.c.testRun(()=>{},true);assert.equal(f.fetches(),0);assert(f.remote[f.name].data[f.key]);
 await assert.rejects(f.c.lxDriveSaveLessonAudio({id:'x',auLocal:true,au:'x'},new Blob(['audio'])),/duraklatıldı/);
 f.allow(true);await f.c.testRun(()=>{},true);assert(f.c.D.words[f.key]);assert(f.remote[f.name].data[f.key]);assert(!f.local.has('lexora-restore-paused'));
 console.log('PASS: restore pauses Drive; denied resume makes no request; confirmed re-sync preserves cloud-only newer word.');
 f=fixture();f.failWrite(true);await assert.rejects(f.c.safeRestore(old()),/storage failure/);assert(f.c.D.words[f.key]);assert(f.kv.get('D').words[f.key]);assert(f.kv.has('sync'));console.log('PASS: failed recovery snapshot prevents replacement.');
 f=fixture();f.failCommit(true);await assert.rejects(f.c.safeRestore(old(),[['a.jpg',new Blob(['after'])]]),/storage failure/);assert(f.c.D.words[f.key]);assert(f.kv.has('sync'));assert.equal(await f.images.get('a.jpg').text(),'before');assert(f.kv.get('restoreRecovery'));console.log('PASS: failed data commit preserves original data, baseline and replaced image.');
 f=fixture();f.blocked(true);await assert.rejects(f.c.safeRestore(old()),/Başka bir Lexora/);assert(f.c.D.words[f.key]);assert(!f.local.has('lexora-restore-paused'));console.log('PASS: cross-tab lock contention blocks restore.');
 f=fixture();f.local.set('lexora-restore-epoch','another-tab');assert(f.c.lexoraRestoreStale());await assert.rejects(f.c.safeRestore(old()),/Başka pencerede/);await f.c.syncDebug.auto();assert.equal(f.fetches(),0);console.log('PASS: stale tab cannot restore or auto-sync after another tab restores.');
 f=fixture();let release;const hold=f.c.syncRestoreGuard(()=>new Promise(r=>release=r));await new Promise(r=>setImmediate(r));await assert.rejects(f.c.safeRestore(old()),/Başka bir yedekleme/);release();await hold;console.log('PASS: simultaneous local restore is blocked.');
 f=fixture();await f.c.safeRestore(old(),[['a.jpg',new Blob(['after'])]]);const rec=f.kv.get('restoreRecovery');await f.c.safeRestore(rec.data,rec.images);assert(f.c.D.words[f.key]);assert.equal(await f.images.get('a.jpg').text(),'before');assert.equal(await f.kv.get('restoreRecovery').images[0][1].text(),'after');console.log('PASS: recover prior data and original image; keep rollback copy of current state.');
 f=fixture();let observed=false;await assert.rejects(f.c.safeRestore(old(),[],async()=>{observed=true;assert(f.kv.get('restoreRecovery').data.words[f.key]);assert(f.kv.has('sync'));assert(f.c.D.words[f.key]);throw Error('mock staged image failure')}),/mock staged image failure/);assert(observed);assert(f.c.D.words[f.key]);assert(f.kv.has('sync'));assert.equal(f.local.get('lexora-restore-paused'),'1');console.log('PASS: staged image failure does not commit replacement data or reset baseline.');
})().catch(e=>{console.error(e);process.exitCode=1});
