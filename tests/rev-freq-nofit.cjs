const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{D.lang='en';await fqLoad('en');D.words={};const now=Date.now();
 const ws=['zebra','the','house','water','quixotic'];ws.forEach((n,i)=>{D.words['en:'+n]={w:n,l:'en',s:1,lv:3,tr:'x',hint:'h',ex:'e',deck:'D',addAt:now,sc:{t:2,ivl:10,due:now-1000,fac:2500,reps:3,lapses:0}}});
 DV++;const order=[];const seen=new Set();for(let i=0;i<5;i++){const c=nextCard('@L:en');if(!c)break;order.push(c[1].w);c[1].sc.due=now+99*86400000;c[1].due=c[1].sc.due;DV++}
 return order});
console.log(JSON.stringify(r));
const idx=w=>r.indexOf(w);assert.ok(r.length>=4&&idx('the')<idx('zebra')&&idx('the')<idx('quixotic')&&idx('water')<idx('quixotic'),'sıklığa göre sıralı olmalı '+r);
// görsel küçülmez
const h=await p.evaluate(async()=>{const w={w:'cat',l:'en',s:1,lv:1,tr:'kedi',hint:'h',ex:'The cat sleeps. '+'x '.repeat(80),extr:'',deck:'D',img:'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="red"/></svg>',imgs:['data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="400" height="400" fill="red"/></svg>']};
 document.body.classList.add('reviewing');const f=document.createElement('iframe');f.style.cssText='width:390px;height:500px';f.sandbox='allow-scripts';document.body.appendChild(f);await showCard(f,w,false);return f.srcdoc.includes('var NOFIT=1')});
assert.ok(h,'incelemede NOFIT=1 olmalı');console.log('OK rev-freq-nofit');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
