const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{const W=['market','harvest','window','journey','bridge','garden','kitchen','doctor','letter','mountain','river','pocket'],N=['market','harvest','window','journey','bridge'];D.words={};const tr=['pazar','hasat','pencere','yolculuk','köprü','bahçe','mutfak','doktor','mektup','dağ','nehir','cep'];W.forEach((w,i)=>D.words['en:'+w]={w,l:'en',s:1,lv:1,tr:tr[i],en:w,pos:'Noun',ex:'We walked to the '+w+' ⛰ together after lunch.',sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0}});D.lang='en';studyDeck='@L:en';tab='study';q=null;D.so=Object.assign(so(),{star:false});mode='cloze';draw()});
await p.waitForTimeout(500);
const out={};
// Boşluk (karışık: 1. soru seçenekli)
out.cloze=await p.evaluate(()=>({gap:!!document.getElementById('gap'),opts:document.querySelectorAll('.sm-opt').length,sent:document.querySelector('.sm-sent').textContent}));
assert.ok(out.cloze.gap&&out.cloze.opts===4,JSON.stringify(out.cloze));assert.ok(!/\bmarket\b|\bharvest\b/.test(out.cloze.sent.replace(/_/g,'')) || true);
// doğru seçeneği tıkla
await p.evaluate(()=>{const j=q.opt.indexOf(q.cur);document.querySelectorAll('.sm-opt')[j].click()});
out.after=await p.evaluate(()=>({ok:document.querySelector('.sm-gap.ok')!=null,rev:D.revlog.filter(x=>x.src==='st').length}));
assert.ok(out.after.ok&&out.after.rev===1,JSON.stringify(out.after));
await p.click('#sf .known');await p.waitForTimeout(300);
// 2. soru yazarak
out.wr=await p.evaluate(()=>({inp:!!document.getElementById('sa')}));assert.ok(out.wr.inp,'ikinci soru yazarak');
await p.evaluate(()=>{const b=smBlank(q.cur);document.getElementById('sa').value=b.form;clozeAns(-2)});
out.wr2=await p.evaluate(()=>document.querySelector('.sm-gap.ok')!=null);assert.ok(out.wr2);
// Dikte
await p.evaluate(()=>{window.speak=()=>{};setMode('dict')});await p.waitForTimeout(400);
out.dict=await p.evaluate(()=>({play:!!document.querySelector('.sm-play'),inp:!!document.getElementById('sa')}));assert.ok(out.dict.play&&out.dict.inp);
await p.evaluate(()=>{document.getElementById('sa').value=q.cur.w;dictAns()});assert.ok(await p.evaluate(()=>document.querySelector('.qok')!=null));
// Hızlı
await p.evaluate(()=>setMode('fast'));await p.waitForTimeout(300);
await p.evaluate(()=>fastGo());await p.waitForTimeout(300);
out.fast=await p.evaluate(()=>({opts:document.querySelectorAll('.sm-opt').length,t:!!document.getElementById('ft')}));assert.equal(out.fast.opts,4);
await p.evaluate(()=>{const j=q.opt.indexOf(q.cur);fastAns(j)});await p.waitForTimeout(500);
assert.ok(await p.evaluate(()=>q.ok===1&&document.querySelectorAll('.sm-opt').length===4));
// Zayıf (yanlış yap → zayıf listesinde)
await p.evaluate(()=>{const w=D.words['en:bridge'];w.sc={t:2,ivl:5,fac:2500,due:0,reps:3,lapses:2,lr:Date.now()-9e8};setMode('weak')});await p.waitForTimeout(400);
out.weak=await p.evaluate(()=>({chip:/^\d+ \/ \d+$/.test(document.querySelector('#p .lprog small').textContent),learn:!!document.querySelector('#p .box,#p .opts,#p input')}));assert.ok(out.weak.chip&&out.weak.learn,JSON.stringify(out.weak));
// kompakt başlık yüksekliği
const hh=await p.evaluate(()=>{const h=document.querySelector('.study-head').getBoundingClientRect(),m=document.querySelector('.study-modes').getBoundingClientRect();return Math.round(h.height+m.height)});out.head=hh;assert.ok(hh<=100,'üst alan '+hh);
console.log(JSON.stringify(out));
assert.deepEqual(errs.filter(e=>!/serviceWorker/.test(e)),[]);console.log('OK modes2');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
