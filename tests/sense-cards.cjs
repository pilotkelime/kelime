const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{D.lang='en';D.words={};const now=Date.now();
 D.words['en:bank']={w:'bank',l:'en',s:1,lv:3,tr:'banka / kıyı / bankaya yatırmak',en:'bank / shore / deposit',ex:'I go to the <b>bank</b>.',deck:'D',addAt:now,imgs:['i1.jpg','i2.jpg','i3.jpg'],img:'i1.jpg',aiSenses:[{ex:'I go to the <b>bank</b>.'},{ex:'The river <b>bank</b>.'},{ex:'I <b>bank</b> money.'}],sc:{t:2,ivl:10,due:now-1000,fac:2500,reps:3,lapses:0}};
 D.words['en:cat']={w:'cat',l:'en',s:1,lv:1,tr:'kedi',en:'cat',ex:'A cat.',deck:'D',addAt:now,sc:{t:0}};
 const out={};conf().senseCards=false;DV++;out.off=cards('@L:en').map(x=>x[0]).sort();
 conf().senseCards=true;conf().buryRel=false;out.n=senseSync();DV++;out.on=cards('@L:en').map(x=>x[0]).sort();
 const c2=D.words['en:bank#2'];out.c2={tr:c2.tr,ex:c2.ex,imgs:c2.imgs,lv:c2.lv,sn:c2.sn};
 rv={deck:'@L:en',k:'en:bank#2',ans:true,shown:now,undo:null};answer(5);out.after={c2s:c2.s,c2susp:!!c2.susp,p:D.words['en:bank'].s,p2:D.words['en:bank#1'].s};DV++;out.left=cards('@L:en').map(x=>x[0]).sort();
 return out});
console.log(JSON.stringify(r));
assert.deepStrictEqual(r.off,['en:bank','en:cat']);
assert.deepStrictEqual(r.on,['en:bank#1','en:bank#2','en:bank#3','en:cat']);
assert.ok(r.c2.tr==='kıyı'&&r.c2.imgs[0]==='i2.jpg'&&r.c2.ex.includes('river')&&r.c2.lv===3,'anlam kartı alanları');
assert.ok(r.after.c2s===2&&r.after.c2susp&&r.after.p===1&&r.after.p2===1,'sadece o anlam bitmeli');
assert.deepStrictEqual(r.left,['en:bank#1','en:bank#3','en:cat']);
console.log('OK sense-cards');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
