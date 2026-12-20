const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{D.lang='en';D.courses=[{id:'a',l:'en',n:'6 Minute English'},{id:'b',l:'en',n:'Havacılık'},{id:'c',l:'en',n:'Benim',cat:'Özel'},{id:'d',l:'en',n:'Mini Stories'}];D.texts=D.courses.map(c=>({id:'t'+c.id,l:'en',c:c.id,n:'x '+c.id,t:'Hello there. A lesson.'}));save();
 const n=lqAutoCats();tab='lib';libSet('categories');await new Promise(r=>setTimeout(r,300));return{n,cats:D.courses.map(c=>c.cat),btn:libView==='courses'&&!document.querySelector('[onclick="lqAutoCatsBtn()"]')&&[...document.querySelectorAll('.lib-cat')].some(e=>e.textContent==='Kitap ve Hikâye')}});
assert.deepStrictEqual(r.cats,['Podcast','Havacılık ve Askerî','Özel','Hikâye'],JSON.stringify(r));assert(r.btn);
console.log('OK',JSON.stringify(r),er.filter(e=>!/serviceWorker/.test(e)));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
