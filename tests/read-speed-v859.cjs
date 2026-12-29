// v1196: hız en az 20 kelime + 15 sn okumadan çıkar, azında — ; ders oturumu ders hanesinden okunur.
// v859: okunan kelime + okuma hızı: 6 okuma yüzeyi × diller aynı ölçer. Hızlı geçilen yer sayılmaz, tekrar sayılmaz, bitiş ekranı ve günlük pencere aynı hızı gösterir.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
const S={en:'The small house stands near the old river today.',de:'Das kleine Haus steht heute nahe am alten Fluss.',ru:'Маленький дом стоит сегодня рядом со старой рекой.'};
const SURF=['paged','scroll','sent','vscroll','vpage','vsent'];
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let bad=0;
const run=async(l,sf)=>{const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:384,height:824}})).newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.route(/translate|wiktionary|youtube|googleapis|ytimg/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const r=await p.evaluate(async([l,sf,s])=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),n=60,vl=sf[0]==='v',t=Array(n).fill(s).join(' ');D.lang=l;D.log={};D.rdAutoKnown=false;D.coinPopOn=false;D.courses=[{id:'c1',l,n:'K'}];
  D.texts=[vl?{id:'x1',l,c:'c1',n:'T',t,au:'x',cues:Array.from({length:n},(_,i)=>({t:s,a:i*3,b:i*3+3}))}:{id:'x1',l,c:'c1',n:'T',t}];cur=0;
  if(vl){D.vlMode={vscroll:'scroll',vpage:'page',vsent:'sent'}[sf];tab='vlesson'}else{tab='lesson';mode={paged:'read',scroll:'scroll',sent:'sent'}[sf]}
  lastAct=Date.now();draw();await W(1200);clearInterval(vlTimer);lxReadFlush();LXR.done.clear();D.log={};localStorage.removeItem('lexora-ders-oturum');LXS=null;lxSesSync();
  const v=f=>dayVal(dkey(),f,l),next=()=>{if(sf==='paged')turn(1);else if(sf==='sent')sGo(1);else if(sf==='scroll'){scrollBy(0,500);const e=$('#txt');e.scrollTop+=500}else if(sf==='vscroll')$('#vlscroll').scrollTop+=500;else if(sf==='vpage')vlPage(1);else{vlIdx=Math.max(0,vlIdx)+1;vlSentShow(vlIdx)}};
  const vis0=lxReadVisible(D.texts[0]),screen=vis0.length;
  const need=Math.max(2200,screen*130);await W(need);next();await W(700);lxReadOut();const o={screen,w1:v('rw'),s1:v('rs'),rd1:v('rd'),need};
  // aynı ekranda beklemek yeni kelime yazmaz
  lxReadFlush();const w2=v('rw');await W(1200);lxReadFlush();o.w2=w2;
  // hızlı geçiş: sayılmaz
  LXR.pend.clear();const w3=v('rw');for(let i=0;i<4;i++){next();await W(60)}LXR.pend.forEach((x,k)=>{if(x>=.1)LXR.pend.delete(k)});lxReadFlush();o.skim=v('rw')-w3;
  // ses çalarken yalnız okunan cümle sayılır
  if(vl){const f0=vlPlayingNow,i0=vlIdx,a=lxReadVisible(D.texts[0]).map(k=>+k.split(':')[0]);window.vlPlayingNow=()=>true;vlIdx=a[0];o.play=[...new Set(lxReadVisible(D.texts[0]).map(k=>k.split(':')[0]))].length;window.vlPlayingNow=f0;vlIdx=i0}else o.play=1;
  o.uniq=new Set(lxReadVisible(D.texts[0])).size===lxReadVisible(D.texts[0]).length;
  const x=D.texts[0],box=document.createElement('div');box.innerHTML=lxFinishHtml(x,0,vl);o.tiles=[...box.querySelectorAll('.lxfin-tile')].map(e=>e.textContent);o.exp=lxWpm(v('rw'),v('rs'));o.raw=Math.round(v('rw')/(v('rs')/60));o.big=v('rw')>=20&&v('rs')>=15;
  lessonStatsSheet(l);o.sheet=[...document.querySelectorAll('#sh2 .stt')].map(e=>e.textContent)[3];return o},[l,sf,S[l]]);
 let e='';try{assert(r.screen>=8,'ekranda kelime var');assert.strictEqual(r.play,1,'çalan cümle');assert(r.uniq,'anahtarlar tekil');assert(r.w1>=5&&r.w1<=r.screen,'okunan kelime '+r.w1);assert.strictEqual(r.w1,r.rd1);assert(r.s1>0&&r.s1<=r.need/1000+1.5,'süre '+r.s1);assert(r.skim<=r.screen*.25,'hızlı geçiş sayılmaz '+r.skim);
  assert(r.raw>5&&r.raw<=600,'hız '+r.raw);const sh=r.big?r.exp+'kel/dk':'—';assert.strictEqual(r.exp,r.big?r.raw:0,'v1196 eşik');assert(r.tiles[3].includes(sh),r.tiles[3]);assert(r.sheet.includes(sh),r.sheet);assert(!err.length,err.join())}catch(x){e=x.message;bad++}
 console.log(e?'FAIL':'ok',l,sf,JSON.stringify(r),e);await p.close()};
for(const l of Object.keys(S))await Promise.all(SURF.map(sf=>run(l,sf)));
await b.close();if(bad)process.exit(1);console.log('PASS')})();
