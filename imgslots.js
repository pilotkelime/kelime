// v541 (Claude): Resim kutuları — her anlamın resmi ayrı bir "kutu".
// Dışa aktarım: yalnızca resmi eksik/yeniden çizilecek kutular, kutu başına 1 not, etiket lxslot_<anlamNo>_<cümleParmakİzi>.
// İçe aktarım: gelen her resim, etiketine ya da altındaki cümleye göre KENDİ anlamının kutusuna girer.
// Cümle değişmişse, anlam bulunamazsa veya kutu zaten (Gemini resmiyle) doluysa resim "İncele" listesine düşer; hiçbir şey sessizce silinmez.
// Veri: w.imgs sırası anlam sırasıdır (anki.js senseParts). Yeni isteğe bağlı alan w.gs = Gemini ile doldurulan kutu numaraları.

const lxSlotPlain=h=>String(h||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&#39;|&apos;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();
function lxSlotHash(k,ex){
 const raw=k+'|'+lxPhotoNorm(ex).toLowerCase();
 let h=2166136261;for(let i=0;i<raw.length;i++)h=Math.imul(h^raw.charCodeAt(i),16777619);
 return (h>>>0).toString(36).padStart(6,'0').slice(-6)
}
// Her anlam için: anlam, İngilizce, örnek cümle, cümle çevirisi, mevcut resim
function lxSlotInfo(w){
 const raw=w.imgs&&w.imgs.length?w.imgs:(w.img?[w.img]:[]),BL='lxslot_bos.png',im=raw.map(x=>x===BL?'':x),blank=i=>raw[i]===BL;
 let P=null;try{P=senseParts(w)}catch(e){}
 if(P)return P.map((p,i)=>({tr:lxSlotPlain(p.tr),en:lxSlotPlain(p.en),ex:lxSlotPlain(p.ex),extr:lxSlotPlain(p.extr),img:im[i]||'',blank:blank(i)}));
 let ss=[];try{ss=sentsOfW(w)||[]}catch(e){}
 const ex=w.aiSenses?.[0]?.ex||ss[0]?.s||senseList(w.ex)[0]||w.ex||'';
 return [{tr:lxSlotPlain(senseList(w.tr)[0]||w.tr),en:lxSlotPlain(senseList(w.en)[0]||''),ex:lxSlotPlain(ex),extr:lxSlotPlain(w.aiSenses?.[0]?.tr||ss[0]?.t||w.extr||''),img:im[0]||'',blank:blank(0)}]
}
// Bir kutunun kabul edilen cümle biçimleri (sözlük, kart Cümle alanı, AI anlam listesi)
function lxSlotSents(w,info){
 const out=info.map(s=>new Set([lxPhotoNorm(s.ex)].filter(Boolean)));
 try{const f=D.models?.[w.note?.mid]?.flds||[],i=f.indexOf('Cümle');if(i>=0){const L=lxPhotoParts(w.note.f?.[i]).lines;if(L.length===info.length)L.forEach((s,j)=>{const n=lxPhotoNorm(s);if(n)out[j].add(n)})}}catch(e){}
 (w.aiSenses||[]).forEach((s,j)=>{const n=lxPhotoNorm(s?.ex);if(n&&out[j])out[j].add(n)});
 return out
}
// Resmi gereken kutular (lemma.js imgGaps ile aynı kural + w.gs)
function lxSlotGaps(w){try{return imgGaps(w)}catch(e){return[]}}
// parmak izi → kelime anahtarı (dil başına, sözlük değişmedikçe bir kez kurulur; iz çakışırsa o iz kullanılmaz)
let _lxHashIdx={};
function lxSlotByHash(h,l){try{let x=_lxHashIdx[l];if(!x||x.dv!==DV){const m=new Map(),p=l+':';for(const k in D.words){if(!k.startsWith(p)||k.includes('#'))continue;const w=D.words[k];if(!w||w.of||![1,2].includes(+w.s))continue;let info;try{info=lxSlotInfo(w)}catch(e){continue}for(const s of info){if(!s||!s.ex)continue;const hh=lxSlotHash(k,s.ex);m.set(hh,m.has(hh)&&m.get(hh)!==k?null:k)}}x=_lxHashIdx[l]={dv:DV,m}}return x.m.get(h)||null}catch(e){return null}}
function lxSlotTag(k,j,ex){return 'lxslot_'+(j+1)+'_'+lxSlotHash(k,ex)}

// ---------- Doğum belgesi (w.gsh): resim hangi cümleye göre çizildi ----------
// Gemini resmi olan kutularda cümle parmak izi saklanır. Cümle sonradan değişirse kutu w.rd'ye (yeniden çiz) girer,
// böylece bir sonraki Gemini paketine kendiliğinden düşer. Kaydı olmayan Gemini resimleri bugünkü cümleyle başlatılır.
function lxSlotWatch(l){
 let n=0,base=0;
 for(const [k,w] of Object.entries(D.words)){
  if(!k.startsWith(l+':')||w.of||w.s==3)continue;
  const im=w.imgs&&w.imgs.length?w.imgs:(w.img?[w.img]:[]);if(!im.length)continue;
  const good=picGood(w);if(!w.gsh&&!good&&!(w.gs&&w.gs.length))continue;
  let info;try{info=lxSlotInfo(w)}catch(e){continue}
  if(!w.gsh){
   const g={},ok=good?im.map((_,j)=>j):w.gs;
   for(const j of ok)if(im[j]&&im[j]!=='lxslot_bos.png'&&info[j]?.ex)g[j]=lxSlotHash(k,info[j].ex);
   if(Object.keys(g).length){w.gsh=g;base++}
   continue
  }
  for(const j of Object.keys(w.gsh).map(Number)){
   const s=info[j];
   if(!s||!s.ex||!im[j]){delete w.gsh[j];continue}
   if(lxSlotHash(k,s.ex)!==w.gsh[j]){delete w.gsh[j];const rd=new Set(w.rd||[]);rd.add(j);w.rd=[...rd].sort((a,b)=>a-b);n++}
  }
 }
 const hid=lxPicHide();if(n||base||hid){DV++;save()}
 return n
}
// v1134 (R38, Pilot 28.12 14:38 'Ok gizle'): cümlesi değişmiş (w.rd) eski resim, yenisi gelene kadar GÖRÜNMEZ. Silinmez: adı w.oi[anlam sırası] içinde durur, dosyası yerindedir.
// Kırmızı bayraklı resme dokunulmaz (kullanıcı ne gördüğünü bilsin). Resim alanı hem kelimede hem Anki notunda boşalır; çok anlamlı kartta yalnız o kutu boşalır.
// Gizlenen kutuya BAŞKA bir resim konmuşsa (kullanıcı ya da yapay zekâ ekledi) o yeni resimdir: gizlenmez, kutu çizim sırasından çıkar.
function lxPicHide(){let n=0;const W=D.words,BL='lxslot_bos.png';
 for(const k in W){const w=W[k];if(!w||!w.oi||!w.rd)continue;const A=w.imgs&&w.imgs.length?w.imgs:w.img?[w.img]:[],nw=w.rd.filter(j=>w.oi[j]&&A[j]&&A[j]!==BL&&A[j]!==w.oi[j]);if(!nw.length)continue;
  w.rd=w.rd.filter(j=>!nw.includes(j));if(!w.rd.length)delete w.rd;w.oi={...w.oi};nw.forEach(j=>delete w.oi[j]);if(!Object.keys(w.oi).length)delete w.oi;
  try{const f=lxSlotInfo(w);w.gsh={...(w.gsh||{})};nw.forEach(j=>{if(f[j]&&f[j].ex)w.gsh[j]=lxSlotHash(k,f[j].ex)})}catch(e){}w.amod=Date.now();n+=nw.length}
 for(const k in W){const w=W[k];if(!w||w.sn||w.of||!w.rd||!w.rd.length||lxFl(w,1))continue;const A=(w.imgs&&w.imgs.length?w.imgs:w.img?[w.img]:[]).slice(),red=lxSfl(w,1),H=w.rd.filter(j=>A[j]&&A[j]!==BL&&!red.includes(j));if(!H.length)continue;
  const oi={...(w.oi||{})},gone=new Map();for(const j of H){oi[j]=A[j];gone.set(j,A[j]);A[j]=BL}
  while(A.length&&(!A[A.length-1]||A[A.length-1]===BL))A.pop();
  const f=w.note&&Array.isArray(w.note.f)?w.note.f:null,i=f?(D.models?.[w.note.mid]?.flds||[]).indexOf('Resim'):-1;
  if(i>=0&&f[i]){let h=String(f[i]);if(!A.length)h='';else for(const[j,g]of gone)h=A.length>j?h.split(g).join(BL):h.replace(/<img\b[^>]*>/gi,m=>m.includes(g)?'':m);const F=f.slice();F[i]=h;w.note={...w.note,f:F}}
  if(A.length){w.imgs=A;w.img=A[0]}else{delete w.img;delete w.imgs}
  if(w.gs){w.gs=w.gs.filter(j=>!gone.has(j));if(!w.gs.length)delete w.gs}
  for(const[j,g]of gone){const c=W[k+'#'+(j+1)];if(c&&c.of===k){if((c.img===g||(c.imgs||[]).includes(g))){c.img='';c.imgs=[]}}}
  w.oi=oi;w.amod=Date.now();n+=H.length}
 return n}
// ---------- Dışa aktarım ----------
// v830: kırmızı bayraklı (resim hatası) kutular: 'dil:kelime@anlamNo' → bayrağın konduğu an. Pakette en başta gider ve lxredo_ etiketi taşır (Gemini aynı kutuyu yeniden çizsin).
function lxRedSlots(l){const m=new Map(),add=(k,j,at)=>{const id=k+'@'+j;m.set(id,Math.max(m.get(id)||0,+at||1))};
 for(const [k,w] of Object.entries(D.words)){if(w&&w.fr&&k.startsWith(l+':'))lxSfl(w,1).forEach(j=>add(k,j,w.amod));if(!w||!lxFl(w,1)||!k.startsWith(l+':'))continue;const p=k.includes('#')?k.split('#')[0]:(w.of||k),P=D.words[p];if(!P||P.of)continue;
  const n=Math.max(1,String(P.tr||P.en||'').split(/\s+\/\s+|\n/).filter(x=>x.trim()).length);if(w.sn&&w.of&&k.includes('#'))add(p,w.sn-1,w.amod);else for(let j=0;j<n;j++)add(p,j,w.amod)}
 return m}
const lxRedoTag=at=>'lxredo_'+Math.floor((+at||1)/1000).toString(36);
function lxSlotLite(l){const fq=typeof fqReady==='function'&&fqReady(l);return memo('slotlite'+l+(fq?'f':''),()=>{
 const out=[],noSent=[],noTr=[],RF=new Map();
 // kırmızı bayrak (resim hatası) anlam kartında ya da çekimli biçimde: kökün o kutusu yeniden çizilir
 for(const [k,w] of Object.entries(D.words)){if(w&&w.fr&&k.startsWith(l+':')&&lxSfl(w,1).length)RF.set(k,new Set([...(RF.get(k)||[]),...w.fr]));if(w&&lxFl(w,1)&&w.of&&k.startsWith(l+':')){const p=k.includes('#')?k.split('#')[0]:w.of,set=RF.get(p)||new Set();if(w.sn)set.add(w.sn-1);else set.add(-1);RF.set(p,set)}}
 for(const [k,w] of Object.entries(D.words)){
  if(!k.startsWith(l+':')||w.of||lxAutoKnown(w))continue;
  let gaps=lxSlotGaps(w);if(RF.has(k)){const n=Math.max(1,String(w.tr||w.en||'').split(/\s+\/\s+|\n/).filter(x=>x.trim()).length),g=new Set(gaps);RF.get(k).forEach(i=>{if(i<0)for(let j=0;j<n;j++)g.add(j);else if(i<n)g.add(i)});gaps=[...g].sort((a,b)=>a-b)}if(!gaps.length)continue;
  const info=lxSlotInfo(w);
  for(const j of gaps){const s=info[j];if(!s)continue;
   const nm=w.w+(info.length>1?' ('+(j+1)+'. anlam)':'');if(!s.ex){noSent.push(nm);continue}
   // v742: Türkçe anlamı olmayan kutu da pakete girmez (önce metin tamamlanır)
   if(!s.tr){noTr.push(nm);continue}
   out.push([k+'@'+j,w])}
 }
 // önem sırası — Claude ile düzeltilmiş (hazır) kartlar önce, sonra sözlüğün önem sırası (bir kez hesaplanır, önbellekte)
 // v742: yalnız önem derecesi (sözlükteki 📊 Önem derecesi sıralamasıyla aynı); eşitlikte A–Z
 // v757: ÖNCE ÇALIŞMA SIRASI. Paket, Anki modunda kartların karşına çıkacağı sırayla dizilir (lxStudyOrder): bugün/yakında tekrarı gelenler ve
 // yeni kart kuyruğu (her 20'de en çok 3 öbek kuralı dahil) gün gün. Çalışma kuyruğunda olmayan kutular sonra, eskisi gibi önem sırasıyla.
 if(typeof lxImp==='function'){const sc=new Map(out.map(([k,w])=>[k,lxImp([k.split('@')[0],w])]));let st=new Map();try{st=lxStudyOrder(l)}catch(e){}
  // v925: kartta duran resmi cümlesine uymayan kutu (w.rd + resmi var): önümüzdeki günlerin çalışma kartlarından (ilk 300) sonra, uzak günlerden ve hiç çalışılmayanlardan önce
  const wrong=new Set(out.filter(([id,w])=>{/* v1138: ödünç resmi kaldırılan kart da (shock, sort; gizli resmi yoktur) öne girer, binlerce kartın arkasında beklemez */return (w.rd||[]).includes(+id.split('@')[1])}).map(x=>x[0]));
  const pos=id=>{const v=st.get(id);return v!==undefined&&v<300?v:wrong.has(id)?300:v===undefined?Infinity:v+1},R=lxRedSlots(l);
  out.sort((a,b)=>{const r=R.has(b[0])-R.has(a[0]);if(r)return r;const x=pos(a[0]),y=pos(b[0]);if(x!==y)return x<y?-1:1;return (sc.get(a[0])-sc.get(b[0]))||a[1].w.localeCompare(b[1].w,l)})}
 return {list:out,noSent,noTr}})}
// v757: kutu → çalışma sırası. Anahtar 'dil:kelime@anlamNo'. Sıra = kartın görüleceği gün (tekrar: vade günü; yeni: kuyruktaki yeri / günlük yeni kart),
// gün içinde önce tekrarlar (vadeye göre) sonra yeni kartlar (kuyruk sırasıyla). Anlam kartı (kelime#n) kendi kutusuna, bölünmemiş kart bütün kutularına yazılır.
function lxStudyOrder(l){
 const m=new Map();if(typeof cards!=='function'||typeof newOrdered!=='function')return m;
 const cs=cards('@L:'+l),d0=dayStart(),per=Math.max(1,+(conf().new&&conf().new.perDay)||20),rows=[];
 for(const x of cs){if(x[2].t===0||lxWait(x))continue;const day=x[2].t===2?Math.max(0,Math.floor((x[2].due-d0)/DAY)):0;rows.push([day,0,x[2].due||0,x])}
 newOrdered(cs).forEach((x,i)=>rows.push([Math.floor(i/per),1,i,x]));
 rows.sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);
 let n=0;const put=id=>{if(!m.has(id))m.set(id,n++)};
 for(const [,,,x] of rows){const k=x[0],w=x[1];
  if(w.sn&&w.of)put(w.of+'@'+(w.sn-1));
  else if(!w.of){const c=Math.max(1,String(w.tr||w.en||'').split(/\s+\/\s+|\n/).filter(t=>t.trim()).length);for(let j=0;j<c;j++)put(k+'@'+j)}}
 return m
}
// kapsam: act=çalıştıklarım, known=bilinen/askıdaki, boş=hepsi
function lxRedSet(l){return new Set(memo('redset'+l,()=>{const r=[],W=D.words,p=l+':';for(const k in W){const w=W[k];if(w&&(lxFl(w,1)||lxSfl(w,1).length)&&k.startsWith(p))r.push(k.includes('#')?k.split('#')[0]:(w.of||k))}return r}))}
function lxSlotList(l,scope){const b=lxSlotLite(l);if(!scope)return b;if(scope==='red'){const R=lxRedSet(l);return{list:b.list.filter(x=>R.has(x[0].split('@')[0])),noSent:[],noTr:[]}}return{list:b.list.filter(x=>{const kn=x[1].s!==1||x[1].susp;return scope==='known'?kn:!kn}),noSent:b.noSent,noTr:b.noTr}}
// v879: ÖNCE METİN, SONRA RESİM. Metni bitmemiş kart (cümle çevirisi, ipucu, seviye, yanlış kök ipucu, sarı bayrak…) resim paketine girmez;
// ölçü, metin otomasyonunun kendi listesidir (lxTextGaps), her dilde aynı. Yalnız genel anlam denetimi bekleyen kart metni tam sayılır.
// Üç kez denendiği hâlde tamamlanamayan kart sonsuza dek beklemesin diye geçer (sarı bayraklı kart her zaman bekler).
let _lxGI=null;
async function lxSlotReady(list){if(!list.length||typeof lxTextGaps!=='function')return{list,held:[]};
 let GI;try{if(_lxGI&&_lxGI.dv===DV)GI=_lxGI.g;else{const dv=DV;GI=await lxTextGaps();_lxGI={dv,g:GI}}}catch(e){return{list,held:[]}}
 const Y=lxYellow(),T=(D.txtOut&&D.txtOut.tries)||{},H=new Map(),hold=k=>{if(H.has(k))return H.get(k);const v=GI.get(k),t=T[k],r=!!v&&!(v.length===1&&v[0]===LX_AUD_ISSUE)&&(Y.has(k)||!(t&&t[0]>=3&&t[1]===lxTextRev(D.words[k])));H.set(k,r);return r};
 const held=list.filter(x=>hold(x[0].split('@')[0]));return{list:held.length?list.filter(x=>!H.get(x[0].split('@')[0])):list,held}}
