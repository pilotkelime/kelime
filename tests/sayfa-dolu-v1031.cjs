// v1031 (Pilot 26.12) — Sayfa modu: soluk "sonraki cümle" önizlemesi yok; sığan cümle sayfaya normal hâliyle girer, sığmayan sonraki sayfaya geçer.
// Alt çubuk küçülünce sayfa dolar; çeviri açılınca taşan cümle sonraki sayfaya gider; hiçbir cümle kaybolmaz / iki sayfada görünmez.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();for(const[W,H,l]of[[412,891,'en'],[360,700,'de'],[412,891,'ru']]){const p=await(await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const r=await p.evaluate(async l=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={};setAppLang(l);D.rdAutoKnown=false;D.vtr=true;
  const B={en:['The Mediterranean is famous for its calm blue waters, spectacular beaches and popular destinations.','Yet beneath those peaceful waters lies a natural hazard.','No one was hurt.'],de:['Das Mittelmeer ist berühmt für sein ruhiges blaues Wasser und seine schönen Strände.','Doch unter dem ruhigen Wasser liegt eine Gefahr.','Niemand wurde verletzt.'],ru:['Средиземное море известно спокойной голубой водой и красивыми пляжами.','Но под этой водой скрывается опасность.','Никто не пострадал.']}[l];
  const S=[],T={};for(let i=0;i<40;i++){S.push(B[i%3]+(i%7===3?'\n\n':' '));T[i]='Akdeniz sakin mavi suları ve güzel plajlarıyla ünlüdür, numara '+i+'.'}
  D.courses=[{id:'c',l,n:'K'}];D.texts=[{id:'t',l,c:'c',n:'T',t:S.join(''),trs:T}];DV++;D.rdMode0='read';vlUiSet(false,false);openL(0,true);await w(4000);
  const box=()=>document.getElementById('txt'),gi=()=>[...document.querySelectorAll('#txt .ss')].map(e=>+e.dataset.gi);
  const fit=()=>{const z=document.createElement('div');z.style.cssText='height:0;clear:both';box().appendChild(z);const n=z.offsetTop;z.remove();return n<=rdLim(box())};
  // sıradaki cümle gerçekten eklenince taşıyor mu (sayfa dolu mu)
  const full=()=>LAY.lp===LAY.pages.length-1||!rdRoom(D.texts[0],LAY,box());
  const walk=async()=>{const x=D.texts[0];x.po=0;x.pg=0;readPaged(x);await w(600);const all=[],bad=[];let g=0;for(;g++<60;){all.push(...gi());if(!fit())bad.push('taşma '+LAY.lp);if(!full())bad.push('boş '+LAY.lp);if([...document.querySelectorAll('#txt .ss')].some(e=>+getComputedStyle(e).opacity<1||e.closest('.nxts')))bad.push('soluk '+LAY.lp);if(LAY.lp>=LAY.pages.length-1)break;turn(1);await w(480)}return{n:all.length,seq:all.every((v,i)=>v===i),bad,pages:LAY.pages.length}};
  o.open=await walk();D.texts[0].po=D.texts[0].pg=0;readPaged(D.texts[0]);await w(500);const n0=gi().length;vlUiSet(true,false);await w(1200);o.grow=[n0,gi().length];o.col=await walk();
  D.texts[0].po=D.texts[0].pg=0;readPaged(D.texts[0]);await w(400);D.vtr=true;const n1=gi().length;toggleLessonTr();await w(1000);const n2=gi().length;o.notr=[n1,n2,fit()];toggleLessonTr();await w(1000);o.tr=[gi().length,fit()];
  // geç gelen uzun anlam: taşan cümle sonraki sayfaya geçer, geri kalan sayfalar kısalmaz
  const P=JSON.stringify(LAY.pages.slice(2)),k=gi().length,ls=[...document.querySelectorAll('#txt .rdtr')];ls[0].textContent+=' uzun ek metin'.repeat(16);await w(1200);o.late=[k,gi().length,JSON.stringify(LAY.pages.slice(2))===P,LAY.pages[1][0]===LAY.pages[0][1]];
  // geri dön
  turn(1);await w(500);const f=gi()[0];turn(-1);await w(500);o.back=gi()[gi().length-1]===f-1;return o},l);
 const J=l+JSON.stringify(r);for(const k of['open','col']){assert.equal(r[k].n,40,J);assert(r[k].seq,J);assert.deepEqual(r[k].bad,[],J)}
 assert(r.grow[1]>=r.grow[0],J);assert(r.notr[1]>r.notr[0]&&r.notr[2],J);assert(r.tr[1]&&r.tr[0]===r.notr[0],J);assert(r.late[1]<=r.late[0]&&r.late[2]&&r.late[3],J);assert(r.back,J);assert.deepEqual(er,[],J);if(l==='en')await p.screenshot({path:'/tmp/pg.png'});console.log(J);await p.context().close()}await b.close();console.log('PASS sayfa-dolu-v1031')})().catch(e=>{console.error(e);process.exit(1)});
