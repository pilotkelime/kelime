// Tam yedek: kelimeler, ilerleme, dersler ve resimler tek .zip dosyasında.
async function allImgs(){const db=await idb();return new Promise((ok,no)=>{const out=[],r=db.transaction('i').objectStore('i').openCursor();
 r.onsuccess=()=>{const c=r.result;if(c){if(!String(c.key).startsWith('t:'))out.push([c.key,c.value]);c.continue()}else ok(out)};r.onerror=()=>no(r.error)})}
const ymd=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'_'+p(d.getHours())+'-'+p(d.getMinutes())};
const PART=40*1048576;
// Keep the original ZIP format. Snapshot references once and build one part at a time.
async function zipSnapshot(){
 if(typeof JSZip==='undefined')throw Error('ZIP bileşeni yüklenemedi. İnternete bağlanıp tekrar dene.');
 const imgs=await allImgs(),groups=[[]],at=Date.now(),id=at+'-'+Math.random().toString(36).slice(2);
 let size=0;
 for(const pair of imgs){
  const bytes=pair[1].size;
  if(!Number.isFinite(bytes))throw Error('Okunamayan bir resim var. Yedek hazırlanamadı.');
  if(size+bytes>PART&&groups.at(-1).length){groups.push([]);size=0}
  groups.at(-1).push(pair);size+=bytes;
 }
 const total=groups.length,stamp=ymd(),data=new Blob([JSON.stringify({app:'kelime-atolyesi',v:2,at,parts:total,data:D})]);
 return {groups,at,id,stamp,data,total,images:imgs.length,words:Object.keys(D.words).length};
}
const lxZip=(()=>{
 const scope='https://www.googleapis.com/auth/drive.file';
 let plan=null,ready=null,index=0,busy=false,mode='',msg='',stop=false,loading=null;
 let job=null,link='',finished=false,dispatching=false,lastWake=0;
 const epoch=()=>localStorage.getItem('lexora-restore-epoch')||'';
 const sessionKey='lx-drive-tab-grant';
 // A short-lived grant survives reload only in this tab. No refresh tokens.
 let grant;
 function remember(value){
  grant=value;
  try{if(value)sessionStorage.setItem(sessionKey,JSON.stringify(value));else sessionStorage.removeItem(sessionKey)}catch(_){}
 }
 function access(id){
  try{grant=grant||JSON.parse(sessionStorage.getItem(sessionKey))}catch(_){}
  if(grant?.until>Date.now()+30000&&grant.cid===localStorage.getItem('lexora-gclient')&&grant.id===id)return grant.token;
  remember(null);return ''
 }
 const el=id=>document.getElementById('lz-'+id);
 function say(s){msg=s;const node=el('status');if(node)node.textContent=s}
 function paint(){
  if(!el('status'))return;
  say(msg);
  const btn=(id,label,hide=false,disabled=busy)=>{
   const b=el(id);if(!b)return;b.hidden=hide;b.disabled=disabled;
   if(label)b.querySelector('span').textContent=label;
  };
  const active=job?.state==='active';
  // v809: Yedek kendi kartında; düğmesi her zaman görünür (biten yedekten sonra yerini "Yeni yedek" alır).
  // v868: ana yedek hızlı olandır (lxQuick). Resimli tam ZIP yalnız seçenekler açılınca ya da yarım kalmış bir iş varken görünür.
  const zp=document.getElementById('lx-data-zip');
  btn('drive',active?'Yükleniyor…':job?'Yedeğe devam et':'Resimlerle tam ZIP’i Drive’a yükle',finished||(!job&&!!document.getElementById('lxQbGo')&&(!zp||zp.hidden)),busy||active);
  const hint=el('drive')?.querySelector('small');
  if(hint)hint.textContent=job&&!finished?(job.total?job.next+'/'+job.total+' ZIP doğrulandı':active?'Hazırlanıyor…':'Hazırlık durdu'):'Kelimeler, dersler, ilerleme ve resimler';
  btn('pause',stop?'Durduruluyor…':'Duraklat',!active,stop);
  btn('share',ready?'Şimdi paylaş':'Paylaş',finished);
  btn('download',ready?'Parçayı indir':'İndir',finished);
  btn('reset','Yeni yedek',active||(!plan&&!job&&!finished),busy||active);
  const toggle=el('options');
  toggle.hidden=!!job;
  if(job)document.getElementById('lx-data-zip').hidden=true;
  toggle.setAttribute('aria-expanded',String(!document.getElementById('lx-data-zip').hidden));
  const pick=el('part');pick.disabled=busy;pick.hidden=!plan||plan.total<2;
  if(!pick.hidden){
   if(pick.options.length!==plan.total){
    pick.replaceChildren();
    for(let j=0;j<plan.total;j++)pick.add(new Option('Parça '+(j+1)+' / '+plan.total,j));
   }
   pick.value=String(index);
  }
  const a=el('link');const has=link||(D.lastBackup&&localStorage.getItem('lexora-gclient'));a.hidden=!has;if(has)a.href=link||lxBackupHref();else a.removeAttribute('href');
  el('info').textContent=plan?plan.words+' kelime · '+plan.images+' resim · '+plan.total+' ZIP':'';
 }
 async function reset(){
  if(busy||job?.state==='active')return;
  if(job&&!finished&&!confirm('Bekleyen yedeğin devam bilgisi silinecek. Drive’daki parçalar korunur. Yeni yedek başlatılsın mı?'))return;
  if(job&&!(await lxTransfer.clear(job.id)))return refresh();
  remember(null);job=plan=ready=null;link='';index=0;stop=finished=false;say('');paint()
 }
 async function run(kind,fn){
  if(busy)return;
  busy=true;mode=kind;stop=false;paint();
  try{await fn()}catch(e){
   const prefix=e.name==='QuotaExceededError'?'Yerel yedek için yeterli boş alan yok. ':'';
   say(prefix+(e.message||'İşlem tamamlanamadı.'));
  }finally{busy=false;mode='';paint()}
 }
 async function snapshot(){
  if(plan)return;
  say('Veriler ve resimler okunuyor…');
  plan=await (window.lxRepairGuard?window.lxRepairGuard(zipSnapshot):zipSnapshot());
  paint();
 }
 async function prepare(){
  await snapshot();
  ready=await zipFile(plan,index,say);
  const size=(ready.size/1048576).toFixed(1);
  say('Parça '+(index+1)+'/'+plan.total+' hazır ('+size+' MB). “Şimdi paylaş”a dokun veya indir.');
 }
 function choose(i){
  if(busy||!plan||!Number.isInteger(i)||i<0||i>=plan.total)return;
  index=i;ready=null;return run('prepare',prepare);
 }
 function share(){
  if(busy)return;
  if(!ready)return run('prepare',prepare);
  // No await, timer, token request or ZIP work between the tap and navigator.share.
  const payload={files:[ready],title:'Lexora yedek'};
  return run('share',async()=>{
   try{
    if(!navigator.share||(navigator.canShare&&!navigator.canShare(payload)))throw Error();
    await navigator.share(payload);
    say('Parça '+(index+1)+'/'+plan.total+' paylaşım uygulamasına iletildi. Kaydı hedefte kontrol et.'+
     (plan.total>1?' Diğer parçaları da tek tek seçip paylaş.':''));
   }catch(e){say(e.name==='AbortError'?'Paylaşım iptal edildi. Dosya hazır.':'Bu ZIP paylaşılamadı. Parçayı indir veya Yedek al’ı kullan.')}
  });
 }
 function download(file){
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
 }
 function local(){
  return run('download',async()=>{
   if(ready){download(ready);say('Parça '+(index+1)+' için indirme isteği gönderildi. İndirilenler’i kontrol et.');return}
   await snapshot();
   for(let i=0;i<plan.total;i++){
    const file=await zipFile(plan,i,say);download(file);
    if(i+1<plan.total)await new Promise(ok=>setTimeout(ok,800));
   }
   say(plan.total+' ZIP için indirme başlatıldı. İndirilenler’i kontrol et. Eksik parçaları listeden seçebilirsin.');
  });
 }

 // A visible backup belongs to the account chosen now. Never use or save the sync token.
 const gis=()=>window.google?.accounts?.oauth2;
 function preload(){
  if(gis()||loading||!localStorage.getItem('lexora-gclient'))return;
  const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';
  loading=new Promise(ok=>{s.onload=()=>ok(!!gis());s.onerror=()=>ok(false)});
  document.head.append(s);loading.then(()=>{loading=null});
 }
 const hintKey='lexora-zip-account';
 function account(){
  try{const v=JSON.parse(localStorage.getItem(hintKey));return v?.cid===localStorage.getItem('lexora-gclient')?v.email||'':''}catch(_){return ''}
 }
 function forget(){
  remember(null);localStorage.removeItem(hintKey);lxTransfer.drop()
 }
 function changeAccount(){
  if(busy||job?.state==='active'){say('Hesabı değiştirmeden önce yedeği duraklat.');return}
  forget();sessionStorage.setItem('lx-zip-choose','1');
  const label=document.getElementById('lz-account');
  if(label)label.textContent='Sonraki yedeklemede hesap seçilecek.'
 }
 async function identify(cid,auth,expected){
  // The hint is local to Drive ZIP. Never infer a sync account from it.
  let email='';
  try{
   const r=await fetch('https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)',{
    headers:{Authorization:'Bearer '+auth.token},cache:'no-store',redirect:'error',signal:AbortSignal.timeout(5000)});
   if(r.ok)email=(await r.json()).user?.emailAddress||''
  }catch(_){}
  if(!email)return;
  if(expected&&email!==expected)throw Error('Farklı hesap açıldı. Bağlantı ayarlarından yedek hesabını seç.');
  localStorage.setItem(hintKey,JSON.stringify({cid,email}));
  const label=document.getElementById('lz-account');if(label)label.textContent='ZIP hesabı · '+email
 }
 function login(cid,chooseAccount){
  const select=chooseAccount||sessionStorage.getItem('lx-zip-choose')==='1';
  const hint=select?'':account();
  return new Promise((ok,no)=>{
   const cancel=()=>no(Error('Google bağlantısı açılmadı. Açılır pencereye izin verip yeniden dene.'));
   const client=gis().initTokenClient({client_id:cid,scope,prompt:'',...(hint?{login_hint:hint}:{}),include_granted_scopes:false,
    callback:r=>r.access_token&&!r.error?ok({token:r.access_token,until:Date.now()+1000*(Number(r.expires_in)||3600)}):no(Error('Drive dosya izni alınamadı. Yeniden bağlan veya Paylaş’ı kullan.')),
    error_callback:cancel});
   client.requestAccessToken({prompt:select?'select_account':''});
  }).then(async auth=>{
   await identify(cid,auth,hint);
   sessionStorage.removeItem('lx-zip-choose');
   return auth
  });
 }
 function present(j){
  if(!j&&!job)return;
  job=j||null;finished=j?.state==='done';link=j?.link||'';
  if(j?.state!=='active')stop=false;
  if(finished&&window.booted&&j.epoch===epoch()&&!window.lexoraRestoreStale?.()&&(!D.lastBackup||D.lastBackup<j.at)){
   D.lastBackup=j.at;if(j.link)try{localStorage.setItem(LZ_LINK,j.link)}catch(_){}save();draw2()
  }
  if(!j||finished||j.authError)remember(null);
  awake(j?.state==='active');
  say(/Failed to write blobs|IOError/i.test(j?.msg||'')?'Yedek yarım kaldı. “Yedeğe devam et”e dokun.':j?.msg||'');paint()
 }
 // Keep the screen on while a backup is running in front of the user.
 let screen=null,wanted=false;
 async function awake(on){
  wanted=on;
  if(on&&!screen&&!document.hidden){
   try{const l=await navigator.wakeLock?.request('screen');if(!l)return;
    if(!wanted){l.release();return}
    screen=l;l.addEventListener('release',()=>{if(screen===l)screen=null})}catch(_){}
  }else if(!on&&screen){const l=screen;screen=null;try{await l.release()}catch(_){}}
 }
 async function dispatch(j,token){
  lastWake=Date.now();
  // The worker may be restarted at any time. It finds the grant beside the job.
  try{await lxTransfer.keep(j.id,token,grant?.until||Date.now()+3000000)}catch(_){}
  const sw=navigator.serviceWorker?.controller;
  if(sw&&navigator.locks){
   sw.postMessage({type:lxTransfer.name,id:j.id,token});
   return
  }
  await lxTransfer.run(j.id,token,present);
  present(await lxTransfer.read())
 }
 let wakeAgain=false;
 async function refresh(wake=false){
  // A status refresh in flight must not swallow a request to continue.
  if(dispatching){if(wake)wakeAgain=true;return}
  if(busy||!window.booted)return;
  dispatching=true;
  try{
   let j=await lxTransfer.read();
   present(j);
   if(!j||!['active','waiting'].includes(j.state))return;
   let token=access(j.id);
   if(!token&&localStorage.getItem('lexora-gclient')){
    // Reopened app: this tab forgot the grant, the job still has it.
    const g=await lxTransfer.grantFor(j.id).catch(()=>null);
    if(g){remember({token:g.token,until:g.until,cid:localStorage.getItem('lexora-gclient'),id:j.id});token=g.token}
   }
   if(!token||j.epoch!==epoch()||!localStorage.getItem('lexora-gclient')){
    const lock=await navigator.locks?.query();
    if(lock?.held.some(l=>l.name===lxTransfer.name))return;
    present({...j,state:'auth',msg:'Devam etmek için aynı Google hesabını seç.'});return
   }
   if(!wake||!navigator.onLine||Date.now()-lastWake<2000)return;
   if(navigator.locks&&(await navigator.locks.query()).held.some(l=>l.name===lxTransfer.name))return;
   if(j.state==='waiting'){
    j=await lxTransfer.resume(j.id);if(!j)return;
    present(j)
   }
   await dispatch(j,token)
  }catch(e){say('Yedek durumu okunamadı. '+e.message)}
  finally{dispatching=false;if(wakeAgain){wakeAgain=false;setTimeout(()=>refresh(true),60)}}
 }
 if(typeof lxTransfer!=='undefined'){
  const wake=()=>refresh(true);
  if(lxTransfer.channel)lxTransfer.channel.onmessage=()=>refresh();
  window.addEventListener('online',()=>{lastWake=0;wake()});
  window.addEventListener('pageshow',wake);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){wake();awake(wanted)}});
  // The worker finished a short run and wants the next one.
  navigator.serviceWorker?.addEventListener('message',e=>{if(e.data?.type===lxTransfer.name&&e.data.more){lastWake=0;wake()}});
  navigator.serviceWorker?.addEventListener('controllerchange',wake);
  const boot=()=>{if(!window.booted)return setTimeout(boot,400);wake()};
  setTimeout(boot,200);
  setInterval(()=>{if(job&&['active','waiting','auth'].includes(job.state))wake()},12000)
 }
 function drive(){
  if(window.lxDrvOk&&!lxDrvOk()){say(lxDrvNo);return}/* v1159 (E10): boş cihazın yedeği eski tam yedekleri çöpe attırmasın */
  if(busy||finished)return;
  const cid=localStorage.getItem('lexora-gclient');
  if(!cid){say('Önce Google Drive bağlantısını kur veya Paylaş’ı kullan.');return}
  const cachedToken=job&&!job.authError&&job.epoch===epoch()&&access(job.id);
  if(!cachedToken&&!gis()){
   preload();say('Google bağlantısı hazırlanıyor…');
   return run('loader',async()=>say(await loading?'Google hazır. Drive düğmesine tekrar dokun.':'Google yüklenemedi. İnterneti kontrol et veya Paylaş’ı kullan.'));
  }
  return run('drive',async()=>{
   say(cachedToken?'Kayıtlı oturumla devam ediliyor…':'Google Drive bağlantısı kuruluyor…');
   const auth=cachedToken?grant:await login(cid,job?.accountMismatch);
   // Preserve a valid grant even when the local preparation or network fails.
   if(job)remember({...auth,cid,id:job.id});
   let current=await lxTransfer.read();
   if(current){
    if(current.state==='done'){present(current);return}
    current=await lxTransfer.resume(current.id)
   }else{
    say('Yedek sırası cihaza kaydediliyor…');
    // Persist the dictionary before scanning images. The worker can now finish
    // preparing a large collection even if the initiating page goes away.
    const begin=()=>lxTransfer.seed(D,epoch(),ymd(),PART);
    current=await (window.lxRepairGuard?window.lxRepairGuard(begin):begin())
   }
   if(!current){present(await lxTransfer.read());return}
   remember({...auth,cid,id:current.id});
   ready=plan=null;present(current);
   await dispatch(current,auth.token)
  })
 }
 async function pause(){
  if(!job||job.state!=='active')return;
  stop=true;say('Bu işlem bitince duraklatılacak.');paint();
  await lxTransfer.pause(job.id)
 }
 return {drive,share,local,choose,paint,reset,preload,pause,refresh,forget,changeAccount,account};
})();
function backupDownload(){return lxZip.local()}
function backupShare(){return lxZip.share()}