// Ağır not/cümle kartı yalnız dışa aktarılacak kutular için kurulur
// R: lxRedSlots(l) sonucu. Toplu işte bir kez hesaplanıp verilir; verilmezse her kartta bütün sözlük taranırdı (1.000 kart = 1.000 tarama)
function lxSlotBuild(l,x,R){R=R||lxRedSlots(l);const [id,w]=x,k=id.split('@')[0],j=+id.split('@')[1],s=lxSlotInfo(w)[j],n=noteOf(w),F=n.m.flds,f=n.f.slice(),set=(name,v)=>{const i=F.indexOf(name);if(i>=0)f[i]=v},tr=esc(s.extr);
 set('Türkçe',esc(s.tr));set('İngilizce',esc(s.en));set('Resim','');
 set('Cümle',lxRepairBold(s.ex,[w.w])+(!tr?'':' <span '+TOG+'>🇹🇷</span><span style="display:none">'+tr+'</span>'));
 return [id,{...w,note:{mid:n.mid,f},tags:((w.tags||'')+' '+lxSlotTag(k,j,s.ex)+(R.has(id)?' '+lxRedoTag(R.get(id)):'')).trim(),susp:false,bury:0}]}
function lxSlotCount(l){try{return lxSlotList(l).list.length}catch(e){return 0}}
// v888: sözlükteki 'Kart onarımı' satırı için eksik resim SAYISI. lxSlotLite ile aynı sayım (aynı kutular), ama sıralama yok ve boş zamanda
// küçük parçalarla yapılır; ekranı dondurmaz. Sözlük o sırada değişirse (DV) iş bırakılır. Biten sonuç 'slots'+dil önbelleğine de yazılır.
let _lxScJob=0;const _lxScLast={};
function lxSlotCountBg(l,done){const cur=memoC['slots'+l];if(cur&&cur.v===DV){done(cur.r);return}
 const dv=DV,my=++_lxScJob,W=D.words,p=l+':',RF=new Map(),ric=window.requestIdleCallback||(f=>setTimeout(()=>f({timeRemaining:()=>8}),30));
 for(const k in W){const w=W[k];if(w&&w.fr&&k.startsWith(p)&&lxSfl(w,1).length)RF.set(k,new Set([...(RF.get(k)||[]),...w.fr]));if(w&&lxFl(w,1)&&w.of&&k.startsWith(p)){const q=k.includes('#')?k.split('#')[0]:w.of,set=RF.get(q)||new Set();if(w.sn)set.add(w.sn-1);else set.add(-1);RF.set(q,set)}}
 const ks=Object.keys(W);let i=0,n=0;
 const step=dl=>{if(my!==_lxScJob||dv!==DV)return;const t0=performance.now();
  try{while(i<ks.length&&performance.now()-t0<Math.min(8,Math.max(2,dl.timeRemaining()))){const k=ks[i++],w=W[k];if(!w||!k.startsWith(p)||w.of)continue;
   let gaps=lxSlotGaps(w);if(RF.has(k)){const c=Math.max(1,String(w.tr||w.en||'').split(/\s+\/\s+|\n/).filter(x=>x.trim()).length),g=new Set(gaps);RF.get(k).forEach(j=>{if(j<0)for(let z=0;z<c;z++)g.add(z);else if(j<c)g.add(j)});gaps=[...g]}if(!gaps.length)continue;
   const info=lxSlotInfo(w);for(const j of gaps){const s=info[j];if(s&&s.ex&&s.tr)n++}}}catch(e){return}
  if(i<ks.length)ric(step);else{_lxScLast[l]=n;if(dv===DV)memoC['slots'+l]={v:DV,r:n};done(n)}};ric(step)}
