// v397: kelime altı çizgi artık ayrı katman değil; geçerli kelimede .vl-flow, soldan sağa --wp dolar, ileri doğru kelime sırasıyla ilerler
const assert=require('assert');const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:410,height:850}})).newPage();
await p.route(/translate|wiktionary|youtube|googleapis|ytimg/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{D.lang='en';D.words={};D.vlMode='sent';D.readerPrefs={wordStyle:'flow',wordFollow:true};D.courses=[{id:'c1',l:'en',n:'K'}];
 const text='Well one thing that animals seem to do is they eat poo and then they sleep for a long time afterwards.';D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t:text,cues:[{a:0,b:12,t:text}],yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'}];save();cur=0;tab='vlesson';vlIdx=0;draw();
 let T=0;yp={getCurrentTime:()=>T,getPlayerState:()=>2,getDuration:()=>12,seekTo(){},playVideo(){},pauseVideo(){},setPlaybackRate(){},getPlaybackRate:()=>1,destroy(){}};vlPenStart();
 const seq=[],wp=[];for(let t=0.2;t<11.8;t+=0.1){T=t;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const f=document.querySelectorAll('#vsent .vl-flow');seq.push(f.length===1?+f[0].dataset.vw:-1);wp.push(f.length===1?+f[0].style.getPropertyValue('--wp'):-1)}
 return{seq,wp,pen:getComputedStyle(document.getElementById('vlpen')||document.body).display}});
assert(r.seq.every(x=>x>=0),'her an tek kelime çizgili');assert(r.seq.every((x,i)=>i===0||x>=r.seq[i-1]),'sıra geri gitmez');assert(new Set(r.seq).size>8,'kelimeler ilerler');assert(r.wp.some(x=>x>0.2&&x<0.9),'kelime içi dolum');
console.log('PASS');await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
