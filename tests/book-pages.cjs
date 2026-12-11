// Sayfa modu: metin sayfaya sığar, kaydırma yok, sayfa çevirme ve konum korunur
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const S=['The captain welcomed the passengers aboard the aircraft before taxiing to the runway.','A famous fashion model owns an incredibly massive wardrobe completely filled with expensive designer dresses.','The exhausted toddler took a few highly unsteady and wobbly steps before finally falling onto the soft carpet.','The local government implemented strict noise abatement procedures around the new airport.'];let t='';for(let i=0;i<60;i++)t+=S[i%4]+(i%7==6?'\n\n':' ');
 D.lang='en';D.courses=[{id:'c1',l:'en',n:'K'}];D.texts=[{id:'t1',l:'en',c:'c1',n:'Uzun',t,pg:3}];save();cur=0;mode='read';tab='lesson';draw();await new Promise(r=>setTimeout(r,300));
 const box=document.getElementById('txt'),lab=document.querySelector('.pgnav span').textContent;const fit=box.scrollHeight<=box.clientHeight+3;const po0=D.texts[0].po;
 turn(1);await new Promise(r=>setTimeout(r,300));const box2=document.getElementById('txt');const lab2=document.querySelector('.pgnav span').textContent;const po1=D.texts[0].po;
 return{lab,lab2,fit,fit2:box2.scrollHeight<=box2.clientHeight+3,po0,po1,pg:D.texts[0].pg,docScroll:document.documentElement.scrollHeight<=innerHeight+2,words:box.querySelectorAll('.w').length}});
assert(r.fit&&r.fit2,JSON.stringify(r));assert(r.po1>r.po0,JSON.stringify(r));assert(r.docScroll,JSON.stringify(r));
await p.screenshot({path:'/tmp/t/book.png'});
console.log('OK',JSON.stringify(r),er.filter(e=>!/serviceWorker/.test(e)));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
