// v359: "Gemini resmi olmayanlar" dışa aktarımı: Gemini etiketli kartlar hariç, <img> yok.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const ctx=await b.newContext({serviceWorkers:'block'});
await ctx.route('**/sql-asm.js',r=>r.fulfill({contentType:'application/javascript',body:fs.readFileSync(require('path').join(__dirname,'../vendor/sql-asm.js'))}));
await ctx.route('**/jszip.min.js',r=>r.fulfill({contentType:'application/javascript',body:fs.readFileSync(require('path').join(__dirname,'../vendor/jszip.min.js'))}));
const p=await ctx.newPage();await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof initSqlJs==='function'&&typeof JSZip==='function');
const r=await p.evaluate(async()=>{
 const mk=(w,o)=>Object.assign({w,s:1,lv:1,tr:'anlam',en:'mean'},o);
 D.words={'de:eins':mk('eins',{img:'a.jpg',tags:'Resim::Kaynak::Gemini'}),'de:zwei':mk('zwei'),'de:drei':mk('drei',{img:'c.jpg',tags:'chatgpt'}),'de:vier':mk('vier',{s:3}),'en:one':mk('one')};
 const n=noGemN('de');const {n:cnt}=await buildApkg('@noimg:de',false,true,()=>{});
 const sel=document.querySelector('#xd');return{n,cnt,opt:typeof lxExportHtml==='function'}});
console.log(JSON.stringify(r));assert.strictEqual(r.n,2);assert.strictEqual(r.cnt,2);console.log('OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
