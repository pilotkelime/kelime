const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const now=Date.now(),mk=(w,sc)=>({w,l:'en',s:1,lv:1,tr:'a',en:'b',sc});
 D.words={'en:new':mk('new',{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0}),'en:rev':mk('rev',{t:2,ivl:10,fac:2500,due:dayStart(now)-DAY,reps:3,lapses:0,lr:now-3*DAY}),'en:fut':mk('fut',{t:2,ivl:10,fac:2500,due:dayStart(now)+5*DAY,reps:3,lapses:0,lr:now-3*DAY}),'en:fut2':mk('fut2',{t:2,ivl:10,fac:2500,due:dayStart(now)+5*DAY,reps:3,lapses:0,lr:dayStart(now)+1}),'en:rev2':mk('rev2',{t:2,ivl:30,fac:2500,due:dayStart(now)+5*DAY,reps:3,lapses:0,lr:now-3*DAY})};
 const o={};o.newOk=lxStudyRes('en:new',true);o.newT=D.words['en:new'].sc.t;o.newAgain=lxStudyRes('en:new',true);
 o.revOk=lxStudyRes('en:rev',true);o.revIvl=D.words['en:rev'].sc.ivl;o.lvRev=D.words['en:rev'].lv;
 o.futOk=lxStudyRes('en:fut',true);o.futIvl=D.words['en:fut'].sc.ivl;
 o.fut2Ok=lxStudyRes('en:fut2',true);o.fut2Ivl=D.words['en:fut2'].sc.ivl;o.futLv=[D.words['en:fut'].s,D.words['en:fut'].lv];
 o.wrong=lxStudyRes('en:fut2',false);o.futT=D.words['en:fut2'].sc.t;o.lapse=D.words['en:fut2'].sc.lapses;
 o.explicit=lxStudyRes('en:rev2',4);o.exIvl=D.words['en:rev2'].sc.ivl;
 o.known=lxStudyRes('en:rev2',5);o.knS=D.words['en:rev2'].s;
 o.log=D.revlog.filter(x=>x.src==='st').length;return o});
console.log(JSON.stringify(r));
assert.equal(r.newOk,1);assert.notEqual(r.newT,0,'yeni kart öğrenmeye girdi');assert.equal(r.newAgain,0,'20 dk içinde ikinci doğru işlenmez');
assert.equal(r.revOk,1);assert.ok(r.revIvl>10,'vadesi gelen doğru: aralık uzar');
/* v1013: vadesi gelmemiş doğru da işler, ama günde bir kez; bilinen yapmaz */assert.equal(r.futOk,1);assert.ok(r.futIvl>10,'vadesi gelmemiş doğru: aralık uzar');assert.equal(r.fut2Ok,0);assert.equal(r.fut2Ivl,10,'aynı gün ikinci doğru işlenmez');assert.equal(r.futLv[0],1);assert.ok(r.futLv[1]<=4);
assert.equal(r.wrong,1);assert.equal(r.lapse,1,'yanlış: unutma sayılır');
assert.equal(r.explicit,1);assert.ok(r.exIvl>30,'elle Kolay her zaman işler');assert.equal(r.known,1);assert.equal(r.knS,2);
// Kart modu puan düğmeleri
const ui=await p.evaluate(()=>{D.words={};const now=Date.now();['a','b','c'].forEach(w=>D.words['en:'+w]={w,l:'en',s:1,lv:1,tr:'anlam '+w,en:w,deck:'T',sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0}});studyDeck='';tab='study';mode='fc';q=null;so().star=false;try{draw()}catch(e){return{err:String(e)}}
 q={list:Object.values(D.words),i:0,ok:0,flip:true};draw();return{rate:document.querySelectorAll('.study-rate button').length}});
console.log(JSON.stringify(ui));
assert.deepEqual(errs.filter(e=>!/serviceWorker/.test(e)),[]);console.log('OK study-sync');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
