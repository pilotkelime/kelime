// v791: kalıcı Google oturumu (yenileme anahtarı).
// Google'ın Drive anahtarı 1 saat geçerli; yenilemek için pencere açmak gerekiyordu
// ve Android bunu dokunuş olmadan / ekran kapalıyken engelliyordu → uzun yedekleme
// yarıda kalıyordu. Burada bir kez "kalıcı oturum" alınır; sonraki yenilemeler
// Lexora sunucusu (claude-worker, /g/*) üzerinden düz bir istekle yapılır.
// - Yenileme anahtarı yalnız bu cihazda durur: localStorage['lexora-grt'].
//   Yedeğe, depoya ya da Drive'a ASLA yazılmaz (AGENTS.md: anahtarlar cihazda kalır).
// - Her bölüm kendi izniyle (scope) dar bir anahtar ister; davranışları değişmez.
// - Sunucu hazır değilse ya da kalıcı oturum yoksa eski pencere yolu aynen çalışır.
const lxG=(()=>{
 const SRV='https://lexora.askarhanifi.workers.dev/g/',RT='lexora-grt',CID='lexora-gclient',SRVOK='lexora-gsrv';
 const SCOPES=['https://www.googleapis.com/auth/drive.appdata','https://www.googleapis.com/auth/drive.file','https://www.googleapis.com/auth/drive.readonly'];
 const read=()=>{try{const o=JSON.parse(localStorage.getItem(RT)||'null');return o&&o.rt&&o.cid===localStorage.getItem(CID)?o:null}catch(e){return null}};
 // Sunucu bu oturumda kod çeviremediyse (ör. yanlış gizli anahtar) teklif edilmez; eski pencere yolu çalışmaya devam eder.
 const BAD='lexora-gsrv-bad';
 const ready=()=>localStorage.getItem(SRVOK)==='1'&&!(()=>{try{return sessionStorage.getItem(BAD)==='1'}catch(e){return false}})();
 const has=scope=>{const o=read();return !!(o&&(!scope||(o.scopes||[]).includes(scope)))};
 const info=()=>{const o=read();return o?{email:o.email||'',scopes:o.scopes||[],at:o.at||0}:null};
 const forget=()=>localStorage.removeItem(RT);
 const net=()=>new Error('Ağ hatası. Google oturumu yenilenemedi.');
 async function post(path,body){
  let r;
  try{r=await fetch(SRV+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),cache:'no-store',signal:globalThis.AbortSignal?.timeout?.(30000)})}catch(e){throw net()}
  let j={};try{j=await r.json()}catch(e){}
  return {st:r.status,j}
 }
 // Sunucudan dar izinli, 1 saatlik yeni Drive anahtarı. Aynı izin için tek istek.
 const flying=new Map();
 function fresh(scope){
  if(flying.has(scope))return flying.get(scope);
  const p=(async()=>{
   const o=read();if(!o||!(o.scopes||[]).includes(scope))throw new Error('GIRIS');
   const {st,j}=await post('refresh',{client_id:o.cid,refresh_token:o.rt,scope});
   if(st===200&&j.access_token)return {tok:j.access_token,exp:Date.now()+(Number(j.expires_in)||3600)*1000};
   if(st===503)localStorage.removeItem(SRVOK);
   if(j.error==='invalid_grant'){const c=read();if(c&&c.rt===o.rt)forget();throw new Error('GIRIS')} // izin geri alınmış / süresi dolmuş
   if(j.error==='invalid_scope'){const c=read();if(c&&c.rt===o.rt){c.scopes=(c.scopes||[]).filter(s=>s!==scope);localStorage.setItem(RT,JSON.stringify(c))}throw new Error('GIRIS')}
   if(st===503||st===403||st===404)throw new Error('GIRIS');
   throw net()
  })().finally(()=>flying.delete(scope));
  flying.set(scope,p);return p
 }
 // Bölümlerin ortak yolu: kendi anahtar kaydına ({tok,exp}) yazar, anahtarı döndürür.
 async function token(scope,key){const t=await fresh(scope);localStorage.setItem(key,JSON.stringify(t));return t.tok}
 let lastProbe=0;
 async function probe(force){
  if(!force&&Date.now()-lastProbe<60000)return ready();
  lastProbe=Date.now();
  try{const r=await fetch(SRV+'status',{cache:'no-store',signal:globalThis.AbortSignal?.timeout?.(10000)});if(r.ok){const j=await r.json();if(j&&j.ok)localStorage.setItem(SRVOK,'1');else localStorage.removeItem(SRVOK)}}catch(e){}
  return ready()
 }
 const gsi=()=>window.google&&google.accounts&&google.accounts.oauth2?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=ok;s.onerror=()=>no(new Error('Google girişi yüklenemedi (internet?)'));document.head.append(s)});
 async function emailOf(tok){
  try{const r=await fetch('https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)',{headers:{Authorization:'Bearer '+tok},cache:'no-store',signal:globalThis.AbortSignal?.timeout?.(8000)});if(r.ok)return (await r.json()).user?.emailAddress||''}catch(e){}
  return ''
 }
 // Bir kez, dokunuşla: Google izin penceresi → kod → sunucuda kalıcı oturuma çevrilir.
 // oldTok: o an geçerli eşitleme anahtarı (varsa). Başka bir Google hesabı seçilirse
 // kalıcı oturum KURULMAZ; eşitleme yanlış hesabın yedeğine yazmasın.
 let connecting=null;
 function connect(oldTok){
  if(connecting)return connecting;
  connecting=(async()=>{
   const cid=localStorage.getItem(CID);if(!cid)throw new Error('Önce Veri Merkezi’nde Google Drive bağlantısını kur.');
   const before=oldTok?emailOf(oldTok):Promise.resolve('');
   await gsi();
   const prev=(()=>{try{return JSON.parse(localStorage.getItem(RT)||'null')?.email||localStorage.getItem('lexora-konuk-hesap')||''}catch(e){return ''}})();
   const code=await new Promise((ok,no)=>{
    let done=false;const fin=(f,v)=>{if(done)return;done=true;clearTimeout(to);f(v)},to=setTimeout(()=>fin(no,new Error('Google girişi yanıt vermedi.')),180000);
    const cl=google.accounts.oauth2.initCodeClient({client_id:cid,scope:SCOPES.join(' '),ux_mode:'popup',...(prev?{login_hint:prev}:{}),
     callback:r=>r&&r.code&&!r.error?fin(ok,r.code):fin(no,new Error(r&&r.error==='access_denied'?'Google izni verilmedi.':(r&&(r.error_description||r.error))||'Google izni alınamadı.')),
     error_callback:e=>fin(no,new Error('Giriş penceresi açılamadı veya iptal edildi ('+(e&&e.type||e)+')'))});
    cl.requestCode()
   });
   const {st,j}=await post('exchange',{client_id:cid,code});
   if(st===503){localStorage.removeItem(SRVOK);throw new Error('Sunucuda Google ayarı eksik (GOOGLE_CLIENT_SECRET).')}
   if(st!==200||!j.access_token){try{sessionStorage.setItem(BAD,'1')}catch(e){}}
   if(st!==200||!j.access_token)throw new Error('Kalıcı oturum kurulamadı: '+(j.error_description||j.error||(j.error&&j.error.message)||('sunucu '+st)));
   if(!j.refresh_token)throw new Error('Google kalıcı oturum vermedi. myaccount.google.com/permissions sayfasında Lexora iznini kaldırıp yeniden dene.');
   const granted=String(j.scope||'').split(/\s+/).filter(s=>SCOPES.includes(s));
   if(!granted.includes(SCOPES[0]))throw new Error('Eşitleme izni işaretlenmedi. Yeniden deneyip tüm kutuları işaretle.');
   const [was,now]=await Promise.all([before,emailOf(j.access_token)]);
   if(was&&now&&was!==now)throw new Error('Farklı bir Google hesabı seçildi ('+now+'). Yedeğin '+was+' hesabında; o hesabı seç.');
   if(typeof lxGuest==='function'&&lxGuest())lxGuest.lock(now);/* v1063: konuk cihazı ilk bağlandığı hesaba kilitlidir */
   localStorage.setItem(RT,JSON.stringify({rt:j.refresh_token,cid,scopes:granted,email:now||was||'',at:Date.now()}));
   return {email:now||was||'',scopes:granted}
  })().finally(()=>{connecting=null});
  return connecting
 }
 if(typeof window!=='undefined'&&typeof document!=='undefined')setTimeout(()=>{if(localStorage.getItem(CID))probe(true)},2500);
 // Arka plan yükleyicisine (drive-up.js, service worker) verilir: ekran kapalıyken kendi yeniler. İş bitince silinir.
 const job=scope=>{const o=read();return o&&(o.scopes||[]).includes(scope)?{url:SRV+'refresh',cid:o.cid,rt:o.rt,scope}:null};
 return {SRV,SCOPES,ready,has,info,fresh,token,probe,connect,forget,job,warm:gsi}
})();
