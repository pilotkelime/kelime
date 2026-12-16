// Tam yedek: kelimeler, ilerleme, dersler ve resimler tek .zip dosyasında.
async function allImgs(){const db=await idb();return new Promise((ok,no)=>{const out=[],r=db.transaction('i').objectStore('i').openCursor();
 r.onsuccess=()=>{const c=r.result;if(c){if(!String(c.key).startsWith('t:'))out.push([c.key,c.value]);c.continue()}else ok(out)};r.onerror=()=>no(r.error)})}
const ymd=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'_'+p(d.getHours())+'-'+p(d.getMinutes())};
const PART=40*1048576;
async function makeBackup(say){say=say||(()=>{});if(typeof JSZip==='undefined')throw new Error('JSZip yüklenemedi (internet gerekli). Bağlantıyı kontrol edip tekrar dene.');
 say('1/3 Resimler okunuyor…');const imgs=await allImgs().catch(()=>[]);const bt=Date.now();
 const groups=[[]];let sz=0;for(const it of imgs){const b=(it[1]&&it[1].size)||0;if(sz+b>PART&&groups[groups.length-1].length){groups.push([]);sz=0}groups[groups.length-1].push(it);sz+=b}
 const parts=[],N=groups.length,d=ymd();
 for(let g=0;g<N;g++){say('2/3 Parça '+(g+1)+'/'+N+' hazırlanıyor ('+groups[g].length+' resim)…');await new Promise(r=>setTimeout(r,30));
  const z=new JSZip();if(g===0)z.file('veri.json',JSON.stringify({app:'kelime-atolyesi',v:2,at:bt,parts:N,data:D}));
  const m=z.folder('resimler');groups[g].forEach(([k,b])=>m.file(encodeURIComponent(k),b));
  const blob=await z.generateAsync({type:'blob',compression:'STORE'},mt=>say('3/3 Parça '+(g+1)+'/'+N+' dosyası oluşturuluyor… %'+Math.round(mt.percent)));
  parts.push({blob,name:'kelime-yedek-'+d+(N>1?'-parca'+(g+1)+'of'+N:'')+'.zip',n:groups[g].length})}
 D.lastBackup=bt;save();
 return{parts,n:imgs.length,mb:parts.reduce((a,p)=>a+p.blob.size,0)/1048576}}
async function backupDownload(){const m=$('#bm');m.textContent='Hazırlanıyor… (resim çoksa 1–2 dk sürebilir, ekranı kapatma)';m.scrollIntoView({block:'center'});
 try{const{parts,n,mb}=await makeBackup(t=>{m.textContent=t});
  for(const p of parts){const a=document.createElement('a');a.href=URL.createObjectURL(p.blob);a.download=p.name;document.body.append(a);a.click();a.remove();await new Promise(r=>setTimeout(r,800))}
  m.innerHTML=`✅ ${parts.length} dosya indirildi (${Object.keys(D.words).length} kelime, ${n} resim, ${mb.toFixed(0)} MB). Telefonda <b>İndirilenler</b> klasöründe: <b>${parts.map(p=>p.name).join('</b>, <b>')}</b>.${parts.length>1?'<br>Geri yüklerken tüm parçaları birlikte seç.':''}`;draw2()}
 catch(e){m.textContent='Yedek alınamadı: '+e.message}}
async function backupShare(){const m=$('#bm');m.textContent='Hazırlanıyor… (resim çoksa 1–2 dk sürebilir, ekranı kapatma)';m.scrollIntoView({block:'center'});
 try{const{parts}=await makeBackup(t=>{m.textContent=t}),fs=parts.map(p=>new File([p.blob],p.name,{type:'application/zip'}));
  if(!navigator.canShare||!navigator.canShare({files:fs}))throw new Error('Bu tarayıcı dosya paylaşmayı desteklemiyor. İndir düğmesini kullan.');
  await navigator.share({files:fs,title:'Lexora yedek'});m.textContent='✅ Paylaşıldı ('+fs.length+' dosya). Drive veya e-postaya kaydettiysen yedeğin güvende.';draw2()}
 catch(e){if(e.name!=='AbortError')m.textContent=e.message;else m.textContent=''}}
