// v977 (Kılavuz M13, 2. adım): çalışma modlarında üst satırdaki çık/ses/ayar aynı kutu (44 px, köşe 12); ana tuşlar (Başla, Testi başlat, Kontrol et, Cevabı göster) aynı köşe, en az 48 px, vurgu renginde;
// kart altı satırındaki tuşlar aynı yükseklikte ve tek satır. Playlist'te yazılı tuşlar köşe 12. en/de/ru, açık ve koyu.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const theme of ['light','dark'])for(const l of ['en','de','ru']){
 const ctx=await b.newContext({serviceWorkers:'block',viewport:{width:384,height:824},colorScheme:theme});await ctx.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|allow-same-origin/.test(String(e)))errs.push(String(e))});
 await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
 const r=await p.evaluate(async({l,theme})=>{const W=ms=>new Promise(r=>setTimeout(r,ms));pickTheme(theme);const Q=['alfa','beta','gama','delta','epsi','zeta'];D.lang=l;D.so=null;D.words={};
  Q.forEach((w,i)=>D.words[l+':'+w]={w,l,s:1,lv:1,tr:'anlam'+i,en:'mean'+i,ex:'Aa '+w+' bb cc dd.',extr:'Çeviri.',sc:{t:3,lapses:2,due:0,ivl:1}});DV++;soLangs();studyDeck='';lessonWordStudy=null;tab='study';
  const R=e=>e.getBoundingClientRect(),cs=e=>getComputedStyle(e),ac=()=>{const t=document.createElement('i');t.style.background='var(--ac)';document.body.append(t);const c=cs(t).backgroundColor;t.remove();return c},out={head:[],prim:[],row:null};
  for(const m of ['fc','write','test','match','fast']){mode=m;onlyKeys=null;q=null;draw();await W(300);
   for(const e of document.querySelectorAll('.study-head :is(.study-back,.study-gear,.study-sound)'))if(R(e).width)out.head.push(m+':'+Math.round(R(e).width)+'x'+Math.round(R(e).height)+'/'+cs(e).borderTopLeftRadius);
   const pr=document.querySelector('#p #tgo,#p button[onclick="check()"],#p button[onclick="mStart()"],#p button[onclick="fastGo()"],#p .study-card-actions>button[onclick^="q.flip"]');
   if(pr)out.prim.push(m+':'+cs(pr).borderTopLeftRadius+'/'+(R(pr).height>=48)+'/'+(cs(pr).backgroundColor===ac()));else out.prim.push(m+':yok');
   if(m==='fc'){const bs=[...document.querySelectorAll('#p .study-card-actions>button')];out.row={n:bs.length,h:[...new Set(bs.map(e=>Math.round(R(e).height)))],rad:[...new Set(bs.map(e=>cs(e).borderTopLeftRadius))],wrap:bs.some(e=>e.scrollWidth>e.clientWidth+1),ow:document.scrollingElement.scrollWidth-innerWidth}}}
  D.courses=[{id:'pc'+l,l,n:'Kurs'}];D.texts=[{id:'pt'+l,l,c:'pc'+l,n:'Ders',t:'Lesson text long enough to be listened to here, really.',au:'https://x.test/a.mp3'}];D.playlists={};plAddCourse('pc'+l);go('lib');libSet('playlist');await W(400);out.pl=[...document.querySelectorAll('#v :is(.pl-acts,.plha,.plpickrow)>button')].map(e=>cs(e).borderTopLeftRadius+'/'+(R(e).height>=44));return out},{l,theme});
 const tag=theme+' '+l+' '+JSON.stringify(r);
 assert(r.head.length>=10&&r.head.every(x=>/:44x44\/12px$/.test(x)),'üst satır '+tag);
 assert(r.prim.length===5&&r.prim.every(x=>/:12px\/true\/true$/.test(x)),'ana tuş '+tag);
 assert(r.row&&r.row.n===3&&r.row.h.length===1&&r.row.h[0]===66/* v1013: cevap gizliyken alt satır Lexi modundaki 'Cevabı göster' boyunda */&&r.row.rad.join()==='12px'&&!r.row.wrap&&r.row.ow<=0,'kart satırı '+tag);
 assert(r.pl.length>=1&&r.pl.every(x=>x==='12px/true'),'playlist '+tag);assert(!errs.length,errs.join());await ctx.close()}
console.log('OK');await b.close()})();
