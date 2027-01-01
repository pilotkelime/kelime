// v1217 (Pilot 30.12: "Hiç yoksa depodaki kartlara resim ürettir", kılavuz R7): kullanıcının kendi kartlarının resmi bitince Gemini listesi SÖZLÜK DEPOSUNUN kartlarıyla dolar.
// 1) Liste (gemdrive.js sendOut): önce kendi kartların, kalan yere kullanıcının sözlüğünde OLMAYAN depo kartları, en sık kullanılan önce. Depo kartında 'lxdepo_<dil>' etiketi vardır.
// 2) Gelen resim sözlüğe girmez; paylaşılan "Depo Ekleri" klasörüne 'lexora-resim-<dil>-<iz>' adıyla konur (konuk resimleriyle aynı yer, konukresim.js). İz = kelime + cümle (R2).
// 3) Kart depodan sözlüğe eklenince resmi buradan gelir; konuk da aynı klasörden alır. Bütün diller aynıdır.
(function(){
const IK='lexora-depresim',RX=/^lexora-resim-([a-z]{2})-([0-9a-z]{6})\./,A='https://www.googleapis.com/drive/v3/files',q=encodeURIComponent,FRESH=30*60000,GMAX=150;
const gst=()=>typeof lxGuest==='function'&&lxGuest(),rd=()=>{try{const s=JSON.parse(localStorage.getItem(IK)||'{}')||{};s.ids=s.ids||{};return s}catch(e){return{ids:{}}}},wr=s=>{try{localStorage.setItem(IK,JSON.stringify(s))}catch(e){}};
const redo=()=>D.dpr&&typeof D.dpr==='object'?D.dpr:{};
// Klasörde hangi resimler var (Drive tek doğrudur; yarım saatte bir yenilenir)
async function index(t,force){const S=rd();if(!force&&Date.now()-(S.at||0)<FRESH&&S.t)return S;const n={},T={};let pt='';
 do{const r=await lxDrv.getAgain(A+'?q='+q("'"+lxGuest.dir.ek+"' in parents and name contains 'lexora-resim-' and trashed=false")+'&fields='+q('nextPageToken,files(id,name,createdTime)')+'&pageSize=1000'+(pt?'&pageToken='+q(pt):''),{headers:{Authorization:'Bearer '+t}});if(!r.ok)throw new Error('Drive yanıtı '+r.status);const j=await r.json();for(const f of j.files||[]){const m=RX.exec(f.name);if(m){n[m[1]+m[2]]=S.ids[m[1]+m[2]]||1;/* v1238: çizildiği an (dakika); depo ekranı en yeni resmi önce gösterir */T[m[1]+m[2]]=Math.round((Date.parse(f.createdTime)||0)/60000)}}pt=j.nextPageToken||''}while(pt);
 S.ids=n;S.t=T;S.at=Date.now();wr(S);return S}
// Depo kartı → resim kutusu için geçici kayıt (sözlüğe yazılmaz)
function make(l,r){const c=r.c,P=lxSlotPlain,j=f=>c.senses.map(s=>P(s[f])).join(' / ');return{w:r.w,l,s:1,lv:1,tr:j('tr'),en:j('en'),ex:j('sentence'),extr:j('sentence_tr'),hint:c.hint,pos:c.pos,cefr:c.cefr,...(c.category?{category:P(c.category)}:{}),...(c.forms?{ar:P(c.forms)}:{}),aiSenses:c.senses.map(s=>({tr:P(s.sentence_tr),ex:P(s.sentence)})),tags:'lxdepo_'+l}}
// v1231 (R45, Pilot 01.01.2027: "eklediğim kullanıcıların kelimelerinin resimleri bir an önce onlara da gitsin"): konuğun istediği ama hiçbir yerde resmi olmayan depo kartı da çizdirilir.
// Sahibin sözlüğünde kelime başka cümleyle dursa bile (temel kelimeler) konuğun kartı depo cümlesiyle listeye girer; resmi Depo Ekleri'ne konur, konuk oradan alır.
const gw=l=>{const o=(window.lxKonukResim&&lxKonukResim.wanted&&lxKonukResim.wanted())||{},ids=new Set(),ks=new Set();for(const id in o)if(id.slice(0,2)===l){ids.add(id);ks.add(o[id])}return{ids,ks}};
async function extra(l,n,R){const G=gst()?{ids:new Set(),ks:new Set()}:gw(l);if(gst()||!window.lxSozluk||n<=0&&!G.ids.size)return{list:[],all:0,guest:[]};let C=await lxSozluk.all(l);if(!C.length){await lxSozluk.sync(false);C=await lxSozluk.all(l)}if(!C.length)return{list:[],all:0,guest:[]};
 const S=await index(await lxDrv.ftok(false)),dp=redo(),out=[],gq=[];let i=0;
 for(const r of C){if(++i%400===0)await new Promise(z=>setTimeout(z,0));const k=wkey(l,r.w);if(!k)continue;const ow=D.words[k],wk=G.ks.has(k);if(ow&&!wk||n<=0&&!wk)continue;
  let oh=null;const im=lxImp([k,{w:r.w,l,freq:r.c.freq}]),st=im>=1e6?1e6+(3-(+r.c.freq||1))*1e5:im;
  r.c.senses.forEach((s,j)=>{const h=lxSlotHash(k,lxSlotPlain(s.sentence)),id=l+h,g=G.ids.has(id);if(S.ids[id]&&!dp[id])return;
   if(ow){if(!g)return;/* sahibin kartı aynı cümleyi taşıyorsa resim onun kartından gider (konukresim.js) */if(!oh){oh=new Set();try{if(!ow.of)for(const x of lxSlotInfo(ow))if(x.ex)oh.add(lxSlotHash(k,x.ex))}catch(e){}}if(oh.has(h))return}
   (g?gq:out).push([dp[id]?0:1,st,j,k,r,dp[id],ow?1:0])})}
 const by=(a,b)=>a[0]-b[0]||a[1]-b[1]||(a[3]<b[3]?-1:a[3]>b[3]?1:a[2]-b[2]);out.sort(by);gq.sort(by);
 /* v1218: her 20 kartta en çok 3 öbek (çalışma sırasıyla aynı ölçü), gerisi tek kelime */{const red=out.filter(x=>!x[0]),P=[],W=[];for(const x of out)if(x[0])(/\s/.test(String(x[4].w).trim().replace(/^(der|die|das|el|la|los|las)\s+/i,''))?P:W).push(x);let p=0,w=0;const mix=[];while(w<W.length||p<P.length){for(let i=0;i<17&&w<W.length;i++)mix.push(W[w++]);for(let i=0;i<3&&p<P.length;i++)mix.push(P[p++])}out.splice(0,out.length,...red,...mix)}
 const M=new Map(),pick=(A,n)=>{const list=[];for(const[,,j,k,r,at,ow]of A){if(list.length>=n)break;let w=M.get(k);if(w===undefined){w=make(l,r);const f=lxSlotInfo(w);if(f.length!==r.c.senses.length||f.some((s,z)=>lxSlotHash(k,s.ex)!==lxSlotHash(k,lxSlotPlain(r.c.senses[z].sentence))))w=null;M.set(k,w)}if(!w)continue;const id=k+'@'+j+(ow?'@k':'');if(at&&R)R.set(id,at);list.push([id,w])}return list};
 return{guest:pick(gq,GMAX),list:pick(out,Math.max(0,n)),all:out.length,gall:gq.length}}
// Konuk kartları listeye serpiştirilir: ilk paket (35) yalnız kendi kartların, sonra her 35'te 10 konuk + 25 kendi kartın
function weave(own,G){if(!G.length)return own.slice();const w=own.slice(0,35);let a=w.length,g=0;while(g<G.length||a<own.length){for(let i=0;i<10&&g<G.length;i++)w.push(G[g++]);for(let i=0;i<25&&a<own.length;i++)w.push(own[a++])}return w}
// Yeniden çizilecek depo resmi, kelime bu arada sözlüğe eklendiyse de lxredo_ etiketiyle gider
function own(l,list,R){const dp=redo();if(!Object.keys(dp).length)return;for(const[id,w]of list){const[k,j]=id.split('@'),s=lxSlotInfo(w)[+j],at=s&&s.ex&&dp[l+lxSlotHash(k,s.ex)];if(at&&!R.has(id))R.set(id,at)}}
// Paketten gelen, sözlükte olmayan kelimenin resmi
async function put(items){if(gst()||!items.length)return 0;const t=await lxDrv.ftok(false),todo=items.slice(),S=rd();let n=0,err=null;
 await Promise.all([0,1,2].map(async()=>{while(todo.length&&!err){const x=todo.shift(),id=x.l+x.h;try{const b=await x.read(x.img);if(!b||b.size<200)continue;
   let odd=false;try{odd=!!window.lxResimBoyut&&lxResimBoyut.isOdd(...await lxResimBoyut.dim(b))}catch(e){}
   /* R30: boyutu yanlış resim bir kez yeniden çizdirilir */if(odd&&!redo()[id]){D.dpr={...redo(),[id]:Date.now()};continue}
   const ty=/^image\//.test(b.type||'')?b.type:'image/jpeg',sha=await lxPhotoHash(b);if(S.ids[id]!==sha)await lxDrvTx.outPut(t,lxGuest.dir.ek,'kr_'+id,'lexora-resim-'+x.l+'-'+x.h+'.'+(ty.split('/')[1]||'jpg').replace('jpeg','jpg'),b,ty);
   S.ids[id]=sha;(S.t=S.t||{})[id]=Math.round(Date.now()/60000);if(redo()[id]){D.dpr={...redo()};delete D.dpr[id]}n++}catch(e){err=e}}}));
 {const s=rd();Object.assign(s.ids,S.ids);s.t=Object.assign(s.t||{},S.t||{});wr(s)}if(err)throw err;return n}
// Resim kontrolünün hatalı bulduğu depo resmi (kart sözlükte yokken): yeniden çizim sırasına girer
function flag(l,h,sha){const id=l+h,v=rd().ids[id];if(!v||v!==1&&v!==sha||redo()[id])return false;D.dpr={...redo(),[id]:Date.now()};return true}
// Depodan eklenen kartın hazır resmi
let busy=false;
async function take(){if(busy||gst()||typeof D==='undefined'||!window.booted||noSave||!navigator.onLine||!localStorage.getItem('lexora-gclient')||!lxDrv.calm())return 0;busy=true;
 try{const W=[];for(const k in D.words){const w=D.words[k];if(!w||!w.depo||w.of||w.sn||k.includes('#')||![1,2].includes(+w.s)||lxFl(w,1))continue;lxSlotInfo(w).forEach((s,j)=>{if(s.ex&&!s.img)W.push({k,w:w.w,j,l:k.slice(0,2),h:lxSlotHash(k,s.ex)})})}
  if(!W.length)return 0;const t=await lxDrv.ftok(false),S=await index(t),dp=redo(),J=W.filter(x=>S.ids[x.l+x.h]&&!dp[x.l+x.h]).slice(0,40),B=new Map();if(!J.length)return 0;
  const get=async u=>{const r=await lxDrv.getAgain(u,{headers:{Authorization:'Bearer '+t}});if(!r.ok)throw new Error('Drive yanıtı '+r.status);return r};
  await Promise.all([0,1,2,3].map(async z=>{for(let i=z;i<J.length;i+=4){const x=J[i];try{const f=((await(await get(A+'?q='+q("'"+lxGuest.dir.ek+"' in parents and name contains 'lexora-resim-"+x.l+'-'+x.h+"' and trashed=false")+'&fields='+q('files(id,name,mimeType)'))).json()).files||[])[0];if(!f)continue;const b=await(await get(A+'/'+f.id+'?alt=media')).blob(),ty=/^image\//.test(f.mimeType||'')?f.mimeType:b.type||'image/jpeg';if(b.size>200){x.img=x.l+x.h+'.'+(ty.split('/')[1]||'jpg').replace('jpeg','jpg');B.set(x.img,new Blob([b],{type:ty}))}}catch(e){}}}));
  const its=J.filter(x=>x.img).map(x=>({k:x.k,w:x.w,j:x.j,img:x.img}));if(!its.length||!lxDrv.calm())return 0;
  const r=await window.lxRepairGuard(()=>lxSlotCommit(its,async nm=>B.get(nm)));return r.imgs||0}catch(e){return 0}finally{busy=false}}
setTimeout(take,45000);setInterval(take,5*60000);
// v1228: depo ekranı resmi sözlüğe eklemeden gösterir; yalnız açılan kartın resmi iner, telefona kaydedilmez
const ids=()=>{const s=rd();return{ids:s.ids,t:s.t||{},redo:redo()}};
async function peek(l,h){const t=await lxDrv.ftok(false),H={headers:{Authorization:'Bearer '+t}},r=await lxDrv.getAgain(A+'?q='+q("'"+lxGuest.dir.ek+"' in parents and name contains 'lexora-resim-"+l+'-'+h+"' and trashed=false")+'&fields='+q('files(id,name,mimeType)'),H);if(!r.ok)throw new Error('Drive yanıtı '+r.status);const f=((await r.json()).files||[])[0];if(!f)return null;const g=await lxDrv.getAgain(A+'/'+f.id+'?alt=media',H);if(!g.ok)throw new Error('Drive yanıtı '+g.status);const b=await g.blob();return b.size>200?new Blob([b],{type:/^image\//.test(f.mimeType||'')?f.mimeType:'image/jpeg'}):null}
window.lxDepoResim={extra,weave,own,put,flag,take,index,ids,peek,refresh:async()=>index(await lxDrv.ftok(false),true)};
})();