function lxSlotForget(l){if(l){for(const k of Object.keys(D.gslSent||{}))if(k.startsWith(l+':'))delete D.gslSent[k]}else D.gslSent={};save();toast('Baştan başlandı: sıradaki paket yine en önemli eksik resimlerden başlar');try{lxImgRefresh(l)}catch(e){}}
function lxSlotSentClean(l){const S=D.gslSent;if(!S)return 0;let n=0;try{const open=new Set(lxSlotList(l).list.map(x=>x[0]));for(const k of Object.keys(S)){if(!k.startsWith(l+':'))continue;if(!open.has(k))delete S[k];else n++}}catch(e){}return n}
function lxSlotN(){const e=document.getElementById('gslN'),v=Math.max(1,Math.round(+(e&&e.value)||D.gslN||1000));D.gslN=v;save();return v}
function lxSlotScope(){const e=document.getElementById('gslS'),v=e?e.value:(D.gslS||'act');D.gslS=v;save();return v==='all'?undefined:v}
function lxSlotExportN(l){return lxSlotExport(l,lxSlotN(),lxSlotScope())}
async function lxSlotExportBoth(){const n=lxSlotN();const sc=lxSlotScope();await lxSlotExport('en',n,sc);await new Promise(r=>setTimeout(r,1500));await lxSlotExport('de',n,sc)}
async function lxSlotExport(l,limit,scope){
 l=l||lang();lxGslMigrate();try{if(typeof fqLoad==='function')await fqLoad(l)}catch(e){}try{lxSlotWatch(l)}catch(e){}const all={...lxSlotList(l,scope)};{const q=await lxSlotReady(all.list);all.list=q.list;all.noTr=(all.noTr||[]).concat(q.held.map(x=>x[1].w))}const noSent=all.noSent,noTr=all.noTr||[],sent=(D.gslSent=D.gslSent||{}),skip=scope!=='red'&&D.gslSkip!==false,fresh=skip?all.list.filter(x=>!sent[x[0]]):all.list,skipped=all.list.length-fresh.length,list=limit?fresh.slice(0,limit):fresh;
 if(!list.length&&skipped){toast('Bu gruptaki '+skipped.toLocaleString('tr')+' eksik resmin hepsi Gemini\'ye gönderildi, resimleri bekleniyor.\nYeniden göndermek için "Baştan başla".');return}
 if(!list.length){toast(noSent.length+noTr.length?'Resmi eksik kartların metni tamamlanmamış ('+(noSent.length+noTr.length)+'). Önce ✍️ Metin bölümünden tamamla.':'Resmi eksik anlam yok.');return}
 const from=skipped+1,to=skipped+list.length;
 toast(list.length+' resim kutusu hazırlanıyor…');
 try{
  {const R=lxRedSlots(l);window._lxSlotList=list.map(x=>lxSlotBuild(l,x,R))}
  const {blob}=await buildApkg('@slots:'+l,false,false,t=>{});
  const name='Gemini resim kutulari '+(LNAME[l]||l)+' '+(scope==='known'?'bilinen ':scope==='act'?'calistigim ':scope==='red'?'kirmizi bayrak ':'')+(scope==='red'?'':from+'-'+to+' ')+ymd()+'.apkg';
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  list.forEach(x=>{sent[x[0]]=Date.now()});save();
  D.gslNoSent=D.gslNoSent||{};D.gslNoSent[l]=noSent.slice(0,200);save();
  toast('✅ '+(LNAME[l]||l)+': çalışma sırasında '+from.toLocaleString('tr')+'–'+to.toLocaleString('tr')+'. eksik resim indirildi ('+list.length.toLocaleString('tr')+')');try{lxImgRefresh(l)}catch(e){}
 }catch(e){toast('Dışa aktarılamadı: '+e.message)}finally{window._lxSlotList=null}
}

