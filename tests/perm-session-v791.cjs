// v791: kalıcı Google oturumu (gauth.js). Sahte Lexora sunucusu + sahte Google + sahte Drive.
// 1) Sunucu hazır, oturum yok → "Kalıcı oturumu aç" düğmesi; dokununca kod → sunucu → yenileme anahtarı cihazda.
// 2) Eşitleme anahtarı bitince pencere AÇILMADAN sunucudan yenilenir (dokunuşsuz/arka plan çağrısı dahil).
// 3) Arka plan yükleyicisi (drive-up.js) süresi dolmuş anahtarla başlar, kendi yeniler, 401'de bir kez daha yeniler, biter; iş bitince anahtar kaydı silinir.
// 4) Başka Google hesabı seçilirse oturum kurulmaz. Sunucu kodu çeviremezse teklif kapanır, eski yol kalır.
// 5) İzin geri alınmışsa (invalid_grant) kayıt silinir ve eski "GIRIS" davranışına dönülür. Depo/Gemini bölümleri kendi dar izinleriyle yeniler.
// 6) Telefon ikizi (384×824): düğme ve durum satırı ekrandan taşmaz, yatay kaydırma yok.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof lxG!=='undefined'&&window.syncDebug&&typeof lxUp!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const out={};
 const J=(x,st=200)=>new Response(JSON.stringify(x),{status:st,headers:{'content-type':'application/json'}});
 const S={secret:true,rt:'RT-1',n:0,refresh:[],exchange:[],email:'pilot@example.com',grantGone:false,exchangeFail:false,drive401:0,uploads:0,popups:0};
 const real=window.fetch;
 window.fetch=async(u,o)=>{u=String(u);const m=(o&&o.method)||'GET';
  if(u.startsWith(lxG.SRV)){const path=u.slice(lxG.SRV.length);
   if(path==='status')return J({ok:S.secret});
   const body=JSON.parse(o.body);
   if(path==='exchange'){S.exchange.push(body);if(S.exchangeFail)return J({error:'invalid_client',error_description:'The OAuth client was not found.'},401);return J({access_token:'UNION-'+S.email,expires_in:3599,refresh_token:S.rt,scope:lxG.SCOPES.join(' ')})}
   if(path==='refresh'){S.refresh.push(body.scope);if(S.grantGone||body.refresh_token!==S.rt)return J({error:'invalid_grant'},400);return J({access_token:'AT'+(++S.n)+'|'+body.scope.split('/').pop(),expires_in:3599})}
   return J({},404)}
  if(/googleapis\.com/.test(u)){const auth=(o&&o.headers&&o.headers.Authorization)||'';
   if(/about\?/.test(u))return J({user:{emailAddress:auth.includes('UNION-')?auth.split('UNION-')[1]:'pilot@example.com'}});
   if(/generateIds/.test(u)){if(S.drive401>0){S.drive401--;return J({},401)}return J({ids:Array.from({length:+/count=(\d+)/.exec(u)[1]},(_,i)=>'g'+i+Math.random())})}
   if(/upload\/drive/.test(u)){if(!/^Bearer AT\d+\|drive\.appdata$/.test(auth))return J({},401);S.uploads++;return J({id:'x'})}
   if(/spaces=appDataFolder/.test(u))return J({files:[{id:'a'}]});
   return J({},404)}
  return real(u,o)};
 window.google={accounts:{oauth2:{
  initCodeClient:c=>({requestCode:()=>{S.popups++;S.codeScope=c.scope;S.hint=c.login_hint||'';setTimeout(()=>c.callback({code:'CODE-1'}),10)}}),
  initTokenClient:c=>({requestAccessToken:()=>{S.popups++;setTimeout(()=>c.error_callback({type:'popup_failed_to_open'}),10)}})}}};
 const APP='https://www.googleapis.com/auth/drive.appdata';
 localStorage.setItem('lexora-gclient','test.apps.googleusercontent.com');localStorage.setItem('lexora-gsync','1');
 ['lexora-grt','lexora-gsrv','lexora-gtok'].forEach(k=>localStorage.removeItem(k));
 // 1) teklif
 S.secret=false;await lxG.probe(true);go('bak');await W(400);out.rowBefore=!!document.getElementById('lx-perm');
 S.secret=true;await lxG.probe(true);go('bak');await W(700);const btn=document.getElementById('lx-perm');out.offer=btn&&btn.tagName==='BUTTON'?btn.textContent.trim():'';
 const box=btn&&btn.getBoundingClientRect();out.btnFits=!!box&&box.left>=0&&box.right<=innerWidth&&box.height>=44;out.btnCentered=!!box&&Math.abs((box.left+box.right)/2-innerWidth/2)<2;
 await syncPerm();await W(500);
 const st=JSON.parse(localStorage.getItem('lexora-grt')||'null');out.stored=st&&{rt:st.rt,email:st.email,n:st.scopes.length};out.codeScopes=S.codeScope.split(' ').length;
 const line=document.getElementById('lx-perm');out.onLine=line?line.textContent:'';const lb=line&&line.getBoundingClientRect();out.lineFits=!!lb&&lb.left>=0&&lb.right<=innerWidth;
 out.msg=(document.getElementById('sm')||{}).textContent;out.overflow=document.documentElement.scrollWidth>innerWidth;
 // 2) süresi dolmuş anahtar: penceresiz, dokunuşsuz yenileme
 const pop0=S.popups;localStorage.setItem('lexora-gtok',JSON.stringify({tok:'OLD',exp:Date.now()-1000}));
 syncDebug.setInter(false);out.bgTok=await syncDebug.token();out.bgStored=JSON.parse(localStorage.getItem('lexora-gtok')).tok;out.noPopup=S.popups===pop0;
 localStorage.setItem('lexora-gpending',JSON.stringify({client:localStorage.getItem('lexora-gclient'),epoch:localStorage.getItem('lexora-restore-epoch')||'',exp:1}));
 localStorage.setItem('lexora-gauto','1');out.pendingSurvivesRenewal=syncDebug.pending();localStorage.removeItem('lexora-gpending');localStorage.setItem('lexora-gauto','0');
 // 3) arka plan yükleyicisi kendi yeniler
 await new Promise((ok,no)=>{const q=indexedDB.open('kelime-img',1);q.onupgradeneeded=()=>q.result.createObjectStore('i');q.onsuccess=()=>{const t=q.result.transaction('i','readwrite');for(let i=0;i<9;i++)t.objectStore('i').put(new Blob(['img'+i],{type:'image/webp'}),'perm-test-'+i);t.oncomplete=()=>{q.result.close();ok()};t.onerror=no};q.onerror=no});
 S.drive401=1;const n0=S.refresh.length;
 const job=await lxUp.start(Array.from({length:9},(_,i)=>['perm-test-'+i,'']),'EXPIRED',Date.now()-5000,lxG.job(APP));
 out.jobLeak=('token' in job&&job.token!==undefined)||job.auth!==undefined;const mid=await lxUp.read();out.readLeak=mid.auth!==undefined||mid.token!==undefined;out.self=mid.self;
 out.upState=await lxUp.run(Date.now()+60000);out.uploads=S.uploads;out.upRefreshes=S.refresh.length-n0;
 const raw=await new Promise(ok=>{const q=indexedDB.open('lexora-up-v1',1);q.onsuccess=()=>{const g=q.result.transaction('q').objectStore('q').get('meta');g.onsuccess=()=>{q.result.close();ok(g.result)}}});
 out.cleaned=raw.state==='done'&&raw.token===undefined&&raw.auth===undefined;
 // 5a) diğer bölümler kendi dar izniyle
 localStorage.removeItem('lexora-gemtok');const g=await lxDriveRoTok(false);out.gemScope=g.split('|')[1];
 // 4) başka hesap reddedilir
 S.email='baska@example.com';S.rt='RT-OTHER';let e1='';try{await lxG.connect(out.bgTok)}catch(e){e1=e.message}out.otherAccount=e1;out.rtKept=JSON.parse(localStorage.getItem('lexora-grt')).rt;S.email='pilot@example.com';S.rt='RT-1';
 // 5b) izin geri alınmış → kayıt silinir, eski davranış
 S.grantGone=true;localStorage.setItem('lexora-gtok',JSON.stringify({tok:'OLD',exp:Date.now()-1000}));let e2='';try{await syncDebug.token()}catch(e){e2=e.message}out.gone=e2;out.rtAfterGone=localStorage.getItem('lexora-grt');S.grantGone=false;
 // 4b) sunucu kodu çeviremiyor → teklif kapanır
 out.offerAgain=syncDebug.permOffer();S.exchangeFail=true;let e3='';try{await lxG.connect()}catch(e){e3=e.message}out.exchangeErr=e3;out.offerAfterFail=syncDebug.permOffer();
 // yedekte/eşitlemede anahtar yok
 out.inData=JSON.stringify(D).includes('RT-1');
 return out});
