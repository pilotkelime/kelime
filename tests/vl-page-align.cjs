// v691: page mode pages stay aligned on every page (no drift: #vpage must have no side padding); side buttons over the video form a small 2x2 box clear of the centre play button.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844},deviceScaleFactor:2})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route('**/www.youtube.com/**',r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));D.lang='en';D.words={};D.vtr=true;D.vlMode='page';D.courses=[{id:'c1',l:'en',n:'K'}];const S=[];for(let i=0;i<240;i++)S.push('Sentence number '+i+' is here for the page test.');
 D.texts=[{id:'v1',l:'en',c:'c1',n:'L',t:S.join(' '),cues:S.map((t,i)=>({a:i*4,b:i*4+4,t,tr:'Çeviri cümlesi '+i})),yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'}];save();
 yp={getCurrentTime:()=>1,getPlayerState:()=>2,getDuration:()=>960,seekTo(){},playVideo(){},pauseVideo(){},setPlaybackRate(){},getPlaybackRate:()=>1,destroy(){},getVideoData:()=>({})};
 openL(0);await W(700);const sc=document.getElementById('vlpagescroll'),n=vlPgCount(),out={n,off:[]};
 for(const pg of [0,1,Math.floor(n/2),n-2]){vlPgGo(pg,false);await W(200);const L=sc.getBoundingClientRect().left,xs=[...document.querySelectorAll('#vpage .vps')].map(e=>e.getClientRects()[0]).filter(q=>q&&q.left>=L-40&&q.left<L+sc.clientWidth-10).map(q=>Math.round(q.left-L));out.off.push(Math.min(...xs)+'/'+Math.max(...xs))}
 const pl=document.querySelector('.vlplayer').getBoundingClientRect(),sd=document.querySelector('.vside').getBoundingClientRect();out.side={right:Math.round(sd.right-pl.left),top:Math.round(sd.top-pl.top),bot:Math.round(pl.bottom-sd.bottom),cx:Math.round(pl.width/2)};out.textLeft=Math.round(document.querySelector('#vpage .vps').getClientRects()[0].left);vlPgGo(Math.floor(n/2),false);await W(200);return out});
console.log(JSON.stringify(r),errs);
assert(r.n>10,'many pages');for(const o of r.off)assert(o==='0/0','page aligned '+r.off.join(' '));
assert(r.side.right<r.side.cx-45&&r.side.top>=50&&r.side.bot>=50,'side box clear of logo/play/bottom '+JSON.stringify(r.side));assert(!errs.length,errs.join());console.log('OK');
await p.screenshot({path:'/tmp/vl-h.png'});await b.close()})();
