// Google Drive eşitleme (appDataFolder): kelimeler, tekrar geçmişi, ayarlar ve resimler cihazlar arasında birleştirilir.
// Üç yönlü birleştirme: son eşitlemedeki durum (base) ile yerel ve uzak durum karşılaştırılır.
(function(){
const CID='lexora-gclient',TOK='lexora-gtok',ON='lexora-gsync',LAST='lexora-gsynclast',ERR='lexora-gsyncerr',SCOPE='https://www.googleapis.com/auth/drive.appdata',NSH=64;
const UNION=new Set(['texts','courses']);
const SKIP_REST=new Set(['dst','trash','uiAt','day','texts','words','revlog','lastBackup','lang','curCourse','rspd','vspd','vcc','vmini','vlMode','vloop','fs','soOpen','so','showAI','aiChat','autoSay','igSz','igPart','df','bsz','testOpt','vtr']);
// v807: "Durdur" yalnız o anki işi durdurur; Otomatik yedekleme ayarına dokunmaz. Kendiliğinden çalışma 30 dakika bekler.
const STOPPED='lexora-gstop',restNow=()=>Date.now()<(+localStorage.getItem(STOPPED)||0);
// v808: GÖRÜNÜM ve kullanım tercihleri cihaza özeldir. Yeni cihaz ilk kez Drive'dakini alır; sonra eşitleme bu cihazdaki tercihi DEĞİŞTİRMEZ (yazılar kendiliğinden büyüyüp küçülmesin).
const LOOK=new Set(['readerPrefs','shad','adUi','rdMode0','vtrLang','rdAutoKnown','rdAutoNext','vAutoSent','vCardResume','dictStudyN','libSort']);
// v1159 (kılavuz E10, Pilot 28.12: "yeni cihazda eşitle deyince sıfırdan hesapmış gibi Drive'ı silmesin"): DRIVE KORUMASI.
// lxDrvOk: bu cihaz Drive'a sözlük, depo ya da yedek yazabilir mi? İlk eşitlemesi hiç bitmemiş cihaz yazamaz; son eşitlemedeki kelimelerin çoğunu
// kaybetmiş cihaz da yazamaz (sonraki eşitleme eksikleri Drive'dan geri getirir). Konuğun kendi hesabı ayrıdır.
const GN='lexora-gn',CORE=['courses','hatalar','log','wcst','playlists','models'];let lastMe=null;
window.lxDrvOk=()=>{if(typeof lxGuest==='function'&&lxGuest())return true;if(!(+localStorage.getItem(LAST)>0))return false;const n=+localStorage.getItem(GN)||0;return !(n>=100&&Object.keys(D&&D.words||{}).length<n*.8)};
window.lxDrvNo='Önce bu cihazın eşitlemesi tamamlanmalı (Veri Merkezi → Şimdi eşitle). Drive’daki kayıtların korunuyor.';
let busy=false,inter=false,seenDV=-1,seenPos=0,lastRun=0,stopReq=false,resumeWanted=false;
// Device-local consent: opt in again after updating; manual sync never enables it.
const AUTO_PREF='lexora-gauto';
const autoEnabled=()=>localStorage.getItem(AUTO_PREF)==='1';
// A tab may disappear without a catch/finally. Keep only the interrupted
// job marker, never an OAuth token, counter, or blanket conflict decision.
const PENDING='lexora-gpending';
let retryTimer=null,retryCount=0;
const transient=msg=>/Ağ hatası|Failed to fetch|^Drive (429|5[0-9]{2})\b/i.test(msg||'');
function pending(){
 try{
  const p=JSON.parse(localStorage.getItem(PENDING)||'null');
  return !!(p&&p.client&&p.client===localStorage.getItem(CID)&&p.epoch===restoreEpoch&&(perm()||p.exp===JSON.parse(localStorage.getItem(TOK)||'null')?.exp&&cached()))
 }catch(_){return false}
}
function markPending(){
 if(!autoEnabled()||stopReq||restorePaused()||!(cached()||perm()))return;
 const exp=JSON.parse(localStorage.getItem(TOK)||'null')?.exp||0;
 localStorage.setItem(PENDING,JSON.stringify({client:localStorage.getItem(CID),epoch:restoreEpoch,exp}))
}
function clearPending(){
 localStorage.removeItem(PENDING);retryCount=0;
 if(retryTimer!==null)clearTimeout(retryTimer);retryTimer=null
}
function retryLater(){
 if(!autoEnabled()||stopReq||!pending()||retryTimer!==null)return;
 retryTimer=setTimeout(()=>{retryTimer=null;reconnect()},Math.min(120000,5000*2**Math.min(retryCount++,5)))
}
function refreshAutoSwitch(){const e=document.getElementById('lx-sync-auto');if(e)e.checked=autoEnabled()}
function stopActiveSync(){clearPending();stopReq=true;resumeWanted=false;setMsg('Durduruluyor… (şimdiye kadarki ilerleme korunur)');const e=$('#sm');if(e)e.textContent='Durduruluyor…'}
function applyAutoPause(){clearPending();resumeWanted=false;if(busy&&!inter)stopActiveSync();refreshAutoSwitch()}
window.syncSetAuto=function(on){localStorage.setItem(AUTO_PREF,on?'1':'0');if(on)localStorage.removeItem(STOPPED);if(!on)applyAutoPause();else refreshAutoSwitch()};
const RESTORE_PAUSE='lexora-restore-paused',RESTORE_EPOCH='lexora-restore-epoch';let gateBusy=false,restoreEpoch=localStorage.getItem(RESTORE_EPOCH)||'';
window.lexoraRestoreStale=()=>restoreEpoch!==(localStorage.getItem(RESTORE_EPOCH)||'');
const checkRestoreEpoch=()=>{if(window.lexoraRestoreStale())throw new Error('Başka pencerede geri yükleme yapıldı. Bu pencereyi kapatıp uygulamayı yeniden aç.');};
const restorePaused=()=>localStorage.getItem(RESTORE_PAUSE)==='1';
// One local operation at a time, across tabs where Web Locks is supported.
async function syncGate(task){checkRestoreEpoch();if(gateBusy)throw new Error('Başka bir yedekleme veya geri yükleme sürüyor. Bitmesini bekle.');gateBusy=true;try{if(navigator.locks&&navigator.locks.request)return await navigator.locks.request('lexora-drive-restore',{ifAvailable:true},lock=>{if(!lock)throw new Error('Başka bir Lexora penceresinde yedekleme veya geri yükleme sürüyor.');checkRestoreEpoch();return task()});checkRestoreEpoch();return await task()}finally{gateBusy=false}}
window.addEventListener?.('storage',e=>{if(e.key===AUTO_PREF||e.key===null){if(!autoEnabled())applyAutoPause();else refreshAutoSwitch()}if(e.key===RESTORE_EPOCH&&window.lexoraRestoreStale()){try{toast('Başka pencerede geri yükleme yapıldı. Bu pencereyi kapatıp yeniden aç.')}catch(_){}}});
window.lxRepairGuard=task=>syncGate(()=>{if(busy)throw new Error("Önce eşitlemenin bitmesini bekle.");return task()});
window.syncRestoreGuard=task=>syncGate(async()=>{if(busy)throw new Error('Önce Drive eşitlemesinin bitmesini bekle.');clearPending();localStorage.setItem(RESTORE_PAUSE,'1');const epoch=Date.now()+'-'+Math.random().toString(36).slice(2);localStorage.setItem(RESTORE_EPOCH,epoch);restoreEpoch=epoch;resumeWanted=false;return task()});
function h53(s){let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return(4294967296*(2097151&h2)+(h1>>>0)).toString(36)}
const hj=o=>o===undefined?undefined:h53(JSON.stringify(o));
const shard=k=>parseInt(h53(k).slice(-6),36)%NSH;
const kvGet=async k=>{const db=await dataDb();return new Promise((ok,no)=>{const r=db.transaction('kv').objectStore('kv').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})};
const kvPut=async(k,v)=>{const db=await dataDb();return new Promise((ok,no)=>{const t=db.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)})};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

// ---------- Google girişi ----------
function gsLoad(){return window.google&&google.accounts&&google.accounts.oauth2?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=ok;s.onerror=()=>no(new Error('Google girişi yüklenemedi (internet?)'));document.head.append(s)})}
function cached(){try{const t=JSON.parse(localStorage.getItem(TOK)||'null');if(t&&t.exp>Date.now()+90000)return t.tok}catch(e){}return null}
let signingIn;
// v791: kalıcı oturum (gauth.js). Varsa anahtar sunucudan penceresiz yenilenir
// (ekran kapalıyken de). Yoksa eski pencere yolu aynen sürer.
const perm=()=>typeof lxG!=='undefined'&&lxG.has(SCOPE);
const permJob=()=>perm()?lxG.job(SCOPE):null;
const permOffer=()=>typeof lxG!=='undefined'&&lxG.ready()&&!lxG.has(SCOPE)&&!!localStorage.getItem(CID);
async function token(){
 const c=cached();if(c)return c;
 if(perm()){try{return await lxG.token(SCOPE,TOK)}catch(e){if(e.message!=='GIRIS')throw new Error('Ağ hatası. Drive eşitlemesi kesildi.')}}
 if(!inter)throw new Error('GIRIS');
 if(!signingIn)signingIn=interactiveGrant().finally(()=>{signingIn=null});
 return signingIn
}
// Kalıcı oturumu kur. Hesap güvenliği: geçerli eski anahtar varsa e-posta karşılaştırılır (gauth.js);
// yoksa ve bu cihaz daha önce eşitlediyse, seçilen hesapta Lexora yedeği bulunmalı.
async function permConnect(){
 const old=cached(),r=await lxG.connect(old);
 if(!old&&+localStorage.getItem(LAST)){
  let empty=false;
  try{const t=await lxG.fresh(SCOPE),q=await fetch('https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&pageSize=1&fields=files(id)',{headers:{Authorization:'Bearer '+t.tok},cache:'no-store'});if(q.ok)empty=!((await q.json()).files||[]).length}catch(e){}
  if(empty){lxG.forget();throw new Error('Bu Google hesabında Lexora yedeği yok. Yedeğinin bulunduğu hesabı seç.')}
 }
 return r
}
window.syncPerm=async function(){
 const say=t=>{const e=$('#sm');if(e)e.textContent=t};
 try{say('Google izin penceresi açılıyor…');const r=await permConnect();await lxG.token(SCOPE,TOK);localStorage.removeItem(NEED);
  go('bak');setTimeout(()=>say('Kalıcı oturum açıldı'+(r.email?' · '+r.email:'')+'. Eşitleme artık ekran kapalıyken de kesilmez.'),50)
 }catch(e){say(e.message==='GIRIS'?'Kalıcı oturum kurulamadı. Yeniden dene.':e.message)}
};
async function interactiveGrant(){const cid=localStorage.getItem(CID);if(!cid)throw new Error('Önce Client ID gir.');
 if(typeof lxGuest==='function'&&lxGuest()){await lxGuest.connect(true);return lxG.token(SCOPE,TOK)}/* v1063 */
 if(permOffer()){await permConnect();return lxG.token(SCOPE,TOK)}
 await gsLoad();
 return new Promise((ok,no)=>{const cl=google.accounts.oauth2.initTokenClient({client_id:cid,scope:SCOPE,callback:r=>{if(r.error)return no(new Error(r.error_description||r.error));localStorage.setItem(TOK,JSON.stringify({tok:r.access_token,exp:Date.now()+(r.expires_in||3600)*1000}));ok(r.access_token)},error_callback:e=>no(new Error('Giriş penceresi açılamadı veya iptal edildi ('+(e&&e.type||e)+')'))});cl.requestAccessToken({prompt:''})})}
// v346: jeton (1 saat) bitince açılışta/arada sessizce yenilemeyi dene (Google oturumu açık ve izin verilmişse pencere çıkmaz); olmazsa "dokun" uyarısı gösterilir.
const NEED='lexora-gneed';let lastSilent=0;
function silentToken(){if(typeof lxGuest==='function'&&lxGuest())return Promise.reject(new Error('GIRIS'));/* v1063: sessiz giriş hesabı denetlemez */return new Promise(async(ok,no)=>{try{const cid=localStorage.getItem(CID);if(!cid)return no(new Error('cid yok'));await gsLoad();let done=false;const fin=(f,v)=>{if(done)return;done=true;clearTimeout(to);f(v)},to=setTimeout(()=>fin(no,new Error('sessiz giriş zaman aşımı')),9000);
 const cl=google.accounts.oauth2.initTokenClient({client_id:cid,scope:SCOPE,prompt:'none',callback:r=>{if(r.error)return fin(no,new Error(r.error));localStorage.setItem(TOK,JSON.stringify({tok:r.access_token,exp:Date.now()+(r.expires_in||3600)*1000}));fin(ok,r.access_token)},error_callback:e=>fin(no,new Error('sessiz giriş: '+(e&&e.type||e)))});cl.requestAccessToken({prompt:'none'})}catch(e){no(e)}})}
async function api(url,opt,retry){if(stopReq)throw new Error('DURDURULDU');const tok=await token();if(busy&&autoEnabled()&&!pending())markPending();let r;for(let a=0;;a++){if(stopReq)throw new Error('DURDURULDU');try{
 const signal=globalThis.AbortSignal?.timeout?.(opt?.body?.size>4000000?300000:90000);
 r=await fetch(url,Object.assign({},opt,{signal,headers:Object.assign({},opt&&opt.headers,{Authorization:'Bearer '+tok})}));break}catch(e){if(stopReq)throw new Error('DURDURULDU');if(opt?.method||e.name==='TimeoutError'||a>=4)throw new Error('Ağ hatası. Drive eşitlemesi kesildi.');await sleep(1500*(a+1))}}
 if(r.status===401&&!retry){if(cached()===tok)localStorage.removeItem(TOK);return api(url,opt,1)}
 if(!r.ok)throw new Error('Drive '+r.status+': '+(await r.text()).slice(0,140));return r}
