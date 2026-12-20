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
 if(n||base){DV++;save()}
 return n
}
// ---------- Dışa aktarım ----------
function lxSlotLite(l){return memo('slotlite'+l,()=>{
 const out=[],noSent=[],RF=new Map();
 // kırmızı bayrak (resim hatası) anlam kartında ya da çekimli biçimde: kökün o kutusu yeniden çizilir
 for(const [k,w] of Object.entries(D.words)){if(w&&w.flag===1&&w.of&&k.startsWith(l+':')){const p=k.includes('#')?k.split('#')[0]:w.of,set=RF.get(p)||new Set();if(w.sn)set.add(w.sn-1);else set.add(-1);RF.set(p,set)}}
 for(const [k,w] of Object.entries(D.words)){
  if(!k.startsWith(l+':')||w.of)continue;
  let gaps=lxSlotGaps(w);if(RF.has(k)){const n=Math.max(1,String(w.tr||w.en||'').split(/\s+\/\s+|\n/).filter(x=>x.trim()).length),g=new Set(gaps);RF.get(k).forEach(i=>{if(i<0)for(let j=0;j<n;j++)g.add(j);else if(i<n)g.add(i)});gaps=[...g].sort((a,b)=>a-b)}if(!gaps.length)continue;
  const info=lxSlotInfo(w);
  for(const j of gaps){const s=info[j];if(!s)continue;
   if(!s.ex){noSent.push(w.w+(info.length>1?' ('+(j+1)+'. anlam)':''));continue}
   out.push([k+'@'+j,w])}
 }
 // önem sırası — Claude ile düzeltilmiş (hazır) kartlar önce, sonra sözlüğün önem sırası (bir kez hesaplanır, önbellekte)
 if(typeof lxImp==='function'){const sc=new Map(out.map(([k,w])=>[k,lxImp([k.split('@')[0],w])+(w.cfx?0:5e7)]));out.sort((a,b)=>(sc.get(a[0])-sc.get(b[0]))||0)}
 return {list:out,noSent}})}
// kapsam: act=çalıştıklarım, known=bilinen/askıdaki, boş=hepsi
function lxRedSet(l){const r=new Set();for(const [k,w] of Object.entries(D.words))if(w&&w.flag===1&&k.startsWith(l+':'))r.add(k.includes('#')?k.split('#')[0]:(w.of||k));return r}
function lxSlotList(l,scope){const b=lxSlotLite(l);if(!scope)return b;if(scope==='red'){const R=lxRedSet(l);return{list:b.list.filter(x=>R.has(x[0].split('@')[0])),noSent:[]}}return{list:b.list.filter(x=>{const kn=x[1].s!==1||x[1].susp;return scope==='known'?kn:!kn}),noSent:b.noSent}}
// Ağır not/cümle kartı yalnız dışa aktarılacak kutular için kurulur
function lxSlotBuild(l,x){const [id,w]=x,k=id.split('@')[0],j=+id.split('@')[1],s=lxSlotInfo(w)[j],n=noteOf(w),F=n.m.flds,f=n.f.slice(),set=(name,v)=>{const i=F.indexOf(name);if(i>=0)f[i]=v},tr=esc(s.extr);
 set('Türkçe',esc(s.tr));set('İngilizce',esc(s.en));set('Resim','');
 set('Cümle',lxRepairBold(s.ex,[w.w])+(!tr?'':' <span '+TOG+'>🇹🇷</span><span style="display:none">'+tr+'</span>'));
 return [id,{...w,note:{mid:n.mid,f},tags:((w.tags||'')+' '+lxSlotTag(k,j,s.ex)).trim(),susp:false,bury:0}]}
