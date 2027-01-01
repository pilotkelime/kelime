const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const noop=()=>{},S=['The pilot checked the weather before departure.','Thick fog closed the airport this morning.','The flight was delayed by two hours.'];
const x={l:'en',id:'a',cues:S.map(t=>({t}))},D={texts:[x],words:{'en:weather':{sc:{lapses:3}}},anPrep:{}};
let m='off',provider=false,guest=false,reply,fail=false,calls=0;
const uploads=[],env={window:null,console,save:noop,crypto,Blob,D,navigator:{onLine:true},document:{visibilityState:'visible'},setInterval:noop,setTimeout:noop,booted:true,
 lxGuest:()=>guest,lxHaz:{gate:()=>m==='auto',mode:()=>m,link:()=>true},localStorage:{getItem:()=>provider?'yes':null},aiCfg:()=>({key:'dummy'}),lxDriveRoTok:async()=>1,
 lxDrv:{ftok:async()=>1},lxDrvTx:{dirs:async()=>({out:'out',inn:'in'}),outPut:async(t,d,k,n,b)=>uploads.push(JSON.parse(await b.text())),api:async(path,t,blob)=>blob?new Blob([JSON.stringify(reply)]):{files:[{id:'result'}]}}};
env.window=env;vm.createContext(env);
for(const p of ['gramerdepo.js','coach.js'])vm.runInContext(fs.readFileSync(p,'utf8'),env);
const C=env.lxCoach,h=env.lxGramDepo.key(x),job=()=>D.anPrep.coach[h];
const item={kind:'cloze',i:0,evidence:S[0],ask:S[0].replace('weather','____'),answer:'weather',wrong:['fog','pilot','cloud'],why:'Hava durumunu kontrol etti.'};
const checks=[{index:0,ok:true,reason:'Kaynakla aynı.'}],base={h,format:'lexora-coach-result-1'};
env.aiJsonOne=async(p,k)=>{assert.equal(k,'gemini');calls++;if(fail)throw Error('quota');return p.startsWith('Independent')?{checks}:{items:[item]}};
(async()=>{
 C.queue(x);assert.equal(D.anPrep.coach,undefined);
 m='man';C.queue(x);assert.equal(D.anPrep.coach,undefined);
 m='auto';guest=true;C.queue(x);assert.equal(D.anPrep.coach,undefined);guest=false;
 const local=C.local(x,S);assert.equal(local[0].answer,'weather');
 C.mark('en:pilot',false);C.mark('en:pilot',false);assert.equal(C.local(x,S)[0].answer,'pilot');
 C.mark('en:pilot',true);C.mark('en:pilot',true);assert.equal(C.local(x,S)[0].answer,'weather');
 C.queue(x,'on1');C.queue(x,'',false,'gr1');env.navigator.onLine=false;await C.tick();assert.equal(uploads.length,0);
 env.navigator.onLine=true;await Promise.all([C.tick(),C.tick()]);assert.equal(uploads.length,1);
 assert.equal(uploads[0].grammar,'gr1');assert.equal(uploads[0].sentences[0].focus,'weather');assert.equal(calls,0);
 assert.throws(()=>C.receive(job(),{...base,batch:'foreign'},S));
 assert.throws(()=>C.validate(S,[{...item,evidence:'Invented'}]));
 assert.throws(()=>C.validate(S,[{...item,wrong:['Weather!','fog','sun']}]));
 reply={...base,batch:job().batch,author:'ChatGPT',items:[item],excluded:[{i:0,evidence:S[0],answer:'weather',reason:'Test'}]};
 job().next=0;await C.tick();assert.equal(job().stage,'draft');
 assert(!C.allowed(x,{si:0,pre:'The pilot checked the ',ans:'weather',post:' before departure.'}));
 assert.throws(()=>C.judge(job(),checks,'ChatGPT'));assert.throws(()=>C.judge(job(),[],'Claude'));
 provider=true;await C.tick();assert.equal(job().reviewer,'Gemini');assert.equal(job().stage,'done');
 delete D.anPrep.coach[h];C.queue(x,'on2');await C.tick();assert.equal(job().author,'Gemini');
 reply={...base,batch:job().batch,reviewer:'ChatGPT',checks:[{...checks[0],ok:false}]};job().next=0;await C.tick();assert.equal(job().reviewer,'ChatGPT');assert.equal(job().checks[0].ok,false);
 delete D.anPrep.coach[h];fail=true;C.queue(x);await C.tick();assert.ok(job().fallback);assert.equal(uploads.at(-1).author,'');
 assert(!JSON.stringify(uploads).match(/dummy|lapses|coachErrors/));
 const old=job();x.ed=2;x.cues[0].t='The pilot checked the ceiling before departure.';old.next=0;await C.tick();assert.equal(job(),undefined);
 console.log('OK: lesson gating, personal ranking, dual review, evidence, rejected grammar, provider fallback, stale source');
})().catch(e=>{console.error(e);process.exitCode=1});
