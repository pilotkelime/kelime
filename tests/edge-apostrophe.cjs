// v349: 'social' gibi tırnaklı kelimeler tırnaksız sayılır; eski sahte kayıtlar temizlenir.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(()=>{D.lang='en';D.words['en:\'social']={s:1,lv:2,tr:"'sosyal, toplumsal"};D.words['en:dogs\'']={s:1,lv:2,tr:'köpekler'};D.words['en:social']={s:2,tr:'sosyal'};D.words["en:'cool"]={s:1,lv:2,tr:"'havalı"};
 const n=lxFixEdgeWords();const t="He said 'social media' is it, don't stop. Dogs' toys; well-known fact.";
 const tok=t.match(/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*/gu);
 return{n,keys:Object.keys(D.words).filter(k=>/['’]/.test(k)),cool:D.words['en:cool']&&D.words['en:cool'].tr,social:D.words['en:social'].s,dogs:!!D.words['en:dogs'],tok}});
console.log(JSON.stringify(r));
assert(r.n===3&&!r.keys.length&&r.cool==='havalı'&&r.social===2&&r.dogs&&r.tok.includes('social')&&r.tok.includes("don't")&&r.tok.includes('well-known')&&!r.tok.some(x=>/^'|'$/.test(x)));
const h=await p.evaluate(()=>{const html=tokHtml("He said 'social media' now.",'en');return html});assert(/>social</.test(h.replace(/<[^>]*>/g,m=>m.includes('data')?m:m))&&!/>'social/.test(h),h);
console.log('OK');await b.close()})();
