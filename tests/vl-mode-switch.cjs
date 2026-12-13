// v328: switching sentence/scroll/page modes in a video lesson keeps the player (no full redraw) and survives rapid switching.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{D.lang='en';D.words={};D.vlMode='scroll';D.courses=[{id:'c1',l:'en',n:'K'}];
 const cues=[];for(let i=0;i<60;i++)cues.push({a:i*4,b:i*4+3.8,t:'Sentence number '+i+' has some words in it for testing.'});
 D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t:cues.map(c=>c.t).join(' '),cues,yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'}];save();cur=0;tab='vlesson';vlIdx=20;draw();
 yp={getCurrentTime:()=>82,getPlayerState:()=>1,getDuration:()=>240,seekTo(){},playVideo(){},pauseVideo(){},setPlaybackRate(){},getPlaybackRate:()=>1,destroy(){}};
 await new Promise(r=>setTimeout(r,300));const box=document.getElementById('vlbox');let draws=0;const od=window.draw;window.draw=function(){draws++;return od.apply(this,arguments)};
 const t0=performance.now();const seq=['sent','page','scroll','sent','scroll','page','sent','page','scroll','sent'];for(const m of seq)vlSetMode(m);const ms=performance.now()-t0;
 const q=s=>document.querySelectorAll(s).length;const out={ms:Math.round(ms),draws,sameBox:document.getElementById('vlbox')===box,mode:D.vlMode,sent:q('#vsent'),scroll:q('#vlscroll'),page:q('#vpage'),subs:q('.sub'),btn:document.querySelector('.vl-mode-btn').dataset.mode,yt:q('.vl-youtube-wrap'),sentTxt:(document.querySelector('#vsent .vt')||{}).textContent};
 vlSetMode('scroll');out.scrollRows=q('#vls .vs');out.mark=!!document.querySelector('#vls .vs.on,#vls .vs.cur,#vls .vs[data-on]');
 vlSetMode('page');out.pageTxt=(document.querySelector('#vpage')||{}).textContent.length>20;out.yt2=q('.vl-youtube-wrap');return out});
console.log(JSON.stringify(r));assert(r.draws===0&&r.sameBox,'no redraw');assert(r.mode==='sent'&&r.sent===1&&r.scroll===0&&r.page===0&&r.btn==='sent'&&r.yt===0,'final state');assert(r.subs===1);assert(/Sentence number 20/.test(r.sentTxt),'shows current cue '+r.sentTxt);assert(r.scrollRows===60&&r.pageTxt&&r.yt2===1);assert(r.ms<400,'fast '+r.ms);console.log('OK');await b.close()})();
