const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:400,height:850}})).newPage();let err=[];p.on('pageerror',e=>err.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
await p.evaluate(()=>{D.lang='en';D.texts=[{id:'r1',l:'en',n:'Ders',t:'Hello wonderful world. Another sentence here. '.repeat(30)}];cur=0;mode='read';tab='lesson';draw()});await p.waitForTimeout(600);
const H=await p.evaluate(()=>history.length);
await p.evaluate(()=>card('wonderful',D.texts[0].t,'en'));await p.waitForSelector('#sh .lqw');
const r=await p.evaluate(()=>{const b=document.getElementById('sh').getBoundingClientRect();return[Math.round(b.top),Math.round(b.height),innerHeight,history.length]});
await p.goBack();await p.waitForTimeout(500);
const after=await p.evaluate(()=>({sh:document.getElementById('sh').innerHTML.length,tab,mode,url:location.href.slice(-20)}));
// ikinci kez: kartı X ile kapat sonra geri = sayfadan çıkmamalı/stale yok
await p.evaluate(()=>card('Another',D.texts[0].t,'en'));await p.waitForSelector('#sh .lqw');await p.evaluate(()=>window._cardClose());await p.waitForTimeout(500);
const h2=await p.evaluate(()=>({sh:document.getElementById('sh').innerHTML.length,pushed:window._shPushed||0,tab}));
console.log(JSON.stringify({H,r,after,h2}),err.join('|'));
const ok=r[0]===0&&r[1]===r[2]&&after.sh===0&&after.tab==='lesson'&&after.mode==='read'&&h2.sh===0&&!h2.pushed&&!err.length;console.log(ok?'PASS':'FAIL');await b.close();process.exit(ok?0:1)})();
