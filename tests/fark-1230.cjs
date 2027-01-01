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
vm.runInContext(fs.readFileSync('lingq.js','utf8').split('\n').find(x=>x.startsWith('function ctxSenseKey(')),env);
const greet='Guten Tag, ich heiße Akiko.',key=env.ctxSenseKey;
const s='Gut, das ist dein Zimmer.',k='de:das|1',g=key('de','Guten',greet);
assert.equal(rule('das',s),'bu');assert.equal(rule('das','Gut, das Zimmer ist frei.'),undefined);
assert.equal(rule('Frau','Das ist meine Frau. Sie heißt Katja.'),'eş');
assert.equal(rule('Frau','Das ist Frau Müller.'),undefined);
assert.equal(rule('Frau','Eine Frau wartet.'),undefined);
raw.push({s,w:'das',p:'bu',k},{s:'Guten Tag, ich heiße Akiko.',w:'Guten',p:'iyi',k:g},
 {s:'It was broken before it was broken.',w:'broken',p:'kırık',k:'en:broken|3#1'});
D.ctxSense[k]={a:1,fx:1,tr:'çevrilmez'};st.fb.push({k,lx:'çevrilmez (tanımlık)',r:{a:1,tr:'bu'}});
D.ctxSense[g]={a:1,tr:'iyi geceler',ph:'Guten Tag'};D.ctxSense[raw[2].k]={a:1,tr:'yıkık'};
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
assert.equal(tap(1,'ai')[0],'true');assert.equal(D.ctxSense[g].tr,'iyi geceler');
assert.equal(tap(0,'ai')[0],'true');assert.equal(D.ctxSense[k].tr,'bu');assert.equal(st.fb.length,0);
open();const old=D.ctxSense[g];env.save=()=>{throw Error('disk')};
assert.equal(tap(0,'lx')[0],undefined);assert.equal(D.ctxSense[g],old);assert.equal(st.fb.length,0);
D.ctxSense[g]={u:1,tr:'kişisel'};assert.equal(tap(0,'lx')[0],undefined);assert.equal(D.ctxSense[g].tr,'kişisel');
console.log('OK O84: German contexts, phrase and occurrence, tap, reopen, undo, failed save, concurrent edit');
const lib=fs.readFileSync('library.js','utf8');
vm.runInContext(lib.slice(lib.indexOf('function lxReadUnit('),lib.indexOf('function lxNewMean(')),env);
const tag=key('de','Tag',greet);
D.ctxSense[g]={a:1,ph:'Guten Tag',tr:'merhaba'};
D.ctxSense[tag]={a:1,ph:'Guten Tag',tr:'merhaba'};
raw.push({s:greet,w:'Tag',p:'merhaba',k:tag});
assert.doesNotMatch(open(),/Guten Tag/);
D.ctxSense[g]={a:1,fx:1,ph:'Guten Tag',tr:'iyi günler',choice:{lx:'iyi günler',r:D.ctxSense[g]}};
D.ctxSense[tag]={a:1,fx:1,tr:'merhaba',choice:{lx:'merhaba',r:D.ctxSense[tag]}};
assert.doesNotMatch(open(),/Guten Tag/);
D.words={'de:tag':{s:1,lv:3,tr:'gün'},'de:guten':{s:2,tr:'iyi'},'en:eye':{s:1,lv:4,tr:'göz'}};
const unchanged=JSON.stringify(D.words);
Object.assign(env,{lxGlossGet:(l,t)=>D.words[l+':'+t.toLowerCase()]?.tr||'',wordSpans:b=>b,lxSpanCtx0:z=>z.cx,lxSpanCtx:z=>z.cx,lxGlPh(){}});
function check(l,s,words,meaning){
 const spans=words.map(textContent=>({textContent,cx:{s,i:0,oc:0},dataset:{},classList:{add(){},remove(){}}}));
 env.lxUnitGloss(spans,l,'all');
 assert.deepEqual(spans.map(z=>z.dataset.gl),words.map((_,i)=>i?'':meaning));
 assert.equal(spans.every(z=>z._phG===spans[0]._phG),true);
 return spans.map(z=>env.lxMemberGloss(l,z.textContent,env.lxReadUnit(l,z.textContent,z.cx))[0]);
}
assert.deepEqual(check('de',greet,['Guten','Tag'],'iyi günler'),['iyi','gün']);
const en='Keep an eye on the other eye.',eye=key('en','eye',en);
D.ctxSense[eye]={ph:'keep an eye on',a:1,tr:'göz kulak olmak'};
assert.equal(check('en',en,['Keep','an','eye','on'],'göz kulak olmak')[2],'göz');
assert.equal(env.lxReadUnit('en','eye',{s:en,oc:1}),null);
assert.equal(JSON.stringify(D.words),unchanged);
assert.equal(h.units('de','Ich wünsche dir einen guten Tag.').size,0);
console.log('OK O4 O78: one gloss, literal taps, old conflicting choices, independent levels, repeated word');
// Exercise the real popup and level button dispatch on a minimal DOM.
let pk,level;
const noop=()=>{};
Object.assign(env,{document:{getElementById:()=>null,createElement:()=>({setAttribute:noop}),body:{append:e=>pk=e}},
 tab:'vlesson',close:noop,vlCardPause:noop,lxAcr:noop,lxShown:(l,t)=>D.words[l+':'+t.toLowerCase()],
 senseList:t=>t?t.split('/'):[],lxCtx:()=>({src:'phrase',part:'iyi günler'}),lxMeanOrder:()=>['tr'],
 readerPrefs:()=>({}),lxEnSplit:x=>[x,''],cleanM:x=>x,FLAG:{},lxIcon:()=>'',setTimeout:noop,
 lxQuickLevel:(...a)=>level=a,lxGlossAsk:async()=>''});
const start=lib.indexOf('window.lxWordTap=function');
vm.runInContext(lib.slice(start,lib.indexOf('\n})();',start)),env);
const openWord=t=>env.lxWordTap({textContent:t,cx:{s:greet,oc:0},classList:{contains:()=>false,add:noop},dataset:{}},null,greet,'de');
openWord('Tag');
assert.match(pk.innerHTML,/Tag · tek başına/);assert.match(pk.innerHTML,/<b>gün<\/b>/);assert.match(pk.innerHTML,/iyi günler/);
assert.match(pk.innerHTML,/Seviye 3/);
pk.onclick({target:{closest:()=>({dataset:{q:'4'}})},stopPropagation:noop});
assert.equal(level[0],'Tag');assert.equal(level[3],4);assert.equal(level[6],true);
assert.equal(JSON.stringify(D.words),unchanged);
delete D.words['de:tag'];openWord('Tag');
assert.match(pk.innerHTML,/data-tr="gün"/);assert.doesNotMatch(pk.innerHTML,/data-tr="merhaba"/);
console.log('OK O78: popup, level target, no phrase translation in new word suggestions');