// v807: HIZLI LİSTE. Drive'daki on binlerce resim kaydı her seferinde baştan okunmaz: son listeden beri değişenler sorulur (changes API).
// Kelime parçaları + ayarlar ayrıca taze okunur (tek istek). Hesap farklıysa, kayıt 7 günden eskiyse ya da bir terslik varsa tam liste alınır.
// Değişiklik akışı bizim son yüklediklerimizi göstermiyorsa (syncExp) güvenilmez sayılır ve tam liste alınır: kayıt iki kez yüklenmez.
const EXPKV='syncExp';let sent=[];const noteSent=async id=>{if(id&&sent.push(id)===1)await kvPut(EXPKV,[id]).catch(()=>{})};
const LISTKV='syncFiles',DAPI='https://www.googleapis.com/drive/v3/';
const hardStop=e=>/^(DURDURULDU|GIRIS)$|Ağ hatası/.test(e&&e.message||'');
async function list(full){
 const get=async u=>(await api(DAPI+u)).json(),soft=async f=>{try{return await f()}catch(e){if(hardStop(e))throw e;return null}};
 const cid=localStorage.getItem(CID),me=await soft(async()=>(await get('about?fields=user(permissionId)')).user.permissionId);
 lastMe=me;let c=null;try{c=full||!me?null:await kvGet(LISTKV)}catch(e){}
 if(c&&c.v===1&&c.tok&&c.cid===cid&&c.me===me&&Date.now()-c.at<7*864e5){
  const got=await soft(async()=>{let pt=c.tok,n=0;const exp=(await kvGet(EXPKV))||[],seen=new Set();const coreP=get('files?spaces=appDataFolder&pageSize=1000&q='+encodeURIComponent("name contains 'w-' or name contains 'wx-' or name = 'rest' or name = 'revlog' or name = 'gemref'")+'&fields=nextPageToken,files(id,name,size,appProperties)');coreP.catch(()=>{});
   for(;;){const j=await get('changes?spaces=appDataFolder&includeRemoved=true&pageSize=1000&pageToken='+encodeURIComponent(pt)+'&fields=nextPageToken,newStartPageToken,changes(fileId,removed,file(id,name,size,appProperties,trashed))');
    for(const x of j.changes||[]){n++;seen.add(x.fileId);if(x.removed||!x.file||x.file.trashed)delete c.m[x.fileId];else{const{trashed,...f}=x.file;c.m[x.fileId]=f}}
    if(j.nextPageToken){pt=j.nextPageToken;continue}if(!j.newStartPageToken)throw new Error('liste');c.tok=j.newStartPageToken;break}
   for(const f of(await coreP).files||[]){const o=c.m[f.id];if(!o||JSON.stringify(o)!==JSON.stringify(f)){c.m[f.id]=f;n++}}
   if(exp.length){if(!exp.every(i=>seen.has(i)))throw new Error('liste');if(!c.ok){c.ok=true;n++}}
   return{n}});
  if(got){if(got.n)await kvPut(LISTKV,c);sent=[];await kvPut(EXPKV,[]);return Object.values(c.m)}
 }
 const tok=me?await soft(async()=>(await get('changes/startPageToken')).startPageToken):null,out=await listAll();
 try{const m={};for(const f of out)m[f.id]=f;await kvPut(LISTKV,tok?{v:1,cid,me,tok,at:Date.now(),m}:null);sent=[];await kvPut(EXPKV,[])}catch(e){}
 return out}
// Metin kayıtları sıkıştırılıp gider (yaklaşık 6-8 kat küçük); okurken sıkıştırılmış ve eski düz kayıtların ikisi de açılır.
async function pack(body,type){if(type!=='application/json'||typeof body!=='string'||body.length<2000||typeof CompressionStream==='undefined')return body;try{return await new Response(new Blob([body]).stream().pipeThrough(new CompressionStream('gzip'))).blob()}catch(e){return body}}
async function unpack(buf){const u=new Uint8Array(buf);if(u[0]!==0x1f||u[1]!==0x8b)return new TextDecoder().decode(u);return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text()}
async function listAll(){const out=[];let pt='';do{const r=await api('https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&pageSize=1000&fields=nextPageToken,files(id,name,size,appProperties)'+(pt?'&pageToken='+encodeURIComponent(pt):''));const j=await r.json();out.push(...j.files);pt=j.nextPageToken||''}while(pt);return out}
async function put(name,body,type,id,props){body=await pack(body,type);const meta={name,appProperties:props||{}};if(!id)meta.parents=['appDataFolder'];const bd='lx'+Math.random().toString(36).slice(2);
 const mp=new Blob(['--'+bd+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify(meta)+'\r\n--'+bd+'\r\nContent-Type: '+type+'\r\n\r\n',body,'\r\n--'+bd+'--']);
 const r=await api('https://www.googleapis.com/upload/drive/v3/files'+(id?'/'+id:'')+'?uploadType=multipart&fields=id',{method:id?'PATCH':'POST',headers:{'Content-Type':'multipart/related; boundary='+bd},body:mp});const nid=(await r.json()).id;await noteSent(nid);return nid}
const getText=async id=>unpack(await (await api('https://www.googleapis.com/drive/v3/files/'+id+'?alt=media')).arrayBuffer());
const getBlob=async id=>(await api('https://www.googleapis.com/drive/v3/files/'+id+'?alt=media')).blob();
// Drain in-flight requests before checkpointing or releasing the sync lock.
async function pool(items,n,fn){let i=0,failed=false,failure;
 await Promise.all(Array.from({length:Math.min(n,items.length)},async()=>{while(!failed&&!stopReq&&i<items.length){const it=items[i++];try{await fn(it)}catch(e){if(!failed){failed=true;failure=e}}}}));
 if(failed)throw failure;if(stopReq)throw new Error('DURDURULDU')
}

// ---------- üç yönlü birleştirme (anahtar -> nesne) ----------
// l,r: yerel/uzak nesne (veya undefined), lh/rh: hash, bh: son eşitlemedeki hash. Dönüş: 'L' (yereli koru), 'R' (uzağı al), 'X' (sil)
/* v1056: günlük istatistik (D.log) iki cihazda TOPLANARAK birleşir. Eskiden bütün kayıt tek tarafın kazandığı bir ayar gibiydi: iki cihaz da değişmişse öbür cihazın günleri (okunan kelime, süre, coin, seri) siliniyordu. b = son eşitlemedeki hâli; o günden beri her cihazın eklediği toplanır. b yoksa büyük olan kalır. */
function lxLogMerge(l,r,b){const o={},J=x=>x&&typeof x==='object'?x:{};l=J(l);r=J(r);for(const d of new Set([...Object.keys(l),...Object.keys(r)])){const L=J(l[d]),R=J(r[d]),B=b?J(b[d]):null,e=o[d]={};for(const f of new Set([...Object.keys(L),...Object.keys(R)])){const x=+L[f]||0,y=+R[f]||0,z=B?+B[f]||0:0;let v=B?z+Math.max(0,x-z)+Math.max(0,y-z):Math.max(x,y);if(/^(kn|lq|up)_/.test(f)&&B&&(x<z||y<z))v=Math.max(0,x+y-z);if(v)e[f]=Math.round(v*1000)/1000}}return o}
function lxMaxMerge(l,r){const o={...(r||{})};for(const k in l||{})o[k]=Math.max(+o[k]||0,+l[k]||0);return o}
/* eşitleme sürerken okuma / dinleme süresi işlemeye devam eder: o arada eklenen de korunur (a = eşitleme başındaki hâli) */
const statOp=(k,v,a)=>window.lxHazKeys&&lxHazKeys.has(k)?(D[k]=lxHazMerge(k,D[k],v),true):k==='log'?(D.log=lxLogMerge(D.log,v,a),true):k==='wcst'?(D.wcst=lxMaxMerge(D.wcst,v),true):false;
window.lxLogMerge=lxLogMerge;
function decide(l,r,lh,rh,bh,prefRemote){
 if(l!==undefined&&r!==undefined){if(lh===rh)return'L';if(lh===bh)return'R';if(rh===bh)return'L';return prefRemote&&prefRemote(l,r)?'R':'L'}
 if(l!==undefined){if(bh===undefined)return'L';return lh===bh?'X':'L'}
 if(r!==undefined){if(bh===undefined)return'R';return rh===bh?'X':'R'}
 return'X'}
// A scheduling record and its level/suspension fields must move together.
const STUDY=new Set(['stAt','sc','s','lv','sl','due','int','susp','susp0','bury','flag']);
const IDENTITY=['of','lem','sn','spl','deck','w','l'];
function wordGroups(w){
 const content={},study={};
 for(const k of Object.keys(w).sort()){if(k==='amod')continue;(STUDY.has(k)?study:content)[k]=w[k]}
 return {content,study,shape:[...IDENTITY.map(k=>w[k]),...['mid','nid','cid','guid','ord'].map(k=>w.note&&w.note[k])],tr:w.tr};
}
function wordHashes(w){
 const g=wordGroups(w);
 return [hj(g.content),hj(g.study),hj(g.shape),hj(g.tr)];
}
// Only merge disjoint changes with a known common baseline. Meaning order,
// hidden synonyms, note fields and example/image positions stay together.
function mergeWord(l,r,b,bh){
 const a=wordGroups(l),z=wordGroups(r),lh=wordHashes(l),rh=wordHashes(r);
 if(!Array.isArray(b)||b.length!==5||b[4]!==bh){
  // A legacy baseline cannot distinguish edits; identical grouped values are safe.
  if(lh[0]!==rh[0]||lh[1]!==rh[1])return null;
  b=[...lh,bh];
 }
 const pick=i=>lh[i]===rh[i]?'L':lh[i]===b[i]?'R':rh[i]===b[i]?'L':null;
 const c=pick(0),p=pick(1);
 if(!c||!p)return null;
 // A change of card identity or indexed meanings cannot be paired with
 // independent progress on the old card/meaning positions.
 if(c!==p){
  const ch=c==='L'?lh:rh,other=c==='L'?rh:lh;
  if(ch[2]!==b[2]&&other[1]!==b[1])return null;
  if(ch[3]!==b[3]&&other[1]!==b[1]&&(l.sl||r.sl||l.sn||r.sn||l.spl||r.spl||/[\/]|(?:^|\s)\d+[.)]/.test(String(l.tr||'')+' '+String(r.tr||''))))return null;
 }
 const m=Object.assign({},c==='L'?a.content:z.content,p==='L'?a.study:z.study);
 // amod is an edit timestamp, not card content. Preserve the latest one.
 if(l.amod!==undefined||r.amod!==undefined){
  if(l.amod!==undefined&&typeof l.amod!=='number'||r.amod!==undefined&&typeof r.amod!=='number')return null;
  m.amod=Math.max(l.amod||0,r.amod||0);
 }
 return m;
}

// v681: a side that was never reviewed and holds no newer content edit loses
// whole to the reviewed side. Level, known/suspend state, flag and card identity
// must match, and a card reset by "Anki planını sıfırla" is never overridden by
// an older review. The losing version is archived like a manual choice.
function idleSide(k,l,r){
 const lr=w=>{const t=w&&w.sc&&w.sc.lr;return Number.isFinite(t)&&t>0?t:0};
 const idle=w=>!lr(w)&&!(w.sc&&(w.sc.reps>0||w.sc.t>0))&&!(w.int>0);
 const am=w=>Number.isFinite(w.amod)?w.amod:0;
 const test=(o,w)=>{
  if(!idle(o)||!lr(w))return false;
  if(o.s!==w.s||!!o.susp!==!!w.susp||(o.flag||0)!==(w.flag||0))return false;
  if((o.lv||0)>1&&o.lv!==w.lv)return false;
  const oh=wordHashes(o),wh=wordHashes(w);
  if(oh[2]!==wh[2])return false;
  if(oh[0]!==wh[0]&&!(am(w)>am(o)))return false;
  const u=typeof D==='object'&&D&&D.scUndo;
  if(u&&u.map&&u.map[k]&&!(lr(w)>u.at))return false;
  return true};
 return test(l,r)?'R':test(r,l)?'L':null;
}

// v781: ORTAK GEÇMİŞ YOKKEN (bu cihazda bu kelime için eşitleme kaydı yok: ilk yedek, silinmiş ya da yarım kalmış kayıt) çakışma sorulmaz.
// İki sürüm zaman damgasına göre birleşir: içerik, son düzenlemesi (amod/imgAt) yeni olan taraftan; çalışma durumu, son çalışması (sc.lr)
// yeni olan taraftan alınır (mergeWord ile aynı bölünmezlik kuralı).
// Damgalar eşitse ya da yoksa: kullanıcı Yedekle'ye bastıysa (preferLocal) bu cihaz geçerli; otomatik çalışmada karar verilmez (null).
// "Anki planını sıfırla" ile sıfırlanan kart Drive'daki daha eski bir tekrarla ezilmez. Ortak geçmişi OLAN gerçek çakışmalara dokunmaz.
// v790: Drive'dan gelen kayıt, bu cihazdakinden ESKİ bir düzenlemeye aitse (içerik farklı ve amod'u daha küçük) geriye gidiş sayılır:
// başka bir cihaz eski veriyi Drive'a yazmıştır. Böyle kayıt bu cihazdaki yeni içeriğin üzerine yazılmaz.
function staleRemote(l,r){const n=w=>Number.isFinite(w&&w.amod)&&w.amod>0?w.amod:0;return n(l)>n(r)&&wordHashes(l)[0]!==wordHashes(r)[0]}
// v821 (Pilot'un kararı): iki cihazda da çalışılmış kelimede EN SON ÇALIŞILAN cihazın ilerlemesi (seviye, tekrar, askı) geçerli olur; içerik bu cihazdan kalır.
const studyAt=w=>{const n=v=>Number.isFinite(v)&&v>0?v:0;return Math.max(n(w&&w.stAt),n(w&&w.sc&&w.sc.lr))};
function lastStudied(k,l,r,b,bh){const lh=wordHashes(l),rh=wordHashes(r),ok=Array.isArray(b)&&b.length===5&&b[4]===bh;
 // içerik: yalnız bir tarafta değiştiyse o taraf; ikisinde de değiştiyse bu cihaz (v784 kararı)
 const c=lh[0]===rh[0]?'L':ok&&lh[0]===b[0]?'R':'L',u=typeof D==='object'&&D&&D.scUndo;let p=lh[1]!==rh[1]&&studyAt(r)>studyAt(l)?'R':'L';if(p==='R'&&u&&u.map&&u.map[k]&&!(studyAt(r)>u.at))p='L';
 if(c===p)return c==='L'?l:r;if(lh[2]!==rh[2]||(lh[3]!==rh[3]&&(l.sl||r.sl||l.sn||r.sn||l.spl||r.spl)))return l;
 const m=Object.assign({},wordGroups(c==='L'?l:r).content,wordGroups(p==='L'?l:r).study);if(l.amod!==undefined||r.amod!==undefined)m.amod=Math.max(+l.amod||0,+r.amod||0);return m}
