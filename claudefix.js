// v550 (Claude): Tüm sözlüğü Claude düzeltir.
// 1) "Sözlük dosyasını indir": bütün dillerin kartları (resim dosyaları hariç) tek .json.gz → Claude'a verilir.
// 2) "Claude düzeltme dosyasını yükle": {format:'lexora-claude-fix-v1',cards:[{key,rev,card}]}.
//    card = cardPrompt biçimi + her anlamda from (eski anlam no, yeni anlam için 0).
//    Kart aiApply ile uygulamanın kendi şablonuyla yeniden yazılır; resimler, anlam seviyeleri, gizli karşılıklar,
//    Gemini kayıtları ve anlam kartları (kelime#n, zamanlama sc ile) anlamıyla birlikte taşınır.
//    Yeni anlamın resmi yoksa yer tutucu (LX_BLANK) konur ve kutu yeniden çizime (w.rd) alınır; cümlesi değişen resim de w.rd'ye girer.
//    Eski anlam asla silinmez. Dışa aktarımdan sonra değişen kart atlanır (rev). Önizleme + tek dokunuşla geri alma.
//    Tekrar geçmişine (D.revlog) dokunulmaz: eşitleme anahtarı kelime anahtarını içerir.
const LX_BLANK='lxslot_bos.png';
async function lxBlankEnsure(){
 if(await getImg(LX_BLANK).catch(()=>null))return;
 const c=new OffscreenCanvas(320,240),x=c.getContext('2d');
 x.fillStyle='#e6ebee';x.fillRect(0,0,320,240);x.fillStyle='#8a979e';x.font='bold 22px sans-serif';x.textAlign='center';
 x.fillText('Resim bekleniyor',160,128);
 await putImgs([[LX_BLANK,await c.convertToBlob({type:'image/png'})]])
}
const LX_KEEP=['cfxH','w','l','s','lv','tr','en','ex','extr','ar','pos','hint','cefr','category','tags','aiSenses','imgs','img','gs','gsh','rd','sl','alt','of','sn','susp','sck','sgk'];
function lxClaudeRow(k,w){
 const r={rev:lxRevision(w)};
 for(const n of LX_KEEP)if(w[n]!==undefined&&w[n]!==''&&w[n]!==null)r[n]=w[n];
 if(w.note)r.note={mid:w.note.mid,f:w.note.f};
 if(Array.isArray(w.seen)&&w.seen.length)r.seen=w.seen.slice(0,2).map(x=>String(x&&x.s||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim().slice(0,240));
 return r
}
function lxClaudeTodo(){return Object.entries(D.words).filter(([k,w])=>w&&!w.of&&!w.cfx&&[1,2].includes(+w.s)&&(w.tr||w.en||w.note)).sort((x,y)=>(lxImp(x)-lxImp(y))||0)}
async function lxClaudeExport(only,cnt){
 const st=document.getElementById('lxClaudeStatus');const say=t=>{if(st)st.textContent=t};
 try{
  say('Sözlük hazırlanıyor…');
  const models={};for(const [id,m] of Object.entries(D.models||{}))models[id]={name:m.name,flds:m.flds};
  const words={};let n=0;
  const TD=new Set();if(only==='todo'){const N=cnt||1000;for(const [k] of lxClaudeTodo().slice(0,N))TD.add(k)}
  const YF=new Set();if(only==='flag')for(const [k,w] of Object.entries(D.words))if(w&&w.flag===2){const p=k.includes('#')?k.split('#')[0]:(w.of||k);YF.add(p)}
  for(const [k,w] of Object.entries(D.words)){if(only==='todo'){if(!TD.has(k.split('#')[0]))continue}else if(only==='flag'){if(!YF.has(k.split('#')[0])&&!(w&&YF.has(w.of)))continue}else if(only&&!(w&&w.sc&&(w.sc.reps>0||w.sc.t>0)))continue;words[k]=lxClaudeRow(k,w);if(++n%2000===0){say(n+' kart…');await new Promise(r=>setTimeout(r,0))}}
  const json=JSON.stringify({format:'lexora-claude-v1',appv:typeof APPV!=='undefined'?APPV:0,at:Date.now(),models,words});
  let blob=new Blob([json],{type:'application/json'}),name='lexora-claude-'+(only==='todo'?'duzeltilecek-ilk'+(cnt||1000)+'-':only==='flag'?'sari-bayrak-':only?'calistigim-':'sozluk-')+ymd()+'.json';
  if(typeof CompressionStream==='function'){blob=await new Response(blob.stream().pipeThrough(new CompressionStream('gzip'))).blob();name+='.gz'}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  say('✅ '+n+' kart · '+(blob.size/1048576).toFixed(1)+' MB · '+name+'. Bu dosyayı yapay zekâ sohbetine yükle.')
 }catch(e){say('Hazırlanamadı: '+e.message)}
}
async function lxClaudeReadFile(f){
 const buf=new Uint8Array(await f.arrayBuffer());
 let text;
 if(buf[0]===0x1f&&buf[1]===0x8b)text=await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
 else text=new TextDecoder().decode(buf);
 const j=JSON.parse(text);
 if(j.format!=='lexora-claude-fix-v1'||!Array.isArray(j.cards))throw Error('Bu bir Claude düzeltme dosyası değil.');
 return j.cards
}
const lxCPlain=s=>String(s||'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();
// Bir düzeltmenin uygulanabilir olup olmadığı (veriyi değiştirmez)
function lxClaudeCheck(x){
 const w=D.words[x&&x.key];
 if(!w)return 'Kelime yok';
 if(w.of)return 'Bağlı kayıt';
 if(![1,2].includes(+w.s))return 'Öğrenilen ya da bilinen kelime değil';
 if(lxRevision(w)!==x.rev)return 'Dosyadan sonra kart değişmiş';
 const c=x.card||{},S=Array.isArray(c.senses)?c.senses:[];
 if(!S.length||S.length>4)return 'Anlam sayısı 1–4 olmalı';
 if(S.some(s=>!lxCPlain(s.tr)||!lxCPlain(s.sentence)||!lxCPlain(s.sentence_tr)||!lxCPlain(s.en)))return 'Anlamda boş alan var';
 const oldN=w.tr?Math.max(1,senseList(w.tr).length):0,from=S.map(s=>+s.from||0);
 const drop=Array.isArray(c.drop)?c.drop.map(Number):[];
 if(drop.some(d=>!(d>=1&&d<=oldN))||drop.some(d=>from.includes(d)))return 'Kaldırılacak anlam hatalı';
 const used=from.filter(f=>f>0).concat(drop);
 if(used.some(f=>f>oldN)||new Set(used).size!==used.length)return 'Anlam eşleşmesi hatalı';
 for(let i=1;i<=oldN;i++)if(!used.includes(i))return 'Eski '+i+'. anlam düşürülmüş';
 // Resimler anlam sırasıyla eşlenir; anlamdan fazla resmi olan karta dokunulmaz (fazla resim kaybolmasın)
 const imgs=lxPhotoOld(w).filter(x=>x!==LX_BLANK);
 if(imgs.length>Math.max(1,oldN)&&!c.extraImgs)return 'Anlamdan fazla resim var';
 if(drop.length&&drop.length>=oldN&&!S.some(s=>+s.from>0))return 'Bütün eski anlamlar kaldırılamaz';
 if(!oldN&&imgs.length&&+S[0].from!==0)return 'Anlam eşleşmesi hatalı';
 return ''
}
// Tek kelimeyi uygula (D.words üzerinde; çağıran yedekler)
function lxClaudeApply(k,card){
 const w0=D.words[k],oldInfo=lxSlotInfo(w0),oldTr=lxCPlain(w0.tr);
 // extraImgs: anlamdan fazla resmi olan kart (aynı cümleye iki Gemini resmi ya da kayıp anlam): yalnız anlam sayısı kadar resim kalır, hepsi yeniden çizilir
 const origImgs=lxPhotoOld(w0).slice();let oldImgs=origImgs.slice();const redrawAll=!!card.extraImgs&&oldImgs.length>Math.max(1,senseList(w0.tr).length);
 if(redrawAll)oldImgs=oldImgs.slice(0,Math.max(1,senseList(w0.tr).length));// aiApply kaydı yerinde değiştirir: öncesi burada okunur
 const kids={};for(let i=1;i<=6;i++){const c=D.words[k+'#'+i];if(c&&c.of===k)kids[i-1]=c}
 const S=card.senses.map(s=>({...s,from:(+s.from||0)-1}));
 const snap={sl:w0.sl,alt:w0.alt,gs:w0.gs,gsh:w0.gsh,rd:w0.rd,oldImgsLen:oldImgs.length};
 const {drop:_d,extraImgs:_x,...cardText}=card;
 aiApply(k,{...cardText,senses:S.map(({from,...s})=>s)});
 const w=D.words[k];
 if(card.cefr)w.cefr=String(card.cefr);if(card.category)w.category=lxCPlain(card.category);
 w.sck=1;w.sgk=1;w.cfx=Date.now();// Claude ile düzeltildi: tam deste aktarımı bu kartın metnini/resmini değiştiremez
delete w.posq;delete w.sckCtx;delete w.misq;delete w.prep;
 const N=S.length,names=[],rd=new Set(),gs=new Set(),gsh={},sl={},alt={};
 const ex=i=>lxPhotoNorm(lxCPlain(S[i].sentence));
 S.forEach((s,i)=>{
  // Anlamı hiç olmayan eski kartın resmi 1. anlama kalır (yeniden çizime alınır)
  const f=s.from,orphan=i===0&&f<0&&!oldTr&&oldImgs[0]&&oldImgs[0]!==LX_BLANK;
  const img=orphan?oldImgs[0]:f>=0?(oldImgs[f]&&oldImgs[f]!==LX_BLANK?oldImgs[f]:''):'';
  if(orphan)rd.add(0);
  names[i]=img;
  const changed=f<0||ex(i)!==lxPhotoNorm(oldInfo[f]?.ex||'');
  if(f>=0&&(snap.rd||[]).includes(f))rd.add(i);
  if(redrawAll&&img)rd.add(i);
  if(img&&changed&&oldInfo[f]?.ex)rd.add(i);
  if(img&&!changed){if((snap.gs||[]).includes(f))gs.add(i);if(snap.gsh&&snap.gsh[f])gsh[i]=snap.gsh[f]}
  const lvl=f>=0&&snap.sl&&snap.sl[f]!=null?snap.sl[f]:f>=0?(w.s==2?5:(w.lv||1)):1;sl[i]=lvl;
  if(f>=0&&snap.alt&&snap.alt[f]!=null)alt[i]=snap.alt[f]
 });
 let last=-1;names.forEach((n,i)=>{if(n)last=i});
 const out=names.slice(0,last+1).map((n,i)=>{if(!n){rd.add(i);return LX_BLANK}return n});
 const idx=(D.models?.[w.note?.mid]?.flds||[]).indexOf('Resim');
 if(JSON.stringify(out)!==JSON.stringify(origImgs)){
  if(w.note&&idx>=0){const f=w.note.f.slice();f[idx]=out.map(n=>'<img src="'+n+'">').join('');w.note={...w.note,f}}
  w.imgs=out;w.img=out[0]||'';w.imgAt=Date.now()
 }
 if(rd.size)w.rd=[...rd].sort((a,b)=>a-b);else delete w.rd;
 if(gs.size)w.gs=[...gs].sort((a,b)=>a-b);else delete w.gs;
 if(Object.keys(gsh).length)w.gsh=gsh;else delete w.gsh;
 if(N>1||snap.sl){w.sl=sl;try{setLevel(w,Math.min(...Object.values(sl)))}catch(e){}}
 if(Object.keys(alt).length)w.alt=alt;else delete w.alt;
 // Anlam kartları anlamıyla birlikte taşınır (zamanlama sc nesnenin içinde)
 const had=Object.keys(kids).length;
 if(had){
  for(const i of Object.keys(kids))delete D.words[k+'#'+(+i+1)];// kaldırılan anlamın kartı geri gelmez
  S.forEach((s,i)=>{const c=s.from>=0?kids[s.from]:null;if(!c)return;const im=out[i]&&out[i]!==LX_BLANK?out[i]:'';
   D.words[k+'#'+(i+1)]={...c,hint:w.hint,pos:w.pos,cefr:w.cefr,category:w.category,cfxH:w.cfx,sn:i+1,tr:lxCPlain(s.tr),en:lxCPlain(s.en),ex:lxCPlain(s.sentence),extr:lxCPlain(s.sentence_tr),img:im,imgs:im?[im]:[]}})
 }
 // sarı bayrak (metin hatası) düzeltme gelince kalkar
 if(w.flag===2)w.flag=0;for(let i=1;i<=8;i++){const x=D.words[k+'#'+i];if(x&&x.flag===2)x.flag=0}
 delete w.spl;w.amod=Date.now();
 return {added:S.filter(s=>s.from<0).length,moved:S.some((s,i)=>s.from>=0&&s.from!==i),redraw:rd.size}
}
const LX_UNDO='claudeFixUndo';
async function lxClaudeUndoGet(){const db=await dataDb();return new Promise((ok,no)=>{const t=db.transaction('kv','readonly'),r=t.objectStore('kv').get(LX_UNDO);r.onsuccess=()=>ok(r.result||null);r.onerror=()=>no(r.error)})}
async function lxClaudeImport(files){
 const ui=lxPhotoDialog('Claude düzeltmesi'),{d,button,show,out,clear,lock}=ui;
 const close=button('Kapat',()=>d.close());
 try{
  out.textContent='Dosya okunuyor…';
  let cards=[];for(const f of files)cards=cards.concat(await lxClaudeReadFile(f));
  const ok=[],bad={};
  for(const x of cards){const why=lxClaudeCheck(x);if(why)(bad[why]=bad[why]||[]).push(x.key);else ok.push(x)}
  const badN=Object.values(bad).reduce((a,b)=>a+b.length,0);
  out.textContent=ok.length+' kart düzeltilecek'+(badN?' · '+badN+' atlanacak':'');
  if(badN)show('Atlananlar',Object.entries(bad).map(([w,l])=>w+': '+l.length+' ('+l.slice(0,4).map(k=>k.split(':')[1]).join(', ')+(l.length>4?'…':'')+')').join('\n'),[]);
  for(const x of ok.slice(0,6)){const w=D.words[x.key];show(w.w,'Önce: '+(w.tr||'—')+'\nSonra: '+x.card.senses.map((s,i)=>(i+1)+'. '+lxCPlain(s.tr)+(s.from?'':' (yeni)')).join('  '),[])}
  if(!ok.length)return;
  button('Uygula ('+ok.length+')',async e=>{
   if(!confirm(ok.length+' kart Claude düzeltmesiyle yeniden yazılacak. Seviyeler, tekrar zamanlaması ve resimler korunur; geri alınabilir. Devam edilsin mi?'))return;
   lock(true);clear();out.textContent='Uygulanıyor…';
   try{
    await window.lxRepairGuard(async()=>{
     if(noSave||saving||window.lexoraRestoreStale?.())throw Error('Kayıt meşgul. Tekrar dene.');
     await lxBlankEnsure();
     clearTimeout(saveT);saving=true;// döngü boyunca otomatik kayıt kapalı: ya hepsi geri alma kaydıyla birlikte yazılır ya hiçbiri
     const before={},sum={cards:0,added:0,moved:0,redraw:0,fail:[]};
     const keep=k=>{if(!(k in before))before[k]=D.words[k]?JSON.parse(JSON.stringify(D.words[k])):null};
     let n=0;
     for(const x of ok){
      const k=x.key;keep(k);for(let i=1;i<=6;i++)keep(k+'#'+i);
      try{if(lxClaudeCheck(x))throw Error(lxClaudeCheck(x));const r=lxClaudeApply(k,x.card);sum.cards++;sum.added+=r.added;sum.moved+=r.moved?1:0;sum.redraw+=r.redraw}
      catch(err){for(const kk of [k,...[1,2,3,4,5,6].map(i=>k+'#'+i)]){if(before[kk])D.words[kk]=before[kk];else delete D.words[kk]}sum.fail.push(x.key.split(':')[1]+': '+err.message)}
      if(++n%200===0){out.textContent='Uygulanıyor '+n+' / '+ok.length;await new Promise(r=>setTimeout(r,0))}
     }
     try{await restoreKv(s=>{s.put({...D},'D');s.put({at:Date.now(),words:before},LX_UNDO)})}catch(err){saving=false;throw err}
     saving=false;DV++;save();
     out.textContent='✅ '+sum.cards+' kart düzeltildi · '+sum.added+' yeni anlam · '+sum.moved+' kartta anlam sırası düzeldi · '+sum.redraw+' resim yeniden çizime alındı'+(sum.fail.length?' · '+sum.fail.length+' atlandı ('+sum.fail.slice(0,3).join('; ')+')':'')+'. Resimler için: Kart Onarımı → Gemini için .apkg indir.';
     const st=document.getElementById('lxClaudeStatus');if(st)st.textContent=out.textContent
    });
    e.target.remove()
   }catch(err){saving=false;out.textContent='Durdu: '+err.message+' Hiçbir şey kaydedilmedi; uygulama yeniden yükleniyor.';setTimeout(()=>location.reload(),2500)}
   finally{lock(false)}
  },true)
 }catch(e){out.textContent='Dosya okunamadı. '+e.message}
}
async function lxClaudeUndo(){
 const u=await lxClaudeUndoGet().catch(()=>null);
 if(!u||!u.words){toast('Geri alınacak düzeltme yok.');return}
 const n=Object.values(u.words).filter(Boolean).filter(w=>!w.of).length;
 if(!confirm(new Date(u.at).toLocaleString('tr-TR')+' tarihli Claude düzeltmesi ('+n+' kart) geri alınsın mı? O zamandan beri bu kartlarda yaptığın değişiklikler de geri döner.'))return;
 await window.lxRepairGuard(async()=>{
  for(const [k,w] of Object.entries(u.words)){if(w)D.words[k]=w;else delete D.words[k]}
  clearTimeout(saveT);saving=true;
  try{await restoreKv(s=>{s.put({...D},'D');s.delete(LX_UNDO)})}finally{saving=false;DV++;save()}
 });
 toast('↩️ Düzeltme geri alındı');draw()
}
function lxClaudePick(){const i=document.createElement('input');i.type='file';i.multiple=true;i.onchange=()=>{if(i.files.length)lxClaudeImport([...i.files])};i.click()}
// v586: Anki planını sıfırla — çalışılmış aktif kartlar yeni kart + seviye 1; Biliyorum/askıya alınan/gömülü kartlara dokunmaz. Kart içeriği, not, resim, D.revlog korunur. Geri alınabilir (D.scUndo).
function lxAnkiReset(){
 if(!confirm('Anki planı sıfırlansın mı?\n\n• Çalıştığın kartlar yeni kart olur, seviye 1\n• "Biliyorum" ve askıdaki kartlar aynen kalır\n• Kart metni, resim, not ve geçmiş kaydı silinmez\n• Günlük yeni kart 30 olur\n\nGeri Al ile dönebilirsin.'))return;
 const map=(D.scUndo&&D.scUndo.map)||{};let n=0;
 for(const[k,w] of Object.entries(D.words)){if(!w||w.s!=1||w.susp)continue;
  const o=w.sc||(w.int>0?sc(w):null);if(!o||!(o.t>0||o.reps>0||w.int>0))continue;
  if(!map[k])map[k]={sc:o,lv:w.lv,due:w.due,int:w.int,bury:w.bury};
  w.sc={t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,step:0,pos:o.pos||Date.now()};w.due=0;w.int=0;delete w.bury;w.lv=1;n++}
 D.scUndo={at:Date.now(),map,perDay:(D.scUndo&&D.scUndo.perDay)||conf().new.perDay};conf().new.perDay=30;D.day=null;_nq=null;window.NPV=(window.NPV||0)+1;DV++;save();
 const st=document.getElementById('lxClaudeStatus');if(st)st.textContent='✅ '+n+' kart sıfırlandı · günlük yeni 30';toast('♻️ '+n+' kart sıfırlandı');draw()
}
function lxAnkiResetUndo(){
 const u=D.scUndo;if(!u||!u.map){toast('Geri alınacak sıfırlama yok');return}
 if(!confirm('Sıfırlama geri alınsın mı? Sıfırdan sonra çalıştığın kartların ilerlemesi silinir.'))return;
 let n=0;for(const[k,o] of Object.entries(u.map)){const w=D.words[k];if(!w)continue;w.sc=o.sc;w.lv=o.lv;w.due=o.due;if(o.int!==undefined)w.int=o.int;if(o.bury!==undefined)w.bury=o.bury;n++}
 conf().new.perDay=u.perDay||20;delete D.scUndo;D.day=null;_nq=null;window.NPV=(window.NPV||0)+1;DV++;save();toast('↩️ '+n+' kart geri yüklendi');draw()
}
function lxClaudeSection(){
 return `<section class="box" style="display:grid;gap:8px;padding:12px;overflow-wrap:anywhere"><b>Yapay zekâ ile tüm sözlük</b>
 <small class="sub">Sözlük dosyasını indir ve yapay zekâ sohbetine (Claude, ChatGPT…) yükle. Bütün kartları tek şablona göre düzeltip sana bir düzeltme dosyası verir; onu buradan yükle.</small>
 <button class="bpgo" style="min-height:48px" onclick="lxClaudeExport()">Sözlük dosyasını indir</button>
 <button class="bpgo" style="min-height:48px" onclick="lxClaudeExport('todo',1000)">Düzeltilmemiş sıradaki 1000 kartı indir (önem sırasıyla · kalan ${lxClaudeTodo().length})</button>
 <button class="dch" style="min-height:46px" onclick="lxClaudeExport(true)">Yalnız çalıştığım kartları indir (küçük dosya)</button>
 <button class="dch" style="min-height:46px" onclick="lxClaudeExport('flag')">🟨 Sarı bayraklı (metin hatası) kartları indir (${Object.values(D.words).filter(w=>w&&w.flag===2).length})</button>
 <button class="dch" style="min-height:46px" onclick="lxClaudePick()">Düzeltme dosyasını yükle</button>
 <button class="dch" style="min-height:44px" onclick="lxClaudeUndo()">Son düzeltmeyi geri al</button>
 <button class="dch" style="min-height:46px" onclick="lxAnkiReset()">Anki planını sıfırla (30 yeni/gün)</button>
 <button class="dch" style="min-height:44px" onclick="lxAnkiResetUndo()">Anki sıfırlamasını geri al</button>
 <div id="lxClaudeStatus" role="status"></div></section>`
}

// v552: Tam deste aktarımı (apkg1) düzeltilmiş kartları bozamaz; Gemini resim paketleri yalnız resim yoluna gider.
const LX_TEXT=['w','tr','en','ex','extr','aiSenses','hint','pos','cefr','category','ar','alt','note','imgs','img','imgAt','gs','gsh','rd','sl','cfx','sck','sgk'];
async function lxIsImagePack(f){
 try{const z=await JSZip.loadAsync(f),col=z.file('collection.anki21b')||z.file('collection.anki21')||z.file('collection.anki2');if(!col)return false;
  const SQL=await initSqlJs(),raw=await col.async('uint8array');let db=new SQL.Database(z.file('collection.anki21b')?await unz(raw):raw);
  try{if(z.file('collection.anki21b'))db=v18Fix(SQL,db);const t=(db.exec("select tags from notes limit 400")[0]?.values||[]).map(x=>x[0]).join(' ');
   let decks='';try{decks=db.exec('select decks from col')[0]?.values[0][0]||''}catch(e){}
   return /lxslot_|Resim::Guncel|Resim::Paket|kaynak::gemini/i.test(t)||/Gemini/i.test(decks)}finally{db.close()}
 }catch(e){return false}
}
function lxGuardApkg(){if(typeof window.apkg1!=='function'||window.apkg1._lx)return;
 const orig=window.apkg1;
 window.apkg1=async function(f,mu){
  if(await lxIsImagePack(f)){toast('🖼 Bu bir Gemini resim paketi: yalnızca resimler alınıyor, kelime ve cümlelere dokunulmuyor.');lxSlotImport([f],typeof lang==='function'?lang():'en');return {add:0,upd:0,same:0,stored:0,l:typeof lang==='function'?lang():'en'}}
  const snap={};for(const [k,w] of Object.entries(D.words))if(w&&w.cfx)snap[k]=JSON.parse(JSON.stringify(w));
  const r=await orig.apply(this,arguments);
  let kept=0;
  for(const [k,old] of Object.entries(snap)){const cur=D.words[k];if(!cur){D.words[k]=old;kept++;continue}
   let ch=false;for(const f of LX_TEXT)if(JSON.stringify(cur[f])!==JSON.stringify(old[f])){ch=true;if(old[f]===undefined)delete cur[f];else cur[f]=old[f]}
   if(ch)kept++}
  if(kept){DV++;save();toast('🛡 Claude ile düzeltilmiş '+kept+' kartın metni ve resmi korundu.')}
  return r
 };
 window.apkg1._lx=1
}
// apkg1 index.html'de bu dosyadan SONRA tanımlanır: sayfa yüklenince ve her ihtimale karşı ilk kullanımdan önce kurulur
lxGuardApkg();document.addEventListener('DOMContentLoaded',lxGuardApkg);window.addEventListener('load',lxGuardApkg);
