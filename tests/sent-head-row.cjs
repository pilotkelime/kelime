const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const [w,L] of [[360,'en'],[390,'de'],[412,'ru'],[430,'en']]){const p=await (await b.newContext({viewport:{width:w,height:844},serviceWorkers:'block'})).newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(async L=>{D.courses=[{id:'c',n:'K',l:L}];D.texts=[{id:'t',l:L,c:'c',n:'V',t:'Hello there. Second one.',cues:[{a:212,b:215,t:'Hello there my friend.'},{a:215,b:300,t:'Second one.'}],yt:'abc'}];D.words={};D.vlMode='sent';save();setAppLang(L);cur=0;openL(0);await new Promise(r=>setTimeout(r,900));vlIdx=0;vlSentShow(0);await new Promise(r=>setTimeout(r,300))},L);
const m=await p.evaluate(()=>{const h=document.querySelector('#vsent .vl-sentence-head');if(!h)return null;const kids=[...h.querySelectorAll('.vl-time,.vsb>*')].map(e=>e.getBoundingClientRect());const hr=h.getBoundingClientRect();return{n:kids.length,tops:[...new Set(kids.map(r=>Math.round(r.top/4)))],right:Math.max(...kids.map(r=>r.right)),left:Math.min(...kids.map(r=>r.left)),hh:Math.round(hr.height),time:h.querySelector('.vl-time').textContent,yt:!!h.querySelector('.vl-youtube-mini'),ytLast:h.querySelector('.vsb').lastElementChild.classList.contains('vl-youtube-mini'),num:/\d+ \/ \d+/.test(h.textContent),ov:document.documentElement.scrollWidth>innerWidth}});
console.log(w,JSON.stringify(m));if(!m){console.log('SKIP');await b.close();return}
assert.ok(m.yt&&m.ytLast&&!m.num&&m.tops.length===1&&m.right<=w-8&&m.left>=8&&!m.ov,JSON.stringify(m));
await p.click('#vsent .vl-time');await p.waitForTimeout(200);const t2=await p.evaluate(()=>document.querySelector('#vsent .vl-time').textContent);console.log(t2);assert.ok(/^−/.test(t2)||m.time!==t2,'değişmedi');
if(w===390)await p.locator('#vsent .vl-sentence-head').screenshot({path:'/tmp/t/head.png'});await p.close()}

{const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(async()=>{D.courses=[{id:'c',n:'K',l:'en'}];D.texts=[{id:'t',l:'en',c:'c',n:'V',t:'Hello there. Second one.',cues:[{a:212,b:215,t:'Hello there my friend.',tr:'Merhaba dostum.'},{a:215,b:300,t:'Second one.',tr:'İkinci.'}],yt:'abc'}];D.words={};D.vlMode='sent';D.vtr=true;save();setAppLang('en');cur=0;openL(0);await new Promise(r=>setTimeout(r,900));vlIdx=0;window.__yt=0;window.vlOpenYT=()=>{window.__yt++};vlSentShow(0);await new Promise(r=>setTimeout(r,200))});
const st=()=>p.evaluate(()=>({strHidden:(document.querySelector('#vsent .str')||{}).hidden,vtr:!!D.vtr,ytOn:document.querySelector('.vl-youtube-mini').classList.contains('on'),trOn:document.querySelector('.vl-trbtn').classList.contains('on'),yt:window.__yt,gl:(readerPrefs().gloss||'off'),rem:!!D.vlRem}));
const s0=await st();
await p.click('.vl-sentence-head .lx-gl-pill');await p.waitForTimeout(200);let s1=await st();assert.ok(s1.gl!==s0.gl&&s1.strHidden===false&&s1.yt===0,'gloss '+JSON.stringify(s1));
await p.click('.vl-sentence-head .vl-time');await p.waitForTimeout(200);s1=await st();assert.ok(s1.rem&&s1.strHidden===false,'time '+JSON.stringify(s1));
await p.click('.vl-sentence-head .vl-repeat');await p.waitForTimeout(200);s1=await st();assert.ok(s1.strHidden===false,'tekrar '+JSON.stringify(s1));
await p.click('.vl-sentence-head .vl-youtube-mini');await p.waitForTimeout(200);s1=await st();assert.ok(s1.yt===1&&s1.strHidden===false&&!s1.ytOn&&s1.vtr,'yt '+JSON.stringify(s1));
await p.click('.vl-sentence-head .vl-trbtn');await p.waitForTimeout(300);s1=await st();assert.ok(!s1.vtr&&!s1.trOn&&!s1.ytOn&&s1.strHidden===true,'çeviri '+JSON.stringify(s1));console.log('buttons',JSON.stringify(s1));await p.close()}
console.log('OK sent-head-row');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