console.log(JSON.stringify(r));
assert.equal(r.rowBefore,false);assert.equal(r.offer,'Kalıcı oturumu aç');assert.ok(r.btnFits&&r.btnCentered,'düğme taşıyor ya da ortada değil');
assert.deepEqual(r.stored,{rt:'RT-1',email:'pilot@example.com',n:3});assert.equal(r.codeScopes,3);
assert.match(r.onLine,/Kalıcı oturum açık · pilot@example\.com/);assert.ok(r.lineFits);assert.match(r.msg,/Kalıcı oturum açıldı/);assert.equal(r.overflow,false);
assert.match(r.bgTok,/^AT\d+\|drive\.appdata$/);assert.equal(r.bgStored,r.bgTok);assert.ok(r.noPopup,'pencere açıldı');assert.ok(r.pendingSurvivesRenewal);
assert.equal(r.jobLeak,false);assert.equal(r.readLeak,false);assert.equal(r.self,true);assert.equal(r.upState,'done');assert.equal(r.uploads,9);assert.equal(r.upRefreshes,2);assert.ok(r.cleaned);
assert.equal(r.gemScope,'drive.readonly');
assert.match(r.otherAccount,/Farklı bir Google hesabı/);assert.equal(r.rtKept,'RT-1');
assert.equal(r.gone,'GIRIS');assert.equal(r.rtAfterGone,null);
assert.equal(r.offerAgain,true);assert.match(r.exchangeErr,/Kalıcı oturum kurulamadı/);assert.equal(r.offerAfterFail,false);
assert.equal(r.inData,false);assert.deepEqual(errs,[]);
await p.screenshot({path:'/tmp/perm.png'});
console.log('OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
