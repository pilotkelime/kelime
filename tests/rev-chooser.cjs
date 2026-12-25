// Tekrar sekmesi: Lexi modu / Seviye modu seçimi
const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.lang='en';['house','apple','tree'].forEach((w,i)=>{D.words['en:'+w]={w,l:'en',s:1,lv:2,tr:'x',hint:'ipucu',ex:'örnek',deck:'D1',due:Date.now()-1000,addAt:Date.now()}});save();setAppLang('en');go('rev')});await p.waitForTimeout(700);
const r=await p.evaluate(()=>({cards:[...document.querySelectorAll('.rc-top > b')].map(e=>e.textContent),nav:getComputedStyle(document.getElementById('nav')).display!=='none',ad:!!document.querySelector('.ad')}));
const sym=await p.evaluate(()=>{const a=[...document.querySelectorAll('.rc-card')].map(e=>{const r=e.getBoundingClientRect();return[Math.round(r.left),Math.round(r.width),Math.round(r.height),e.querySelectorAll('.rc-stats i').length]});return a});console.log(JSON.stringify(r),JSON.stringify(sym));assert.ok(sym.length===2&&sym[0][0]===sym[1][0]&&sym[0][1]===sym[1][1]&&Math.abs(sym[0][2]-sym[1][2])<=2&&sym[0][3]===4&&sym[1][3]===4,'simetrik kartlar '+JSON.stringify(sym));assert.ok(r.cards.includes('Lexi modu')&&r.cards.includes('Seviye modu')&&!r.ad&&r.nav,'iki seçenek');
await p.click('.rc-anki');await p.waitForTimeout(500);assert.ok(await p.evaluate(()=>!!document.querySelector('.ad .ad-row')),'Lexi modu deste ekranı');
// Anki ekranından başka sekmeye gidip Tekrar'a dönünce yine seçim
await p.evaluate(()=>{adExit()});await p.waitForTimeout(300);await p.evaluate(()=>go('rev'));await p.waitForTimeout(500);assert.ok(await p.evaluate(()=>!!document.querySelector('.rc-card')),'tekrar girince seçim');
await p.click('.rc-lq');await p.waitForTimeout(500);assert.equal(await p.evaluate(()=>tab),'study','Seviye modu çalışma ekranı');
const real=errs.filter(e=>!/serviceWorker/.test(e));assert.ok(!real.length,real.join());console.log('OK rev-chooser');await b.close()})().catch(e=>{console.error(e.message||e);process.exit(1)});
