const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{window.booted=true;const mk=yt=>({id:yt?'ty':'ta',l:'en',c:'c',n:'T',t:'Hello. World.',cues:[{a:0,b:3,t:'Hello.'},{a:3,b:6,t:'World.'}],...(yt?{yt:'abc'}:{au:'x'})});D.texts=[mk(0),mk(1),{...mk(1),id:'tb',yt:'abc',au:'blob:x'}];save();const out={};
for(const [name,i] of [['audio',0],['yt',1],['ytAudio',2]]){document.getElementById('posq')?.remove();localStorage.setItem('kelime-ext',JSON.stringify({at:Date.now()-120000,l:'en',left:600,id:D.texts[i].id,t0:5,auto:1}));extListenEnd();await new Promise(r=>setTimeout(r,900));out[name]=!!document.getElementById('posq')}
return out});
console.log(JSON.stringify(r));assert.equal(r.audio,false,'ses dersinde YouTube sorusu çıkmaz');assert.equal(r.ytAudio,false,'kendi sesiyle çalan derste çıkmaz');assert.equal(r.yt,true,'YouTube dersinde çıkar');
await b.close();console.log('OK yt-resume-ask')})().catch(e=>{console.error(e);process.exit(1)});
