// Drive transport and IndexedDB mocks: exercise actual run() shard merger; no user data.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path'),root=path.join(__dirname,'..');
const sync=fs.readFileSync(path.join(root,'sync.js'),'utf8').replace('const KEEP_LOST=false;','const KEEP_LOST=true;'); // v784: eski kural burada sınanır; yeni varsayılan: sync-device-wins.cjs
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');assert.match(html,/function flush\(p?\)\{[^\n]*lexoraRestoreStale/);
const copy=v=>structuredClone(v);
function fixture(){
 const key='en:newcard',word={w:'newcard',tr:'yeni kart',sc:{reps:4}},D={words:{[key]:word},texts:[],courses:[],revlog:[]};
 const kv=new Map([['D',copy(D)]]),images=new Map([['a.jpg',new Blob(['before'])]]),remote={},local=new Map([['lexora-gsync','1'],['lexora-gsynclast','1']/* v1159: eşitlenmiş cihaz; yeni cihaz drive-koruma-v1159'da */,['lexora-gclient','test.apps.googleusercontent.com']]);
 let duringPut=null,duringText=null,failArchive=false;let failWrite=false,failCommit=false,failImages=false,blocked=false,allow=false,fetches=0;
 function db(map){return {transaction(){const ops=[],t={error:null,objectStore(){return{get(k){let r={};queueMicrotask(()=>{r.result=copy(map.get(k));r.onsuccess?.()});return r},put(v,k){ops.push(['put',k,copy(v)])},delete(k){ops.push(['delete',k])},openCursor(){let r={};queueMicrotask(()=>{r.result=null;r.onsuccess?.()});return r}}},abort(){t.aborted=true}};queueMicrotask(()=>{if(t.aborted||(failArchive&&ops.some(o=>o[1]==='syncConflictCopies'))||((failWrite&&ops.some(o=>o[1]==='restoreRecovery'))||(failCommit&&ops.some(o=>o[1]==='D')))){t.error=Error('mock storage failure');t.onabort?.();return}for(const [op,k,v] of ops){if(op==='put')map.set(k,v);else map.delete(k)}t.oncomplete?.()});return t}}}
 const c={esc:v=>String(v).replace(/[&<>"]/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch])),D,window:null,booted:true,DV:0,noSave:false,saving:false,saveT:null,cur:0,urls:{},dataUrls:{},navigator:{locks:{request:async(name,opts,fn)=>fn(blocked?null:{name})}},confirm:()=>allow,document:{addEventListener(){},body:{classList:{contains(){return false}}}},localStorage:{getItem:k=>local.get(k),setItem:(k,v)=>local.set(k,v),removeItem:k=>local.delete(k)},setTimeout:(f,t)=>{if(t===20||t===50)queueMicrotask(f);return 0},setInterval(){},clearTimeout(){},dataDb:async()=>db(kv),dataPut:async d=>kv.set('D',copy(d)),idb:async()=>db(images),save(){c.DV++},flush:async()=>{},draw(){},go(){},toast(){},putImgs:async a=>{if(failImages)throw Error('mock image write error');for(const [k,v] of a)images.set(k,v)},fakeList:async()=>{fetches++;return Object.entries(remote).map(([name,f])=>({name,id:name,appProperties:{h:f.h}}))},fakePut:async(name,body,type,id,props)=>{remote[name]={data:JSON.parse(body),h:props.h};if(duringPut)duringPut(name);return name},fakeText:async id=>{if(duringText)duringText(id);return JSON.stringify(remote[id].data)}};
 c.window=c;vm.createContext(c);
 // Substitute only network boundary and UI progress; exercise real restore and merge code.
 vm.runInContext(sync.replace('const getText=','let getText=').replace('window.syncDebug={','list=fakeList;put=fakePut;getText=fakeText;setMsg=()=>{};window.testRun=run;window.syncDebug={'),c);

 const hash=o=>c.syncDebug.h53(JSON.stringify(o)),name='w-'+c.syncDebug.shard(key),h=hash({[key]:word});remote[name]={data:{[key]:copy(word)},h};kv.set('sync',{wh:{[key]:hash(word)},sh:{[name]:h}});
 return {c,kv,images,remote,name,key,local,duringPut:f=>duringPut=f,duringText:f=>duringText=f,failArchive:v=>failArchive=v,fetches:()=>fetches,failWrite:v=>failWrite=v,failCommit:v=>failCommit=v,failImages:v=>failImages=v,blocked:v=>blocked=v,allow:v=>allow=v};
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
 await run(f);assert.equal(f.c.D.words[f.key].tr,'eşitleme sırasında');assert.equal(f.c.D.words[f.key].sc.reps,9);assert.equal(f.remote[f.name].data[f.key].sc.reps,9);
 f.duringPut(null);await run(f);assert.equal(f.c.D.words[f.key].tr,'eşitleme sırasında');assert.equal(f.remote[f.name].data[f.key].tr,'eşitleme sırasında');assert.equal(f.remote[f.name].data[f.key].sc.reps,9);
 console.log('PASS (v807): edit during upload does not abort the run; both changes merge and the next run uploads the late edit.');
 f=fixture();await run(f);const old=f.kv.get('sync');old.wh[f.key]='older-client-baseline';f.kv.set('sync',old);f.c.D.words[f.key].tr='edited';changeRemote(f,w=>w.sc.reps=9);await assert.rejects(run(f),/Kelime çakışması/);
 console.log('PASS: stale group baseline from an older client cannot be reused.');
 const setupConflict=async()=>{const x=fixture();await run(x);x.c.D.words[x.key].tr='yerel <img src=x onerror=alert(1)>';x.c.D.words[x.key].amod=100;changeRemote(x,w=>{w.tr='uzak';w.amod=200});await assert.rejects(run(x),/Kelime çakışması/);return x};
 const getConflict=x=>x.kv.get('sync').wconf[x.key];
 const pick=(x,side)=>x.c.syncDebug.chooseConflict(getConflict(x).id,side);
 for(const side of ['L','R']){
  f=await setupConflict();const rec=getConflict(f);assert(rec.local.tr.startsWith('yerel'));assert.equal(rec.remote.tr,'uzak');
  const panel=f.c.syncDebug.conflictPanelHtml(f.kv.get('sync'),[]);assert(panel.includes('Bu cihazdaki kaydı koru'));assert(panel.includes('Drive’daki kaydı koru'));assert(panel.includes('&lt;img'));assert(!panel.includes('<img src=x'));
  await pick(f,side);assert.equal(f.c.D.words[f.key].tr,rec.local.tr);assert.equal(f.remote[f.name].data[f.key].tr,rec.remote.tr);await run(f);
  const exp=side==='L'?rec.local.tr:rec.remote.tr;assert.equal(f.c.D.words[f.key].tr,exp);assert.equal(f.remote[f.name].data[f.key].tr,exp);assert.equal(Object.keys(f.kv.get('sync').wconf).length,0);
  const copies=f.kv.get('syncConflictCopies');assert.equal(copies.length,1);assert.equal(copies[0].local.tr,rec.local.tr);assert.equal(copies[0].remote.tr,rec.remote.tr);assert.equal(copies[0].choice,side);await run(f);assert.equal(f.kv.get('syncConflictCopies').length,1);
  assert(f.c.syncDebug.conflictPanelHtml(f.kv.get('sync'),copies).includes('Çakışma kopyalarını indir'));
 }
 console.log('PASS: both choice directions preserve exact copies, UI escapes markup, next sync stable.');
 f=await setupConflict();const oldId=getConflict(f).id;f.c.D.words[f.key].tr='yeni yerel';await assert.rejects(f.c.syncDebug.chooseConflict(oldId,'R'),/Kayıt değişti/);assert.equal(f.remote[f.name].data[f.key].tr,'uzak');
 console.log('PASS: stale local version cannot be selected.');
 f=await setupConflict();await pick(f,'L');changeRemote(f,w=>w.tr='daha yeni uzak');await assert.rejects(run(f),/Kelime çakışması/);assert.equal(f.remote[f.name].data[f.key].tr,'daha yeni uzak');assert.equal(getConflict(f).choice,undefined);assert.equal(f.kv.has('syncConflictCopies'),false);
 console.log('PASS: stale remote choice rejected; new conflict requires confirmation.');
 f=await setupConflict();await pick(f,'R');f.failArchive(true);await assert.rejects(run(f),/mock storage failure/);assert(f.c.D.words[f.key].tr.startsWith('yerel'));assert.equal(f.remote[f.name].data[f.key].tr,'uzak');assert.equal(f.kv.has('syncConflictCopies'),false);
 console.log('PASS: archive write failure blocks replacement.');
 f=await setupConflict();await pick(f,'L');let reads=0;f.duringText(id=>{if(id===f.name&&++reads===2)changeRemote(f,w=>w.tr='yeniden değişti')});await assert.rejects(run(f),/Drive kaydı değişti/);assert.equal(f.remote[f.name].data[f.key].tr,'yeniden değişti');assert(f.c.D.words[f.key].tr.startsWith('yerel'));
 console.log('PASS: final remote re-read prevents applying choice to changed shard.');
 f=fixture();let k2='en:other';for(let i=0;f.c.syncDebug.shard(k2)!==f.c.syncDebug.shard(f.key);i++)k2='en:other'+i;
 f.c.D.words[k2]={w:'other',tr:'initial'};await run(f);f.c.D.words[f.key].tr='local a';f.c.D.words[k2].tr='local b';changeRemote(f,w=>w.tr='remote a');f.remote[f.name].data[k2].tr='remote b';f.remote[f.name].h=f.c.syncDebug.h53(JSON.stringify(f.remote[f.name].data));
 await assert.rejects(run(f),/Kelime çakışması/);let pending=Object.values(f.kv.get('sync').wconf)[0];await f.c.syncDebug.chooseConflict(pending.id,'L');await assert.rejects(run(f),/Kelime çakışması/);pending=Object.values(f.kv.get('sync').wconf).find(x=>!x.choice);await f.c.syncDebug.chooseConflict(pending.id,'R');await run(f);
 assert.equal(f.kv.get('syncConflictCopies').length,2);assert.equal(Object.keys(f.kv.get('sync').wconf).length,0);assert.equal(f.c.D.words[f.key].tr,f.remote[f.name].data[f.key].tr);assert.equal(f.c.D.words[k2].tr,f.remote[f.name].data[k2].tr);
 console.log('PASS: two conflicts in the same shard retain both decisions and copies.');

 // v681: one side never reviewed, other side reviewed and newer -> resolved without asking.
 const idleCase=async(prep)=>{const x=fixture();await run(x);const lw=x.c.D.words[x.key];lw.sc={t:0,reps:0};lw.lv=1;lw.s=1;lw.amod=100;lw.x=1;changeRemote(x,w=>{w.sc={t:1,reps:1,lr:150};w.lv=1;w.s=1;w.hint='uzak ipucu';w.amod=200});if(prep)prep(x);return x};
 f=await idleCase();await run(f);assert.equal(f.c.D.words[f.key].sc.reps,1);assert.equal(f.c.D.words[f.key].hint,'uzak ipucu');assert.deepEqual(copy(f.c.D.words[f.key]),f.remote[f.name].data[f.key]);
 assert.equal(Object.keys(f.kv.get('sync').wconf).length,0);let ac=f.kv.get('syncConflictCopies');assert.equal(ac.length,1);assert.equal(ac[0].choice,'R');assert.equal(ac[0].auto,true);assert.equal(ac[0].local.x,1);await run(f);assert.equal(f.kv.get('syncConflictCopies').length,1);
 console.log('PASS: unreviewed older local copy yields to reviewed newer Drive copy automatically; loser archived; second sync stable.');
 f=fixture();await run(f);f.c.D.words[f.key].sc={t:1,reps:1,lr:150};f.c.D.words[f.key].lv=1;f.c.D.words[f.key].s=1;f.c.D.words[f.key].amod=200;changeRemote(f,w=>{w.sc={t:0,reps:0};w.lv=1;w.s=1;w.x=1});await run(f);
 assert.equal(f.c.D.words[f.key].sc.lr,150);assert.equal(f.remote[f.name].data[f.key].sc.lr,150);assert.equal(f.kv.get('syncConflictCopies')[0].choice,'L');
 console.log('PASS: mirror case keeps the reviewed local copy and uploads it.');
 f=await idleCase(x=>{x.c.D.scUndo={at:500,map:{[x.key]:{}}}});await assert.rejects(run(f),/Kelime çakışması/);assert.equal(f.c.D.words[f.key].sc.reps,0);
 f=await idleCase(x=>{x.c.D.scUndo={at:120,map:{[x.key]:{}}}});await run(f);assert.equal(f.c.D.words[f.key].sc.reps,1);
 console.log('PASS: a plan reset is not undone by an older review; a review after the reset wins.');
 f=await idleCase(x=>{x.c.D.words[x.key].lv=3});await assert.rejects(run(f),/Kelime çakışması/);
 f=await idleCase(x=>{x.c.D.words[x.key].s=2});await assert.rejects(run(f),/Kelime çakışması/);
 f=await idleCase(x=>{x.c.D.words[x.key].flag=1});await assert.rejects(run(f),/Kelime çakışması/);
 f=await idleCase(x=>{x.c.D.words[x.key].tr='yerel yeni anlam';x.c.D.words[x.key].amod=300});await assert.rejects(run(f),/Kelime çakışması/);assert.equal(f.c.D.words[f.key].tr,'yerel yeni anlam');
 f=await idleCase(x=>{x.c.D.words[x.key].of='en:root'});await assert.rejects(run(f),/Kelime çakışması/);
 console.log('PASS: manual level, known mark, flag, newer local edit or identity change still ask.');
 let ph=f.c.syncDebug.conflictPanelHtml(f.kv.get('sync'),[]);assert(ph.includes('Drive’daki kaydı koru · daha yeni'));assert(/lx-btn-primary[^>]*syncConflictChoose\('[a-z0-9]+','R'\)/.test(ph));assert(!ph.includes('Bu cihazdaki kaydı koru ·'));
 console.log('PASS: conflict panel highlights the newer record.');

 // Many conflicting words in the same and different shards, plus a Drive-only card.
 const batchFixture=async()=>{
  const x=fixture();const keys=['de:birnen','de:perfekte',...Array.from({length:1000},(_,i)=>'en:batch'+i)];
  for(const k of keys)x.c.D.words[k]={w:k,tr:'first',s:1,lv:1};
  await run(x);
  for(const k of keys){
   x.c.D.words[k].tr='phone';x.c.D.words[k].amod=10;
   const file=x.remote['w-'+x.c.syncDebug.shard(k)];
   file.data[k].tr='cloud';file.data[k].amod=20
  }
  const only='de:cloudonly';x.remote['w-'+x.c.syncDebug.shard(only)].data[only]={w:'cloudonly',tr:'only'};
  for(const [name,file] of Object.entries(x.remote))if(name.startsWith('w-'))file.h=x.c.syncDebug.h53(JSON.stringify(file.data));
  x.c.syncNow=policy=>x.c.testRun(()=>{},true,policy);
  return {x,keys,only}
 };
 {
  const {x,keys,only}=await batchFixture();
  await assert.rejects(run(x),/Kelime çakışması: 1002/);
  assert.equal(Object.keys(x.kv.get('sync').wconf).length,keys.length);
  const before=x.fetches();await x.c.syncUseDevice();assert.equal(x.fetches(),before,'declined bulk action does nothing');
  x.allow(true);
  const result=await x.c.syncUseDevice();assert.equal(x.fetches(),before+1);
  const copies=x.kv.get('syncConflictCopies');assert.equal(copies.length,keys.length);
  assert(copies.every(c=>c.choice==='L'&&c.batch&&c.local.tr==='phone'&&c.remote.tr==='cloud'));
  for(const k of keys)assert.equal(x.remote['w-'+x.c.syncDebug.shard(k)].data[k].tr,'phone');
  assert.equal(x.c.D.words[only].tr,'only');assert.deepEqual(Object.keys(x.kv.get('sync').wconf),[]);
  await run(x);assert.equal(x.kv.get('syncConflictCopies').length,keys.length);
  x.c.D.words[x.key].tr='new local';changeRemote(x,w=>w.tr='new cloud');
  await assert.rejects(run(x),/Kelime çakışması/);
 }
 {
  const {x,keys}=await batchFixture();x.allow(true);
  let calls=0,consent;
  const result=await x.c.testRun(t=>{if(t.startsWith('Değişen kelimeler eşit')&&++calls===4)consent=x.c.syncUseDevice()},true);
  await consent;assert.equal(result.batch,keys.length);assert.equal(x.kv.get('syncConflictCopies').length,keys.length);
  assert.equal(Object.keys(x.kv.get('sync').wconf).length,0);
 }
 {
  const x=await setupConflict();x.c.syncNow=policy=>x.c.testRun(()=>{},true,policy);x.allow(true);
  x.failArchive(true);await assert.rejects(x.c.syncUseDevice(),/mock storage failure/);assert.equal(x.remote[x.name].data[x.key].tr,'uzak');
  x.failArchive(false);changeRemote(x,w=>w.tr='changed after confirmation');
  await assert.rejects(x.c.syncUseDevice(),/Kelime çakışması/);assert.equal(x.remote[x.name].data[x.key].tr,'changed after confirmation');
 }
 console.log('PASS: 1,002 conflicts in one batch, mid-run consent, Drive-only words, cancel, archive failure, later edits and no permanent preference.');
})().catch(e=>{console.error(e);process.exitCode=1});
