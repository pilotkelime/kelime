// Node-only integration checks for dictionary links, import safeguards and queue receipts.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(__dirname+'/../'+f+'.js','utf8');
const D={words:{},models:{}},storage=new Map(),status={};
let blob;
const c=vm.createContext({lxDriveFlow:()=>false,D,window:{addEventListener(){}},document:{addEventListener(){},getElementById:()=>status,
 createElement:()=>({click(){},remove(){}}),body:{append(){}}},URL:{createObjectURL:b=>{blob=b;return 'test'}},Blob,ymd:()=>'',setTimeout(fn,ms){if(!ms)fn()},setInterval(){},addEventListener(){},
 localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},
 confirm:()=>true,lxRedSet:()=>new Set(),lxIcon:String,lang:()=>'en',esc:String,save(){},syncLv(){},memo:()=>0,lxImp:()=>1,fill(){},sentsOfW:()=>[]});
const run=s=>vm.runInContext(s,c);
vm.runInContext(require('fs').readFileSync(__dirname+'/../langs.js','utf8'),c);/* v915: tek dil kaydı */
for(const f of ['lemma','ai','claudefix'])run(read(f));
run(read('lingq').match(/^const senseList=.*$/m)[0]);
for(const name of ['lxPhotoNorm','lxPhotoOld'])run(read('anki').match(new RegExp('^const '+name+'=.*$','m'))[0]);
run(read('imgslots').slice(read('imgslots').indexOf('function lxRepairScreen')));
const v={};c.lxRepairScreen(v);assert.match(v.innerHTML,/lxClaudeExport\('gaps'/);assert.doesNotMatch(v.innerHTML,/lxClaudeExport\('todo',1000/);// v759: ekranda tek düğme (eksiği olan kartlar); 'todo' akışı kodda duruyor
const a={tr:'ev / yapı',alt:{0:'hane'}},b={tr:'yapı / ev',alt:{1:'yuva'},note:{mid:1}};
c.mergeW(a,b);assert.equal(a.alt[0],'hane, yuva');assert.equal(a.mergedNotes[0].note.mid,1);
const orig={w:'table',l:'en',tr:'masa',en:'desk',s:2,sc:{due:555},cfx:7,imgs:['a.jpg']};
const form={w:'tables',s:1,imgs:['b.jpg'],tr:'masalar',ex:'Two tables.'};
const r={lemma:'table',senses:[{tr:'masa'}]};
D.words={'en:table':structuredClone(orig),'en:tables':structuredClone(form)};
assert.equal(c.lxPrepareForm('en:tables','tables','en',r),'en:table');
assert.deepEqual(D.words['en:table'],orig);assert.equal(D.words['en:tables'].lem,'en:table');assert.equal(D.words['en:tables'].imgs[0],'b.jpg');
D.words['en:tables']={...form,nolink:1};assert.equal(c.lxPrepareForm('en:tables','tables','en',r),null);
assert.equal(c.findLemma('en','tables'),null);
D.words={'en:glasses':{w:'glasses',s:1,tr:'gözlük'},'en:glass':{w:'glass',s:1,tr:'cam'}};
assert.equal(c.lxPrepareForm('en:glasses','glasses','en',{lemma:'glass',senses:[{tr:'gözlük'}]}),null);
D.words={'en:new':{w:'new',s:1,tr:'yeni'}};
assert.equal(c.findLemma('en','news'),null);
D.words={};c.aiApply=(k,obj)=>{D.words[k].tr=obj.senses.map(s=>s.tr).join(' / ')};
c.lxPrepareForm('en:tables','tables','en',r);assert.equal(D.words['en:tables'].of,'en:table');assert.equal(D.words['en:table'].tr,'masa');
const k='en:bank',w={w:'bank',l:'en',s:1,tr:'banka / kıyı',alt:{0:'şube'},imgs:['a','b'],sl:{0:2,1:4},sc:{t:2,due:900}};
D.words={[k]:w,[k+'#1']:{of:k,sn:1,flag:3,sc:{due:123}},[k+'#2']:{of:k,sn:2,sc:{due:456}}};
assert.equal(c.lxFlagMatch(w,'unchk'),true);assert.equal(c.lxFlagMatch(w,'grn'),false);
assert.equal(c.lxClaudeRow(k+'#1',D.words[k+'#1']).flag,3);
const s=(from,tr)=>({from,tr,en:'term',sentence:'A test example.',sentence_tr:'Örnek cümle.'});
const card={senses:[s(2,'kıyı'),s(1,'banka'),s(0,'yatırmak')]},x={key:k,rev:c.lxRevision(w),card};
assert.equal(c.lxClaudeCheck(x),'');assert.ok(c.lxClaudeCheck({...x,rev:0}));
assert.ok(c.lxClaudeCheck({...x,card:{senses:[s(1,'X'),s(2,'kıyı')]}}));
assert.ok(c.lxClaudeCheck({...x,card:{senses:[s(1,'ev')]}}));
c.lxSlotInfo=()=>[{ex:'abc'},{ex:'xyz'}];c.setLevel=()=>{w.sc.due=0};
c.lxClaudeApply(k,card);
assert.equal(w.imgs.join(','),'b,a');assert.equal(w.alt[1],'şube');assert.equal(w.sl[2],1);assert.equal(w.sc.due,900);
assert.equal(D.words[k+'#2'].sc.due,123);assert.equal(w.rd.join(','),'0,1');assert.ok(c.lxClaudeRow(k,w).cfx);
(async()=>{
 let applied=false;c.lxPhotoDialog=()=>({button:t=>{if(t.startsWith('Uygula'))applied=true},show(){},out:{}});c.lxClaudeReadFile=async()=>[{...x,rev:c.lxRevision(w)}];
 await c.lxClaudeImport([{},{}]);assert.equal(applied,false);
 for(let i=0;i<1802;i++)D.words['en:w'+i]={w:'w'+i,s:1};
 D.words['en:w0#1']={of:'en:w0',sn:1};D.words['en:skip']={s:3};D.words['de:schön']={s:2,w:'schön'};
 const before=JSON.stringify(D.words);
 const download=async()=>{blob=null;await c.lxClaudeExport('todo',1000);return blob?JSON.parse(await blob.text()).words:{}};
 let first=await download();assert.equal(Object.keys(first).length,1001);assert.ok(first['en:w0#1']);assert.ok(!first[k]);
 assert.equal(Object.keys(await download()).length,803);assert.equal(Object.keys(await download()).length,0);
 assert.equal(before,JSON.stringify(D.words));D.words['en:w1'].tr='yeni';assert.deepEqual(Object.keys(await download()),['en:w1']);
 c.lxTodoReset();assert.equal(Object.keys(await download()).length,1001);
 console.log('dictionary-safety OK')
})().catch(e=>{console.error(e);process.exitCode=1});