// Independent of rolling daily snapshots; keep the state immediately before a restore.
const RESTORE_RECOVERY='restoreRecovery',RESTORE_RECOVERY_META='restoreRecoveryMeta';
async function restoreRecoveryGet(key=RESTORE_RECOVERY){const db=await dataDb();return new Promise((ok,no)=>{const r=db.transaction('kv').objectStore('kv').get(key);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function restoreKv(write){const db=await dataDb();if(typeof lxGenTx==='function')return lxGenTx(db,write);return new Promise((ok,no)=>{const t=db.transaction('kv','readwrite');t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error);try{write(t.objectStore('kv'))}catch(e){try{t.abort()}catch(_){}no(e)}})}
async function restoreImageGet(k){const db=await idb();return new Promise((ok,no)=>{const r=db.transaction('i').objectStore('i').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function safeRestore(next,images=[],prepare){
 if(!next||!next.words||!Array.isArray(next.texts)||!window.booted||noSave)throw new Error('Veri deposu geri yüklemeye hazır değil.');
 if(typeof window.syncRestoreGuard!=='function')throw new Error('Güvenli geri yükleme hazır değil; uygulamayı yeniden aç.');
 return window.syncRestoreGuard(async()=>{
  const originals=[];for(const [k] of images){const b=await restoreImageGet(k);if(b)originals.push([k,b])}
  while(saving)await new Promise(r=>setTimeout(r,50));
  const beforeDV=DV;
  const at=Date.now();await restoreKv(kv=>{kv.put({at,data:D,images:originals},RESTORE_RECOVERY);kv.put({at},RESTORE_RECOVERY_META)});
  let imageAttempt=false;
  try{
   if(images.length){imageAttempt=true;await putImgs(images)}
   if(prepare)await prepare();
   if(DV!==beforeDV)throw new Error('Geri yükleme sırasında mevcut veri değişti. Tekrar dene.');
   clearTimeout(saveT);saveT=null;while(saving)await new Promise(r=>setTimeout(r,50));
   if(DV!==beforeDV)throw new Error('Geri yükleme sırasında mevcut veri değişti. Tekrar dene.');
   // Commit restored data and invalidate the old sync baseline atomically.
   await restoreKv(kv=>{kv.put(next,'D');kv.delete('sync')});
   D=next;cur=0;save();for(const k in urls)delete urls[k];for(const k in dataUrls)delete dataUrls[k];
  }catch(e){if(imageAttempt&&originals.length){try{await putImgs(originals)}catch(_){throw new Error('Geri yükleme tamamlanmadı; önceki kopya saklandı, resimleri kurtarma kopyasından geri yükle.')}}throw e}
 });
}
async function recoverBeforeRestore(){try{const r=await restoreRecoveryGet();if(!r||!r.data)return;if(!confirm('Son geri yükleme öncesindeki kelime, ders ve değiştirilen resimleri kurtar? Mevcut durum da geri dönüş için saklanır.'))return;await safeRestore(r.data,r.images||[]);go('lib');toast('✅ Önceki veriler kurtarıldı. Drive eşitlemesi duraklatıldı.')}catch(e){toast('Kurtarılamadı: '+e.message)}}
async function backupPick(el){if(window.restoreParts)return window.restoreParts.pick(el);$('#bm').textContent='Yedek hazırlama modülü yüklenmedi. Uygulamayı yeniden aç.'}
async function backupRestore(){if(window.restoreParts)return window.restoreParts.apply()}
function backupAge(){if(!D.lastBackup)return null;return Math.floor((Date.now()-D.lastBackup)/864e5)}
// v345: uyarı yalnız gerçekten korumasızsan çıkar: Drive eşitlemesi açık ve yakın zamanda çalıştıysa veri zaten Drive'da; "Sonra" 3 gün erteler.
function driveFresh(){try{if(localStorage.getItem('lexora-gsync')!=='1'||!localStorage.getItem('lexora-gclient'))return false;const t=+localStorage.getItem('lexora-gsynclast')||0;return Date.now()-t<3*864e5}catch(e){return false}}
function backupSnooze(ev){if(ev)ev.stopPropagation();try{localStorage.setItem('lexora-bak-snooze',String(Date.now()+3*864e5))}catch(e){}const n=document.querySelector('.nag.bak-nag');if(n)n.remove()}
function backupNag(){const n=memo('wcount',()=>Object.keys(D.words).length);if(n<10)return'';const sn=typeof syncNag==='function'?syncNag():'';if(driveFresh())return sn;const a=backupAge();if(a!==null&&a<7)return sn;
 try{if((+localStorage.getItem('lexora-bak-snooze')||0)>Date.now())return sn}catch(e){}
 return sn+`<div class="box nag bak-nag" onclick="go('bak')"><span>💾 ${localStorage.getItem('lexora-gclient')?(a===null?'Henüz hiç yedek almadın.':a+' gündür yedek almadın.')+' Yedek almak için dokun.':'Verilerin yalnızca bu telefonda duruyor. Drive eşitlemesini kurmak için dokun.'}</span><button type="button" class="bak-snooze" onclick="backupSnooze(event)" aria-label="3 gün sonra hatırlat">Sonra</button></div>`}
// v345: günlük otomatik kopya (yalnız telefonun içinde, son 3 gün). Uygulama hatasına/yanlış geri yüklemeye karşı; telefon silinirse korumaz, onun için Drive eşitlemesi ya da zip yedeği gerekir.
const SNAPN=3;
async function snapGet(){try{const db=await dataDb();return await new Promise(ok=>{const r=db.transaction('kv').objectStore('kv').get('autosnap');r.onsuccess=()=>ok(r.result||[]);r.onerror=()=>ok([])})}catch(e){return[]}}
async function snapPut(v){const db=await dataDb();return new Promise((ok,no)=>{const t=db.transaction('kv','readwrite');t.objectStore('kv').put(v,'autosnap');t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)})}
async function autoSnap(force){try{if(!window.booted||typeof D==='undefined'||Object.keys(D.words||{}).length<10)return;const day=new Date().toISOString().slice(0,10),list=await snapGet();if(!force&&list[0]&&list[0].day===day)return;/* v821: günlük kopya parça parça hazırlanır, ekranı dondurmaz; 60 MB'ı aşan sözlükte o gün yeniden denenmez */if(!force&&localStorage.getItem('lexora-snapbig')===day)return;const P=[],wait=()=>new Promise(r=>setTimeout(r,0)),dv=DV,ks=Object.keys(D.words);let n=0;const add=t=>{P.push(t);n+=t.length;return n>60e6};
 const big=()=>{localStorage.setItem('lexora-snapbig',day)};{const c={...D};delete c.words;delete c.texts;const s=JSON.stringify(c);if(add(s.slice(0,-1)+',"words":{'))return big()}
 for(let i=0,f=1;i<ks.length;i+=700){const o={};for(const k of ks.slice(i,i+700))if(D.words[k]!==undefined)o[k]=D.words[k];const s=JSON.stringify(o).slice(1,-1);if(s){if(add((f?'':',')+s))return big();f=0}await wait()}
 add('},"texts":[');const ts=(D.texts||[]).slice();for(let i=0;i<ts.length;i+=40){const s=JSON.stringify(ts.slice(i,i+40)).slice(1,-1);if(s&&add((i?',':'')+s))return big();await wait()}
 P.push(']}');if(dv!==DV&&!force)return;const data=new Blob(P);list.unshift({day,at:Date.now(),words:ks.length,texts:ts.length,data});await snapPut(list.slice(0,SNAPN));return true}catch(e){return false}}
async function snapRestore(i){const list=await snapGet(),s=list[i];if(!s)return;if(!confirm('Telefondaki mevcut veriler '+s.day+' tarihli otomatik kopyayla değişecek. Devam edilsin mi?'))return;try{await safeRestore(JSON.parse(typeof s.data==='string'?s.data:await s.data.text()));go('lib');toast('✅ '+s.day+' tarihli kopya geri yüklendi. Drive eşitlemesi duraklatıldı.')}catch(e){toast('Geri yüklenemedi: '+e.message)}}
async function snapFill(){const el=document.getElementById('asn');if(!el)return;const list=await snapGet(),rec=await restoreRecoveryGet(RESTORE_RECOVERY_META).catch(()=>null);el.innerHTML='<div class="lx-bak-title">Otomatik kopyalar</div><p class="lx-bak-desc">Her gün telefonun içine son 3 günün kopyası kendiliğinden alınır. Yanlışlıkla bir şey bozulursa buradan dönebilirsin. Telefon sıfırlanırsa bu kopyalar da gider; bunun için Drive eşitlemesi ya da zip yedeği gerekir.</p>'+(rec?'<div class="row lx-bak-actions"><span style="flex:1">Geri yükleme öncesi güvenli kopya · '+new Date(rec.at).toLocaleString('tr')+'</span><button type="button" class="lx-btn lx-btn-secondary" onclick="recoverBeforeRestore()">Kurtar</button></div>':'')+(list.length?list.map((s,i)=>`<div class="row lx-bak-actions"><span style="flex:1">${s.day} · ${s.words} kelime, ${s.texts} ders</span><button type="button" class="lx-btn lx-btn-secondary" onclick="snapRestore(${i})">Geri yükle</button></div>`).join(''):'<p class="lx-bak-desc">Henüz kopya yok; bugün ilk kopya birkaç saniye içinde alınır.</p>')}
window.autoSnap=autoSnap;window.snapRestore=snapRestore;
setTimeout(()=>{autoSnap()},9000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')autoSnap()});
function draw2(){const s=$('#bs');if(s)s.innerHTML=backupStatus()}
function backupStatus(){const a=backupAge();if(a===null)return'Henüz yedek alınmadı.';const t=new Date(D.lastBackup).toLocaleString('tr',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});return'Son yedek: '+t+(a===0?' (bugün)':' ('+a+' gün önce)')}
// Data center: presentation only. Existing transfer handlers remain the source of truth.
// v676: açıklamalar ekranda durmaz; küçük (i) noktasına dokununca balon içinde görünür.
function lxI(t){return `<button type="button" class="lx-info" aria-label="Bilgi" data-i="${String(t).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}" onclick="lxInfo(this,event)">i</button>`}
function lxInfo(b,ev){if(ev){ev.preventDefault();ev.stopPropagation()}const old=document.getElementById('lxInfoPop');if(old){const same=old._for===b;old.remove();if(same)return}
 const r=b.getBoundingClientRect(),d=document.createElement('div');d.id='lxInfoPop';d.className='lx-ipop';d.setAttribute('role','tooltip');d._for=b;d.textContent=b.dataset.i||'';/* v1003: [[simgeAdı]] → uygulamanın çizili simgesi; metin önce düz yazı olarak kaçırılır */if(/\[\[\w+\]\]/.test(d.textContent))d.innerHTML=d.innerHTML.replace(/\[\[(\w+)\]\]/g,(m,n)=>typeof lxIcon==='function'?lxIcon(n,'lx-ipi'):'');document.body.appendChild(d);
 const w=Math.min(300,innerWidth-24);d.style.width=w+'px';d.style.left=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2))+'px';const h=d.offsetHeight;d.style.top=(r.bottom+8+h>innerHeight-12?Math.max(12,r.top-8-h):r.bottom+8)+'px';
 const off=e=>{if(e.target===b)return;d.remove();document.removeEventListener('pointerdown',off,true);removeEventListener('scroll',off,true)};setTimeout(()=>{document.addEventListener('pointerdown',off,true);addEventListener('scroll',off,true)},0)}
// v982: dokunulan düğmenin yanında kısa, kendiliğinden kapanan açıklama (bildirimler kart penceresinin arkasında kalıyordu)
function lxTip(b,t){if(!b||!b.isConnected)return;document.getElementById('lxInfoPop')?.remove();const o=b.dataset.i;b.dataset.i=t;lxInfo(b);if(o===undefined)delete b.dataset.i;else b.dataset.i=o;const d=document.getElementById('lxInfoPop');if(!d)return;d.classList.add('tip');d.setAttribute('role','status');d.style.width='max-content';d.style.maxWidth=Math.min(300,innerWidth-24)+'px';const r=b.getBoundingClientRect(),w=d.offsetWidth,h=d.offsetHeight;d.style.left=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2))+'px';d.style.top=(r.bottom+8+h>innerHeight-12?Math.max(12,r.top-8-h):r.bottom+8)+'px';setTimeout(()=>d.remove(),2600)}
// v678: Ekle / Video ekranlarında başlık altındaki açıklama yazıları (i) noktasına taşınır; metinler kaynakta aynen durur.
function lxAddTidy(root){root=root||document.querySelector('.lx-add');if(!root)return;
 root.querySelectorAll('small.lx-add-desc:not([id]):not([role])').forEach(sm=>{const b=sm.previousElementSibling;if(!b||b.tagName!=='B'||sm.closest('details'))return;let t=sm.textContent.trim();
  const nx=sm.nextElementSibling;if(nx&&nx.matches('details.lx-web-note')){const x=nx.querySelector('small');if(x)t+=' '+x.textContent.trim();nx.remove()}
  const h=document.createElement('div');h.className='lx-add-hd';b.replaceWith(h);h.appendChild(b);h.insertAdjacentHTML('beforeend',lxI(t));sm.remove()});
 root.querySelectorAll('details>summary').forEach(su=>{const sm=su.nextElementSibling;if(!sm||su.querySelector('.lx-info'))return;const x=sm.tagName==='SMALL'?sm:(sm.tagName==='P'&&sm.children.length===1&&sm.firstElementChild.tagName==='SMALL'?sm:null);if(!x)return;su.insertAdjacentHTML('beforeend',lxI(x.textContent.trim()));x.remove()})}