// ---------- İçe aktarım ----------
async function lxSlotRead(f,l,progress){
 const z=await JSZip.loadAsync(f),modern=!!z.file('collection.anki21b'),col=z.file('collection.anki21b')||z.file('collection.anki21')||z.file('collection.anki2');
 if(!col)throw Error('Anki koleksiyonu bulunamadı.');
 const SQL=await initSqlJs(),raw=await col.async('uint8array');
 let db=new SQL.Database(modern?await unz(raw):raw),models,rows;
 try{
  if(modern)db=v18Fix(SQL,db);
  const defs=db.exec('select models from col')[0]?.values[0][0];
  models=defs&&defs!=='{}'?JSON.parse(defs):v18Meta(db).models;
  rows=db.exec('select mid,flds,tags from notes')[0]?.values||[]
 }finally{db.close()}
 const files=new Map();
 for(const [i,name] of Object.entries(await apkgMedia(z)))if(/^\d+$/.test(i)&&z.file(i))files.set(name,files.has(name)?null:i);
 const read=async name=>{
  if(!files.get(name))throw Error('Resim dosyası bulunamadı.');
  const data=await apkgFile(z,files.get(name),modern);
  return new Blob([data],{type:MIME[name.split('.').pop().toLowerCase()]||'image/jpeg'})
 };
 const build=lg=>rows.map(([mid,flds,tags])=>{
  const names=models[mid]?.flds?.map(x=>x?.name)||[],F=String(flds).split('\x1f'),r=lxPhotoSource(F,names,lg);
  // Kelime alanında çekim satırı (<div>…</div>) kelimeye yapışmasın: yalnız ilk satır kelimedir
  {const raw=F[names.indexOf('Kelime')]||'',first=lxSlotPlain(raw.split(/<div|<br/i)[0]);if(first){const w=lg==='de'?first.replace(/^(der|die|das)\s+/i,'').split(',')[0].trim():first;if(w){r.w=w;r.key=wkey(lg,w)}}}
  r.names=r.imgs.slice();r.imgs=r.imgs.filter(n=>files.get(n)&&/\.(png|webp|gif|jpe?g)$/i.test(n));r.tags=String(tags||'');return r});
 // v544: Paketin dili, seçili dilden bağımsız olarak sözlükte en çok eşleşen dile göre bulunur
 let best=null;/* v1217 (R7): depo kartı kendi dilini etiketinde taşır; sözlükte eşleşmesi beklenmez */const dl=(rows.map(r=>/(?:^|\s)lxdepo_([a-z]{2})(?=\s|$)/.exec(String(r[2]||''))).find(Boolean)||[])[1];
 for(const lg of dl?[dl]:[l,...lxLangs().filter(x=>x!==l)]){
  if(progress){progress.textContent='Dil kontrol ediliyor ('+lg.toUpperCase()+')…';await new Promise(ok=>setTimeout(ok,0))}
  const notes=build(lg),hits=notes.filter(r=>{const w=D.words[r.key];return r.w&&w&&!w.of&&nk(w.w)===nk(r.w)}).length;
  if(!best||hits>best.hits)best={l:lg,notes,hits};
  if(hits===notes.length)break
 }
 return {notes:best.notes,read,l:best.l}
}
// Gelen notları kutulara dağıt: ok = otomatik yerleşecek, rv = incelenecek
function lxSlotPlan(notes,l){
 const ok=[],rv=[],cache=new Map(),outNames=[],dep=[];let outside=0,noImg=0;
 // v650: kırmızı bayraklı (resim hatası) anlamlar boş sayılır → yeni gelen resim eskisinin yerine doğrudan geçer (inceleme yok), bayrak yerleşince kalkar
 const redOf=(k,w,info)=>{const r=new Set();const all=()=>info.forEach((_,j)=>r.add(j));if(w&&lxFl(w,1))all();lxSfl(w,1).forEach(j=>{if(j<info.length)r.add(j)});for(let j=0;j<info.length;j++){const c=D.words[k+'#'+(j+1)];if(c&&c.of===k&&lxFl(c,1))r.add(j)}for(const [k2,x] of Object.entries(D.words)){if(x&&lxFl(x,1)&&x.of===k&&!k2.includes('#'))all()}return r};
 const ctx=k=>{if(!cache.has(k)){const w=D.words[k],info=lxSlotInfo(w),g=new Set(lxSlotGaps(w)),red=redOf(k,w,info);red.forEach(j=>g.add(j));cache.set(k,{w,info,sents:lxSlotSents(w,info),gaps:g,red,taken:new Map()})}return cache.get(k)};
 const byMean=(c,m)=>{const n=lxPhotoNorm(m);return n?c.info.findIndex(s=>lxPhotoNorm(s.tr)===n):-1};
 const bySent=(c,s)=>{const n=lxPhotoNorm(s);return n?c.sents.findIndex(set=>set.has(n)):-1};
 const push=(c,k,j,img,src,why)=>{
  const it={k,w:c.w.w,j,img,src,why:why||'',read:cur&&cur.read};
  if(!why&&j>=0){
   if(c.taken.has(j)){it.why='Aynı anlama birden fazla resim geldi'}
   else if(c.info[j].img&&!c.gaps.has(j)){it.why='Bu anlamın resmi zaten var';it.replace=true}
   else if(c.red&&c.red.has(j))it.red=true
  }
  if(!it.why&&j>=0)c.taken.set(j,it);
  (it.why?rv:ok).push(it)
 };
 let cur=null;
 for(const r of notes){
  cur=r;let w=D.words[r.key];
  // v775: kelime adıyla bulunamayan not, kutu etiketindeki parmak iziyle (lxslot_<anlam>_<iz> = kelime anahtarı + cümle) bulunur.
  // Kart başlığı kök biçimi gösteren çekimli kelimelerde (ör. 'angriffen' kartının başlığı 'der Angriff, -e') ad 'Angriff' çıkıyor ve paket 'sözlükte yok' diyordu.
  /* v1218 (R42): başlık kökü gösterir ('der Name, -n → Namen', 'Das macht'); kök de sözlükteyse resim YANLIŞ kelimede aranıp yerleşmiyor, kart yeniden çizdiriliyordu. Bulunan kelimenin cümle izi etiketi tutmuyorsa kart izinden bulunur. */
  const mis=(()=>{const t=/(?:^|\s)lxslot_(\d+)_([0-9a-z]{6})(?=\s|$)/.exec(String(r.tags||''));if(!t||!w||w.of)return false;try{return!ctx(r.key).info.some(s=>s.ex&&lxSlotHash(r.key,s.ex)===t[2])}catch(e){return false}})();
  if(mis||!r.w||!w||w.of||nk(w.w)!==nk(r.w)){const t=String(r.tags||'').match(/(?:^|\s)lxslot_(\d+)_([0-9a-z]{6})(?=\s|$)/),k2=t&&lxSlotByHash(t[2],l);if(k2&&D.words[k2]){r.key=k2;w=D.words[k2];r.w=w.w}}
  /* v1217 (R7): depo kartı yalnız parmak iziyle bulunur (kelime bu arada eklendiyse kartına, eklenmediyse depoya gider) */{const dt=/(?:^|\s)lxdepo_/.test(r.tags||'')&&/(?:^|\s)lxslot_(\d+)_([0-9a-z]{6})(?=\s|$)/.exec(r.tags);if(dt){const k2=lxSlotByHash(dt[2],l);if(k2&&D.words[k2]){r.key=k2;w=D.words[k2];r.w=w.w}else{if(r.imgs.length)dep.push({l,h:dt[2],w:r.w,img:r.imgs[0],read:r.read});else noImg++;continue}}}
  if(!r.w||!w||w.of||nk(w.w)!==nk(r.w)){outside++;outNames.push((r.w||'?')+(w&&w.of?' (bağlı biçim)':''));continue}
  if(!r.imgs.length){noImg++;continue}
  const c=ctx(r.key),tag=r.tags.match(/(?:^|\s)lxslot_(\d+)_([0-9a-z]{6})(?=\s|$)/);
  if(tag){
   const j=+tag[1]-1,s=c.info[j];
   if(!s)push(c,r.key,byMean(c,r.means[0]),r.imgs[0],{ex:r.ex[0],tr:r.means[0]},'Bu anlam artık yok');
   else if(lxSlotHash(r.key,s.ex)!==tag[2]&&bySent(c,r.ex[0])!==j)push(c,r.key,j,r.imgs[0],{ex:r.ex[0],tr:r.means[0]},'Cümle dışa aktarımdan sonra değişti');
   else push(c,r.key,j,r.imgs[0],{ex:r.ex[0],tr:r.means[0]});
   continue
  }
  if(r.imgs.length===r.ex.length){
   r.imgs.forEach((img,i)=>{const j=bySent(c,r.ex[i]),m=byMean(c,r.means[i]);
    push(c,r.key,j>=0?j:m,img,{ex:r.ex[i],tr:r.means[i]},j>=0?'':m>=0?'Cümle bizdekiyle aynı değil':'Eşleşen anlam bulunamadı')});
   continue
  }
  if(r.imgs.length===r.means.length){
   r.imgs.forEach((img,i)=>push(c,r.key,byMean(c,r.means[i]),img,{ex:r.ex[i]||'',tr:r.means[i]},'Resmin cümlesi yok, yalnız anlama göre bulundu'));
   continue
  }
  r.imgs.forEach((img,i)=>push(c,r.key,-1,img,{ex:r.ex[i]||'',tr:r.means[i]||''},'Resim ve cümle sayısı farklı'))
 }
 // v765: önceki anlamın resmi henüz gelmemiş olsa da resim yerleşir; aradaki boş kutuya yer tutucu (lxslot_bos.png) konur ve o kutu yeniden çizim sırasında (w.rd) kalır.
 // Eskiden '2. anlamın resmi eksik; önce o gelmeli' diye incelemeye düşüyordu (Gemini paketleri anlamları ayrı paketlerde getirebiliyor).
 return {ok,rv,outside,noImg,outNames,dep}
}
// v765: yerleşmeyen resimlerin nedeni sonuç satırında yazılır (kelime adlarıyla), pencereyi açıp tek tek bakmak gerekmez
function lxRvWhy(rv){const g=new Map();for(const it of rv){const k=it.why||'neden belirsiz';if(!g.has(k))g.set(k,[]);g.get(k).push(it.w+(it.j>=0?' ('+(it.j+1)+'. anlam)':''))}return [...g].map(([why,ws])=>ws.slice(0,6).join(', ')+(ws.length>6?' +'+(ws.length-6):'')+' → '+why).join(' · ')+'. Bu kutular bir sonraki Gemini paketine kendi cümlesiyle yeniden girer.'}
async function lxSlotHash256(b){return lxPhotoHash(b)}
// Bir kelimeye kutu yerleşimlerini uygula (D.words kopyasına yazar)
async function lxSlotApply(words,k,items,read,staged){
 const w=words[k];if(!w)throw Error('Kelime bulunamadı');
 const info=lxSlotInfo(w),A=info.map(s=>s.img);let changed=0,same=0;
 for(const it of items){
  const b=await (it.read||read)(it.img),h=await lxPhotoHash(b);/* R30: 3:4 olmayan yeni resim (tek ve çok anlamlı kart) */try{it.odd=!(typeof lxGuest==='function'&&lxGuest())/* konuk resim çizdirmez */&&!!window.lxResimBoyut&&lxResimBoyut.isOdd(...await lxResimBoyut.dim(b))}catch(_){it.odd=false}
  const old=A[it.j]&&await getImg(A[it.j]).catch(()=>null);
  if(old&&await lxPhotoHash(old)===h){same++;if(A[it.j].startsWith('lxpic_'+h))it.nm=A[it.j];continue}
  const name='lxpic_'+h+'.'+(it.img.split('.').pop().toLowerCase()||'jpg');
  const ex=await getImg(name).catch(()=>null);
  if(ex&&await lxPhotoHash(ex)!==h)throw Error('Resim adı çakıştı');
  if(!ex)staged.set(name,b);
  A[it.j]=name;it.nm=name;changed++
 }
 if(!changed)return {changed,same};
 const last=A.reduce((m,x,i)=>x?i:m,-1),names=A.slice(0,last+1).map(x=>x||'lxslot_bos.png'),blanks=names.map((x,i)=>x==='lxslot_bos.png'?i:-1).filter(i=>i>=0);
 const idx=(D.models?.[w.note?.mid]?.flds||[]).indexOf('Resim');
 // v747: kartın not türünde Resim alanı yoksa (ör. öbek kartları ya da silinmiş tür) resim yine de kelimeye yerleşir; Anki notuna dokunulmaz
 const noFld=!!w.note&&idx<0,next=noFld?{...lxPhotoPatch({...w,note:null},names,-1),note:w.note}:lxPhotoPatch(w,names,idx);
 const gs=new Set(w.gs||[]);items.forEach(it=>gs.add(it.j));
 const gsh={...(w.gsh||{})};
 // v765: kaydı hiç olmayan kartta eski (iyi) Gemini resimlerinin cümle kaydı da burada başlatılır; yoksa yeni resim yerleşince lxSlotWatch onları bir daha başlatmaz
 if(!w.gsh&&typeof picGood==='function'&&picGood(w))info.forEach((x,j)=>{if(x.img&&x.ex&&!items.some(it=>it.j===j))gsh[j]=lxSlotHash(k,x.ex)});
 items.forEach(it=>{if(info[it.j]?.ex)gsh[it.j]=lxSlotHash(k,info[it.j].ex)});
 const rd=[...new Set([...(w.rd||[]).filter(j=>!items.some(it=>it.j===j)),...blanks])].sort((x,y)=>x-y);
 const upd={...w,img:next.img,imgs:next.imgs,imgAt:Date.now(),amod:Date.now(),gs:[...gs].sort((a,b)=>a-b),gsh,...(w.note?{note:next.note}:{})};
 if(rd.length)upd.rd=rd;else delete upd.rd;if(upd.oi){upd.oi={...upd.oi};items.forEach(it=>delete upd.oi[it.j]);if(!Object.keys(upd.oi).length)delete upd.oi}
 if(info.every((_,j)=>gs.has(j))&&!/(^|\s)kaynak::gemini(\s|$)/i.test(w.tags||''))upd.tags=((w.tags||'')+' kaynak::gemini').trim();
 if(lxFl(upd,1))lxFlPut(upd,1,0);if(upd.fr){upd.fr=upd.fr.filter(j=>!items.some(it=>it.j===j));if(!upd.fr.length)delete upd.fr}
 /* R30: boyutu yanlış gelen resim yerleşir ama BİR kez kırmızı bayrakla geri gider (w.oddR); yine yanlış gelirse döngüye girmez, süzgeçte kalır */
 {const R=new Set(w.oddR||[]),A2=items.filter(it=>it.odd&&!R.has(it.j)).map(it=>it.j);items.forEach(it=>{if(!it.odd)R.delete(it.j)});A2.forEach(j=>R.add(j));if(A2.length&&info.length<2&&(!upd.flag||upd.flag===2))lxFlPut(upd,1,1);else if(A2.length)upd.fr=[...new Set([...(upd.fr||[]),...A2])].sort((a,b)=>a-b);if(R.size)upd.oddR=[...R];else delete upd.oddR}
 words[k]=upd;
 for(const it of items){const ck=k+'#'+(it.j+1),x=words[ck];if(x&&x.of===k&&!x.note)words[ck]={...x,img:names[it.j],imgs:[names[it.j]]};if(words[ck]&&lxFl(words[ck],1)){const y={...words[ck]};lxFlPut(y,1,0);words[ck]=y}}
 // kökün biçimlerine konmuş kırmızı bayrak da kalkar
 for(const [k2,x] of Object.entries(words))if(x&&lxFl(x,1)&&x.of===k&&!k2.includes('#')){const y={...x};lxFlPut(y,1,0);words[k2]=y}
 return {changed,same}
}
async function lxSlotCommit(items,read,progress){
 if(saving&&typeof lxSaveWait==='function')await lxSaveWait();if(noSave||saving||window.lexoraRestoreStale?.())throw Error('Kayıt meşgul. Tekrar dene.');
 const by=new Map();items.forEach(it=>{if(!by.has(it.k))by.set(it.k,[]);by.get(it.k).push(it)});
 try{if(typeof lxBlankEnsure==='function')await lxBlankEnsure()}catch(e){}
 const W0={...D.words},words={...W0},staged=new Map(),revs=new Map();let cards=0,imgs=0,same=0,fail=[];
 let i=0;
 for(const [k,list] of by){
  if(++i%20===0&&progress){progress.textContent=i+' / '+by.size+' kelime';await new Promise(ok=>setTimeout(ok,0))}
  revs.set(k,lxRevision(D.words[k]));
  try{const r=await lxSlotApply(words,k,list,read,staged);if(r.changed){cards++;imgs+=r.changed}same+=r.same}
  catch(e){words[k]=D.words[k];fail.push(list[0].w+': '+e.message)}
  if(staged.size>=20){await putImgs([...staged]);staged.clear()}
 }
 if(staged.size)await putImgs([...staged]);
 if(cards){
  for(const [k,rev] of revs)if(lxRevision(D.words[k])!==rev)throw Error('Bu sırada kart değişti. Dosyayı tekrar seç.');
  clearTimeout(saveT);saving=true;
  /* v1216 (E11): yalnız resmi değişen kayıtlar yazılır. Eskiden bütün liste baştaki kopyayla değişiyordu: resimler hazırlanırken eklenen ya da seviyesi değişen kelime siliniyordu */
  const ch=Object.keys(words).filter(k=>words[k]!==W0[k]&&D.words[k]===W0[k]),put=o=>{for(const k of ch)o[k]=words[k];return o};
  try{await restoreKv(s=>s.put({...D,words:put({...D.words})},'D'));put(D.words)}finally{saving=false;DV++;save()}
 }
 return {cards,imgs,same,fail}
}
async function lxSlotImport(file,l){
 l=l||lang();
 const files=file instanceof FileList||Array.isArray(file)?[...file]:[file];
 const ui=lxPhotoDialog('Gemini resimleri'),{d,button,show,out,clear,lock}=ui;
 const close=button('Kapat',()=>d.close());
 try{
  const notes=[],langs=new Set(),bad=[];let read=null;
  for(const [i,f] of files.entries()){
   out.textContent='Deste okunuyor'+(files.length>1?' ('+(i+1)+' / '+files.length+')':'')+'…';
   try{const scan=await lxSlotRead(f,l,out);scan.notes.forEach(r=>{r.read=scan.read;notes.push(r)});langs.add(scan.l);read=read||scan.read}
   catch(e){bad.push((f.name||'dosya')+': '+e.message)}
   if(!d.open)return
  }
  if(!notes.length)throw Error(bad.join(' · ')||'Not bulunamadı.');
  l=[...langs][0];const h3=d.querySelector('h3');if(h3)h3.textContent='Gemini resimleri · '+[...langs].map(x=>LNAME[x]||x.toUpperCase()).join(' + ')+' sözlüğü'+(files.length>1?' · '+files.length+' dosya':'');
  if(bad.length)toast('Okunamayan: '+bad.join(' · '));
  let plan=lxSlotPlan(notes,l),pos=0;plan.same=0;
  // v745: yalnız BU paketteki kartların "indirildi" kaydı silinir (resmi gelmeyen yeniden sıraya girer); henüz yüklenmemiş başka paketlerin kartları tekrar inmez
  try{const S=D.gslSent||{};notes.forEach(r=>{const m=/lxslot_(\d+)_/.exec(r.tags||'');if(r.key&&m)delete S[r.key+'@'+(+m[1]-1)]});save()}catch(_){}
  // v648: aynı paket yeniden yüklenince zaten yerleşmiş resimler "incelemede" sayılmaz: resim birebir aynıysa "zaten yerinde" sayılır
  {const reps=plan.rv.filter(it=>it.replace&&it.j>=0);let n=0;for(const it of reps){if(!d.open)return;if(++n%10===0)out.textContent='Yerleşmiş resimler karşılaştırılıyor… '+n+' / '+reps.length;try{const w=D.words[it.k],s=w&&lxSlotInfo(w)[it.j];if(!s||!s.img)continue;const [a,b]=await Promise.all([(it.read||read)(it.img),getImg(s.img)]);if(a&&b&&await lxPhotoHash(a)===await lxPhotoHash(b)){plan.rv.splice(plan.rv.indexOf(it),1);plan.same++}}catch(_){}}}
  const summary=()=>plan.ok.length+' resim kendi anlamına yerleşecek · '+(plan.same?plan.same+' resim zaten yerinde · ':'')+plan.rv.length+' inceleme'+(plan.outside?' · sözlükte olmayan '+plan.outside+(plan.outNames&&plan.outNames.length?' ('+[...new Set(plan.outNames)].slice(0,8).join(', ')+(new Set(plan.outNames).size>8?'…':'')+')':''):'')+(plan.noImg?' · resimsiz not '+plan.noImg:'');
  const slotView=it=>{const w=D.words[it.k],s=w&&it.j>=0?lxSlotInfo(w)[it.j]:null;return s?{text:(it.j+1)+'. anlam · '+s.tr+'\n'+(s.ex||'Cümle yok'),img:s.img?[getImg(s.img)]:[]}:{text:'Anlam belirlenemedi',img:[]}};
  const render=()=>{
   clear();out.textContent=summary();
   if(!plan.rv.length){show('İnceleme yok','Tüm resimler anlamlarıyla eşleşti.',[]);return}
   pos=Math.min(pos,plan.rv.length-1);const it=plan.rv[pos],v=slotView(it);
   show((pos+1)+' / '+plan.rv.length+' · '+it.w,'⚠️ '+it.why+'\nBu resim yerleştirilmeyecek. Kutu boşsa bir sonraki Gemini paketine kendi cümlesiyle girer.',[]);
   show('Sözlükte',v.text,v.img);
   show('Gelen resim',(it.src.tr||'')+'\n'+(it.src.ex||'Cümle yok'),[(it.read||read)(it.img)]);
   d.scrollTop=0
  };
  const one=async(it,msg)=>{
   lock(true);try{const r=await window.lxRepairGuard(()=>lxSlotCommit([it],read,out));
    if(r.fail.length)toast('Olmadı: '+r.fail[0]);else{plan.rv.splice(plan.rv.indexOf(it),1);toast(msg)}}
   catch(e){toast(e.message)}finally{lock(false);render()}
  };
  if(plan.rv.length){
   button('Önceki',()=>{pos=(pos+plan.rv.length-1)%plan.rv.length;render()});
   button('Sonraki',()=>{pos=(pos+1)%plan.rv.length;render()});
   // v546: 'Bu anlama koy' kaldırıldı (Pilot): yalnız birebir eşleşen resimler yerleşir; incelenenler bilgi amaçlıdır

  }
  if(plan.ok.length)button('Eşleşenleri yerleştir ('+plan.ok.length+')',async e=>{
   if(!confirm(plan.ok.length+' resim kendi anlamının kutusuna yerleşecek. Diğer resimler, cümleler ve ilerleme değişmez. Devam edilsin mi?'))return;
   lock(true);clear();out.textContent='Resimler yerleştiriliyor…';
   try{
    const r=await window.lxRepairGuard(()=>lxSlotCommit(plan.ok,read,out));
    plan.ok=[];e.target.remove();
    const msg='✅ '+r.imgs+' resim '+r.cards+' kelimeye yerleşti. '+(r.same?r.same+' resim zaten aynıydı. ':'')+(r.fail.length?r.fail.length+' kelime atlandı ('+r.fail.slice(0,3).join('; ')+'). ':'')+(plan.same?plan.same+' resim zaten yerindeydi. ':'')+(plan.rv.length?plan.rv.length+' resim yerleşmedi: '+lxRvWhy(plan.rv):'Yerleşmeyen resim yok.');
    const st=document.getElementById('lxPhotoStatus');if(st)st.textContent=msg;
    toast(msg);render();out.textContent=msg
   }catch(err){out.textContent='Durdu: '+err.message}
   finally{lock(false)}
  },true);
  render()
 }catch(e){out.textContent='Dosya okunamadı. '+e.message}
}
// v785: ekransız içe aktarma (Drive'dan otomatik alma bunu kullanır). lxSlotImport ile AYNI kural: yalnız kendi cümlesiyle birebir eşleşen resim yerleşir,
// gerisi yerleşmez ve nedeni döner. Soru sormaz, cümle/kelime/ilerleme değiştirmez.
async function lxSlotAuto(f,hint,say){const out={set textContent(v){try{say&&say(String(v))}catch(e){}},get textContent(){return ''}};
 const scan=await lxSlotRead(f,hint||lang(),out),read=scan.read,l=scan.l;scan.notes.forEach(r=>{r.read=read});
 const plan=lxSlotPlan(scan.notes,l);let same=0;
 try{const S=D.gslSent||{};scan.notes.forEach(r=>{const m=/lxslot_(\d+)_/.exec(r.tags||'');if(r.key&&m)delete S[r.key+'@'+(+m[1]-1)]})}catch(_){}
 for(const it of plan.rv.filter(it=>it.replace&&it.j>=0)){try{const w=D.words[it.k],s=w&&lxSlotInfo(w)[it.j];if(!s||!s.img)continue;const [a,b]=await Promise.all([read(it.img),getImg(s.img)]);if(a&&b&&await lxPhotoHash(a)===await lxPhotoHash(b)){plan.rv.splice(plan.rv.indexOf(it),1);same++}}catch(_){}}
 let r={imgs:0,cards:0,same:0,fail:[]};
 // eşitleme/yedekleme sürüyorsa paket atlanmaz: bitmesi beklenir (en çok ~15 dk), sonra yerleştirilir
 if(plan.ok.length){for(let k=0;;k++){try{r=await window.lxRepairGuard(()=>lxSlotCommit(plan.ok,read,out));break}catch(e){if(k>=110||!/eşitleme|yedekleme|geri yükleme|meşgul|Bu sırada kart değişti/i.test(e.message))throw e;out.textContent='eşitleme bitince yerleştirilecek…';await new Promise(ok=>setTimeout(ok,8000))}}}else save();
 return{l,notes:scan.notes.length,imgs:r.imgs||0,cards:r.cards||0,same:same+(r.same||0),fail:r.fail||[],names:[...new Set(plan.ok.map(it=>it.nm).filter(Boolean))],rv:plan.rv.length,why:plan.rv.length?lxRvWhy(plan.rv):'',outside:plan.outside||0,dep:plan.dep||[]}}
