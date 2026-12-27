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
function paint(){try{document.documentElement.classList.toggle('lx-konuk',ls(G)==='1'||ls(G)==='?')}catch(e){}}
// '?' = karar bekliyor: veri yüklenince bakılır. Kimliği silinmiş ama sözlüğü dolu bir cihaz (Pilot'un eski cihazı) konuk sayılmaz.
const t=setInterval(()=>{try{if(ls(G)!=='?'){clearInterval(t);return}if(typeof D==='undefined'||!window.booted)return;clearInterval(t);
 if(Object.keys(D.words||{}).length>200)localStorage.removeItem(G);else localStorage.setItem(G,'1');lxGuest();paint()}catch(e){}},1500);
const css=document.createElement('style');css.textContent='.lx-konuk .lx-hm-sec,.lx-konuk .lx-hm,.lx-konuk .lx-rep-entry,.lx-konuk .lx-data-gem,.lx-konuk .lxdg-open,.lx-konuk .lx-konuk-yok{display:none!important}';
(document.head||document.documentElement).appendChild(css);paint();
})();
