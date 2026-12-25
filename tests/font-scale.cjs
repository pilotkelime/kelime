const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const kind of ['video','reader']){const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(900);
await p.evaluate(async kind=>{D.courses=[{id:'c',n:'K',l:'de'}];D.words={'de:darfst':{w:'darfst',s:1,lv:4,tr:'-ebilir'}};D.vtr=true;
 if(kind==='video'){D.texts=[{id:'t',l:'de',c:'c',n:'V',t:'Du darfst noch hören.',cues:[{a:10,b:13,t:'Du darfst noch hören.',tr:'Daha dinleyebilirsin.'}],yt:'aaaaaaaaaaa'}];D.vlMode='sent';save();setAppLang('de');cur=0;openL(0);await new Promise(r=>setTimeout(r,900));vlIdx=0;vlSentShow(0)}
 else{D.texts=[{id:'t',l:'de',c:'c',n:'V',t:'Du darfst noch hören.',trs:{0:'Daha dinleyebilirsin.'},showTr:true,si:0}];save();setAppLang('de');cur=0;mode='sent';tab='lesson';draw()}
 await new Promise(r=>setTimeout(r,500))},kind);
const out={};for(const sz of [16,30]){await p.evaluate(s=>{D.readerPrefs={...D.readerPrefs,size:s};save();applyReaderPrefs();if(tab==='vlesson')vlSentShow(0);else sentMode(D.texts[0])},sz);await p.waitForTimeout(300);
 out[sz]=await p.evaluate(()=>{const f=q=>{const e=document.querySelector(q);return e?Math.round(parseFloat(getComputedStyle(e).fontSize)*10)/10:null};return{tr:f('#vsent .str, #trb'),w:f('.vswr b'),m:f('.vswr small'),btn:Math.round(Math.min(...[...document.querySelectorAll('#v .vl-sentence-head button,#v .rd-pills button')].filter(b=>b.getClientRects().length).map(b=>b.getBoundingClientRect().height)))/* v935: üst satır düğmeleri (video .lxrow, metin .rd-pills) */,tab}})}
console.log(kind,JSON.stringify(out));assert.equal(out[16].tab,kind==='video'?'vlesson':'lesson','doğru yüzey açıldı');assert.ok(out[30].tr>out[16].tr+8&&out[30].w>out[16].w+8&&out[30].m>out[16].m+4,kind+' ölçeklenmedi');assert.ok(out[30].btn>=40,'düğme küçüldü');await p.close()}
console.log('OK font-scale');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
