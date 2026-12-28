// v1113 (D5, D3): yeni kullanıcı boş başlar, kelime altı anlam mavi + sarı açılır, günün kelimesi kolaydır; her ekran ilk açılışta bir kez tanıtılır.
// Sunucuya 127.0.0.1 ile girilir: tanitim.js "localhost"ta kendiliğinden açılmaz (öteki testleri örtmesin).
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const S=process.env.SHOTS;
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});const er=[];
const open=async(o={})=>{const c=await b.newContext({serviceWorkers:'block',viewport:{width:412,height:915},...o});await c.route(/googleapis|mymemory|wiktionary/,r=>r.abort());const p=await c.newPage();p.on('pageerror',e=>/sandboxed/.test(e.message)||er.push(e.message));return p};
const go=async(p,h)=>{await p.goto('http://'+(h||'127.0.0.1')+':8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined')};
const tour=(p,t)=>p.waitForFunction(t=>document.querySelector('#lxTour b')?.textContent===t,t,{timeout:9000});
const ok=async p=>{await p.click('#lxTour .lxt-ok');assert.strictEqual(await p.locator('#lxTour').count(),0)};
const fit=async(p,n)=>{const r=await p.evaluate(()=>{const r=document.querySelector('#lxTour').getBoundingClientRect();return[r.left>=0,r.right<=innerWidth,r.top>=0,r.bottom<=innerHeight,document.querySelectorAll('#lxTour .lxt-h svg').length]});assert.deepStrictEqual(r,[true,true,true,true,1],n);if(S)await p.waitForTimeout(350),await p.screenshot({path:S+'/t-'+n+'.png'})};
let p=await open();await go(p);await tour(p,'Ana sayfa');await fit(p,'home');
let r=await p.evaluate(()=>({t:D.texts.length,g:readerPrefs().gloss,w:window.__lxWotd&&__lxWotd.word,b:document.body.innerText.includes('serendipity')}));
assert.strictEqual(r.t,0,'örnek ders yok');assert.strictEqual(r.g,'all');assert.ok(!r.b,'günün kelimesi kolay');
await ok(p);
const T='The old bridge crosses the quiet river. A small boat waits near the kitchen garden. We walk slowly and talk about the weather.';
await p.evaluate(T=>{D.texts.push({id:'t1',l:'en',n:'River',t:T});D.words['en:bridge']={w:'bridge',tr:'köprü',m:'köprü',s:1,lv:1};D.words['en:river']={w:'river',tr:'nehir',m:'nehir',s:1,lv:1};D.words['en:boat']={w:'boat',tr:'tekne',m:'tekne',s:1,lv:1};D.words['en:garden']={w:'garden',tr:'bahçe',m:'bahçe',s:1,lv:1};save();tab='lib';libSet('courses')},T);
await tour(p,'Kütüphane');await fit(p,'lib');await ok(p);
await p.evaluate(()=>{cur=D.texts.findIndex(x=>x.id==='t1');mode='read';go('lesson')});await tour(p,'Okuma');await fit(p,'read');await ok(p);
await p.click('#txt .w:has-text("bridge")');await tour(p,'Kelime penceresi');await fit(p,'pk');
assert.ok(await p.evaluate(()=>{const a=document.querySelector('#lxTour').getBoundingClientRect(),z=document.querySelector('#lxpk').getBoundingClientRect();return a.bottom<=z.top||a.top>=z.bottom}),'kelime penceresini örtmez');
await ok(p);assert.strictEqual(await p.locator('#lxpk').count(),1,'Anladım kelime penceresini kapatmaz');
await p.keyboard.press('Escape');await p.evaluate(()=>document.getElementById('lxpk')?.remove());
for(const [m,t] of [['scroll','Kaydırma modu'],['sent','Cümle modu']]){await p.evaluate(m=>setMode(m),m);await tour(p,t);await fit(p,m);await ok(p)}
await p.evaluate(()=>{tab='depo';draw()});await tour(p,'Keşfet');await fit(p,'depo');await ok(p);
const st=await p.evaluate(()=>Object.keys(M).filter(k=>!['read','sent'].includes(k)));for(const m of st){await p.evaluate(m=>{tab='study';setMode(m);tab='study';draw()},m);await p.waitForSelector('#lxTour',{timeout:9000});if(S)await p.waitForTimeout(350),await p.screenshot({path:S+'/s-'+m+'.png'});assert.strictEqual(await p.evaluate(()=>lxTour.scr()),'st-'+m);await ok(p)}
for(const [k,t] of [['dict','Sözlük'],['rev','Tekrar'],['settings','Ayarlar']]){await p.evaluate(k=>go(k),k);await tour(p,t);await fit(p,k);await ok(p)}
assert.strictEqual(await p.locator('#lxTourSw').isChecked(),true);
// bir kez: aynı ekranlar yeniden açılınca gelmez, yenilenince de
await p.reload();await p.waitForFunction(()=>window.booted);await p.evaluate(()=>go('home'));await p.waitForTimeout(2600);assert.strictEqual(await p.locator('#lxTour').count(),0);
// kapat / baştan
await p.evaluate(()=>{lxTour.again();tab='lib';libSet('courses')});await tour(p,'Kütüphane');await p.click('#lxTour .lxt-off');await p.evaluate(()=>go('dict'));await p.waitForTimeout(2600);assert.strictEqual(await p.locator('#lxTour').count(),0);assert.strictEqual(await p.evaluate(()=>lxTour.on()),false);
// kullanıcının kendi seçimi geçerlidir
assert.strictEqual(await p.evaluate(()=>{D.readerPrefs={...readerPrefs(),gloss:'off'};return readerPrefs().gloss}),'off');
// eski kullanıcı: sözlüğü dolu cihazda tanıtım çıkmaz, ayarı değişmez
p=await open();await go(p,'localhost');await p.evaluate(()=>new Promise(k=>{D.words={'en:a':{w:'a',s:1,lv:1}};D.texts=[{id:'x',l:'en',n:'X',t:'Hello there.'}];localStorage.removeItem('lexora-tanitim');save();setTimeout(k,1500)}));
await p.evaluate(()=>localStorage.removeItem('lexora-tanitim'));await p.reload();await p.waitForFunction(()=>window.booted&&localStorage.getItem('lexora-tanitim'));
r=await p.evaluate(()=>[lxTour.on(),lxNu(),D.texts.length]);assert.deepStrictEqual(r,[false,false,1]);assert.notStrictEqual(await p.evaluate(()=>readerPrefs().gloss),'all');
// tablet, yatay telefon, koyu
for(const [n,o] of [['tablet',{viewport:{width:800,height:1280},colorScheme:'dark'}],['yatay',{viewport:{width:800,height:360}}],['dar',{viewport:{width:360,height:640}}]]){p=await open(o);await go(p);if(n==='tablet')await p.evaluate(()=>document.documentElement.dataset.theme='dark');await tour(p,'Ana sayfa');await fit(p,n)}
assert.deepStrictEqual(er,[]);console.log('tanitim-v1113 OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
