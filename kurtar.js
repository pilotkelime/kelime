// v1074 (kılavuz E7, ChatGPT 4. test): KAYDEDİLMEMİŞ İŞ KAYBOLMAZ.
// Veriler telefona birkaç an sonra yazılır. Sayfa o arada yenilenirse ya da ikinci bir pencere araya girip yazmışsa bu pencerenin son işi eskiden kayboluyordu.
// Artık yazılmamış iş (değişen kelimeler, yeni ya da okunan dersler, cevap günlüğü, bugünkü sayaçlar) sayfa kapanırken ayrı bir deftere alınır ve ilk açılışta BİRLEŞTİRİLİR.
// Kural eşitlemeyle aynı: iki tarafta da değişen kelimede en son değişen geçerlidir; öbür pencerenin yeni kelimesi, dersi ezilmez. Silme taşınmaz (silinen geri gelebilir, veri kaybolmaz).
(function(){
const P='lx-kurtar-',ID=Math.random().toString(36).slice(2),EP='lexora-restore-epoch',cp=o=>o==null?o:JSON.parse(JSON.stringify(o));
let B=null;/* son yazılan hâl: zaman, anahtarlar, ders kimlikleri, bugünkü sayaç */
const st=w=>Math.max(+w.stAt||0,+w.amod||0,+w.addAt||0,+w.imgAt||0,+(w.sc&&w.sc.lr)||0),td=()=>dkey(new Date());
window.lxKurtarBase=function(){const k=td();return{t:Date.now(),w:new Set(Object.keys(D.words)),x:new Set((D.texts||[]).map(x=>x&&x.id)),k,log:cp((D.log||{})[k])||{}}};
window.lxKurtarSet=b=>{B=b};
function collect(){if(!B||!window.booted)return null;const o={at:Date.now(),ep:localStorage.getItem(EP)||'',words:{},texts:[],courses:[],rev:[]};let n=0;
 for(const k in D.words){const w=D.words[k];if(w&&(!B.w.has(k)||st(w)>=B.t)){o.words[k]=w;n++}}
 for(const x of D.texts||[])if(x&&x.id&&(!B.x.has(x.id)||Math.max(+x.ua||0,+x.mt||0)>=B.t)){o.texts.push(x);n++}
 if(!n)return null;const C=new Set(o.texts.map(x=>x.c));o.courses=(D.courses||[]).filter(c=>c&&C.has(c.id));o.last=D.last;
 o.rev=(D.revlog||[]).slice(-400).filter(r=>r.t>=B.t);o.k=B.k;o.log=(D.log||{})[B.k]||{};o.base=B.log;return o}
/* sayfa kapanırken: eşzamanlı yazılır, tarayıcı beklemese de kalır. Sığmazsa önce büyük metinler bırakılır. */
function park(){try{if(noSave||(window.lexoraRestoreStale&&lexoraRestoreStale()))return false;const o=collect();if(!o)return false;try{localStorage.setItem(P+ID,JSON.stringify(o));return true}catch(e){o.texts=o.texts.filter(x=>JSON.stringify(x).length<2e5);localStorage.setItem(P+ID,JSON.stringify(o));return true}}catch(e){console.warn(e);return false}}
window.lxKurtarPark=park;
window.lxKurtarDone=()=>{try{localStorage.removeItem(P+ID)}catch(e){}};
/* sıfırlama ve geri yükleme: eski defterler kullanılmaz */
window.lxKurtarSil=()=>{try{for(const k of Object.keys(localStorage))if(k.startsWith(P))localStorage.removeItem(k)}catch(e){}};
function apply(o){let n=0;if(!o||o.ep!==(localStorage.getItem(EP)||'')||Date.now()-o.at>7*864e5)return 0;
 for(const k in o.words||{}){const m=o.words[k],w=D.words[k];if(!w||st(m)>st(w)){if(w&&JSON.stringify(w)===JSON.stringify(m))continue;D.words[k]=m;n++}}
 const cm={};for(const c of o.courses||[]){if((D.courses||[]).some(x=>x&&x.id===c.id))continue;const s=(D.courses||[]).find(x=>x&&x.l===c.l&&x.n===c.n);if(s)cm[c.id]=s.id;else{D.courses.push(c);n++}}
 for(const x of o.texts||[]){if(cm[x.c])x.c=cm[x.c];const i=D.texts.findIndex(y=>y&&y.id===x.id);if(i<0){if((D.trash||[]).some(e=>(e.texts||[]).some(t=>t[1]&&t[1].id===x.id)))continue;D.texts.push(x);n++}else if(Math.max(+x.ua||0,+x.mt||0)>Math.max(+D.texts[i].ua||0,+D.texts[i].mt||0)&&window.lxMergeLesson){D.texts[i]=lxMergeLesson(x,D.texts[i]);n++}}
 if((o.rev||[]).length){D.revlog=D.revlog||[];const S=new Set(D.revlog.slice(-2000).map(r=>r.t+'|'+r.k)),A=o.rev.filter(r=>!S.has(r.t+'|'+r.k));if(A.length){D.revlog.push(...A);D.revlog.sort((a,b)=>a.t-b.t);n++}}
 if(o.k&&o.log){const cur=(D.log||{})[o.k]||{};if(JSON.stringify(cur)!==JSON.stringify(o.log)&&typeof lxLogMerge==='function'){D.log=D.log||{};D.log[o.k]=lxLogMerge({x:o.log},{x:cur},{x:o.base||{}}).x;n++}}
 return n}
/* açılışta, veriler okunduktan hemen sonra; sonuç hemen yazılır, defter ancak yazılınca silinir */
window.lxKurtarBoot=function(){const ks=[];let n=0;try{for(const k of Object.keys(localStorage))if(k.startsWith(P))ks.push(k);ks.map(k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}).filter(Boolean).sort((a,b)=>a.at-b.at).forEach(o=>{try{n+=apply(o)}catch(e){console.error(e)}})}catch(e){}
 const clr=()=>ks.forEach(k=>localStorage.removeItem(k));if(!ks.length)return 0;if(!n){clr();return 0}DV++;save();setTimeout(()=>{flush().then(ok=>{if(ok)clr()}).catch(()=>{})},0);return n};
addEventListener('pagehide',()=>{if(typeof saveT!=='undefined'&&(saveT||saving||window._lxStale))park()});
})();