// Dersler: metin/ses/çeviri en son düzenlenen kopyadan, okuma yeri en son açılan cihazdan; bitmiş ders bitmiş kalır
const PROG=['pg','si','po','vt','vi','ua','showTr','lk','hs'];
window.lxMergeLesson=(l,r)=>mergeLesson(l,r);
function mergeLesson(l,r){const c=(l.mt||0)>=(r.mt||0)?l:r,p=(l.ua||0)>=(r.ua||0)?l:r,m={...c};for(const k of PROG){if(p[k]===undefined)delete m[k];else m[k]=p[k]}if(l.done||r.done)m.done=true;if(l.ln!=null||r.ln!=null)m.ln=Math.max(+l.ln||0,+r.ln||0);/* v1143 (O77): yapay zekâ hazırlığının yenisi kalır */const hz=(l.hz&&l.hz.at||0)>=(r.hz&&r.hz.at||0)?l.hz:r.hz;if(hz)m.hz=hz;return m}
function noBaseMerge(k,l,r,preferLocal){
 const num=v=>Number.isFinite(v)&&v>0?v:0,cAt=w=>Math.max(num(w.amod),num(w.imgAt)),sAt=w=>Math.max(num(w.stAt),num(w.sc&&w.sc.lr));
 if(l.amod!==undefined&&typeof l.amod!=='number'||r.amod!==undefined&&typeof r.amod!=='number')return null;
 const lh=wordHashes(l),rh=wordHashes(r);
 const side=(same,a,b)=>same?'L':a>b?'L':b>a?'R':preferLocal?'L':null;
 const c=side(lh[0]===rh[0],cAt(l),cAt(r));let p=side(lh[1]===rh[1],sAt(l),sAt(r));
 const u=typeof D==='object'&&D&&D.scUndo;if(p==='R'&&u&&u.map&&u.map[k]&&!(sAt(r)>u.at))p=preferLocal?'L':null;
 if(!c||!p)return null;
 if(c===p)return c==='L'?l:r;
 // İçerik bir taraftan, çalışma öbür taraftan gelecekse: kart kimliği farklıysa ya da anlam sırasına bağlı ilerleme varsa kayıt bölünmez.
 // Elle Yedekle'de içeriği yeni olan tarafın tamamı geçerli olur (düzeltme, bir tekrardan değerlidir); otomatik çalışmada sorulur.
 if(lh[2]!==rh[2]||(lh[3]!==rh[3]&&(l.sl||r.sl||l.sn||r.sn||l.spl||r.spl||/[\/]|(?:^|\s)\d+[.)]/.test(String(l.tr||'')+' '+String(r.tr||'')))))return preferLocal?(c==='L'?l:r):null;
 const a=wordGroups(l),z=wordGroups(r),m=Object.assign({},c==='L'?a.content:z.content,p==='L'?a.study:z.study);
 if(l.amod!==undefined||r.amod!==undefined)m.amod=Math.max(num(l.amod),num(r.amod));
 return m;
}

// Persist the exact versions shown to the user; choices never apply to a
// later edit or a different Drive file. Copies are stored before replacement.
const CONFLICT_COPIES='syncConflictCopies';
// v784 (Pilot'un kararı): çakışmada soru yok, bu cihazdaki kayıt Drive'ın üzerine yazılır ve yerini kaybeden sürüm SAKLANMAZ.
// Tek istisna geri yükleme sonrası ilk birleştirme (recovering): orada eski davranış (sor + kopya sakla) kalır.
const KEEP_LOST=false;
// Per-run consent only. No saved device preference can override a future edit.
let activePass=null;
const DEVICE_BATCH=Symbol('device batch'),FROM_DRIVE=Symbol('from drive');
window.syncFromDrive=say=>run(t=>{setMsg(t);const e=$('#sm');if(e)e.textContent=t;if(say)say(t)},true,FROM_DRIVE);
function conflictRecord(k,l,r,bh,remoteId){
 const lh=hj(l),rh=hj(r);
 return {id:hj([k,lh,rh,bh,remoteId]),k,lh,rh,bh,remoteId,local:JSON.parse(JSON.stringify(l)),remote:JSON.parse(JSON.stringify(r))};
}
function sameConflict(a,b){return a&&a.id===b.id&&a.k===b.k&&a.lh===b.lh&&a.rh===b.rh&&a.bh===b.bh&&a.remoteId===b.remoteId&&JSON.stringify(a.local)===JSON.stringify(b.local)&&JSON.stringify(a.remote)===JSON.stringify(b.remote)}
async function archiveChoices(entries){
 if(!entries.length)return;
 const copies=(await kvGet(CONFLICT_COPIES))||[];
 if(!Array.isArray(copies))throw new Error('Çakışma kopyaları okunamadı. Veri değiştirilmedi.');
 const ids=new Set(copies.map(x=>x.id));
 for(const x of entries){
  if(ids.has(x.id)&&copies.some(y=>sameConflict(y,x)&&y.choice===x.choice))continue;
  copies.push({...x,savedAt:Date.now()});ids.add(x.id)
 }
 await kvPut(CONFLICT_COPIES,copies);
}
async function chooseConflict(id,choice){
 if(choice!=='L'&&choice!=='R')throw new Error('Geçersiz seçim.');
 return syncGate(async()=>{
  const base=await kvGet('sync'),x=base&&base.wconf&&Object.values(base.wconf).find(c=>c.id===id);
  if(!x||hj(D.words[x.k])!==x.lh||base.wh[x.k]!==x.bh||JSON.stringify(D.words[x.k])!==JSON.stringify(x.local))throw new Error('Kayıt değişti. Önce yeniden eşitleyip güncel çakışmayı kontrol et.');
  x.choice=choice;await kvPut('sync',base);return Object.values(base.wconf).filter(c=>!c.choice).length;
 });
}

async function localSizes(base,RI,mark,full){const LI={},db=await idb();
 const scan=!mark||mark.all||full||!(Date.now()-(base.imChk||0)<7*864e5);
 if(!scan){const ks=await new Promise((ok,no)=>{const r=db.transaction('i').objectStore('i').getAllKeys();r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}),T=new Set(mark.k),look=[];
  for(const k of ks){if(String(k).startsWith('t:'))continue;const b=base.im[k];if(b!==undefined&&!T.has(k))LI[k]=b;else look.push(k)}
  for(let i=0;i<look.length;i+=200)await new Promise((ok,no)=>{const t=db.transaction('i'),o=t.objectStore('i');for(const k of look.slice(i,i+200)){const r=o.get(k);r.onsuccess=()=>{if(r.result&&r.result.size!==undefined)LI[k]=r.result.size}}t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)});
  return LI}
 await new Promise((ok,no)=>{const r=db.transaction('i').objectStore('i').openCursor();r.onsuccess=()=>{const c=r.result;if(c){if(!String(c.key).startsWith('t:')&&c.value&&c.value.size!==undefined)LI[c.key]=c.value.size;c.continue()}else ok()};r.onerror=()=>no(r.error)});
 base.imChk=Date.now();return LI}

// ---------- v902: DEĞİŞİKLİK DOSYASI ----------
// 64 kelime parçasının tamamı yerine yalnız DEĞİŞEN kelimeler gider. Her cihaz yalnız kendi dosyasına ('wx-<cihaz>') yazar: iki cihaz birbirinin kaydını ezemez.
// Dosya: {n,e:{k:{v:kayıt|null(silindi),b:[üstüne yazılan sürümlerin özetleri],a:{cihaz:n} (görülüp aşılan kayıtlar),n,t}}}
// Parça (w-<s>) tamamen yazılınca içine alınan değişiklikler appProperties 'o_<cihaz>'=n ile işaretlenir; n'den büyük kayıt parçada yoktur, hâlâ geçerlidir.
// Geçerli sürüm = parça + geçerli kayıtlar (ovEff). Birbirini görmeden yazılmış iki kayıt birleştirilir, hiçbiri sessizce düşmez.
const OV_SOFT=window.__lxOvSoft||1200/* sınama küçültür */,OV_HARD=OV_SOFT*2.5,OV_FOLD=6,OV_DEAD=7*864e5;
const hv=v=>v===undefined||v===null?'-':hj(v);
const ovSeen=f=>{const o={},p=f&&f.appProperties||{};if(p.x!==p.h)return o;/* parçayı son yazan eski sürüm: değişiklik dosyalarını görmemiştir, işaretlere güvenilmez */for(const k in p)if(k.startsWith('o_'))o[k.slice(2)]=+p[k]||0;return o};
// Bir kelimenin hâlâ geçerli, başka bir kayıtla aşılmamış değişiklikleri
function ovTop(list,seen){const v=list.filter(x=>x.n>(seen[x.d]||0));return v.filter(x=>!v.some(y=>y!==x&&y.a&&(y.a[x.d]||0)>=x.n)).sort((x,y)=>y.t-x.t||(x.d<y.d?-1:1))}
// sv: parçadaki kayıt; dönüş {v,split}: split = birbirini görmemiş sürümler birleştirildi, sonuç kalıcı yazılmalı
function ovEff(k,sv,top){
 if(!top.length)return{v:sv,split:false};
 const sh=hv(sv),own=top.every(x=>(x.b||[]).includes(sh)||hv(x.v)===sh),c=[];
 for(const x of top)if(!c.some(y=>hv(y)===hv(x.v)))c.push(x.v);
 if(!own&&!c.some(y=>hv(y)===sh))c.push(sv===undefined?null:sv);
 let m=c[0];const bh=own&&sv?hj(sv):undefined,b=bh?[...wordHashes(sv),bh]:null;
 for(const y of c.slice(1)){if(m===null||y===null){m=m===null?y:m;continue}
  m=(b&&mergeWord(m,y,b,bh))||(b?null:noBaseMerge(k,m,y,true))||lastStudied(k,m,y,b,bh)}
 return{v:m===null?undefined:m,split:c.length>1}}
const ovDev=()=>Math.random().toString(36).slice(2,7);

