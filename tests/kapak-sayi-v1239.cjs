// v1239 (Pilot 01.01.2027: "My Mistakes kapağını bana özgü yap", "mavi, sarı, beyaz sayıları düzgün tutulmuyor herhalde").
// L58: My Mistakes kapağı Lexora'nın kendi çizimi, kayıtlı eski fotoğraf gösterilmez. O52: kapaktaki ÜÇ sayı metinde o renkte görünen kelimelerle aynıdır; 'bilinen' yazılı özel ad beyaza girmez. Sahip ve konuk, metin ve video, dört dil.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert');
const X={en:['Yesterday Zorblatt visited the factory. They met Zorblatt again near the old river.','zorblatt','factory','river'],
 es:['Ayer Zorblatt visitó la casa. Ellos vieron a Zorblatt otra vez cerca del río.','zorblatt','casa','río'],
 ru:['Вчера Иван пришёл домой. Мы видели, как Иван читал книгу.','иван','домой','книгу'],
 de:['Gestern kam der Zug. Wir sahen die Kinder am Bahnhof.','','zug','kinder']};
(async()=>{const b=await chromium.launch();for(const gst of[0,1]){const c=await b.newContext({viewport:{width:412,height:900},isMobile:true,hasTouch:true,deviceScaleFactor:2,serviceWorkers:'block'});const p=await c.newPage(),er=[];p.on('pageerror',e=>{if(!/YT|ytApi|allow-same|serviceWorker/.test(e.message))er.push(e.message)});await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html'+(gst?'?davet=1':''));await p.waitForFunction(()=>window.booted);
 if(gst)assert(await p.evaluate(()=>lxGuest()),'konuk');
 for(const l in X)for(const v of[0,1]){await p.evaluate(l=>lxCmnLoad(l),l);const r=await p.evaluate(([l,v,[t,name,yel,blue]])=>{lxLangAdd(l);D.lang=l;D.words={};D.pn={};for(const w of t.toLowerCase().match(/[\p{L}]+/gu))if(w!==blue)D.words[l+':'+w]={w,l,s:w===yel?1:2,lv:2,tr:'x'};if(name)D.pn[l+':'+name[0].toUpperCase()+name.slice(1)]=1;
   const S=t.match(/[^.]+\./g).map(s=>s.trim()),x={id:'k'+l+v,l,c:'c',n:'Ders',t,...(v?{yt:'https://youtu.be/dQw4w9WgXcQ',cues:S.map((q,i)=>({a:i*3,b:i*3+3,t:q}))}:{})};D.courses=[{id:'c',l,n:'K'}];D.texts=[x];DV++;
   const all=()=>{window.__pnX=x;const d=document.createElement('div');d.innerHTML=S.map(s=>tokHtml(s,l)).join(' ');window.__pnX=null;const P=[0,1,2].map(i=>new Set([...d.querySelectorAll('.w.s'+i)].map(e=>e.textContent.toLowerCase()).filter(w=>lxCountable(w,l))).size),s=lessonStats(x),k=courseStats(D.courses[0]);return{P,s:[s.nwC,s.lq,s.knC],k:[k.nwC,k.lq,k.knC]}};
   const a=all();D.words[l+':'+blue]={w:blue,l,s:2,tr:'y'};DV++;const b=all();return{a,b,home:knownRoots(l)}},[l,v,X[l]]);const T=(gst?'konuk ':'sahip ')+l+(v?' video ':' metin ')+JSON.stringify(r);
  for(const q of[r.a,r.b]){assert.deepEqual(q.s,q.P,T);assert.deepEqual(q.k,q.P,T)}assert.equal(r.a.P[0],1,T);assert.equal(r.a.P[1],1,T);assert.equal(r.b.s[2],r.a.s[2]+1,T+' bilinen olan beyaza geçer')}
 if(!gst)for(const l of['en','de']){await p.evaluate(l=>{D.lang=l;D.words={};D.courses=[{id:'h',l,n:'My Mistakes',hx:1}];D.texts=[{id:'hx',l,c:'h',n:'My Mistakes',src:'hatalar',hxAll:1,t:'I went there yesterday.\nShe is good at it.',cues:[{a:0,b:2,t:'I went there yesterday.',tr:'x'},{a:2,b:4,t:'She is good at it.',tr:'y'}],cover:'lesson_eski.jpg',coverSrc:'wiki',done:true}];D.last='hx';D.recent=['hx'];DV++;go('home')},l);
  await p.waitForFunction(()=>{const i=document.querySelector('.lx-cc .hcv img');return i&&i.complete&&i.naturalWidth===1280&&/kapak-hatalarim\.jpg$/.test(i.src)});
  assert(await p.evaluate(()=>/kapak-hatalarim\.jpg$/.test(coverOf(D.courses[0]))&&D.texts[0].cover==='lesson_eski.jpg'),'kurs kapağı; kayıt değişmez');if(process.env.SHOT&&l==='en')await p.screenshot({path:process.env.SHOT})}
 assert.deepEqual(er,[]);await c.close()}
await b.close();console.log('PASS kapak-sayi')})().catch(e=>{console.error(String(e&&e.stack||e).slice(0,1500));process.exit(1)});
