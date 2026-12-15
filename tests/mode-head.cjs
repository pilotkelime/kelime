const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
for(const m of ['scroll','page','sent']){
 await p.evaluate(async m=>{D.courses=[{id:'c',n:'K',l:'de'}];D.texts=[{id:'t',l:'de',c:'c',n:'V',t:'Wohin willst du? Ich gehe.',cues:[{a:10,b:13,t:'Wohin willst du?'},{a:13,b:16,t:'Ich gehe.'}],yt:'abc'}];D.words={};D.vlMode=m;save();setAppLang('de');cur=0;openL(0);await new Promise(r=>setTimeout(r,900));vlIdx=0;if(m==='sent')vlSentShow(0);await new Promise(r=>setTimeout(r,300))},m);
 const r=await p.evaluate(m=>{const row=m==='sent'?document.querySelector('#vsent .vsb'):document.querySelector('.vl-youtube-wrap');if(!row)return null;const k=[...row.children].map(e=>e.className.split(' ')[0]+':'+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height));const last=row.lastElementChild;return{k,ytLast:last.classList.contains('vl-youtube-mini'),right:Math.round(innerWidth-last.getBoundingClientRect().right),big:!!document.querySelector('.vl-youtube-launch')}},m);
 console.log(m,JSON.stringify(r));assert.ok(r&&r.ytLast&&!r.big&&r.right<=24,m)}
// kalem menünün üstüne çıkmasın
await p.evaluate(()=>{const d=document.createElement('div');d.id='vmm';document.body.append(d)});await p.waitForTimeout(300);
const pen=await p.evaluate(()=>{const e=document.getElementById('vlpen2');return !e||getComputedStyle(e).display==='none'});assert.ok(pen,'menü açıkken kalem görünür');
console.log('OK mode-head');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
