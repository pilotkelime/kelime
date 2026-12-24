const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await ctx.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>{window.__bad=1});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(800);
const r=await p.evaluate(async()=>{
 const sent=[];window.fetch=async u=>{u=String(u);const q=decodeURIComponent((u.match(/[?&]q=([^&]*)/)||[])[1]||'');sent.push(q);if(u.includes('mymemory'))return new Response(JSON.stringify({responseData:{translatedText:q.startsWith('Wilbur and')?'.104':'TR:'+q}}),{status:200});return new Response(JSON.stringify([q.split('\n').map((s,i,a)=>['TR:'+s+(i<a.length-1?'\n':''),s])]),{status:200})};window.getJ=async u=>(await fetch(u)).json();
 D.lang='en';const x={id:'tt1',l:'en',c:'c1',n:'T',t:'Wilbur and Orville Wright are inventors. They proved flight was possible. Wilbur was born in 1867.',trs:{}};
 const y={id:'tt2',l:'en',c:'c1',n:'Bad',t:'One sentence is right here. Another sentence is right here. A third sentence is right here.',trs:{0:'.104',1:'MYMEMORY WARNING: YOU USED ALL AVAILABLE FREE TRANSLATIONS FOR TODAY',2:'Gerçek çeviri burada.'}};
 D.texts=[x,y];delete D.trFixV;save();
 await queueLessonTranslations([x],{manual:false});await new Promise(r=>setTimeout(r,500));
 const ok=Object.values(x.trs);
 await new Promise(r=>setTimeout(r,5500));
 return{sent,ok,badLeft:Object.values(y.trs)}});
assert(r.sent.filter(Boolean).every(s=>/[A-Za-z]{3}/.test(s)&&!/^\d/.test(s)),JSON.stringify(r));assert(r.ok.length===3&&r.ok.every(v=>/^TR:/.test(v)),JSON.stringify(r));
assert(r.badLeft.length===3&&r.badLeft.includes('Gerçek çeviri burada.')&&r.badLeft.every(v=>v==='Gerçek çeviri burada.'||/^TR:/.test(v)),JSON.stringify(r));
console.log('OK',JSON.stringify(r),er);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
