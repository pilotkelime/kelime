// v1048 (Pilot 27.12) — Cümle modunda üst satırda "bitince sıradakine geç" düğmesi (sesli, videolu, metin dersi). Kapalıyken cümle, nereden başlatılırsa başlatılsın (oynat, kart dönüşü, ±5 sn, çalarken kapatma) sonunda durur;
// oynat'a basınca sıradakine geçip onun sonunda durur. Açınca geçer. Mod değişince öbür düğmeler kaymaz; 340–412 px'te taşma yok. en/de/ru.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();for(const[l,W]of[['en',412],['de',384],['ru',360],['en',340]]){const p=await(await b.newContext({viewport:{width:W,height:850},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const r=await p.evaluate(async l=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={row:{}};setAppLang(l);D.words={};D.vloop=false;D.vAutoSent=true;D.rdAutoNext=true;D.readerPrefs={...(D.readerPrefs||{}),wordFollow:true,wordStyle:'flow'};
  const S={en:'This is my favourite blue sweater',de:'Das ist mein blauer Lieblingspulli',ru:'Это мой любимый синий свитер'}[l],L=Array.from({length:12},(_,i)=>S+' '+i+'.'),cues=L.map((t,i)=>({a:i*2,b:i*2+1.8,t,tr:'kazak '+i}));
  D.courses=[{id:'c',l,n:'K'}];D.texts=[{id:'y',l,c:'c',n:'V',t:L.join(' '),cues:cues.map(q=>({...q})),yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'},{id:'a',l,c:'c',n:'A',t:L.join(' '),cues:cues.map(q=>({...q})),au:'x'},{id:'t',l,c:'c',n:'T',t:L.join(' '),trs:{}}];DV++;
  const btn=()=>document.querySelector('#v .lx-an');
  // yerleşim: her modda, çubuk açık/kapalı
  for(const gl of['off','all'])for(const i of[0,1])for(const col of[false,true]){D.readerPrefs={...D.readerPrefs,gloss:gl};const R={};for(const m of['scroll','page','sent']){D.vlMode=m;vlUiSet(col,false);openL(i);await w(450);const h=document.querySelector('#v .lxrow'),q=[...h.querySelectorAll('.vsb>*')].filter(e=>getComputedStyle(e).visibility!=='hidden')/* v1051: görünmeyen oynat yeri sayılmaz */.map(e=>[e.className.split(' ')[0],e.getBoundingClientRect()]).sort((a,b)=>a[1].left-b[1].left),t=h.querySelector('.vl-time').getBoundingClientRect();
    const gp=h.querySelector('.lx-gl-pill'),gr=gp.getBoundingClientRect(),gc=[...gp.querySelectorAll('*')].map(e=>e.getBoundingClientRect()).filter(z=>z.width);let bad=gc.some(z=>z.left<gr.left||z.right>gr.right)||q[0][1].left<t.right-.5||q.some(([,z])=>z.right>innerWidth+.5);for(let k=1;k<q.length;k++)if(q[k][1].left<q[k-1][1].right-.5)bad=true;R[m]={bad,x:q.filter(([c])=>c!=='lx-an').map(([,z])=>Math.round(z.left)).join(),an:!!h.querySelector('.lx-an'),h:q.every(([,z])=>Math.round(z.height)===44)}}
   o.row[gl+i+(col?'k':'a')]=[!R.scroll.bad&&!R.page.bad&&!R.sent.bad,R.scroll.x===R.sent.x&&R.page.x===R.sent.x,!R.scroll.an&&!R.page.an&&R.sent.an,R.sent.h]}
  // davranış: saati elle ilerleyen oynatıcı
  D.vlMode='sent';vlUiSet(false,false);openL(1);await w(600);let ti=0,st=2,last=performance.now();setInterval(()=>{const n=performance.now();if(st===1)ti=Math.min(24,ti+(n-last)/1000);last=n},40);yp={getCurrentTime:()=>ti,getPlayerState:()=>st,getDuration:()=>24,seekTo(t){ti=t},playVideo(){st=1},pauseVideo(){st=2},setPlaybackRate(){},getPlaybackRate:()=>1,destroy(){}};
  vlSeek(2);await w(2600);o.on=[btn().classList.contains('on'),vlIdx,st];
  // çalarken kapat → bu cümlenin sonunda durur
  vlSeek(2);await w(500);btn().click();o.off=[D.vAutoSent,btn().getAttribute('aria-pressed'),btn().classList.contains('on')];await w(2600);o.stop=[vlIdx,st];
  vlToggle();await w(3000);o.next=[vlIdx,st];// oynat → sıradaki cümle ve onun sonunda durur
  vlGo(0);await w(500);vlCardPause();await w(300);yp.playVideo();await w(2400);o.card=[vlIdx,st];
  vlSeek(5);await w(300);window.vlStopAt=null;yp.seekTo(12.2);await w(2600);o.jump=[vlIdx,st];
  D.vloop=true;vlSeek(4,vlSentStop(D.texts[1].cues,4));await w(3200);o.loop=[vlIdx,st];D.vloop=false;
  btn().click();vlSeek(2);await w(2700);o.on2=[D.vAutoSent,vlIdx,st];yp.pauseVideo();
  // ayar penceresinden değişince düğme de değişir
  window.rpVl=1;window.readerPrefTab='read';readerPrefsMenu();await w(300);const cb=[...document.querySelectorAll('#sh2 label')].find(e=>/Bitince sıradaki cümleye geç/.test(e.textContent)).querySelector('input');cb.click();await w(200);o.menu=[D.vAutoSent,btn().classList.contains('on')];document.getElementById('sh2').remove();D.vAutoSent=true;
  // Takip yok: cümle zaten kendiliğinden geçmez, düğme çıkmaz
  D.readerPrefs={...D.readerPrefs,wordFollow:false};vlSentShow(2);o.nf=!!btn();D.readerPrefs={...D.readerPrefs,wordFollow:true};try{vlStop()}catch(_){}
  // metin dersi
  const cl=[];for(const m of['read','scroll','sent']){D.rdMode0=m;openL(2,true);await w(500);cl.push(!!btn())}const q=[...document.querySelectorAll('.rd-pills>*')].filter(e=>getComputedStyle(e).display!=='none').map(e=>e.getBoundingClientRect());o.tx=[cl.join(),q.every((z,i)=>z.right<=innerWidth+.5&&(!i||z.left>=q[i-1].right-.5)),Math.round(btn().getBoundingClientRect().width)];btn().click();o.tx2=[D.rdAutoNext,btn().classList.contains('on'),rdAutoNextGo(D.texts[2])];return o},l);
 const J=l+W+JSON.stringify(r);console.log(J);for(const k in r.row)assert.deepEqual(r.row[k],[true,true,true,true],k+J);
 assert(r.on[0]&&r.on[1]>=3&&r.on[2]===1,J);assert.deepEqual(r.off,[false,'false',false],J);assert.deepEqual(r.stop,[2,2],J);assert.deepEqual(r.next,[3,2],J);assert.deepEqual(r.card,[3,2],J);assert.deepEqual(r.jump,[6,2],J);assert.deepEqual(r.loop,[4,1],J);assert(r.on2[0]&&r.on2[1]>=3&&r.on2[2]===1,J);assert.deepEqual(r.menu,[false,false],J);assert.equal(r.nf,false,J);assert.deepEqual(r.tx,['false,false,true',true,W>372?44:40],J);assert.deepEqual(r.tx2,[false,false,false],J);assert.deepEqual(er,[],J);await p.context().close()}await b.close();console.log('PASS cumle-otomatik-gec-v1048')})().catch(e=>{console.error(e);process.exit(1)});
