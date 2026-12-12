// Scroll mode: manual scroll suspends auto-follow (no jump back), chip appears; play starts from tapped word's sentence or first visible one.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>{if(!/textContent|YT|ytApi/.test(e.message))er.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{D.lang='en';D.words={};D.vlMode='scroll';D.courses=[{id:'c1',l:'en',n:'K'}];
 const cues=[];for(let i=0;i<40;i++)cues.push({a:i*5,b:i*5+5,t:'Sentence number '+i+' has some words in it for testing the layout well enough.'});
 D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t:cues.map(c=>c.t).join('\n'),cues,yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'}];save();cur=0;
 let seeks=[],state=2,time=10;window._yp={getCurrentTime:()=>time,getPlayerState:()=>state,seekTo:(t)=>{seeks.push(t);time=t},playVideo:()=>{state=1},pauseVideo:()=>{state=2},setPlaybackRate(){},getDuration:()=>200};
 tab='vlesson';draw();await new Promise(r=>setTimeout(r,500));yp=window._yp;
 const sc=document.getElementById('vlscroll');const out={};
 vlIdx=2;vlMark(2,true);await new Promise(r=>setTimeout(r,800));
 // user scrolls far down
 sc.dispatchEvent(new Event('touchmove'));sc.scrollTop=1500;await new Promise(r=>setTimeout(r,100));
 const before=sc.scrollTop;vlUser=Date.now()-10000;vlMark(3);await new Promise(r=>setTimeout(r,700));
 out.noJump=Math.abs(sc.scrollTop-before)<5;out.chip=!!document.getElementById('vlresync');out.free=vlFree;
 // paused, press play -> starts from first visible sentence
 state=2;const top=vlTopRow();vlToggle();out.top=top;out.seek=seeks[seeks.length-1];out.seekMatches=seeks[seeks.length-1]===top*5;out.freeAfter=vlFree;out.chipGone=!document.getElementById('vlresync');
 // tap a word in sentence 7 then play
 state=2;vlTapIdx=7;vlToggle();out.tap=seeks[seeks.length-1]===35;
 // no scroll, no tap: resume (no seek)
 state=2;const n=seeks.length;vlFree=0;vlTapIdx=-1;vlToggle();out.resume=seeks.length===n&&state===1;
 return out});
console.log(JSON.stringify(r),er);
assert(r.noJump&&r.chip&&r.free===1&&r.seekMatches&&r.top>5&&r.freeAfter===0&&r.chipGone&&r.tap&&r.resume,JSON.stringify(r));console.log('OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
