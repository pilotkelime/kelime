// v318: a single continuous pen line follows the audio through the gaps between words and drops to the next line.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{D.lang='en';D.words={};D.vlMode='sent';D.readerPrefs={wordStyle:'flow',wordFollow:true};D.courses=[{id:'c1',l:'en',n:'K'}];
 const text='Well one thing that animals seem to do is they eat poo coprophagia and then they sleep for a long time afterwards.';D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t:text,cues:[{a:0,b:12,t:text}],yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'}];save();cur=0;tab='vlesson';vlIdx=0;draw();
 let T=0;yp={getCurrentTime:()=>T,getPlayerState:()=>2,getDuration:()=>12,seekTo(){},playVideo(){},pauseVideo(){},setPlaybackRate(){},getPlaybackRate:()=>1,destroy(){}};vlPenStart();
 const xs=[],ys=[];for(let t=0.2;t<11.8;t+=0.1){T=t;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const e=document.getElementById('vlpen');if(!e||e.style.display==='none'){xs.push(null);ys.push(null);continue}const m=new DOMMatrix(getComputedStyle(e).transform);xs.push(Math.round(m.m41));ys.push(Math.round(m.m42))}
 return{xs,ys,oldCls:document.querySelectorAll('.vl-flow,.vl-trail,.vl-ahead').length}});
console.log(JSON.stringify(r.xs.slice(0,40)),new Set(r.ys).size);
const v=r.xs.filter(x=>x!==null);assert(v.length>90,'pen visible');assert(r.oldCls===0,'no per-word classes');
let small=0,steps=0;for(let i=1;i<r.xs.length;i++){if(r.ys[i]===r.ys[i-1]&&r.xs[i]!=null&&r.xs[i-1]!=null){steps++;if(Math.abs(r.xs[i]-r.xs[i-1])<=40)small++}}
assert(small/steps>.95,'smooth motion '+small+'/'+steps);assert(new Set(r.ys.filter(y=>y!=null)).size>=2,'moves to a new line');
const gone=await p.evaluate(async()=>{const e=document.getElementById('vlpen');const was=e.style.display;tab='lib';libView='home';draw();await new Promise(r=>setTimeout(r,200));const a=getComputedStyle(e).display;tab='stats';draw();await new Promise(r=>setTimeout(r,200));return{was,a}});console.log(JSON.stringify(gone));assert(gone.was==='block'||gone.a==='none');assert(gone.a==='none','pen must hide when leaving the lesson');
await p.screenshot({path:'/tmp/t/pen318.png',clip:{x:0,y:200,width:390,height:420}});console.log('OK');await b.close()})();
