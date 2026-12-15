// Bilgi Kartları: ana sayfa kartı → ayar sayfası (ön/geri anahtarları, sabit Çalış) → çalışma sayfası (cümle, resim büyütme, cevap).
const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const cs of['light','dark']){
const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',colorScheme:cs,hasTouch:true});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.lang='en';D.bk=undefined;
 ['apple','book','cat'].forEach((w,i)=>{D.words['en:'+w]={w,l:'en',s:1,lv:2,tr:'anlam '+w+' / ikinci '+w,ex:'I see the '+w+' here.',extr:'Burada '+w+' görüyorum.',due:Date.now()-1000,addAt:Date.now()+i,hint:'ipucu '+w}});
 save();setAppLang('en');go('home')});
await p.waitForTimeout(600);
assert.ok(await p.locator('.bk-home-main').isVisible(),'ana sayfada günün kelimeleri kartı');
await p.evaluate(()=>{D.words['en:apple'].img='x';D.words['en:apple'].pos='noun'});
await p.click('.bk-home-main');await p.waitForSelector('.bk-card');
await p.evaluate(()=>{D.words['en:apple'].imgs=['a','b','c'];bkStart()});await p.waitForTimeout(300);
{const m=await p.evaluate(()=>{const c=document.getElementById('bkC').getBoundingClientRect(),sp=document.querySelector('.bk-sents').getBoundingClientRect(),im=[...document.querySelectorAll('.bk-img')];return{ok:sp.bottom<=c.bottom+1,n:im.length}});assert.ok(m.ok,'cümle kartın dışına taşmamalı')}
assert.equal(await p.locator('.bk-lvb button').count(),6,'ignore,1-4,known');
assert.ok(await p.locator('.bk-sent').count()>=1);assert.equal(await p.locator('.bk-mean:not(.ph)').count(),0,'önde anlam yok');assert.equal(await p.locator('.bk-img').count(),0,'önde resim yok');await p.click('.bk-card',{position:{x:8,y:8}});assert.equal(await p.locator('.bk-mean:not(.ph)').count(),1,'dokununca anlam gelir');await p.click('.bk-card',{position:{x:8,y:8}});
await p.screenshot({path:'/tmp/t/bk-card-'+cs+'.png'});
// ayarlar dişlisi: sabit Çalış, anahtarlar
await p.click('#bkL [aria-label=Ayarlar]');await p.waitForSelector('.bk-go');
assert.match(await p.textContent('.bk-go'),/Çalış · \d+ kelime/);assert.equal(await p.locator('.bk-seg button').count(),2,'görünüm seçici');
const bb=await p.locator('.bk-foot').boundingBox();assert.ok(bb.y+bb.height>=840,'Çalış alta sabit');
await p.screenshot({path:'/tmp/t/bk-set-'+cs+'.png'});
await p.evaluate(()=>bkTog('f','img'));assert.equal(await p.evaluate(()=>D.bk.f.img),true);
await p.evaluate(()=>bkTog('f','img'));
await p.click('.bk-go');await p.waitForSelector('.bk-card');
const first=await p.textContent('.bk-counter,.bk-top b');assert.ok(await p.locator('.bk-cnt .n,.bk-cnt .l,.bk-cnt .r').count()==3,'Anki sayaçları');
await p.click('.bk-lvb .bk-l2');await p.waitForTimeout(100);
await p.click('.bk-lvb .bk-l5');await p.waitForTimeout(100);
await p.click('.bk-l0');await p.waitForTimeout(100);
for(let i=0;i<10&&!(await p.locator('.bk-end').count());i++){await p.click('.bk-lvb .bk-l3');await p.waitForTimeout(80)}
await p.waitForSelector('.bk-end');
assert.equal(await p.evaluate(()=>(D.revlog||[]).filter(r=>/^en:(apple|book|cat)$/.test(r.k)).length>=2),true,'Anki geçmişine cevaplar yazıldı');
const ws=await p.evaluate(()=>Object.values(D.words).map(w=>[w.s,w.sc&&w.sc.t]));
assert.ok(ws.some(x=>x[0]==2)&&ws.some(x=>x[0]==3)&&ws.some(x=>x[0]==1&&x[1]>0),'Anki zamanlayıcısı kartı ilerletti');

await p.click('.bk-end ~ .bk-foot .bk-go');await p.waitForTimeout(300);
assert.equal(await p.locator('#bkL').count(),0);
assert.deepEqual(errs.filter(e=>!/serviceWorker/.test(e)),[]);
await ctx.close()}
await b.close();console.log('OK')})().catch(e=>{console.error(e);process.exit(1)});
// Anki görünümü: günün kelimeleri doğrudan Anki çalışma ekranını açar
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.lang='en';D.bk={view:'anki',v:4};D.words['en:zed']={w:'zed',l:'en',s:1,lv:2,tr:'anlam zed',due:Date.now()-1000,addAt:Date.now()};save();setAppLang('en');go('home')});
await p.waitForTimeout(500);await p.click('.bk-home-main');await p.waitForTimeout(800);
assert.ok(await p.evaluate(()=>document.body.classList.contains('reviewing')&&typeof rv!=='undefined'&&rv&&rv.deck==='@L:en'),'Anki görünümü Anki ekranını açar');
assert.equal(await p.locator('#bkL').count(),0);
await b.close();console.log('OK anki')})().catch(e=>{console.error(e);process.exit(1)});
