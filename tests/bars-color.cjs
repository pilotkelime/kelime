// v403: durum çubuğu/alt çubuk rengi (meta theme-color) seçili temanın arka planını izler; ana ekran + okuyucu
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:410,height:850}})).newPage();let bad=[];
await p.route(/translate|wiktionary|youtube|googleapis|ytimg/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{const o={},w=()=>new Promise(r=>setTimeout(r,120)),m=()=>document.querySelector('meta[name=theme-color]').content.toLowerCase();
 for(const [t,c] of [['forest','#0e1a14'],['paper','#f6f1e7'],['ocean','#0b2035'],['mint','#e5efe8']]){pickTheme(t);await w();o['home_'+t]=m()===c}
 D.texts=[{id:'a',l:'en',n:'T',t:'Hello world.',trs:null}];cur=0;tab='lesson';mode='read';draw();await w();
 readerGlobalTheme('forest');await w();o.reader_forest=m()==='#0e1a14';
 readerSepTheme(true);readerPrefSet('theme','cream');await w();o.reader_sep=m()==='#f5f0e5';
 o.htmlbg=getComputedStyle(document.documentElement).backgroundColor==='rgb(245, 240, 229)';return o});
for(const k in r)if(!r[k])bad.push(k);
console.log(bad.length?'FAIL '+bad+JSON.stringify(r):'PASS');await b.close();process.exit(bad.length?1:0)})();
