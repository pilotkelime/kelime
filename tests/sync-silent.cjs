// v346: Drive eşitleme: jeton bitince sessiz yenileme, bayat yedek uyarısı, kopyalama
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await c.route(/^https:\/\/(?!localhost)/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const out={};const L=localStorage;L.setItem('lexora-gclient','x.apps.googleusercontent.com');L.setItem('lexora-gsync','1');L.removeItem('lexora-gtok');L.setItem('lexora-gsynclast',String(Date.now()-3*864e5));L.removeItem('lexora-gneed');
 let mode='ok',prompts=[];window.google={accounts:{oauth2:{initTokenClient:cfg=>({requestAccessToken:o=>{prompts.push(o&&o.prompt);setTimeout(()=>{if(mode==='ok')cfg.callback({access_token:'TOK1',expires_in:3600});else cfg.error_callback({type:'popup_failed_to_open'})},20)}})}}};
 // 1) sessiz yenileme başarılı
 const t=await syncDebug.silentToken();out.tok=t;out.stored=JSON.parse(L.getItem('lexora-gtok')).tok;out.prompt=prompts[0];
 // 2) sessiz yenileme başarısız -> 'dokun' uyarısı
 L.removeItem('lexora-gtok');mode='fail';let err='';try{await syncDebug.silentToken()}catch(e){err=e.message}out.err=err;
 // 3) bayat yedek uyarısı
 L.setItem('lexora-gauto','1');out.nagStale=syncNag().includes('Şimdi eşitlemek');out.nagText=syncNag().replace(/<[^>]+>/g,'').slice(0,80);
 L.setItem('lexora-gsynclast',String(Date.now()-3600e3));out.nagFresh=syncNag()==='';
 // 4) kurulu değilse yedek uyarısı Drive kurulumunu önerir
 L.removeItem('lexora-gclient');L.removeItem('lexora-gsync');L.removeItem('lexora-bak-snooze');D.words={};for(let i=0;i<40;i++)D.words['en:w'+i]={w:'w'+i,s:2};delete D.lastBackup;save();out.nagSetup=backupNag().replace(/<[^>]+>/g,'');
 // 5) kurulu ve taze ise yedek uyarısı yok
 L.setItem('lexora-gclient','x.apps.googleusercontent.com');L.setItem('lexora-gsync','1');L.setItem('lexora-gsynclast',String(Date.now()-3600e3));go('lib');libSet('home');await new Promise(r=>setTimeout(r,500));out.nagFreshHome=!!document.querySelector('.nag');
 // 6) kurulum kutusu: kopyala düğmeleri
 go('bak');await new Promise(r=>setTimeout(r,400));document.querySelector('.lx-drive-settings').click();out.copyBtn=/ID’yi kopyala/.test(document.body.innerText);out.newPhone=/Yeni cihazda/i.test(document.body.innerText);
 return out});
console.log(JSON.stringify(r));
assert.equal(r.tok,'TOK1');assert.equal(r.stored,'TOK1');assert.equal(r.prompt,'none','sessiz istek prompt:none');assert(/sessiz giriş/.test(r.err),'hata: '+r.err);
assert(r.nagStale&&r.nagFresh,'bayat/taze uyarı');assert(/Drive eşitlemesini kurmak/.test(r.nagSetup),'kurulmamışsa Drive öner: '+r.nagSetup);assert(!r.nagFreshHome,'taze iken uyarı yok');assert(r.copyBtn&&r.newPhone,'kurulum kutusu');
assert.deepEqual(errs,[]);console.log('OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
