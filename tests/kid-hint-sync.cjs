const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const sc={t:0,due:0,ivl:0,fac:0,reps:0,lapses:0};D.words['en:mass']={w:'mass',l:'en',s:1,tr:'a',hint:'YENI',pos:'Noun',cefr:'B2',category:'Fizik',cfx:5,spl:2};D.words['en:mass#1']={w:'mass',l:'en',s:1,of:'en:mass',sn:1,hint:'ESKI',pos:'Verb',cefr:'C2',category:'Askeri',sc};const n=senseSyncLazy();DV++;senseSyncLazy();const c=D.words['en:mass#1'];return{n,h:c.hint,p:c.pos,c:c.cefr,g:c.category}});
console.log(JSON.stringify(r));assert.deepEqual(r,{n:r.n,h:'YENI',p:'Noun',c:'B2',g:'Fizik'});assert.deepEqual(errs.filter(e=>!/serviceWorker/.test(e)),[]);console.log('OK kid-hint-sync');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
