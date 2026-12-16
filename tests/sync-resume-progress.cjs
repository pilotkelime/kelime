// Test actual sync plan and worker drain with mock network/storage; no personal data.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path'),root=path.join(__dirname,'..');
const sync=fs.readFileSync(path.join(root,'sync.js'),'utf8');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');assert.match(html,/async function flush\(\)\{[^\n]*lexoraRestoreStale/);
const copy=v=>structuredClone(v);
function fixture(){
 const key='en:newcard',word={w:'newcard',tr:'yeni kart',sc:{reps:4}},D={words:{[key]:word},texts:[],courses:[],revlog:[]};
 const kv=new Map([['D',copy(D)]]),images=new Map([['a.jpg',new Blob(['before'])]]),remote={},local=new Map([['lexora-gsync','1'],['lexora-gclient','test.apps.googleusercontent.com']]);
 let duringPut=null,duringText=null,failArchive=false;let failWrite=false,failCommit=false,failImages=false,blocked=false,allow=false,fetches=0;
 function db(map){return {transaction(){const ops=[],t={error:null,objectStore(){return{get(k){let r={};queueMicrotask(()=>{r.result=copy(map.get(k));r.onsuccess?.()});return r},put(v,k){ops.push(['put',k,copy(v)])},delete(k){ops.push(['delete',k])},openCursor(){let r={};queueMicrotask(()=>{r.result=null;r.onsuccess?.()});return r}}},abort(){t.aborted=true}};queueMicrotask(()=>{if(t.aborted||(failArchive&&ops.some(o=>o[1]==='syncConflictCopies'))||((failWrite&&ops.some(o=>o[1]==='restoreRecovery'))||(failCommit&&ops.some(o=>o[1]==='D')))){t.error=Error('mock storage failure');t.onabort?.();return}for(const [op,k,v] of ops){if(op==='put')map.set(k,v);else map.delete(k)}t.oncomplete?.()});return t}}}
 const c={esc:v=>String(v).replace(/[&<>"]/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch])),D,window:null,booted:true,DV:0,noSave:false,saving:false,saveT:null,cur:0,urls:{},dataUrls:{},navigator:{locks:{request:async(name,opts,fn)=>fn(blocked?null:{name})}},confirm:()=>allow,document:{addEventListener(){},body:{classList:{contains(){return false}}}},localStorage:{getItem:k=>local.get(k),setItem:(k,v)=>local.set(k,v),removeItem:k=>local.delete(k)},setTimeout:(f,t)=>{if(t===20||t===50)queueMicrotask(f);return 0},setInterval(){},clearTimeout(){},dataDb:async()=>db(kv),dataPut:async d=>kv.set('D',copy(d)),idb:async()=>db(images),save(){c.DV++},flush:async()=>{},draw(){},go(){},toast(){},putImgs:async a=>{if(failImages)throw Error('mock image write error');for(const [k,v] of a)images.set(k,v)},fakeList:async()=>{fetches++;return Object.entries(remote).map(([name,f])=>({name,id:name,size:f.size,appProperties:{h:f.h}}))},fakePut:async(name,body,type,id,props)=>{remote[name]={data:JSON.parse(body),h:props.h};if(duringPut)await duringPut(name);return name},fakeBlob:async id=>{if(duringText)await duringText(id);return remote[id].blob},fakeText:async id=>{if(duringText)duringText(id);return JSON.stringify(remote[id].data)}};
 c.window=c;vm.createContext(c);
 // Substitute only network boundary and UI progress; exercise real restore and merge code.
 vm.runInContext(sync.replace('const getText=','let getText=').replace('const getBlob=','let getBlob=').replace('window.syncDebug={','list=fakeList;put=fakePut;getText=fakeText;getBlob=fakeBlob;setMsg=()=>{};window.testRun=run;window.requestStop=()=>{stopReq=true;resumeWanted=false};window.syncDebug={'),c);

 const hash=o=>c.syncDebug.h53(JSON.stringify(o)),name='w-'+c.syncDebug.shard(key),h=hash({[key]:word});remote[name]={data:{[key]:copy(word)},h};kv.set('sync',{wh:{[key]:hash(word)},sh:{[name]:h}});
 return {c,kv,images,remote,name,key,local,duringPut:f=>duringPut=f,duringText:f=>duringText=f,failArchive:v=>failArchive=v,fetches:()=>fetches,failWrite:v=>failWrite=v,failCommit:v=>failCommit=v,failImages:v=>failImages=v,blocked:v=>blocked=v,allow:v=>allow=v};
}

const tick=()=>new Promise(r=>setImmediate(r));
const until=async fn=>{for(let n=0;n<100&&!fn();n++)await tick();assert(fn(),'timed out in mock');};
const hash=(f,o)=>f.c.syncDebug.h53(JSON.stringify(o));
(async()=>{
 let f=fixture();f.c.D.texts=Array.from({length:12},(_,i)=>({id:'t'+i,n:'Lesson '+i,t:'sample '+i,mt:1}));
 for(const t of f.c.D.texts.slice(0,3))f.remote['L-'+t.id]={data:copy(t),h:hash(f,t)};
 const started=[],release=[],messages=[];f.duringPut(async name=>{if(!name.startsWith('L-'))return;started.push(name);await new Promise(r=>release.push(r))});
 let finished=false;const first=f.c.testRun(m=>messages.push(m),true).then(()=>{throw Error('expected stop')},e=>{finished=true;assert.match(e.message,/DURDURULDU/)});
 await until(()=>release.length===4);f.c.requestStop();await tick();assert.equal(finished,false,'lock held while in-flight transfers drain');
 release[0]();await tick();assert.equal(finished,false);assert.equal(started.length,4,'no new transfer after stop');
 release.slice(1).forEach(r=>r());await first;assert.equal(finished,true);assert.equal(started.length,4);
 assert(messages.some(m=>m.includes('3/12 · 9 kaldı')));
 assert.equal(Object.keys(f.kv.get('sync').th).length,7,'all confirmed uploads checkpointed');
 const sent=[];f.duringPut(name=>{if(name.startsWith('L-'))sent.push(name)});messages.length=0;
 await f.c.testRun(m=>messages.push(m),true);
 assert(messages.some(m=>m.includes('7/12 · 5 kaldı')),'resume uses verified cumulative count');
 assert(messages.some(m=>m.includes('12/12 · 0 kaldı')));
 assert.equal(sent.length,5);assert(!sent.some(n=>started.includes(n)));assert.equal(Object.keys(f.remote).filter(n=>n.startsWith('L-')).length,12);
 // When an acknowledged lesson is changed, it must be checked and sent again.
 f.c.D.texts[0].t='new text';f.c.D.texts[0].mt=2;sent.length=0;
 await f.c.testRun(()=>{},true);assert.deepEqual(sent,['L-t0']);assert.equal(f.remote['L-t0'].data.t,'new text');
 // A partial image batch is persisted before a stopped run releases the lock.
 f=fixture();for(let i=0;i<6;i++){const b=new Blob(['image'+i]);f.remote['i-photo'+i]={blob:b,size:b.size}}
 const gets=[],unblock=[];f.duringText(async id=>{if(id.startsWith('i-')){gets.push(id);await new Promise(r=>unblock.push(r))}});
 const imageRun=f.c.testRun(()=>{},true).then(()=>{throw Error('expected stop')},e=>assert.match(e.message,/DURDURULDU/));
 await until(()=>unblock.length===4);f.c.requestStop();unblock.forEach(r=>r());await imageRun;
 assert.equal(gets.length,4);for(const id of gets){const k=id.slice(2);assert(f.images.has(k));assert.equal(f.kv.get('sync').im[k],f.images.get(k).size)}
 console.log('PASS: cumulative lessons, stopped parallel queue drains, confirmed checkpoint, changed lesson rechecked, downloaded image batch saved.');
})().catch(e=>{console.error(e);process.exitCode=1});
