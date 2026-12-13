// v321: word-card close button stays pinned while the sheet scrolls; closing resumes playback only when the setting is on.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();
await p.route('**translate.googleapis.com/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify([[['kuyu','well']]])}));
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{D.lang='en';D.words={};D.vlMode='sent';D.courses=[{id:'c1',l:'en',n:'K'}];const text='Well one thing that animals seem to do is they eat poo coprophagia.';D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t:text,cues:[{a:0,b:12,t:text}],yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'}];save();cur=0;tab='vlesson';vlIdx=0;draw();
 let st=1,plays=0;yp={getCurrentTime:()=>1,getPlayerState:()=>st,getDuration:()=>12,seekTo(){},playVideo(){plays++;st=1},pauseVideo(){st=2},setPlaybackRate(){},getPlaybackRate:()=>1,destroy(){}};
 const out={};const run=async on=>{D.vCardResume=on;st=1;plays=0;document.querySelector('#vsent .vt .w').click();await new Promise(r=>setTimeout(r,300));const sh=document.getElementById('sh');out['open'+on]=!!sh.querySelector('.lq');out['paused'+on]=st===2;
  const pad=document.createElement('div');pad.style.height='1500px';sh.querySelector('.lq').append(pad);sh.scrollTop=400;await new Promise(r=>setTimeout(r,100));const z=document.getElementById('z').getBoundingClientRect(),sr=sh.getBoundingClientRect();out['zvis'+on]=z.top>=sr.top-1&&z.bottom<=sr.bottom+1&&z.height>0;
  document.getElementById('z').click();await new Promise(r=>setTimeout(r,200));out['plays'+on]=plays;out['closed'+on]=!sh.querySelector('.lq')};
 await run(false);await run(true);return out});
console.log(JSON.stringify(r));assert(r.openfalse&&r.pausedfalse&&r.zvisfalse&&r.closedfalse&&r.playsfalse===0,'off');assert(r.opentrue&&r.pausedtrue&&r.zvistrue&&r.playstrue===1,'on');console.log('OK');await b.close()})();
