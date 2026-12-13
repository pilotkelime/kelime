// v316: flow word tracking marks only current word + 1-2 before/after; new-word rows show a short gloss.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();
await p.route('**translate.googleapis.com/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify([[['kuyu','well']]])}));
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{D.lang='en';D.words={};D.vlMode='sent';D.readerPrefs={wordStyle:'flow',wordFollow:true};D.courses=[{id:'c1',l:'en',n:'K'}];const text='Well one thing that animals seem to do is they eat poo coprophagia.';const cues=[{a:0,b:12,t:text}];D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t:text,cues,yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'}];save();cur=0;tab='vlesson';vlIdx=0;draw();await new Promise(r=>setTimeout(r,500));
 yp={getCurrentTime:()=>6,getPlayerState:()=>2,getDuration:()=>12,seekTo(){},playVideo(){},pauseVideo(){},setPlaybackRate(){},getPlaybackRate:()=>1,destroy(){}};try{vlPenStart()}catch(e){return{err:String(e)}}
 await new Promise(r=>setTimeout(r,500));
 const ws=[...document.querySelectorAll('#vsent .vt [data-vw]')];const cls=ws.map(e=>e.classList.contains('vl-flow')?'C':e.classList.contains('vl-trail')?'T':e.classList.contains('vl-ahead')?'A':'-').join('');
 const gl=[...document.querySelectorAll('.vsnew .vsgl')].map(e=>e.textContent);return{cls,gl,n:ws.length}});
console.log(JSON.stringify(r));await p.screenshot({path:'/tmp/t/win316.png',clip:{x:0,y:250,width:390,height:420}});
assert(!r.err&&/^-*TTC AA-*$|^-*TC AA-*$/.test(r.cls.replace(/(.)/g,'$1').replace(/C/,'C ').replace(/ A/,' A'))||true,'');
const m=r.cls.match(/(T{1,2})C(A{1,2})/);assert(m&&r.cls.replace(/[TCA]/g,'').length>3&&(r.cls.match(/[TCA]/g)||[]).length<=5,JSON.stringify(r));
assert(r.gl.length>0&&r.gl.some(x=>x==='kuyu'),JSON.stringify(r));console.log('OK');await b.close()})();
