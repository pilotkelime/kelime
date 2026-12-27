// v1092 (A25): My Mistakes destesi dil desteleriyle aynı düğmeleri taşır: beklet, uzun basış menüsü, özel çalışma, deste ayarları; çalışma ekranında geri al, çark, ⋮, seviye. en ve de.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'/opt/node-tools/node_modules/playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const[W,dark]of[[412,1],[360,0]]){const p=await(await b.newContext({viewport:{width:W,height:844},isMobile:true,hasTouch:true,serviceWorkers:'block',colorScheme:dark?'dark':'light'})).newPage(),er=[],ck=p.click.bind(p);p.click=async(q,o)=>{await p.waitForTimeout(300)/* çift dokunuş koruması 250 ms */;return ck(q,o)};p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))er.push(e.message)});const w=ms=>p.waitForTimeout(ms),shot=n=>process.env.SHOT&&p.screenshot({path:`${process.env.SHOT}/${n}-${W}.png`});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxHata);
await p.evaluate(()=>{const now=Date.now(),I={};for(const l of['en','de'])for(let i=0;i<25;i++)I[l+'|s'+i]={l,r:(l==='en'?'I would rather stay at home tonight ':'Ich bleibe heute lieber zu Hause ')+i+'.',tr:'Bu akşam evde kalmayı yeğlerim '+i+'.',w:'I prefer stay home.',src:{},n:1,at:now-i,lt:now-i,mt:now};
 D.hatalar={v:1,items:I,seen:{},at:now};D.words={};for(const l of['en','de'])for(let i=0;i<5;i++)D.words[l+':w'+i]={w:'w'+i,l,s:1,lv:1,tr:'x',en:'x',hint:'h',ex:'E',addAt:now,sc:{t:0}};D.adPaused={};localStorage.removeItem('lexora-ad-last');lxHata.rebuild('en');lxHata.rebuild('de');DV++;D.lang='en';tab='rev';draw();revPickAnki()});await w(400);