// ---------- ana eşitleme ----------
async function run(say,interactive,policy){
 if(gateBusy||busy)return;if(!interactive&&(!autoEnabled()||restorePaused()))return;
 return syncGate(async()=>{if(!interactive&&!autoEnabled())return;let recovering=restorePaused(),mode=policy===FROM_DRIVE?'drive':'';
 // v870: eski bir yedekten sonra "hangi sürüm kalsın" diye kelime kelime sorulmaz (yanlış seçim, yeni kelimelerin üstüne eskisini yazıyordu). Tek soru: Drive'daki güncel hâl mi, yedekteki hâl mi.
 if(recovering&&!mode){if(!interactive)return;
  if(typeof lxRestoreAsk==='function'){mode=await lxRestoreAsk();if(!mode)return;}
  else if(!confirm('Geri yükleme nedeniyle otomatik Drive eşitlemesi duraklatıldı. Şimdi yeniden birleştirmek istiyor musun? Drive verileri de geri gelebilir; farklı kelime alanları normal eşitleme kurallarına tabidir.'))return;}
 // Yeni telefon: kelime yok, hiç eşitlenmemiş, yalnız örnek dersler var. Örnek dersler ve varsayılan ayarlar Drive'dakine karışmasın diye önce Drive'daki hâl alınır (Drive boşsa olağan eşitleme).
 if(!recovering&&!mode&&interactive&&!policy&&!+localStorage.getItem(LAST)&&!localStorage.getItem(ON)&&!Object.keys(D.words||{}).length&&(D.texts||[]).length<=2&&!(D.courses||[]).some(c=>c&&c.src)){try{await takeDrive(say);mode='drive2'}catch(e){if(e.message!=='YOK')throw e}}
 const was=recovering;if(mode==='drive'){await takeDrive(say);localStorage.removeItem(RESTORE_PAUSE)}if(mode)recovering=false;
 const r=await runUnlocked(say,interactive,mode?undefined:policy,recovering,mode);if(r&&was)localStorage.removeItem(RESTORE_PAUSE);return r;});
}
// Telefondaki kelime, ders ve ilerlemenin yerine Drive'daki güncel hâli getir. Önce Drive'da veri olduğu denetlenir; telefondaki hâl "Geri yükleme öncesi güvenli kopya" olarak saklanır; resimlere dokunulmaz.
// Yarıda kesilirse: ortak geçmiş boş ve eksik kelime telefonda yok sayılmadığı için sonraki eşitleme kaldığı yerden indirir, Drive'dan hiçbir şey silmez.
async function takeDrive(say){
 if(busy)throw new Error('Önce eşitlemenin bitmesini bekle.');busy=true;stopReq=false;inter=true;
 try{say('Drive’daki veriler denetleniyor…');const files=await listAll(),rest=files.find(f=>f.name==='rest'),ws=files.filter(f=>/^w-\d+$/.test(f.name));
  if(!rest||!ws.length)throw new Error('YOK');
  const R=JSON.parse(await getText(rest.id));for(const k of ['texts','words','revlog','day'])delete R[k];
  const next={...R};for(const k in D)if((SKIP_REST.has(k)||LOOK.has(k))&&!['texts','words','revlog'].includes(k))next[k]=D[k];next.words={};next.texts=[];next.revlog=[];if(!Array.isArray(next.courses))next.courses=[];
  while(saving)await sleep(50);await kvPut('restoreRecovery',{at:Date.now(),data:D,images:[]});await kvPut('restoreRecoveryMeta',{at:Date.now()});
  await kvPut('sync',{});await dataPut(next);D=next;DV++;try{if(typeof lxModelsHeal==='function')lxModelsHeal()}catch(e){}
 }finally{busy=false;inter=false}
}
async function runUnlocked(say,interactive,policy,recovering,mode){
 if(busy)return;if(!window.booted)throw new Error('Uygulama henüz yüklenmedi.');busy=true;stopReq=false;inter=!!interactive;const t0=Date.now();let base=null;const say0=say;say=t=>{try{say0(t)}catch(e){}if(inter||Date.now()-t0>2500)setMsg(t)};
 const pass=activePass={device:interactive&&policy===DEVICE_BATCH,open:true,count:0,local:mode==='local',fresh:!!mode};
 let ckDV=null,ckAp=0,ckWait=null;
 // Telefondaki veri yalnız gerçekten değiştiyse yeniden yazılır (on binlerce kelimede bu yazma saniyeler sürüyor).
 const ckpt=async()=>{while(ckWait)await ckWait;ckWait=(async()=>{const v=DV,a=applied;if(v!==ckDV||a!==ckAp){await dataPut(D);ckDV=v;ckAp=a}await kvPut('sync',base)})();try{await ckWait}finally{ckWait=null}};let applied=0,dirty=false;
 // v755: a resumed or automatic run keeps the screen on too, so a long first upload is not cut by the phone sleeping.
 let awake=null;try{if(document.visibilityState==='visible')awake=await navigator.wakeLock?.request('screen')}catch(e){}
 try{
  await refreshConflictPanel();say('Drive\'a bağlanılıyor…');markPending();const files=await list(recovering||pass.fresh),F={};markPending();
  base=(await kvGet('sync'))||{};base.wh=base.wh||{};base.wf=base.wf||{};base.wconf=base.wconf||{};base.sh=base.sh||{};base.rh=base.rh||{};base.im=base.im||{};
  // v1159 (E10): bu cihaz daha önce başka bir Google hesabıyla eşitlendiyse iki hesabın verisi kendiliğinden karışmaz.
  if(base.me&&lastMe&&base.me!==lastMe){if(!interactive||!confirm('Bu cihaz daha önce BAŞKA bir Google hesabıyla eşitlenmişti. Devam edersen bu cihazdaki kelimeler ve dersler şimdi seçtiğin hesaba da eklenir. Emin değilsen “İptal”e bas ve doğru hesabı seç.'))throw new Error('Bu cihaz başka bir Google hesabıyla eşitlenmişti. Drive’a hiçbir şey yazılmadı; doğru hesabı seç.');
   for(const k in base)delete base[k];Object.assign(base,{wh:{},wf:{},wconf:{},sh:{},rh:{},im:{}});localStorage.removeItem(LAST);localStorage.removeItem(GN)}
  if(lastMe)base.me=lastMe;
  // yeni: ilk eşitlemesi hiç bitmemiş cihaz. Drive'da olan kaydın üzerine yazmaz, silmez; yalnız Drive'da olmayanı ekler. (Yedekten dönüşte "bu cihazdaki hâl kalsın" seçimi ayrıdır.)
  /* v1216 (E11): tarayıcı uygulamanın deposunu sildiyse (localStorage durur, kelimeler ve ortak geçmiş gider) cihaz yeniden 'yeni' sayılır: Drive'daki hâl geçerlidir, boş ayarlar üstüne yazmaz */
  const bos=!Object.keys(base.wh).length&&base.rv===undefined&&(+localStorage.getItem(GN)||0)>0&&Object.keys(D.words||{}).length<(+localStorage.getItem(GN)||0)*.8;
  const yeni=!recovering&&!pass.local&&(!(+localStorage.getItem(LAST)>0)||bos);let kayip=false;
  // kayip: kelimelerin ya da ayarların büyük kısmı bu cihazdan SİLİNMEDEN yok olmuş (bozuk ya da boşalmış veri). Silme sayılmaz, Drive'dan geri alınır. Kullanıcının sildiği kelime D.trash'te kayıtlıdır.
  if(!recovering&&!pass.local){const W=D.words||{},bk=Object.keys(base.wh),T=new Set();for(const e of Array.isArray(D.trash)?D.trash:[])for(const k in e&&e.words||{})T.add(k);
   const lost=bk.filter(k=>!(k in W)&&!T.has(k));/* v1216 (E11): küçük sözlük de korunur: yeni başlayanın birkaç kelimesi birden ya da hepsi yok olduysa silme sayılmaz */const az=bk.length<100&&(lost.length>=5&&lost.length>bk.length*.5||lost.length>=2&&lost.length===bk.length);if(lost.length>2000||lost.length>=20&&lost.length>bk.length*.2||az){kayip=true;for(const k of lost){delete base.wh[k];delete base.wf[k];delete base.wconf[k];delete base.sh['w-'+shard(k)]}}
   if(base.rv!==undefined&&CORE.some(k=>base.rh[k]!==undefined&&(D[k]===undefined||k==='courses'&&!(D[k]||[]).length&&base.cn>1)))kayip=true;
   if(kayip){delete base.rv;base.rh={};base.lg=null;delete base.rl;delete base.rls}}
  // v809: Drive'da aynı adla iki kayıt kalmışsa (yarım kalmış eski yükleme) hep son eşitlenen kopya kullanılır; bir onu bir öbürünü görüp boşuna indirip yüklemez.
  const known=n=>n==='rest'?base.rv:n==='revlog'?base.rl:n.startsWith('L-')?(base.th||{})[n.slice(2)]:n.startsWith('wx-')?((base.x||{}).f||{})[n.slice(3)]?.h:String(base.sh[n]||'').split('~')[0];
  for(const f of files){const o=F[f.name];if(!o||(o.appProperties||{}).h!==known(f.name))F[f.name]=f}
  const dvAtStart=DV,posAtStart=window._posN||0;
  // 1b) dersler: her ders ayrı küçük dosya (L-<id>); büyük tek dosya telefonda indirilemiyordu
  {say('Dersler karşılaştırılıyor…');await sleep(20);base.th=base.th||{};
   const G=new Set(Array.isArray(D.gone)?D.gone:[]),loc=new Map();(D.texts||[]).forEach(t=>{if(t&&t.id&&!G.has(t.id))loc.set(t.id,t)});
   const ids=new Set([...loc.keys(),...Object.keys(F).filter(n=>n.startsWith('L-')).map(n=>n.slice(2)),...Object.keys(base.th)]);
   const down=[],up=[];let lessonTotal=0,done=0;
   for(const id of ids){if(G.has(id))continue;const t=loc.get(id),lh2=t?hj(t):undefined,rem=F['L-'+id],rH=rem&&rem.appProperties&&rem.appProperties.h,bh=base.th[id];if(t||rem)lessonTotal++;
    if(!rem){if(t)up.push([id,t,null]);else delete base.th[id];continue}
    if(!t){down.push([id,rem,false]);continue}
    if(rH===lh2){base.th[id]=lh2;done++;continue}
    const remC=rH!==bh,locC=lh2!==bh;
    if(remC&&!locC)down.push([id,rem,false]);else if(locC&&!remC)up.push([id,t,rem]);else down.push([id,rem,true])}
   const tot=down.length+up.length;
   // Recompute verified progress from actual Drive hashes, not a stale saved counter.
   const lessonProgress=label=>say(label+' '+done+'/'+lessonTotal+' · '+(lessonTotal-done)+' kaldı');
   lessonProgress('Dersler eşitleniyor…');
   const lessonDone=label=>{done++;if(done%10===0||done===lessonTotal)lessonProgress(label)};
   // v820: dersin kursu bu cihazda yoksa önce Drive'daki kurs bilgisi alınır. Öteki cihaz kursu henüz yüklemediyse ders bekletilir;
   // yoksa ders "Derslerim"e düşüyor ve yanlış yeriyle geri yükleniyordu.
   let remRest=null,waitL=0;const restOf=async()=>remRest||(remRest=(async()=>{const o={c:new Map(),g:new Set()};if(F.rest){const j=JSON.parse(await getText(F.rest.id));(Array.isArray(j.courses)?j.courses:[]).forEach(c=>c&&c.id&&o.c.set(c.id,c));(Array.isArray(j.gone)?j.gone:[]).forEach(x=>o.g.add(x))}return o})());
   const courseReady=async o=>{if(!o||!o.c||(D.courses||[]).some(c=>c&&c.id===o.c))return true;const r=await restOf();if(r.g.has(o.id))return false;const q=r.c.get(o.c);if(q&&!r.g.has(q.id)&&!G.has(q.id)){if(!(D.courses||[]).some(c=>c&&c.id===q.id)){D.courses=D.courses||[];D.courses.push(q)}return true}
    /* kurs iki cihazda ayrı eklenip birleştirilmişse ders kalan kursa bağlanır */if(q){const tw=(D.courses||[]).find(c=>c&&c.l===q.l&&c.n===q.n);if(tw){o.c=tw.id;return 'moved'}}return Date.now()-(o.mt||0)>864e5};
   await pool(down,5,async([id,rem,both])=>{const o=JSON.parse(await getText(rem.id));const rdy=await courseReady(o);if(!rdy){waitL++;return}const cur=(D.texts||[]).findIndex(x=>x&&x.id===id);
     if(both&&cur>=0&&!yeni){const m=mergeLesson(D.texts[cur],o);if(o.c&&m.c!==D.texts[cur].c&&!(D.courses||[]).some(c=>c&&c.id===m.c))m.c=D.texts[cur].c;Object.keys(D.texts[cur]).forEach(k=>{if(!(k in m))delete D.texts[cur][k]});Object.assign(D.texts[cur],m);applied++;if(hj(D.texts[cur])===rem.appProperties.h){base.th[id]=rem.appProperties.h;lessonDone('Dersler alınıyor…')}else up.push([id,D.texts[cur],rem]);return}
     if(cur>=0)D.texts[cur]=o;else{if(!D.texts)D.texts=[];try{window.lxHaz&&lxHaz.skip(id)/* öteki cihazın dersi burada yeniden hazırlatılmaz */}catch(e){}D.texts.push(o)}
     base.th[id]=rdy==='moved'?rem.appProperties.h:hj(o);applied++;lessonDone('Dersler alınıyor…')});
   await pool(up,4,async([id,t,rem])=>{const h=hj(t);await put('L-'+id,JSON.stringify(t),'application/json',rem&&rem.id,{h});base.th[id]=h;lessonDone('Dersler gönderiliyor…')});
   if(waitL)say(waitL+' dersin kurs bilgisi bekleniyor…');
   if(tot){dirty=true;await ckpt()}}
  // 2) ayarlar/dersler (anahtar bazlı)
  say('Ayarlar eşitleniyor…');
  const LR={},lrh={};for(const k in D){if(SKIP_REST.has(k)||D[k]===undefined)continue;LR[k]=k==='log'||k==='wcst'?JSON.parse(JSON.stringify(D[k])):D[k];lrh[k]=hj(LR[k])}
  const rr=F.rest,rrHash=rr&&rr.appProperties&&rr.appProperties.h,rrChanged=!!rrHash&&rrHash!==base.rv;
  const restLocalChanged=Object.keys(lrh).some(k=>lrh[k]!==base.rh[k])||Object.keys(base.rh).some(k=>!(k in lrh))||(!rr&&base.rv!==undefined);
  let restOps=[];
  if(rrChanged||restLocalChanged){dirty=true;
   let R={};if(rrChanged){R=JSON.parse(await getText(rr.id));delete R.texts;delete R.day}
   const fin={},keys=new Set([...Object.keys(LR),...Object.keys(R),...Object.keys(base.rh)]);keys.delete('day');let diff=false;const own={};
   for(const k of keys){const l=LR[k],r=R[k],rh2=hj(r);const d=rrChanged?((yeni||kayip)&&l!==undefined&&r!==undefined&&lrh[k]!==rh2&&lrh[k]!==base.rh[k]&&rh2!==base.rh[k]?'R':decide(l,r,lrh[k],rh2,base.rh[k])):(l!==undefined?'L':'X');
    if(yeni&&rrChanged&&k==='gone'){if(r!==undefined){fin[k]=r;if(rh2!==lrh[k])restOps.push([k,r,lrh[k]])}continue}
    if(yeni&&rrChanged&&LOOK.has(k)&&l!==undefined&&r!==undefined){own[k]=lrh[k];fin[k]=r;continue}
    if(rrChanged&&LOOK.has(k)&&l!==undefined){own[k]=lrh[k];if(r!==undefined&&lrh[k]===base.rh[k])fin[k]=r;else{fin[k]=l;if(lrh[k]!==rh2)diff=true}continue}
    /* v772: kart türleri kimliğe göre birleşir; bir tarafta olan tür silinmez (ortak kimlikte karar verilen taraf geçerli) */
    if(rrChanged&&k==='hatalar'&&typeof window.lxHataMerge==='function'&&l&&r&&typeof l==='object'&&typeof r==='object'&&!Array.isArray(l)&&!Array.isArray(r)&&lrh[k]!==rh2){const mg=window.lxHataMerge(l,r);fin[k]=mg;if(hj(mg)!==lrh[k])restOps.push([k,mg,lrh[k]]);if(hj(mg)!==rh2)diff=true;continue}
    if(rrChanged&&(k==='log'||k==='wcst')&&l&&r&&lrh[k]!==rh2){const mg=k==='log'?lxLogMerge(l,r,base.lg):lxMaxMerge(l,r);fin[k]=mg;if(hj(mg)!==lrh[k])restOps.push([k,mg,lrh[k]]);if(hj(mg)!==rh2)diff=true;continue}
    /* v1143 (O77): ders hazırlığı kayıtları iki cihazda birleşir */if(rrChanged&&window.lxHazKeys&&lxHazKeys.has(k)&&l&&r&&lrh[k]!==rh2&&d==='L'&&rh2!==base.rh[k]){const mg=lxHazMerge(k,l,r);fin[k]=mg;if(hj(mg)!==lrh[k])restOps.push([k,mg,lrh[k]]);if(hj(mg)!==rh2)diff=true;continue}
    if(rrChanged&&k==='models'&&l&&r&&typeof l==='object'&&typeof r==='object'&&!Array.isArray(l)&&!Array.isArray(r)&&lrh[k]!==rh2){const mg=d==='R'?{...l,...r}:{...r,...l};fin[k]=mg;if(hj(mg)!==lrh[k])restOps.push([k,mg,lrh[k]]);if(hj(mg)!==rh2)diff=true;continue}
    if(rrChanged&&k==='gone'&&Array.isArray(r)&&lrh[k]!==rh2){const mg=[...new Set([...(Array.isArray(l)?l:[]),...r])];fin[k]=mg;restOps.push([k,mg,lrh[k]]);diff=true;continue}
    if(rrChanged&&UNION.has(k)&&Array.isArray(l)&&Array.isArray(r)&&lrh[k]!==rh2){const G=new Set([...(!yeni&&Array.isArray(LR.gone)?LR.gone:[]),...(Array.isArray(R.gone)?R.gone:[])]);const ids=new Set(l.map(x=>x&&x.id)),rm=new Map(r.map(x=>[x&&x.id,x])),mg=l.map(x=>{const q=x&&rm.get(x.id);return q&&(yeni||(q.mt||0)>(x.mt||0))?q:x}).concat(r.filter(x=>x&&!ids.has(x.id))).filter(x=>!(x&&G.has(x.id)));fin[k]=mg;restOps.push([k,mg,lrh[k]]);diff=true;continue}
    if(d==='L'){fin[k]=l;if(rrChanged&&lrh[k]!==rh2)diff=true}else if(d==='R'){fin[k]=r;restOps.push([k,r,lrh[k]])}else if(rrChanged&&r!==undefined)diff=true}
   let nh=rrHash;if(!rr||diff||(!rrChanged&&restLocalChanged)){const str=JSON.stringify(fin);nh=h53(str);await put('rest',str,'application/json',rr&&rr.id,{h:nh})}
   base.rv=nh;base.rh={};for(const k in fin)base.rh[k]=own[k]||hj(fin[k]);base.cn=Array.isArray(fin.courses)?fin.courses.length:0;base.lg=fin.log?JSON.parse(JSON.stringify(fin.log)):null}
  {/* v1196: başka cihazın günlük kaydı açık dersin istatistiğine eklenmesin */const sl=restOps.some(o=>o[0]==='log')&&typeof window.lxSesSync==='function';if(sl)lxSesSync();for(const[k,v,h]of restOps){if(hj(D[k])!==h){if(LR[k]&&statOp(k,v,LR.log))applied++;continue}D[k]=v;applied++}if(sl)lxSesRebase(D.log)}restOps=[];try{if(typeof lxModelsHeal==='function')lxModelsHeal()}catch(e){}
  if(rrChanged||restLocalChanged)await ckpt();
  // 1) kelimeler
  say('Kelimeler karşılaştırılıyor…');await sleep(20);
  const L=D.words,lh={},byShard=Array.from({length:NSH},()=>[]);
  for(const k in L){lh[k]=hj(L[k]);byShard[shard(k)].push(k);if(lh[k]===base.wh[k]&&(!Array.isArray(base.wf[k])||base.wf[k][4]!==lh[k]))base.wf[k]=[...wordHashes(L[k]),lh[k]]}
  const baseByShard=Array.from({length:NSH},()=>[]);for(const k in base.wh)baseByShard[shard(k)].push(k);
  const changed=new Set();for(const k in L)if(lh[k]!==base.wh[k])changed.add(shard(k));for(const k in base.wh)if(!(k in L))changed.add(shard(k));
  // v902: değişiklik dosyaları. Kendi dosyamız Drive'da son bıraktığımız gibi değilse (yarım kalmış yazma, geri yükleme) üstüne yazılmaz:
  // o dosya başka bir cihazınki gibi okunur, bu cihaz yeni bir adla devam eder.
  const X=base.x=base.x&&base.x.f?base.x:{dev:'',f:{}},xf={};
  for(const n in F)if(n.startsWith('wx-'))xf[n.slice(3)]=F[n];
  for(const d in X.f)if(!xf[d])delete X.f[d];
  {const mine=xf[X.dev],c=X.f[X.dev];if(!X.dev||(X.put&&!mine)||(mine&&(!c||c.h!==mine.appProperties?.h))){X.dev=ovDev();X.put=false}}
  await pool(Object.keys(xf).filter(d=>!X.f[d]||X.f[d].h!==xf[d].appProperties?.h),4,async d=>{const j=JSON.parse(await getText(xf[d].id));X.f[d]={h:xf[d].appProperties?.h,n:+j.n||0,e:j.e||{}}});
  const ovBy=Array.from({length:NSH},()=>new Map());
  // w: kayıt şu özetteki parçaya da yazıldı. Drive'daki parça hâlâ o ise kayıt yerleşmiştir; başka biri üstüne yazdıysa yeniden geçerli olur.
  const curH=Array.from({length:NSH},(_,s)=>F['w-'+s]?.appProperties?.h);
  for(const d in X.f)for(const k in X.f[d].e){const m=ovBy[shard(k)];if(X.f[d].e[k].w&&X.f[d].e[k].w===curH[shard(k)])continue;if(!m.has(k))m.set(k,[]);m.get(k).push({...X.f[d].e[k],d})}
  const seenOf=Array.from({length:NSH},(_,s)=>ovSeen(F['w-'+s]));
  const seen0=seenOf.map(o=>({...o})),ovTopOf=(s,k)=>ovTop(ovBy[s].get(k)||[],seenOf[s]);
  const ovSig=s=>{const a=[];for(const k of ovBy[s].keys())for(const x of ovTopOf(s,k))a.push(x.d+':'+x.n+':'+k);return a.length?'~'+h53(a.sort().join('|')):''};
  const remH=Array.from({length:NSH},(_,s)=>{const h=F['w-'+s]?.appProperties?.h;return h?h+ovSig(s):undefined});
  const later=[],news=new Map(),fulls=new Set(),X0=X.f[X.dev]?.n||0,NX=X0+1;
  let delPlan=0,staleN=0;const newBase={},baseN0=Object.keys(base.wh).length;let noBaseN=0,lastCk=Date.now();
  const todoN=[];for(let s=0;s<NSH;s++){const rem=F['w-'+s],rH=remH[s];if((!!rH&&rH!==base.sh['w-'+s])||changed.has(s)||(!rem&&base.sh['w-'+s]!==undefined))todoN.push(s)}
  // Değişiklik dosyaları büyüdükçe en çok kayıt taşıyan birkaç parça tamamen yazılır ve kayıtları dosyadan düşer.
  const allFull=recovering||KEEP_LOST;
  if(!allFull&&changed.size){let nCh=0;for(const k in L)if(lh[k]!==base.wh[k])nCh++;for(const k in base.wh)if(!(k in L))nCh++;
   // Toplu değişiklik (yüzlerce kelime) eskisi gibi bir kerede parçalara yazılır; küçük eşitlemede toplama da küçük kalır.
   const bulk=nCh>OV_SOFT/2,most=Math.min(OV_FOLD,1+Math.ceil(nCh/(OV_SOFT/64)));const cnt=Array.from({length:NSH},(_,s)=>{const q=new Set(ovBy[s].keys());for(const k of q)if(!ovTopOf(s,k).length)q.delete(k);for(const k of byShard[s])if(lh[k]!==base.wh[k])q.add(k);return[s,q.size]});
   let tot=cnt.reduce((a,x)=>a+x[1],0);cnt.sort((a,b)=>b[1]-a[1]);for(const[s,c]of cnt){if(!c||!(bulk?tot>OV_SOFT/2:tot>OV_HARD||tot>OV_SOFT&&fulls.size<most))break;if(!F['w-'+s])continue;fulls.add(s);tot-=c;if(!todoN.includes(s))todoN.push(s)}}
  // Inspect every affected shard before asking for decisions. Never commit
  // a partial shard. A batch selected mid-run also covers earlier deferrals.
  const queue=todoN.slice(),deferred=[],blocked=new Set();if(todoN.length||Object.keys(base.wconf).length)dirty=true;
  const CHANGED='Eşitleme sırasında kelime değişti. Bu parça yeniden denenecek.';let hashDV=DV;
  let doneN=0;
  // v807: parçalar aynı anda 4'er gider. Kullanıcı o sırada çalışıyorsa eşitleme kesilmez: yalnız o parça taze hâliyle yeniden denenir.
  const oneShard=async s=>{for(let a=0;;a++){try{return await shardRun(s,a)}catch(e){if(e.message!==CHANGED||a>=5)throw e;await sleep(20)}}};
  const shardRun=async(s,again)=>{
   const name='w-'+s,rem=F[name],rHash=remH[s],fold=fulls.has(s);
   const remoteChanged=!!rHash&&rHash!==base.sh[name],forceUp=!rem&&base.sh[name]!==undefined;
   const localChanged=changed.has(s)||forceUp||fold;
   if(!remoteChanged&&!localChanged)return;
   say('Değişen kelimeler eşitleniyor… '+doneN+'/'+todoN.length);
   let R={},R0h='';const split=new Set(),raw={};if(remoteChanged){R=JSON.parse(await getText(rem.id));R0h=hj(R);
    for(const k of ovBy[s].keys()){const top=ovTopOf(s,k);if(!top.length)continue;raw[k]=hv(R[k]);const o=ovEff(k,R[k],top);if(o.split)split.add(k);if(o.v===undefined)delete R[k];else R[k]=o.v}}
   const keys=new Set([...byShard[s],...baseByShard[s],...Object.keys(R)]),fin={},sops=[],chosen=[],nbLost=[];let differsFromRemote=split.size>0;
   if(again||DV!==hashDV)for(const k of keys)lh[k]=hj(D.words[k]);
   const assertUnchanged=()=>{for(const k of keys)if(hj(D.words[k])!==lh[k])throw new Error(CHANGED)};
   let unresolved=false,partDeletes=0;
   for(const k of keys){const l=L[k],r=R[k],rhh=hj(r);
    const d=remoteChanged?decide(l,r,lh[k],rhh,base.wh[k]):(l!==undefined?'L':'X');
    if(remoteChanged&&l!==undefined&&r!==undefined&&lh[k]!==rhh&&lh[k]!==base.wh[k]&&rhh!==base.wh[k]){
     let m=yeni?r:mergeWord(l,r,base.wf[k],base.wh[k]);
     if(!m){
      const record=conflictRecord(k,l,r,base.wh[k],rem.id),prior=base.wconf[k];
      if(sameConflict(prior,record)&&(prior.choice==='L'||prior.choice==='R')){m=prior.choice==='L'?l:r;chosen.push(prior)}
      else{const auto=pass.local?null:idleSide(k,l,r);if(auto){m=auto==='L'?l:r;chosen.push({...record,choice:auto,auto:true})}}
      // v781: ortak geçmiş yoksa soru yok (noBaseMerge). Geri yükleme sonrası ilk birleştirmede uygulanmaz: orada eski davranış (sor) kalır.
      // Yerini kaybeden sürümler parça başına tek kayıtta saklanır (kv 'syncReplaced-<parça>'); saklanamazsa parça değiştirilmez.
      if(!m&&!recovering&&!KEEP_LOST){m=lastStudied(k,l,r,base.wf[k],base.wh[k]);chosen.push({...record,choice:'L',batch:true,auto:true})}
      if(!m&&base.wh[k]===undefined&&!recovering){const nb=noBaseMerge(k,l,r,inter);if(nb){m=nb;noBaseN++;const mh=hj(m);if(mh!==rhh)nbLost.push([k,'drive',r]);if(mh!==lh[k])nbLost.push([k,'cihaz',l])}}
      // Explicit, still valid single-card choices and safe merges take priority.
      // Reconfirm any previously displayed version that changed in the meantime.
      // v781: gösterilen çakışmadan sonra yalnız BU CİHAZDAKİ kayıt değiştiyse (Drive sürümü aynı) toplu seçim yine geçerlidir;
      // yoksa her çalışılan/düzenlenen kelime için "Tümünde bu cihazı koru" yeniden soruluyordu. Drive sürümü değiştiyse yeniden sorulur.
      if(!m&&pass.device&&(!prior||sameConflict(prior,record)||(prior.rh===record.rh&&prior.remoteId===record.remoteId))){
       m=l;chosen.push({...record,choice:'L',batch:true})
      }
      if(!m){base.wconf[k]=record;blocked.add(k);unresolved=true;continue}
     }
     fin[k]=m;if(hj(m)!==lh[k])sops.push([k,m,lh[k]]);if(hj(m)!==rhh)differsFromRemote=true;continue}
    if(d==='L'){fin[k]=l;if(remoteChanged&&lh[k]!==rhh)differsFromRemote=true}
    else if(d==='R'&&!recovering&&l!==undefined&&r!==undefined&&staleRemote(l,r)){const m=noBaseMerge(k,l,r,true)||l;fin[k]=m;if(hj(m)!==lh[k])sops.push([k,m,lh[k]]);differsFromRemote=true;staleN++}
    else if(d==='R'){fin[k]=r;sops.push([k,r,lh[k]])}
    else{if(l!==undefined){sops.push([k,undefined,lh[k]]);partDeletes++}else if(remoteChanged&&r!==undefined)differsFromRemote=true}}
   if(unresolved){
    const retained=new Set(chosen.map(x=>x.k));
    for(const k of keys)if(!blocked.has(k)&&!retained.has(k))delete base.wconf[k];
    if(!pass.device)deferred.push(s);
    return
   }
   const needUp=fold||(remoteChanged?(differsFromRemote||forceUp):localChanged);
   if(delPlan+partDeletes>500&&delPlan+partDeletes>baseN0*0.2)throw new Error('Çok sayıda kelime ('+(delPlan+partDeletes)+') silinecek görünüyor. Güvenlik için eşitleme durduruldu. Gerekirse bana yaz.');
   assertUnchanged();
   if(nbLost.length&&(KEEP_LOST||recovering))await kvPut('syncReplaced-'+s,{at:Date.now(),items:nbLost});
   if(chosen.length){
    if(KEEP_LOST||recovering)await archiveChoices(chosen);
    // Re-read before applying an explicit choice. Drive has no atomic
    // cross-device transaction here, so this only narrows the upload race.
    if(hj(JSON.parse(await getText(rem.id)))!==R0h)throw new Error('Drive kaydı değişti. Seçim uygulanmadı; yeniden eşitle.');
   }
   assertUnchanged();delPlan+=partDeletes;let nh=rHash;
   // Gönderilen sürümün özetleri: gönderim sırasında telefonda değişen kelime, sonraki eşitlemede olağan bir yerel değişiklik sayılır.
   const fh={},fw={},was={};for(const k in fin){fh[k]=fin[k]===L[k]?lh[k]:hj(fin[k]);fw[k]=[...wordHashes(fin[k]),fh[k]]}for(const[k,,h]of sops)if(L[k]!==undefined)was[k]=[...wordHashes(L[k]),h];
   const diff=[];if(needUp)for(const k of keys){const a=k in fin?fh[k]:'-',b=remoteChanged?hv(R[k]):(base.wh[k]||'-');if(a!==b||split.has(k))diff.push([k,b])}
   // Az değişiklik: yalnız o kelimeler değişiklik dosyasına girer. Parça yoksa, çoğu değiştiyse ya da toplama sırası geldiyse parça tamamen yazılır.
   // Tamamen yazılan parçayı aynı anda başka bir cihaz da yazabilir (son yazan kalır): bu cihazın değişiklikleri yine de kendi dosyasında durur, parçaya yerleştiği Drive listesinde görülünce düşer.
   const whole=needUp&&(allFull||fold||!rem||diff.length*3>keys.size),note=needUp&&(!whole||!allFull&&rem&&diff.length&&diff.length<=OV_SOFT/20);
   if(whole){const str=JSON.stringify(fin),props={h:h53(str)};props.x=props.h;for(const d in X.f)props['o_'+d]=String(X.f[d].n);for(const d in seenOf[s])if(!X.f[d])props['o_'+d]=null;await put(name,str,'application/json',rem&&rem.id,props);nh=curH[s]=props.h;for(const d in X.f)seenOf[s][d]=X.f[d].n}
   if(note)for(const[k,b]of diff){const top=ovBy[s].get(k)||[],live=top.filter(x=>x.n>(seen0[s][x.d]||0)),a={},bs=[];
    for(const x of live){for(const d in x.a||{})a[d]=Math.max(a[d]||0,x.a[d]);a[x.d]=Math.max(a[x.d]||0,x.n);bs.push(...(x.b||[]),hv(x.v))}
    const u=[...new Set([...(raw[k]?[raw[k]]:[]),...bs,b])];news.set(k,{v:k in fin?fin[k]:null,b:u.length>14?[u[0],...u.slice(-13)]:u,a,n:NX,t:Date.now(),...(whole?{w:nh}:{})})}
   const commit=()=>{
   for(const[k,v0,h]of sops){let v=v0;const now=D.words[k],s0=typeof wordSt==='function'?wordSt(now):0;
    if(hj(now)!==h){if(now===undefined)continue;/* gönderim sürerken bu kelime telefonda da değişti: iki değişiklik birleşir, birleşemezse telefondaki kalır */v=v0&&was[k]?mergeWord(now,JSON.parse(JSON.stringify(v0)),was[k],h):null;if(!v)continue}
    if(v===undefined)delete D.words[k];else D.words[k]=v;try{if(typeof lxStatPut==='function')lxStatPut(k)}catch(_){}/* v1196 (A22): öbür cihazda yükselen seviye bu cihazda ikinci kez coin vermez (eşitleme bugünün işi sayılmaz) */try{const s1=v&&typeof wordSt==='function'?wordSt(v):0;if(s1>s0&&!k.includes('#')){const M=D.wcst=D.wcst||{};if((M[k]||0)<s1)M[k]=s1}}catch(_){}applied++}
   if(note)nh=(whole?nh:rem.appProperties.h)+ovSig(s);if(nh!==undefined)base.sh[name]=nh;
   pass.count+=chosen.filter(x=>x.batch).length;
   for(const k of keys){blocked.delete(k);delete base.wconf[k];if(k in fin){base.wh[k]=fh[k];base.wf[k]=fw[k]}else{delete base.wh[k];delete base.wf[k]}}};
   if(note)later.push(commit);else commit();
   doneN++;if(doneN%10===0||doneN===todoN.length)say('Değişen kelimeler eşitleniyor… '+doneN+'/'+todoN.length);if(Date.now()-lastCk>15000){lastCk=Date.now();await ckpt()}};
  const par=recovering||KEEP_LOST?1:4;await pool(queue,par,oneShard);
  while(pass.device&&deferred.length)await pool(deferred.splice(0),par,oneShard);
  // Değişiklik dosyası tek istekte gider; ortak geçmiş ancak yazma başarılı olunca ilerler. Yarıda kesilirse hiçbir şey eşitlenmiş sayılmaz, sonraki sefer aynı kelimeler yeniden gider.
  if(news.size){say('Değişen kelimeler gönderiliyor… '+news.size+' kelime');const me=X.f[X.dev],e={};
   if(me)for(const k in me.e){const s=shard(k);if(!news.has(k)&&ovTop(ovBy[s].get(k)||[],seen0[s]).some(x=>x.d===X.dev))e[k]=me.e[k]}
   for(const[k,x]of news)e[k]=x;
   const str=JSON.stringify({n:NX,e}),h=h53(str),snap=JSON.parse(str);await put('wx-'+X.dev,str,'application/json',xf[X.dev]&&xf[X.dev].id,{h,t:String(Date.now())});
   X.f[X.dev]={h,...snap};X.put=true;
   for(const k in e){const m=ovBy[shard(k)],a=(m.get(k)||[]).filter(x=>x.d!==X.dev);if(!snap.e[k].w||snap.e[k].w!==curH[shard(k)])a.push({...snap.e[k],d:X.dev});m.set(k,a)}
   }
  if(later.length){for(const f of later)f();dirty=true;await ckpt()}
  // Bir haftadır değişmeyen ve bütün kayıtları parçalara işlenmiş eski cihaz dosyası silinir.
  for(const d in xf)if(d!==X.dev&&news.size&&Date.now()-(+xf[d].appProperties?.t||Date.now())>OV_DEAD&&X.f[d]&&!Object.keys(X.f[d].e).some(k=>ovTopOf(shard(k),k).some(x=>x.d===d)))try{await api('https://www.googleapis.com/drive/v3/files/'+xf[d].id,{method:'DELETE'});delete X.f[d]}catch(e){if(hardStop(e))throw e}
  pass.open=false;
  if(blocked.size){
   resumeWanted=false;
   const pendingShards=new Set([...blocked].map(shard));
   for(const k of Object.keys(base.wconf))if(!pendingShards.has(shard(k)))delete base.wconf[k];
   throw new Error('Kelime çakışması: '+blocked.size+' kayıt için seçim gerekiyor. Veri Merkezi’nde toplu seçim yapabilirsin.')
  }
  base.wconf={};if(dirty)await ckpt();
  if(localStorage.getItem(ERR)?.startsWith('Kelime çakışması:'))localStorage.removeItem(ERR);
  await refreshConflictPanel();
  // 3) tekrar geçmişi (birleşim)
  say('Tekrar geçmişi eşitleniyor…');
  const sig=a=>a.length+'-'+(a.length?a[a.length-1].t:0),rk=e=>e.t+'|'+e.k+'|'+(e.ty||'');
  const rl=F.revlog,rlHash=rl&&rl.appProperties&&rl.appProperties.h,rlN=parseInt(base.rls,10)||0,rlChanged=!!rlHash&&(rlHash!==base.rl||(D.revlog||[]).length<rlN-20/* v1159 (E10): bu cihazdaki tekrar geçmişi kısalmışsa Drive'daki silinmez, geri alınır */);
  const lsig=sig(D.revlog||[]);let revMerged=null;
  if(rlChanged||lsig!==base.rls||(!rl&&(D.revlog||[]).length)){
   let rem2=[];if(rlChanged)rem2=JSON.parse(await getText(rl.id));
   const seen=new Set(),all=[];for(const e of(D.revlog||[]).concat(rem2)){const k=rk(e);if(seen.has(k))continue;seen.add(k);all.push(e)}
   all.sort((a,b)=>a.t-b.t);revMerged=all;const ns=sig(all);
   if(!rl||all.length!==rem2.length||!rlChanged){await put('revlog',JSON.stringify(all),'application/json',rl&&rl.id,{h:ns});base.rl=ns}else base.rl=rlHash;
   base.rls=ns}
  // uygula (eşitleme sırasında yerelde değişen kayıtlara dokunma)
  {/* v1196: başka cihazın günlük kaydı açık dersin istatistiğine eklenmesin */const sl=restOps.some(o=>o[0]==='log')&&typeof window.lxSesSync==='function';if(sl)lxSesSync();for(const[k,v,h]of restOps){if(hj(D[k])!==h){if(LR[k]&&statOp(k,v,LR.log))applied++;continue}D[k]=v;applied++}if(sl)lxSesRebase(D.log)}
  if(revMerged){const seen=new Set(revMerged.map(rk));for(const e of D.revlog||[])if(!seen.has(rk(e))){revMerged.push(e);seen.add(rk(e))}revMerged.sort((a,b)=>a.t-b.t);if(!D.revlog||revMerged.length!==D.revlog.length){D.revlog=revMerged;applied++}}
  await ckpt();
  // 3b) cihazda saklı ders sesleri: a-<ad> olarak appDataFolder'a gider. Diğer cihazlar indirmez; oynat'a basınca lxDriveAudio ile o dosya çekilir.
  if(window.lxAuHas){let ua=0,da=0;for(const t of (D.texts||[])){if(!t||!t.auLocal||!t.au)continue;let key;try{key=decodeURIComponent(String(t.au).split('/').pop())}catch(e){continue}
   const name='a-'+key,rem=F[name],have=await lxAuHas(t.au);
   if(have&&!rem){say('Ses yükleniyor… '+(t.n||''));const b=await lxAuBlob(t.au);if(b){await put(name,b,b.type||'audio/mpeg',null,{});ua++}}
   }}
  // 4) resimler
  say('Resimler karşılaştırılıyor…');const imChk0=base.imChk;
  const RI={},dup={};for(const f of files)if(f.name.startsWith('i-')){try{const k=decodeURIComponent(f.name.slice(2));f.size=+(f.size||0);if(RI[k])(dup[k]=dup[k]||[RI[k]]).push(f);RI[k]=f}catch(e){}}
  // v807: her resmi tek tek açmak yerine yalnız yeni eklenen ya da değiştirilen resimlere bakılır (putImgs işaretler). Haftada bir ve geri yükleme sonrası tam tarama.
  const mark=typeof lxImgMarks==='function'?lxImgMarks():null,LI=await localSizes(base,RI,mark,recovering||pass.fresh);
  // v809: aynı resmin Drive'da iki kopyası varsa telefondakiyle aynı olanı geçerlidir (her seferinde yeniden inip çıkmasın)
  for(const k in dup){const a=dup[k];RI[k]=a.find(f=>f.size===LI[k])||a.find(f=>f.size===base.im[k])||a.reduce((x,y)=>y.id<x.id?y:x)}
  const up=[],down=[];
  // v811: Gemini paketinden gelen resim Drive'da zaten var (paketin içinde): yeniden yüklenmez, yalnız kaydı eşitlenir (gemdrive.js lxGemRef)
  let ref=new Map();if(typeof lxGemRef!=='undefined'){const rf=F.gemref,rh=rf&&rf.appProperties&&rf.appProperties.h,o=await lxGemRef.merge(rf&&rh!==base.gr?JSON.parse(await getText(rf.id)):null),str=JSON.stringify(o),h=h53(str);
   if(rh!==h&&(Object.keys(o.p).length||Object.keys(o.x).length))await put('gemref',str,'application/json',rf&&rf.id,{h});if(base.gr!==h){base.gr=h;dirty=true}ref=lxGemRef.names(o)}
  const miss=[...ref.keys()].filter(k=>!(k in LI)&&!RI[k]);
  for(const k in LI){const r=RI[k];if(!r){if(ref.has(k)){if(base.im[k]!==LI[k]){base.im[k]=LI[k];dirty=true}}else up.push(k)}else{const rs=+r.size,b=base.im[k];if(rs!==LI[k]){if(b!==undefined&&LI[k]!==b&&rs===b)up.push(k);else if(b!==undefined&&rs!==b&&LI[k]===b)down.push(k);else if(b===undefined)down.push(k);else up.push(k)/* v805: iki tarafta da değişmiş: bu cihazdaki resim geçerli, sessizce atlanmaz */}else if(b!==rs){base.im[k]=rs;dirty=true}}}
  for(const k in RI)if(!(k in LI))down.push(k);
  let nu=0,nd=0;const matched=Object.keys(LI).filter(k=>RI[k]&&+RI[k].size===LI[k]).length,total=matched+up.length+down.length;
  // v809: az resim varsa yalnız onlar sayılır ("36.010/36.020" yerine "0/10"); ilk büyük yüklemede toplam ilerleme kalır
  const job=up.length+down.length,few=job*5<total,seenN=n=>few?n+'/'+job:(matched+n)+'/'+total,imgText=n=>(few?'Yeni resimler: ':'Resimler: ')+seenN(n)+' · '+(job-n)+' kaldı';
  const imgProgress=()=>{if(job)say(imgText(nu+nd))};
  imgProgress();
  // v756: many missing pictures go up through the service worker (drive-up.js),
  // so the upload continues with the screen off. This page only watches,
  // renews the Google session and restarts the worker when it stops.
  const worker=typeof lxUp!=='undefined'&&navigator.locks&&navigator.serviceWorker&&navigator.serviceWorker.controller;
  if(worker&&up.length>=12){
   const grantNow=()=>{const t=JSON.parse(localStorage.getItem(TOK)||'null');if(!t||!t.tok)throw new Error('GIRIS');return t};
   const renew=async()=>{if(!cached()){if(perm())await token();else try{await silentToken()}catch(e){await token()}}return grantNow()};
   let t=await renew();
   const wjob=await lxUp.start(up.map(k=>[k,RI[k]?RI[k].id:'']),t.tok,t.exp,permJob());
   const kick=()=>{const w=navigator.serviceWorker.controller;if(w)w.postMessage({type:lxUp.name})};
   kick();let seen=-1,moved=Date.now();
   for(;;){
    if(stopReq){await lxUp.stop();throw new Error('DURDURULDU')}
    await sleep(1500);
    const m=await lxUp.read();
    if(!m||m.id!==wjob.id)throw new Error('Ağ hatası. Yükleme sırası değişti.');
    if(m.done!==nu){nu=m.done;say(imgText(nu+nd)+' · ekran kapalıyken de sürer')}
    if(m.state==='done')break;
    if(m.state==='error')throw new Error('Drive yüklemesi durdu: '+m.msg);
    if(m.state==='stopped')throw new Error('DURDURULDU');
    if(m.state==='auth'||(!cached()&&!(m.self&&perm()&&m.state==='active'))){t=await renew();await lxUp.grant(t.tok,t.exp,permJob());kick();moved=Date.now();continue}
    if(m.state==='waiting'){if(navigator.onLine!==false){await lxUp.grant(t.tok,t.exp,permJob());kick()}moved=Date.now();continue}
    // Active but silent: the browser stopped the worker. Start the next run.
    if(m.done!==seen){seen=m.done;moved=Date.now()}
    else if(Date.now()-moved>8000){moved=Date.now();if(!(await navigator.locks.query()).held.some(l=>l.name===lxUp.name))kick()}
   }
   for(const k of up)base.im[k]=LI[k];
   // Arka plan yüklemesinin kimlikleri burada bilinmez; akış henüz doğrulanmadıysa sonraki sefer tam liste alınır.
   {const c=await kvGet(LISTKV);if(c&&!c.ok)await kvPut(LISTKV,null)}
   await kvPut('sync',base)
  }else
  await pool(up,4,async k=>{const b=await getImg(k);if(!b)return;const r=RI[k];await put('i-'+encodeURIComponent(k),b,b.type||'application/octet-stream',r&&r.id,{});base.im[k]=b.size;nu++;if((nu+nd)%10===0||matched+nu+nd===total)imgProgress();if(nu%150===0)await kvPut('sync',base)});
  let batch=[];
  const flushImages=async()=>{if(!batch.length)return;const x=batch;batch=[];await putImgs(x);for(const [kk,b] of x){base.im[kk]=b.size;nd++;try{delete urls[kk];delete dataUrls[kk]}catch(e){}}imgProgress()};
  // Commit downloaded images even when stopped; only acknowledge successful writes.
  try{await pool(down,4,async k=>{const r=RI[k],b=await getBlob(r.id);batch.push([k,b]);if(batch.length>=20)await flushImages()})}
  finally{await flushImages()}
  if(miss.length)try{nd+=await lxGemRef.pull(miss,ref,say)}catch(e){if(stopReq)throw new Error('DURDURULDU')}
  if(mark)lxImgMarks(true);
  if(dirty||up.length||down.length||base.imChk!==imChk0)await kvPut('sync',base);
  if(applied||nd){save();try{await flush()}catch(e){}if(!document.body.classList.contains('reviewing')){try{draw()}catch(e){}}}
  clearPending();seenDV=dvAtStart;seenPos=posAtStart;lastRun=Date.now();localStorage.setItem(LAST,String(lastRun));localStorage.setItem(GN,String(Object.keys(D.words).length));localStorage.removeItem(ERR);localStorage.removeItem('lexora-gneed');localStorage.setItem(ON,'1');
  return{words:Object.keys(D.words).length,batch:pass.count,noBase:noBaseN,stale:staleN,applied,up:nu,down:nd,sec:Math.round((Date.now()-t0)/1000)};
 }catch(e){
  try{if(base)await ckpt()}catch(x){clearPending();throw x}
  if(e.name==='TimeoutError')e=new Error('Ağ hatası. Drive yanıt vermedi.');
  if(transient(e.message)&&!stopReq)retryLater();else clearPending();
  throw e
 }finally{try{awake&&awake.release()}catch(e){}activePass=null;busy=false;inter=false;if(!resumeWanted||stopReq)setMsg('');await refreshConflictPanel()}}

