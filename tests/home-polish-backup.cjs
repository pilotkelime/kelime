// v345: halka ve + ortalı, "Günün Kelime Paketi", yedek uyarısı (Drive/Sonra) ve otomatik kopya
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await c.route(/^https:\/\/(?!localhost)/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const out={};D.lang='en';D.words={};for(let i=0;i<40;i++)D.words['en:w'+i]={w:'w'+i,s:2};D.lastBackup=0;delete D.lastBackup;localStorage.removeItem('lexora-bak-snooze');localStorage.removeItem('lexora-gsync');localStorage.removeItem('lexora-gclient');save();const show=async()=>{go('lib');libSet('home');await new Promise(r=>setTimeout(r,500))};await show();
 const R=e=>{const r=e.getBoundingClientRect();return{cx:r.x+r.width/2,cy:r.y+r.height/2,w:r.width}};
 const svg=document.querySelector('.lx-ring-wrap svg'),wrap=document.querySelector('.lx-ring-wrap');out.ring=[Math.abs(R(svg).cx-R(wrap).cx),Math.abs(R(svg).cy-R(wrap).cy)];
 const pl=document.querySelector('#nav .nv-add'),ic=pl.querySelector('svg');out.plus=[Math.abs(R(ic).cx-R(pl).cx),Math.abs(R(ic).cy-R(pl).cy)];
 const nav=document.querySelector('#nav');out.navMid=Math.abs(R(pl).cx-innerWidth/2);
 out.pack=(document.querySelector('.lx-lqp-h b')||{}).textContent;out.html=document.body.innerText.includes('LingQ');
 out.nag1=!!document.querySelector('.bak-nag');
 document.querySelector('.bak-snooze').click();out.nagAfterSnooze=!!document.querySelector('.bak-nag');await show();out.nagReload=!!document.querySelector('.bak-nag');
 localStorage.removeItem('lexora-bak-snooze');localStorage.setItem('lexora-gsync','1');localStorage.setItem('lexora-gclient','x');localStorage.setItem('lexora-gsynclast',String(Date.now()-3600e3));await show();out.nagDrive=!!document.querySelector('.bak-nag');
 localStorage.setItem('lexora-gsynclast',String(Date.now()-5*864e5));await show();out.nagDriveOld=!!document.querySelector('.bak-nag');
 // otomatik kopya + geri yükleme
 out.snap=await autoSnap(true);D.words['en:extra']={w:'extra',s:1};save();window.confirm=()=>true;go('bak');await new Promise(r=>setTimeout(r,500));out.listed=document.querySelectorAll('#asn .row').length;await snapRestore(0);await new Promise(r=>setTimeout(r,300));out.restored=!D.words['en:extra']&&Object.keys(D.words).length===40;return out});
console.log(JSON.stringify(r));
assert(r.ring[0]<.6&&r.ring[1]<.6,'halka svg kutusuyla ortalı olmalı '+r.ring);assert(r.plus[0]<.6&&r.plus[1]<.6,'+ simgesi düğmede ortalı '+r.plus);assert(r.navMid<1,'+ ekranın ortasında '+r.navMid);
assert.equal(r.pack,'Günün Kelime Paketi');assert(!r.html,'ana ekranda LingQ yazmamalı');
assert(r.nag1&&!r.nagAfterSnooze&&!r.nagReload,'Sonra ertelemeli');assert(!r.nagDrive,'Drive taze iken uyarı yok');assert(r.nagDriveOld,'Drive eski ise uyarı var');
assert(r.snap&&r.listed>=1&&r.restored,'otomatik kopya');assert.deepEqual(errs,[]);console.log('OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