for(const l of['en','de']){const id='!h:'+l,R=`.ad-row[data-d="${id}"]`,due=()=>p.evaluate(()=>parseInt(document.querySelector('.ad-title small').textContent)||0),cn=()=>p.evaluate(l=>lxHata.counts(l),l),it=()=>p.evaluate(()=>{const k=lxHata._S().k;return{k,...D.hatalar.items[k]}});
 // beklet: tek dokunuş, sayım, eşit hiza, yeniden aç
 const x=await p.evaluate(()=>[...document.querySelectorAll('.ad-row .ad-pzb')].map(e=>Math.round(e.getBoundingClientRect().left)));assert.equal(new Set(x).size,1,'duraklat düğmeleri tek hizada '+x);assert.equal(x.length,await p.locator('.ad-row').count(),'her satırda düğme');
 const d0=await due();await p.click(R+' .ad-pzb');assert.equal(await due(),d0-20,'bekleyen deste sayıma girmez');assert.equal(await p.locator(R+' .ad-pzt').textContent(),'Beklemede');if(l==='en')await shot('beklet');
 await p.click(R+' .ad-name');assert.match(await p.locator('.ad-menu').innerText(),/Beklemeden çıkar[\s\S]*Yine de çalış/);await p.click('.ad-menu button:nth-of-type(2)');assert(await p.locator('.hx-rev').count(),'yine de çalış '+er+await p.locator('#v').innerText());await p.evaluate(()=>history.back());await w(250);assert(await p.locator('#adroot').count(),'geri tuşu desteye döner');
 await p.click(R+' .ad-pzb');assert.equal(await due(),d0);
 // uzun basış menüsü, ayar, özel çalışma
 await p.evaluate(id=>adDeckMenu(id),id);const M=await p.locator('.ad-menu').innerText();for(const t of['Çalış','Çalışma modları','Özel çalışma','Beklemeye al','Deste ayarları'])assert(M.includes(t),t);if(l==='en')await shot('menu');
 await p.click('.ad-menu >> text=Deste ayarları');await p.fill('.ad-set input[type=number] >> nth=0','10');await p.click('.ad-set input[type=checkbox]');assert(await p.locator('.ad-set').count(),'ayar değişince pencere kapanmaz');if(l==='en')await shot('ayar');await p.click('.ad-set >> text=Tamam');assert.equal((await cn()).n,10);
 await p.evaluate(()=>adCustom());await p.click('.msh.px .pxr button >> nth=0');assert.equal((await cn()).n,20,'özel çalışma +10');
 // çalışma ekranı
 await p.click(R+' .ad-name');await p.click('.hx-rev .show');const a=await it();await p.click('.hx-rev .a4');assert.equal((await cn()).n,19);const af=await p.evaluate(k=>D.hatalar.items[k].sc.t,a.k);assert.equal(af,2);
 if(l==='en')await shot('kart');const ov=await p.evaluate(()=>[...document.querySelectorAll('.rtop-anki>*')].filter(e=>e.getBoundingClientRect().right>innerWidth+.5||e.getBoundingClientRect().left<0).length);assert.equal(ov,0,'üst satır taşmaz');
 await p.click('.rtop [aria-label="Geri al"]');assert.equal((await cn()).n,20);assert.equal((await it()).k,a.k);assert(!(await it()).sc,'geri alındı');
 await p.click('[aria-label=Seçenekler]');if(l==='en')await shot('uc-nokta');await p.click('.rv-menu >> text=Yeniden yap');assert.equal((await cn()).n,19,'yeniden yap');
 const act=async(m,t)=>{await p.click(`.rtop [aria-label=${m}]`);await p.click('.rv-menu >> text='+t)};let k=(await it()).k;const at=(k,f)=>p.evaluate(([k,f])=>D.hatalar.items[k][f],[k,f]);
 await act('Seçenekler','Notu İşaretle');assert.equal(await at(k,'mk'),1);await act('Seçenekler','Kartı düzenle');await p.fill('#hxer','Corrected sentence here.');await p.click('.hx-ed >> text=Kaydet');assert.equal(await at(k,'r'),'Corrected sentence here.');await w(600);assert(await p.evaluate(l=>D.texts.find(t=>t.src==='hatalar'&&t.l===l).t.includes('Corrected sentence here.'),l),'ders de düzelir');
 await act('Seçenekler','Yazı tahtasını');assert(await p.locator('#wb').count());await p.click('#wb .wbx');
 await act('Seçenekler','Kartı Göm');assert(await at(k,'bury'));k=(await it()).k;await act('Seçenekler','Kartı Askıya Al');assert.equal(await at(k,'susp'),1);assert.equal((await cn()).n,19,'yerine sıradaki gelir');
 k=(await it()).k;await act('Seçenekler','Notu Sil');await p.click('.pxd');assert.equal(await at(k,'del'),1);await w(600);await p.click('.rtop [aria-label="Geri al"]');assert(!(await at(k,'del')));await w(600);
 await act('Ayarlar','Kart bilgisi');assert.match(await p.locator('.msh.px').innerText(),/Seviye/);await p.click('.msh.px >> text=Kapat');await act('Ayarlar','Vadeyi ayarla');await p.fill('#hxdue','2');await p.click('.msh.px >> text=Uygula');assert.equal(await at(k,'sc').then(s=>s.t),2);
 k=(await it()).k;await p.click('.rlvl');await p.click('#lvp3 [data-q="3"]');assert.equal(await p.evaluate(k=>lvFromSc(D.hatalar.items[k].sc),k),3);
 await p.click('.hx-rev .rback');await p.evaluate(l=>lxHata.unsusp(l),l);assert.equal(await p.evaluate(l=>Object.values(D.hatalar.items).filter(i=>i.l===l&&i.susp).length,l),0);
 // ileri tekrar: aynı gün bir kez gelir
 await p.evaluate(l=>lxHata.custom(l),l);await p.click('.msh.px .pxr button >> nth=2');assert((await cn()).r>=1,'ileri tekrar');
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));}
// dil destesi eskisi gibi; çalışma modları; eşitleme
await p.click('.ad-row[data-d=en] .ad-name');assert(await p.evaluate(()=>!!rv));await p.evaluate(()=>{revScreen();lxHata.modes('en')});await w(500);assert.deepEqual(await p.evaluate(()=>[tab,mode,document.body.classList.contains('adfull')]),['study','build',false]);await shot('modlar');
const mg=await p.evaluate(()=>lxHataMerge({items:{},cfg:{en:{nd:5,mt:1}},day:{d:1,n:{en:1},r:{en:4}}},{items:{},cfg:{en:{nd:9,mt:2},de:{nd:3,mt:1}},day:{d:1,n:{en:2},xn:{en:7}}}));assert.equal(mg.cfg.en.nd,9);assert.equal(mg.cfg.de.nd,3);assert.deepEqual([mg.day.n.en,mg.day.r.en,mg.day.xn.en],[2,4,7]);
assert.deepEqual(er,[]);console.log('ok',W)}
await b.close();console.log('PASS hata-deste-v1092')})().catch(e=>{console.error(e);process.exit(1)});
