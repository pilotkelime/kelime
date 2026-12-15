// Tekrar sekmesi: Anki modu / LingQ modu seçimi
const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.lang='en';['house','apple','tree'].forEach((w,i)=>{D.words['en:'+w]={w,l:'en',s:1,lv:2,tr:'x',hint:'ipucu',ex:'örnek',deck:'D1',due:Date.now()-1000,addAt:Date.now()}});save();setAppLang('en');go('rev')});await p.waitForTimeout(700);
const r=await p.evaluate(()=>({cards:[...document.querySelectorAll('.rc-card b:first-of-type')].map(e=>e.textContent),nav:getComputedStyle(document.getElementById('nav')).display!=='none',ad:!!document.querySelector('.ad')}));
console.log(JSON.stringify(r));assert.ok(r.cards.includes('Anki modu')&&r.cards.includes('LingQ modu')&&!r.ad&&r.nav,'iki seçenek');
await p.click('.rc-anki');await p.waitForTimeout(500);assert.ok(await p.evaluate(()=>!!document.querySelector('.ad .ad-row')),'Anki modu deste ekranı');
// Anki ekranından başka sekmeye gidip Tekrar'a dönünce yine seçim
await p.evaluate(()=>{adExit()});await p.waitForTimeout(300);await p.evaluate(()=>go('rev'));await p.waitForTimeout(500);assert.ok(await p.evaluate(()=>!!document.querySelector('.rc-card')),'tekrar girince seçim');
await p.click('.rc-lq');await p.waitForTimeout(500);assert.equal(await p.evaluate(()=>tab),'study','LingQ modu çalışma ekranı');
const real=errs.filter(e=>!/serviceWorker/.test(e));assert.ok(!real.length,real.join());console.log('OK rev-chooser');await b.close()})().catch(e=>{console.error(e.message||e);process.exit(1)});
