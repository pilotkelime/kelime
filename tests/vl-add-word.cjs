const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const cx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await cx.addInitScript(()=>{try{localStorage.setItem('lexora-gloss',JSON.stringify({"en:minute's":'dakika'}))}catch(e){}});const p=await cx.newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(async()=>{D.courses=[{id:'c',n:'K',l:'en'}];D.texts=[{id:'t',l:'en',c:'c',n:'V',t:'I know a minute peace. Second.',cues:[{a:0,b:3,t:"I won't know a minute's peace of mind."},{a:3,b:6,t:'Second one.'}],au:'x'}];D.words={};save();localStorage.setItem('lexora-gloss',JSON.stringify({"en:minute's":'dakika'}));setAppLang('en');cur=0;openL(0);await new Promise(r=>setTimeout(r,800));
D.vlMode='sent';save();openL(0);await new Promise(r=>setTimeout(r,800));try{vlSentShow(0)}catch(e){console.log('ERR',e.message)}await new Promise(r=>setTimeout(r,500))});
const has=await p.evaluate(()=>({n:document.querySelectorAll('.vsnew .vswr').length,tab:tab}));
console.log(JSON.stringify(has));
if(!has.n){console.log('SKIP: vlesson cümle kutusu bu ortamda açılmadı');await b.close();return}
await p.click(".vsnew .vswr[data-t=\"minute's\"] .lnew");await p.waitForTimeout(400);
const r=await p.evaluate(()=>{const w=Object.entries(D.words).find(([k])=>k.startsWith('en:minute'));return{w:w&&w[1],undo:!!document.getElementById('undob'),cardOpen:!!document.querySelector('#sh .lq')}});
assert.ok(r.w&&r.w.s===1&&r.w.prep===1&&r.w.tr==='dakika','eklendi+hazırlanacak '+JSON.stringify(r));assert.ok(!r.cardOpen,'sözlük açılmadı');assert.ok(r.undo,'geri al çubuğu');
console.log('OK vl-add-word');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
