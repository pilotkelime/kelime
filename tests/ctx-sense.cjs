// v332: card resolves the meaning used in the sentence with AI; a missing sense is appended to the word's meaning list and cached.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();
await p.addInitScript(()=>Object.defineProperty(Navigator.prototype,'onLine',{configurable:true,get:()=>true}));/* ağ tümüyle test içinde taklit edilir; bilgisayar çevrimdışıysa da uygulama çevrimiçi sanmalı */await p.route('**translate.googleapis.com/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify([[['x','y']]])}));
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{D.lang='en';D.vlMode='sent';D.courses=[{id:'c1',l:'en',n:'K'}];const text='No antenna stub or retractable antenna.';
 D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t:text,cues:[{a:0,b:5,t:text}]}];
 D.words={'en:stub':{w:'stub',s:1,lv:1,tr:'izmarit / bilet koçanı',en:'butt / ticket stub',int:0}};
 aiSave({key:'test'});let calls=0,mode='new';aiJsonOne=async()=>{calls++;return mode==='new'?{match:0,tr:'sap, kısa uç',en:'stump, short end'}:{match:2,tr:'',en:''}};
 save();cur=0;tab='vlesson';vlIdx=0;draw();yp={getCurrentTime:()=>1,getPlayerState:()=>2,getDuration:()=>12,seekTo(){},playVideo(){},pauseVideo(){},setPlaybackRate(){},getPlaybackRate:()=>1,destroy(){}};
 await new Promise(r=>setTimeout(r,300));
 const until=async(f,n)=>{for(let i=0;i<100;i++){if(f())return;await new Promise(r=>setTimeout(r,50))}throw Error('gelmedi: '+n)};await until(()=>document.querySelector('#vsent .vt .w'),'cümle');
 const open=async()=>{const w=[...document.querySelectorAll('#vsent .vt .w')].find(e=>e.textContent.trim().toLowerCase()==='stub');w.click();await until(()=>document.querySelector('.lxpk [data-a="full"]'),'balon');document.querySelector('.lxpk [data-a="full"]').click();await until(()=>document.querySelector('#ankim .ctxs'),'işaretli anlam')}/* kelimeye dokununca önce balon, 'Sözlük ›' ile tam kart açılır */;
 const out={};await open();out.calls1=calls;out.tr=D.words['en:stub'].tr;out.en=D.words['en:stub'].en;out.ctxb=!!document.querySelector('#ankim .ctxs .snum')&&document.querySelector('#ankim .ctxs .atr').textContent;
 out.cached=Object.keys(D.ctxSense||{}).length;document.getElementById('z').click();await new Promise(r=>setTimeout(r,200));
 await open();out.calls2=calls;out.tr2=D.words['en:stub'].tr;out.ctxb2=!!document.querySelector('#ankim .ctxs');
 // existing sense picked by AI
 document.getElementById('z').click();await new Promise(r=>setTimeout(r,200));D.words['en:stub'].tr='izmarit / sap';D.words['en:stub'].en='butt / stump';D.ctxSense={};mode='match';await open();
 out.hit=document.querySelector('#ankim .ctxs .atr')&&document.querySelector('#ankim .ctxs .atr').textContent;out.trKept=D.words['en:stub'].tr;return out});
console.log(JSON.stringify(r));
assert.strictEqual(r.calls1,1);assert(/sap, kısa uç/.test(r.tr)&&/stump/.test(r.en),'sense appended');assert(/sap/.test(r.ctxb),'highlighted');
assert.strictEqual(r.calls2,1,'cached, no second AI call');assert.strictEqual(r.tr2,r.tr,'no duplicate');assert(r.ctxb2);
assert(/sap/.test(r.hit)&&r.trKept==='izmarit / sap','existing sense matched, list unchanged');console.log('OK');await b.close()})();