window.lxSlotAuto=lxSlotAuto;
// Eski "Yalnızca resimleri güncelle" girişleri yeni kutu eşleştirmesini kullanır
window.lxPhotoImportOld=window.lxPhotoImport;
window.lxPhotoImport=lxSlotImport;

// ---------- Kart Onarımı: sözlükteki tek giriş (v549) ----------
// Kural (Pilot): eksik eksiktir. Uygulama eksikleri kendisi bulur, tek düğme sıradaki partiyi kopyalar;
// cevap tek kutuya yapıştırılır. Sıra: yeni kelime → Türkçe anlam → eksik cümle → diğer eksikler → anlam kontrolü. Resim en son (2).
function lxTextQueues(l){
 const q=(f)=>{try{return f()}catch(e){return[]}};
 return [
  {id:'new',name:'Yeni kelime hazırlığı',list:()=>q(()=>pendingWords(l)),copy:()=>bridgeCopy()},
  {id:'tr',name:'Türkçe anlamı yok',list:()=>q(()=>trGaps(l).filter(([,w])=>missingTr(w))),copy:()=>copyTrGaps(false)},
  {id:'sent',name:'Anlamı olup cümlesi olmayan',list:()=>q(()=>sentGapList(l)),copy:()=>sentGapCopy()},
  {id:'fix',name:'Diğer eksikler (çeviri, İngilizce, ipucu, biçim)',list:()=>q(()=>lxFixRows(l)),copy:()=>lxFixCopy(l)},
  {id:'sense',name:'Anlam kontrolü (eksik temel anlam)',list:()=>q(()=>senseCheckList(l)),copy:()=>senseCheckCopy()}
 ]
}
// v754: Metin listesi yalnız metin eksiklerini sayar. Resim işleri (Görsel…, Resim alanı boş) Resim bölümünde; gizli karşılık bir kart eksiği değildir.
const lxTextIssue=([g,t])=>g!=='Görsel'&&g!=='Görsel komutu'&&g!=='Gizli karşılık'&&!(g==='Şablon'&&t==='Resim alanı boş')&&!(g==='Tutarsızlık'&&/görsel/i.test(t));
function lxFixRows(l){
 const rows=[];try{lxModelsHeal()}catch(e){}
 for(const k of Object.keys(D.words)){
  if(!k.startsWith(l+':'))continue;const w=D.words[k];if(!w||![1,2].includes(+w.s)||lxAutoKnown(w))continue;
  let issues;try{issues=lxCardIssues(k,w,null).filter(lxTextIssue)}catch(e){continue}
  if(issues.length&&lxRepairNeeds(issues,'').length)rows.push({key:k,word:w.w||k,sense:w.sn||0,issues})
 }
 return rows
}
async function lxFixCopy(l){
 if($('#bjson')?.value.trim()){$('#bmsg').textContent='Önce kutudaki yanıtı uygula veya temizle.';return}
 const rows=lxFixRows(l);if(!rows.length)return toast('Bekleyen kart yok.');
 const batch=lxMakeBatch(l,rows,'',1000);if(!batch.entries.length)return toast('Bekleyen kart yok.');
 const {prompt,...stored}=batch;
 lxBatchState(l,{...stored,deferred:[],maxCards:'auto',after:null});
 return lxCopyRequest(prompt,stored.entries.length)
}
function lxQueueCounts(l){return memo('txq'+l,()=>lxTextQueues(l).map(x=>x.id==='fix'?-1:x.list().length))}
async function lxNextBatch(l){
 l=l||lang();const box=$('#bjson'),msg=$('#bmsg');
 if(box&&box.value.trim()){msg.textContent='Önce kutudaki yanıtı uygula (ya da temizle), sonra sıradaki partiye geç.';return}
 if(msg)msg.textContent='Eksikler taranıyor…';await new Promise(r=>setTimeout(r,30));
 for(const x of lxTextQueues(l)){
  const n=x.list().length;if(!n)continue;
  await x.copy();
  const m=$('#bmsg');if(m)m.textContent='📋 '+x.name+' ('+n+' kelime bekliyor) partisi kopyalandı. Claude ya da Gemini sohbetine yapıştır, gelen yanıtı yukarıdaki kutuya yapıştırıp “Yanıtı uygula”ya dokun. Sonra yine “Sıradaki partiyi kopyala”.';
  return
 }
 if(msg)msg.textContent='✅ Metin eksiği kalmadı. Sıra resimlerde: 2 · Resim kutuları.'
}
function lxSlotPick(l){const i=document.createElement('input');i.type='file';i.multiple=true;i.onchange=()=>{if(i.files.length)lxSlotImport([...i.files],l)};i.click()}
// Cümle değişikliği kontrolü yalnız Kart Onarımı açılınca (her çizimde değil; ~14 bin kelimede telefonda yavaş olur)
function lxHubOpen(l){try{const n=lxSlotWatch(l);if(n)toast('🖼 Cümlesi değişen '+n+' resim yeniden çizim listesine alındı')}catch(e){}}
// v742: TEK resim kartı (Kart onarımı ekranı ve "Resimsiz kartlar" penceresi aynı kartı kullanır). Eski seçenek yığını yok:
// her "indir" önem sırasındaki SIRADAKİ paketi verir (gönderilenler atlanır), resimleri yüklenince listeden düşer.
function lxImgSection(l){return lxImgCard(l)}
const lxDriveFlow=()=>{try{return !!localStorage.getItem('lexora-gclient')&&!!window.lxTxt}catch(e){return false}};
function lxImgCard(l){l=l||lang();lxGslMigrate();try{lxSlotSentClean(l)}catch(e){}
 const SC=D.gslS||'act',sc=SC==='all'?undefined:SC,N=D.gslN||2000,all=lxSlotList(l,sc),sent=D.gslSent||{},wait=all.list.filter(x=>sent[x[0]]).length,fresh=all.list.length-wait,nx=Math.min(N,fresh),
  miss=lxSlotCount(l),txt=(all.noSent||[]).concat(all.noTr||[]),red=lxRedSet(l).size,LN=lxLangFlag(l)+' '+lxLangTr(l),f=n=>Number(n).toLocaleString('tr');
 const seg=(id,cur,opts,fn)=>`<div class="lx-gem-seg" role="group">${opts.map(([v,t])=>`<button type="button" class="${String(cur)===String(v)?'on':''}" onclick="${fn}('${l}','${v}')">${t}</button>`).join('')}</div>`;
 const firsts=all.list.filter(x=>!sent[x[0]]).slice(0,4).map(x=>esc(x[1].w)).join(', ');
 // v904 (Pilot: "yeni otomasyona göre düzenlesek mi, dosya falan yükleme ihtiyacı yok"): Drive bağlıysa kart durumu ve iki düğmeyi gösterir; dosya indirme/yükleme kapalı bölümde durur.
 const manual=`  <div class="lx-gem-f"><span>Kartlar</span>${seg('gslS',SC,[['all','Hepsi'],['act','Çalıştıklarım'],['known','Bilinen']],'lxGemScope')}<input type="hidden" id="gslS" value="${SC}"></div>
  <div class="lx-gem-f"><span>Paket</span>${seg('gslN',N,[[500,'500'],[1000,'1.000'],[2000,'2.000'],[3000,'3.000']],'lxGemN')}<input type="hidden" id="gslN" value="${N}"></div>
  <button class="lx-btn lx-btn-primary lx-gem-go" onclick="lxSlotExportN('${l}')" ${nx?'':'disabled'}><span>⬇️ Gemini paketi indir</span><small>${nx?`sıradaki ${f(nx)} · çalışma sırasında ${f(wait+1)}–${f(wait+nx)}.${firsts?' · '+firsts+'…':''}`:fresh===0&&wait?'hepsi gönderildi, resimler bekleniyor':'indirilecek eksik yok'}</small></button>
  ${l==='en'||l==='de'?`<button class="lx-btn lx-btn-secondary" onclick="lxSlotExportBoth()">🇬🇧 + 🇩🇪 ikisini birlikte indir (her dilden ${f(N)})</button>`:''}
  ${red?`<button class="lx-btn lx-btn-secondary lx-rep-flag r" onclick="lxSlotExport('${l}',0,'red')">${lxIcon('flagRed','lx-fl')}Kırmızı bayraklı kartlar (${red})</button>`:''}
  <div class="lx-rep-row"><button class="lx-btn lx-btn-primary lx-rep-up" onclick="lxSlotPick('${l}')">⬆️ Paketi yükle</button><button class="lx-btn lx-btn-secondary" onclick="pickApkgFromDrive('${l}')">Drive'dan</button></div>
  ${wait?`<button type="button" class="lx-gem-reset" onclick="lxSlotForget('${l}')">↺ Baştan başla <small>(bekleyen ${f(wait)} yeniden sıraya girer)</small></button>`:''}`,au=lxDriveFlow()&&!!window.lxGemOut&&lxGemOut.langs().includes(l),q=au?lxGemOut.count(l):0;
 const late=`${txt.length?`<details class="dnl lx-gem-txt"><summary>✍️ Metni eksik ${f(txt.length)} kartın resmi bekler <small>(önce metni tamamlanır, sonra kendiliğinden sıraya girer)</small></summary><div>${txt.slice(0,80).map(esc).join(' · ')}${txt.length>80?' …':''}</div></details>`:''}`;
 if(au)return `<section class="box lx-rep-card lx-gem" id="lxSlots"><div class="lx-rep-h"><b>🖼 Resim · Gemini · ${LN}</b><small>Resmi eksik ve kırmızı bayraklı kartlar Drive’a kendiliğinden konur, Gemini’nin çizdikleri saatte bir kendiliğinden alınır.</small></div>
  <div class="lx-gem-stats"><div><b>${f(miss)}</b><small>resmi eksik</small></div><div><b>${f(q)}</b><small>Gemini’de sırada</small>${au&&lxGemOut.dep(l)?`<small>+ ${f(lxGemOut.dep(l))} depo</small>`:''}</div><div><b>${f(red)}</b><small>kırmızı bayraklı</small></div></div>
  <div class="lx-rep-row"><button type="button" class="lx-btn lx-btn-primary" onclick="lxGemDriveNow(this)">Şimdi bak</button><button type="button" class="lx-btn lx-btn-secondary" onclick="showNewPics()">Son gelenler</button></div>
  <small id="lxImgWhy" class="sub" role="status" style="display:block;overflow-wrap:anywhere">${esc(lxImgWhy(l,miss))}</small>
  <small id="lxGemDriveInfo" style="display:block;margin-top:6px;opacity:.8;overflow-wrap:anywhere">${typeof lxGemDriveInfo==='function'?esc(lxGemDriveInfo()):''}</small><details id="lxGemDriveMoreBox" class="dnl"${typeof lxGemDriveDetail==='function'&&lxGemDriveDetail()?'':' hidden'}><summary>Ayrıntı</summary><small id="lxGemDriveMore" style="display:block;opacity:.8;overflow-wrap:anywhere;white-space:pre-line">${typeof lxGemDriveDetail==='function'?esc(lxGemDriveDetail()):''}</small></details>
  ${late}
  <details class="dnl lx-rep-file" id="lxImgFile"><summary>Dosyayla elle yap <small>(gerekmez, yedek yol)</small></summary><div class="lx-rep-more-b">${manual}</div></details>
  <div id="lxPhotoStatus" role="status"></div></section>`;
 return `<section class="box lx-rep-card lx-gem" id="lxSlots"><div class="lx-rep-h"><b>🖼 Resim · Gemini · ${LN}</b><small>Resmi eksik kartlar çalışırken karşına çıkacağı sırayla indirilir (bugünün ve yakın günlerin kartları önce), kalanlar önem sırasıyla. Paketi yükleyince resmi gelenler düşer, gelmeyenler yeniden sıraya girer.</small></div>
  <div class="lx-gem-stats"><div><b>${f(miss)}</b><small>resmi eksik</small></div><div><b>${f(wait)}</b><small>indirildi, yüklenmedi</small></div><div><b>${f(fresh)}</b><small>sırada</small></div></div>
  ${manual}
  <div class="lx-rep-row" style="display:block"><button class="lx-btn lx-btn-secondary" style="width:100%" onclick="lxGemDriveNow(this)">☁️ Drive'daki yeni Gemini paketlerini al</button><small id="lxGemDriveInfo" style="display:block;margin-top:6px;opacity:.8;overflow-wrap:anywhere">${typeof lxGemDriveInfo==='function'?esc(lxGemDriveInfo()):''}</small><details id="lxGemDriveMoreBox" class="dnl"${typeof lxGemDriveDetail==='function'&&lxGemDriveDetail()?'':' hidden'}><summary>Ayrıntı</summary><small id="lxGemDriveMore" style="display:block;opacity:.8;overflow-wrap:anywhere;white-space:pre-line">${typeof lxGemDriveDetail==='function'?esc(lxGemDriveDetail()):''}</small></details></div>
  ${txt.length?`<details class="dnl lx-gem-txt"><summary>✍️ Metni eksik ${f(txt.length)} kart pakete girmez <small>(Türkçe anlamı ya da cümlesi yok; önce Metin bölümünden tamamla)</small></summary><div>${txt.slice(0,80).map(esc).join(' · ')}${txt.length>80?' …':''}</div></details>`:''}
  <div id="lxPhotoStatus" role="status"></div></section>`}