let pendingRestore=null;
// Independent of rolling daily snapshots; keep the state immediately before a restore.
const RESTORE_RECOVERY='restoreRecovery',RESTORE_RECOVERY_META='restoreRecoveryMeta';
async function restoreRecoveryGet(key=RESTORE_RECOVERY){const db=await dataDb();return new Promise((ok,no)=>{const r=db.transaction('kv').objectStore('kv').get(key);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function restoreKv(write){const db=await dataDb();return new Promise((ok,no)=>{const t=db.transaction('kv','readwrite');t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error);try{write(t.objectStore('kv'))}catch(e){try{t.abort()}catch(_){}no(e)}})}
async function restoreImageGet(k){const db=await idb();return new Promise((ok,no)=>{const r=db.transaction('i').objectStore('i').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function safeRestore(next,images=[]){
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
async function backupPick(el){const fl=[...el.files],m=$('#bm');if(!fl.length)return;m.textContent='Okunuyor…';
 try{let o=null;const zs=[];for(const f of fl){const z=await JSZip.loadAsync(f);zs.push(z);const j=z.file('veri.json');if(j){o=JSON.parse(await j.async('string'));if(o.app!=='kelime-atolyesi'||!o.data||!o.data.words||!Array.isArray(o.data.texts))throw new Error('Yedek dosyası bozuk.')}}
  if(!o)throw new Error('veri.json bulunamadı. Bu bir Kelime Atölyesi yedeği değil ya da 1. parça seçilmedi.');
  if(o.parts&&o.parts>fl.length)throw new Error('Yedek '+o.parts+' parçadan oluşuyor, '+fl.length+' dosya seçtin. Hepsini birlikte seç.');
  const files=[];zs.forEach(z=>Object.values(z.files).filter(x=>!x.dir&&x.name.startsWith('resimler/')).forEach(x=>files.push(x)));pendingRestore={o,files};
  m.innerHTML=`<div class="box"><b>${new Date(o.at).toLocaleString('tr')}</b> tarihli yedek: ${Object.keys(o.data.words).length} kelime, ${o.data.texts.length} ders, ${files.length} resim.<br>Geri yüklersen bu telefondaki mevcut veriler <b>yedektekilerle değişir</b>.<div class="row lx-bak-actions"><button type="button" class="lx-btn lx-btn-primary" onclick="backupRestore()">Geri yükle</button><button type="button" class="lx-btn lx-btn-ghost" onclick="pendingRestore=null;$('#bm').textContent=''">Vazgeç</button></div></div>`}
 catch(e){m.textContent='Okunamadı: '+e.message}el.value=''}
async function backupRestore(){const p=pendingRestore,m=$('#bm');if(!p)return;m.textContent='Geri yükleniyor…';
 try{const list=[];for(const x of p.files){const k=decodeURIComponent(x.name.slice('resimler/'.length));const b=await x.async('blob');list.push([k,new Blob([b],{type:/png$/i.test(k)?'image/png':/webp$/i.test(k)?'image/webp':'image/jpeg'})])}
  await safeRestore(p.o.data,list);pendingRestore=null;
  go('lib');$('#v').insertAdjacentHTML('afterbegin',`<div class="box">✅ Yedek geri yüklendi: ${Object.keys(D.words).length} kelime, ${list.length} resim. Drive eşitlemesi duraklatıldı; önceki kopya Yedek ekranında.</div>`)}
 catch(e){m.textContent='Geri yüklenemedi: '+e.message}}
function backupAge(){if(!D.lastBackup)return null;return Math.floor((Date.now()-D.lastBackup)/864e5)}
// v345: uyarı yalnız gerçekten korumasızsan çıkar: Drive eşitlemesi açık ve yakın zamanda çalıştıysa veri zaten Drive'da; "Sonra" 3 gün erteler.
function driveFresh(){try{if(localStorage.getItem('lexora-gsync')!=='1'||!localStorage.getItem('lexora-gclient'))return false;const t=+localStorage.getItem('lexora-gsynclast')||0;return Date.now()-t<3*864e5}catch(e){return false}}
function backupSnooze(ev){if(ev)ev.stopPropagation();try{localStorage.setItem('lexora-bak-snooze',String(Date.now()+3*864e5))}catch(e){}const n=document.querySelector('.nag.bak-nag');if(n)n.remove()}
function backupNag(){const n=memo('wcount',()=>Object.keys(D.words).length);if(n<10)return'';const sn=typeof syncNag==='function'?syncNag():'';if(driveFresh())return sn;const a=backupAge();if(a!==null&&a<7)return sn;
 try{if((+localStorage.getItem('lexora-bak-snooze')||0)>Date.now())return sn}catch(e){}
 return sn+`<div class="box nag bak-nag" onclick="go('bak')"><span>💾 ${localStorage.getItem('lexora-gclient')?(a===null?'Henüz hiç yedek almadın.':a+' gündür yedek almadın.')+' Yedek almak için dokun.':'Verilerin yalnızca bu telefonda duruyor. Drive\'a otomatik yedek kurmak için dokun.'}</span><button type="button" class="bak-snooze" onclick="backupSnooze(event)" aria-label="3 gün sonra hatırlat">Sonra</button></div>`}
// v345: günlük otomatik kopya (yalnız telefonun içinde, son 3 gün). Uygulama hatasına/yanlış geri yüklemeye karşı; telefon silinirse korumaz, onun için Drive eşitlemesi ya da zip yedeği gerekir.
const SNAPN=3;
async function snapGet(){try{const db=await dataDb();return await new Promise(ok=>{const r=db.transaction('kv').objectStore('kv').get('autosnap');r.onsuccess=()=>ok(r.result||[]);r.onerror=()=>ok([])})}catch(e){return[]}}
async function snapPut(v){const db=await dataDb();return new Promise((ok,no)=>{const t=db.transaction('kv','readwrite');t.objectStore('kv').put(v,'autosnap');t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)})}
async function autoSnap(force){try{if(!window.booted||typeof D==='undefined'||Object.keys(D.words||{}).length<10)return;const day=new Date().toISOString().slice(0,10),list=await snapGet();if(!force&&list[0]&&list[0].day===day)return;const data=JSON.stringify(D);if(data.length>60e6)return;list.unshift({day,at:Date.now(),words:Object.keys(D.words).length,texts:(D.texts||[]).length,data});await snapPut(list.slice(0,SNAPN));return true}catch(e){return false}}
async function snapRestore(i){const list=await snapGet(),s=list[i];if(!s)return;if(!confirm('Telefondaki mevcut veriler '+s.day+' tarihli otomatik kopyayla değişecek. Devam edilsin mi?'))return;try{await safeRestore(JSON.parse(s.data));go('lib');toast('✅ '+s.day+' tarihli kopya geri yüklendi. Drive eşitlemesi duraklatıldı.')}catch(e){toast('Geri yüklenemedi: '+e.message)}}
async function snapFill(){const el=document.getElementById('asn');if(!el)return;const list=await snapGet(),rec=await restoreRecoveryGet(RESTORE_RECOVERY_META).catch(()=>null);el.innerHTML='<div class="lx-bak-title">Otomatik kopyalar</div><p class="lx-bak-desc">Her gün telefonun içine son 3 günün kopyası kendiliğinden alınır. Yanlışlıkla bir şey bozulursa buradan dönebilirsin. Telefon sıfırlanırsa bu kopyalar da gider; bunun için Drive eşitlemesi ya da zip yedeği gerekir.</p>'+(rec?'<div class="row lx-bak-actions"><span style="flex:1">Geri yükleme öncesi güvenli kopya · '+new Date(rec.at).toLocaleString('tr')+'</span><button type="button" class="lx-btn lx-btn-secondary" onclick="recoverBeforeRestore()">Kurtar</button></div>':'')+(list.length?list.map((s,i)=>`<div class="row lx-bak-actions"><span style="flex:1">${s.day} · ${s.words} kelime, ${s.texts} ders</span><button type="button" class="lx-btn lx-btn-secondary" onclick="snapRestore(${i})">Geri yükle</button></div>`).join(''):'<p class="lx-bak-desc">Henüz kopya yok; bugün ilk kopya birkaç saniye içinde alınır.</p>')}
window.autoSnap=autoSnap;window.snapRestore=snapRestore;
setTimeout(()=>{autoSnap()},9000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')autoSnap()});
function draw2(){const s=$('#bs');if(s)s.innerHTML=backupStatus()}
function backupStatus(){const a=backupAge();if(a===null)return'Henüz yedek alınmadı.';const t=new Date(D.lastBackup).toLocaleString('tr',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});return'Son yedek: '+t+(a===0?' (bugün)':' ('+a+' gün önce)')}
function backupScreen(){return`<div class="lx-bak">
  <div class="hero lx-bak-hero"><h2>💾 Yedek</h2><div class="lx-sync">${typeof syncStatusLine==='function'?syncStatusLine():''}${localStorage.getItem('lexora-gclient')?'':'<span id="bs" class="lx-bak-sub">💾 '+backupStatus()+'</span>'}</div></div>
  ${typeof syncBox==='function'?syncBox():''}
  <details class="box lx-bak-details"><summary>Diğer yedek seçenekleri</summary><div class="lx-bak-details-body">
  <div class="lx-bak-card" id="asn"></div>${(setTimeout(snapFill,60),'')}
  <div class="lx-bak-card">
    <div class="lx-bak-title">Dosya olarak yedek (zip)</div>
    <p class="lx-bak-desc">Kelimeler, seviyeler, Anki ilerlemesi, dersler, kart şablonları ve resimler tek veya parçalı <code>.zip</code> dosyası olarak yedeklenir.</p>
    <div class="row lx-bak-grid">
      <button type="button" class="lx-btn lx-btn-primary" onclick="backupDownload()"><span class="lx-btn-ico" aria-hidden="true">⬇️</span><span>Yedeği indir</span></button>
      <button type="button" class="lx-btn lx-btn-secondary" onclick="backupShare()"><span class="lx-btn-ico" aria-hidden="true">📤</span><span>Drive'a / paylaş</span></button>
    </div>
    <label class="lx-file-btn">
      <span class="lx-btn-ico" aria-hidden="true">📥</span>
      <span class="lx-file-copy"><b>Yedekten geri yükle</b><small>Bir veya birden fazla .zip parçası seç</small></span>
      <input type="file" multiple accept=".zip,application/zip" onchange="backupPick(this)">
    </label>
    <div id="bm" class="lx-bak-msg"></div>
  </div>
  </div></details>
  <details class="box lx-bak-details">
    <summary>Kelime listesi (Anki / Quizlet için metin)</summary>
    <div class="lx-bak-details-body">
      <div class="row lx-bak-actions">
        <button type="button" class="lx-btn lx-btn-secondary" onclick="exp()">Listeyi oluştur</button>
        <button type="button" class="lx-btn lx-btn-ghost" onclick="navigator.clipboard.writeText($('#b').value).catch(()=>$('#b').select())">Kopyala</button>
      </div>
      <textarea id="b" rows="8"></textarea>
    </div>
  </details>
</div>`}
