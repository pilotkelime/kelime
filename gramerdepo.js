// v1022 (Pilot 26.12: "yeni eklenen ders için, mavi kelimelere yapılan hazırlık gibi gramer yönünden hazırlık yapılıp gelsin; depoda hata olmadan saklansın"; kılavuz G8).
// DERSİN GRAMER HAZIRLIĞI. Akış kelime metinleriyle aynı yoldan gider:
//  1) Telefon, hazırlığı olmayan dersin CÜMLELERİNİ Drive'daki "Metni Düzeltilecek" klasörüne koyar: gramer-is-<parti>.json (biçim lexora-gramer-is-v1).
//  2) "Gramer hazırlama Lexora" görevi her ders için soruları yazar (tools/gramer-depo/KURALLAR.md), denetler ve "Metni Tamamlananlar"a koyar: gramer-<parti>.json (lexora-gramer-depo-v1).
//  3) Telefon cevabı alır, HER soruyu yeniden denetler (lxGramDepo.valid) ve küçük ayrı veritabanında ('lexora-gramer') saklar. Denetimi geçmeyen soru saklanmaz.
// Anahtar dersin kimliği değil, dil + cümlelerin özetidir (h): aynı ders başka cihazda ya da yeniden eklenince hazırlığı yine bulur; metni değişen dersin eski soruları kullanılmaz.
// Soru cümlesi dersin cümlesiyle harfi harfine aynı olmak zorundadır (pre + cevap + post === cümle): depoya uydurma cümle giremez.
(function(){
const FIS='lexora-gramer-is-v1',FMT='lexora-gramer-depo-v1',MAXL=4,MAXS=150,AGAIN=3*864e5,PV=3/* konu listesi sürümü (v1038, G14): başlık eklendikçe artar; eski listeyle hazırlanmış ders yeniden AÇILINCA bir kez daha gönderilir */,MEM=new Map(),HK=new WeakMap();
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('lexora-gramer',1);r.onupgradeneeded=()=>{r.result.createObjectStore('q');r.result.createObjectStore('k')};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const get=async(st,k)=>{try{const d=await idb();return await new Promise(ok=>{const g=d.transaction(st).objectStore(st).get(k);g.onsuccess=()=>{ok(g.result==null?null:g.result);d.close()};g.onerror=()=>{ok(null);d.close()}})}catch(e){return null}};
const put=async(st,rows)=>{const d=await idb();await new Promise((ok,no)=>{const t=d.transaction(st,'readwrite'),o=t.objectStore(st);for(const[k,v]of rows)o.put(v,k);t.oncomplete=()=>{d.close();ok()};t.onerror=t.onabort=()=>{d.close();no(t.error||new Error('Gramer deposu yazılamadı'))}})};
const norm=s=>String(s||'').replace(/\s+/g,' ').trim();
const hash=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)};
// Dersin cümleleri: Gramer modunun dersten soru kurarken kullandığı sırayla aynı (cues varsa onlar, yoksa sentsOf)
function sents(x){try{const cu=(x.cues||[]).length?x.cues:null;return(cu?cu.map(q=>norm(q&&q.t)):sentsOf(x).map(([a,b])=>norm(x.t.slice(a,b))))}catch(e){return[]}}
function key(x){if(!x||!x.l)return'';const sg=(x.ed||0)+':'+(x.t||'').length+':'+((x.cues||[]).length);const c=HK.get(x);if(c&&c.sg===sg&&c.t===x.t&&c.cues===x.cues)return c.h;const h=x.l+'-'+hash(sents(x).join('\n'));HK.set(x,{sg,h,t:x.t,cues:x.cues});return h}
const words=s=>(s.match(/[\p{L}\p{M}]+(?:['’][\p{L}\p{M}]+)*/gu)||[]).length;
const topics=l=>{try{return new Map((typeof grTopicsAll==='function'?grTopicsAll:grTopics)(l).map(t=>[t.id,t.name]))}catch(e){return new Map()}};
// TEK DENETİM KAPISI. Geçmeyen soru null döner ve hiçbir yere yazılmaz.
function valid(l,S,q,T){try{T=T||topics(l);const si=q.si;if(!Number.isInteger(si)||si<0||si>=S.length)return null;const s=S[si];if(!s||words(s)<4)return null;
  const pre=String(q.pre==null?'':q.pre),ans=String(q.ans||''),post=String(q.post==null?'':q.post);if(pre+ans+post!==s)return null;if(!ans.trim()||ans!==ans.trim()||ans.length>40||/[\[\]|]/.test(s))return null;
  if(!T.has(q.tp))return null;const O=(Array.isArray(q.opts)?q.opts:[]).map(o=>String(o||'').trim());if(O.length<2||O.length>3||O.some(o=>!o||o.length>40||/[\[\]|]/.test(o)))return null;
  const lo=x=>norm(x).normalize('NFC').replace(/[’‘]/g,"'").toLocaleLowerCase(l);if(new Set(O.map(lo)).size!==O.length||O.some(o=>lo(o)===lo(ans)))return null;
  const up=x=>x[0]!==x[0].toLocaleLowerCase(l);if(O.some(o=>up(o)!==up(ans)))return null;/* büyük/küçük harf cevabı ele vermesin */
  const ex=norm(q.ex);if(ex.length<12||ex.length>170||!/[.!?)…]$/.test(ex))return null;
  const W=Array.isArray(q.w)&&q.w.length===O.length?q.w.map(norm):null,w=W&&W.every(z=>z.length>=8&&z.length<=140&&/[.!?)…]$/.test(z))?W:null;/* v1025 (G10): yanlış seçeneğin nedeni; bozuksa yalnız neden atılır, soru kalır */
  return{si,tp:q.tp,pre,ans,post,opts:O,ex,...(w?{w}:{})}}catch(e){return null}}
function clean(l,S,Q){const T=topics(l),seen=new Set(),out=[];for(const q of Array.isArray(Q)?Q:[]){const v=valid(l,S,q,T);if(!v||seen.has(v.si))continue;seen.add(v.si);out.push(v);if(out.length>=24)break}return out}
const st=()=>{const P=D.gramPrep=D.gramPrep||{};P.sent=P.sent||{};P.got=P.got||{};P.open=P.open||{};P.gv=P.gv||{};P.sv=P.sv||{};P.ht=P.ht||{};P.hx=P.hx||{};return P};
const okLesson=x=>x&&x.l&&typeof GR!=='undefined'&&GR[x.l]&&!x.del;
function note(x){if(!okLesson(x))return;const h=key(x);if(h){const P=st();P.open[h]=Date.now();const ks=Object.keys(P.open);if(ks.length>400)for(const k of ks.sort((a,b)=>P.open[a]-P.open[b]).slice(0,100))delete P.open[k]}warm(x)}
// Hazırlık isteyen dersler: önce son açılan, sonra en yeni eklenen. Soru kurulabilecek kadar cümlesi olmayan ders gönderilmez.
function want(){const P=st(),now=Date.now(),out=[],HZ=window.lxHaz?lxHaz.rank():new Map();/* v1116 (O55): önce yeni eklenen ve açılan, sonra sıradaki dersler; ötekiler yalnız bekleyen iş azken gider */for(const x of D.texts||[]){if(!okLesson(x))continue;const h=key(x);if(!h)continue;const pr=HZ.get(x)||0;if(!pr)continue;/* v1143 (O76): yalnız yeni eklenen, açılan ve sıradaki dersler; bütün kütüphane sıraya girmez */const old=P.got[h]!=null&&(P.gv[h]||0)<PV&&!!P.open[h];if(P.got[h]!=null&&!old)continue;if(P.sent[h]&&now-P.sent[h]<AGAIN&&!(old&&(P.sv[h]||0)<PV))continue;const S=sents(x);if(S.filter(s=>words(s)>=4&&s.length<=300).length<4)continue;out.push({x,h,S,r:pr*1e14+Math.max(P.open[h]||0,x.at||0,x.mt||0)})}return out.sort((a,b)=>b.r-a.r)}
let busy=false;
async function send(inter){if(window.lxHaz?.mode()==='off'||navigator.onLine===false)return 0;const g=typeof lxGuest==='function'&&lxGuest(),KD=window.lxKonukDers;if(g&&!(KD&&KD.on()))return 0;if(busy||typeof D==='undefined'||!window.booted||!window.lxDrvTx)return 0;const W=want().filter(w=>!g||KD.sent(w.x.id)).slice(0,MAXL);if(!W.length)return 0;busy=true;
 try{const t=await lxDrv.ftok(!!inter),dir=await(g?KD:lxDrvTx).dirs(t),P=st(),b=Date.now().toString(36),body={format:FIS,batch:b,at:new Date().toISOString().slice(0,10),lessons:W.map(w=>({h:w.h,l:w.x.l,n:String(w.x.n||'').slice(0,120),s:w.S.slice(0,MAXS).map(s=>s.length>300?'':s)}))};
  if(window.lxHaz?.mode()==='off'||navigator.onLine===false)return 0;
  const up=await lxDrvTx.outPut(t,dir.out,'gr'+b,'gramer-is-'+b+'.json',new Blob([JSON.stringify(body)],{type:'application/json'}),'application/json');if(!g)for(const row of W)try{window.lxCoach?.queue(row.x,'',false,b)}catch(e){console.warn(e)}
  if(g)KD.rec(b,up.id,'g',W.map(w=>w.h));const now=Date.now();for(const w of W){P.sent[w.h]=now;P.sv[w.h]=PV}if(!g)(D.txtOut=D.txtOut||{}).inn=D.txtOut.inn||dir.inn;P.inn=dir.inn;try{save()}catch(e){}return W.length}
 catch(e){return 0}finally{busy=false}}
// Cevap paketi: yalnız bu cihazdaki derslerin soruları alınır; her soru yeniden denetlenir.
// v1119 (O57): metni temizlenen dersin gramer hazırlığı yeni anahtara taşınır; değişen cümlenin sorusu düşer
const refit=(S,Q)=>(Array.isArray(Q)?Q:[]).flatMap(q=>{const si=S.indexOf(String(q.pre==null?'':q.pre)+q.ans+String(q.post==null?'':q.post));return si<0?[]:[{...q,si}]});
async function moved(h0,x){HK.delete(x);const h1=key(x),P=st();if(!h0||h0===h1)return;P.al=P.al||{};P.al[h0]=h1;const ks=Object.keys(P.al);if(ks.length>200)delete P.al[ks[0]];for(const k of['sent','sv','open','gv'])if(P[k][h0]!=null)P[k][h1]=P[k][h0];
 if(P.got[h0]!=null){const r=await get('q',h0),Q=clean(x.l,sents(x),refit(sents(x),r&&r.q));await put('q',[[h1,{l:x.l,q:Q,at:Date.now()}]]);MEM.set(h1,Q);P.got[h1]=Q.length;delete P.got[h0];if(P.ht[h0]!=null){P.ht[h1]=P.ht[h0];delete P.ht[h0]}}delete P.sent[h0]}
async function apply(j){if(!j||j.format!==FMT||!Array.isArray(j.lessons))throw new Error('Gramer paketi değil');const by=new Map();for(const x of D.texts||[])if(okLesson(x))by.set(key(x),x);const P=st(),rows=[];let n=0,bad=0;
 for(const L0 of j.lessons){let L=L0,x=by.get(L&&L.h);if(!x&&L&&(P.al||{})[L.h]){x=by.get(P.al[L.h]);if(x)L={...L,h:P.al[L.h],q:refit(sents(x),L.q)}}if(!x)continue;
 // The Drive agent and its backup may complete the same batch concurrently.
 const done=P.accepted=P.accepted||{},batch=typeof j.batch==='string'?j.batch:'';
 if(batch&&done[L.h]===batch)continue;
 const S=sents(x),Q=clean(x.l,S,L.q);if(!Q.length&&P.got[L.h]>0)continue;bad+=(Array.isArray(L.q)?L.q.length:0)-Q.length;rows.push([L.h,{l:x.l,q:Q,at:Date.now()}]);P.got[L.h]=Q.length;MEM.set(L.h,Q);n+=Q.length;P.gv[L.h]=PV;{const c={};for(const z of Q)c[z.tp]=(c[z.tp]||0)+1;P.ht[L.h]=Object.keys(c).map(k=>k+':'+c[k]).join(',');const X=[...new Set((Array.isArray(L.x)?L.x:[]).map(z=>norm(z&&z.n)).filter(z=>z.length>=3&&z.length<=60&&!/[<>|]/.test(z)))].slice(0,6);if(X.length)P.hx[L.h]=X;else delete P.hx[L.h]}}
 if(rows.length){await put('q',rows);if(typeof j.batch==='string'&&j.batch)for(const [h] of rows)P.accepted[h]=j.batch;}try{save()}catch(e){}return{lessons:rows.length,n,bad}}
async function take(inter){if(busy||typeof D==='undefined'||!window.booted||!window.lxDrvTx)return 0;const inn=(D.gramPrep||{}).inn||(D.txtOut||{}).inn;if(!inn)return 0;busy=true;let n=0;
 try{const t=await lxDriveRoTok(!!inter),seen=(await get('k','seen'))||{},L=(await lxDrvTx.api('files?q='+encodeURIComponent("'"+inn+"' in parents and trashed=false and name contains 'gramer-'")+'&fields=files(id,name,size,modifiedTime,md5Checksum)&pageSize=200&orderBy=modifiedTime',t)).files||[];
  for(const f of L){if(!/^gramer-[a-z0-9]+(-\d+)?\.json$/i.test(f.name))continue;const sg=f.md5Checksum||(f.modifiedTime+':'+f.size);const was=seen[f.id];if(was===sg||was===sg+'|'+(D.texts||[]).length)continue;/* yarım okunan paket yalnız ders listesi değişince yeniden denenir */
   try{const j=JSON.parse((await(await lxDrvTx.api('files/'+f.id+'?alt=media',t,true)).text()).replace(/^\uFEFF/,''));const r=await apply(j);n+=r.n;/* bu cihazda dersi olmayan paket 'görüldü' sayılmaz: ders sonra eklenirse okunur */seen[f.id]=r.lessons===j.lessons.length?sg:sg+'|'+(D.texts||[]).length}catch(e){seen[f.id]=sg}}
  await put('k',[['seen',seen]]);return n}catch(e){return 0}finally{busy=false}}
async function warm(x){try{const h=key(x);if(!h||MEM.has(h)&&(MEM.get(h)||!(x.hz&&x.hz.g)))return MEM.get(h)||null;let r=await get('q',h);if(!r&&x.hz&&Array.isArray(x.hz.g)){/* v1143 (O77): başka cihazda hazırlanan sorular dersle birlikte gelir */r={l:x.l,q:clean(x.l,sents(x),x.hz.g),at:Date.now()};if(r.q.length){await put('q',[[h,r]]);const P=st();P.got[h]=r.q.length;P.gv[h]=P.gv[h]||PV}else r=null}MEM.set(h,r&&Array.isArray(r.q)?clean(x.l,sents(x),r.q):null);return MEM.get(h)}catch(e){return null}}
const have=x=>{const h=key(x);return h&&MEM.has(h)?(MEM.get(h)||[]):null};/* null = henüz belleğe alınmadı */
// Gramer verileri (G14): hazırlanan derslerde konu başına ders / soru sayısı ve görevin bildirdiği, listede olmayan yapılar
function stats(l){const P=st(),o={les:0,q:0,tp:{},x:[]},X={};for(const h in P.got){if(h.split('-')[0]!==l)continue;o.les++;o.q+=+P.got[h]||0;for(const kv of String(P.ht[h]||'').split(',')){const[k,v]=kv.split(':');if(!k||!v)continue;const c=o.tp[k]=o.tp[k]||[0,0];c[0]++;c[1]+=+v||0}for(const n of P.hx[h]||[])X[n]=(X[n]||0)+1}o.x=Object.keys(X).map(n=>({n,c:X[n]})).sort((a,b)=>b.c-a.c||a.n.localeCompare(b.n)).slice(0,40);return o}
window.lxGramDepo={moved,stats,PV,key,sents,valid,clean,want,send,take,apply,warm,have,note,info:()=>{const P=st();return{sent:Object.keys(P.sent).length,got:Object.keys(P.got).length,n:Object.values(P.got).reduce((a,b)=>a+(+b||0),0)}},wipe:async()=>{MEM.clear();const d=await idb();await new Promise(ok=>{const t=d.transaction(['q','k'],'readwrite');t.objectStore('q').clear();t.objectStore('k').clear();t.oncomplete=t.onerror=()=>{d.close();ok()}})}};
// Açık dersi not et (hazırlık sırası ve belleğe alma); gönderme ve alma, metin otomasyonunun döngüsüne bağlıdır (gemdrive.js lxAutoCycle / quick).
setInterval(()=>{try{if(typeof D==='undefined'||!window.booted||document.visibilityState!=='visible')return;if((tab==='lesson'||tab==='vlesson')&&D.texts&&D.texts[cur])note(D.texts[cur])}catch(e){}},20000);
})();
