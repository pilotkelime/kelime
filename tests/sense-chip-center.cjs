const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))console.log('ERR',e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.lang='en';D.words={};const now=Date.now();
 D.words['en:assuage']={w:'assuage',l:'en',s:1,lv:1,tr:'yatıştırmak',en:'calm',ex:'The company tried to <b>assuage</b> fears.',hint:'h',deck:'D',addAt:now,sc:{t:2,ivl:5,due:now-1000,fac:2500,reps:2,lapses:0}};
 conf().senseCards=true;DV++;window._adIn=true;go('rev');startRev(encodeURIComponent('@L:en'))});
await p.waitForTimeout(1500);
const fr=p.frames().find(f=>f!==p.mainFrame());const fh=await p.evaluate(()=>document.querySelector('#cf').getBoundingClientRect().height);const top=await fr.evaluate(()=>{const d=document;const e=d.querySelector('.word,.sent')||d.body.firstElementChild;const r=e.getBoundingClientRect();return{top:Math.round(r.top),noimg:d.body.classList.contains('noimg')}});top.h=fh;
console.log(JSON.stringify(top));assert.ok(top.noimg&&top.top>top.h*.15,'resimsiz kart ortalanmalı '+JSON.stringify(top));
// anlam kartı rozeti
await p.evaluate(()=>{const now=Date.now();D.words['en:bank']={w:'bank',l:'en',s:1,lv:3,tr:'banka / kıyı',en:'bank / shore',ex:'I go to the <b>bank</b>.',deck:'D',addAt:now,imgs:['a.jpg','b.jpg'],aiSenses:[{ex:'I go to the <b>bank</b>.'},{ex:'River <b>bank</b>.'}],sc:{t:2,ivl:10,due:now-5000,fac:2500,reps:3,lapses:0}};delete D.words['en:assuage'];senseSync();DV++;rv.ans=false;revShow()});
await p.waitForTimeout(800);
const ch=await p.evaluate(()=>{const e=document.querySelector('.rsense');return e?e.textContent.trim():''});
console.log(ch);assert.ok(/Anlam \d\/2 · bank/.test(ch),'rozet yok: '+ch);
const lay=await p.evaluate(()=>{const c=document.querySelector('.rsense').getBoundingClientRect(),f=document.querySelector('#cf').getBoundingClientRect(),b=document.querySelector('.rtop').getBoundingClientRect();return{right:Math.round(innerWidth-c.right),fy:Math.round(f.top),bb:Math.round(b.bottom),top:Math.round(c.top)}});console.log(JSON.stringify(lay));assert.ok(lay.right<=20&&Math.abs(lay.fy-lay.bb)<=2&&lay.top>=lay.bb-2,'rozet sağ üstte, kartı itmemeli '+JSON.stringify(lay));await p.click('.rsense');await p.waitForTimeout(600);
const open=await p.evaluate(()=>!!document.querySelector('#sh,.ankim,.lvl')&&document.body.innerText.includes('bank'));
assert.ok(open,'kelime paneli açılmalı');console.log('OK sense-chip-center');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
