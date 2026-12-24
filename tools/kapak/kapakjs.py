import json
m=json.load(open('/home/claude/kapak/kapak-harita.json'));B='https://static.lingq.com/media/resources/'
C='collections/images/'
def sh(s):return s[len(C):] if s.startswith(C) else '/'+s
out={}
for k,e in m.items():
  o=e[2]
  if o:
    d=k.rsplit('/',1)[0]+'/'
    o='='+o[len(d):] if o.startswith(d) else o
  e=list(e);e[2]=o
  out[sh(k)]=e
data=json.dumps(out,separators=(',',':')).replace('],"','],\n"')
js='''// v885 (Pilot): KAPAKLAR net ve çerçeveyi dolduruyor. LingQ'nun verdiği kapaklar 120-200 px'ti.
// Her kapak için: [kadraj, zemin rengi, LingQ'daki büyük aslı, Drive paketi no, bayt başı, uzunluk]
//  kadraj "üst sağ alt sol" (% kırpma, object-view-box): siyah bantlar atılmış, yazı/yüz korunarak 16:9 seçilmiş. 0 = kırpma yok
//  zemin rengi: kenarı düz renkli kapak kesilmeden, o renkle yanlara uzatılır
//  aslı "=ad" aynı klasörde; 0 = aslı da bu
//  paket: aslı da küçük olanlar yapay zekâyla 4 kat netleştirildi (Drive 'Ders Paketleri' klasörü, lexora-kapak-paketi-1-N.bin); görününce iner, cihazda ayrı 'lexora-kapak' veritabanında durur (yedeğe girmez).
// Kayıtlar (D.courses / D.texts) DEĞİŞMEZ, yalnız gösterim. Üretim: tools/kapak/ (agent-notes v885).
(function(){
const B='https://static.lingq.com/media/resources/',C='collections/images/',API='https://www.googleapis.com/drive/v3/files/';
const F=['16ZtgU2lAE6j1WKrND3nX-omBhkvQ0kkA','10YeH68ayyQuvTEGQ8lQ1-0ZThzpVSYYq','1kyTHCy5eZ6A9WQeP4UtW-25Pb01dSzjs','1m2YQgyiupIJ6qi4a8HgSK7u6heZ_SimA'];
const key=u=>{u=String(u||'');if(!u.startsWith(B))return'';u=u.slice(B.length);return u.startsWith(C)?u.slice(C.length):'/'+u};
const full=k=>B+(k[0]==='/'?k.slice(1):C+k);
const GUESS=/\\/20(21|22)\\/\\d\\d\\/\\d\\d\\/\\d{10}_[0-9a-f]{6,8}\\.(jpe?g|png)$/;
const mem=new Map(),wait=new Map(),bad=new Map();
const best=u=>{const k=key(u),e=k&&M[k];if(!e)return GUESS.test(u)?u.replace(/(\\.\\w+)$/,'-orig$1'):u;const o=e[2];return!o?u:o[0]==='='?full(k).replace(/[^/]+$/,'')+o.slice(1):B+o};
const css=u=>{const e=M[key(u)];if(!e)return'';return(e[0]?`object-view-box:inset(${String(e[0]).split(' ').map(x=>x+'%').join(' ')});`:'')+(e[1]?`object-fit:contain!important;background:#${e[1]};`:'object-fit:cover!important;')};
const db=()=>new Promise((ok,no)=>{const r=indexedDB.open('lexora-kapak',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const rd=async k=>{const d=await db();return new Promise(ok=>{const q=d.transaction('k').objectStore('k').get(k);q.onsuccess=()=>{ok(q.result);d.close()};q.onerror=()=>{ok();d.close()}})};
const wr=async(k,b)=>{const d=await db();await new Promise(ok=>{const t=d.transaction('k','readwrite');t.objectStore('k').put(b,k);t.oncomplete=t.onerror=t.onabort=()=>{ok();d.close()}})};
let run=0;const line=[];const slot=()=>run<4?(run++,Promise.resolve()):new Promise(r=>line.push(r)),free=()=>{const n=line.shift();n?n():run--};
async function net(e){if(typeof lxDriveRoTok!=='function')return null;await slot();try{const t=await lxDriveRoTok(false);if(!t)return null;const r=await fetch(API+F[e[3]-1]+'?alt=media',{headers:{Authorization:'Bearer '+t,Range:'bytes='+e[4]+'-'+(e[4]+e[5]-1)}});if(!r.ok)return null;let b=new Uint8Array(await r.arrayBuffer());if(b.length!==e[5])b=b.subarray(e[4],e[4]+e[5]);
 return b.length===e[5]&&b[0]===82&&b[8]===87?new Blob([b],{type:'image/webp'}):null}catch(_){return null}finally{free()}}
// netleştirilmiş kapağın adresi; yoksa ''. local=1: yalnız cihazdaki kopya
function get(k,local){const e=M[k];if(!e||!e[3])return Promise.resolve('');if(mem.has(k))return Promise.resolve(mem.get(k));if(local)return rd(k).then(b=>b?keep(k,b):'').catch(()=>'');if(wait.has(k))return wait.get(k);if(Date.now()-(bad.get(k)||0)<60000)return Promise.resolve('');
 const p=(async()=>{try{let b=await rd(k).catch(()=>null);if(!b){b=await net(e);if(b)wr(k,b).catch(()=>{})}if(!b){bad.set(k,Date.now());return''}return keep(k,b)}finally{wait.delete(k)}})();wait.set(k,p);return p}
const keep=(k,b)=>{if(!mem.has(k))mem.set(k,URL.createObjectURL(b));return mem.get(k)};
const need=u=>{const e=M[key(u)];return!!(e&&e[3])};
// fill() için: önce cihazdaki net kopya, yoksa LingQ'daki en büyüğü, sonra Drive'daki net kopya
async function put(el,u){const k=key(u),c=css(u);if(c)el.style.cssText+=';'+c;el.dataset.kap=u;el.onerror=()=>err(el);el.src=need(u)&&(await get(k,1))||best(u)}
function err(el){const u=el.dataset.kap,n=+el.dataset.kapE||0;el.dataset.kapE=n+1;if(n===0&&best(u)!==u)return void(el.src=u);if(n<=1&&need(u)){el.dataset.kapE=2;get(key(u)).then(x=>{x?el.src=x:el.remove()});return}el.remove()}
const H=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;');
// doğrudan yazılan <img> için nitelikler
const attr=u=>{const k=key(u);return`src="${H(mem.get(k)||best(u))}" data-kap="${H(u)}" style="${css(u)}" onerror="lxKap.err(this)"`};
document.addEventListener('load',ev=>{const el=ev.target;if(!el||!el.dataset||!el.dataset.kap||/^blob:/.test(el.src))return;const u=el.dataset.kap;if(need(u))get(key(u)).then(x=>{if(x&&el.dataset.kap===u)el.src=x})},true);
window.lxKap={is:u=>/^https:/.test(u)&&key(u)!=='',url:u=>mem.get(key(u))||best(u),put,attr,err,css,_get:get,_map:()=>M};
var M='''+data+''';
})();
'''
open('kapak.js','w').write(js)
def sub(f,a,b,n=1):
  s=open(f,encoding='utf8').read();assert s.count(a)==n,(f,s.count(a),a[:60]);open(f,'w',encoding='utf8').write(s.replace(a,b))
