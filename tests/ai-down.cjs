// v334: AI out of credits -> free Google meanings stay, no unhandled rejection banner, ctx-sense paused.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('**translate.googleapis.com/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify([[['onarım kolaylığı','repairability']],[['noun',['onarılabilirlik','tamir edilebilirlik'],[]]]])}));
await p.route('**en.wiktionary.org/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({en:[{partOfSpeech:'Noun',definitions:[{definition:'The property of being repairable.'}]}]})}));
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{D.lang='en';D.vlMode='sent';D.words={};D.courses=[{id:'c1',l:'en',n:'K'}];const text='Designed this phone with repairability.';
 D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t:text,cues:[{a:0,b:5,t:text}]}];aiSave({key:'g',prov:'gemini'});let calls=0;aiJsonOne=async()=>{calls++;throw new Error('Your prepayment credits are depleted.')};
 save();cur=0;tab='vlesson';vlIdx=0;draw();yp={getCurrentTime:()=>1,getPlayerState:()=>2,getDuration:()=>12,seekTo(){},playVideo(){},pauseVideo(){},setPlaybackRate(){},getPlaybackRate:()=>1,destroy(){}};await new Promise(r=>setTimeout(r,300));
 /* v682: ilk dokunuş küçük pencereyi (#lxpk) açar, kart 'Sözlük ›' ile */const openCard=async ms=>{[...document.querySelectorAll('#vsent .vt .w')].find(e=>/repairability/i.test(e.textContent)).click();document.querySelector('#lxpk .lxpk-dict').click();await new Promise(r=>setTimeout(r,ms))};await openCard(1200);
 const e=D.words['en:repairability']||{};const c1=calls;document.getElementById('z').click();await new Promise(r=>setTimeout(r,200));await openCard(1000);
 return{tr:e.tr,c1,c2:calls,down:window._aiDown>Date.now(),note:(document.getElementById('aiauto')||{}).textContent}});
console.log(JSON.stringify(r),errs);assert(/onarılabilirlik/.test(r.tr),'free meanings kept');assert(r.down,'cooldown set');assert.strictEqual(r.c1,r.c2,'no new AI calls during cooldown');assert(!errs.length,'no uncaught errors');console.log('OK');await b.close()})();