function lxDataTile(id,icon,title){return `<button type="button" class="lx-data-tile" aria-expanded="false" aria-controls="${id}" onclick="lxDataOpen('${id}',this)"><span class="lx-crow-ico">${lxIcon(icon)}</span><b>${title}</b></button>`}
function lxDataRow(icon,title,desc,action){return `<button type="button" class="lx-crow lx-data-row" onclick="${action}"><span class="lx-crow-ico">${lxIcon(icon)}</span><span class="lx-crow-tx"><b>${title}</b></span>${lxIcon('chevron','lx-crow-go')}</button>`}
function lxDataHd(title,info){return `<div class="lx-data-hd"><b>${title}</b>${info?lxI(info):''}</div>`}
function lxDataOpen(id,button){const panel=document.getElementById(id);if(!panel)return;const open=panel.hidden;panel.hidden=!open;button.setAttribute('aria-expanded',String(open));if(open){if(id==='lx-data-zip'){lxZip.paint();lxZip.preload();lxZip.refresh()}panel.scrollIntoView({block:'center'})}else if(id==='lx-data-zip')lxZip.paint()}
function lxDataImport(src){go('add');if(typeof lxOpenAddSrc==='function')lxOpenAddSrc(src)}
function lxDataBack(fallback='settings'){if(typeof lxRouteDepth==='number'&&lxRouteDepth>0&&history.state&&history.state.lexoraRoute)history.back();else go(fallback)}
// v809: YEDEK ayrı kart. Eşitleme değişiklikleri sürekli işler; yedek, alındığı andaki tam kopyadır (Drive'da "Lexora Yedekleri" klasörü).
const LZ_LINK='lexora-zip-link';
function lxBackupHref(){return localStorage.getItem(LZ_LINK)||'https://drive.google.com/drive/search?q='+encodeURIComponent('Lexora Yedekleri type:folder')}
function lxBackupBox(){return `<section class="box lx-bak-card lx-drive lx-data-drive lx-data-zipcard" aria-label="Yedek">
    <div class="lx-data-drive-title"><span class="lx-crow-ico">${lxIcon('folder')}</span><div><b>Yedek</b><span id="bs" class="lx-bak-sub">${backupStatus()}</span><span class="lx-bak-sub">Kelimeler ve ilerleme her gün, yeni resimler ve uygulama haftada bir, geç saatte kendiliğinden yedeklenir.</span>${localStorage.getItem('lexora-gclient')&&typeof lxYedek!=='undefined'?`<span class="lx-bak-sub" id="lxYdMsg" role="status">${esc(lxYedek.info())}</span>`:''}</div></div>
    ${lxZipTools()}
  </section>`}
