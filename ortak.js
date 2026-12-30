// v1068: ORTAK KELİME VE METİN TEMELİ (Pilot 27.12, kızının ilk dersi: "Introduce, Yourself, Road" özel ad sanılmıştı; başlıkta ** işaretleri vardı)
// 1) lxCmn: sıradan kelimeler (özel ad olmayanlar). Özel ad kararı eskiden yalnız KULLANICININ sözlüğüne bakıyordu; sözlüğü boş kullanıcıda her büyük harfli kelime ad sanılıyordu.
//    Listeler: common-en, -ru, -es, -el .txt (v1111: es, el eklendi; sıklık listesi ∩ sözlük, kişi ve yer adları çıkarılmış). Almancada isimler hep büyük yazılır, kural kullanılmaz.
// 2) lxMd: derslerdeki biçim işaretleri (**kalın**, __altı çizili__) metinden temizlenir. Boşluk doldurma çizgileri (__) kalır.
// 3) lxAna: sahibin sözlüğündeki HAZIR kartların METNİ ortak depoya konur (Depo Ekleri klasörü), ki yeni kullanıcı "name, work" gibi temel kelimelerde de hazır kart bulsun.
//    Depo büyütme görevi yalnız sahibin sözlüğünde OLMAYAN kelimeleri üretir. Seviye, tekrar, bayrak, not, karşılaşma cümlesi ve resim GİTMEZ.
(function(){
const C=window.lxCmn={},P={},HAS=['en','ru','es','el'];
window.lxCmnLoad=l=>{if(!HAS.includes(l)||C[l])return Promise.resolve();return P[l]=P[l]||fetch('common-'+l+'.txt').then(r=>{if(!r.ok||/html/i.test(r.headers.get('content-type')||''))throw 0;return r.text()}).then(t=>{if(/^\s*</.test(t))throw 0;C[l]=new Set(t.split(/\r?\n/).filter(Boolean));try{DV++}catch(e){}}).catch(()=>{setTimeout(()=>{delete P[l]},30000)})};
(function w(){if(window.booted&&typeof lang==='function')lxCmnLoad(lang());else setTimeout(w,150)})();

const L='\\p{L}\\p{N}',BR=/\*\*(?=\S)([^*\n]*?\S)\*\*/gu,UR=new RegExp('(?<![_'+L+'])__(?=['+L+'])([^_\\n]*?['+L+'.!?])__(?![_'+L+'])','gu');
window.lxMd=s=>{s=String(s==null?'':s);return s.includes('**')||s.includes('__')?s.replace(BR,'$1').replace(UR,'$1'):s};
const has=s=>typeof s==='string'&&lxMd(s)!==s;
// İçe alınan paket (kopyası değil kendisi temizlenir; paket bellekte yalnız bu iş için durur)
window.lxMdPack=p=>{for(const c of p&&p.courses||[])for(const x of c&&c.lessons||[]){if(!x)continue;if(x.n)x.n=lxMd(x.n);if(x.t)x.t=lxMd(x.t);if(Array.isArray(x.sents))x.sents=x.sents.map(z=>Array.isArray(z)?[lxMd(z[0]),lxMd(z[1]),...z.slice(2)]:z);if(Array.isArray(x.cues))for(const q of x.cues)if(q){if(q.t)q.t=lxMd(q.t);if(q.tr)q.tr=lxMd(q.tr)}}return p};
// Kütüphanedeki ders: çeviriler yerinde kalır (parmak izi yenilenir). Cümle sayısı değişecekse metin olduğu gibi bırakılır.
window.lxMdFix=x=>{if(!x||x.src==='hatalar')return 0;let ch=0;
 for(const q of Array.isArray(x.cues)?x.cues:[]){if(!q)continue;if(has(q.t)){q.t=lxMd(q.t);if(q.trh)q.trh=lxTrSig(q.t);ch=1}if(has(q.tr)){q.tr=lxMd(q.tr);ch=1}}
 if(has(x.t)){const t0=x.t,a=sentsOf(x).length;x.t=lxMd(t0);const S=sentsOf(x);if(S.length!==a)x.t=t0;else{ch=1;if(x.trh&&typeof x.trh==='object')S.forEach(([b,e],i)=>{if(x.trh[i])x.trh[i]=lxTrSig(x.t.slice(b,e).trim())})}}
 if(x.trs&&typeof x.trs==='object')for(const i in x.trs)if(has(x.trs[i])){x.trs[i]=lxMd(x.trs[i]);ch=1}
 if(ch)x.mt=Date.now();return ch};
(function mig(){if(!window.booted||typeof D==='undefined'||typeof sentsOf!=='function'||typeof lxTrSig!=='function'||typeof tab!=='undefined'&&/^v?lesson$/.test(tab)){setTimeout(mig,3000);return}if(D.mdFix>=1)return;let n=0;for(const x of D.texts||[])try{n+=lxMdFix(x)}catch(e){}D.mdFix=1;save();if(n)try{DV++;draw()}catch(e){}})();

const NS=32,KEY='lexora-ana',FMT='lexora-sozluk-depo-v1',h=s=>{let v=5381;for(let i=0;i<s.length;i++)v=((v*33)^s.charCodeAt(i))>>>0;return v},pl=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
const esc1=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function bold(s,w){if(/<b>[^<]+<\/b>/.test(s))return s;const t=pl(s),m=new RegExp('(?<!\\p{L})'+esc1(w)+'\\p{L}{0,4}','iu').exec(t);return m?t.slice(0,m.index)+'<b>'+m[0]+'</b>'+t.slice(m.index+m[0].length):''}
// Kart: yalnız şablon alanları. Uygun değilse null (eksik, sarı bayraklı, yabancı kelime, hata kaydından gelen).
function kart(k,w){if(!w||w.of||w.sn||k.includes('#')||!w.tr||!w.hint||lxFl(w,2)||w.fw||w.src==='hatalar'||/[#:]/.test(w.w||'')||typeof lxSfl==='function'&&lxSfl(w,2).length)return null;
 const F=((D.models||{})[w.note&&w.note.mid]||{}).flds||[],i=F.indexOf('Etiketler'),meta=pl(String(w.note&&w.note.f&&w.note.f[i]||'').split(/<div[^>]*class=["']hint/i)[0]),seg=meta.replace(/⭐/g,'').split('·').map(x=>x.trim()).filter(Boolean);
 const info=lxSlotInfo(w);let ss=[];try{ss=sentsOfW(w)||[]}catch(e){}
 const c={pos:w.pos||seg[0]||'',cefr:w.cefr||seg.find(x=>/^[ABC][12]$/.test(x))||'',freq:+(/Siklik::([123])/.exec(w.tags||'')||[])[1]||(meta.match(/⭐/g)||[]).length,yds:/\bYDS\b/.test(meta),hint:pl(w.hint),category:w.category||seg.slice(1).find(x=>!/^([ABC][12]|YDS)$/i.test(x))||'',
  senses:info.map((s,j)=>{const r=ss.length===info.length?ss[j]:null;return{tr:s.tr,en:s.en,sentence:bold(r&&pl(r.s)===pl(s.ex)?String(r.s).replace(/<(?!\/?b>)[^>]*>/g,''):s.ex,w.w||''),sentence_tr:s.extr}})};if(w.ar)c.forms=pl(w.ar);
 return lxSozluk.clean(c,k.slice(0,2),String(w.w||'').toLowerCase())}
let busy=false;const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return{}}};
// put(dil, parça no, içerik) → Drive. Bir çalışmada en çok MAX parça; değişmeyen parça yeniden kurulmaz.
async function push(put,calm,MAX=40){if(busy||typeof lxGuest==='function'&&lxGuest()||!window.booted||!window.lxSozluk)return null;const S=read();if(!S.left&&Date.now()-(S.at||0)<20*3600e3)return 0;busy=true;let sent=0,left=0;
 try{const B=new Map();let n=0;for(const k in D.words){const w=D.words[k];if(!w||w.sn||k.includes('#')||!w.tr)continue;const l=k.slice(0,2);if(k[2]!==':'||!lxLangIs(l))continue;const root=w.of?String(w.of):k,b=l+':'+h(root)%NS;let e=B.get(b);if(!e)B.set(b,e={s:0,k:[]});e.k.push(k);e.s=(e.s+h(k+'|'+(w.amod||0)+'|'+(w.cfx||0)+'|'+(w.of||'')+'|'+(lxFl(w,2)?2:0)+'|'+w.tr.length+'|'+String(w.hint||'').length))>>>0;if(++n%4000===0)await new Promise(r=>setTimeout(r,0))}
  S.p=S.p||{};for(const[b,e]of[...B].sort((a,z)=>(S.p[a[0]]===undefined?0:1)-(S.p[z[0]]===undefined?0:1)||((S.q||{})[a[0]]||0)-((S.q||{})[z[0]]||0)||z[0].startsWith('en:')-a[0].startsWith('en:')||(a[0]<z[0]?-1:1))/* v1216: önce HİÇ gitmemiş parça, sonra en eski giden (her gün değişen İngilizce parçalar 40 hakkı doldurunca Almancanın kalanı hiç gitmiyordu); eşitlikte önce İngilizce */){if(S.p[b]===e.s)continue;if(sent>=MAX||!calm()){left++;continue}
   const[l,no]=b.split(':'),cards=[],forms=[];let i=0;for(const k of e.k){const w=D.words[k];if(!w)continue;if(w.of){const r=D.words[w.of];if(r&&!r.of&&!w.note&&w.tr)forms.push([k.slice(3),String(r.w||w.of.slice(3)),pl(w.tr)])}else{let c=null;try{c=kart(k,w)}catch(x){}if(c)cards.push({w:w.w,card:c})}if(++i%25===0)await new Promise(r=>setTimeout(r,0))}
   await put(l,+no,JSON.stringify({format:FMT,l,cards,forms}));S.p[b]=e.s;(S.q=S.q||{})[b]=Date.now();S.n=(S.n||0)+cards.length;sent++;S.left=1;localStorage.setItem(KEY,JSON.stringify(S))}
  S.left=left;if(!left)S.at=Date.now();delete S.err;localStorage.setItem(KEY,JSON.stringify(S));return sent}
 catch(e){S.err=String(e&&e.message||e).slice(0,120);localStorage.setItem(KEY,JSON.stringify(S));return null}finally{busy=false}}
window.lxAna={push,kart,NS,info:read};
})();
