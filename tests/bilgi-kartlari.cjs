// Bilgi Kartları: ana sayfa kartı → ayar sayfası (ön/geri anahtarları, sabit Çalış) → çalışma sayfası (cümle, resim büyütme, cevap).
const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const cs of['light','dark']){
const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',colorScheme:cs,hasTouch:true});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.lang='en';D.bk=undefined;
 ['apple','book','cat'].forEach((w,i)=>{D.words['en:'+w]={w,l:'en',s:1,lv:1,tr:'anlam '+w+' / ikinci '+w,ex:'I see the '+w+' here.',extr:'Burada '+w+' görüyorum.',due:Date.now()-1000,addAt:Date.now()+i,hint:'ipucu '+w}});
 save();setAppLang('en');go('home')});
await p.waitForTimeout(600);
assert.ok(await p.locator('.bk-home-main').isVisible(),'ana sayfada günün kelimeleri kartı');
await p.click('.bk-home-main');await p.waitForSelector('.bk-page');
assert.ok(await p.locator('.bk-go').isVisible());assert.match(await p.textContent('.bk-go'),/Çalış · 3/);
const bb=await p.locator('.bk-foot').boundingBox();assert.ok(bb.y+bb.height>=840,'Çalış alta sabit');
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=390),true);
await p.screenshot({path:'/tmp/t/bk-set-'+cs+'.png'});
// Resim anahtarı (ön) açılıp kapanır
await p.evaluate(()=>bkTog('f','img'));assert.equal(await p.evaluate(()=>D.bk.f.img),false);
await p.evaluate(()=>bkTog('f','img'));
await p.evaluate(()=>{D.words['en:apple'].img='x';});
await p.click('.bk-go');await p.waitForSelector('.bk-card');
assert.match(await p.textContent('.bk-hint'),/dokun/);
await p.click('.bk-card');await p.waitForSelector('.bk-card.back');
const t=await p.textContent('.bk-card');assert.match(t,/I see the|Burada|anlam/);
assert.ok(await p.locator('.bk-sent').count()>=1);
await p.screenshot({path:'/tmp/t/bk-card-'+cs+'.png'});
await p.click('.bk-btn.yes');await p.waitForSelector('.bk-card');
await p.click('.bk-card');await p.click('.bk-btn.no');
await p.click('.bk-card');await p.click('.bk-btn.yes');
await p.waitForSelector('.bk-end');
assert.equal(await p.evaluate(()=>Object.values(D.words).filter(w=>w.lv==2).length),2,'iki kelime seviye atladı');
await p.click('.bk-end ~ .bk-foot .bk-go');await p.waitForTimeout(300);
assert.equal(await p.locator('#bkL').count(),0);
assert.deepEqual(errs.filter(e=>!/serviceWorker/.test(e)),[]);
await ctx.close()}
await b.close();console.log('OK')})().catch(e=>{console.error(e);process.exit(1)});
