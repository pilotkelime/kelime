// v335: text lessons use the same bottom player (vctl vlctl: speed/back/play/forward/mode + words/AI/settings/collapse) as video lessons; collapse works and re-flows the page.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{D.lang='en';D.words={};D.courses=[{id:'c1',l:'en',n:'G'}];const t='The first public images from the Nancy Grace Roman Space Telescope are released. '.repeat(30);D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t}];save();try{localStorage.setItem('lexora-vl-col','0')}catch(e){}
 const out={};for(const m of['read','sent','scroll']){cur=0;tab='lesson';mode=m;draw();await new Promise(r=>setTimeout(r,400));const bar=document.querySelector('.vctl');
  out[m]={cls:/vlctl/.test(bar.className),left:bar.querySelectorAll('.vlctl-left>button').length,right:bar.querySelectorAll('.vlctl-right>button').length,h:Math.round(bar.getBoundingClientRect().height)}}
 cur=0;tab='lesson';mode='read';draw();await new Promise(r=>setTimeout(r,400));const h1=document.querySelector('#txt').clientHeight;document.querySelector('.vlctl-collapse').click();await new Promise(r=>setTimeout(r,500));
 out.collapsed=document.body.classList.contains('vl-controls-collapsed');out.grow=document.querySelector('#txt').clientHeight>h1;out.leftHidden=getComputedStyle(document.querySelector('.vlctl-left')).display==='none';
 document.querySelector('.vlctl-collapse').click();await new Promise(r=>setTimeout(r,300));out.back=!document.body.classList.contains('vl-controls-collapsed');
 document.getElementById('rdspd').click();out.speedMenu=!!document.getElementById('rsm');return out});
console.log(JSON.stringify(r));for(const m of['read','sent','scroll'])assert(r[m].cls&&r[m].left===5&&r[m].right===4&&r[m].h>110,m);
assert(r.collapsed&&r.grow&&r.leftHidden&&r.back&&r.speedMenu);console.log('OK');await b.close()})();
