// node tests/yerel-ders.cjs
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');
const noop=()=>{},no=()=>false,one=x=>x,element=()=>({style:{},children:[],append(e){this.children.push(e)},replaceChildren(){this.children=[]}});
const box=element(),m={isConnected:true,querySelector:()=>box};
const env={console,performance,setTimeout:(f,d)=>d<1000?setTimeout(f,d):null,setInterval:noop,addEventListener:noop,navigator:{onLine:true},
 document:{addEventListener:noop,createElement:element,visibilityState:'visible'},booted:true,
 localStorage:{getItem:()=>null},D:{hzAi:false,ctxSense:{},texts:[],words:{}},tab:'lesson',cur:0,
 save:noop,saveUi:noop,lxDecorRefresh:noop,fixHy:one,lxSmallNo:no,lxCodeInSent:no,lxPhOf:no,lxPn:no,
 lessonTranslation:()=>'',senseList:s=>s.split(' / '),lxCleanSense:one,cleanM:one,mix:one,lev:()=>4,
 fetch:()=>{throw Error('unexpected network')},sentsOf:x=>[[0,x.t.length]]};
env.window=env;vm.createContext(env);
const run=s=>vm.runInContext(s,env);
run(read('lingq.js').split('\n').filter(s=>/^(const TOKRX=|function (ctxSenseKey|lxOccs)\()/.test(s)).join('\n'));
run(read('anlamdepo.js').replace('window.lxCumAnlam={','window.lxCumAnlam={review,learn,'));
run(read('dershazir.js'));run(read('modes2.js'));run(read('gramerdepo.js'));run(read('gramer.js'));env.IRR_EN={};env.so=()=>({});
const {D,ctxSenseKey:key,lxLrn:predict,lxCumAnlam:C}=env;
const add=(l,w,t,st,flag={u:1})=>{
 const id=String(D.texts.length);D.texts.push({id,l,t});
 if(st)D.ctxSense[key(l,w,t,0)]={...flag,st};
 const p=C.st();(p.by??={})[id]='ajan';p.lrv=(p.lrv||0)+1;
};
async function ready(){while(!C.learn().done)await new Promise(r=>setTimeout(r,16))}
(async()=>{
 add('en','bank','The river bank was wet.','kıyı');
 add('en','bank','Visit our bank today.','banka',{a:1});
 await ready();
 assert.equal(predict('en','bank','A river bank near here.').st,'kıyı');
 assert.equal(predict('en','bank','My bank offers credit.'),null);
 assert.equal(predict('en','bank','A river bank and a bank.'),null);
 assert.equal(predict('en','bank','A river bank and a bank.',0).st,'kıyı');
 assert.equal(predict('de','Bank','A river Bank near here.'),null);
 add('en','bank','Another river bank downstream.','banka');await ready();
 assert.equal(predict('en','bank','A river bank near here.'),null);
 for(const [l,w,left] of [['de','Schloss','altes'],['ru','замок','старый']]){
  add(l,w,left+' '+w+' ...','şato');await ready();
  assert.equal(predict(l,w,'... '+left+' '+w).st,'şato');
 }
 assert.equal(await env.lxHaz.fire(true),false);
 assert.equal(env.lxHaz.gate(D.texts[0]),false);
 const x={id:'lesson',l:'en',cues:[{t:'A new bank opens.'},{t:'A bank near another bank.'}]};
 env.cur=D.texts.push(x)-1;D.words['en:bank']={w:'bank',tr:'banka / kıyı'};
 env.lxCtx=(l,w,c,s)=>D.ctxSense[key(l,w,s)]?{src:'user',i:0,sure:true}:{src:'first',i:0,sure:false};
 C.open=noop;
 const click=t=>{const b=box.children.find(b=>b.textContent===t);assert.ok(b,t);b.onclick()};
 await C.review(x,m);click('Anlam seç · 1');click('banka');
 const k=key('en','bank',x.cues[0].t);
 assert.equal(D.ctxSense[k].u,1);click('Geri al');assert.equal(D.ctxSense[k],undefined);
 const cards=[['bank','banka'],['river','nehir'],['shore','sahil / banka'],['cash','nakit'],['cash','para'],['Geld','para'],['note','not']].map(([w,tr],i)=>({w,tr,s:i===6?3:1,ex:'A river bank.'}));
 env.q={km:new Map(cards.map((c,i)=>[c,(i===5?'de:':'en:')+c.w]))};
 assert.deepEqual(Array.from(env.smDistract(cards[0],cards,3),x=>x.w),['cash']);
 console.log('OK • EN DE RU • context, conflict, repeat, offline, review, undo, distractors');
 assert.equal(await env.lxGramDepo.send(true),0);
 assert.equal(await C.send(true),0);
 const g={id:'g',l:'de',cues:[{t:'Wir gehen mit dem Hund spazieren.'}]};
 env.cur=D.texts.push(g)-1;
 await C.review(g,m);click('Gramer çalış');
 await new Promise(r=>setTimeout(r,80));
 click('dem');assert.ok(box.children.some(e=>e.textContent===g.cues[0].t));
 const q={si:0,tp:'test',pre:'They ',ans:'have been',post:' home today.',opts:['have  been','has been'],ex:'Bu bir deneme cümlesidir.'};
 assert.equal(env.lxGramDepo.valid('en',['They have been home today.'],q,new Map([['test',1]])),null);
 for(let i=0;i<3;i++)add('en','engagement','Film '+i+' engagement '+(i?'here':'in Paris'),'gösterim',{a:1});
 await ready();assert.equal(predict('en','engagement','A short engagement in London.').st,'gösterim');
 const big={id:'long',l:'en',cues:Array.from({length:3000},(_,i)=>({t:'We crossed the river bank in July '+i+'.'}))};
 D.texts.push(big);C.st().lrv++;let tick=false;setTimeout(()=>tick=true,0);
 await ready();assert.ok(tick,'long index should yield');
 const old=key('en','engagement','Film 0 engagement in Paris');delete D.ctxSense[old];
 assert.equal(predict('en','engagement','A short engagement in London.'),null);
 console.log('OK • grammar and validation, AI fallback, 3000 cues, deletion');
 // Simulate Drive in memory. The test never submits a real lesson.
 const sample={id:'new',l:'en',n:'Test',cues:['We see a young dog.','They have been here before.','He is in the garden.','It is a sunny morning.'].map(t=>({t}))};
 D.texts=[sample];D.hzAi=true;D.hzMan=false;
 env.lxHaz.rank=()=>new Map([[sample,2]]);
 env.Blob=Blob;const uploads=[];
 env.lxDrv={ftok:async()=>''};
 env.lxDrvTx={dirs:async()=>({out:'out',inn:'inn'}),outPut:async(t,d,b,n,blob)=>{uploads.push(JSON.parse(await blob.text()));return{id:'test'}}};
 env.navigator.onLine=false;
 assert.equal(await env.lxGramDepo.send(false),0);
 env.navigator.onLine=true;
 assert.equal(await env.lxGramDepo.send(false),1);
 assert.equal(await env.lxGramDepo.send(false),0);
 assert.equal(uploads.length,1);assert.equal(uploads[0].lessons[0].s.length,4);
 D.hzAi=false;
 assert.equal(await env.lxGramDepo.send(true),0);
 console.log('OK • simulated Drive upload, offline and duplicate suppression');
})().catch(e=>{console.error(e);process.exitCode=1});
