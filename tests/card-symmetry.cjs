const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const cs of['light','dark']){const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',colorScheme:cs})).newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(async()=>{D.courses=[{id:'c',n:'"Anne of Green Gables" by Lucy Maud Montgomery (full novel, dramatic reading)',l:'en'}];D.texts=[{id:'t',l:'en',c:'c',n:'CHAPTER I. Mrs. Rachel Lynde is Surprised',t:'Hello there. '.repeat(40)}];D.last='t';D.recent=['t'];save();setAppLang('en');tab='lib';libView='home';draw();await new Promise(r=>setTimeout(r,500))});
const r=await p.evaluate(()=>{const c=document.querySelector('.hcont'),v=c.querySelector('.hcv'),i=c.querySelector('.hci'),cb=c.getBoundingClientRect(),vb=v.getBoundingClientRect(),ib=i.getBoundingClientRect();return{card:Math.round(cb.height),img:Math.round(vb.height),imgW:Math.round(vb.width),txtH:Math.round(ib.height),sx:document.documentElement.scrollWidth>innerWidth}});
/* v688: devam kartı LingQ düzeninde — görsel tam genişlik, 16:9 */assert.ok(Math.abs(r.img-r.imgW*9/16)<=3&&r.imgW>=280,'16:9 tam genişlik görsel '+JSON.stringify(r));assert.ok(!r.sx,'yatay kaydırma');
await p.screenshot({path:'/tmp/t/sym-'+cs+'.png',clip:{x:0,y:0,width:390,height:700}});
await p.evaluate(()=>{libView='courses';draw()});await p.waitForTimeout(400);
const l=await p.evaluate(()=>{const e=document.querySelector('.lgrid .lrow2');if(!e)return null;const t=e.querySelector('.lth').getBoundingClientRect(),c=e.getBoundingClientRect();return{card:Math.round(c.height),th:Math.round(t.height)}});
if(l)assert.ok(l.th>=l.card-20,'satır görseli '+JSON.stringify(l));console.log(cs,JSON.stringify(r),JSON.stringify(l));await p.close()}
await b.close();console.log('OK symmetry')})().catch(e=>{console.error(e);process.exit(1)});
