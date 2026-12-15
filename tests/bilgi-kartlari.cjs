// Bilgi Kartları: günün kelimeleri = Anki çalışma ekranı; görünüm ayarları (ön/geri) karttaki alanları süzer, zamanlama Anki'nindir.
const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const cs of['light','dark']){
const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',colorScheme:cs});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.lang='en';D.bk=undefined;
 ['apple','book','cat'].forEach((w,i)=>{D.words['en:'+w]={w,l:'en',s:1,lv:2,tr:'anlam '+w,en:'meaning '+w,ex:'I see the '+w+' here.',extr:'Burada '+w+' görüyorum.',pos:'noun',hint:'ipucu '+w,imgs:['https://localhost/x.png'],due:Date.now()-1000,addAt:Date.now()+i}});
 save();setAppLang('en');go('home')});
await p.waitForTimeout(600);
assert.ok(await p.locator('.bk-home-main').isVisible(),'ana sayfada günün kelimeleri kartı');
assert.match(await p.textContent('.bk-home-t'),/3 kelime hazır/);
await p.click('.bk-home-main');await p.waitForSelector('#cf');await p.waitForTimeout(500);
assert.ok(await p.evaluate(()=>rv&&rv.bk&&rv.deck==='@L:en'),'Anki çalışma ekranı açıldı');
const src=()=>p.evaluate(()=>document.getElementById('cf').srcdoc);
let h=await src();
assert.ok(/I see the/.test(h),'ön yüzde cümle var');assert.ok(!/anlam |meaning /.test(h),'ön yüzde çeviri yok');assert.ok(!/<img/.test(h),'ön yüzde resim yok');
await p.click('.rbot .show');await p.waitForTimeout(500);h=await src();
assert.ok(/anlam /.test(h)&&/<img/.test(h)&&/ipucu/.test(h),'arkada çeviri+resim+not var');
await p.screenshot({path:'/tmp/t/bk-anki-'+cs+'.png'});
// ayar: arkada resim kapat, önde çeviri aç
assert.ok((await p.locator('.rtop').boundingBox()).height<=52,'üst çubuk ince');assert.equal(await p.locator('.rbot .bk-lvb button').count(),6,'altta seviye çubuğu');await p.click('.rtop button[title="Görünüm"]');await p.waitForSelector('.bk-page');
await p.screenshot({path:'/tmp/t/bk-set-'+cs+'.png'});
const bb=await p.locator('.bk-foot').boundingBox();assert.ok(bb.y+bb.height>=840,'alt buton sabit');
await p.evaluate(()=>{bkTog('b','img');bkTog('f','tr')});
await p.click('.bk-go');await p.waitForSelector('#cf');await p.waitForTimeout(500);
h=await src();assert.ok(!/<img/.test(h),'arkada resim kapandı');
await p.evaluate(()=>{rv.ans=false;revShow()});await p.waitForTimeout(500);h=await src();assert.ok(/anlam /.test(h),'önde çeviri açıldı');
await p.click('.rbot .show');await p.waitForTimeout(500);
// zamanlama Anki'nin: Anki düğmesi kartı ilerletir
const before=await p.evaluate(()=>(D.revlog||[]).length);
await p.click('.rbot .bk-l3');await p.waitForTimeout(400);
assert.equal(await p.evaluate(()=>(D.revlog||[]).length),before+1,'cevap Anki geçmişine yazıldı');
// ana ayarlar kapatılınca düz Anki
await p.evaluate(()=>{D.bk.on=false;save()});await p.evaluate(()=>revShow());await p.waitForTimeout(500);
assert.ok(/<img/.test(await src()),'kapalıyken düz Anki kartı (resim görünür)');
assert.deepEqual(errs.filter(e=>!/serviceWorker/.test(e)),[]);
await ctx.close()}
await b.close();console.log('OK')})().catch(e=>{console.error(e);process.exit(1)});
