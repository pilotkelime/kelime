// v394: çakışan öbekler kısmen çizilmez; yeni (s0) öbek çizilmez; uzun öbek öncelikli; bitişik çizgi (köşe yuvarlama yok)
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:420,height:850}})).newPage();const err=[];p.on('pageerror',e=>err.push(e.message));
await p.route(/translate|wiktionary|youtube|googleapis/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
await p.evaluate(()=>{D.lang='de';D.readerPrefs={gloss:'off'};D.words['de:ich bin']={w:'ich bin',l:'de',s:1,lv:4};D.words['de:bin bereit']={w:'bin bereit',l:'de',s:0};D.words['de:ich bin bereit']={w:'ich bin bereit',l:'de',s:1,lv:2,tr:'hazırım'};
 D.texts=[{id:'x',l:'de',n:'T',t:'Ich bin bereit. Ich bin hier.',trs:null}];cur=0;tab='lesson';mode='read';draw()});await p.waitForTimeout(800);
const r=await p.evaluate(()=>[...document.querySelectorAll('#txt .w')].map(e=>e.textContent+':'+(e.dataset.ph||'-')+':'+getComputedStyle(e).borderTopRightRadius));
console.log(JSON.stringify(r));
// 1. cümle: en uzun "ich bin bereit"; 2. cümle: "ich bin" (bilinen)
const ok=r[0].startsWith('Ich:de:ich bin bereit:')&&r[1].startsWith('bin:de:ich bin bereit:')&&r[2].startsWith('bereit:de:ich bin bereit:')&&r[3].startsWith('Ich:de:ich bin:')&&r[4].startsWith('bin:de:ich bin:')&&r[5].startsWith('hier:-:')&&r[0].endsWith(':0px')&&r[2].endsWith(':4px')&&!err.length;
console.log(ok?'PASS':'FAIL '+err.join('|'));await b.close();process.exit(ok?0:1)})();
