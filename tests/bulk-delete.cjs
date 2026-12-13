// v351: toplu seçimle ders silme; kelimeler kalır.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
await p.evaluate(()=>{D.lang='en';D.words['en:hello']={s:1,lv:2,tr:'merhaba'};D.courses=[{id:'c1',l:'en',n:'BBC News'},{id:'c2',l:'en',n:'Diğer'}];D.texts=['A','B','C'].map((n,i)=>({id:'t'+i,l:'en',c:'c1',n:'Ders '+n,t:'Hello world. '.repeat(40)})).concat([{id:'t9',l:'en',c:'c2',n:'Ayrı',t:'Hello. '.repeat(40)}]);save();D.curCourse='c1';tab='course';draw()});
await p.waitForTimeout(500);
await p.evaluate(()=>cMenu());await p.click('#sh2 button:has-text("Seç ve toplu sil")');await p.waitForTimeout(300);
await p.evaluate(()=>{selToggle(0);selToggle(2)});await p.waitForTimeout(200);
const mid=await p.evaluate(()=>({bar:document.getElementById('selbar').textContent,sel:document.querySelectorAll('.lrow2.seled').length,n:D.texts.length}));console.log(JSON.stringify(mid));assert(/2 ders seçili/.test(mid.bar)&&mid.sel===2&&mid.n===4);
await p.click('#selbar .selbad');await p.click('#dy');await p.waitForTimeout(400);
const r=await p.evaluate(()=>({n:D.texts.map(t=>t.n),word:!!D.words['en:hello'],bar:!!document.getElementById('selbar'),gone:D.gone&&D.gone.length}));console.log(JSON.stringify(r));
assert(r.n.length===2&&r.n.includes('Ders B')&&r.n.includes('Ayrı')&&r.word&&!r.bar);console.log('OK');await b.close()})();
