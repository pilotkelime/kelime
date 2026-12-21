// v689: video lesson screen keeps the most room for text — no duplicate side buttons over the video (only in fullscreen), no YouTube button in the row, media switch lives in Ayarlar, translations without a box.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route('**/www.youtube.com/**',r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));D.lang='en';D.words={};D.vtr=true;D.courses=[{id:'c1',l:'en',n:'K'}];const S=['Fruit is an uncountable noun.','How then is this correct?','There were twelve fruits.'];
 D.texts=[{id:'v1',l:'en',c:'c1',n:'L',t:S.join(' '),cues:S.map((t,i)=>({a:i*4,b:i*4+4,t,tr:'Çeviri '+i})),yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa',au:'x.mp3'}];save();
 yp={getCurrentTime:()=>1,getPlayerState:()=>2,getDuration:()=>60,seekTo(){},playVideo(){},pauseVideo(){},setPlaybackRate(){},getPlaybackRate:()=>1,destroy(){},getVideoData:()=>({})};
 const out={};for(const m of ['scroll','page','sent']){D.vlMode=m;openL(0);await W(500);const sd=document.querySelector('.vside');out[m]={side:sd?getComputedStyle(sd).display:'none',yt:!!document.querySelector('.vl-youtube-mini'),media:!!document.querySelector('.vl-media-source'),bottom:!!document.querySelector('#vpl2')&&!!document.querySelector('.vl-settings-btn')};
  const tr=document.querySelector('#vls .str,#vpage .vps-tr,#vsent .str');if(tr){const cs=getComputedStyle(tr);out[m].tr=cs.borderLeftWidth+'|'+cs.paddingLeft+'|'+cs.backgroundColor}}
 vlMenu();await W(200);const sh=document.getElementById('sh2');out.menu=sh?[...sh.querySelectorAll('button')].map(b=>b.textContent.trim()).filter(t=>/Ses kaydını aç|YouTube/.test(t)).join('|'):'';sh&&sh.remove();
 return out});
console.log(JSON.stringify(r),errs);
for(const m of ['scroll','page','sent']){assert(r[m].side==='none'&&!r[m].yt&&!r[m].media&&r[m].bottom,m);if(r[m].tr)assert(/^0px\|0px\|rgba\(0, 0, 0, 0\)$/.test(r[m].tr),m+' tr '+r[m].tr)}
assert(/Ses kaydını aç/.test(r.menu)&&/YouTube/.test(r.menu),'menu '+r.menu);assert(!errs.length,errs.join());console.log('OK');await b.close()})();
