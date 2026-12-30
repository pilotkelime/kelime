// v1060: KONUK KULLANICI (Pilot 27.12: "kızım kendi Gmail'iyle girsin, depodan çeksin; hataları, geçmişi kendi hesabında dursun").
// ORTAK depo (sözlük, dersler) Pilot'un Drive'ında durur ve konuğa yalnız OKUNUR paylaşılır; KİŞİSEL veri (seviye, tekrar, ilerleme,
// yedek) konuğun kendi Google hesabındadır (sync.js appDataFolder, hesap başına ayrı). Kılavuz D3.
// Konuk = DAVET BAĞLANTISIYLA (…/kelime/?davet=1) açılan, istemci kimliği olmayan boş cihaz. Bağlantı kimliği de yerleştirir; kullanıcı
// yalnız "Google ile bağlan" der. Bağlantısız açılan cihazda hiçbir şey değişmez. Pilot'un cihazlarında kimlik kayıtlıdır; hiçbiri konuk olmaz.
// Pilot yeni bir cihaza kurarsa Google'a kendi hesabıyla bağlanınca (OWNER) konukluk kendiliğinden kalkar.
// Konukta KAPALI olanlar (tek soru: lxGuest()): ElevenLabs sesi (Pilot'un kredisi; tts.js), My Mistakes (hatalar.js, libshelf.js),
// Drive otomasyonuna gönderim: metin, resim, depo ekleri (gemdrive.js). v1146: ders hazırlığı AÇIK, ayrı yoldan ve günde 5 ders (konukders.js, O80),
// Kart onarımı / Gemini resimleri / geçici Depo düğmesi (aşağıdaki CSS). Depodan OKUMA açıktır.
(function(){
const CID='lexora-gclient',G='lexora-konuk',OWNER='fdcee10f',/* sahibin e-postasının özeti (açık adres depoya yazılmaz) */DEF='864509787448-2tdcfp1fmgarbb13evvs53fq36eaa8do.apps.googleusercontent.com';
const ls=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
try{const u=new URL(location.href);if(u.searchParams.has('davet')){if(!ls(CID)&&!ls(G)){localStorage.setItem(CID,DEF);localStorage.setItem(G,'?')}
 u.searchParams.delete('davet');history.replaceState(null,'',u.pathname+u.search+u.hash)}}catch(e){}
const mail=()=>{try{const i=typeof lxG!=='undefined'&&lxG.info&&lxG.info();return String(i&&i.email||'').trim().toLowerCase()}catch(e){return''}};
const hs=x=>{let v=5381;for(const ch of String(x))v=((v*33)^ch.charCodeAt(0))>>>0;return v.toString(16)};
window.lxGuest=function(){const v=ls(G);if(v!=='1'&&v!=='?')return false;if(mail()&&hs(mail())===(lxGuest.owner||OWNER)){try{localStorage.removeItem(G)}catch(e){}paint();return false}return true};
lxGuest.hs=hs;
// v1061: sahibin konuğa "Görüntüleyen" olarak paylaştığı üç klasör (kimlik tek başına erişim vermez; dosyalar özeldir)
lxGuest.dir={soz:'1wUtEQ0IElGlhWWttqryCFQss2bJ7a79H',ders:'1C1o7PeVuqCdFYH7opK41ZIFY0M4C_v3X',ek:'1HOs1KN2mk_k9PDBU0pKbE1bGF01xYRoO',cevap:'17q8q39mmTAw43_liEIt11pZil4uULSM2'/* v1146: konuğun ders hazırlığı cevapları */};
// Tek dokunuş, tek pencere: eşitleme + depo okuma + yedek izni birlikte alınır; sonra sözlük deposu ve ilk eşitleme kendiliğinden başlar
// v1063 (Pilot 27.12: "birbirine karışmasın"): cihaz ilk bağlanan hesaba kilitlenir. Oturum düşüp başka hesap seçilirse bağlanmaz; kayıtlar o hesaba yazılmaz.
const LK='lexora-konuk-hesap';
// v1068 (Pilot 27.12: "tekrar sıfırlayalım"): yalnız konukta. Bu cihazdaki ve konuğun KENDİ hesabındaki Lexora kayıtlarını (uygulamaya özel gizli alan) siler; ortak depoya ve başka hesaba dokunmaz.
// Önce Drive: orası silinemezse cihaz da silinmez (yoksa eski kayıtlar eşitlemeyle geri gelir).
lxGuest.reset=async function(say){if(!lxGuest())return false;say=say||(()=>{});
 const drive=lxG.has(lxG.SCOPES[0]);if(!drive&&(ls('lexora-gsync')||ls(LK)))throw new Error('Önce Google hesabına bağlan, sonra yeniden dene.');
 /* v1071: lxG.fresh {tok,exp} döndürür; anahtar süresi dolana kadar yeniden kullanılır */let key=null;const purge=async()=>{const H=async()=>{if(!key||key.exp<Date.now()+60000)key=await lxG.fresh(lxG.SCOPES[0]);return{Authorization:'Bearer '+key.tok}},A='https://www.googleapis.com/drive/v3/files',ids=[];let pt='';
  do{const r=await fetch(A+'?spaces=appDataFolder&pageSize=1000&fields=nextPageToken,files(id)'+(pt?'&pageToken='+encodeURIComponent(pt):''),{headers:await H()});if(!r.ok)throw new Error('Hesaptaki kayıtlar okunamadı ('+r.status+').');const j=await r.json();ids.push(...(j.files||[]).map(f=>f.id));pt=j.nextPageToken||''}while(pt);
  for(let i=0;i<ids.length;i+=8){say('Hesaptaki kayıtlar siliniyor… '+Math.min(ids.length,i+8)+'/'+ids.length);const hd=await H(),R=await Promise.all(ids.slice(i,i+8).map(id=>fetch(A+'/'+id,{method:'DELETE',headers:hd})));if(R.some(r=>!r.ok&&r.status!==404))throw new Error('Hesaptaki kayıtların bir bölümü silinemedi. Yeniden dene.')}
 };
 try{window.syncStop&&syncStop()}catch(e){}
 if(drive)await purge();
 say('Cihaz temizleniyor…');noSave=true;try{lxKurtarSil()}catch(e){}
 let has=null;try{has=new Set((await indexedDB.databases()).map(d=>d.name))}catch(e){}/* olmayan veri tabanı açılırsa boş yaratılır ve bölümü bozar */
 for(const n of['kelime-data','kelime-img','lexora-audio','lexora-gramer'])if(has?has.has(n):n==='kelime-data'||n==='kelime-img')await new Promise(ok=>{const r=indexedDB.open(n);r.onerror=()=>ok();r.onsuccess=()=>{const d=r.result,N=[...d.objectStoreNames];if(!N.length){d.close();return ok()}const t=d.transaction(N,'readwrite');N.forEach(s=>t.objectStore(s).clear());t.oncomplete=t.onerror=t.onabort=()=>{d.close();ok()}}});
 const keep=new Set([CID,G,LK,'lexora-grt']);for(const k of Object.keys(localStorage))if(!keep.has(k))localStorage.removeItem(k);sessionStorage.clear();
 if(drive)await purge();/* silme sırasında süren bir eşitleme dosya koyduysa o da gider */return true};
lxGuest.resetAsk=function(){document.getElementById('sh2')?.remove();const m=document.createElement('div');m.id='sh2';m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh lsort" role="dialog" aria-label="Baştan başla"><b>Baştan başla</b><small id="lxkMsg" role="status">Eklediğin dersler, kelimeler, seviyeler, tekrarlar ve istatistikler bu cihazdan${mail()?' ve <b>'+esc(mail())+'</b> hesabından':''} silinir. Geri alınamaz. Ortak dersler ve sözlük durur.</small><button type="button" class="lx-btn lx-btn-danger" id="lxkGo"><span>Hepsini sil ve baştan başla</span></button><button type="button" class="lx-btn lx-btn-secondary" onclick="this.closest('#sh2').remove()"><span>Vazgeç</span></button></div>`;document.body.append(m);
 const b=m.querySelector('#lxkGo'),t=m.querySelector('#lxkMsg');b.onclick=async()=>{b.disabled=true;try{if(await lxGuest.reset(x=>{t.textContent=x}))location.reload()}catch(e){t.textContent='Olmadı: '+(e.message||e);b.disabled=false}}};
lxGuest.lock=function(m){m=String(m||'').trim().toLowerCase();const k=ls(LK)||'';if(!m)throw new Error('Google hesabının adresi okunamadı. İnternetini denetleyip yeniden dene.');
 if(k&&k!==m)throw new Error('Bu cihazdaki kayıtlar '+k+' hesabına ait. '+m+' ile bağlanılmadı; doğru hesabı seç.');
 if(!k&&hs(m)===(lxGuest.owner||OWNER)&&Object.keys((typeof D!=='undefined'&&D.words)||{}).length)throw new Error('Bu cihazda başka bir kullanıcının kayıtları var. Kendi hesabını seç.');
 if(!k&&hs(m)!==(lxGuest.owner||OWNER))localStorage.setItem(LK,m)};
try{const i=lxG.info();if(ls(G)&&!ls(LK)&&i&&i.email&&hs(i.email.toLowerCase())!==OWNER)localStorage.setItem(LK,i.email.trim().toLowerCase())}catch(e){}
lxGuest.connect=async function(quiet){const RO=lxG.SCOPES[2];let old='';try{const o=JSON.parse(ls('lexora-gtok')||'null');if(o&&o.exp>Date.now()+90000)old=o.tok}catch(e){}
 try{await lxG.connect(old)}catch(e){const m=String(e&&e.message||e);
  if(/popup_failed_to_open/.test(m))throw new Error('Tarayıcı Google penceresini açtırmadı. Düğmeye bir kez daha dokun.');
  if(/popup_closed/.test(m))throw new Error('Google penceresi izin tamamlanmadan kapandı. Yeniden dokun, hesabı seç ve bütün izin kutularını işaretle.');throw e}
 if(!lxG.has(RO))throw new Error('Drive’ı görüntüleme izni işaretlenmedi. Yeniden dokun ve bütün kutuları işaretle.');
 const t=await lxG.token(RO,'lexora-gemtok');if(quiet===true){setTimeout(()=>{try{lxSozluk.sync(false)}catch(e){}},1500);return t}setTimeout(()=>{try{lxSozluk.sync(false)}catch(e){}},1500);setTimeout(()=>{try{syncNow2()}catch(e){}},4000);return t};
// Uygulamayla gelen iki örnek ders (kaynağı, sesi, bağlantısı yok)
const SMP=/^(The crew checked the weather before the flight\.|Die Besatzung prüfte das Wetter vor dem Flug\.)/;
lxGuest.sample=x=>!!x&&!x.src&&SMP.test(String(x.t||''));
function paint(){try{document.documentElement.classList.toggle('lx-konuk',ls(G)==='1'||ls(G)==='?')}catch(e){}}
// '?' = karar bekliyor: veri yüklenince bakılır. Kimliği silinmiş ama sözlüğü dolu bir cihaz (Pilot'un eski cihazı) konuk sayılmaz.
const t=setInterval(()=>{try{if(ls(G)!=='?'){clearInterval(t);return}if(typeof D==='undefined'||!window.booted)return;clearInterval(t);
 if(Object.keys(D.words||{}).length>200)localStorage.removeItem(G);else localStorage.setItem(G,'1');lxGuest();paint();start()}catch(e){}},120);
const css=document.createElement('style');css.textContent='.lx-konuk .lx-hm-sec,.lx-konuk .lx-hm,.lx-konuk .lx-rep-entry,.lx-konuk .lx-data-gem,.lx-konuk .lxdg-open,.lx-konuk .lx-konuk-yok{display:none!important}';
css.textContent+='#lxkBag{position:fixed;z-index:40;left:50%;transform:translateX(-50%);bottom:120px;width:min(560px,calc(100vw - 24px));box-sizing:border-box;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;background:var(--card,#fff);color:var(--ink,inherit);border:1px solid var(--line,#8885);box-shadow:0 8px 28px #0003;font-size:15px;line-height:1.35}#lxkBag>span{flex:1;min-width:0}#lxkBag .lx-btn{flex:none;width:auto;min-height:44px;margin:0}@media(max-width:520px){#lxkBag{flex-wrap:wrap}#lxkBag>span{flex:1 1 calc(100% - 60px);order:1}#lxkBag .lx-std-x{order:2}#lxkBag .lx-btn{order:3;flex:1 1 100%}}';
(document.head||document.documentElement).appendChild(css);paint();
// Google betiği önceden yüklenir ki dokununca pencere hemen açılsın; uygulamayla gelen iki örnek ders konukta kaldırılır
// v1071: konukta otomatik eşitleme açık başlar; ilk eşitleme bitene kadar kendiliğinden yeniden denenir (yoksa kayıtlar yalnız cihazda kalıyordu)
let ftry=0;function first(){try{if(!lxGuest()||noSave||!navigator.onLine||document.visibilityState!=='visible'||+ls('lexora-gsynclast')||!lxG.has(lxG.SCOPES[0])||ls('lexora-gauto')!=='1'||Date.now()-ftry<5*60000)return;ftry=Date.now();setTimeout(()=>{try{syncNow2()}catch(e){}},3000)}catch(e){}}
// v1216 (E11, Pilot 30.12: "sözlük sürekli kayboluyor, sanırım eşitleme yok"): konuğun Google oturumu düşünce eşitleme SESSİZCE duruyordu; kelimeler yalnız cihazda kalıyor, tarayıcı depoyu boşaltınca geri gelmiyordu.
// Ana sayfa, kütüphane ve sözlükte tek satırlık kutu çıkar; dokununca yeniden bağlanır ve eşitler. Bağlantı sağlamsa hiç görünmez.
let bagOff=0;const bagWhy=()=>{if(!lxGuest()||!window.booted||noSave||!navigator.onLine)return'';const n=Object.keys(D.words||{}).length;if(!lxG.has(lxG.SCOPES[0]))return ls(LK)?'Google bağlantın kesildi. Kelimelerin yalnız bu cihazda, hesabına kaydolmuyor.':n?'Kelimelerin henüz yalnız bu cihazda. Kaybolmaması için Google hesabına bağlan.':'';
 const at=+ls('lexora-gsynclast')||0;return n&&at&&Date.now()-at>36*3600e3?'Kelimelerin '+Math.floor((Date.now()-at)/864e5)+' gündür hesabına kaydolmadı.':''};
function bag(){try{const t=['home','lib','dict'].includes(tab)&&!document.body.classList.contains('reviewing')&&Date.now()-bagOff>6*3600e3?bagWhy():'';let e=document.getElementById('lxkBag');if(!t){e&&e.remove();return}
 if(!e){e=document.createElement('div');e.id='lxkBag';e.setAttribute('role','status');e.innerHTML='<span></span><button type="button" class="lx-btn lx-btn-primary"><span></span></button><button type="button" class="lx-std-x" aria-label="Kapat">'+lxIcon('close','solo')+'</button>';document.body.append(e);
  const[g,x]=e.querySelectorAll('button');x.onclick=()=>{bagOff=Date.now();e.remove()};
  g.onclick=async()=>{const m=e.firstElementChild;g.disabled=true;try{if(!lxG.has(lxG.SCOPES[0]))await lxGuest.connect(true);localStorage.setItem('lexora-gauto','1');m.textContent='Eşitleniyor…';await syncNow2();e.remove()}catch(z){m.textContent=String(z&&z.message||z);g.disabled=false}}}
 const nv=document.getElementById('nav'),nr=nv&&nv.getBoundingClientRect();if(nr&&nr.height)e.style.bottom=Math.max(12,Math.round(innerHeight-nr.top)+10)+'px';
 if(!e.querySelector('.lx-btn').disabled&&e.dataset.t!==t){e.dataset.t=t;e.firstElementChild.textContent=t;e.querySelector('.lx-btn span').textContent=lxG.has(lxG.SCOPES[0])?'Şimdi eşitle':'Yeniden bağlan'}}catch(e){}}
lxGuest.bag=bag;setInterval(bag,3000);
let begun=0;function start(){if(begun)return;begun=1;try{if(!lxGuest())return;if(!lxG.has())lxG.warm().catch(()=>{});if(ls('lexora-gauto')===null)localStorage.setItem('lexora-gauto','1');first();setInterval(first,60000);if(D.rdAutoKnown===undefined){D.rdAutoKnown=false;save()}/* v1068 (Pilot): yeni başlayan için sayfa çevirince mavi kelime bilinen OLMAZ; Ders ayarlarından açılır */const S=(D.texts||[]).filter(x=>lxGuest.sample(x));if(S.length){// v1062: konuk boş başlar; silinenler eşitlemede de silinmiş sayılır (D.gone)
 tomb(S.map(x=>x.id));D.texts=D.texts.filter(x=>!S.includes(x));const cs=(D.courses||[]).filter(c=>S.some(x=>x.c===c.id)&&!D.texts.some(x=>x.c===c.id));tomb(cs.map(c=>c.id));D.courses=(D.courses||[]).filter(c=>!cs.includes(c));if(S.some(x=>x.id===D.last))D.last=null;cur=0;DV++;save();if(tab==='lesson'||tab==='vlesson'||tab==='course')go('home');else draw()}}catch(e){}}
if(ls(G)==='1'){const w=setInterval(()=>{if(typeof D!=='undefined'&&window.booted&&typeof lxG!=='undefined'){clearInterval(w);start()}},120)}
})();
