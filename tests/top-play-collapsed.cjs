// v780: alt çubuk kapalıyken üstte oynat düğmesi. Sesli derste sürenin hemen yanında (üç okuma modunda), metin dersinde üst düğmelerin başında.
// Çubuk açıkken görünmez. en/de/ru; 384, 360 ve 340 px'te hiçbir düğme üst üste binmez, ekrandan taşmaz.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const errs=[];
for(const w of [384,360,340]){const p=await(await b.newContext({viewport:{width:w,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e)+' @ '+String(e.stack||'').split('\n').slice(1,3).join(' | ').slice(0,260))});
 await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
 const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),out={};
  const S={en:['What is your name?','My name is Anna.'],de:['Wie heißt du?','Ich heiße Anna.'],ru:['Как тебя зовут?','Меня зовут Анна.']};
  for(const l of ['en','de','ru']){D.lang=l;let t=0;const cues=[];for(let i=0;i<20;i++){cues.push({s:t,e:t+4,t:S[l][i%2]});t+=4}
   D.texts.push({id:'tp'+l,l,n:'Ders',t:cues.map(q=>q.t).join(' '),cues,au:'https://localhost.invalid/a.mp3',dur:80});const ai=D.texts.length-1;
   D.texts.push({id:'tt'+l,l,n:'Metin',t:(S[l].join(' ')+' ').repeat(40)});const ti=D.texts.length-1;const o={};
   for(const m of ['page','scroll','sent'])for(const col of [true,false]){D.vlMode=m;openL(ai);await W(450);vlUiSet(col,false);await W(250);
    const h=document.querySelector('.vl-sentence-head'),tm=h.querySelector('.vl-time').getBoundingClientRect(),cp=h.querySelector('.vl-compact-play'),shown=getComputedStyle(cp).display!=='none'&&getComputedStyle(cp).visibility!=='hidden'/* v935: yeri ayrılı, yalnız görünmez */,q=cp.getBoundingClientRect();
    const items=[h.querySelector('.vl-time'),cp,...h.querySelectorAll('.vsb>*')].filter(e=>e.offsetParent&&getComputedStyle(e).display!=='none').map(e=>e.getBoundingClientRect()).sort((a,c)=>a.left-c.left);
    let overlap=false;for(let i=1;i<items.length;i++)if(items[i].left<items[i-1].right-0.5)overlap=true;
    o[m+(col?'-kapalı':'-açık')]={shown,next:shown?Math.round(q.left-tm.right):null,size:shown?[Math.round(q.width),Math.round(q.height)]:null,overlap,fit:items.every(x=>x.left>=0&&x.right<=innerWidth+0.5),sameRow:shown?Math.abs((q.top+q.height/2)-(tm.top+tm.height/2))<=3:null}}
   // metin dersi
   for(const col of [true,false]){mode='read';openL(ti);await W(400);vlUiSet(col,false);await W(250);const e=document.getElementById('rdcompact');o['metin'+(col?'-kapalı':'-açık')]={shown:!!e&&getComputedStyle(e).display!=='none'}}
   vlUiSet(false,false);out[l]=o}
  return out});
 for(const l of ['en','de','ru']){const x=r[l];
  for(const m of ['page','scroll','sent']){const a=x[m+'-kapalı'],c=x[m+'-açık'];
   assert(a.shown,`${w}px ${l} ${m}: çubuk kapalıyken oynat düğmesi var`);assert(a.next>=2/* v795: çeviri düğmesinin yanında */,`${w}px ${l} ${m}: sürenin hemen yanında (${a.next}px)`);assert(a.size[0]>=38&&a.size[1]===44);assert(a.sameRow,`${w}px ${l} ${m}: süreyle aynı hizada`);
   assert(!a.overlap&&a.fit,`${w}px ${l} ${m}: düğmeler üst üste binmiyor, ekranda`);assert(!c.shown,`${w}px ${l} ${m}: çubuk açıkken ikinci oynat düğmesi yok`);assert(!c.overlap&&c.fit)}
  assert(x['metin-kapalı'].shown&&!x['metin-açık'].shown,`${w}px ${l}: metin dersinde de aynı kural`)}
 assert.deepStrictEqual(r.en,r.de);assert.deepStrictEqual(r.en,r.ru);await p.close()}
assert(!errs.length,errs.join());console.log('OK top-play-collapsed');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
