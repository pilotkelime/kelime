const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{
 localStorage.setItem('lexora-gclient','x.apps.googleusercontent.com');localStorage.setItem('lexora-gsync','1');localStorage.setItem('lexora-gtok',JSON.stringify({tok:'t',exp:Date.now()+36e5}));
 D.texts=Array.from({length:60},(_,i)=>({id:'t'+i,l:'en',n:'L'+i,t:'Hello '+i}));save();
 let puts=0;window.fetch=async(u,o)=>{await new Promise(r=>setTimeout(r,80));if(o&&o.method)puts++;return new Response(JSON.stringify({files:[],id:'f'+puts}),{status:200})};
 syncNow();await new Promise(r=>setTimeout(r,600));
 go('rev');await new Promise(r=>setTimeout(r,200));          // başka ekrana geç
 const bar=document.getElementById('syncbar'),hid=getComputedStyle(bar).display==='none';/* v900: yazı yalnız Veri Merkezi'nde */go('bak');await new Promise(r=>setTimeout(r,300));const btn=document.getElementById('syncgo'),h=btn.getBoundingClientRect().height,vis=hid&&/Durdur/.test(btn.textContent)&&/\S/.test(document.getElementById('sm').textContent);
 const p0=puts;syncStop();await new Promise(r=>setTimeout(r,1500));
 const p1=puts;await new Promise(r=>setTimeout(r,800));
 return{vis,h,stoppedGrowth:puts-p1,putsBefore:p0,putsAfter:p1,msg:document.getElementById('syncbar-t').textContent}});
assert(r.vis&&r.h>=44,JSON.stringify(r));assert.strictEqual(r.stoppedGrowth,0,JSON.stringify(r));assert(/durduruldu/i.test(r.msg),JSON.stringify(r));
console.log('OK',JSON.stringify(r),er);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
