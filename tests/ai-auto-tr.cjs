// v333: a new word with no Turkish from free dictionaries gets its Turkish meaning from AI automatically; AI falls back to the other provider.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();
await p.route('**en.wiktionary.org/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({en:[{partOfSpeech:'Noun',definitions:[{definition:'The property of being repairable.'}]}]})}));
await p.route('**api.mymemory.translated.net/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({responseData:{translatedText:'repairability'},matches:[]})}));
await p.route('**translate.googleapis.com/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify([[['onarım kolaylığı','repairability']],[['noun',['onarılabilirlik','tamir edilebilirlik'],[]]]])}));
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{D.lang='en';D.vlMode='sent';D.words={};D.courses=[{id:'c1',l:'en',n:'K'}];const text='Designed this phone with repairability.';
 D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t:text,cues:[{a:0,b:5,t:text}]}];aiSave({key:'g',ckey:'c',prov:'gemini'});
 let seq=[];aiJsonOne=async(pr,prov)=>{seq.push(prov);if(prov==='gemini')throw new Error('quota');return{lemma:'repairability',pos:'Noun',cefr:'C1',yds:false,freq:1,category:'Teknoloji',senses:[{tr:'onarılabilirlik',en:'fixability',sentence:'The phone has high <b>repairability</b> 🔧.',sentence_tr:'Telefonun <b>onarılabilirliği</b> yüksek.',image_prompt:'a phone'}]}};
 save();cur=0;tab='vlesson';vlIdx=0;draw();yp={getCurrentTime:()=>1,getPlayerState:()=>2,getDuration:()=>12,seekTo(){},playVideo(){},pauseVideo(){},setPlaybackRate(){},getPlaybackRate:()=>1,destroy(){}};await new Promise(r=>setTimeout(r,300));
 const w=[...document.querySelectorAll('#vsent .vt .w')].find(e=>/repairability/i.test(e.textContent));w.click();await new Promise(r=>setTimeout(r,1500));
 const e=D.words['en:repairability']||{};return{seq,tr:e.tr,en:e.en,shown:(document.getElementById('ankim')||{}).textContent}});
console.log(JSON.stringify(r));assert.deepStrictEqual(r.seq,['gemini','claude'],'fallback, single AI round');assert(/onarılabilirlik/.test(r.tr),'tr stored');assert(/onarılabilirlik/.test(r.shown),'tr shown');console.log('OK');await b.close()})();
