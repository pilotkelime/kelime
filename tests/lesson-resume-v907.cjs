// v907: sesli derste kaldığın yer — (a) ses inmeden/çalmadan açıp çıkmak konumu SIFIRLAMAZ, metin o cümlede açılır; (b) elle kaydırıp okunan yer çıkıp girince (ve uygulama yeniden açılınca) korunur; (c) ses ilerlediyse sesin yeri esas.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let bad=0;
for(const L of['en','de','ru'])for(const M of['scroll','page']){const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:412,height:883},hasTouch:true,isMobile:true})).newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.route(/translate|wiktionary|youtube|googleapis|accounts\.google/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 await p.evaluate(([L,M])=>{window.lxAuHas=()=>Promise.resolve(false);D.lang=L;D.words={};D.vlMode=M;D.readerPrefs={gloss:'all'};const c=Array.from({length:55},(_,i)=>({t:'Harry: aa bb cc dd ee ff gg hh number '+i+'.',a:i*4,b:i*4+4}));D.texts=[{id:'x',l:L,n:'T',t:c.map(q=>q.t).join(' '),au:'lxau:x',auLocal:1,cues:c,vt:81}];openL(0)},[L,M]);await p.waitForTimeout(1800);
 const st=()=>p.evaluate(()=>({top:vlTopRow(),idx:vlIdx,vt:D.texts[0].vt,vi:D.texts[0].vi||null,cnt:(document.querySelector('#vprog-count')||{}).textContent,vis:vlRowSeen(vlRowEls()[vlIdx])}));
 const a=await st();await p.evaluate(()=>goHome());await p.waitForTimeout(500);const vt1=await p.evaluate(()=>D.texts[0].vt);
 await p.evaluate(()=>openL(0));await p.waitForTimeout(1500);const a2=await st();
 // elle okuma: ileri kaydır, çık, gir
 if(M==='scroll'){const cdp=await p.context().newCDPSession(p),T=(t,y)=>cdp.send('Input.dispatchTouchEvent',{type:t,touchPoints:y==null?[]:[{x:200,y}]});for(let k=0;k<4;k++){await T('touchStart',650);for(let y=620;y>=250;y-=40){await T('touchMove',y);await p.waitForTimeout(12)}await p.waitForTimeout(60);await T('touchEnd')}}
 else for(let k=0;k<2;k++){await p.evaluate(()=>{const b=[...document.querySelectorAll('.vpgnav button,.pgnav button')].filter(e=>e.getClientRects().length);b[b.length-1].click()});await p.waitForTimeout(500)}
 await p.waitForTimeout(1400);const r=await st();await p.evaluate(()=>goHome());await p.waitForTimeout(400);await p.evaluate(()=>openL(0));await p.waitForTimeout(1900);const r2=await st();
 // uygulama kapanıp açılmış gibi: taşıma bilgisi yok
 await p.evaluate(()=>{vlCarry=null;goHome();vlCarry=null;vlIdx=-1;openL(0)});await p.waitForTimeout(1900);const r3=await st();
 // ses başka yere ilerledi → sesin yeri
 await p.evaluate(()=>{goHome();vlCarry=null;D.texts[0].vt=161;openL(0)});await p.waitForTimeout(1900);const s=await st();
 const near=(x,y)=>Math.abs(x-y)<=1,ok=a.idx===20&&a.vis&&vt1===81&&a2.idx===20&&a2.vis&&r.vi&&r.top>a2.top+2&&near(r2.top,r.top)&&near(r3.top,r.top)&&r2.vt===81&&s.idx===40&&s.vis&&!err.length;
 console.log((ok?'ok   ':'FAIL ')+L+' '+M+(ok?'':' '+JSON.stringify({a,vt1,a2,r,r2,r3,s,err})));if(!ok)bad++;await p.context().close()}
console.log(bad?'FAIL':'PASS');await b.close();process.exit(bad?1:0)})();