// ---------- arayüz ----------
const fmt=t=>new Date(+t).toLocaleString('tr',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
function conflictVersion(w,title){
 const escText=v=>esc(String(v===undefined||v===null||v===''?'—':v));
 const date=t=>Number.isFinite(t)&&t>0&&t<=8640000000000000?fmt(t):'Bilinmiyor';
 return '<div style="border:1px solid var(--line, #8885);border-radius:12px;padding:12px;min-width:0;overflow-wrap:anywhere">'+
  '<b>'+title+'</b><p style="margin:8px 0"><b>Türkçe:</b> '+escText(w.tr)+'<br><b>İngilizce:</b> '+escText(w.en)+'<br><b>Seviye:</b> '+escText(w.s===2?5:w.lv)+' · <b>Tekrar:</b> '+escText(w.sc&&w.sc.reps)+'<br><b>Son içerik düzenlemesi:</b> '+escText(date(w.amod))+'<br><b>Son çalışma:</b> '+escText(date(w.sc&&w.sc.lr))+'</p>'+
  '<details><summary>Tüm kart alanları</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere;max-height:240px;overflow:auto;font-size:12px">'+esc(JSON.stringify(w,null,2))+'</pre></details></div>';
}
function conflictPanelHtml(base,copies){
 const entries=Object.values(base&&base.wconf||{}),x=entries.find(c=>!c.choice)||entries[0];
 const archive=(KEEP_LOST||x)&&copies&&copies.length?'<button type="button" class="lx-btn lx-btn-secondary" style="min-height:44px;width:100%;margin-top:8px" onclick="syncConflictDownload()">Çakışma kopyalarını indir ('+copies.length+')</button>':'';
 // v781: bekleyen çakışma yokken bu düğme bir iş istemez; öyle olduğunu söyle.
 if(!x)return archive&&archive+'<small style="display:block;margin-top:4px;opacity:.75">Yapman gereken bir şey yok: bunlar, daha önce çözülen çakışmalarda yerini kaybeden sürümlerin bu cihazdaki kopyası.</small>';
 if(!/^[a-z0-9]+$/.test(x.id))return archive;
 if(activePass?.device)return '<div role="status" style="padding:12px;background:var(--soft);border-radius:14px">Bu eşitlemede çakışan kelimeler için bu cihaz seçildi.</div>'+archive;
 if(activePass&&!activePass.open)return archive;
 const n=entries.filter(c=>!c.choice).length;
 const stamp=w=>Math.max(Number.isFinite(w&&w.amod)?w.amod:0,Number.isFinite(w&&w.sc&&w.sc.lr)?w.sc.lr:0),sl=stamp(x.local),sr=stamp(x.remote),newer=sl>sr?'L':sr>sl?'R':'';
 const bulk=`<div style="display:grid;gap:10px;margin:6px 0;overflow-wrap:anywhere">
  <b>Kelime çakışmaları</b>
  <small>Bu eşitlemede çözülemeyen tüm kelimelerde telefonundaki kaydın tamamı kullanılır. Drive’daki diğer sürümler bu cihazda saklanır.</small>
  <button type="button" id="sync-use-device" class="lx-btn lx-btn-primary" style="width:100%;min-height:50px;white-space:normal" onclick="syncUseDevice()">Tümünde bu cihazı koru</button>
  </div>`;
 if(busy)return bulk+archive;
 return bulk+`<details style="min-width:0;overflow-wrap:anywhere"><summary style="min-height:48px;display:flex;align-items:center;justify-content:space-between"><b>Tek tek incele${n?' ('+n+')':''}</b><span aria-hidden="true">⌄</span></summary><b>${esc(x.k)}</b>`+
  '<div style="display:grid;gap:8px;min-width:0">'+conflictVersion(x.local,'Bu cihaz')+conflictVersion(x.remote,'Google Drive')+'</div>'+
  (x.choice?'<p>Seçim kaydedildi. Eşitleme tamamlanmadı; yeniden dene veya seçimini değiştir.</p>':'')+
  `<div style="display:grid;gap:8px;margin-top:12px"><button type="button" class="lx-btn ${newer==='R'?'lx-btn-secondary':'lx-btn-primary'}" style="min-height:44px" onclick="syncConflictChoose('${x.id}','L')">Bu cihazdaki kaydı koru${newer==='L'?' · daha yeni':''}</button><button type="button" class="lx-btn ${newer==='R'?'lx-btn-primary':'lx-btn-secondary'}" style="min-height:44px" onclick="syncConflictChoose('${x.id}','R')">Drive’daki kaydı koru${newer==='R'?' · daha yeni':''}</button></div></details>`+archive;
}
async function refreshConflictPanel(){
 try{const host=document.getElementById&&document.getElementById('sync-conflicts');if(!host)return;const base=await kvGet('sync'),copies=await kvGet(CONFLICT_COPIES);if(document.getElementById('sync-conflicts')===host)host.innerHTML=conflictPanelHtml(base,copies)}
 catch(e){const host=document.getElementById&&document.getElementById('sync-conflicts');if(host)host.textContent='Çakışma bilgisi okunamadı. Eşitlemeyi tekrar dene.'}
}
window.syncUseDevice=async function(){
 if(stopReq&&busy||busy&&!activePass?.open||activePass?.device)return;
 if(!confirm('Bu eşitlemedeki tüm çözülmemiş kelime çakışmalarında bu cihazdaki kaydın tamamı kullanılsın mı? Drive’daki diğer sürümler önce bu cihaza kopyalanacak. Yalnızca Drive’da bulunan kelimeler korunacak.'))return;
 if(activePass){
  activePass.device=true;
  await refreshConflictPanel();
  return
 }
 await window.syncNow(DEVICE_BATCH)
};
window.syncConflictChoose=async function(id,choice){
 if(busy){toast('Eşitleme sürüyor. Toplu seçimi kullanabilir veya bitmesini bekleyebilirsin.');return}
 if(!confirm((choice==='L'?'Bu cihazdaki':'Drive’daki')+' kaydın tamamı geçerli olacak. Diğer sürüm yerel çakışma kopyasında korunacak. Onaylıyor musun?'))return;
 try{
  const left=await chooseConflict(id,choice);await refreshConflictPanel();
  if(left){const d=document.querySelector('#sync-conflicts details');if(d)d.open=true;toast(left+' seçim kaldı.');return}
  await window.syncNow()
 }catch(e){toast(e.message);await refreshConflictPanel()}
};
window.syncConflictDownload=async function(){
 try{const copies=await kvGet(CONFLICT_COPIES);if(!Array.isArray(copies)||!copies.length)return;const url=URL.createObjectURL(new Blob([JSON.stringify(copies,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='lexora-cakisma-kopyalari-'+Date.now()+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}catch(e){toast('Çakışma kopyaları indirilemedi: '+e.message)}
};
window.syncPending=pending;
window.syncStatusLine=function(){
 if(restorePaused())return'<span class="bad">Geri yükleme sonrası Drive eşitlemesi duraklatıldı. Devam etmek için Şimdi eşitle’ye dokun.</span>';
 if(!busy&&autoEnabled()&&window.syncPending?.())return '<span>Yarım kalan eşitleme var. '+(navigator.onLine===false?'Bağlantı bekleniyor.':'Drive kayıtları kontrol edilerek devam edilecek.')+'</span>';
 const last=localStorage.getItem(LAST),raw=localStorage.getItem(ERR);
 const err=busy?'':/Ağ hatası|Failed to fetch/i.test(raw||'')?'Eşitleme sırasında bağlantı kesildi.':raw;
 if(!localStorage.getItem(CID))return'<span>Drive bağlantısı kurulmadı</span>';
 return '<span id="sst2">'+(last?'Son eşitleme: '+fmt(last):'Henüz eşitlenmedi')+'</span>'+(err?'<span class="bad">Son hata: '+esc(err)+'</span>':'')
};
function syncAction(){
 return lxIcon(busy?'pause':'repeat')+'<span>'+(busy?'Durdur':'Şimdi eşitle')+'</span><small>'+(busy?'Eşitleniyor…':'Yeni değişiklikleri Drive’a işle')+'</small>'
}
// v791: kalıcı oturum satırı. Sunucu hazırsa ve oturum yoksa tek düğme; varsa kısa durum.
function permRow(){
 if(typeof lxG==='undefined')return '';
 setTimeout(()=>{const was=lxG.ready();lxG.probe().then(now=>{if(now!==was&&typeof tab!=='undefined'&&tab==='bak'&&!busy)go('bak')})},0);
 if(perm()){const i=lxG.info();return '<small class="lx-perm-on" id="lx-perm">Kalıcı oturum açık'+(i&&i.email?' · '+esc(i.email):'')+' · ekran kapalıyken de yenilenir</small>'}
 if(permOffer())return '<button type="button" class="lx-btn lx-btn-secondary" id="lx-perm" onclick="syncPerm()">Kalıcı oturumu aç</button><small class="lx-perm-on">Bir kez Google izni ver; eşitleme 1 saat sonra kesilmez, ekran kapalıyken de sürer.</small>';
 return ''
}
window.syncBox=function(){
 setTimeout(refreshConflictPanel,0);
 const cid=localStorage.getItem(CID);
 const guide=`<details><summary>Kurulum adımları</summary><ol style="padding-left:18px;font-size:14px;line-height:1.5"><li><b>console.cloud.google.com</b> → yeni proje oluştur.</li><li><b>API'ler ve hizmetler → Kitaplık</b> → "Google Drive API" → Etkinleştir.</li><li><b>OAuth onay ekranı</b> (Google Auth Platform) → Harici → uygulama adı: Lexora, e-posta: kendi adresin. Sonunda <b>"Yayınla / In production"</b> yap (yoksa 7 günde bağlantı düşer).</li><li><b>Veri erişimi (Scopes)</b> → <code>.../auth/drive.appdata</code> (eşitleme) ve <code>.../auth/drive.file</code> (ZIP yedeği) ekle.</li><li><b>İstemciler → İstemci oluştur</b> → Tür: <b>Web uygulaması</b> → "Yetkili JavaScript kaynakları"na <code>https://pilotkelime.github.io</code> ekle → Oluştur.</li><li>Çıkan <b>İstemci kimliğini</b> (…apps.googleusercontent.com) aşağıya yapıştır ve ayrıca bir yere not et (yeni telefonda gerekecek).</li></ol><div class="lx-pair"><button type="button" class="lx-btn lx-btn-secondary" onclick="syncCopy('https://pilotkelime.github.io')">Adresi kopyala</button><button type="button" class="lx-btn lx-btn-secondary" onclick="syncCopy('https://www.googleapis.com/auth/drive.appdata')">Eşitleme iznini kopyala</button><button type="button" class="lx-btn lx-btn-secondary" onclick="syncCopy('https://www.googleapis.com/auth/drive.file')">Yedek iznini kopyala</button></div></details>`;
 const setup=`<div id="lx-drive-config" hidden>
    ${cid?`<b>Bağlantı ayarları</b>
      <small id="lz-account">ZIP hesabı · ${typeof lxZip!=='undefined'&&lxZip.account()?esc(lxZip.account()):'İlk bağlantıda hatırlanır'}</small>
      <button type="button" class="lx-btn lx-btn-secondary" onclick="lxZip.changeAccount()">Yedek hesabını değiştir</button>
      <small>Yeni cihazda aynı istemci kimliğini kullanabilirsin.</small>
      <div class="lx-pair"><button type="button" class="lx-btn lx-btn-secondary" onclick="syncCopy(localStorage.getItem('lexora-gclient'))">ID’yi kopyala</button><button type="button" class="lx-btn lx-btn-secondary" onclick="syncReset()">ID’yi değiştir</button></div>`
    :`<input id="gcid" placeholder="…apps.googleusercontent.com" aria-label="İstemci kimliği">
      <button type="button" class="lx-btn lx-btn-primary" onclick="syncSetId()">Bağlan</button>${guide}`}
  </div>`;
 return `<section class="box lx-bak-card lx-drive lx-data-drive" aria-label="Eşitleme">
    <div class="lx-data-drive-title">
      <span class="lx-crow-ico">${lxIcon('cloud')}</span>
      <div><b>Eşitleme</b><div class="lx-sync">${syncStatusLine()}</div></div>
      ${cid?`<button type="button" class="lx-drive-settings" aria-label="Bağlantı ayarları" aria-expanded="false" aria-controls="lx-drive-config" onclick="lxDataOpen('lx-drive-config',this)">${lxIcon('gear')}</button>`:''}
    </div>
    ${!cid?`<button type="button" class="lx-btn lx-btn-primary" aria-expanded="false" aria-controls="lx-drive-config" onclick="lxDataOpen('lx-drive-config',this)">Drive bağlantısını kur</button>`:''}
    ${setup}
    ${cid?`<div class="lx-drive-actions">
      <button type="button" id="syncgo" data-running="${busy}" onclick="syncGo()">${syncAction()}</button>
    </div>`:''}
    ${cid?permRow():''}
    <div id="sm" role="status">${busy?'Sürüyor: '+esc(curMsg):''}</div>
    <div id="sync-conflicts"></div>
    ${cid?`<label class="lx-data-auto"><span class="lx-crow-tx"><b>Otomatik eşitleme</b><small>Her değişiklik kendiliğinden Drive’a işlenir. Kesilirse uygulamaya döndüğünde devam eder.</small></span>
      <input id="lx-sync-auto" type="checkbox" role="switch" ${autoEnabled()?'checked':''} onchange="syncSetAuto(this.checked)"></label>`:''}
  </section>`
};
window.syncGo=function(){if(busy)window.syncStop();else window.syncNow()};
window.syncCopy=function(t){try{navigator.clipboard.writeText(String(t||'')).then(()=>toast('Kopyalandı'),()=>toast('Kopyalanamadı'))}catch(e){toast('Kopyalanamadı')}};
window.syncSetId=function(){const v=($('#gcid').value||'').trim();if(!/\.apps\.googleusercontent\.com$/.test(v)){$('#sm').textContent='Geçerli bir istemci kimliği değil (…apps.googleusercontent.com ile bitmeli).';return}localStorage.setItem(CID,v);go('bak')};
window.syncReset=function(){clearPending();if(typeof lxZip!=='undefined')lxZip.forget();localStorage.removeItem(CID);localStorage.removeItem(TOK);localStorage.removeItem(ON);go('bak')};
let curMsg='';
function setMsg(t,hideMs){curMsg=t;let b=document.getElementById('syncbar');if(!b){b=document.createElement('div');b.id='syncbar';b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:max(2px,env(safe-area-inset-top));z-index:99999;display:none;flex-direction:column;align-items:center;gap:6px;pointer-events:none;max-width:86vw';
 b.innerHTML='<span id="syncbar-t" role="button" tabindex="0" onclick="document.getElementById(\'syncpanel\').style.display=document.getElementById(\'syncpanel\').style.display===\'flex\'?\'none\':\'flex\'" style="pointer-events:auto;background:#0b1f3ad9;color:#fff;border-radius:12px;padding:3px 10px;font-size:11px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:86vw;box-shadow:0 1px 6px #0004"></span><div id="syncpanel" style="display:none;pointer-events:auto;background:#0b1f3a;color:#fff;border-radius:14px;padding:8px;gap:8px;align-items:center;box-shadow:0 4px 16px #0007"><button type="button" id="syncstop" onclick="syncStop()" style="min-height:44px;min-width:96px;border-radius:10px;border:1px solid #fff6;background:#ffffff1f;color:#fff;font-weight:600">■ Durdur</button><button type="button" onclick="document.getElementById(\'syncpanel\').style.display=\'none\';go(\'bak\')" style="min-height:44px;min-width:96px;border-radius:10px;border:1px solid #fff6;background:#ffffff1f;color:#fff;font-weight:600">Veri Merkezi</button><button type="button" onclick="document.getElementById(\'syncpanel\').style.display=\'none\'" style="min-height:44px;min-width:64px;border-radius:10px;border:1px solid #fff6;background:transparent;color:#fff">Gizle</button></div>';document.body.appendChild(b)}
 const inline=document.getElementById('sm');if(inline&&busy&&t)inline.textContent=t;
 document.getElementById('syncbar-t').textContent='☁️ '+t;{const g=document.getElementById('syncgo');if(g&&g.dataset.running!==String(busy)){
  g.dataset.running=String(busy);g.innerHTML=syncAction();
  const status=document.querySelector('.lx-data-drive .lx-sync');
  if(status)status.innerHTML=syncStatusLine()
 }}document.getElementById('syncstop').style.display=busy?'':'none';{const n=document.getElementById('nav'),q=n&&n.getBoundingClientRect();b.style.setProperty('--lx-syncbar-b',q&&q.height?Math.max(0,Math.round(innerHeight-q.top))+'px':'env(safe-area-inset-bottom)')}b.style.display=t?'flex':'none';if(!t)document.getElementById('syncpanel').style.display='none';if(hideMs)setTimeout(()=>{if(curMsg===t)setMsg('')},hideMs)}
window.syncStop=function(){localStorage.setItem(STOPPED,String(Date.now()+30*60*1000));stopActiveSync()};
window.lxDriveAudio=async function(key){const was=inter;inter=true;try{const q=encodeURIComponent("name='a-"+String(key).replace(/'/g,"\\'")+"'"),j=await (await api('https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q='+q+'&fields=files(id,size)')).json(),f=(j.files||[])[0];if(!f)throw new Error('Ses Drive\'da yok (ses eklenen cihaz henüz eşitlemedi)');return await getBlob(f.id)}finally{inter=was}};
async function fileByName(name){const safe=String(name).replace(/'/g,"\\'"),q=encodeURIComponent("name='"+safe+"'");const j=await(await api('https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q='+q+'&fields=files(id,name,size,appProperties)')).json();return(j.files||[])[0]||null}
window.lxDriveAudioReady=async function(){if(!localStorage.getItem(CID))throw new Error('Google Drive eşitlemesi kurulmadı');const was=inter;inter=true;stopReq=false;try{await token();return true}finally{inter=was}};
window.lxDriveSaveLessonAudio=async function(x,blob){if(!x||!x.id||!x.auLocal||!x.au||!blob)throw new Error('Ders sesi eksik');if(!localStorage.getItem(CID))throw new Error('Google Drive eşitlemesi kurulmadı');
 while(busy)await sleep(300);return syncGate(async()=>{if(restorePaused())throw new Error('Geri yükleme sonrası Drive eşitlemesi duraklatıldı.');const was=inter;inter=true;stopReq=false;try{await token();const key=decodeURIComponent(String(x.au).split('/').pop()),an='a-'+key,ln='L-'+x.id,af=await fileByName(an),lf=await fileByName(ln);
  await put(an,blob,blob.type||'audio/mpeg',af&&af.id,{});x.auDriveAt=Date.now();delete x.auDrivePending;x.mt=Date.now();save();const h=hj(x);await put(ln,JSON.stringify(x),'application/json',lf&&lf.id,{h});
  const base=(await kvGet('sync'))||{};base.th=base.th||{};base.th[x.id]=h;await kvPut('sync',base);localStorage.setItem(ON,'1');return true
 }finally{inter=was}})};
window.syncNow=async function(policy){if(busy){setMsg('Eşitleme arkada sürüyor: '+(curMsg||'devam ediyor'));const e=$('#sm');if(e)e.textContent='Arkada sürüyor; istediğin ekrana geçebilirsin.';return}
 resumeWanted=true;localStorage.removeItem(STOPPED);
 let wl=null;try{wl=await navigator.wakeLock.request('screen')}catch(e){}const m=$('#sm');const say=t=>{setMsg(t);const e=$('#sm');if(e)e.textContent=t};say('Başlıyor…');if(m)m.scrollIntoView({block:'center'});
 try{const r=await run(say,true,policy);if(!r){say('Eşitleme zaten sürüyordu.');return}resumeWanted=false;setTimeout(()=>{try{window.lxAutoCycle&&window.lxAutoCycle()}catch(e){}},1500);const fin='✅ Eşitlendi: '+r.words+' kelime'+(r.batch?' · '+r.batch+' çakışma çözüldü':'')+' · ↑'+r.up+' ↓'+r.down+' resim · '+r.sec+' sn'+(r.applied?' · '+r.applied+' değişiklik alındı':'');say(fin);{const q=document.querySelector('.lx-sync');if(q)q.innerHTML=syncStatusLine()}setMsg(fin,6000);const s=$('#sst');if(s)s.textContent='Son eşitleme: '+fmt(Date.now())}
 catch(e){if(e.message==='DURDURULDU'){resumeWanted=false;say('⏸ Durduruldu. Şimdi eşitle’ye basınca kaldığı yerden devam eder.');setMsg('⏸ Eşitleme durduruldu',6000)}else{resumeWanted=transient(e.message);localStorage.setItem(ERR,e.message);say('Eşitleme kesildi: '+e.message+(e.message.startsWith('Kelime çakışması:')?'':' — yeniden eşitlemeyi deneyebilirsin.'));setMsg('Eşitleme kesildi: '+e.message,8000)}}finally{try{wl&&wl.release()}catch(e){}}};
window.syncNag=function(){if((localStorage.getItem(ERR)||'').startsWith('Kelime çakışması:'))return'<div class="box nag" onclick="go(\'bak\')">⚠️ Kelime çakışması var. Çözmek için Veri Merkezi’ne dokun.</div>';if(restorePaused()&&localStorage.getItem(CID))return'<div class="box nag" onclick="go(\'bak\')">☁️ Geri yükleme sonrası Drive eşitlemesi duraklatıldı. Veri Merkezi’ne dokun.</div>';if(!autoEnabled()||!localStorage.getItem(CID)||localStorage.getItem(ON)!=='1')return'';const last=+localStorage.getItem(LAST)||0,age=last?Math.floor((Date.now()-last)/864e5):null;if(last&&Date.now()-last<36*3600*1000)return'';if(cached()&&last&&Date.now()-last<3*864e5)return'';return`<div class="box nag" onclick="syncNow2()">☁️ ${age===null?'Henüz eşitlenmedi.':age<1?'Son eşitlemenin üzerinden bir gün geçti.':age+' gündür eşitlenmedi.'} Şimdi eşitlemek için dokun.</div>`};
window.syncNow2=async function(){try{toast('☁️ Eşitleniyor…');const r=await run(()=>{},true);if(r)setTimeout(()=>{try{window.lxAutoCycle&&window.lxAutoCycle()}catch(e){}},1500);toast(r?'☁️ Eşitlendi'+(r.applied||r.down?' (yeni veri alındı)':''):'☁️ Eşitleme zaten sürüyor')}catch(e){localStorage.setItem(ERR,e.message);toast('Eşitleme başarısız: '+e.message)}};
// otomatik: açılışta ve ara sıra (jeton geçerliyse sessizce)
async function auto(){if(restNow())return;if(pending())return reconnect();if(localStorage.getItem(ERR)?.startsWith('Kelime çakışması:')||!autoEnabled()||window.lexoraRestoreStale()||restorePaused()||gateBusy||busy||localStorage.getItem(ON)!=='1'||!window.booted)return;if(!cached()&&perm()){try{await token();localStorage.removeItem(NEED)}catch(e){return}}if(!cached()){if(Date.now()-lastSilent<30*60*1000||Date.now()-(+localStorage.getItem(LAST)||0)<20*3600*1000)return;lastSilent=Date.now();try{await silentToken();localStorage.removeItem(NEED)}catch(e){localStorage.setItem(NEED,'1');return}}if(!autoEnabled()||document.body.classList.contains('reviewing'))return;if(DV===seenDV&&(window._posN||0)===seenPos&&Date.now()-lastRun<10*60*1000)return;
 try{await run(()=>{},false)}catch(e){if(e.message!=='GIRIS'&&e.message!=='DURDURULDU')localStorage.setItem(ERR,e.message)}}
setTimeout(auto,2000);setInterval(auto,3*60*1000);
// Never open an OAuth popup from a background event. Resume even a first
// interrupted sync, provided automatic sync is enabled and the grant is valid.
async function reconnect(){
 if(!window.booted&&pending()&&autoEnabled()){setTimeout(reconnect,3000);return}
 if(restNow()||!autoEnabled()||!window.booted||busy||gateBusy||stopReq||restorePaused()||window.lexoraRestoreStale()||navigator.onLine===false||!(cached()||perm()))return;
 if(localStorage.getItem(PENDING)&&!pending())return;
 if(!pending()&&!resumeWanted&&!transient(localStorage.getItem(ERR)))return;
 resumeWanted=false;
 try{
  const result=await run(()=>{},false);
  if(result){
   const status=document.querySelector('.lx-data-drive .lx-sync');if(status)status.innerHTML=syncStatusLine();
   const message=document.getElementById('sm');if(message)message.textContent='Bağlantı yeniden kuruldu. Eşitleme tamamlandı.'
  }
 }catch(e){if(!['DURDURULDU','GIRIS'].includes(e.message))localStorage.setItem(ERR,e.message)}
}
window.addEventListener?.('online',()=>setTimeout(reconnect,600));
if(transient(localStorage.getItem(ERR)))setTimeout(reconnect,5000);
window.addEventListener?.('pageshow',()=>{if(pending())setTimeout(reconnect,600)});
document.addEventListener('resume',()=>{if(pending())setTimeout(reconnect,600)});
document.addEventListener('visibilitychange',()=>{
 if(document.visibilityState!=='visible')return;
 if(autoEnabled()&&!busy&&!stopReq&&(pending()||resumeWanted||localStorage.getItem(ERR)))setTimeout(reconnect,600);
 if(Date.now()-lastRun>(localStorage.getItem(ERR)?20*1000:5*60*1000))setTimeout(auto,800)
});
window.syncDebug={token,permConnect,perm,permOffer,pending,setInter:v=>{inter=!!v},staleRemote,h53,decide,shard,auto,silentToken,wordHashes,mergeWord,chooseConflict,conflictPanelHtml,idleSide,noBaseMerge,ovTop,ovEff};
})();
