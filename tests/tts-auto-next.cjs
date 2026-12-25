// Normal okuyucuda telefon sesiyle oynatırken: sayfa modunda sayfa bitince sonraki sayfaya geçip okumaya devam eder; cümle modunda cümle bitince sonraki cümleye geçer; ayar (Bitince otomatik devam et) kapalıyken durur; ayar menüde bir kez
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
await p.addInitScript(()=>{window.SpeechSynthesisUtterance=class{constructor(t){this.text=t}};const fake={speaking:false,cancel(){clearTimeout(this._t)},resume(){},getVoices:()=>[],speak(u){this._t=setTimeout(()=>u.onend&&u.onend(),60)},addEventListener(){}};Object.defineProperty(window,'speechSynthesis',{value:fake,configurable:true})});
await p.route(/translate|wiktionary|youtube|googleapis|ytimg|wikipedia|mymemory/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{D.lang='en';D.words={};D.ttsProv='device';window.ttsEnabled=()=>false;D.courses=[{id:'c1',l:'en',n:'K'}];const ss=[];for(let i=0;i<40;i++)ss.push('This is a fairly long sentence number '+i+' written to fill several pages of text.');D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t:ss.join(' ')}];save();
 const o={};mode='read';openL(0,true);await new Promise(r=>setTimeout(r,600));o.pg0=LAY.lp;rdToggle();await new Promise(r=>setTimeout(r,4000));o.pg1=LAY.lp;o.last=LAY.pages.length-1;o.on1=rdOn||LAY.lp===LAY.pages.length-1;rdStop();
 D.rdAutoNext=false;openL(0,true);await new Promise(r=>setTimeout(r,500));const p0=LAY.lp;rdToggle();await new Promise(r=>setTimeout(r,3000));o.offStay=LAY.lp===p0&&!rdOn;rdStop();D.rdAutoNext=true;
 setMode('sent');await new Promise(r=>setTimeout(r,400));const x=D.texts[0];const s0=x.si;rdToggle();await new Promise(r=>setTimeout(r,1500));o.si=[s0,x.si];rdStop();
 rdMenu();/* v798: ayar düğmesi hep Ders sekmesini açar; ayar Okuma sekmesinde */await new Promise(r=>setTimeout(r,200));[...document.querySelectorAll('#sh2 .reader-tabs button')].find(b=>b.textContent==='Okuma').click();await new Promise(r=>setTimeout(r,200));o.cb=[...document.querySelectorAll('#sh2 label.auto')].filter(l=>/otomatik devam/.test(l.textContent)).length;return o});
console.log(JSON.stringify(r));
chk('sayfa modu: sayfalar kendiliğinden ilerliyor, okuma sürüyor',r.pg1>r.pg0+1&&r.on1);
chk('ayar kapalı: sayfa sonunda durur',r.offStay);
chk('cümle modu: sonraki cümlelere geçiyor',r.si[1]>r.si[0]+1);
chk('ayar menüde bir kez',r.cb===1);
console.log(ok?'OK tts-auto-next':'FAIL');await b.close();process.exit(ok?0:1)})();
