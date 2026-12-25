// v351: toplu seçimle ders silme; kelimeler kalır.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
await p.evaluate(()=>{D.lang='en';D.words['en:hello']={s:1,lv:2,tr:'merhaba'};D.courses=[{id:'c1',l:'en',n:'BBC News'},{id:'c2',l:'en',n:'Diğer'}];D.texts=['A','B','C'].map((n,i)=>({id:'t'+i,l:'en',c:'c1',n:'Ders '+n,t:'Hello world. '.repeat(40)})).concat([{id:'t9',l:'en',c:'c2',n:'Ayrı',t:'Hello. '.repeat(40)}]);save();D.curCourse='c1';tab='course';draw()});
await p.waitForTimeout(500);
/* v821: pencere açıldıktan sonraki ilk 250 ms'deki dokunuş sayılmaz (çift dokunma koruması) */const shown=()=>p.waitForTimeout(350);
await p.evaluate(()=>cMenu());await shown();await p.click('#sh2 button:has-text("Birden çok seç")');await p.waitForTimeout(300);
await p.evaluate(()=>{selToggle(0);selToggle(2)});await p.waitForTimeout(200);
const mid=await p.evaluate(()=>({bar:document.getElementById('selbar').textContent,/* kurs ekranı dersi iki yerde listeler (Sıradakiler + Tüm dersler); işaret her yerde aynı olmalı */sel:[...new Set([...document.querySelectorAll('.lrow2.seled')].map(e=>e.dataset.i))].sort().join(),un:[...new Set([...document.querySelectorAll('.lrow2:not(.seled)')].map(e=>e.dataset.i))].join(),n:D.texts.length}));console.log(JSON.stringify(mid));assert(/2 ders seçili/.test(mid.bar)&&mid.sel==='0,2'&&mid.un==='1'&&mid.n===4);
await p.click('#selbar .selbad');await shown();await p.click('#dy');await p.waitForTimeout(400);
const r=await p.evaluate(()=>({n:D.texts.map(t=>t.n),word:!!D.words['en:hello'],bar:!!document.getElementById('selbar'),gone:D.gone&&D.gone.length}));console.log(JSON.stringify(r));
assert(r.n.length===2&&r.n.includes('Ders B')&&r.n.includes('Ayrı')&&r.word&&!r.bar);console.log('OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
