// Drive transport and IndexedDB mocks: exercise actual run() shard merger; no user data.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path'),root=path.join(__dirname,'..');
const sync=fs.readFileSync(path.join(root,'sync.js'),'utf8');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');assert.match(html,/async function flush\(\)\{[^\n]*lexoraRestoreStale/);
const copy=v=>structuredClone(v);
function fixture(){
 const key='en:newcard',word={w:'newcard',tr:'yeni kart',sc:{reps:4}},D={words:{[key]:word},texts:[],courses:[],revlog:[]};
 const kv=new Map([['D',copy(D)]]),images=new Map([['a.jpg',new Blob(['before'])]]),remote={},local=new Map([['lexora-gsync','1'],['lexora-gclient','test.apps.googleusercontent.com']]);
 let duringPut=null;let failWrite=false,failCommit=false,failImages=false,blocked=false,allow=false,fetches=0;
 function db(map){return {transaction(){const ops=[],t={error:null,objectStore(){return{get(k){let r={};queueMicrotask(()=>{r.result=copy(map.get(k));r.onsuccess?.()});return r},put(v,k){ops.push(['put',k,copy(v)])},delete(k){ops.push(['delete',k])},openCursor(){let r={};queueMicrotask(()=>{r.result=null;r.onsuccess?.()});return r}}},abort(){t.aborted=true}};queueMicrotask(()=>{if(t.aborted||((failWrite&&ops.some(o=>o[1]==='restoreRecovery'))||(failCommit&&ops.some(o=>o[1]==='D')))){t.error=Error('mock storage failure');t.onabort?.();return}for(const [op,k,v] of ops){if(op==='put')map.set(k,v);else map.delete(k)}t.oncomplete?.()});return t}}}
 const c={D,window:null,booted:true,DV:0,noSave:false,saving:false,saveT:null,cur:0,urls:{},dataUrls:{},navigator:{locks:{request:async(name,opts,fn)=>fn(blocked?null:{name})}},confirm:()=>allow,document:{addEventListener(){},body:{classList:{contains(){return false}}}},localStorage:{getItem:k=>local.get(k),setItem:(k,v)=>local.set(k,v),removeItem:k=>local.delete(k)},setTimeout:(f,t)=>{if(t===20||t===50)queueMicrotask(f);return 0},setInterval(){},clearTimeout(){},dataDb:async()=>db(kv),dataPut:async d=>kv.set('D',copy(d)),idb:async()=>db(images),save(){c.DV++},flush:async()=>{},draw(){},go(){},toast(){},putImgs:async a=>{if(failImages)throw Error('mock image write error');for(const [k,v] of a)images.set(k,v)},fakeList:async()=>{fetches++;return Object.entries(remote).map(([name,f])=>({name,id:name,appProperties:{h:f.h}}))},fakePut:async(name,body,type,id,props)=>{remote[name]={data:JSON.parse(body),h:props.h};if(duringPut)duringPut(name);return name},fakeText:async id=>JSON.stringify(remote[id].data)};
 c.window=c;vm.createContext(c);
 // Substitute only network boundary and UI progress; exercise real restore and merge code.
 vm.runInContext(sync.replace('const getText=','let getText=').replace('window.syncDebug={','list=fakeList;put=fakePut;getText=fakeText;setMsg=()=>{};window.testRun=run;window.syncDebug={'),c);

 const hash=o=>c.syncDebug.h53(JSON.stringify(o)),name='w-'+c.syncDebug.shard(key),h=hash({[key]:word});remote[name]={data:{[key]:copy(word)},h};kv.set('sync',{wh:{[key]:hash(word)},sh:{[name]:h}});
 return {c,kv,images,remote,name,key,local,duringPut:f=>duringPut=f,fetches:()=>fetches,failWrite:v=>failWrite=v,failCommit:v=>failCommit=v,failImages:v=>failImages=v,blocked:v=>blocked=v,allow:v=>allow=v};
}

