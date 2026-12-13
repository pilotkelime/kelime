// v356: okuyucudan ve ana sayfa kartından silme
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:400,height:800}})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
await p.evaluate(()=>{D.courses=[{id:'c1',n:'K1',l:'en'},{id:'c2',n:'K2',l:'en'}];D.texts=[{id:'a1',n:'Hatali',l:'en',c:'c1',t:'One two three four five six seven. '.repeat(30)},{id:'a2',n:'Iyi',l:'en',c:'c2',t:'Hello there my friend how are you today. '.repeat(30)}];D.recent=['a2'];save();go('lib')});
// reader
await p.evaluate(()=>openL(0));await p.waitForTimeout(500);
assert(await p.$('.vl-more-btn'),'more btn');
await p.click('.vl-more-btn');await p.waitForSelector('#sh2 button');
await p.evaluate(()=>[...document.querySelectorAll('#sh2 button')].find(b=>/Dersi sil/.test(b.textContent)).click());
await p.waitForSelector('#dy');await p.click('#dy');await p.waitForTimeout(400);
const r=await p.evaluate(()=>({n:D.texts.length,tab,ids:D.texts.map(t=>t.id)}));console.log(JSON.stringify(r));
assert.strictEqual(r.n,1);assert.notStrictEqual(r.tab,'lesson');
// home card
await p.evaluate(()=>{go('home')});await p.waitForTimeout(400);
const has=await p.evaluate(()=>!!document.querySelector('.hcmore')||!!document.querySelector('.hcont[data-i]'));console.log('home card',has);
await b.close();console.log('OK')})().catch(e=>{console.error(e);process.exit(1)});
