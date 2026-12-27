// v1060: KONUK KULLANICI (Pilot 27.12: "kızım kendi Gmail'iyle girsin, depodan çeksin; hataları, geçmişi kendi hesabında dursun").
// ORTAK depo (sözlük, dersler) Pilot'un Drive'ında durur ve konuğa yalnız OKUNUR paylaşılır; KİŞİSEL veri (seviye, tekrar, ilerleme,
// yedek) konuğun kendi Google hesabındadır (sync.js appDataFolder, hesap başına ayrı). Kılavuz D3.
// Konuk = DAVET BAĞLANTISIYLA (…/kelime/?davet=1) açılan, istemci kimliği olmayan boş cihaz. Bağlantı kimliği de yerleştirir; kullanıcı
// yalnız "Google ile bağlan" der. Bağlantısız açılan cihazda hiçbir şey değişmez. Pilot'un cihazlarında kimlik kayıtlıdır; hiçbiri konuk olmaz.
// Pilot yeni bir cihaza kurarsa Google'a kendi hesabıyla bağlanınca (OWNER) konukluk kendiliğinden kalkar.
// Konukta KAPALI olanlar (tek soru: lxGuest()): ElevenLabs sesi (Pilot'un kredisi; tts.js), My Mistakes (hatalar.js, libshelf.js),
// Drive otomasyonuna gönderim: metin, resim, gramer, cümle anlamı, depo ekleri (gemdrive.js, gramerdepo.js, anlamdepo.js),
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
lxGuest.dir={soz:'1wUtEQ0IElGlhWWttqryCFQss2bJ7a79H',ders:'1C1o7PeVuqCdFYH7opK41ZIFY0M4C_v3X',ek:'1HOs1KN2mk_k9PDBU0pKbE1bGF01xYRoO'};
// Tek dokunuş, tek pencere: eşitleme + depo okuma + yedek izni birlikte alınır; sonra sözlük deposu ve ilk eşitleme kendiliğinden başlar
// v1063 (Pilot 27.12: "birbirine karışmasın"): cihaz ilk bağlanan hesaba kilitlenir. Oturum düşüp başka hesap seçilirse bağlanmaz; kayıtlar o hesaba yazılmaz.
const LK='lexora-konuk-hesap';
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
(document.head||document.documentElement).appendChild(css);paint();
// Google betiği önceden yüklenir ki dokununca pencere hemen açılsın; uygulamayla gelen iki örnek ders konukta kaldırılır
let begun=0;function start(){if(begun)return;begun=1;try{if(!lxGuest())return;if(!lxG.has())lxG.warm().catch(()=>{});const S=(D.texts||[]).filter(x=>lxGuest.sample(x));if(S.length){// v1062: konuk boş başlar; silinenler eşitlemede de silinmiş sayılır (D.gone)
 tomb(S.map(x=>x.id));D.texts=D.texts.filter(x=>!S.includes(x));const cs=(D.courses||[]).filter(c=>S.some(x=>x.c===c.id)&&!D.texts.some(x=>x.c===c.id));tomb(cs.map(c=>c.id));D.courses=(D.courses||[]).filter(c=>!cs.includes(c));if(S.some(x=>x.id===D.last))D.last=null;cur=0;DV++;save();if(tab==='lesson'||tab==='vlesson'||tab==='course')go('home');else draw()}}catch(e){}}
if(ls(G)==='1'){const w=setInterval(()=>{if(typeof D!=='undefined'&&window.booted&&typeof lxG!=='undefined'){clearInterval(w);start()}},120)}
})();
