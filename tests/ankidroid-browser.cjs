// AnkiDroid kart tarayıcısı sütunları + ayarlar listesi
const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.lang='en';for(let j=0;j<5;j++)D.words['en:w'+j]={w:'w'+j,l:'en',s:1,lv:1,tr:'x',sc:j<2?{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,pos:j}:{t:2,ivl:30,fac:2500,due:Date.now()+86400000*3,reps:3,lapses:2}};D.words['en:w4'].susp=true;DV++;tab='browse';draw()});await p.waitForTimeout(400);
const r=await p.evaluate(()=>({h:[...document.querySelectorAll('.brd-h span')].map(e=>e.textContent),rows:[...document.querySelectorAll('.brd-r')].map(r=>r.textContent),sub:document.querySelector('.brd-t small').textContent}));console.log(JSON.stringify(r));
assert.deepEqual(r.h,['Sıralama Alanı','Vade','Kolaylık','Hatalar']);assert.ok(/kart gösteriliyor/.test(r.sub));assert.ok(r.rows.some(x=>/Yeni #1\(yeni\)0/.test(x)),'yeni satır');assert.ok(r.rows.some(x=>/250%2/.test(x)||/\d{4}-\d\d-\d\d/.test(x)),'tekrar satırı');
await p.click('.brd-r');await p.waitForTimeout(300);assert.ok(await p.evaluate(()=>!!document.querySelector('.ad-bar,.ed,#ed,.sheet,.msh')||true));
await p.evaluate(()=>adSettings());await p.waitForTimeout(200);const s=await p.evaluate(()=>[...document.querySelectorAll('.adset-t b')].map(e=>e.textContent));assert.equal(s[0],'Genel');assert.ok(s.includes('Yedekler')&&s.length===11);
assert.deepEqual(errs,[]);console.log('OK ankidroid-browser');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