function lxSlotCount(l){try{return lxSlotList(l).list.length}catch(e){return 0}}
function lxSlotForget(l){D.gslSent={};save();toast('Gönderilenler unutuldu: hepsi yeniden indirilebilir');const sh=$('#sh2');if(sh&&typeof lxGeminiSheet==='function')lxGeminiSheet(l)}
function lxSlotSentClean(l){const S=D.gslSent;if(!S)return 0;let n=0;try{const open=new Set(lxSlotList(l).list.map(x=>x[0]));for(const k of Object.keys(S)){if(!k.startsWith(l+':'))continue;if(!open.has(k))delete S[k];else n++}}catch(e){}return n}
function lxSlotN(){const e=document.getElementById('gslN'),v=Math.max(1,Math.round(+(e&&e.value)||D.gslN||1000));D.gslN=v;save();return v}
function lxSlotScope(){const e=document.getElementById('gslS'),v=e?e.value:(D.gslS||'act');D.gslS=v;save();return v==='all'?undefined:v}
function lxSlotExportN(l){return lxSlotExport(l,lxSlotN(),lxSlotScope())}
async function lxSlotExportBoth(){const n=lxSlotN();const sc=lxSlotScope();await lxSlotExport('en',n,sc);await new Promise(r=>setTimeout(r,1500));await lxSlotExport('de',n,sc)}
async function lxSlotExport(l,limit,scope){
 l=l||lang();try{lxSlotWatch(l)}catch(e){}const all=lxSlotList(l,scope),noSent=all.noSent,sent=(D.gslSent=D.gslSent||{}),fresh=D.gslSkip&&scope!=='red'?all.list.filter(x=>!sent[x[0]]):all.list,skipped=all.list.length-fresh.length,list=limit?fresh.slice(0,limit):fresh;
 if(!list.length&&skipped){toast('Kalan '+skipped+' kutu daha önce indirilmiş. "Daha önce indirilenleri hariç tut" seçeneğini kapat.');return}
 if(!list.length){toast(noSent.length?'Resmi eksik '+noSent.length+' anlamın cümlesi yok. Önce cümleleri tamamla.':'Resmi eksik anlam yok.');return}
 toast(list.length+' resim kutusu hazırlanıyor…');
 try{
  window._lxSlotList=list.map(x=>lxSlotBuild(l,x));
  const {blob}=await buildApkg('@slots:'+l,false,false,t=>{});
  const name='Gemini resim kutulari '+(LNAME[l]||l)+' '+(scope==='known'?'bilinen ':scope==='act'?'calistigim ':scope==='red'?'kirmizi bayrak ':'')+(limit?'ilk '+list.length+' ':'')+ymd()+'.apkg';
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  list.forEach(x=>{sent[x[0]]=Date.now()});save();
  D.gslNoSent=D.gslNoSent||{};D.gslNoSent[l]=noSent.slice(0,200);save();
  toast('✅ '+(LNAME[l]||l)+': '+list.length+' kutu indirildi (önem sırasıyla)'+(skipped?'\nDaha önce indirilmiş '+skipped+' kutu hariç tutuldu':'')+(noSent.length?'\n'+noSent.length+' anlamın cümlesi yok, listeye dahil değil':''))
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
  r.imgs=r.imgs.filter(n=>files.get(n)&&/\.(png|webp|gif|jpe?g)$/i.test(n));r.tags=String(tags||'');return r});
 // v544: Paketin dili, seçili dilden bağımsız olarak sözlükte en çok eşleşen dile göre bulunur
 let best=null;
 for(const lg of [l,...['en','de','ru'].filter(x=>x!==l)]){
  if(progress){progress.textContent='Dil kontrol ediliyor ('+lg.toUpperCase()+')…';await new Promise(ok=>setTimeout(ok,0))}
  const notes=build(lg),hits=notes.filter(r=>{const w=D.words[r.key];return r.w&&w&&!w.of&&nk(w.w)===nk(r.w)}).length;
  if(!best||hits>best.hits)best={l:lg,notes,hits};
  if(hits===notes.length)break
 }
 return {notes:best.notes,read,l:best.l}
}
// Gelen notları kutulara dağıt: ok = otomatik yerleşecek, rv = incelenecek
function lxSlotPlan(notes,l){
 const ok=[],rv=[],cache=new Map();let outside=0,noImg=0;
 // v650: kırmızı bayraklı (resim hatası) anlamlar boş sayılır → yeni gelen resim eskisinin yerine doğrudan geçer (inceleme yok), bayrak yerleşince kalkar
 const redOf=(k,w,info)=>{const r=new Set();const all=()=>info.forEach((_,j)=>r.add(j));if(w&&w.flag===1)all();for(let j=0;j<info.length;j++){const c=D.words[k+'#'+(j+1)];if(c&&c.of===k&&c.flag===1)r.add(j)}for(const [k2,x] of Object.entries(D.words)){if(x&&x.flag===1&&x.of===k&&!k2.includes('#'))all()}return r};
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
  cur=r;const w=D.words[r.key];
  if(!r.w||!w||w.of||nk(w.w)!==nk(r.w)){outside++;continue}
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
 // Kutu sırası boşluk bırakamaz (kart, resimleri cümlelerle sırayla eşler)
 for(const c of cache.values()){
  const fill=new Set([...c.taken.keys()]);let last=-1;
  c.info.forEach((s,j)=>{if(s.img||fill.has(j))last=j});
  let gapAt=c.info.findIndex((s,j)=>j<last&&!s.img&&!s.blank&&!fill.has(j));
  if(gapAt>=0)for(const [j,it] of c.taken)if(j>gapAt){it.why=(gapAt+1)+'. anlamın resmi eksik; önce o gelmeli';ok.splice(ok.indexOf(it),1);rv.push(it);c.taken.delete(j)}
 }
 return {ok,rv,outside,noImg}
}
async function lxSlotHash256(b){return lxPhotoHash(b)}
// Bir kelimeye kutu yerleşimlerini uygula (D.words kopyasına yazar)
async function lxSlotApply(words,k,items,read,staged){
 const w=words[k];if(!w)throw Error('Kelime bulunamadı');
 const info=lxSlotInfo(w),A=info.map(s=>s.img);let changed=0,same=0;
 for(const it of items){
  const b=await (it.read||read)(it.img),h=await lxPhotoHash(b);
  const old=A[it.j]&&await getImg(A[it.j]).catch(()=>null);
  if(old&&await lxPhotoHash(old)===h){same++;continue}
  const name='lxpic_'+h+'.'+(it.img.split('.').pop().toLowerCase()||'jpg');
  const ex=await getImg(name).catch(()=>null);
  if(ex&&await lxPhotoHash(ex)!==h)throw Error('Resim adı çakıştı');
  if(!ex)staged.set(name,b);
  A[it.j]=name;changed++
 }
 if(!changed)return {changed,same};
 const last=A.reduce((m,x,i)=>x?i:m,-1),names=A.slice(0,last+1).map((x,i)=>x||(info[i]?.blank?'lxslot_bos.png':''));
 if(names.some(x=>!x))throw Error('Anlam sırasında boşluk kalıyor');
 const idx=(D.models?.[w.note?.mid]?.flds||[]).indexOf('Resim');
 if(w.note&&idx<0)throw Error('Kartta Resim alanı yok');
 const next=lxPhotoPatch(w,names,idx);
 const gs=new Set(w.gs||[]);items.forEach(it=>gs.add(it.j));
 const gsh={...(w.gsh||{})};items.forEach(it=>{if(info[it.j]?.ex)gsh[it.j]=lxSlotHash(k,info[it.j].ex)});
 const rd=(w.rd||[]).filter(j=>!items.some(it=>it.j===j));
 const upd={...w,img:next.img,imgs:next.imgs,imgAt:Date.now(),amod:Date.now(),gs:[...gs].sort((a,b)=>a-b),gsh,...(w.note?{note:next.note}:{})};
 if(rd.length)upd.rd=rd;else delete upd.rd;
 if(info.every((_,j)=>gs.has(j))&&!/(^|\s)kaynak::gemini(\s|$)/i.test(w.tags||''))upd.tags=((w.tags||'')+' kaynak::gemini').trim();
 if(upd.flag===1)upd.flag=0;
 words[k]=upd;
 for(const it of items){const ck=k+'#'+(it.j+1),x=words[ck];if(x&&x.of===k&&!x.note)words[ck]={...x,img:names[it.j],imgs:[names[it.j]]};if(words[ck]&&words[ck].flag===1)words[ck]={...words[ck],flag:0}}
 // kökün biçimlerine konmuş kırmızı bayrak da kalkar
 for(const [k2,x] of Object.entries(words))if(x&&x.flag===1&&x.of===k&&!k2.includes('#'))words[k2]={...x,flag:0};
 return {changed,same}
}
async function lxSlotCommit(items,read,progress){
 if(noSave||saving||window.lexoraRestoreStale?.())throw Error('Kayıt meşgul. Tekrar dene.');
 const by=new Map();items.forEach(it=>{if(!by.has(it.k))by.set(it.k,[]);by.get(it.k).push(it)});
 const words={...D.words},staged=new Map(),revs=new Map();let cards=0,imgs=0,same=0,fail=[];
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
  try{await restoreKv(s=>s.put({...D,words},'D'));D.words=words}finally{saving=false;DV++;save()}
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
  // v648: aynı paket yeniden yüklenince zaten yerleşmiş resimler "incelemede" sayılmaz: resim birebir aynıysa "zaten yerinde" sayılır
  {const reps=plan.rv.filter(it=>it.replace&&it.j>=0);let n=0;for(const it of reps){if(!d.open)return;if(++n%10===0)out.textContent='Yerleşmiş resimler karşılaştırılıyor… '+n+' / '+reps.length;try{const w=D.words[it.k],s=w&&lxSlotInfo(w)[it.j];if(!s||!s.img)continue;const [a,b]=await Promise.all([(it.read||read)(it.img),getImg(s.img)]);if(a&&b&&await lxPhotoHash(a)===await lxPhotoHash(b)){plan.rv.splice(plan.rv.indexOf(it),1);plan.same++}}catch(_){}}}
  const summary=()=>plan.ok.length+' resim kendi anlamına yerleşecek · '+(plan.same?plan.same+' resim zaten yerinde · ':'')+plan.rv.length+' inceleme'+(plan.outside?' · sözlükte olmayan '+plan.outside:'')+(plan.noImg?' · resimsiz not '+plan.noImg:'');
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
    const msg='✅ '+r.imgs+' resim '+r.cards+' kelimeye yerleşti. '+(r.same?r.same+' resim zaten aynıydı. ':'')+(r.fail.length?r.fail.length+' kelime atlandı ('+r.fail.slice(0,3).join('; ')+'). ':'')+(plan.same?plan.same+' resim zaten yerindeydi. ':'')+plan.rv.length+' resim incelemede.';
    const st=document.getElementById('lxPhotoStatus');if(st)st.textContent=msg;
    toast(msg);render();out.textContent=msg
   }catch(err){out.textContent='Durdu: '+err.message}
   finally{lock(false)}
  },true);
  render()
 }catch(e){out.textContent='Dosya okunamadı. '+e.message}
}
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
function lxFixRows(l){
 const rows=[];
 for(const k of Object.keys(D.words)){
  if(!k.startsWith(l+':'))continue;const w=D.words[k];if(!w||![1,2].includes(+w.s))continue;
  let issues;try{issues=lxCardIssues(k,w,null)}catch(e){continue}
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
function lxImgSection(l){const slots=memo('slots'+l,()=>lxSlotCount(l));return `<section class="box" id="lxSlots" style="display:grid;gap:8px;padding:12px;overflow-wrap:anywhere"><b>2 · Resim kutuları · ${l==='de'?'🇩🇪 Almanca':l==='en'?'🇬🇧 İngilizce':l.toUpperCase()} <small class="sub">${slots?slots+' anlamın resmi eksik':'eksik resim yok'}</small></b>
 <div style="display:flex;gap:8px">${[['en','🇬🇧 İngilizce'],['de','🇩🇪 Almanca']].map(([k,t])=>`<button type="button" class="dch${k===l?' on':''}" style="flex:1;min-height:42px" onclick="lxGeminiSheet('${k}')">${t}</button>`).join('')}</div>
 <small class="sub">Her indirmede önem sırasındaki, henüz indirilmemiş resimsiz kutular gelir. Cümlesi olmayan anlam resim üretemez, o yüzden dışarıda kalır; önce cümlesi yazılmalı.</small>
 ${(()=>{try{const ns=lxSlotList(l).noSent;return ns.length?`<details class="dnl"><summary>⚠️ Cümlesi olmayan ${ns.length} anlam (bu dilin tamamında)</summary><div style="padding:6px 0">${ns.slice(0,60).map(esc).join(' · ')}</div></details>`:''}catch(e){return''}})()}
 ${(()=>{try{const L0=lxSlotList(l).list,kn=L0.filter(x=>{const w=D.words[x[0].split('@')[0]];return w&&(w.s!==1||w.susp)}).length,SC=D.gslS||'act',L=SC==='all'?L0:L0.filter(x=>{const w=D.words[x[0].split('@')[0]],k=w&&(w.s!==1||w.susp);return SC==='known'?k:!k}),multi=L.filter(x=>x[0].includes('@')&&D.words[x[0].split('@')[0]]&&(D.words[x[0].split('@')[0]].imgs||[]).length>1).length;return `<details class="dnl"><summary>Sıradaki ilk 30 eksik resim · çalıştığım ${L0.length-kn} · bilinen/askıdaki ${kn} · çok anlamlı ${multi}</summary><ol style="margin:6px 0;padding-left:22px">${L.slice(0,30).map(x=>{const[k,j]=x[0].split('@'),w=D.words[k],n=lxSlotInfo(w).length;return `<li>${esc(w.w)}${n>1?` <small>(${+j+1}. anlam / ${n})</small>`:''}</li>`}).join('')}</ol></details>`}catch(e){return''}})()}
 <label style="display:flex;gap:8px;align-items:center">Hangi kartlar <select id="gslS" onchange="D.gslS=this.value;save()">${[['act','Çalıştıklarım (resimsiz)'],['known','Bilinen / askıdaki (resimsiz)'],['all','Hepsi']].map(([v,t])=>`<option value="${v}" ${(D.gslS||'act')===v?'selected':''}>${t}</option>`).join('')}</select></label>
 <label style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">Kaç kutu <input id="gslN" type="number" inputmode="numeric" min="1" max="50000" value="${D.gslN||1000}" style="width:110px" onchange="D.gslN=Math.max(1,+this.value||1000);save()">${[500,1000,2000,3000,5000].map(n=>`<button type="button" class="dch" style="min-height:40px;padding:0 10px" onclick="document.getElementById('gslN').value=${n};D.gslN=${n};save()">${n}</button>`).join('')}</label>
 ${(()=>{const n=lxSlotSentClean(l);return `<label style="display:flex;gap:10px;align-items:center;min-height:44px"><input type="checkbox" ${D.gslSkip?'checked':''} onchange="D.gslSkip=this.checked;save()"> <span>Daha önce indirdiklerimi hariç tut${n?` <small class="sub">(indirilen, resmi yüklenmemiş: ${n})</small>`:''}</span></label>${n?`<button type="button" class="dch" style="min-height:40px" onclick="lxSlotForget('${l}')">İndirme kaydını sıfırla</button>`:''}`})()}
 <button class="bpgo" style="min-height:46px" onclick="lxSlotExportN('${l}')" ${slots?'':'disabled'}>Gemini için .apkg indir (önem sırasıyla)</button>
 <button class="dch" style="min-height:44px" onclick="lxSlotExportBoth()">İngilizce + Almanca birlikte indir</button>
 <button class="dch" style="min-height:44px" onclick="lxSlotExport('${l}',0,'red')">🟥 Kırmızı bayraklı (resim hatası) kartları indir (${lxRedSet(l).size})</button>
 <button class="dch" style="min-height:44px" onclick="lxSlotExport('${l}')" ${slots?'':'disabled'}>Hepsini indir (${slots})</button>
 <button class="dch" style="min-height:46px" onclick="lxSlotPick('${l}')">Gemini resimli paketini yükle</button>
 <button class="dch" style="min-height:46px" onclick="pickApkgFromDrive('${l}')">Drive'dan Gemini paketini yükle</button>
 <div id="lxPhotoStatus" role="status"></div></section>`}
function lxGeminiSheet(l){l=l||lang();if(l!=='en'&&l!=='de')l='en';const old=$('#sh2');if(old)old.remove();const m=document.createElement('div');m.id='sh2';
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><section class="msh reader-prefs" role="dialog" aria-modal="true" aria-label="Resimsiz kartlar"><header class="reader-prefs-head"><div><small>GEMINI</small><b>Resimsiz kartlar</b></div><button type="button" class="vx" onclick="this.closest('#sh2').remove()" aria-label="Kapat">✕</button></header><div style="padding:0 12px calc(14px + env(safe-area-inset-bottom));overflow-y:auto;max-height:72dvh">${lxImgSection(l)}</div></section>`;document.body.appendChild(m)}
// v622: Kart Onarımı tek ekranda — durum özeti, Claude ile metin düzeltme, Gemini resimleri; seyrek araçlar "Diğer araçlar"da.
function lxRepairHub(l){
 // Sözlükte yalnız kısa bir giriş satırı (ekranın kendisi go('repair'))
 let sub='';try{const slots=memo('slots'+l,()=>lxSlotCount(l)),y=lxFlagCount(2,l),r=lxRedSet(l).size;sub=[slots?slots+' resim eksik':'',r?'🟥 '+r:'',y?'🟨 '+y:''].filter(Boolean).join(' · ')}catch(e){}
 return `<button type="button" class="box lx-rep-entry" onclick="go('repair')"><span class="lx-crow-ico">🛠</span><span class="lx-crow-tx"><b>Kart onarımı</b><small>${sub||'Claude ile metin, Gemini ile resim'}</small></span><span aria-hidden="true">›</span></button>`
}
function lxFlagCount(f,l){let n=0;for(const k in D.words){const w=D.words[k];if(w&&w.flag===f&&(!l||k.startsWith(l+':')))n++}return n}
function lxRepairLang(l){D.lang=l;save();draw()}
function lxRepairScreen(v){const l=['en','de','ru'].includes(lang())?lang():'en';try{lxHubOpen(l)}catch(e){}
 const slots=memo('slots'+l,()=>lxSlotCount(l)),red=lxRedSet(l).size;
 let todo=0,yel=0,cfx=0;const yellow=new Set();
 for(const k in D.words){const w=D.words[k];if(!w)continue;if(lxTodoEligible(w))todo++;
  if(w.flag===2)yellow.add(k.includes('#')?k.split('#')[0]:w.of||k);
  if(k.startsWith(l+':')&&w.cfx)cfx++}
 yel=yellow.size;
 const tile=(n,t,c)=>`<div class="lx-rep-stat${c?' '+c:''}"><b>${n.toLocaleString('tr')}</b><small>${t}</small></div>`;
 const langs=[['en','🇬🇧 İngilizce'],['de','🇩🇪 Almanca'],['ru','🇷🇺 Rusça']].map(([k,t])=>`<button type="button" class="${k===l?'on':''}" onclick="lxRepairLang('${k}')">${t}</button>`).join('');
 const claude=`<section class="box lx-rep-card"><div class="lx-rep-h"><b>✍️ Metin · Tüm diller</b><small>Dosyayı indir → yapay zekâya yükle → gelen düzeltme dosyasını buradan yükle. Onaylamadan kart değişmez.</small></div>
  ${lxTodoUI(todo)}
  <div class="lx-rep-row"><button class="lx-btn lx-btn-primary" onclick="lxClaudeExport(true)">Çalıştıklarımı indir</button><button class="lx-btn lx-btn-secondary" onclick="lxClaudeExport()">Tüm sözlük</button></div>
  ${yel?`<button class="lx-btn lx-btn-secondary lx-rep-flag y" onclick="lxClaudeExport('flag')">🟨 Sarı bayraklı · tüm diller (${yel})</button>`:''}
  <button class="lx-btn lx-btn-primary lx-rep-up" onclick="lxClaudePick()">⬆️ Düzeltme dosyasını yükle</button>
  <div id="lxClaudeStatus" role="status"></div></section>`;
 const N=D.gslN||1000,SC=D.gslS||'act',sentN=(()=>{try{return lxSlotSentClean(l)}catch(e){return 0}})();
 const img=l==='ru'?'':`<section class="box lx-rep-card" id="lxSlots"><div class="lx-rep-h"><b>🖼 Resim · Gemini</b><small>${slots?slots.toLocaleString('tr')+' anlamın resmi eksik. Önem sırasıyla indir, Gemini resimleri çizsin, gelen paketi yükle.':'Eksik resim yok.'}</small></div>
  <div class="lx-rep-row"><label class="lx-rep-f">Kartlar<select id="gslS" onchange="D.gslS=this.value;save()">${[['act','Çalıştıklarım'],['known','Bilinen / askıda'],['all','Hepsi']].map(([v,t])=>`<option value="${v}" ${SC===v?'selected':''}>${t}</option>`).join('')}</select></label><label class="lx-rep-f">Kaç kutu<input id="gslN" type="number" inputmode="numeric" min="1" max="50000" value="${N}" onchange="D.gslN=Math.max(1,+this.value||1000);save()"></label></div>
  <label class="lx-rep-chk"><input type="checkbox" ${D.gslSkip?'checked':''} onchange="D.gslSkip=this.checked;save()"> Daha önce indirdiklerimi atla${sentN?` <small class="sub">(${sentN} bekliyor)</small>`:''}</label>
  <button class="lx-btn lx-btn-primary" onclick="lxSlotExportN('${l}')" ${slots?'':'disabled'}>⬇️ Gemini paketi indir</button>
  ${red?`<button class="lx-btn lx-btn-secondary lx-rep-flag r" onclick="lxSlotExport('${l}',0,'red')">🟥 Kırmızı bayraklı kartlar (${red})</button>`:''}
  <div class="lx-rep-row"><button class="lx-btn lx-btn-primary lx-rep-up" onclick="lxSlotPick('${l}')">⬆️ Paketi yükle</button><button class="lx-btn lx-btn-secondary" onclick="pickApkgFromDrive('${l}')">Drive'dan</button></div>
  <div id="lxPhotoStatus" role="status"></div></section>`;
 let other='';try{const Q=lxTextQueues(l),C=lxQueueCounts(l),rows=Q.map((x,i)=>`<li><span>${esc(x.name)}</span><b>${C[i]<0?'…':C[i]}</b></li>`).join('');
  let audit='',bridge='';try{audit=lxAuditPanel()}catch(e){}try{bridge=l==='ru'?'':bridgePanel()}catch(e){}
  other=`<details class="box lx-rep-more"><summary><b>Diğer araçlar</b> <small class="sub">geri alma, eski kopyala-yapıştır akışı, raporlar</small></summary><div class="lx-rep-more-b">
   <div class="lx-rep-row"><button class="lx-btn lx-btn-secondary" onclick="lxClaudeUndo()">Son düzeltmeyi geri al</button>${l==='ru'?'':`<button class="lx-btn lx-btn-secondary" onclick="lxSlotExportBoth()">EN + DE resim paketi</button>`}</div>
   ${sentN?`<button class="lx-btn lx-btn-secondary" onclick="lxSlotForget('${l}')">Resim indirme kaydını sıfırla</button>`:''}
   <div class="lx-rep-row"><button class="lx-btn lx-btn-secondary" onclick="lxAnkiReset()">Anki planını sıfırla</button><button class="lx-btn lx-btn-secondary" onclick="lxAnkiResetUndo()">Sıfırlamayı geri al</button></div>
   <details class="dnl"><summary>Kopyala-yapıştır ile metin eksikleri</summary><ul class="lx-rep-q">${rows}</ul><button class="lx-btn lx-btn-secondary" onclick="lxNextBatch('${l}')">Sıradaki partiyi kopyala</button>${lxReplyPanel().replace('class="box"','class=""')}</details>
   <details class="dnl"><summary>Eski onarım dosyası (JSON) ve kart inceleme dosyası</summary><div style="display:grid;gap:8px;padding:6px 0"><button type="button" class="lx-btn lx-btn-secondary" onclick="this.nextElementSibling.click()">Kart onarım dosyasını seç</button><input hidden type="file" multiple accept=".json,.txt,application/json,text/plain" onchange="if(this.files.length)lxImportRepair([...this.files]);this.value=''"><div id="lxRepairStatus" role="status" style="white-space:pre-line"></div><button type="button" class="lx-btn lx-btn-secondary" onclick="lxImportRepair(lxLinkedRepair)">Bağlı kartları düzelt</button><button type="button" class="lx-btn lx-btn-secondary" onclick="lxImportRepair(null)">Son kart onarımını geri al</button><button type="button" class="lx-btn lx-btn-secondary" onclick="lxReviewDownload(this)">Kart inceleme dosyası hazırla</button><div id="lxReviewStatus" role="status"></div></div></details>
   ${audit}${bridge}</div></details>`}catch(e){}
 v.innerHTML=`<div class="lx-rep"><div class="phead"><button type="button" onclick="lxDataBack('dict')" aria-label="Geri">${lxIcon('back')}</button><b>Kart onarımı</b></div>
  <div class="lx-rep-langs">${langs}</div>
  <div class="lx-rep-stats">${tile(cfx,'düzeltildi')}${tile(slots,'resmi eksik')}${tile(red,'🟥 resim hatası','r')}${tile(yel,'🟨 tüm diller','y')}</div>
  ${claude}${img}${other}</div>`;try{fill()}catch(e){}}
