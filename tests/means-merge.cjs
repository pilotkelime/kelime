const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{const w={w:'bricht',l:'de',s:1,lv:1,tr:'1. kırıyor\n2. kırılıyor\n3. bozuyor',en:'1. breaks\n2. cracks\n3. violates',sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0}};const h=await cardHtml(w,true);const d=new DOMParser().parseFromString(h,'text/html');return [...d.querySelectorAll('#qa .tr > *')].map(e=>e.textContent.trim())});
console.log(JSON.stringify(r));assert.ok(/kırıyor/.test(r[0])&&/breaks/.test(r[1])&&/kırılıyor/.test(r[2]));assert.deepEqual(errs,[]);console.log('OK means-merge');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