// v1231: eksik resimlerin nerede beklediği (Pilot 01.01.2027: "33 resim eksik diyor, niye tamamlanmıyor?")
function lxImgWhy(l,miss){try{const o=lxGemOut.st(l),f=n=>Number(n||0).toLocaleString('tr'),P=[];if(!o.sent)return miss?'Liste henüz Drive’a konmadı.':'';const h=Math.min(o.held||0,miss);
 if(miss){if(h)P.push(f(h)+' kartın önce metni tamamlanacak (Claude), sonra çizilir');if(miss-h>0)P.push(f(Math.min(miss-h,o.n||0)||miss-h)+' kart Gemini’nin listesinde')}
 if(o.gk)P.push(f(o.gkAll||o.gk)+' konuk kartı çizim sırasında');
 return (P.length?P.join(' · ')+'. ':'')+'Liste: '+new Date(o.sent).toLocaleString('tr',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})+'.'+(o.err?' '+o.err:'')}catch(e){return''}}
function lxImgRefresh(l){const o=document.getElementById('lxSlots');if(!o)return;const st=document.getElementById('lxPhotoStatus'),keep=st?st.innerHTML:'',op=!!(document.getElementById('lxImgFile')||{}).open;const t=document.createElement('div');t.innerHTML=lxImgCard(l);o.replaceWith(t.firstElementChild);const s2=document.getElementById('lxPhotoStatus');if(s2&&keep)s2.innerHTML=keep;const d2=document.getElementById('lxImgFile');if(d2&&op)d2.open=true}
function lxGemScope(l,v){D.gslS=v;save();lxImgRefresh(l)}
function lxGemN(l,v){D.gslN=+v;save();lxImgRefresh(l)}
// v742: bir kez — "gönderilenleri atla" artık her zaman açık (2.000 + 2.000 akışı için)
// tek seferlik düzeltmeler veriler yüklendikten SONRA, kart ilk açılınca/indirmede uygulanır (dosya yüklenirken D henüz boş)
function lxGslMigrate(){try{if(typeof D==='undefined'||!D)return;if(!localStorage.getItem('lx-gsl742')){localStorage.setItem('lx-gsl742','1');if(D.gslSkip===false)D.gslSkip=true}if(!localStorage.getItem('lx-gsl744')){localStorage.setItem('lx-gsl744','1');D.gslSent={};save()}}catch(e){}}
function lxGeminiSheet(l){l=l||lang();if(l!=='en'&&l!=='de')l='en';const old=$('#sh2');if(old)old.remove();const m=document.createElement('div');m.id='sh2';
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><section class="msh reader-prefs" role="dialog" aria-modal="true" aria-label="Resimsiz kartlar"><header class="reader-prefs-head"><div><small>GEMINI</small><b>Resimsiz kartlar</b></div><button type="button" class="vx" onclick="this.closest('#sh2').remove()" aria-label="Kapat">✕</button></header><div style="padding:0 12px calc(14px + env(safe-area-inset-bottom));overflow-y:auto;max-height:72dvh">${lxImgSection(l)}</div></section>`;document.body.appendChild(m)}
// v622: Kart Onarımı tek ekranda — durum özeti, Claude ile metin düzeltme, Gemini resimleri; seyrek araçlar "Diğer araçlar"da.
function lxRepairHub(l){
 // Sözlükte yalnız kısa bir giriş satırı (ekranın kendisi go('repair'))
 // v888: eksik resim sayısı ekranı dondurmasın: hazırsa hemen, değilse boş zamanda sayılır ve satır yerinde güncellenir (o ana dek son bilinen sayı)
 let sub='';const mk=slots=>{const y=lxFlagCount(2,l),r=lxRedSet(l).size;return[slots?slots+' resim eksik':'',r?lxIcon('flagRed','lx-fl')+r:'',y?lxIcon('flagYellow','lx-fl')+y:''].filter(Boolean).join(' · ')};
 try{const c=memoC['slots'+l];if(c&&c.v===DV)sub=mk(c.r);else{sub=mk(_lxScLast[l]||0);lxSlotCountBg(l,n=>{const e=document.querySelector('.lx-rep-entry .lx-crow-tx small');if(e&&lang()===l){const t=mk(n);e.innerHTML=t||'Claude ile metin, Gemini ile resim'}})}}catch(e){}
 return `<button type="button" class="box lx-rep-entry" onclick="go('repair')"><span class="lx-crow-ico">🛠</span><span class="lx-crow-tx"><b>Kart onarımı</b><small>${sub||'Claude ile metin, Gemini ile resim'}</small></span><span aria-hidden="true">›</span></button>`
}
function lxFlagCount(f,l){return memo('flagn'+f+(l||''),()=>{let n=0;for(const k in D.words){const w=D.words[k];if(w&&(lxFl(w,f)||f<3&&lxSfl(w,f).length)&&(!l||k.startsWith(l+':')))n++}return n})}
function lxRepairLang(l){D.lang=l;save();draw()}
function lxRepairScreen(v){const l=lang();try{lxHubOpen(l)}catch(e){}
 const slots=memo('slots'+l,()=>lxSlotCount(l)),red=lxRedSet(l).size;
 let todo=0,yel=0,cfx=0;const yellow=new Set();
 for(const k in D.words){const w=D.words[k];if(!w)continue;if(lxTodoEligible(w))todo++;
  if(lxFl(w,2))yellow.add(k.includes('#')?k.split('#')[0]:w.of||k);
  if(k.startsWith(l+':')&&w.cfx)cfx++}
 yel=yellow.size;
 const tile=(n,t,c)=>`<div class="lx-rep-stat${c?' '+c:''}"><b>${n.toLocaleString('tr')}</b><small>${t}</small></div>`;
 const langs=LX_APP_LANGS.map(([k])=>[k,lxLangFlag(k)+' '+lxLangTr(k)]).map(([k,t])=>`<button type="button" class="${k===l?'on':''}" onclick="lxRepairLang('${k}')">${t}</button>`).join('');
 // v904: Drive bağlıysa metin işi kendiliğinden yürür: durum + "Şimdi bak"; dosya yolu "Diğer araçlar"da kapalı durur.
 const auto=lxDriveFlow(),files=`<div id="lxGapInfo" class="lx-gap-info" role="status" aria-live="polite">Kartlar denetleniyor…</div>
  <div class="lx-rep-row lx-gap-row"><button type="button" class="lx-btn lx-btn-secondary" id="lxGapFind" onclick="lxGapRefresh(true)">🔍 Eksikleri bul</button><button type="button" class="lx-btn lx-btn-primary" id="lxGapGet" onclick="lxClaudeExport('gaps',0,this)" disabled>⬇️ İndir</button></div>
  <small class="sub">“Bul” bütün sözlüğü tek kurala göre denetler ve kaç kartta eksik olduğunu yazar. “İndir” yalnız eksiği olan kartları, eksik listesiyle birlikte indirir.</small>
  ${yel?`<button class="lx-btn lx-btn-secondary lx-rep-flag y" onclick="lxClaudeExport('flag')">${lxIcon('flagYellow','lx-fl')}Sarı bayraklı · tüm diller (${yel})</button>`:''}
  <button class="lx-btn lx-btn-primary lx-rep-up" onclick="lxClaudePick()">⬆️ Düzeltme dosyasını yükle</button>
  <div id="lxClaudeStatus" role="status"></div>`;
 const claude=auto?`<section class="box lx-rep-card" id="lxTxtCard"><div class="lx-rep-h"><b>✍️ Metin · Claude · Tüm diller</b><small>Metni eksik ve sarı bayraklı kartlar Drive’a kendiliğinden konur, tamamlananlar kendiliğinden alınır.</small></div>
  <div id="lxTxtStats">${lxTxt.stats()}</div>
  <div class="lx-rep-row"><button type="button" class="lx-btn lx-btn-primary" onclick="lxTxt.now(this)">Şimdi bak</button></div>
  <small id="lxTxtNote" class="sub" role="status">${esc(lxTxt.note())}</small></section>`:`<section class="box lx-rep-card"><div class="lx-rep-h"><b>✍️ Metin · Tüm diller</b><small>Eksikleri bul → dosyayı yapay zekâya ver → gelen düzeltme dosyasını yükle. Onaylamadan kart değişmez.</small></div>
  ${files}</section>`;
 if(!auto)setTimeout(()=>{try{lxGapRefresh()}catch(e){}},80);
 const N=D.gslN||1000,SC=D.gslS||'act',sentN=(()=>{try{return lxSlotSentClean(l)}catch(e){return 0}})();
 let img='';try{img=lxImgCard(l)}catch(e){}/* v758: bütün dillerde aynı (Rusça dahil) */
 let other='';try{const Q=lxTextQueues(l),C=lxQueueCounts(l),rows=Q.map((x,i)=>`<li><span>${esc(x.name)}</span><b>${C[i]<0?'…':C[i]}</b></li>`).join('');
  let audit='',bridge='';try{audit=lxAuditPanel()}catch(e){}try{bridge=bridgePanel()}catch(e){}
  other=`<details class="box lx-rep-more"><summary><b>Diğer araçlar</b> <small class="sub">geri alma, Lexi planı</small></summary><div class="lx-rep-more-b">
   ${auto?`<details class="dnl lx-rep-file" id="lxTxtFile" ontoggle="if(this.open)lxGapRefresh()"><summary>Metni dosyayla elle yap <small>(gerekmez, yedek yol)</small></summary><div class="lx-rep-more-b">${files}</div></details>`:''}
   <small class="sub">Kart dosyası indir (inceleme için)</small>
   <div class="lx-rep-row"><button class="lx-btn lx-btn-secondary" onclick="lxClaudeExport(true)">Çalıştığım kartlar</button><button class="lx-btn lx-btn-secondary" onclick="lxClaudeExport()">Tüm sözlük</button></div>
   <div class="lx-rep-row"><button class="lx-btn lx-btn-secondary" onclick="lxClaudeUndo()">Son düzeltmeyi geri al</button></div>
   <div class="lx-rep-row"><button class="lx-btn lx-btn-secondary" onclick="lxAnkiReset()">Lexi planını sıfırla</button><button class="lx-btn lx-btn-secondary" onclick="lxAnkiResetUndo()">Sıfırlamayı geri al</button></div>
   ${''/* v761: eski araçlar (kopyala-yapıştır partileri, JSON onarım dosyası, kart formatı kontrolü, diğer kart işlemleri) ekranda görünmez.
        Metnin tek yolu üstteki 'Eksiği olan kartları bul ve indir' → 'Düzeltme dosyasını yükle', resmin tek yolu Gemini kartı. Kod ve öğeler silinmedi (gizli kap): gerekirse hidden kaldırılır. */}
   <div id="lxRepLegacy" hidden>
   <details class="dnl"><summary>Kopyala-yapıştır ile metin eksikleri</summary><ul class="lx-rep-q">${rows}</ul><button class="lx-btn lx-btn-secondary" onclick="lxNextBatch('${l}')">Sıradaki partiyi kopyala</button>${lxReplyPanel().replace('class="box"','class=""')}</details>
   <details class="dnl"><summary>Onarım dosyası (JSON) ve kart inceleme dosyası</summary><div style="display:grid;gap:8px;padding:6px 0"><button type="button" class="lx-btn lx-btn-secondary" onclick="this.nextElementSibling.click()">Kart onarım dosyasını seç</button><input hidden type="file" multiple accept=".json,.txt,application/json,text/plain" onchange="if(this.files.length)lxImportRepair([...this.files]);this.value=''"><div id="lxRepairStatus" role="status" style="white-space:pre-line"></div><button type="button" class="lx-btn lx-btn-secondary" onclick="lxImportRepair(lxLinkedRepair)">Bağlı kartları düzelt</button><button type="button" class="lx-btn lx-btn-secondary" onclick="lxImportRepair(null)">Son kart onarımını geri al</button><button type="button" class="lx-btn lx-btn-secondary" onclick="lxReviewDownload(this)">Kart inceleme dosyası hazırla</button><div id="lxReviewStatus" role="status"></div></div></details>
   ${audit}${bridge}</div></div></details>`}catch(e){}
 v.innerHTML=`<div class="lx-rep"><div class="phead"><button type="button" onclick="lxDataBack('dict')" aria-label="Geri">${lxIcon('back')}</button><b>Kart onarımı</b></div>
  <div class="lx-rep-stats">${tile(cfx,'düzeltildi')}${tile(slots,'resmi eksik')}${tile(red,lxIcon('flagRed','lx-fl')+'resim hatası','r')}${tile(yel,lxIcon('flagYellow','lx-fl')+'tüm diller','y')}</div>
  ${claude}${img}${window.lxElle?lxElle.html():''}${other}</div>`;try{fill()}catch(e){}}
