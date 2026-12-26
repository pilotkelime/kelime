// v1033 (Pilot 26.12) — Kaydırma / Sayfa / Cümle modu değişince okunan cümle kalır, defalarca geçişte kaymaz. Metin dersi + sesli ders, 3 dil. Okuma sürerken de aynı cümleden sürer; ders başka modda yeniden açılınca aynı yerde.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();const only=process.env.L;for(const[W,H,l]of[[412,891,'en'],[360,700,'de'],[412,838,'ru']]){if(only&&only!==l)continue;const p=await(await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const r=await p.evaluate(async l=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={};setAppLang(l);D.rdAutoKnown=false;D.vtr=true;D.readerPrefs={...(D.readerPrefs||{}),size:22,wordFollow:true,wordStyle:'marker',autoFollow:true};
  const B={en:['As it enters shallower coastal waters, however, it slows down and can increase dramatically in height, producing sudden flooding.','They can travel far.','No one was hurt.'],de:['Wenn die Welle flaches Wasser erreicht, wird sie langsamer und kann deutlich höher werden als vorher.','Sie kommt weit.','Niemand wurde verletzt.'],ru:['Когда волна входит в мелкие воды, она замедляется и может резко вырасти в высоту.','Она идёт далеко.','Никто не пострадал.']}[l];
  const T={},L=[];for(let i=0;i<89;i++){L.push(B[i%3]);T[i]='Ancak daha sığ kıyı sularına girdikçe yavaşlar, numara '+i+'.'}
  const t=L.map((s,i)=>s+(i%7===3?'\n\n':' ')).join('');D.courses=[{id:'c',l,n:'K'}];D.texts=[{id:'t',l,c:'c',n:'T',t,trs:T}];DV++;D.rdMode0='sent';openL(0,true);await w(1500);const x=D.texts[0];
  // ekranda en üstte başlayan / görünen cümle
  const top=()=>mode==='sent'?x.si:mode==='read'?+document.querySelector('#txt .ss').dataset.gi:+rdTopEl().dataset.gi;
  const vis=g=>{if(mode==='sent')return x.si===g;const e=document.querySelector(`#txt .ss[data-gi="${g}"]`);if(!e)return false;const q=e.getClientRects()[0];return q.top>=0&&q.top<innerHeight*.5};
  x.si=24;draw();await w(500);o.cyc=[];for(const m of['scroll','read','sent','read','scroll','sent','scroll','scroll','read','scroll','sent']){setMode(m);await w(1300);o.cyc.push([m,vis(24),x.si])}
  // kaydırınca / sayfa çevirince yeni yer esas alınır
  setMode('scroll');await w(1300);scrollBy(0,1400);await w(700);const g1=top();setMode('sent');await w(500);o.scr=[g1,x.si];sGo(1);await w(300);setMode('read');await w(900);o.nx=[g1+1,top()];turn(1);await w(700);const g2=top();setMode('scroll');await w(1300);o.pg=[g2,top(),vis(g2)];
  // alt çubuk küçülünce üstteki cümle üstte kalır
  setMode('read');await w(900);const c0=top();vlUiSet(!vlCol(),false);await w(1200);o.bar=[c0,top()];vlUiSet(!vlCol(),false);await w(1200);
  // önceki sayfaya "1 cümle geri": tam bir önceki cümle
  rdJ=0;const c1=top();rdSkip(-1);await w(900);o.prev=[c1-1,+(document.querySelector('#txt .ss.on')||{dataset:{}}).dataset.gi];setMode('sent');await w(500);o.prev2=x.si;
  // okuma sürerken mod değişir
  window.speechSynthesis.speak=()=>{};x.si=40;draw();await w(300);rdOn=true;rdSay();setMode('scroll');await w(1400);o.play=[rdOn,+(document.querySelector('#txt .ss.on')||{dataset:{}}).dataset.gi];rdJ++;rdSay();await w(500);setMode('read');await w(1200);o.play2=[rdOn,+(document.querySelector('#txt .ss.on')||{dataset:{}}).dataset.gi];rdStop();
  // çık, başka modda aç
  setMode('sent');await w(400);x.si=60;draw();await w(300);go('lib');await w(600);D.rdMode0='scroll';openL(0,true);await w(1600);o.re=[vis(60),top()];go('lib');await w(600);D.rdMode0='read';openL(0,true);await w(1500);o.re2=top();
  // baş ve son
  setMode('sent');x.si=0;draw();await w(200);setMode('scroll');await w(1200);o.first=[scrollY,x.si];setMode('sent');await w(300);x.si=88;draw();await w(200);setMode('scroll');await w(1300);setMode('read');await w(900);setMode('sent');await w(300);o.last=x.si;
  // sesli ders
  const cues=L.map((t,i)=>({a:i*4,b:i*4+3.8,t,tr:T[i]}));D.texts.push({id:'v',l,c:'c',n:'V',t:L.join(' '),cues,au:'x'});DV++;D.vlMode='scroll';openL(1);await w(900);let ti=80,st=2,seeks=0;yp={getCurrentTime:()=>ti,getPlayerState:()=>st,getDuration:()=>356,seekTo(t){ti=t;seeks++},playVideo(){st=1},pauseVideo(){st=2},setPlaybackRate(){},getPlaybackRate:()=>1,destroy(){}};
  vlFree=0;vlIdx=20;vlSetMode('sent');await w(400);vlSetMode('scroll');await w(1300);const vt=()=>D.vlMode==='sent'?vlShownIdx():vlTopRow(),see=g=>{const e=vlRowEls().find(e=>+e.dataset.i===g);return D.vlMode==='sent'?vlShownIdx()===g:!!e&&vlRowSeen(e)};
  const sc=()=>document.querySelector('#vlscroll');vlUserScroll();sc().scrollTop+=1500;await w(500);const h=vt();o.v=[h];for(const m of['page','scroll','page','scroll','sent','page','scroll','sent']){vlSetMode(m);await w(1000);o.v.push([m,see(h)])}o.vsk=[Math.abs(ti-h*4)<1,vlIdx===h];
  // çalarken takip: çalan cümle
  st=1;vlFree=0;ti=200.5;await w(1200);vlSetMode('page');await w(900);o.vp=[vlIdx,see(vlIdx)];vlSetMode('scroll');await w(1200);o.vp.push(vlIdx,see(vlIdx));st=2;return o},l);
 const J=l+JSON.stringify(r);console.log(J);const eq=(a,k)=>assert.equal(a[0],a[1],k+J);
 assert(r.cyc.every(c=>c[1]&&c[2]===24),J);eq(r.scr,'kaydır ');eq(r.nx,'ileri ');eq(r.pg,'sayfa ');assert(r.pg[2],J);eq(r.bar,'çubuk ');eq(r.prev,'geri ');assert.equal(r.prev2,r.prev[0],J);assert.deepEqual(r.play,[true,40],J);assert.deepEqual(r.play2,[true,41],J);assert(r.re[0],J);assert.equal(r.re2,60,J);assert.deepEqual(r.first,[0,0],J);assert.equal(r.last,88,J);
 assert(r.v[0]>20&&r.v.slice(1).every(c=>c[1]),J);assert.deepEqual(r.vsk,[true,true],J);assert.deepEqual(r.vp,[50,true,50,true],J);assert.deepEqual(er,[],J);await p.context().close()}await b.close();console.log('PASS mod-gecis-yer-v1033')})().catch(e=>{console.error(e);process.exit(1)});
