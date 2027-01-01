// O84 — run the dialog and its click handler with an isolated lesson.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const raw=[],st={fb:[]},D={texts:[{id:'x',l:'de'}],ctxSense:{}};
let modal,click,saved;
const env={console,D,lxHaz:{},esc:x=>x,lxCleanSense:x=>x,
 lxCumAnlam:{st:()=>st,scan:()=>raw},save(){saved=JSON.stringify({D,st})},
 document:{getElementById(){},createElement:()=>({dataset:{},querySelector:()=>({addEventListener:(_,fn)=>click=fn})}),body:{append:m=>modal=m}}};
env.window=env;vm.createContext(env);
for(const file of ['anlamsec.js','dershazir.js']){
 const code=fs.readFileSync(file,'utf8');vm.runInContext(code.slice(code.lastIndexOf('(function(){')),env);
}
const h=env.lxHaz,rule=(w,s)=>env.lxRule('de',w,s,'',[],0)?.part;
const s='Gut, das ist dein Zimmer.',k='de:das|1',g='de:guten|2';
assert.equal(rule('das',s),'bu');assert.equal(rule('das','Gut, das Zimmer ist frei.'),undefined);
assert.equal(rule('Frau','Das ist meine Frau. Sie heißt Katja.'),'eş');
assert.equal(rule('Frau','Das ist Frau Müller.'),undefined);
assert.equal(rule('Frau','Eine Frau wartet.'),undefined);
raw.push({s,w:'das',p:'bu',k},{s:'Guten Tag, ich heiße Akiko.',w:'Guten',p:'iyi',k:g},
 {s:'It was broken before it was broken.',w:'broken',p:'kırık',k:'en:broken|3#1'});
D.ctxSense[k]={a:1,fx:1,tr:'çevrilmez'};st.fb.push({k,lx:'çevrilmez (tanımlık)',r:{a:1,tr:'bu'}});
D.ctxSense[g]={a:1,tr:'merhaba',ph:'Guten Tag'};D.ctxSense[raw[2].k]={a:1,tr:'yıkık'};
const open=()=>{h.fark('x');return modal.innerHTML};
const html=open();assert.match(html,/<b>Guten Tag<\/b>/);assert.match(html,/before it was <b>broken<\/b>/);
assert.match(html,/iyi günler/);assert.doesNotMatch(html,/ disabled/);
function tap(i,v){
 const msg={},row={dataset:{i},querySelector:()=>msg};
 const buttons=['lx','ai'].map(v=>({dataset:{v},closest:()=>row,parentNode:{querySelectorAll:()=>buttons},setAttribute(k,v){this[k]=v}}));
 const btn=buttons.find(b=>b.dataset.v===v);click({target:{closest:()=>btn}});
 return [btn['aria-pressed'],msg.textContent];
}
assert.deepEqual(tap(1,'lx'),['true','Metne uygulandı · iyi günler']);
assert.equal(D.ctxSense[g].ph,'Guten Tag');Object.assign(D,JSON.parse(saved).D);Object.assign(st,JSON.parse(saved).st);
assert.match(open(),/data-v="lx" aria-pressed="true"><small>Lexora<\/small>iyi günler/);
assert.equal(tap(1,'ai')[0],'true');assert.equal(D.ctxSense[g].tr,'merhaba');
assert.equal(tap(0,'ai')[0],'true');assert.equal(D.ctxSense[k].tr,'bu');assert.equal(st.fb.length,0);
open();const old=D.ctxSense[g];env.save=()=>{throw Error('disk')};
assert.equal(tap(0,'lx')[0],undefined);assert.equal(D.ctxSense[g],old);assert.equal(st.fb.length,0);
D.ctxSense[g]={u:1,tr:'kişisel'};assert.equal(tap(0,'lx')[0],undefined);assert.equal(D.ctxSense[g].tr,'kişisel');
console.log('OK O84: German contexts, phrase and occurrence, tap, reopen, undo, failed save, concurrent edit');
