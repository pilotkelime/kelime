// v355: öbek içindeki kelimeye 1. dokunuş = kelime, 2. dokunuş = öbek.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof cardAt==='function');
const r=await p.evaluate(()=>{D.words['en:ruled out']={w:'ruled out',s:1,lv:2,tr:'dışladı'};
 const box=document.createElement('div');box.id='tbx';box.innerHTML=tokHtml('He has not ruled out the idea.','en');document.body.append(box);markPhrases(box,'en');
 const calls=[];window.card=(w)=>calls.push(w);const sp=[...box.querySelectorAll('.w')],ru=sp.find(s=>s.textContent==='ruled'),ou=sp.find(s=>s.textContent==='out');
 cardAt(ru,box,'x','en');cardAt(ru,box,'x','en');cardAt(ru,box,'x','en');cardAt(ou,box,'x','en');cardAt(ou,box,'x','en');return{calls,ph:!!ru.dataset.ph}});
console.log(JSON.stringify(r));assert(r.ph);assert.deepStrictEqual(r.calls,['ruled','ruled out','ruled','out','ruled out']);console.log('OK');await b.close()})();
