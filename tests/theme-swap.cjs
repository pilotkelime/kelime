// v401: tema değişiminde geçişler kapanır (takılma yok), sonra geri açılır; ana ekran + okuyucu teması
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:410,height:850}})).newPage();let bad=[];
await p.route(/translate|wiktionary|youtube|googleapis|ytimg/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{const h=document.documentElement,o={};pickTheme('dark');o.a=h.classList.contains('theme-swap');await new Promise(r=>setTimeout(r,600));o.b=!h.classList.contains('theme-swap');
 D.texts=[{id:'a',l:'en',n:'T',t:'Hello world.',trs:null}];cur=0;tab='lesson';mode='read';draw();await new Promise(r=>setTimeout(r,400));
 readerSepTheme(true);readerPrefSet('theme','night');o.c=h.classList.contains('theme-swap');await new Promise(r=>setTimeout(r,600));o.d=!h.classList.contains('theme-swap');o.e=document.body.dataset.readerTheme==='night';
 readerPrefSet('size',20);await new Promise(r=>setTimeout(r,50));o.f=!h.classList.contains('theme-swap');return o});
for(const k in r)if(!r[k])bad.push(k);
console.log(bad.length?'FAIL '+bad+JSON.stringify(r):'PASS');await b.close();process.exit(bad.length?1:0)})();