// Share the same ZIP job, progress and resume controls with both delivery methods.
function lxZipTools(){
 setTimeout(()=>{if(document.getElementById('lz-box')){lxZip.paint();lxZip.preload();lxZip.refresh()}},0);
 const quick=localStorage.getItem('lexora-gclient')&&typeof lxQuick!=='undefined';
 return `<div id="lz-box">
    ${quick?`<div id="lxQbMsg" role="status" aria-live="polite"${lxQuick.err()?'':' hidden'}>${esc(lxQuick.err())}</div>
    <button type="button" id="lxQbGo" class="lx-btn lx-btn-secondary" onclick="lxQuick.now()">${lxIcon('cloud')}<span>Yedek al</span><small>Beklemeden şimdi al</small></button>${typeof lxYedek!=='undefined'&&!(typeof lxGuest==='function'&&lxGuest())?`<button type="button" id="lxAyGo" class="lx-btn lx-btn-secondary" onclick="lxYedek.monthly(true)">${lxIcon('cloud')}<span>Aylık tam kopyayı şimdi al</span><small>Ortak depo ve son yedek, ayrı klasöre</small></button><div id="lxAyMsg" class="lx-bak-sub" role="status" aria-live="polite">${esc(lxYedek.ayInfo())}</div>`:''}`:''}
    <div id="lz-info"></div>
    <div id="lz-status" role="status" aria-live="polite"></div>
    ${localStorage.getItem('lexora-gclient')?`<button type="button" id="lz-drive" class="lx-btn lx-btn-secondary" onclick="lxZip.drive()">${lxIcon('cloud')}<span>Resimlerle tam ZIP’i Drive’a yükle</span><small>Kelimeler, dersler, ilerleme ve resimler</small></button>`:''}
    <button type="button" class="lx-btn lx-btn-secondary" id="lz-pause" onclick="lxZip.pause()" hidden><span>Duraklat</span></button>
    <a id="lz-link" style="box-sizing:border-box" class="lx-btn lx-btn-secondary" target="_blank" rel="noopener noreferrer" hidden>${lxIcon('folder')}Yedeği Drive’da aç</a>
    <button type="button" id="lz-reset" class="lx-btn lx-btn-secondary" onclick="lxZip.reset()" hidden><span>Yeni yedek</span></button>
    <button type="button" id="lz-options" aria-expanded="false" aria-controls="lx-data-zip" onclick="lxDataOpen('lx-data-zip',this)">
      ${lxIcon('download')}<span>Resimlerle tam kopya (ZIP)</span>${lxIcon('down')}
    </button>
    <section id="lx-data-zip" hidden aria-label="Tam yedek al">
      <small>Kelimeler, dersler, ilerleme ve resimler bir veya daha fazla ZIP dosyasına kaydedilir.</small>
      <select id="lz-part" aria-label="ZIP parçası" onchange="lxZip.choose(Number(this.value))" hidden></select>
      <div class="lx-pair">
        <button type="button" id="lz-download" class="lx-btn lx-btn-secondary" onclick="backupDownload()">${lxIcon('download')}<span>İndir</span></button>
        <button type="button" id="lz-share" class="lx-btn lx-btn-secondary" onclick="backupShare()">${lxIcon('external')}<span>Paylaş</span></button>
      </div>
    </section>
  </div>`
}
function backupScreen(){return`<div class="lx-bak lx-data lx-data2">
  <div class="phead"><button type="button" onclick="lxDataBack()" aria-label="Geri">${lxIcon('back')}</button><b>Veri Merkezi</b></div>
  ${typeof syncBox==='function'?syncBox():''}
  ${lxBackupBox()}
  ${typeof lxGemDriveBox==='function'?lxGemDriveBox():''}
  ${typeof lxTxt!=='undefined'?lxTxt.box():''}
  <div class="lx-data-grid">
    ${lxDataTile('lx-data-in','download','İçe aktar')}
    ${lxDataTile('lx-data-out','external','Dışa aktar')}
    ${lxDataTile('lx-data-restore','undo','Geri yükle')}
    <button type="button" class="lx-data-tile lx-rep-entry" onclick="go('repair')"><span class="lx-crow-ico">${lxIcon('tools')}</span><b>Kart onarımı</b></button>
  </div>
  ${typeof lxGuest==='function'&&lxGuest()?`<button type="button" class="lx-btn lx-btn-secondary lx-konuk-reset" onclick="lxGuest.resetAsk()">${lxIcon('repeat')}<span>Sıfırla ve baştan başla</span></button>`:''}
  <section id="lx-data-in" class="box lx-data-panel" hidden aria-label="İçe aktar">
    ${lxDataHd('İçe aktar','Anki destesi (.apkg): cihazdan veya Drive’dan; tekrar geçmişi ve medya ile gelir. LingQ: CSV, TSV, TXT. Kelime listesi: dosya veya yapıştırılan metin. Ders: PDF, EPUB, DOCX, TXT, SRT, JSON.')}
    ${lxDataRow('cards','Anki destesi','',"lxDataImport('anki')")}
    ${lxDataRow('table','LingQ kelimeleri','',"lxDataImport('lingq')")}
    ${lxDataRow('clipboard','Kelime listesi','',"lxDataImport('list')")}
    ${lxDataRow('file','Ders dosyası','',"lxDataImport('file')")}
  </section>
  <section id="lx-data-out" class="box lx-data-panel" hidden aria-label="Dışa aktar">
    ${lxDataHd('Dışa aktar','Anki dosyası: deste, tekrar geçmişi, resim ve ses seçenekleriyle .apkg üretir. Kelime listesi: Anki veya Quizlet’e yapıştırılacak düz metin.')}
    ${lxDataRow('cards','Anki dosyası (.apkg)','',"go('export')")}
    <details class="lx-bak-details"><summary>Kelime listesi</summary><div class="lx-bak-details-body">
      <div class="lx-pair"><button type="button" class="lx-btn lx-btn-secondary" onclick="exp()">Oluştur</button><button type="button" class="lx-btn lx-btn-secondary" onclick="navigator.clipboard.writeText($('#b').value).catch(()=>$('#b').select())">Kopyala</button></div>
      <textarea id="b" rows="6" aria-label="Dışa aktarılan kelime listesi"></textarea>
    </div></details>
  </section>
  <section id="lx-data-restore" class="box lx-bak-card lx-data-panel" hidden aria-label="Geri yükle">
    ${lxDataHd('Geri yükle','Drive’dan güncel hâli getir: yeni telefonda ya da veri bozulunca bunu kullan; son eşitlemedeki her şey ve resimler gelir. Eski bir güne dön: yaklaşık son 30 günün yedekleri. Yedek dosyası: tek veya çok parçalı .zip yedeği seç. Tüm parçalar doğrulanmadan mevcut veriler değiştirilmez; parçaları tek tek veya gruplar hâlinde seçebilirsin.')}
    ${localStorage.getItem('lexora-gclient')&&typeof lxYedek!=='undefined'?`<button type="button" class="lx-btn lx-btn-primary" id="lxYdGo" onclick="lxYedek.restoreAll(this)">${lxIcon('cloud')}<span>Drive’dan güncel hâli getir</span></button><div id="lxYdRs" class="lx-bak-msg" role="status" aria-live="polite" hidden></div>`:''}
    ${localStorage.getItem('lexora-gclient')&&typeof lxQuick!=='undefined'?`<button type="button" class="lx-btn lx-btn-secondary" onclick="lxQuick.list(this)">${lxIcon('cloud')}<span>Eski bir güne dön</span></button><div id="lxQbList" class="lx-bak-msg" aria-live="polite"></div>`:''}
    <label class="lx-file-btn"><span class="lx-btn-ico" aria-hidden="true">${lxIcon('download')}</span><span class="lx-file-copy"><b>Yedek dosyası seç</b></span><input type="file" multiple accept=".zip,application/zip" onchange="backupPick(this)"></label>
    <div id="restoreStage" class="lx-bak-msg" aria-live="polite"></div>${(setTimeout(()=>window.restoreParts&&window.restoreParts.status(),80),'')}
  </section>
  <div id="bm" class="lx-bak-msg" aria-live="polite"></div>
  <details class="box lx-bak-details lx-data-safety"><summary><span class="lx-crow-ico">${lxIcon('clock')}</span><span class="lx-crow-tx"><b>Otomatik güvenlik kopyaları</b></span></summary><div id="asn" class="lx-bak-details-body"></div>${(setTimeout(snapFill,60),'')}</details>
</div>`}

