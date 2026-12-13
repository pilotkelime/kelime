// v361: karışık partide (anlamsız + yalnız-etiket) kopyalanan metin TÜM kelimeleri içerir.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof promptFor==='function');
const r=await p.evaluate(()=>{const mk=(w,o)=>['de:'+w,Object.assign({w,s:1},o)];const L=[];
 for(let i=0;i<5;i++)L.push(mk('neu'+i,{}));for(let i=0;i<7;i++)L.push(mk('alt'+i,{tr:'anlam',ex:'Satz '+i}));
 const t=promptFor(L,'de');return{neu:L.slice(0,5).every(([k,w])=>t.includes(w.w)),alt:L.slice(5).every(([k,w])=>t.includes(w.w)),tagsonly:/tagsonly/.test(t),pure:promptFor(L.slice(5),'de').includes('alt6')}});
console.log(JSON.stringify(r));assert(r.neu&&r.alt&&r.tagsonly&&r.pure);console.log('OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
