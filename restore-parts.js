// Resumable, non-destructive ZIP staging. Separate DB: never delete kelime-data/kelime-img.
(function(){
const DB='lexora-restore-stage',STORE_VERSION=1;let dbp=null,busy=false;
const show=t=>{const e=document.getElementById('bm');if(e)e.textContent=t};
const escText=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function db(){return dbp||(dbp=new Promise((ok,no)=>{const r=indexedDB.open(DB,STORE_VERSION);r.onupgradeneeded=()=>{const d=r.result;for(const n of ['meta','parts','keys'])if(!d.objectStoreNames.contains(n))d.createObjectStore(n)};r.onsuccess=()=>{const d=r.result;d.onversionchange=()=>{d.close();dbp=null};ok(d)};r.onerror=()=>{dbp=null;no(r.error)};r.onblocked=()=>{dbp=null;no(Error('Hazırlık deposu başka pencerede açık.'))}}))}
async function read(store,key){const d=await db();return new Promise((ok,no)=>{const r=d.transaction(store).objectStore(store).get(key);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function gate(task){if(busy)throw Error('Bir hazırlık veya geri yükleme işlemi sürüyor.');busy=true;try{if(navigator.locks?.request)return await navigator.locks.request('lexora-restore-stage',{ifAvailable:true},lock=>{if(!lock)throw Error('Başka bir pencerede yedek hazırlığı sürüyor.');return task()});return await task()}finally{busy=false}}
function parseName(name){
 const m=/^(kelime-yedek-\d{4}-\d{2}-\d{2}_\d{2}-\d{2})(?:-parca(\d+)of(\d+))?\.zip$/i.exec(name);
 if(!m){if(!/\.zip$/i.test(name))throw Error('ZIP dosyası seç.');return {set:name,part:1,total:1,custom:true}}
 const part=Number(m[2]||1),total=Number(m[3]||1);
 if(!Number.isSafeInteger(part)||!Number.isSafeInteger(total)||part<1||total<1||part>total||total>10000)throw Error('Parça numarası geçersiz.');
 return {set:m[1],part,total,custom:false};
}
/* v1078 (kılavuz E8): kimliği olan yedekte dosya adına bakılmaz; telefon adı değiştirse de (… (1).zip) parça tanınır */function sameSet(a,b){return a.total===b.total&&a.id===b.id&&(!!a.id||a.set===b.set)}
function missing(m){const got=new Set(m.received);return Array.from({length:m.total},(_,i)=>i+1).filter(i=>!got.has(i))}
function validData(o,total){return o&&o.app==='kelime-atolyesi'&&o.data&&o.data.words&&typeof o.data.words==='object'&&!Array.isArray(o.data.words)&&Array.isArray(o.data.texts)&&Number(o.parts||1)===total&&Number.isFinite(o.at)}
async function inspect(blob,name,verify=true){
 if(typeof JSZip==='undefined')throw Error('ZIP okuyucu yüklenemedi. İnternet bağlantısını kontrol et.');
 const n=parseName(name),z=await JSZip.loadAsync(blob,{checkCRC32:verify}),j=z.file('veri.json'),mf=z.file('lexora-part.json');let id=null,summary=null;
 if(mf){const v=JSON.parse(await mf.async('string'));if(!v||v.app!=='kelime-atolyesi'||v.v!==1||typeof v.id!=='string'||!v.id||!Number.isSafeInteger(v.part)||!Number.isSafeInteger(v.total)||v.part<1||v.part>v.total||v.total>10000)throw Error('Parça kimliği bozuk.');if(n.custom){n.part=v.part;n.total=v.total}if(v.part!==n.part||v.total!==n.total)throw Error('Parça kimliği veya numarası dosya adıyla uyuşmuyor.');id=v.id}
 if(!!j!==(n.part===1))throw Error('veri.json yalnızca ilk parçada bulunmalıdır.');
 if(j){const o=JSON.parse(await j.async('string'));if(!validData(o,n.total))throw Error('Yedek verisi bozuk veya parça sayısı hatalı.');summary={at:o.at,words:Object.keys(o.data.words).length,texts:o.data.texts.length}}
 const entries=[],keys=new Set();
 for(const f of Object.values(z.files)){if(f.dir)continue;if(f.name==='veri.json'||f.name==='lexora-part.json')continue;
  if(!f.name.startsWith('resimler/')||f.name.slice(9).includes('/')||f.unsafeOriginalName&&f.unsafeOriginalName!==f.name)throw Error('Beklenmeyen dosya yolu: '+f.name);
  const k=decodeURIComponent(f.name.slice(9));if(!k||['__proto__','constructor','prototype'].includes(k)||keys.has(k))throw Error('Geçersiz veya tekrarlı resim kimliği.');
  keys.add(k);entries.push([k,f]);
 }
 return {...n,id,summary,entries,z};
}
// Read the current metadata inside the same transaction as the part + key inserts.
async function stagePut(file,info){const d=await db();return new Promise((ok,no)=>{
 const t=d.transaction(['meta','parts','keys'],'readwrite'),ms=t.objectStore('meta'),ps=t.objectStore('parts'),ks=t.objectStore('keys');let next,why='';
 t.oncomplete=()=>ok(next);t.onerror=t.onabort=()=>no(Error(why||(t.error?.name==='ConstraintError'?'Aynı resim başka bir parçada var; dosyaları kontrol et.':t.error?.name==='QuotaExceededError'?'Hazırlık için yeterli depolama alanı yok. Önceki parçalar korunuyor.':t.error?.message||'Hazırlık deposuna yazılamadı (boş alanı kontrol et).')));
 const r=ms.get('current');r.onsuccess=()=>{try{const m=r.result||{set:info.set,total:info.total,id:info.id,received:[],bytes:0,imageCount:0,summary:null};
  if(!sameSet(m,info))throw Error('Bu dosya başka bir yedek grubuna ait. Mevcut grubu tamamla veya hazırlığı temizle.');
  if(m.received.includes(info.part))throw Error('Parça '+info.part+' zaten hazır; tekrar sayılmadı.');
  next={...m,received:[...m.received,info.part].sort((a,b)=>a-b),bytes:m.bytes+file.size,imageCount:m.imageCount+info.entries.length,summary:info.summary||m.summary};
  ps.add({name:file.name,blob:file},info.part);for(const [k] of info.entries)ks.add(info.part,k);ms.put(next,'current');
 }catch(e){why=e.message;t.abort()}};})}
async function clear(){const d=await db();return new Promise((ok,no)=>{const t=d.transaction(['meta','parts','keys'],'readwrite');for(const n of ['meta','parts','keys'])t.objectStore(n).clear();t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)})}
async function status(){
 const e=document.getElementById('restoreStage');if(!e)return;
 try{const m=await read('meta','current');if(!m){e.textContent='Yedek parçalarını tek tek veya gruplar hâlinde seç. Hazırlanan parçalar cihazda saklanır; ZIP dosyalarının boyutu kadar ek boş alan gerekebilir.';return}
 const left=missing(m),complete=!left.length&&!!m.summary;
 e.innerHTML='<b>'+m.received.length+' / '+m.total+' parça hazır</b> · '+(m.bytes/1048576).toFixed(0)+' MB hazırlık<br><progress value="'+m.received.length+'" max="'+m.total+'" style="width:100%"></progress><br>'+
 (left.length?'Eksik: '+escText(left.slice(0,30).join(', '))+(left.length>30?' … ('+left.length+' eksik)':''):'Tüm parçalar doğrulandı.')+
 (m.id?'':'<br><small>Eski biçim: grup adı, parça sayısı ve ZIP bütünlüğü kontrol edildi. Aynı isimli farklı eski yedekler kesin ayırt edilemez.</small>')+
 (m.summary?'<br>'+m.summary.words+' kelime · '+m.summary.texts+' ders · '+m.imageCount+' resim':'')+
 '<div class="row lx-bak-actions">'+(complete?'<button type="button" class="lx-btn lx-btn-primary" onclick="restoreParts.apply()">Geri yükle</button>':'')+'<button type="button" class="lx-btn lx-btn-ghost" onclick="restoreParts.discard()">Hazırlığı temizle</button></div>';
 }catch(err){e.textContent='Hazırlık okunamadı: '+err.message}
}
async function pick(el){const files=Array.from(el.files||[]);el.value='';if(!files.length)return;
 try{await gate(async()=>{let done=0,errors=[];for(const f of files){show('Dosya doğrulanıyor: '+(done+1)+' / '+files.length+' · '+f.name);
  try{const info=await inspect(f,f.name);await stagePut(f,info)}catch(e){errors.push(f.name+': '+e.message)}done++;await status()}
  show(errors.length?'Bazı dosyalar kabul edilmedi: '+errors.slice(0,3).join(' | ')+(errors.length>3?' ve '+(errors.length-3)+' dosya daha.':''):'✅ Seçilen parçalar doğrulandı ve hazırlandı. Mevcut veriler değişmedi.');});
 }catch(e){show(e.message)}await status()}
async function discard(){if(!confirm('Sadece hazırlanan ZIP parçaları cihazdaki hazırlık deposundan silinsin mi? Asıl ZIP dosyaları ve Lexora verileri silinmez.'))return;try{await gate(clear);show('Hazırlık temizlendi.')}catch(e){show(e.message)}await status()}
async function getPart(i){const p=await read('parts',i);if(!p)throw Error('Hazırlanan '+i+'. parça bulunamadı.');return p}
function imageType(k){return /\.png$/i.test(k)?'image/png':/\.webp$/i.test(k)?'image/webp':/\.gif$/i.test(k)?'image/gif':'image/jpeg'}
async function imageBlob(k,f){return new Blob([await f.async('blob')],{type:imageType(k)})}
async function sameBytes(a,b){if(!a||!b||a.size!==b.size)return false;const step=1024*1024;for(let i=0;i<a.size;i+=step){const x=new Uint8Array(await a.slice(i,i+step).arrayBuffer()),y=new Uint8Array(await b.slice(i,i+step).arrayBuffer());for(let j=0;j<x.length;j++)if(x[j]!==y[j])return false}return true}
// Add only, never overwrite a live image. Partial additions after interruption are reusable.
async function addImages(batch){if(!batch.length)return;if(typeof lxImgTouch==='function')lxImgTouch();const d=await idb();await new Promise((ok,no)=>{const t=d.transaction('i','readwrite'),os=t.objectStore('i');for(const [k,b] of batch)os.add(b,k);t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)});for(const [k] of batch){delete mem[k];delete urls[k];delete dataUrls[k]}}
async function scanImages(m,write){
 for(let i=1;i<=m.total;i++){
  show((write?'Resimler yükleniyor: ':'Mevcut resimlerle karşılaştırılıyor: ')+i+' / '+m.total);
  const p=await getPart(i),info=await inspect(p.blob,p.name,false);
  if(!sameSet(m,info)||info.part!==i)throw Error('Hazırlanmış parça kimliği değişmiş.');
  let batch=[],size=0;for(const [k,f] of info.entries){const old=await restoreImageGet(k);if(old){const b=await imageBlob(k,f);if(!await sameBytes(old,b))throw Error('Mevcut resim ile yedekteki resim farklı: '+k+'. Güvenlik için üzerine yazılmadı.');continue}
   if(write){const b=await imageBlob(k,f);batch.push([k,b]);size+=b.size;if(batch.length>=20||size>=8*1048576){await addImages(batch);batch=[];size=0}}
  }
  if(write)await addImages(batch);
 }
}
async function apply(){
 try{await gate(async()=>{const m=await read('meta','current');if(!m||!m.summary||missing(m).length)throw Error('Önce tüm yedek parçalarını hazırla.');
  if(!confirm(m.received.length+' parça, '+m.summary.words+' kelime ve '+m.imageCount+' resim hazır. Mevcut kelime ve ders verileri yedekle değişir; önceki durum saklanır. Devam edilsin mi?'))return;
  // Full preflight before any live write; safeRestore locks sync and commits data only after images.
  await scanImages(m,false);
  const p=await getPart(1),z=await JSZip.loadAsync(p.blob),o=JSON.parse(await z.file('veri.json').async('string'));
  if(!validData(o,m.total))throw Error('İlk parça verisi bozuk.');
  await safeRestore(o.data,[],()=>scanImages(m,true));
  let cleanup='';try{await clear()}catch(e){cleanup=' Hazırlık dosyaları kaldı; istersen hazırlığı temizle.'}
  go('lib');toast('✅ Yedek geri yüklendi. Drive eşitlemesi duraklatıldı.'+cleanup);
 });}catch(e){show('Geri yüklenemedi: '+e.message+' — hazırlanan parçalar korunuyor; tekrar deneyebilirsin.')}await status()
}
window.restoreParts={pick,apply,discard,status};
// Test helpers for pure validation and the staging boundary.
window.restorePartsDebug={parseName,sameSet,missing,inspect,stagePut,read,clear,sameBytes,scanImages,addImages};
})();
