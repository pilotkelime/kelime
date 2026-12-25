// v446: akan çizgi kelime başına (.vl-flow, v397) değil, satır boyunca kesintisiz kayan TEK çizgi (#vlpen2); okunan kelimenin hemen altında, kelime sırasıyla ilerler (kılavuz O18)
const assert=require('assert');const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:410,height:850}})).newPage();
await p.route(/translate|wiktionary|youtube|googleapis|ytimg/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{D.lang='en';D.words={};D.vlMode='sent';D.readerPrefs={wordStyle:'flow',wordFollow:true};D.courses=[{id:'c1',l:'en',n:'K'}];
 const text='Well one thing that animals seem to do is they eat poo and then they sleep for a long time afterwards.';D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t:text,cues:[{a:0,b:12,t:text}],yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'}];save();cur=0;tab='vlesson';vlIdx=0;draw();
 let T=0;yp={getCurrentTime:()=>T,getPlayerState:()=>2,getDuration:()=>12,seekTo(){},playVideo(){},pauseVideo(){},setPlaybackRate(){},getPlaybackRate:()=>1,destroy(){}};vlPenStart();
 const words=[...document.querySelectorAll('#vsent .vt [data-vw]')],S=[];for(let t=0.2;t<11.8;t+=0.1){T=t;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const pens=[...document.querySelectorAll('#vlpen2,#vlpen')].filter(e=>getComputedStyle(e).display!=='none'),q=pens[0]&&pens[0].getBoundingClientRect(),k=window.vlPenAt[1],w=words[k].getBoundingClientRect();
  // çizginin ucu: genişliğinin %82'si (pen2Show)
  S.push(q?{n:pens.length,k,x:q.left+q.width*.82,l:w.left,r:w.right,dy:q.top-w.bottom,top:Math.round(w.top)}:{n:0,k})}
 return{S,last:words.length-1,flow:document.querySelectorAll('.vl-flow').length}});
const S=r.S;assert(S.every(s=>s.n===1),'her an tek çizgi');assert.equal(r.flow,0,'eski kelime başına çizgi yok (v446)');
assert.equal(S[0].k,0);assert.equal(S.at(-1).k,r.last,'son kelimeye varır');assert(S.every((s,i)=>i===0||s.k>=S[i-1].k&&s.k<=S[i-1].k+2),'sıra geri gitmez, kelime atlamaz');
// satır değiştikten sonraki kısa geçiş (yumuşatma) dışında çizgi okunan kelimenin hemen altında ve ucu o kelimede (O18)
let ok=0;S.forEach((s,i)=>{if(i<8||S.slice(i-8,i).some(p=>p.top!==s.top))return;ok++;assert(Math.abs(s.dy)<=4,'çizgi kelimenin hemen altında '+JSON.stringify(s));assert(s.x>=s.l-14&&s.x<=s.r+14,'çizginin ucu okunan kelimede '+JSON.stringify(s));if(S[i-1].top===s.top)assert(s.x>=S[i-1].x-.5,'satır içinde geri gitmez')});assert(ok>60,'yeterli ölçüm: '+ok);
assert(new Set(S.map(s=>s.top)).size>=2,'cümle birden fazla satır');assert(S.some((s,i)=>i&&s.k===S[i-1].k&&s.top===S[i-1].top&&s.x>S[i-1].x+.5),'kelime içinde de akar');
console.log('PASS');await b.close()})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
