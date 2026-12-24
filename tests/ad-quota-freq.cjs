// Dil desteleri: her dilde günde 20 yeni kart, sıklığa göre sıra, hazır olmayan kelime desteye girmez
const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(async()=>{D.lang='de';D.words={};D.conf=undefined;
 const mk=(l,w,o)=>{D.words[l+':'+w]={w,l,s:1,lv:1,tr:'anlam '+w,hint:'ipucu',ex:'örnek '+w,due:Date.now(),addAt:Date.now(),...o}};
 for(let i=0;i<30;i++){mk('en','en'+i);mk('de','de'+i)}
 mk('en','said');mk('en','wrong');mk('en','recommended');mk('de','ganz');mk('de','hinter');mk('de','zuständig');
 mk('en','hazirdegil',{hint:undefined,ex:''}); // hazırlanmamış: kuyruğa girmemeli
 D.words['en:hazirdegil2']={w:'hazirdegil2',l:'en',s:1,lv:1,due:Date.now()}; // anlamı yok
 save();setAppLang('de');window._adIn=true;go('rev');await Promise.all([fqLoad('en'),fqLoad('de')]);DV++;adRender()});await p.waitForTimeout(500);
const top=()=>p.evaluate(()=>[...document.querySelectorAll('.ad-row')].filter(r=>r.dataset.d.indexOf('|')<0&&!r.dataset.d.startsWith('!h:')/* v889: Hatalarım destesi ayrı */).map(r=>r.dataset.d+':'+[...r.querySelectorAll('.ad-cnt b')].map(x=>x.textContent).join('/')));
let t=await top();console.log(JSON.stringify(t));/* v915: Rusça da listede */assert.deepEqual(t,['en:20/0/0','de:20/0/0','ru:0/0/0'],'her dilde 20 yeni');
// sıklık: kuyruğun başı en sık kelimeler
const q=await p.evaluate(()=>{const f=(l)=>newQueue('@L:'+l,cards('@L:'+l)).slice(0,3).map(x=>x[1].w);return{en:f('en'),de:f('de'),readyEn:newQueue('@L:en',cards('@L:en')).some(x=>/hazirdegil/.test(x[0]))}});console.log(JSON.stringify(q));
assert.deepEqual(q.en,['said','wrong','recommended'],'İngilizce sıklık sırası');assert.deepEqual(q.de,['ganz','hinter','zuständig'],'Almanca sıklık sırası');assert.ok(!q.readyEn,'hazırlanmamış kelime kuyrukta');
// İngilizce'de 3 yeni kart çalış: İngilizce 17, Almanca hâlâ 20
await p.evaluate(()=>startRev(encodeURIComponent('@L:en')));await p.waitForTimeout(500);
for(let i=0;i<3;i++){await p.click('.rbot .show');await p.waitForTimeout(150);await p.click('.rbot .a3');await p.waitForTimeout(200)}
await p.evaluate(()=>revScreen());await p.waitForTimeout(300);t=await top();console.log(JSON.stringify(t));
assert.ok(/^en:17\//.test(t[0])&&/^de:20\//.test(t[1]),'dil başına ayrı günlük sınır '+t);
// geri al: sayaç geri gelir
await p.evaluate(()=>adUndoLast());await p.waitForTimeout(300);t=await top();assert.ok(/^en:18\//.test(t[0]),'geri alınca 18 '+t);
// hazır olmayan kelime hazırlanınca kuyruğa girer
await p.evaluate(()=>{D.words['en:hazirdegil'].hint='ipucu';D.words['en:hazirdegil'].ex='örnek';save();adRender()});await p.waitForTimeout(300);
assert.ok(await p.evaluate(()=>newPool(cards('@L:en')).some(x=>x[0]==='en:hazirdegil')),'hazırlanınca girer');
const real=errs.filter(e=>!/serviceWorker/.test(e));assert.ok(!real.length,real.join());console.log('OK ad-quota-freq');await b.close()})().catch(e=>{console.error(e.message||e);process.exit(1)});