// Portable, read-only card review data. Never open the media store or serialize D.
function lxReviewText(value){
 return String(value??'').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'')
  .replace(/<img\b[^>]*>|\[sound:[^\]]*\]/gi,'').replace(/data:(?:image|audio|video)\/[^\s"'<>]+/gi,'')
  .replace(/<br\b[^>]*>|<\/div>|<\/p>/gi,'\n')
  .replace(/<([^>]+)>/g,(_,tag)=>/^(?:b|strong)(?:\s|$)/i.test(tag)?'<b>':/^\/(?:b|strong)$/i.test(tag)?'</b>':'')
  .replace(/[ \t]+/g,' ').replace(/\n+/g,'\n').trim()
}
function lxReviewRow(key,w,models){
 const row={key,rev:lxRevision(w),word:lxReviewText(w.w),status:w.s};
 for(const name of ['tr','en','ex','extr','ar','pos','hint','category','cefr','aiPrompt','of','lem']){
  if(w[name])row[name]=lxReviewText(w[name])
 }
 if(w.sn)row.sn=w.sn;
 if(w.alt)row.alt=Object.fromEntries(Object.entries(w.alt).map(([i,x])=>[i,lxReviewText(x)]));
 const freq=String(w.tags||'').match(/Siklik::([123])/i);
 if(freq)row.freq=+freq[1];
 if(Array.isArray(w.aiSenses))row.senses=w.aiSenses.map(x=>[x?.ex,x?.tr,x?.img].map(lxReviewText));
 row.imageCount=w.imgs?.length||(w.img?1:0);
 const names=models?.[w.note?.mid]?.flds;
 if(w.note&&Array.isArray(w.note.f)){
  row.fields=w.note.f.flatMap((v,i)=>{
   const name=names?.[i]||String(i);
   if(/^(resim|image|picture|audio|ses|media)$/i.test(name))return [];
   return [[name,lxReviewText(v)]]
  })
 }
 return row
}
async function lxReviewFile(data,say,compress=typeof CompressionStream==='function'){
 const words=data.words||{},keys=Object.keys(words),total=keys.length;
 if(!total)throw new Error('Bu cihazda kelime bulunamadı.');
 const encoder=new TextEncoder(),chunks=[];
 const stream=compress?new CompressionStream('gzip'):null;
 const writer=stream?.writable.getWriter(),result=stream?new Response(stream.readable).blob():null;
 const push=async str=>{const buf=encoder.encode(str);if(writer)await writer.write(buf);else chunks.push(buf)};
 try{
  await push('{"format":"lexora-card-review-v1","count":'+total+',"cards":[');
  for(let start=0;start<total;start+=150){
   const rows=keys.slice(start,start+150).map(k=>JSON.stringify(lxReviewRow(k,words[k],data.models)));
   await push((start?',':'')+rows.join(','));
   say(Math.min(total,start+rows.length),total);
   await new Promise(resolve=>setTimeout(resolve,0))
  }
  await push(']}');
  if(writer)await writer.close();
  const blob=stream?await result:new Blob(chunks,{type:'application/json'});
  return {blob,total,name:'lexora-kartlar-'+ymd()+'.json'+(stream?'.gz':'')}
 }catch(e){if(writer){await writer.abort().catch(()=>{});await result.catch(()=>{})}throw e}
}
let lxReviewUrl;
async function lxReviewDownload(button){
 const out=document.getElementById('lxReviewStatus');
 if(!out||button.disabled)return;
 button.disabled=true;
 if(lxReviewUrl){URL.revokeObjectURL(lxReviewUrl);lxReviewUrl=null}
 out.textContent='Kartlar hazırlanıyor…';
 try{
  const {blob,total,name}=await lxReviewFile(D,(n,t)=>{out.textContent=n.toLocaleString('tr-TR')+' / '+t.toLocaleString('tr-TR')+' kayıt hazırlandı.'});
  if(!out.isConnected)return;
  const file=new File([blob],name,{type:name.endsWith('.gz')?'application/gzip':'application/json'});
  const link=document.createElement('a');
  lxReviewUrl=URL.createObjectURL(file);link.href=lxReviewUrl;link.download=name;
  link.textContent='Kart dosyasını indir';link.className='lx-btn lx-btn-primary';
  link.style.cssText='display:flex;min-height:48px;align-items:center;justify-content:center;margin:8px 0;text-decoration:none';
  out.textContent=total.toLocaleString('tr-TR')+' kayıt hazır · '+(blob.size/1048576).toFixed(1)+' MB · '+name;
  out.append(link);
  let shareable=false;try{shareable=navigator.share&&navigator.canShare?.({files:[file]})}catch{}
  if(shareable){
   const share=document.createElement('button');share.type='button';share.textContent='Dosyayı paylaş';share.className='lx-btn lx-btn-secondary';
   share.onclick=async()=>{try{await navigator.share({files:[file],title:'Lexora kartları'})}catch(e){if(e.name!=='AbortError')toast('Paylaşım açılamadı. Kart dosyasını indir düğmesini kullan.')}};
   out.append(share)
  }
 }catch(e){out.textContent='Kart dosyası hazırlanamadı. '+e.message}
 finally{button.disabled=false}
}

// Sparse text recovery. Media and scheduling are never patch targets.
const lxUndoKey='lx-card-repair-undo-v1';
// Only aggregate SHA-256 checksums of the six existing source packs.
// Never accept a positional ID as proof of identity.
const lxGChecks=[
'73fe49a9c0dc46be7b7adbcb336be7ddc6f19797e43465a73b8bc826d8361b51',
'22d913ef8b39d958db07d0ccb84083eeee533d7f745563dd1c29cb9e22a15c74',
'b15baa2521b059cd8876dc99e7e402b0288bd0f264f90cdeabdaa3344332c5e9',
'dd5c59872b643ec7964f274cc30ea08dc4712ad1d5e9f98f5af6a06fcbb96572',
'509911d3ef977d37d25dece61fa3418061b2e5bff23b147e8b94388325415388',
'481e1252411494e8a360347889459e9b55b14e7e8d8be498ac9321056f1d5709'
];
async function lxGHash(pairs){
 const raw=JSON.stringify([...pairs].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0));
 const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));
 return Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('')
}
function lxGSource(w){return lxReviewText(w?.ex).split(' / ')[0]}
async function lxGeminiRows(data,input,source){
 const answers=new Map(),refs=new Map(),pairs=[];
 const fail=()=>{throw Error('Gemini yanıtında geçersiz veya tekrarlanan kimlik, satır ya da çeviri var. Hiçbir kart değişmedi.')};
 if(!input.length||input.length>2200)fail();
 for(const row of input){
  if(!Array.isArray(row)||row.length!==2)fail();
  const [id,t]=row;
  if(typeof id!=='string'||!/^E\d{5}-1$/.test(id)||answers.has(id))fail();
  if(t!==null&&(typeof t!=='string'||!t.trim()||t.length>2000||/[<>\x00-\x1f]|\s\/\s/.test(t)))fail();
  answers.set(id,t?.trim())
 }
 const keys=Object.keys(data.words);
 if(source){
  if(source.size>4*1024*1024)fail();
  for(const line of (await source.text()).split(/\r?\n/)){
   if(line.trim().startsWith('["E'))pairs.push(JSON.parse(line))
  }
 }else{
  for(const id of answers.keys()){
   const key=keys[Number(id.slice(1,6))-1],w=data.words[key];
   const src=lxGSource(w);
   refs.set(id,{key,src,rev:w?lxRevision(w):null});
   pairs.push([id,src])
  }
 }
 const pack=pairs.length===2200?lxGChecks.indexOf(await lxGHash(pairs)):-1;
 if(pack<0)throw Error(source?'Kaynak dosya doğrulanamadı. Hiçbir kart değişmedi.':'Paket eksik veya kart sırası ya da örnekler değişmiş. Gemini JSON ile ona gönderdiğin orijinal G01–G06 TXT dosyasını birlikte seç. Hiçbir kart değişmedi.');
 if(source){
  const byText=new Map(),original=new Map(pairs);
  for(const key of keys){
   if(!key.startsWith('en:'))continue;
   const w=data.words[key];if(w.of||w.sn)continue;
   const s=lxGSource(w);if(s)byText.set(s,byText.has(s)?null:key)
  }
  for(const id of answers.keys()){
   if(!original.has(id))throw Error('JSON ile TXT farklı paketlere ait.');
   const src=original.get(id),key=byText.get(src);
   if(key)refs.set(id,{key,src,rev:lxRevision(data.words[key])})
  }
 }
 const rows=[],used=new Set();
 rows.same=0;rows.filled=0;
 for(const [id,tr] of answers){
  const ref=refs.get(id);if(!ref||!tr||/^(?:null|x|-)$/i.test(tr))continue;
  const {key,src,rev}=ref,w=data.words[key];
  if(w&&src&&lxGSource(w)===src&&String(w.extr||'').trim()){
   if(String(w.extr).trim()===tr)rows.same++;else rows.filled++;
   continue
  }
  if(!key?.startsWith('en:')||!w||w.of||w.sn||used.has(key)||!src||lxGSource(w)!==src||lxRevision(w)!==rev||String(w.extr||'').trim()||tr===src)continue;
  used.add(key);
  rows.push({key,word:lxReviewText(w.w),rev,tx:[[src,tr]]})
 }
 rows.gemini='G0'+(pack+1);rows.total=answers.size;
 return rows
}
// Match the original word, gloss and example. Earlier translation and synonym
// imports can legitimately change the revision without changing this context.
async function lxReadTags(rows,data,fail,progress){
 const seen=new Set(),out=[];
 const pos=/^(Noun|Verb|Adjective|Adverb|Phrase|Phrasal verb|Idiom|Pronoun|Preposition|Conjunction|Interjection|Determiner|Article|Numeral|Auxiliary|Modal verb|Abbreviation|Proper noun)$/;
 for(const r of rows){
  if(!Array.isArray(r)||r.length!==5)fail();
  if(progress&&seen.size%250===0)await progress(seen.size,rows.length);
  const [key,word,tr,ex,fill]=r;
  if(!r.slice(0,4).every(v=>typeof v==='string'&&v.length<=2000)||!word.trim()||!tr.trim()||!/^(en|de):.+/.test(key)||seen.has(key))fail();
  seen.add(key);
  if(!fill||typeof fill!=='object'||Array.isArray(fill)||!Object.keys(fill).length)fail();
  for(const [k,v] of Object.entries(fill)){
   if(k==='freq'&&[1,2,3].includes(v))continue;
   if(typeof v!=='string'||!v.trim()||v.length>240||/[<>\x00-\x1f]/.test(v))fail();
   if(k==='cefr'&&/^[ABC][12]$/.test(v))continue;
   if(k==='pos'&&v.split(' / ').every(p=>pos.test(p)))continue;
   if(k==='hint'&&!/^(null|x|none|-)$/i.test(v.trim()))continue;
   fail()
  }
  const w=data.words[key];
  if(!w||w.of||w.sn||lxReviewText(w.w)!==word||lxReviewText(w.tr)!==tr||lxReviewText(w.ex)!==ex)continue;
  out.push({key,word,rev:lxRevision(w),fill})
 }
 out.tagsOnly=true;out.total=rows.length;
 return out
}
function lxTagDelta(w,v,models){
 const delta={},fields=models?.[w.note?.mid]?.flds,idx=fields?.indexOf('Etiketler')??-1;
 if(w.note&&(!Array.isArray(w.note.f)||w.note.f.length!==fields?.length))return delta;
 const raw=String(w.note?.f[idx]||''),cut=raw.search(/<div\b[^>]*class=["']hint["']/i);
 let head=cut<0?raw:raw.slice(0,cut),tail=cut<0?'':raw.slice(cut);
 const label=lxText(head),type=label.replace(/⭐/g,'').split('·')[0].trim();
 const absent=t=>!t||/^[ABC][12]$/i.test(t);
 if(v.freq&&!/Siklik::/i.test(w.tags||'')&&!label.includes('⭐')){
  delta.tags=[w.tags,['','Siklik::1_Nadir','Siklik::2_Orta','Siklik::3_Cok_sik'][v.freq]].filter(Boolean).join(' ');
  head='⭐'.repeat(v.freq)+' '+head
 }
 if(v.pos&&!lxText(w.pos).replace(/⭐/g,'').trim()&&absent(type)){
  delta.pos=v.pos;
  const stars=head.match(/^[\s⭐]*/)[0],rest=head.slice(stars.length);
  head=stars+esc(v.pos)+(rest&&!/^\s*·/.test(rest)?' · ':'')+rest
 }
 if(v.cefr&&!lxText(w.cefr)&&!(/\b[ABC][12]\b/i.test(label))){
  delta.cefr=v.cefr;head+=' · '+v.cefr
 }
 if(v.hint&&!lxText(w.hint)&&!tail&&!raw.includes('💡')){
  delta.hint=v.hint.trim();tail=hintHtml(esc(delta.hint))
 }
 if(idx>=0&&head+tail!==raw){
  const f=w.note.f.slice();f[idx]=head+tail;delta.note={...w.note,f}
 }
 return delta
}
async function lxParseRepair(file,source,progress){

 if(file.size>24*1024*1024)throw Error('Onarım dosyası çok büyük.');
 const payload=JSON.parse((await file.text()).replace(/^\uFEFF/,''));
 if(Array.isArray(payload))return lxGeminiRows(D,payload,source);
 if(source)throw Error('Lexora onarımı için yalnızca JSON dosyasını seç.');
 const {format,rows,sha256}=payload;
 const fail=()=>{throw Error('Geçerli bir Lexora onarım dosyası seç. Kart dışa aktarımı bu alana yüklenemez.')};
 if(!['lexora-repair-1','lexora-tags-1'].includes(format)||!Array.isArray(rows)||!rows.length||rows.length>100000)fail();
 const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(rows)));
 if(Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('')!==sha256)fail();
 if(format==='lexora-tags-1')return lxReadTags(rows,D,fail,progress);
 const seen=new Set(),text=x=>typeof x==='string'&&x.length<=2000&&!/[<>\x00-\x08]/.test(x);
 for(const r of rows){
  if(!r||!text(r.key)||!/^([a-z]{2}):.+/.test(r.key)||seen.has(r.key)||!Number.isInteger(r.rev)||!text(r.word))fail();
  seen.add(r.key);
  if('tx'in r){
   if(Object.keys(r).some(k=>!['key','word','rev','tx'].includes(k))||!Array.isArray(r.tx)||!r.tx.length||r.tx.length>10||!r.tx.every(a=>Array.isArray(a)&&a.length===2&&a.every(v=>text(v)&&v.trim()&&!/[\r\n]/.test(v))&&!/\s\/\s/.test(a[1])))fail();
   continue
  }
  for(const k of Object.keys(r)){
   if(['key','word','rev'].includes(k))continue;
   if(['tr','en','extr'].includes(k)&&text(r[k])&&r[k].trim())continue;
   if(k==='meta'&&r.meta===true)continue;
   if(k==='ss'&&Array.isArray(r.ss)&&r.ss.length&&r.ss.length<=10&&r.ss.every(p=>Array.isArray(p)&&p.length===2&&p.every(text)&&p[0].trim()))continue;
   fail()
  }
 }
 return rows
}
function lxRepairBold(s,keys){
 const a=keys.map(x=>String(x).trim()).filter(Boolean).sort((a,b)=>b.length-a.length);
 for(const k of a){
  const lower=s.toLowerCase(),needle=k.toLowerCase();
  if(lower.length!==s.length||needle.length!==k.length)continue;
  for(let i=lower.indexOf(needle);i>=0;i=lower.indexOf(needle,i+1)){
   if(/[\p{L}\p{N}]/u.test((s[i-1]||'')+(s[i+k.length]||'')))continue;
   return esc(s.slice(0,i))+'<b>'+esc(s.slice(i,i+k.length))+'</b>'+esc(s.slice(i+k.length))
  }
 }
 return esc(s)
}
// Attach a translation only to its exact source. Preserve the original sentence HTML.
function lxTranslationDelta(w,r,models){
 const delta={},pairs=new Map();
 const plain=s=>lxText(s).replace(/&#39;|&apos;/gi,"'").replace(/&quot;/gi,'"').replace(/\s+/gu,' ').normalize('NFC').trim();
 for(const [src,tr] of r.tx){
  const k=plain(src);
  if(!k||pairs.has(k))return {};
  pairs.set(k,tr.trim())
 }
 const note=w.note,fields=models?.[note?.mid]?.flds;
 if(note&&(!Array.isArray(fields)||!Array.isArray(note.f)||fields.length!==note.f.length))return {};
 const i=fields?.indexOf('Cümle')??-1,raw=note?.f?.[i]||'';
 const blocks=raw.split(/(<b\b[^>]*>\s*\d+[.)]\s*<\/b>)/gi);
 const known=new Map();
 for(let j=0;j<blocks.length;j+=2){
  const m=blocks[j].match(/^([\s\S]*?)<(?:span|div)\b[^>]*(?:display\s*:\s*none|class=["'](?:strz|xtr)["'])[^>]*>([\s\S]*?)<\/(?:span|div)>/i);
  if(!m)continue;
  const src=plain(m[1]).replace(/🇹🇷$/u,'').trim(),tr=plain(m[2]).replace(/^\((.*)\)$/,'$1');
  if(src&&tr)known.set(src,known.has(src)&&known.get(src)!==tr?'':tr)
 }
 const lookup=s=>{
  const tokens=plain(s).split(/\s+\/\s+/);
  if(!tokens.some(k=>pairs.has(k)))return '';
  const parts=tokens.map(k=>known.get(k)||pairs.get(k));
  return parts.every(Boolean)?parts.join(' / '):''
 };
 const first=lookup(w.ex);
 if(first&&!String(w.extr||'').trim())delta.extr=first;
 if(Array.isArray(w.aiSenses)){
  w.aiSenses.forEach((a,i)=>{
   if(!a?.ex||String(a.tr||'').trim())return;
   const tr=lookup(a.ex);
   if(tr){delta.aiSenses??=w.aiSenses.slice();delta.aiSenses[i]={...a,tr}}
  })
 }
 if(!note)return delta;
 if(!raw)return {};
 let changed=false;
 for(let j=0;j<blocks.length;j+=2){
  const part=blocks[j];
  if(/(?:display\s*:\s*none|\b(?:strz|xtr)\b|<img\b|\[sound:)/i.test(part))continue;
  const tr=lookup(part);
  if(!tr)continue;
  const suffix=part.match(/(?:\s*<\/?(?:div|p|li|br)\b[^>]*>\s*)*$/i)[0];
  const html=' <span '+TOG+'>🇹🇷</span><span style="display:none">'+esc(tr)+'</span>';
  blocks[j]=part.slice(0,part.length-suffix.length)+html+suffix;changed=true
 }
 if(changed){const f=note.f.slice();f[i]=blocks.join('');delta.note={...note,f}}
 return delta
}
function lxRepairDelta(w,r,models){
 if(r.fill)return lxTagDelta(w,r.fill,models);
 if(r.tx)return lxTranslationDelta(w,r,models);
 const delta={},fields=models?.[w.note?.mid]?.flds,raw=w.note?.f;
 const split=s=>String(s||'').split(/\s+\/\s+|\n/);
 const render=a=>a.length===1?a[0]:a.map((s,i)=>NUM(i,s)).join('');
 const put=(name,value,blank)=>{
  if(!value||!Array.isArray(fields)||!Array.isArray(raw)||fields.length!==raw.length)return false;
  const i=fields.indexOf(name);
  if(i<0||/<(?:img|audio|video|svg)\b|\[sound:/i.test(raw[i])||!blank.test(lxText(raw[i])))return false;
  if(!delta.note)delta.note={...w.note,f:raw.slice()};
  delta.note.f[i]=value;return true
 };
 for(const k of ['tr','en','extr'])if(r[k]&&!String(w[k]||'').trim())delta[k]=r[k];
 for(const [k,name] of [['tr','Türkçe'],['en','İngilizce']]){
  if(delta[k])put(name,render(split(delta[k]).map(esc)),/^$/)
 }
 if(r.ss){
  const means=split(w.tr||delta.tr);
  const lines=r.ss.map(([s,t],i)=>{
   const ex=lxRepairBold(s,[w.w]),tr=lxRepairBold(t,(means[i]||'').split(','));
   return ex+(!tr?'':' <span '+TOG+'>🇹🇷</span><span style="display:none">'+tr+'</span>')
  });
  if(put('Cümle',lines.length===1?'<div>'+lines[0]+'</div>':render(lines),/^(?:\(\s*\)|🇹🇷)?$/)){
   const ai=(w.aiSenses||[]).slice();
   r.ss.forEach(([ex,tr],i)=>{
    const old=ai[i]||{};
    if(!old.ex||lxText(old.ex)===ex)ai[i]={...old,ex:old.ex||ex,tr:old.tr||tr}
   });
   delta.aiSenses=ai
  }
 }
 if(r.meta){
  const stars=String(raw?.[fields?.indexOf('Etiketler')]||'').match(/⭐/g)?.join('')||'';
  const pos=lxText(w.pos),tip=lxText(w.hint);
  if(pos||tip)put('Etiketler',(!pos.includes('⭐')?stars+' ':'')+esc(pos)+(tip?hintHtml(esc(tip)):''),/^[⭐\s]*$/)
 }
 return delta
}
// Built locally, never accepted as a file or applied without preview.
const lxLinkedRepair=Symbol('linked');
function lxLinkedRows(data){
 const rows=[],split=x=>String(x||'').split(' / ').map(s=>s.trim());
 const plain=x=>String(x||'').replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
 for(const key of Object.keys(data.words)){
  const w=data.words[key];
  if(w?.sn!==1||!w.of||key!==w.of+'#1'||!key.startsWith('en:')||w.aiSenses?.length||!w.note?.f||!w.extr||split(w.extr).length!==1)continue;
  const p=data.words[w.of];
  if(!p||p.of||p.sn||p.w!==w.w||w.ex!==p.ex||!p.aiSenses?.length)continue;
  const tr=split(p.tr),n=tr.length,en=split(p.en),own=split(w.tr);
  if(n<2||en.length!==n||own.length!==n||own[0]!==tr[0]||w.en!==en[0]||!en[0]||!tr[0])continue;
  const pair=lxJoinedExamples(p,n)?.[0];
  if(!pair)continue;
  const names=data.models?.[w.note.mid]?.flds,fi=names?.indexOf('Cümle'),ti=names?.indexOf('Türkçe');
  if(!(fi>=0&&ti>=0)||names.length!==w.note.f.length)continue;
  const f=w.note.f.slice(),raw=f[fi],gloss=f[ti];
  if(/<(?:img|audio|video|svg|object|iframe)\b|\[sound:|url\(/i.test(raw+gloss))continue;
  if(plain(raw).replace(/\s*🇹🇷\s*/g,' ')!==plain(w.ex+' '+w.extr))continue;
  const meanings=String(gloss).split(/<b[^>]*>\s*\d+[.)]\s*<\/b>/gi);
  if(meanings.length!==n+1||plain(meanings[0])||own.some((v,i)=>plain(meanings[i+1])!==plain(v)))continue;
  f[ti]=esc(own[0]);
  f[fi]=lxRepairBold(pair.ex,[w.w])+' <span '+TOG+'>🇹🇷</span><span style="display:none">'+lxRepairBold(pair.extr,own[0].split(','))+'</span>';
  rows.push({key,word:lxReviewText(w.w),rev:lxRevision(w),parent:w.of,parentRev:lxRevision(p),
   [lxLinkedRepair]:{...pair,tr:own[0],note:{...w.note,f}}})
 }
 return rows
}
function lxRepairPlan(data,rows,undo){
 const plan=[];
 for(const r of rows){
  const w=data.words[r.key];
  const linked=undo?r.linked===true:!!r[lxLinkedRepair];
  if(!w||(w.of&&!linked)||![1,2].includes(w.s)||lxReviewText(w.w)!==r.word||lxRevision(w)!==r.rev)continue;
  const changes=undo?r.old:r[lxLinkedRepair]||lxRepairDelta(w,r,data.models);
  if(!Object.keys(changes).length)continue;
  const next={...w,...changes,amod:Date.now()};
  for(const k of Object.keys(changes))if(changes[k]===undefined)delete next[k];
  const rev=lxRevision(next);
  if(rev===r.rev)continue;
  const old=Object.fromEntries(Object.keys(changes).map(k=>[k,w[k]]));
  plan.push({key:r.key,next,back:{key:r.key,word:r.word,rev,old,linked}})
 }
 return plan
}
const lxReceiptKey='lx-card-repair-receipt-v1';
let lxRepairBusy=false,lxRepairRead=0;
const lxCount=n=>n.toLocaleString('tr-TR');
function lxRepairNotice(msg){
 const el=document.getElementById('lxRepairStatus');
 if(el)el.textContent=msg
}
async function lxRepairHistory(){
 const el=document.getElementById('lxRepairLast'),seq=++lxRepairRead;
 if(!el)return;
 let msg='Bu cihazda kayıtlı bir onarım sonucu bulunamadı.';
 try{
  const receipt=await restoreRecoveryGet(lxReceiptKey);
  if(receipt)msg='Son kayıt · '+new Date(receipt.at).toLocaleString('tr-TR')+'\n'+receipt.message;
  else{
   const old=await restoreRecoveryGet(lxUndoKey);
   if(old?.length){
    msg='Önceki onarım · '+lxCount(old.length)+' kart\nEski sürüm dosya adını kaydetmemiş.';
    if(old.length===2200){
     const index=new Map(Object.keys(D.words).map((k,i)=>[k,i+1]));
     const pairs=old.map(r=>['E'+String(index.get(r.key)).padStart(5,'0')+'-1',lxGSource(D.words[r.key])]);
     const pack=lxGChecks.indexOf(await lxGHash(pairs));
     if(pack>=0){
      const count=old.filter(r=>String(D.words[r.key]?.extr||'').trim()).length;
      msg='Önceki onarım · Gemini G0'+(pack+1)+' ile eşleşti\n'+lxCount(count)+' / 2.200 kartta Türkçe örnek çevirisi var.'
     }
    }
   }
  }
 }catch{msg='Son kayıt okunamadı. Dosyayı seçerek içeriğini kontrol edebilirsin.'}
 if(seq===lxRepairRead)el.textContent=msg
}
function lxRepairSummary(rows,n){
 const total=rows.total??rows.length;
 const parts=[rows.tagsOnly?'Eksik etiketler · '+lxCount(total)+' kayıt':rows.gemini?'Gemini '+rows.gemini+' · '+lxCount(total)+' / 2.200 satır':lxCount(total)+' kayıt'];
 if(rows.same)parts.push(lxCount(rows.same)+' çeviri zaten aynı.');
 if(rows.filled)parts.push(lxCount(rows.filled)+' farklı mevcut çeviri korundu.');
 const skipped=total-n-(rows.same||0)-(rows.filled||0);
 if(skipped)parts.push(lxCount(skipped)+(rows.tagsOnly?' kart zaten dolu, değişmiş veya eşleşmedi.':' kayıt boş, değişmiş veya eşleşmedi.'));
 return parts.join('\n')
}
function lxRepairDialog(name){
 const modal=document.createElement('dialog');
 modal.style.cssText='box-sizing:border-box;width:min(420px,92vw);max-height:85dvh;overflow:auto;padding:20px;border-radius:20px;border:1px solid var(--line);background:var(--card);color:var(--ink);overflow-wrap:anywhere;line-height:1.45';
 modal.setAttribute('aria-label','Kart onarımı');
 modal.innerHTML='<strong style="font-size:19px"></strong><div style="margin:8px 0;color:var(--muted);font-size:14px"></div><progress style="width:100%;accent-color:var(--ac)"></progress><div role="status" style="white-space:pre-line;margin:12px 0"></div><div style="display:grid;gap:8px"></div>';
 const [title,label,bar,body,buttons]=modal.children;
 label.textContent=name;
 document.body.append(modal);
 modal.oncancel=e=>e.preventDefault();
 modal.showModal();
 function show(heading,detail,busy=false){
  title.textContent=heading;body.textContent=detail;bar.hidden=!busy;
  buttons.replaceChildren();modal.scrollTop=0;lxRepairNotice(heading+'\n'+name+'\n'+detail)
 }
 function ask(action,cancel){
  return new Promise(resolve=>{
   const finish=ok=>{modal.oncancel=e=>e.preventDefault();buttons.replaceChildren();resolve(ok)};
   modal.oncancel=e=>{e.preventDefault();finish(false)};
   for(const [text,yes] of [[action,true],[cancel,false]]){
    if(!text)continue;
    const b=document.createElement('button');b.type='button';b.textContent=text;
    b.style.minHeight='48px';b.className='lx-btn lx-btn-'+(yes?'primary':'secondary');
    b.onclick=()=>finish(yes);buttons.append(b)
   }
  })
 }
 return {show,ask,close:()=>modal.remove()}
}
async function lxImportRepair(file){
 if(lxRepairBusy)return;
 lxRepairBusy=true;
 const linked=file===lxLinkedRepair;
 const files=linked?[]:Array.isArray(file)?file:file?[file]:[];
 const source=files.find(f=>/\.txt$/i.test(f.name)),answer=files.find(f=>f!==source);
 const name=linked?'Bağlı kart düzeltmesi':file?files.map(f=>f.name).join(' + '):'Son onarımı geri al';
 let ui,committed=false;
 const paint=()=>new Promise(resolve=>setTimeout(resolve,40));
 try{
  ui=lxRepairDialog(name);
  if(linked)ui.show(name,'1/3 · Ana kartlar bulunuyor…',true);
  else ui.show(file?'Dosya seçildi':'Geri alma','1/3 · '+(file?'Dosya okunuyor…':'Son kayıt okunuyor…'),true);
  await paint();
  if(file&&!linked&&(!answer||files.length!==(source?2:1)))throw Error('Gemini’den indirdiğin tek bir JSON seç. TXT tek başına çeviri içermez.');
  const parsed=file&&!linked?await lxParseRepair(answer,source,async(i,n)=>{
   ui.show('Etiketler okunuyor','1/3 · '+lxCount(i)+' / '+lxCount(n),true);
   await new Promise(done=>setTimeout(done,0))
  }):null;
  ui.show('Kartlar kontrol ediliyor','2/3 · Eşleşmeler ve mevcut çeviriler kontrol ediliyor…',true);
  await paint();
  await window.lxRepairGuard(async()=>{
   const rows=linked?lxLinkedRows(D):parsed||await restoreRecoveryGet(lxUndoKey);
   if(linked&&!rows.length){ui.show('Değişiklik yok','Bu düzeltmeye uygun bağlı kart bulunamadı.');return}
   if(!rows?.length&&!rows?.gemini&&!rows?.tagsOnly){ui.show('Geri alınacak onarım yok','Hiçbir kart değişmedi.');return}
   const plan=[];
   for(let i=0;i<rows.length;i+=250){
    if(rows.length>3000){
     ui.show('Kartlar kontrol ediliyor','2/3 · '+lxCount(i)+' / '+lxCount(rows.length),true);
     await new Promise(done=>setTimeout(done,0))
    }
    plan.push(...lxRepairPlan(D,rows.slice(i,i+250),!file))
   }
   const n=plan.length;
   const summary=linked?'İlk anlama ait örnek, çeviri ve Türkçe anlam ayrılır. Ana kartlar ve görseller korunur.':lxRepairSummary(rows,n);
   if(!n){
    ui.show(rows.same===rows.total&&rows.total?'Tüm çeviriler zaten kayıtlı':'Değişiklik yok',summary+'\nHiçbir karta yazılmadı.');
    return
   }
   const tx=rows.tagsOnly?new Map(plan.slice(0,3).map(p=>{
    const keys=Object.keys(p.back.old),w=p.next;
    return [p.key,[keys.includes('pos')&&w.pos,keys.includes('cefr')&&w.cefr,keys.includes('tags')&&'⭐'.repeat(Number(w.tags.match(/Siklik::([123])/)[1])),keys.includes('hint')&&w.hint].filter(Boolean).join(' · ')]
   })):new Map(rows.filter(r=>r.tx).map(r=>[r.key,r.tx[0][1]]));
   const preview=plan.slice(0,3).map(p=>p.next.w+' → '+((linked?p.next.ex+' → '+p.next.extr:'')||tx.get(p.key)||p.next.tr||p.next.en||'').slice(0,85)).join('\n');
   ui.show('Onay bekliyor',summary+'\n'+lxCount(n)+' kart değişecek. Henüz kaydedilmedi.\n\n'+preview+'\n\n'+(file?'Yalnızca son onarımı geri alabilirsin.':'Sadece değişmemiş kartlar geri alınır.'));
   if(!await ui.ask(lxCount(n)+(file?' karta uygula':' kartı geri al'),'Vazgeç')){
    ui.show('İptal edildi','Hiçbir kart değişmedi.');return
   }
   ui.show('Kaydediliyor','3/3 · '+lxCount(n)+' kart kaydediliyor. Uygulamayı açık tut.',true);
   await paint();
   if(noSave||saving||window.lexoraRestoreStale?.())throw Error('Şu anda kayıt yapılamıyor. Biraz sonra tekrar dene.');
   if(linked&&rows.some(r=>!D.words[r.parent]||lxRevision(D.words[r.parent])!==r.parentRev))throw Error('Ana kart değişti. Tekrar dene.');
   const revs=new Map(rows.map(r=>[r.key,r.rev]));
   if(plan.some(p=>!D.words[p.key]||lxRevision(D.words[p.key])!==revs.get(p.key)))throw Error('Önizleme sırasında kartlar değişti. Dosyayı yeniden seç.');
   const words={...D.words};
   for(const p of plan){
    const updated={...words[p.key],amod:Date.now()};
    for(const field of Object.keys(p.back.old)){if(p.next[field]===undefined)delete updated[field];else updated[field]=p.next[field]}
    words[p.key]=updated
   }
   const message=name+'\n'+lxCount(n)+(file?' kart kaydedildi.':' kart geri alındı.')+'\n'+summary;
   clearTimeout(saveT);saving=true;
   try{
    await restoreKv(s=>{
     if(file)s.put(plan.map(p=>p.back),lxUndoKey);
     else s.delete(lxUndoKey);
     s.put({at:Date.now(),message},lxReceiptKey);
     s.put({...D,words},'D')
    });
    committed=true;D.words=words;if(typeof DV!=='undefined')DV++
   }finally{saving=false;save()}
   ui.show('Tamamlandı',message.slice(name.length+1));
   lxRepairHistory()
  })
 }catch(e){
  const reason=e instanceof SyntaxError?'JSON okunamadı. Gemini’nin verdiği eksiksiz JSON dosyasını seç.':e.message;
  const title=committed?'Kaydedildi':'Kaydedilmedi';
  const detail=committed?'Sonucu görmek için Veri Merkezi’ni yeniden aç.':'Hiçbir kart değişmedi. '+reason;
  if(ui)ui.show(title,detail);else lxRepairNotice(title+'\n'+detail)
 }finally{
  if(ui){await ui.ask('Kapat');ui.close()}
  lxRepairBusy=false
 }
}
