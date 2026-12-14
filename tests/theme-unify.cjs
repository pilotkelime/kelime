// v402: tek tema listesi; hangi yerden seçilirse her yerde değişir; ayrı okuyucu teması isteğe bağlı; eski seçim korunur
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:410,height:850},deviceScaleFactor:2})).newPage();let bad=[];const err=[];p.on('pageerror',e=>err.push(e.message));
await p.route(/translate|wiktionary|youtube|googleapis|ytimg/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{const h=document.documentElement,B=document.body,o={},w=()=>new Promise(r=>setTimeout(r,60));
 D.texts=[{id:'a',l:'en',n:'T',t:'Hello world.',trs:null}];cur=0;tab='lesson';mode='read';draw();await w();
 D.readerPrefs={theme:'night'};applyReaderPrefs();o.migrated=readerPrefs().sepTheme===true&&B.dataset.readerTheme==='night';
 pickTheme('ocean');await w();o.ocean=h.dataset.skin==='ocean'&&h.dataset.theme==='dark';o.unified=readerPrefs().sepTheme===false&&B.dataset.readerTheme==='app';
 readerGlobalTheme('cream');await w();o.cream=localStorage.getItem('lexora-theme')==='cream'&&h.dataset.theme==='light'&&B.dataset.readerTheme==='app';
 readerSepTheme(true);await w();o.sep=readerPrefs().sepTheme&&B.dataset.readerTheme!=='app';
 readerPrefSet('theme','mint');await w();o.mint=B.dataset.readerTheme==='mint';
 pickTheme('paper');await w();o.back=B.dataset.readerTheme==='app'&&h.dataset.skin==='paper';
 readerPrefsMenu();await w();o.menu=!!document.querySelector('.reader-swatches');return o});
for(const k in r)if(!r[k])bad.push(k);if(err.length)bad.push('err '+err[0]);
await p.screenshot({path:'/tmp/t/unify.png'});
console.log(bad.length?'FAIL '+bad+JSON.stringify(r):'PASS');await b.close();process.exit(bad.length?1:0)})();
