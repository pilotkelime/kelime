// v354: eski bozuk web dersleri otomatik/elle temizlenir.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof webCleanLesson==='function');
const r=await p.evaluate(()=>{const junk="Watch Live Site search Home News Sport Business Technology Health Culture Arts Travel Earth Audio Video Live Documentaries Weather Newsletters Watch Live ";const body="Smoke rises from site of Serbia blast as cause remains unclear. Smoke continues to rise from the site of a deadly blast at a Serbian explosives factory on Saturday which killed 13 people and injured nearly 1,800 others. "+"Officials said the cause of the explosion has not yet been determined, but the acting prime minister spoke to reporters. ".repeat(3);
 D.courses=[{id:'c1',l:'en',n:'BBC'}];D.texts=[{id:'t1',l:'en',c:'c1',n:'Watch: Smoke rises from site of Serbia blast as cause remains unclear',t:junk+body,trs:{0:'x'},pg:2},{id:'t2',l:'en',c:'c1',n:'Temiz',t:body}];
 const n=webCleanAll();return{n,t0:D.texts[0].t.slice(0,60),trs:!!D.texts[0].trs,pg:D.texts[0].pg,same:D.texts[1].t===body,man:webCleanLesson(D.texts[1],true)}});
console.log(JSON.stringify(r));assert(r.n===1&&/^Smoke rises/.test(r.t0)&&!r.trs&&r.pg===0&&r.same&&!r.man);console.log('OK');await b.close()})();