sub('index.html',"if(/^https?:/.test(k)){e.onerror=()=>e.remove();e.src=k;return}","if(/^https?:/.test(k)){if(window.lxKap&&lxKap.is(k)){lxKap.put(e,k);return}e.onerror=()=>e.remove();e.src=k;return}")
sub('index.html','<script src="depo.js">','<script src="kapak.js"></script><script src="depo.js">')
sub('sw.js',"'depo.js',","'depo.js','kapak.js',")
sub('depo.js','''${u?`<img class="kf-bl" src="${u}" alt="" aria-hidden="true" loading="lazy" onerror="this.remove()"><img class="kf-im" src="${u}" alt="" loading="lazy" onerror="this.remove()">`:''}''','''${u?`<img class="kf-im" ${window.lxKap&&lxKap.is(c.cover)?lxKap.attr(c.cover):`src="${u}" onerror="this.remove()"`} alt="" loading="lazy">`:''}''')
sub('depo.js',"// kapak: görselin tamamı görünür (kırpılmaz), boşlukları aynı görselin bulanık hâli doldurur; görsel yoksa renkli baş harf","// kapak: çerçeveyi tamamen doldurur (v885; net görsel ve kadraj kapak.js'te); görsel yoksa renkli baş harf")
sub('library.js','<img src="${esc(th)}" alt="" loading="lazy" onerror="this.parentNode.remove()">','<img src="${esc(window.lxKap?lxKap.url(th):th)}" alt="" loading="lazy" onerror="this.parentNode.remove()">')
sub('playlist.js',"const cv=t&&typeof thumbOf==='function'?thumbOf(t):'';if(host)","let cv=t&&typeof thumbOf==='function'?thumbOf(t):'';if(cv&&window.lxKap&&lxKap._map()&&lxKap.is(cv))cv=lxKap.url(cv);if(host)")
s=open('lexora-theme.css',encoding='utf8').read().rstrip('\n')+'''

/* v885: kapaklar her yerde aynı 16:9 çerçeve ve çerçeveyi tamamen doldurur (kadraj kapak.js) */
.kf-cv,.kf-feat .kf-cv{aspect-ratio:16/9}
.kf-cv img.kf-im,.kf-feat .kf-cv img.kf-im{object-fit:cover}
.dp-hero .kf-cv.dp-ban{height:auto;aspect-ratio:16/9;max-height:34vh}
#v .cban{min-height:max(190px,min(56.25vw,360px))}#v .cban .cbo{min-height:max(190px,min(56.25vw,360px))}
'''
open('lexora-theme.css','w',encoding='utf8').write(s)
