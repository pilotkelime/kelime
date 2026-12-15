const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{D.courses=[{id:'c',n:'K',l:'en'}];D.texts=[{id:'t',l:'en',c:'c',n:'V',t:'Hello. World.',cues:[{a:0,b:30,t:'Hello.'},{a:30,b:100,t:'World.'}],au:'x',vt:50}];D.words={};save();setAppLang('en');cur=0;openL(0);await new Promise(r=>setTimeout(r,1500));
const c=document.querySelector('#vlbox .vl-resume'),v=document.getElementById('vlbox').getBoundingClientRect(),cr=c&&c.getBoundingClientRect();return{has:!!c,txt:c&&c.textContent,inside:!!c&&cr.top>=v.top&&cr.bottom<=v.bottom+1&&cr.left>=v.left&&cr.right<=v.right,toast:[...document.querySelectorAll('.toast')].some(t=>/Kaldığın yer/.test(t.textContent))}});
console.log(JSON.stringify(r));assert.ok(r.has&&r.inside&&!r.toast);
await p.waitForTimeout(3300);assert.ok(!(await p.$('#vlbox .vl-resume')),'kaybolmadı');console.log('OK resume-chip');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
