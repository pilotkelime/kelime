// v364: seçim balonu/parola önerisi engeli + Ayarlar'dan "Şimdi yedekle" (artık Veri Merkezi: Yedek al / Şimdi eşitle) + API alanları parola tipinde değil.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:400,height:850}})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
await p.evaluate(()=>go('settings'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>({pw:document.querySelectorAll('input[type=password]').length,secret:document.querySelectorAll('input.secretin').length,us:getComputedStyle(document.querySelector('.lx-setrow b')).userSelect,inp:getComputedStyle(document.querySelector('input.secretin')).userSelect,row:[...document.querySelectorAll('.lx-setrow b')].filter(x=>x.textContent==='Veri Merkezi').length}));
// yedek ve eşitleme tek yerde: Ayarlar → Veri Merkezi (kılavuz E3, E5)
await p.evaluate(()=>{localStorage.setItem('lexora-gclient','x.apps.googleusercontent.com');[...document.querySelectorAll('.lx-setrow')].find(x=>x.querySelector('b')&&x.querySelector('b').textContent==='Veri Merkezi').click()});await p.waitForTimeout(600);
Object.assign(r,await p.evaluate(()=>{const t=s=>{const e=document.querySelector(s);return e&&e.getClientRects().length?e.textContent:''};return{tab,backup:t('#lxQbGo'),sync:t('#syncgo')}}));
console.log(JSON.stringify(r));assert.strictEqual(r.pw,0);assert(r.secret>=2&&r.us==='none'&&r.inp==='text'&&r.row===1&&r.tab==='bak'&&/Yedek al/.test(r.backup)&&/Şimdi eşitle/.test(r.sync));console.log('OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
