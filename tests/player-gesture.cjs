// Player sheet: pull handle up/down/tap changes state instantly (no big save), side stack has speed before play.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',colorScheme:'dark',hasTouch:true});const p=await ctx.newPage();const er=[];p.on('pageerror',e=>{if(!/textContent|YT|ytApi/.test(e.message))er.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
await p.evaluate(async()=>{localStorage.removeItem('lexora-vl-col');localStorage.removeItem('lexora-vl-exp');D.lang='en';D.words={};D.vlMode='sent';D.courses=[{id:'c1',l:'en',n:'K'}];const cues=[];for(let i=0;i<10;i++)cues.push({a:i*5,b:i*5+5,t:'Sentence '+i+' is here.'});D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t:cues.map(c=>c.t).join('\n'),cues,yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'}];save();cur=0;tab='vlesson';vlIdx=2;draw();await new Promise(r=>setTimeout(r,500));const e=document.getElementById('errbox');if(e)e.remove()});
const st=()=>p.evaluate(()=>({c:document.body.classList.contains('vl-controls-collapsed'),e:document.body.classList.contains('vl-ctl-exp')}));
let cx=0,cy=0;const pos=async()=>{const bx=await p.locator('.vlgrab').boundingBox();cx=bx.x+bx.width/2;cy=bx.y+bx.height/2};
const drag=async(dy)=>{await pos();await p.mouse.move(cx,cy);await p.mouse.down();await p.mouse.move(cx,cy+dy/2,{steps:3});await p.mouse.move(cx,cy+dy,{steps:3});await p.mouse.up()};
const out={};out.s0=await st();
const t0=Date.now();await drag(-40);out.up=await st();out.ms=Date.now()-t0;
await p.screenshot({path:'/tmp/t/exp2.png'});
await drag(40);out.down=await st();
/* v702: orta cebe dokunmak = çekmece (aç / kapat); gizleme sağ cepte (video → çubuk) */await pos();await p.mouse.click(cx,cy);out.tap=await st();await pos();await p.mouse.click(cx,cy);await p.waitForTimeout(200);await p.locator('.vlctl-collapse').click();await p.locator('.vlctl-collapse').click();out.hidden=await st();await p.locator('.vlctl-collapse').click();out.tap2=await st();
const order=await p.evaluate(()=>[...document.querySelectorAll('.vside button')].map(b=>b.id||b.title));out.order=order;
out.gear=await p.evaluate(()=>!!document.querySelector('.vl-settings-btn svg circle')&&!document.querySelector('.vside button[title*="ayarlar"] ')?.textContent.includes('⚙'));
console.log(JSON.stringify(out),er);
assert(!out.s0.e&&!out.s0.c&&out.up.e&&!out.down.e&&!out.down.c&&out.tap.e&&!out.tap.c&&out.hidden.c&&!out.tap2.c&&!out.tap2.e&&out.order[0]==='vpl'&&/Tam ekran/.test(out.order[1])&&out.gear,JSON.stringify(out));console.log('OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
