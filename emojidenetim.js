// EMOJİ DENETİMİ (Pilot 25.12: "sözlük deposunu ve benim sözlüğümü denetlesin; bitmişi ve düzeltilmişi bir daha düzeltmesin"). Kılavuz K10.
// Kullanıcının sözlüğündeki kartların emojisi: liste Drive'a bir kez konur (emoji-<parti>-<parça>-<satır>.json.gz), "Emoji düzeltme Lexora" görevi bakar,
// cevap (emoji-<parti>-<parça>-<ilk satır>.json) burada uygulanır. YALNIZ emoji değişir: cümle, anlam, resim, seviye, tekrar, bayrak yerinde kalır.
// w.emv = bu kartın emojisi kurala göre bakıldı ya da öyle yazıldı → bir daha sıraya GİRMEZ. Yeni metin yazılınca aiApply işaretler.
const LX_EMO_V=1;
(function(){
const RUN=/(?:(?:\p{Extended_Pictographic}|[\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}])[\uFE0F\u200D]*(?:\s(?=\p{Extended_Pictographic}|[\u{1F1E6}-\u{1F1FF}]))?)+/gu;
const sq=s=>String(s||'').replace(/\s+/g,'');
// 🇹🇷 düğmesi (çeviriyi açan) kartın emojisi değildir
const isBtn=(s,at,run)=>run==='🇹🇷'&&s.slice(at+run.length,at+run.length+7)==='</span>';
const runs=s=>{s=String(s||'');return[...s.matchAll(RUN)].filter(m=>!isBtn(s,m.index,m[0])).map(m=>sq(m[0]))};
const put=(s,L)=>{let i=0;return String(s).replace(RUN,(m,at,all)=>isBtn(all,at,m)?m:L[i++]??m)};
const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
const main=(k,w)=>!!w&&!w.of&&!w.sn&&!w.lem&&!k.includes('#')&&[1,2].includes(+w.s)&&!!w.tr;
// Kartın her anlamının emojisi; her anlamda tam bir emoji öbeği yoksa null (böyle kart metin denetiminin işidir)
function cur(w){const n=senseList(w.tr).length;let S;if(Array.isArray(w.aiSenses)&&w.aiSenses.length===n)S=w.aiSenses.map(x=>x.ex);else{let I=[];try{I=lxSlotInfo(w)}catch(e){}S=I.map(x=>x.ex)}
 if(!n||S.length!==n)return null;const R=S.map(runs);return R.every(r=>r.length===1)?R.map(r=>r[0]):null}
// Bütün alanlar birlikte değişir ya da hiçbiri değişmez
function patch(k,L){const w=D.words[k],old=cur(w);if(!old||old.length!==L.length)return false;const n=L.length,o={};
 const one=(s,i)=>{const r=runs(s);if(!r.length)return s;if(r.length===n&&n>1&&same(r,old))return put(s,L);if(r.length===1&&r[0]===old[i])return put(s,[L[i]]);return null};
 if(w.ex){const v=one(w.ex,0);if(v===null)return false;o.ex=v}
 if(Array.isArray(w.aiSenses)){const A=[];for(let i=0;i<w.aiSenses.length;i++){const s=w.aiSenses[i],v=one(s&&s.ex||'',i);if(v===null)return false;A.push({...s,ex:v})}o.aiSenses=A}
 const m=w.note&&Array.isArray(w.note.f)&&D.models&&D.models[w.note.mid],ci=m&&Array.isArray(m.flds)?m.flds.indexOf('Cümle'):-1;
 if(ci>=0&&w.note.f[ci]){const v=one(w.note.f[ci],0);if(v===null)return false;const f=w.note.f.slice();f[ci]=v;o.note={...w.note,f}}
 const r0=lxTextRev(w);Object.assign(w,o);w.amod=Date.now();w.emv=LX_EMO_V;
 // metin parmak izi değişti: bekleyen notlar ve deneme sayıları kartla birlikte taşınır
 const r1=lxTextRev(w);for(const f of['anote','fmiss'])if(w[f]&&w[f].rev===r0)w[f]={...w[f],rev:r1};const T=(D.txtOut||{}).tries||{};if(T[k]&&String(T[k][1]).startsWith(String(r0)))T[k]=[T[k][0],typeof T[k][1]==='number'?r1:String(T[k][1]).replace(String(r0),String(r1))];
 for(let i=0;i<n;i++){const c=D.words[k+'#'+(i+1)];if(!c||c.of!==k)continue;const x=s=>{const r=runs(s);return r.length===1&&r[0]===old[i]?put(s,[L[i]]):s};if(c.ex)c.ex=x(c.ex);const cm=c.note&&Array.isArray(c.note.f)&&D.models&&D.models[c.note.mid],j=cm&&Array.isArray(cm.flds)?cm.flds.indexOf('Cümle'):-1;if(j>=0&&c.note.f[j]){const f=c.note.f.slice();f[j]=x(f[j]);c.note={...c.note,f}}c.amod=Date.now()}
 return true}
const busyKey=k=>!!((D.txtOut||{}).sent||{})[k]; // metni şu an Claude'da olan kart: emojisi de orada düzelir
// Bakılacak kendi kartları: önce çalışılanlar. Depodan gelen kart (w.depo) burada yok, onun düzeltmesi depodan gelir.
async function rows(){const A=[];let n=0;for(const k in D.words){const w=D.words[k];if(++n%4000===0)await new Promise(r=>setTimeout(r,0));if(!main(k,w)||(w.emv||0)>=LX_EMO_V||w.depo||busyKey(k)||!lxLangIs(k.slice(0,k.indexOf(':'))))continue;const e=cur(w);if(e)A.push([k,w,e,w.s==2||(w.lv||1)>1?0:1,lxImp([k,w])])}
 return A.sort((a,b)=>a[3]-b[3]||a[4]-b[4]).map(([k,w,e])=>[k,w.w||k.slice(3),senseList(w.tr).map(x=>lxCPlain(x).slice(0,90)),e])}
function apply(j){const r={seen:0,fixed:0};const okL=L=>Array.isArray(L)&&L.every(x=>typeof x==='string'&&runs(x).length===1&&runs(x)[0]===x);
 for(const[k,o,nw]of j.rows||[]){const w=D.words[k];if(!main(k,w)||(w.emv||0)>=LX_EMO_V&&!j.fix/* fix: yüklenmiş yanlış emojiyi geri alır; kart hâlâ o yanlış emojiyi taşıyorsa */||busyKey(k))continue;const c=cur(w);if(!c||!okL(o)||!same(c,o))continue; // kart sonradan değiştiyse dokunma
  if(!nw||same(o,nw)){w.emv=LX_EMO_V;r.seen++;continue}if(!okL(nw)||nw.length!==o.length)continue;if(patch(k,nw)){r.seen++;r.fixed++}}
 if(r.seen){DV++;save()}return r}
// Depo dosyasının emojisi kurala uygun mu: düzeltme paketi (3 ile başlayan) ya da kuraldan sonra yazılmış dilim
const SON={en:[66,30],de:[200,15],ru:[100,0]};
function fresh(f){const m=/^lexora-sozluk-([a-z]{2})-\d{8}-(\d)(\d{3})\.json$/.exec(f||'');if(!m)return false;if(m[2]==='3'||m[2]==='4'/* v1004: doğrulanmış düzeltme */)return true;const s=SON[m[1]];return!s||+m[3]>(m[2]==='1'?s[0]:s[1])}
// Depodan daha önce kopyalanmış kart: depoda emojisi düzeltilmişse kendi kartında da yalnız emoji değişir
let dBusy=false;
async function depot(){if(dBusy||!window.lxSozluk||typeof D==='undefined'||!D.words)return 0;dBusy=true;let n=0,seen=0;try{const nm=s=>lxPhotoNorm(String(s||'').replace(RUN,' '));
  for(const k of Object.keys(D.words)){const w=D.words[k];if(!main(k,w)||!w.depo||(w.emv||0)>=LX_EMO_V||busyKey(k))continue;const r=await lxSozluk.lookup(w.l||k.split(':')[0],w.w||k.slice(k.indexOf(':')+1));if(!r||!fresh(r.f)||D.words[k]!==w)continue;
   const c=cur(w),S=r.c.senses;if(!c||S.length!==c.length||!w.aiSenses||!S.every((s,i)=>nm(s.sentence)===nm(w.aiSenses[i]&&w.aiSenses[i].ex)))continue;const L=S.map(s=>runs(s.sentence));if(!L.every(x=>x.length===1))continue;
   const N=L.map(x=>x[0]);if(same(c,N)){w.emv=LX_EMO_V;seen++}else if(patch(k,N)){n++;seen++}}
  if(seen){DV++;save()}}catch(e){}finally{dBusy=false}return n}
window.lxEmo={rows,apply,depot,fresh,cur,runs};
let once=0;setInterval(()=>{if(once||typeof D==='undefined'||!window.booted||document.visibilityState!=='visible')return;once=1;setTimeout(()=>depot(),40000)},5000);
})();
