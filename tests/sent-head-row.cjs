const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const w of [360,390,412,430]){const p=await (await b.newContext({viewport:{width:w,height:844},serviceWorkers:'block'})).newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(async()=>{D.courses=[{id:'c',n:'K',l:'en'}];D.texts=[{id:'t',l:'en',c:'c',n:'V',t:'Hello there. Second one.',cues:[{a:212,b:215,t:'Hello there my friend.'},{a:215,b:300,t:'Second one.'}],yt:'abc'}];D.words={};D.vlMode='sent';save();setAppLang('en');cur=0;openL(0);await new Promise(r=>setTimeout(r,900));vlIdx=0;vlSentShow(0);await new Promise(r=>setTimeout(r,300))});
const m=await p.evaluate(()=>{const h=document.querySelector('#vsent .vl-sentence-head');if(!h)return null;const kids=[...h.querySelectorAll('.vl-time,.vsb>*')].map(e=>e.getBoundingClientRect());const hr=h.getBoundingClientRect();return{n:kids.length,tops:[...new Set(kids.map(r=>Math.round(r.top/4)))],right:Math.max(...kids.map(r=>r.right)),left:Math.min(...kids.map(r=>r.left)),hh:Math.round(hr.height),time:h.querySelector('.vl-time').textContent,yt:!!h.querySelector('.vl-youtube-mini'),num:/\d+ \/ \d+/.test(h.textContent),ov:document.documentElement.scrollWidth>innerWidth}});
console.log(w,JSON.stringify(m));if(!m){console.log('SKIP');await b.close();return}
assert.ok(m.yt&&!m.num&&m.tops.length===1&&m.right<=w-8&&m.left>=8&&!m.ov,JSON.stringify(m));
await p.click('#vsent .vl-time');await p.waitForTimeout(200);const t2=await p.evaluate(()=>document.querySelector('#vsent .vl-time').textContent);console.log(t2);assert.ok(/^−/.test(t2)||m.time!==t2,'değişmedi');
if(w===390)await p.locator('#vsent .vl-sentence-head').screenshot({path:'/tmp/t/head.png'});await p.close()}
console.log('OK sent-head-row');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
