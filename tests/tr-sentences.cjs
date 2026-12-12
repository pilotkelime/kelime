const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await ctx.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>{window.__bad=1});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(800);
const r=await p.evaluate(async()=>{
 const sent=[];window.toTr=async(s)=>{sent.push(s);return 'TR:'+s};
 D.lang='en';const x={id:'tt1',l:'en',c:'c1',n:'T',t:'Wilbur and Orville Wright are inventors. They proved flight was possible. Wilbur was born in 1867.',trs:{}};
 const y={id:'tt2',l:'en',c:'c1',n:'Bad',t:'One sentence here. Another sentence here.',trs:{0:'0, 101',1:'101.177',2:'Gerçek çeviri.'}};
 D.texts=[x,y];delete D.trFixV;save();
 await queueLessonTranslations([x],{manual:false});await new Promise(r=>setTimeout(r,500));
 const ok=Object.values(x.trs);
 await new Promise(r=>setTimeout(r,3800));
 return{sent,ok,badLeft:Object.values(y.trs)}});
assert(r.sent.every(s=>/[A-Za-z]{3}/.test(s)&&!/^\d/.test(s)),JSON.stringify(r));assert(r.ok.length===3&&r.ok.every(v=>/^TR:Wilbur|^TR:They|^TR:Wilbur was/.test(v)),JSON.stringify(r));
assert(r.badLeft.length===1&&r.badLeft[0]==='Gerçek çeviri.',JSON.stringify(r));
console.log('OK',JSON.stringify(r),er);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
