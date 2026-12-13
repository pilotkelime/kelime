// v323: bottom nav sits above lesson-card badges; the ChatGPT floating shortcut is gone.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(()=>{D.lang='en';D.words={};D.courses=[{id:'c1',l:'en',n:'K'}];D.texts=['A','B','C'].map((n,i)=>({id:'t'+i,l:'en',c:'c1',n:'L'+n,t:'Hello world. '+n}));save();tab='lib';libView='home';draw();
 const nav=document.getElementById('nav'),nr=nav.getBoundingClientRect();const badge=document.querySelector('.lcv>.lnum');badge.style.position='fixed';badge.style.left=(nr.left+30)+'px';badge.style.top=(nr.top+20)+'px';badge.style.bottom='auto';
 const br=badge.getBoundingClientRect(),el=document.elementFromPoint(br.left+br.width/2,br.top+br.height/2);return{overNav:!!(el&&el.closest('#nav')),fab:!!document.getElementById('lx-chat-fab')}});
console.log(JSON.stringify(r));assert(r.overNav&&!r.fab);console.log('OK');await b.close()})();
