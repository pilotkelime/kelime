const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{const s=c=>'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="'+c+'"/></svg>';D.lang='en';D.words={};const now=Date.now();
 D.words['en:put']={w:'put things up',l:'en',s:1,lv:2,tr:Array.from({length:30},(_,i)=>'anlam '+i).join('\n'),en:'x',ex:'She likes to <b>put things up</b>.',hint:'h',deck:'D',addAt:now,imgs:[s('red'),s('blue')],sc:{t:2,ivl:5,due:now-1000,fac:2500,reps:2,lapses:0}};
 DV++;window._adIn=true;go('rev');startRev(encodeURIComponent('@L:en'))});
await p.waitForTimeout(1200);
const bar=await p.evaluate(()=>Math.round(document.querySelector('.rtop').getBoundingClientRect().height));
await p.evaluate(()=>{rv.ans=true;revShow()});await p.waitForTimeout(2200);
const fr=p.frames().find(f=>f!==p.mainFrame());
const y=await fr.evaluate(()=>{const i=document.querySelector('img');return{sy:Math.round(scrollY),a:Math.round(document.getElementById('answer').getBoundingClientRect().top),it:Math.round(i.getBoundingClientRect().top),iw:Math.round(i.getBoundingClientRect().width),vis:getComputedStyle(document.body).visibility,more:document.documentElement.scrollHeight>innerHeight}});
console.log(JSON.stringify({bar,y}));
assert.ok(bar<=56,'üst çubuk ince olmalı '+bar);// v877 (Pilot): arka yüz sayfa BAŞINDAN açılır, resim tam görünür; küçültme yok, devamı kaydırılır
assert.ok(y.sy===0&&y.it>=0&&y.it<40&&y.vis==='visible'&&y.more,'cevap açılınca kart sayfa başında olmalı '+JSON.stringify(y));
console.log('OK rev-scroll-answer');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
