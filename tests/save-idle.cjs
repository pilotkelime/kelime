// Kayıt parmak ekrandayken çalışmamalı; dokunma bitince yazılmalı; sayfa gizlenince hemen yazılmalı
const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
await p.evaluate(()=>{window.__fl=0;const o=window.dataPut;window.dataPut=async v=>{window.__fl++;return o(v)}});
// parmak ekrandayken (her 300ms dokunma) 2.5sn boyunca yazma olmamalı
const during=await p.evaluate(async()=>{for(let i=0;i<9;i++){window.__lt=Date.now();save();await new Promise(r=>setTimeout(r,300))}return window.__fl});
console.log('dokunurken yazma',during);assert.equal(during,0,'dokunurken diske yazılmamalı');
const after=await p.evaluate(async()=>{await new Promise(r=>setTimeout(r,2600));return window.__fl});console.log('sonra',after);assert.ok(after>=1,'dokunma bitince yazılmalı');
// gizlenince hemen
const hid=await p.evaluate(async()=>{const n=window.__fl;save();Object.defineProperty(document,'visibilityState',{value:'hidden',configurable:true});document.dispatchEvent(new Event('visibilitychange',{bubbles:true}));await new Promise(r=>setTimeout(r,200));return window.__fl-n});console.log('gizlenince',hid);assert.ok(hid>=1,'gizlenince hemen yazılmalı');
// uyarma işi parçalı: 4 iş de sonunda bitmeli
const warm=await p.evaluate(async()=>{DV++;_warmDV=-1;_warmBusy=false;window.__lt=0;lxWarm();await new Promise(r=>setTimeout(r,5000));return{busy:_warmBusy,ok:_warmDV===DV}});console.log('warm',JSON.stringify(warm));assert.ok(!warm.busy,'ısınma tamamlanmalı');
console.log('OK save-idle');await b.close()})().catch(e=>{console.error(e.message||e);process.exit(1)});
