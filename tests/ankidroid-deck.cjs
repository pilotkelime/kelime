// AnkiDroid birebir deste ekranı: ağaç, sayaçlar, menüler, arama, ayarlar
const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.lang='en';const mk=(d,n)=>{for(let j=0;j<n;j++)D.words['en:'+d+j]={w:d+j,l:'en',s:1,lv:2,tr:'x',hint:'ipucu',ex:'örnek',deck:d,due:Date.now()-1000,addAt:Date.now(),sc:{t:2,ivl:3,fac:2500,due:Date.now()-1000,reps:2,lapses:0}}};mk('A::U1',3);mk('A::U2',2);mk('Resimsiz',4);save();setAppLang('en');(window._adIn=true,go('rev'))});await p.waitForTimeout(600);
const q=()=>p.evaluate(()=>({names:[...document.querySelectorAll('.ad-row')].filter(r=>!String(r.dataset.d||'').startsWith('!h:')/* v889: Hatalarım destesi ayrı */).map(r=>r.querySelector('.ad-name').textContent+':'+[...r.querySelectorAll('.ad-cnt b')].map(x=>x.textContent).join('/')),sub:(document.querySelector('.ad-title small')||{textContent:''}).textContent,full:getComputedStyle(document.getElementById('brandbar')).display,bar:getComputedStyle(document.querySelector('.ad-bar')).backgroundColor}));
let r=await q();console.log(JSON.stringify(r));assert.deepEqual(r.names.map(x=>x.split(':')[0]),['İngilizce','Almanca','Rusça'],'üst düzey: 3 dil destesi, alt deste yok');assert.ok(/\/0\/9$/.test(r.names[0]),'sayaçlar '+r.names);assert.ok(/9 kartın sırası geldi/.test(r.sub)||/kart/.test(r.sub),'alt başlık');assert.equal(r.full,'none','tam ekran');
await p.evaluate(()=>{D.adUi={...D.adUi,subs:true};adRender()});await p.waitForTimeout(200);await p.click('.ad-chev:not(.none)');await p.waitForTimeout(200);r=await q();assert.deepEqual(r.names.map(x=>x.split(':')[0]),['İngilizce','A','Resimsiz','Almanca','Rusça'],'alt desteler açıldı');await p.click('.ad-row[data-d="en|A"] .ad-chev');await p.waitForTimeout(200);r=await q();assert.deepEqual(r.names.map(x=>x.split(':')[0]),['İngilizce','A','U1','U2','Resimsiz','Almanca','Rusça'],'iç içe');
// arama
await p.click('.ad-ib[aria-label=Ara]');await p.fill('#adq','resim');await p.waitForTimeout(200);r=await q();assert.deepEqual(r.names.map(x=>x.split(':')[0]),['Resimsiz'],'arama');await p.click('.ad-ib[aria-label=Ara]');
// menüler
await p.click('.ad-ib[aria-label=Menü]');await p.waitForTimeout(300);assert.ok(await p.evaluate(()=>document.getElementById('adroot').classList.contains('open')),'çekmece');
assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.ad-di span')].map(e=>e.textContent)),['Desteler','Kart tarayıcısı','İstatistikler','Ayarlar','Yardım',"Lexora'ya dön"]);
await p.click('.ad-bg',{position:{x:370,y:300}});await p.waitForTimeout(300);
await p.click('.ad-ib[aria-label=Diğer]');await p.waitForTimeout(200);
const mn=await p.evaluate(()=>[...document.querySelectorAll('.ad-menu > button')].map(e=>e.textContent.trim()));console.log(JSON.stringify(mn));assert.deepEqual(mn.slice(0,9),/* v939: menü yazısında emoji yok (menu.js simgeye çevirir); v972 (A13): Biriken tekrarları erit */['Kontrol et','Yedekle','Biriken tekrarları erit','Planı sıfırla (30 yeni/gün)','Sıfırlamayı geri al','Yedekten geri yükle','Not türlerini yönet','İçe Aktar','Dışa Aktar']);
await p.evaluate(()=>closeSheet());
// ayarlar: renk + başlık + boyut
await p.evaluate(()=>adLook());await p.waitForTimeout(450);/* v821: pencere açıldıktan sonraki ilk 250 ms'de dokunuş sayılmaz */
await p.click('.ad-sw button:nth-child(3)');await p.waitForTimeout(200);
await p.evaluate(()=>{const i=document.querySelector('.ad-set input[oninput*=title]');i.value='Kelime Atölyesi';i.dispatchEvent(new Event('input'))});
await p.evaluate(()=>{const i=document.querySelector('.ad-set input[type=range]');i.value=30;i.dispatchEvent(new Event('input'))});
r=await q();assert.ok(/15, 107, 85|rgb\(15, 107, 85\)/.test(r.bar),'renk '+r.bar);
assert.equal(await p.evaluate(()=>document.querySelector('.ad-title b').textContent),'Kelime Atölyesi');
assert.equal(await p.evaluate(()=>getComputedStyle(document.querySelector('.ad-name')).fontSize),'35px');
await p.screenshot({path:'/tmp/t/ad-set.png'});
// kalıcı
await p.evaluate(()=>closeSheet());assert.equal(await p.evaluate(()=>D.adUi.color),'#0f6b55');
// ekleme
await p.evaluate(()=>adAdd());await p.fill('#adw','Hello');await p.fill('#adm','Merhaba');await p.waitForTimeout(300);/* v821 */await p.click('.ad-add button');await p.waitForTimeout(200);assert.ok(await p.evaluate(()=>!!D.words['en:hello']));
// Lexora'ya dön
await p.click('.ad-ib[aria-label=Menü]');await p.click('.ad-di:last-child');await p.waitForTimeout(400);assert.deepEqual(await p.evaluate(()=>[tab,libView,document.body.classList.contains('adfull'),!!document.querySelector('#v .lx-dash')/* v894: ana sayfa panosu */]),['lib','home',false,true],"Lexora'ya dön ana sayfayı açar");
const real=errs.filter(e=>!/serviceWorker/.test(e));assert.ok(!real.length,real.join());console.log('OK ankidroid-deck');await b.close()})().catch(e=>{console.error(e.message||e);process.exit(1)});
