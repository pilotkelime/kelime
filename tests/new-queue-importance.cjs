const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:400,height:850}})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(()=>{
 D.lang='en';D.words={};D.conf=undefined;conf().nm1=1;conf().newMinLv=2;
 const mk=(w,o)=>{D.words['en:'+w]={w,s:1,lv:2,tr:'x',hint:'ipucu',ex:'örnek',...o}};
 // Anki'den gelen yeni kartlar (kendi sırası)
 mk('zeta',{note:{cid:1,f:[]},sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,step:0,pos:2}});
 mk('alpha',{note:{cid:2,f:[]},sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,step:0,pos:1}});
 // Lexora'da eklenenler
 mk('rare',{tags:'Siklik::1_Nadir'});mk('common',{tags:'Siklik::3_Cok_sik',cefr:'A1'});mk('mid',{tags:'Siklik::2_Orta'});mk('lvl1',{lv:1,tags:'Siklik::3_Cok_sik'});
 mk('give up',{tags:'Siklik::3_Cok_sik',pos:'Phrasal verb'});
 // vadesi gelmiş Anki tekrarı
 mk('review',{note:{cid:3,f:[]},sc:{t:2,due:dayStart()-86400000,ivl:5,fac:2500,reps:3,lapses:0,step:0}});
 DV++;_nq=null;const cs=cards('@L:en'),q=newQueue('@L:en',cs).map(x=>x[0].slice(3));
 const c=counts('@L:en');
 return{q,c,pool:newPool(cs).length}});
console.log(JSON.stringify(r));
const ok=r.q.slice(0,2).join()==='alpha,zeta'&&r.q.indexOf('common')<r.q.indexOf('mid')&&r.q.indexOf('mid')<r.q.indexOf('rare')&&!r.q.includes('lvl1')&&r.q.includes('give up')&&r.c.r===1;
await p.evaluate(()=>{tab='rev';revLegacy()});await p.waitForTimeout(300);
const ui=await p.evaluate(()=>!!document.querySelector('.rev-queue')&&/Anki'den ilerlemeyi al/.test(document.querySelector('.rev-queue').textContent));
console.log(ok&&ui?'PASS':'FAIL',ok,ui);await b.close();process.exit(ok&&ui?0:1)})();
