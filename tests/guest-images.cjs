// Run from repo root with Node 18+. Google Drive and the device storage are simulated.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const ex=['The induction for new employees lasts a week.', 'Magnetic induction creates current.', 'We reached the result by induction.'];
const key='en:induction',images=new Map(),requests=new Map(),guest='guest@example.org';
let now=100000000,bad=true,fail=true;
const hash=fs.readFileSync('imgslots.js','utf8').split('function lxSlotHash')[1].split('//')[0];
function device(g){
 const ls=new Map([['lexora-gclient','id']]),tasks=[],w={s:1,w:'induction',tr:'ok',lv:g?1:4,slots:ex.map((ex,i)=>({ex,img:g?'':'pic'+i}))};
 const ctx={D:{words:{[key]:w}},DV:1,document:{visibilityState:'visible',body:{classList:{contains:()=>false}},addEventListener(){},getElementById(){}},
 Date:{now:()=>now},localStorage:{getItem:k=>ls.get(k),setItem:(k,v)=>ls.set(k,v)},navigator:{onLine:true},booted:true,noSave:false,tab:'lib',
 setTimeout:(f,d)=>tasks.push([f,d]),setInterval:f=>tasks.push([f,30000]),Blob,console,
 lxGuest:Object.assign(()=>g,{dir:{ek:'ek'}}),lxG:{SCOPES:[],has:()=>true},lxDrvOk:()=>true,lxKonukDers:{on:()=>true,dirs:async()=>({out:'out'})},
 lxSlotInfo:w=>w.slots,lxFl:()=>false,lxSfl:()=>[],lxPhotoNorm:s=>s.replace(/[^a-zA-Z0-9]+/g,' ').trim(),
 lxDriveRoTok:async()=>1,getImg:async nm=>new Blob([nm.repeat(100)],{type:'image/jpeg'}),
 lxRepairGuard:f=>f(),lxSlotCommit:async(items,read)=>{for(const i of items)w.slots[i.j].img=(await (await read(i.img)).text()).slice(0,4);return {imgs:items.length}},
 lxDrvTx:{outPut:async(t,d,tag,name,b)=>{if(g)requests.set('req',JSON.parse(await b.text()));else{if(fail){fail=false;throw Error('offline')}images.set(name,b)}}},
 lxDrv:{ftok:async()=>1,getAgain:async url=>{
 const u=new URL(url),q=u.searchParams.get('q'),id=u.pathname.split('/').pop();
 if(q){if(g&&bad){bad=false;throw Error('read failed')}
 return {ok:true,json:async()=>({files:g?[...images.keys()].map(name=>({id:name,name,mimeType:'image/jpeg'})):q.includes('sharedWithMe')?[]:[{id:'reject',owners:[{emailAddress:'other@example.org'}]},{id:'req',owners:[{emailAddress:guest}]}]})}}
 if(id==='reject')throw Error('unknown');
 return {ok:true,json:async()=>id==='ek'?{permissions:[{emailAddress:guest}]}:requests.get(id),blob:async()=>images.get(id)}
 }}};
 ctx.window=ctx;vm.runInNewContext('function lxSlotHash'+hash+fs.readFileSync(process.env.SOURCE||'konukresim.js','utf8'),ctx);
 return {api:ctx.lxKonukResim,w,tasks,tick:()=>tasks.find(x=>x[1]===30000)[0]()};
}
(async()=>{
 const k=device(true),o=device(false);
 await k.api.run();assert.deepEqual(requests.get('req')?.w[key],['5w0hzv','f3g8dc','d3uy8h']);
 assert.equal(await o.api.run(),2);now+=30001;assert.equal(await o.tick(),1);
 assert.equal(await k.tick(),3);assert.deepEqual(k.w.slots.map(s=>s.img),['pic0','pic1','pic2']);
 assert.equal(k.w.lv,1);assert.equal(o.w.lv,4);assert.equal(await o.api.run(),0);
 k.api.wake();k.api.wake();assert.equal(k.tasks.filter(x=>x[1]===1800).length,1);
 console.log('PASS: three matching slots, failed listing, upload retry, independent grades, debounce')
})().catch(e=>{console.error(e);process.exitCode=1})