function changeRemote(f,change){
 const w=f.remote[f.name].data[f.key];change(w);
 f.remote[f.name].h=f.c.syncDebug.h53(JSON.stringify(f.remote[f.name].data));
}
const run=f=>f.c.testRun(()=>{},true);
(async()=>{
 let f=fixture();await run(f);assert(f.kv.get('sync').wf[f.key]);
 f.c.D.words[f.key].tr='düzeltilmiş anlam';f.c.D.words[f.key].amod=100;
 changeRemote(f,w=>{w.sc.reps=5;w.sc.due=123;w.lv=2});
 await run(f);let w=f.c.D.words[f.key];assert.equal(w.tr,'düzeltilmiş anlam');assert.equal(w.sc.reps,5);assert.equal(w.sc.due,123);assert.equal(w.lv,2);assert.equal(w.amod,100);
 assert.deepEqual(copy(w),f.remote[f.name].data[f.key]);await run(f);
 console.log('PASS: independent existing meaning edit and review progress merged on both devices; second sync stable.');
 f=fixture();await run(f);f.c.D.words[f.key].hint='yeni ipucu';changeRemote(f,w=>{w.sc.reps=6;w.sc.ivl=4});await run(f);assert.equal(f.c.D.words[f.key].hint,'yeni ipucu');assert.equal(f.c.D.words[f.key].sc.reps,6);
 console.log('PASS: new hint plus independent review.');
 f=fixture();await run(f);f.c.D.words[f.key].tr='yerel anlam';changeRemote(f,w=>w.tr='uzak anlam');
 await assert.rejects(run(f),/Kelime çakışması/);assert.equal(f.c.D.words[f.key].tr,'yerel anlam');assert.equal(f.remote[f.name].data[f.key].tr,'uzak anlam');
 assert.notEqual(f.kv.get('sync').wh[f.key],f.c.syncDebug.h53(JSON.stringify(f.c.D.words[f.key])));
 console.log('PASS: simultaneous incompatible meaning edits stop without changing either version.');
 f=fixture();await run(f);f.c.D.words[f.key].sc.reps=5;changeRemote(f,w=>{w.sc.reps=6;w.sc.due=123});await assert.rejects(run(f),/Kelime çakışması/);assert.equal(f.c.D.words[f.key].sc.reps,5);assert.equal(f.remote[f.name].data[f.key].sc.reps,6);
 console.log('PASS: incompatible review histories not guessed by repetition count.');
 f=fixture();await run(f);f.c.D.words[f.key].tr='anlam 1 / anlam 2';f.c.D.words[f.key].sl={0:1,1:1};changeRemote(f,w=>w.sc.reps=8);await assert.rejects(run(f),/Kelime çakışması/);assert(f.c.D.words[f.key].sl);assert.equal(f.remote[f.name].data[f.key].sc.reps,8);
 console.log('PASS: indexed sense change and concurrent review rejected.');
 f=fixture();f.c.D.words[f.key].tr='yerel';changeRemote(f,w=>w.sc.reps=5);await assert.rejects(run(f),/Kelime çakışması/);assert.equal(f.c.D.words[f.key].tr,'yerel');
 console.log('PASS: legacy baseline with independently changed values cannot guess.');
 f=fixture();f.c.D.words[f.key].tr='tek taraflı';await run(f);assert.equal(f.remote[f.name].data[f.key].tr,'tek taraflı');assert(f.kv.get('sync').wf[f.key]);
 console.log('PASS: legacy one-sided edit syncs and seeds baseline.');
 f=fixture();await run(f);delete f.c.D.words[f.key].tr;changeRemote(f,w=>w.sc.reps=7);await run(f);assert(!('tr' in f.c.D.words[f.key]));assert(!('tr' in f.remote[f.name].data[f.key]));assert.equal(f.c.D.words[f.key].sc.reps,7);
 console.log('PASS: intentional field deletion not refilled from stale copy.');
 f=fixture();await run(f);f.c.D.words[f.key].tr='ilk';changeRemote(f,w=>w.sc.reps=9);f.duringPut(n=>{if(n===f.name)f.c.D.words[f.key].tr='eşitleme sırasında';});
 await assert.rejects(run(f),/Eşitleme sırasında kelime değişti/);assert.equal(f.c.D.words[f.key].tr,'eşitleme sırasında');assert.equal(f.c.D.words[f.key].sc.reps,4);assert.equal(f.remote[f.name].data[f.key].sc.reps,9);
 f.duringPut(null);await assert.rejects(run(f),/Kelime çakışması/);assert.equal(f.c.D.words[f.key].tr,'eşitleme sırasında');assert.equal(f.remote[f.name].data[f.key].sc.reps,9);
 console.log('PASS: edit during upload keeps both versions and does not advance baseline; retry safely reports conflict.');
 f=fixture();await run(f);const old=f.kv.get('sync');old.wh[f.key]='older-client-baseline';f.kv.set('sync',old);f.c.D.words[f.key].tr='edited';changeRemote(f,w=>w.sc.reps=9);await assert.rejects(run(f),/Kelime çakışması/);
 console.log('PASS: stale group baseline from an older client cannot be reused.');
})().catch(e=>{console.error(e);process.exitCode=1});
