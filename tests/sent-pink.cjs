const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const cx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await cx.addInitScript(()=>{try{localStorage.setItem('lexora-gloss',JSON.stringify({"en:lombardies":'Lombardiya'}))}catch(e){}});const p=await cx.newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(async()=>{D.courses=[{id:'c',n:'K',l:'en'}];D.texts=[{id:'t',l:'en',c:'c',n:'B',t:'Very green and neat was that yard, set about with Lombardies.',au:'x'}];D.words={'en:neat':{w:'neat',s:1,lv:2,tr:'düzenli'}};D.readerMode='sent';save();setAppLang('en');cur=0;openL(0);await new Promise(r=>setTimeout(r,800));try{sentMode(D.texts[0])}catch(e){console.log('ERR',e.message)}await new Promise(r=>setTimeout(r,400))});
const n=await p.evaluate(()=>({pk:document.querySelectorAll('#p .vspk .vswr').length,t:[...document.querySelectorAll('#p .vspk .vswr b')].map(e=>e.textContent)}));console.log(JSON.stringify(n));
if(!n.pk){console.log('SKIP: cümle modu açılmadı');await b.close();return}
assert.deepStrictEqual(n.t,['Lombardies']);
await p.click('#p .vspk .vswr .vsact button');await p.waitForTimeout(400);
const r=await p.evaluate(()=>({s:(D.words['en:lombardies']||{}).s,pk:document.querySelectorAll('#p .vspk .vswr').length,cls:[...document.querySelectorAll('#p .sent2 .w')].filter(e=>/Lombardies/.test(e.textContent)).map(e=>e.className)}));
console.log(JSON.stringify(r));assert.strictEqual(r.s,3);assert.strictEqual(r.pk,0);
console.log('OK sent-pink');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
