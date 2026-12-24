const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',acceptDownloads:true})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(900);
const r=await p.evaluate(async()=>{D.words={};window.lxTextGaps=async()=>new Map();/* v879: bu test aktarımı sınar; metni eksik kart kuralı picture-text-first-v879'da */['aa','bb','cc'].forEach(w=>D.words['en:'+w]={w,l:'en',s:1,lv:1,tr:'x'+w,en:w,pos:'Noun',ex:'I see '+w+'.',imgs:['']});
 const got=[];window.buildApkg=async()=>{got.push(window._lxSlotList.map(x=>x[0]));return{blob:new Blob(['x'])}};
 D.gslSkip=true;await lxSlotExport('en',2);await lxSlotExport('en',2);await lxSlotExport('en',2);D.gslSkip=false;await lxSlotExport('en',2);
 const a=[...got];D.words['en:aa'].imgs=['data:image/png;base64,AAAA'];const n=lxSlotSentClean('en');lxSlotForget('en');D.gslSkip=true;await lxSlotExport('en',5);return{a,n,after:got[got.length-1],third:got.length,off:got[3]}});
console.log(JSON.stringify(r),errs.join('|'));
const ok=r.a.length===3&&r.a[2].join()===r.a[0].join()&&r.a[0].length===2&&r.a[1].length===1&&r.a[0].every(k=>!r.a[1].includes(k))&&r.third===4&&r.after.length>=2&&!errs.length;console.log(ok?'OK slot-sent':'FAIL');await b.close();process.exit(ok?0:1)})();
