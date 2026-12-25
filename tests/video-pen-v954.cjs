// v954 (Pilot 25.12 14:03: "çizgi bir yerde duruyor, konuşmacı konuşuyor, çat diye oraya atlıyor; takip çok az geriden"):
// eşlemeli derste ders saati video saatinden hızlı/yavaş akar (burada 2. cümlede 2,6 kat). Akan çizgi takılmadan, atlamadan gitmeli; cümle geçişi gecikmemeli.
// Oynatıcı gerçek zamanlı çalışır ve YouTube gibi saatini 250 ms'lik kaba adımlarla bildirir.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:412,height:891},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))errs.push(e.message)});
await p.route(/translate|wiktionary|googleapis|ytimg|wikipedia|mymemory|accounts\.google|youtube\.com/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const A=[0,4,19,23,27,31],C=[0,4,9.77,13.77,17.77,21.77];
await p.evaluate(({A,C})=>{window.YT={PlayerState:{PLAYING:1},Player:function(id,opt){const t=this;t.pos=opt.playerVars.start||0;t.st=2;t.base=0;t.tru=()=>t.st===1?t.pos+(performance.now()-t.base)/1000:t.pos;t.getCurrentTime=()=>Math.floor(t.tru()*4)/4;t.seekTo=v=>{t.pos=v;t.base=performance.now()};t.getPlayerState=()=>t.st;t.playVideo=()=>{if(t.st!==1){t.base=performance.now();t.st=1}};t.pauseVideo=()=>{t.pos=t.tru();t.st=2};t.destroy=()=>{};t.setPlaybackRate=()=>{};t.getDuration=()=>30;t.mute=()=>{};window.__pl=t;setTimeout(()=>opt.events.onReady&&opt.events.onReady({target:t}),30)}};window.ytApi=()=>Promise.resolve();try{ytApi=window.ytApi}catch(_){}
 const S=A.map((_,i)=>'alpha bravo charlie delta echo foxtrot golf hotel india juliet kilo lima'+i+'.');
 D.trFixV=2;D.lang='en';D.words={};D.vlMode='scroll';D.readerPrefs={...(D.readerPrefs||{}),wordFollow:true,wordStyle:'flow'};D.courses=[{id:'c',l:'en',n:'K'}];
 D.texts=[{id:'t',c:'c',l:'en',n:'Pen',t:S.join(' '),au:'https://x.test/a.mp3',yt:'https://www.youtube.com/watch?v=AAAAAAAAAAA',dur:36,cues:S.map((t,i)=>({a:A[i],b:A[i+1]||36,t})),yv:{id:'AAAAAAAAAAA',c:C,k:9}}];save();openL(0)},{A,C});
await p.waitForTimeout(900);assert.equal(await p.evaluate(()=>tab+':'+!!window.__pl),'vlesson:true');
// 2. cümlenin biraz öncesinden çal; 40 ms'de bir örnek al
const R=await p.evaluate(async({A,C})=>{yp.seekTo(3.2,true);yp.playVideo();const W=lxVidW(D.texts[0]),out=[];const t0=performance.now();while(performance.now()-t0<11300){await new Promise(r=>setTimeout(r,40));const v=window.__pl.tru(),ls=lxVidFrom(W,v);out.push([+v.toFixed(3),+ls.toFixed(3),vlIdx,(window.vlPenAt||[])[0],(window.vlPenAt||[])[1]])}yp.pauseVideo();return out},{A,C});
// gerçek: ders saatine göre cümle ve kelime (12 eşit kelime; son kelime 5 harf + nokta ≈ aynı ağırlık)
const idxOf=ls=>{let k=-1;A.forEach((a,i)=>{if(a<=ls)k=i});return k};const wordOf=(ls,k)=>{const a=A[k],e=A[k+1]||36;const w=[5,5,7,5,4,7,4,5,5,6,4,4.55],tot=w.reduce((x,y)=>x+y,0),pr=Math.max(0,Math.min(.9999,(ls-a)/(e-a)));let acc=0;for(let i=0;i<w.length;i++){acc+=w[i];if(pr<acc/tot)return i}return 11};
let late=0,maxErr=0,n=0,maxStep=0,prev=null,sw=null,sw3=null;
for(const[v,ls,ki,pk,pw]of R){const k=idxOf(ls);if(sw==null&&ki===2)sw=v;if(sw3==null&&ki===3)sw3=v;if(v<4.5||pk==null)continue;// ilk yarım saniye: çizgi yerine oturur
 if(pk===k&&ki===k){const e=Math.abs(pw-wordOf(ls,k));n++;maxErr=Math.max(maxErr,e);if(e>1)late++}
 if(prev&&prev[0]===pk)maxStep=Math.max(maxStep,pw-prev[1]);prev=[pk,pw]}
const o={n,late,maxErr,maxStep,sw:sw&&+(sw-C[2]).toFixed(3),sw3:sw3&&+(sw3-C[3]).toFixed(3)};console.log(JSON.stringify(o));
assert(n>120,'yeterli örnek');assert(late<=n*.03,'çizgi 1 kelimeden fazla sapıyor: '+late+'/'+n);assert(maxErr<=2,'en büyük sapma '+maxErr+' kelime');assert(maxStep<=2,'çizgi atlıyor: '+maxStep+' kelime');
assert(sw!=null&&o.sw>=-.06&&o.sw<=.12,'cümle geçişi gecikiyor: '+o.sw+' sn');assert(sw3!=null&&o.sw3>=-.06&&o.sw3<=.12,'cümle geçişi gecikiyor: '+o.sw3+' sn');
// 5 sn düğmeleri videonun gerçek saniyesiyle; süre yazısı videonun saati
const r=await p.evaluate(async()=>{yp.seekTo(19,true);const v0=window.__pl.tru();vlBack(5);const v1=window.__pl.tru();vlForward(5);const v2=window.__pl.tru();vlIdx=2;vlTimeRefresh();return{v0,v1,v2,lab:document.querySelector('.vl-time')?.textContent}});
assert(Math.abs(r.v0-9.77)<.05&&Math.abs(r.v1-4.77)<.1&&Math.abs(r.v2-9.77)<.15,JSON.stringify(r));assert.equal(r.lab,'0:09',JSON.stringify(r));
// v955: çizgi bir adım önde (ayar), okunan kelimeler solar (ayar), üç modda da; ayarlar Ders Ayarları'nda
// video 7,00 sn = 2. cümlede 6. kelimenin (foxtrot) bitmesine 0,09 sn var: 'Sesle aynı' 5'te, 'Daha önde' 6'da olmalı
const at=async(lead,trail,mode)=>p.evaluate(async({lead,trail,mode})=>{D.readerPrefs={...D.readerPrefs,penLead:lead,penTrail:trail};if(mode&&D.vlMode!==mode){vlSetMode(mode);await new Promise(r=>setTimeout(r,500))}yp.pauseVideo();yp.seekTo(lxVidFrom(lxVidW(D.texts[0]),7),true);await new Promise(r=>setTimeout(r,700));const pen=document.getElementById('vlpen2');return{pa:window.vlPenAt,idx:vlIdx,read:[...document.querySelectorAll('.vl-read')].filter(e=>e.getClientRects().length&&!e.closest('#vcc')).length,pen:!!pen&&pen.style.display==='block',mode:D.vlMode}},{lead,trail,mode});
let q=await at('0',true,'scroll');assert(q.idx===1&&q.pa[1]===5&&q.read===5&&q.pen,JSON.stringify(q));
q=await at('2',true);assert(q.pa[1]===6&&q.read===6,JSON.stringify(q));q=await at('2',false);assert(q.read===0&&q.pen,JSON.stringify(q));
for(const m of['sent','page','scroll']){q=await at(undefined,undefined,m);assert(q.mode===m&&q.idx===1&&q.pa[1]>=5&&q.read===q.pa[1]&&q.pen,m+' '+JSON.stringify(q))}
if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
const ui=await p.evaluate(async()=>{vlStop(true);go('settings');await new Promise(r=>setTimeout(r,400));lxOpenLessonSettings();await new Promise(r=>setTimeout(r,300));const d=document.getElementById('lxLessonSettings'),sec=d.querySelector('.lx-ls-sec[data-k="follow"]');sec.open=true;const b=sec.querySelector('.lx-setblock[data-key="penLead"] button[data-v="2"]');b.click();const sw=document.getElementById('lxls-penTrail');sw.click();await new Promise(r=>setTimeout(r,200));const r={lead:readerPrefs().penLead,trail:readerPrefs().penTrail,open:d.open,pressed:b.getAttribute('aria-pressed'),over:d.scrollWidth>d.clientWidth+1};lxLDef('follow');r.def=[readerPrefs().penLead,readerPrefs().penTrail];return r});
assert(ui.lead==='2'&&ui.trail===false&&ui.open&&ui.pressed==='true'&&!ui.over&&ui.def[0]===undefined&&ui.def[1]===undefined,JSON.stringify(ui));
assert(!errs.length,errs.join());await b.close();console.log('OK video-pen-v954')})().catch(e=>{console.error(e.message);process.exit(1)});
