const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();await p.addInitScript(()=>{window._lxNoRowPeek=true})/* v1054: listede daire artık kelime penceresini açar; bu test küçük seviye seçiciyi dener */;await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
for(const kind of ['video','reader']){
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(900);
 await p.evaluate(async kind=>{{const s=document.getElementById('sh');if(s)s.innerHTML=''}document.getElementById('sh2')?.remove();D.courses=[{id:'c',n:'K',l:'de'}];D.words={'de:darfst':{w:'darfst',s:1,lv:4,tr:'-ebilir'},'de:noch':{w:'noch',s:1,lv:1,tr:'henüz'}};
  if(kind==='video'){D.texts=[{id:'t',l:'de',c:'c',n:'V',t:'Du darfst noch hören.',cues:[{a:10,b:13,t:'Du darfst noch hören.'}],yt:'https://youtu.be/dQw4w9WgXcQ'}];D.vlMode='sent';save();setAppLang('de');cur=0;openL(0);await new Promise(r=>setTimeout(r,900));vlIdx=0;vlSentShow(0)}
  else{D.texts=[{id:'t',l:'de',c:'c',n:'V',t:'Du darfst noch hören.',si:0}];save();setAppLang('de');cur=0;mode='sent';tab='lesson';draw()}
  await new Promise(r=>setTimeout(r,400))},kind);
 const sel='.vswr[data-t="darfst"]';
 await p.click(sel+' .lvc');await p.waitForTimeout(300);
 let r=await p.evaluate(()=>({pick:!!document.querySelector('#sh2 .lvpick'),dict:!!document.querySelector('#sh .lq')}));console.log(kind,'circle',JSON.stringify(r));assert.ok(r.pick&&!r.dict,kind+' daire');
 await p.click('#sh2 .lvpick [data-q="2"]');await p.waitForTimeout(400);
 r=await p.evaluate(()=>({lv:D.words['de:darfst'].lv,s:D.words['de:darfst'].s,pick:!!document.querySelector('#sh2 .lvpick'),undo:!!document.getElementById('undob')}));console.log(kind,'set',JSON.stringify(r));assert.ok(r.lv===2&&r.s===1&&!r.pick&&r.undo,kind+' seviye');
 await p.click(sel+' b');await p.waitForTimeout(400);
 r=await p.evaluate(()=>({pick:!!document.querySelector('#sh2 .lvpick'),dict:!!document.querySelector('#sh .lq')}));console.log(kind,'word',JSON.stringify(r));assert.ok(r.dict&&!r.pick,kind+' kelime');
 await p.evaluate(()=>{const s=document.getElementById('sh');if(s)s.innerHTML=''})}
console.log('OK lv-picker');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
