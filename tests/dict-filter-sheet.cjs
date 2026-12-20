// Sözlük: filtreler alttan açılan sayfada (Uygula/İptal/Tümünü temizle), sıralama açılır menüde; ölçütler (D.df) değişmeden çalışır.
const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',colorScheme:'dark'});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.lang='en';D.df={lv:'all',img:'all',src:'all',sort:'az'};
 const add=(w,x)=>{D.words['en:'+w]=Object.assign({w,l:'en',s:1,lv:1,tr:'anlam '+w,due:Date.now()-1000,addAt:Date.now()},x||{})};
 add('alpha');add('beta',{lv:2});add('gamma',{img:'i1',tags:'Kaynak::Gemini Guncel'});add('delta',{susp:true});add('omega',{lv:2,src:'lingq'});
 save();setAppLang('en')});
await p.evaluate(()=>go('dict'));await p.waitForTimeout(800);
const names=()=>p.evaluate(()=>[...document.querySelectorAll('.drow')].map(r=>r.querySelector('b').textContent));
assert.equal(await p.locator('#v .dchips .dch').count(),0,'satır içi filtre çipleri kalmamalı');
assert.ok(await p.locator('.dtf').isVisible()&&await p.locator('.dts').isVisible());
assert.deepEqual(await names(),['alpha','beta','delta','gamma','omega']);
await p.screenshot({path:'/tmp/t/f0.png'});
// sıralama menüsü: 5 seçenek, seçili olan işaretli
await p.click('.dts');await p.waitForSelector('.dfx-menu');
assert.equal(await p.locator('.dfx-menu button').count(),5);
assert.equal(await p.locator('.dfx-menu button.on').textContent(),'A–Z');
await p.screenshot({path:'/tmp/t/f1.png'});
await p.mouse.click(370,820);assert.equal(await p.locator('#dfLayer').count(),0,'dışarı dokununca menü kapanmalı');
// filtre sayfası: İptal değişiklik yapmaz
await p.click('.dtf');await p.waitForSelector('.dfx-sheet');
await p.click('.dfx-sheet [data-k="lv"][data-v="2"]');
await p.waitForTimeout(500);await p.screenshot({path:'/tmp/t/f2.png'});
await p.click('.dfx-b:not(.pri)');assert.equal(await p.evaluate(()=>D.df.lv),'all');
assert.equal((await names()).length,5);
// Uygula: seviye 2
await p.click('.dtf');await p.click('.dfx-sheet [data-k="lv"][data-v="2"]');await p.click('.dfx-b.pri');await p.waitForTimeout(300);
assert.equal(await p.evaluate(()=>D.df.lv),'2');assert.deepEqual(await names(),['beta','omega']);
assert.equal(await p.textContent('.dtn'),'1');
// tür filtresi ekle (çip tekrar basınca kalkar)
await p.click('.dtf');await p.click('[data-k="kind"][data-v="word"]');await p.click('[data-k="kind"][data-v="word"]');
assert.equal(await p.evaluate(()=>dfDr.kind),'all');await p.click('[data-k="kind"][data-v="word"]');await p.click('.dfx-b.pri');await p.waitForTimeout(300);
assert.deepEqual(await names(),['beta','omega']);assert.equal(await p.textContent('.dtn'),'2');
// aktif filtre çipi: dokununca kalkar
await p.click('.dact .dch:has-text("Tek kelime")');await p.waitForTimeout(300);
assert.deepEqual(await names(),['beta','omega']);
// Resimli + askıdaki + tümünü temizle
await p.click('.dtf');await p.click('[data-k="lv"][data-v="all"]');await p.click('[data-k="img"][data-v="img"]');await p.click('.dfx-b.pri');await p.waitForTimeout(300);
assert.deepEqual(await names(),['gamma']);
await p.click('.dtf');await p.click('[data-k="img"][data-v="no"]');await p.click('[data-k="chk"][data-v="sus"]');await p.click('.dfx-b.pri');await p.waitForTimeout(300);
assert.deepEqual(await names(),['delta']);
await p.click('.dtf');await p.click('.dfx-clr');await p.click('.dfx-b.pri');await p.waitForTimeout(300);
assert.equal((await names()).length,5);assert.equal(await p.locator('.dtn').count(),0);
assert.deepEqual(await p.evaluate(()=>['lv','img','src','chk'].map(k=>D.df[k])),['all','all','all','all']);
await p.screenshot({path:'/tmp/t/f3.png'});
assert.deepEqual(errs.filter(e=>!/serviceWorker|sql|JSZip/i.test(e)),[]);
console.log('dict-filter-sheet OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
