// v989 (Pilot 26.12, kılavuz L18): DERS DÜZENLEME.
// "Kullanıcının eklediği dersler düzenlenebilsin; kütüphaneden çekilen dersleri biz denetliyoruz, onlar kilitli kalsın. LingQ'daki gibi, ses dosyası ekleme dahil."
// KİMİN DERSİ (lxLesKind): 'lib' = kütüphane/depo dersi (src 'lingq', gerçek lqid ya da onun kopyası) → adı ve metni KİLİTLİ.
//   'text' = düz metin (yapıştırılan, dosyadan, web'den, yapay zekâdan) → adı + bütün metin.   'cues' = zamanlı cümleli kendi dersin (ör. YouTube) → cümle cümle, zamanlar aynen kalır.
//   'hx' = My Mistakes → cümle + Türkçesi; değişiklik hata kaydına (D.hatalar) yazılır, gece dosyası üzerine yazamaz, Lexi kartı da aynı kayıttan okur (Y4).   'list' = kelime listesi → yalnız ad.
// TEDBİRLER: (1) kaydetmeden önceki hâl cihazda saklanır, "Son düzenlemeyi geri al" ile döner (son 8 ders). (2) Değişmeyen cümlenin çevirisi ve zamanı korunur; değişenin çevirisi yeniden alınır.
//   (3) Cümle sayısı değişmediyse ses hizası aynen kalır; değiştiyse zamanlar yeniden tahmin edilir ve hizalama sıraya girer. (4) Okuma yeri aynı cümlede kalır. (5) Boş metin kaydedilmez.
//   (6) Kelimelere, seviyelere, tekrar geçmişine dokunulmaz (Y1). (7) x.mt ve x.ed yenilenir: eşitleme ve depo (gemdrive.js lxDepoPush) değişikliği görür.
// Ses: audiocache.js'teki lxAuFile / lxAuUrl / lxAuClear kullanılır (tek yol). Kütüphane dersine yalnız HİÇ sesi/videosu yoksa ses eklenebilir; kendi sesi olan ders kilitlidir.
(function(){
const LIBMAX=7e12,BAK='lesEdBak',BAKN=8,KEYS=['n','t','cues','trs','trh','translations','cueEst','cueAl','alW','alStat','si','pg','po','vt','trV'];
const H=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const one=s=>String(s||'').replace(/\s+/g,' ').trim();
const clean=s=>String(s||'').replace(/\r\n?/g,'\n').replace(/[ \t\u00a0]+$/gm,'').replace(/\n{3,}/g,'\n\n').trim();
const ic=(n)=>typeof lxIcon==='function'?lxIcon(n,'solo'):'';
const kget=async k=>{const db=await dataDb();return new Promise((ok,no)=>{const r=db.transaction('kv').objectStore('kv').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})};
const kput=async(k,v)=>{const db=await dataDb();return new Promise((ok,no)=>{const t=db.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)})};
const clr=x=>{try{if(typeof lxClearTextCaches==='function')lxClearTextCaches(x)}catch(e){}};
const sTexts=x=>{try{return sentsOf(x).map(([a,b])=>x.t.slice(a,b).trim())}catch(e){return[]}};

function kind(t,deep){if(!t)return'';if(t.src==='hatalar')return'hx';if(t.ytPending)return'wait';
 if(t.src==='lingq'||t.lib||(t.lqid&&+t.lqid<LIBMAX))return'lib';
 if(t.cp&&!deep){const o=(D.texts||[]).find(z=>z&&z.id===t.cp);if(o&&kind(o,1)==='lib')return'lib'}
 if(t.keys)return'list';return(t.cues||[]).length&&!t.cueEst?'cues':'text'}
window.lxLesKind=t=>kind(t);
// Sesi olmayan kütüphane dersine ses eklenebilir (Pilot 12.12: sesi olmayan okuma metnine kendi ürettiği sesi ekler); kendi sesi/videosu olan kilitlidir.
// v994 (Pilot 26.12): kütüphane dersine ses ekleme ŞİMDİLİK KAPALI ("kapalı kalsın, not al sonra düşünelim"). Açmak için: ||(k==='lib'&&!t.au&&!t.yt)
const canAudio=t=>{const k=kind(t);return k==='text'||(k==='cues'&&!t.yt)};
window.lxLesCan=t=>{const k=kind(t);return k==='text'||k==='cues'||k==='hx'||k==='list'?'edit':canAudio(t)?'audio':''};
window.lxLesLabel=t=>{const c=lxLesCan(t);return c==='edit'?'Dersi düzenle':c==='audio'?'Ses ekle':''};

// ---------- geri alma kaydı (cihazda; eşitlemeye ve depoya girmez)
function snap(x){const o={};for(const k of KEYS)if(x[k]!==undefined)o[k]=JSON.parse(JSON.stringify(x[k]));return o}
async function bakPut(x,s0,extra){let B={};try{B=(await kget(BAK))||{}}catch(e){}B[x.id]={at:Date.now(),s:s0,...(extra||{})};for(const id of Object.keys(B).sort((a,b)=>B[b].at-B[a].at).slice(BAKN))delete B[id];try{await kput(BAK,B)}catch(e){}}
async function bakGet(id){try{return((await kget(BAK))||{})[id]||null}catch(e){return null}}
async function bakDrop(id){try{const B=(await kget(BAK))||{};delete B[id];await kput(BAK,B)}catch(e){}}

// ---------- uygulama
// Değişmeyen cümlenin çevirisi yeni sırasına taşınır (aynı cümle iki kez geçiyorsa sırayla).
function remap(oldS,oldTr,newS){const pool=new Map();oldS.forEach((s,i)=>{const v=oldTr&&oldTr[i];if(!v)return;const k=one(s);if(!pool.has(k))pool.set(k,[]);pool.get(k).push(v)});const out={};newS.forEach((s,i)=>{const a=pool.get(one(s));if(a&&a.length)out[i]=a.shift()});return out}
// v992 (kılavuz L19): çeviriler cümlenin parmak iziyle eşlenir (importer.js lxTrFresh): değişmeyen cümlenin çevirisi yeni yerine taşınır, bütün hedef dillerde;
// değişenin çevirisi silinir ve yeniden alınır. Parmak izi yoksa (eski kod) eski yol: yalnız Türkçe metne göre taşınır, öbür diller silinir.
function fresh(x,oldS,oldTr){if(window.lxTrFresh){lxTrFresh(x,{noSave:1});return}if(!oldS)return;const tr=remap(oldS,oldTr,sTexts(x));if(oldTr||Object.keys(tr).length)x.trs=tr;delete x.translations}
function posIdx(x){try{if(x.po==null)return-1;return sentsOf(x).findIndex(([a,b])=>x.po>=a&&x.po<b)}catch(e){return-1}}
function posBack(x,k0){try{const S=sentsOf(x);if(x.si!=null)x.si=Math.max(0,Math.min(+x.si||0,S.length-1));if(x.po!=null){if(k0>=0&&S.length){const k=Math.min(k0,S.length-1);x.po=S[k][0]+(/^\s*/.exec(x.t.slice(S[k][0],S[k][1]))[0].length)}else x.po=null}}catch(e){}}
function stamp(x){const now=Date.now();x.mt=now;x.ed=now}

// Düz metin dersi. Döner: {ch, realign}
function applyText(x,n,t){let ch=false,realign=false;if(n&&n!==x.n){x.n=n;ch=true}
 if(t!==x.t){const oldS=sTexts(x),oldTr=x.trs&&typeof x.trs==='object'?x.trs:null,k0=posIdx(x),oldC=Array.isArray(x.cues)?x.cues:null,est=!!x.cueEst;
  x.t=t;clr(x);fresh(x,oldS,oldTr);delete x.trV;
  if(est){delete x.cues;delete x.cueEst;if(typeof lxEstCues==='function')lxEstCues(x);const c=x.cues||[];
   if(oldC&&x.cueAl&&oldC.length===c.length)c.forEach((q,i)=>{q.a=oldC[i].a;q.b=oldC[i].b;if(one(q.t)===one(oldC[i].t))for(const k of['words','tokens'])if(oldC[i][k])q[k]=oldC[i][k]});
   else{const had=!!x.cueAl;x.cueAl=0;x.alW=0;delete x.alStat;if(x.dur&&typeof lqEstimate==='function')lqEstimate(x,x.dur);realign=had||!!x.auLocal}
   if(x.vt!=null&&c.length){const last=c[c.length-1];if(+x.vt>(+last.b||+last.a||0))x.vt=0}}
  posBack(x,k0);ch=true}
 if(ch)stamp(x);return{ch,realign}}

// Zamanlı cümleli ders: rows=[{t,tr}] sırası cue sırasıdır. Boş bırakılan cümle dersten çıkar (zamanıyla birlikte).
function applyCues(x,n,rows){let ch=false;if(n&&n!==x.n){x.n=n;ch=true}const C=x.cues||[];if(rows.length!==C.length)throw new Error('Cümle listesi değişmiş. Pencereyi kapatıp yeniden aç.');
 if(!rows.some(r=>one(r.t)))throw new Error('Ders boş kalamaz. En az bir cümle bırak.');
 const keep=[];let tch=false;C.forEach((q,i)=>{const t=one(rows[i].t),tr=one(rows[i].tr);if(!t){tch=true;return}if(t!==one(q.t)){q.t=t;delete q.words;delete q.tokens;tch=true}if(tr!==one(q.tr)){if(tr){q.tr=tr;q.trM=1;if(window.lxTrSig)q.trh=lxTrSig(t)}else{delete q.tr;delete q.trh;delete q.trM}ch=true}keep.push(q)});
 if(!keep.length)throw new Error('Ders boş kalamaz. En az bir cümle bırak.');
 if(tch){const oldS=sTexts(x),oldTr=x.trs&&typeof x.trs==='object'?x.trs:null,k0=posIdx(x),sep=/\n/.test(String(x.t||''))?'\n':' ';
  x.cues=keep;x.t=keep.map(q=>q.t).join(sep);clr(x);fresh(x,oldS,oldTr);delete x.trV;posBack(x,k0);
  if(x.vt!=null){const last=keep[keep.length-1];if(+x.vt>(+last.b||+last.a||0))x.vt=0}ch=true}
 if(ch&&!tch)fresh(x);if(ch)stamp(x);return{ch,realign:false}}

// My Mistakes: değişiklik hata kaydına yazılır; ders ve sesi oradan yeniden kurulur (hatalar.js rebuild).
function applyHx(x,rows){const h=D.hatalar&&D.hatalar.items||{},ids=x.hxIds||[];if(rows.length!==ids.length)throw new Error('Cümle listesi değişmiş. Pencereyi kapatıp yeniden aç.');let rch=false,ch=false;const now=Date.now();
 rows.forEach((q,i)=>{if(h[ids[i]]&&(!one(q.t)||!one(q.tr)))throw new Error((i+1)+'. cümle ya da Türkçesi boş. My Mistakes’te cümle buradan silinmez.')});
 ids.forEach((id,i)=>{const it=h[id];if(!it)return;const r=one(rows[i].t),tr=one(rows[i].tr);
  if(r!==one(it.r)){it.r=r;rch=true;it.ed=now;it.mt=now}if(tr!==one(it.tr)){it.tr=tr;ch=true;it.ed=now;it.mt=now}});
 if(rch||ch){if(rch)x.hxSig='';stamp(x);try{window.lxHata&&lxHata.rebuild(x.l,true)}catch(e){}}return{ch:rch||ch,realign:false,audio:rch}}

function after(x,r,quiet){try{DV++}catch(e){}try{save()}catch(e){}
 if(r.realign&&x.auLocal){(async()=>{try{if(window.lxAlign&&x.cueEst&&!x.cueAl)await lxAlign(x);window.lxAutoAlign&&lxAutoAlign(x)}catch(e){}})()}
 if(r.audio)try{setTimeout(()=>window.lxHata&&lxHata.auQueue(),800)}catch(e){}
 try{if(x.src!=='hatalar'&&typeof translateLesson==='function')translateLesson(x,{quiet:true})}catch(e){}
 if(!quiet)redraw(x)}
function redraw(x){try{const i=D.texts.indexOf(x),open=(tab==='lesson'||tab==='vlesson')&&D.texts[cur]===x;if(open&&i>=0){try{if(typeof vlStop==='function'&&tab==='vlesson')vlStop()}catch(e){}const md=tab==='lesson'?mode:'';openL(i,tab==='lesson');if(md&&md!==mode&&['read','scroll','sent'].includes(md))setMode(md)/* v1074: düzenledikten sonra okuma modu kalır */}else draw()}catch(e){try{draw()}catch(_){}}}

// ---------- pencere
let E=null;
const el=()=>document.getElementById('lxLes');
function mm(x){return x.dur?Math.floor(x.dur/60)+':'+String(x.dur%60).padStart(2,'0'):''}
function audioHtml(x){if(!canAudio(x))return'';const has=!!x.au;
 return`<section class="lx-les-sec" id="lesAu"><div class="lx-les-h"><b>Ses</b><small>${has?'Bağlı'+(x.auLocal?' · dosya bu cihazda':' · bağlantı')+(mm(x)?' · '+mm(x):''):'Yok'}</small></div>
 <p class="lx-les-hint">${has?'Yeni bir dosya seçersen eskisinin yerine geçer. Cümle zamanları kendiliğinden hizalanır.':'Kendi ürettiğin ya da indirdiğin ses dosyasını ekle. Cümle zamanları kendiliğinden hizalanır.'}</p>
 <input type="file" id="lesAuF" accept="audio/*,.mp3,.m4a,.wav,.ogg,.aac" hidden>
 <button type="button" class="lx-btn lx-btn-secondary lx-les-w" data-a="aufile">${ic('upload')}<span>${has?'Sesi değiştir':'Ses dosyası seç'}</span></button>
 <div class="lx-les-url"><input id="lesAuU" type="url" inputmode="url" placeholder="https://…/ses.mp3" aria-label="Ses bağlantısı"><button type="button" class="lx-btn lx-btn-secondary" data-a="auurl">Ekle</button></div>
 ${has?`<button type="button" class="lx-btn lx-les-del lx-les-w" data-a="audel">${ic('trash')}<span>Sesi kaldır</span></button>`:''}</section>`}
function rowsHtml(list){return`<ol class="lx-les-rows">${list.map((r,i)=>`<li data-i="${i}"><textarea class="les-t" rows="1" lang="${H(E.x.l)}" aria-label="${i+1}. cümle" spellcheck="false">${H(r.t)}</textarea><textarea class="les-tr" rows="1" lang="tr" aria-label="${i+1}. cümlenin Türkçesi" placeholder="Türkçesi" spellcheck="false">${H(r.tr)}</textarea></li>`).join('')}</ol>`}
function bodyHtml(x,k,bak){const lock=k==='lib',nameLock=lock||k==='hx';let text='';
 if(k==='text')text=`<section class="lx-les-sec"><div class="lx-les-h"><b>Metin</b><small id="lesCnt"></small></div><textarea id="lesT" class="lx-les-ta" lang="${H(x.l)}" spellcheck="false" aria-label="Ders metni">${H(x.t)}</textarea><p class="lx-les-hint">Boş satır yeni paragraf açar. Değiştirmediğin cümlelerin çevirisi ve ses zamanı korunur.</p></section>`;
 else if(k==='cues')text=`<section class="lx-les-sec"><div class="lx-les-h"><b>Cümleler</b><small>${(x.cues||[]).length} cümle</small></div><p class="lx-les-hint">Her cümlenin zamanı aynen kalır. Boş bıraktığın cümle dersten çıkar.</p>${rowsHtml((x.cues||[]).map(q=>({t:q.t||'',tr:q.tr||''})))}</section>`;
 else if(k==='hx'){const h=D.hatalar&&D.hatalar.items||{};text=`<section class="lx-les-sec"><div class="lx-les-h"><b>Cümleler</b><small>${(x.hxIds||[]).length} cümle</small></div><p class="lx-les-hint">Düzelttiğin cümle Lexi modundaki kartında da değişir; ses yeniden hazırlanır. Gece gelen yeni dosya düzeltmenin üzerine yazmaz.</p>${rowsHtml((x.hxIds||[]).map(id=>({t:(h[id]||{}).r||'',tr:(h[id]||{}).tr||''})))}</section>`}
 else if(k==='list')text=`<section class="lx-les-sec"><p class="lx-les-hint">Bu ders bir kelime listesidir; metni kelimelerden gelir. Yalnız adı değiştirilebilir.</p></section>`;
 return`${lock?`<p class="lx-les-lock">${ic('lock')}<span>Kütüphane dersi. Adı ve metni kilitlidir; yalnız eksik ses eklenebilir.</span></p>`:''}
 <label class="lx-les-f"><span>Ders adı</span><input id="lesN" maxlength="200" value="${H(x.n||'')}" ${nameLock?'disabled':''} aria-label="Ders adı"></label>${k==='hx'?'<p class="lx-les-hint">Bu dersin adı dile göre kendiliğinden konur.</p>':''}
 ${text}${audioHtml(x)}
 ${bak&&!lock?`<section class="lx-les-sec"><button type="button" class="lx-btn lx-btn-ghost lx-les-w" data-a="undo">${ic('undo')}<span>Son düzenlemeyi geri al</span></button><p class="lx-les-hint">${new Date(bak.at).toLocaleString('tr',{day:'2-digit',month:'long',hour:'2-digit',minute:'2-digit'})} tarihindeki kayıttan önceki hâle döner.</p></section>`:''}`}
function grow(t){t.style.height='auto';t.style.height=Math.max(t.classList.contains('lx-les-ta')?220:0,t.scrollHeight+2)+'px'}
function count(){const c=document.getElementById('lesCnt'),t=document.getElementById('lesT');if(!c||!t)return;const n=(t.value.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)||[]).length;c.textContent=n.toLocaleString('tr')+' kelime'}
function form(){const b=el();if(!b||!E)return null;const n=one((b.querySelector('#lesN')||{}).value);if(E.k==='text')return{n,t:clean(b.querySelector('#lesT').value)};
 if(E.k==='cues'||E.k==='hx')return{n,rows:[...b.querySelectorAll('.lx-les-rows li')].map(li=>({t:li.querySelector('.les-t').value,tr:li.querySelector('.les-tr').value}))};return{n}}
function dirty(){const f=form(),x=E&&E.x;if(!f||!x)return false;if(E.k!=='hx'&&E.k!=='lib'&&f.n&&f.n!==one(x.n))return true;if(E.k==='text')return f.t!==x.t;
 if(E.k==='cues')return f.rows.some((r,i)=>{const q=(x.cues||[])[i]||{};return one(r.t)!==one(q.t)||one(r.tr)!==one(q.tr)});
 if(E.k==='hx'){const h=D.hatalar&&D.hatalar.items||{};return f.rows.some((r,i)=>{const it=h[(x.hxIds||[])[i]]||{};return one(r.t)!==one(it.r)||one(r.tr)!==one(it.tr)})}return false}

async function open(i){const x=D.texts[i];if(!x||!lxLesCan(x)){try{toast('Bu ders düzenlenemez.')}catch(e){}return}x.id=x.id||uid('t');close(true);document.getElementById('sh2')?.remove();
 const k=kind(x),bak=await bakGet(x.id),b=document.createElement('div');E={i,x,k};b.id='lxLes';b.className='lx-les';b.setAttribute('role','dialog');b.setAttribute('aria-modal','true');b.setAttribute('aria-label',lxLesLabel(x));
 b.innerHTML=`<header class="lx-les-top"><button type="button" class="lx-les-x" data-a="close" aria-label="Kapat">${ic('close')}</button><b>${lxLesLabel(x)}</b>${k==='lib'?'<span class="lx-les-sp"></span>':`<button type="button" class="lx-btn lx-btn-primary lx-les-save" data-a="save">Kaydet</button>`}</header><div class="lx-les-body">${bodyHtml(x,k,bak)}</div>`;
 document.body.append(b);document.body.classList.add('editing');b.querySelectorAll('textarea').forEach(grow);count();
 b.addEventListener('input',e=>{if(e.target.tagName==='TEXTAREA'){grow(e.target);if(e.target.id==='lesT')count()}});
 b.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.closest&&e.target.closest('.lx-les-rows'))e.preventDefault()});
 b.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(a==='close')close();else if(a==='save')saveGo();else if(a==='undo')undo();else if(a==='aufile')b.querySelector('#lesAuF').click();else if(a==='auurl')audio('url');else if(a==='audel')audio('del')});
 const f=b.querySelector('#lesAuF');if(f)f.addEventListener('change',()=>audio('file',f))}
function close(force){const b=el();if(!b)return true;if(!force&&dirty()&&!confirm('Kaydedilmemiş değişiklikler var. Kapatılsın mı?'))return false;b.remove();E=null;if(!document.getElementById('ed'))document.body.classList.remove('editing');return true}
// Kaydet. Döner: true = kaydedildi ya da değişiklik yok
async function saveNow(quiet){const f=form(),x=E&&E.x;if(!f||!x)return false;if(E.k==='lib')return true;
 if(E.k!=='hx'&&!f.n){toast('Ders adı boş olamaz.');return false}if(E.k==='text'&&!/\p{L}/u.test(f.t)){toast('Ders metni boş olamaz.');return false}
 if(!dirty())return true;let extra=null;if(E.k==='hx'){const h=D.hatalar&&D.hatalar.items||{};extra={items:Object.fromEntries((x.hxIds||[]).filter(id=>h[id]).map(id=>[id,{r:h[id].r,tr:h[id].tr,ed:h[id].ed||0}]))}}
 try{window.lxTrFresh&&lxTrFresh(x,{noSave:1})}catch(e){}/* v992: eski çeviriler düzenlemeden önce eski metinle damgalanır */
 const s0=snap(x);let r;try{r=E.k==='text'?applyText(x,f.n,f.t):E.k==='cues'?applyCues(x,f.n,f.rows):E.k==='hx'?applyHx(x,f.rows):(()=>{if(f.n!==x.n){x.n=f.n;stamp(x);return{ch:true}}return{ch:false}})()}catch(e){toast(e.message||String(e));return false}
 if(r.ch){await bakPut(x,s0,extra);after(x,r,quiet)}return true}
async function saveGo(){const x=E&&E.x;if(!x)return;const was=dirty();if(!(await saveNow(false)))return;close(true);if(was)toast('Ders kaydedildi.'+(x.src==='hatalar'?'':' Geri almak için yeniden “Dersi düzenle”yi aç.'),4500)}
async function undo(){const x=E&&E.x;if(!x)return;const b=await bakGet(x.id);if(!b){toast('Geri alınacak kayıt yok.');return}if(!confirm('Ders, son kayıttan önceki hâline dönsün mü?'))return;
 if(b.items&&D.hatalar&&D.hatalar.items){for(const[id,v]of Object.entries(b.items)){const it=D.hatalar.items[id];if(!it)continue;it.r=v.r;it.tr=v.tr;if(v.ed)it.ed=v.ed;else delete it.ed;it.mt=Date.now()}x.hxSig='';stamp(x);try{lxHata.rebuild(x.l,true)}catch(e){}await bakDrop(x.id);close(true);after(x,{ch:true,audio:true});toast('Önceki hâline döndü.');return}
 const k0=posIdx(x);for(const k of KEYS){if(b.s[k]===undefined)delete x[k];else x[k]=JSON.parse(JSON.stringify(b.s[k]))}clr(x);stamp(x);await bakDrop(x.id);close(true);after(x,{ch:true,realign:false});toast('Önceki hâline döndü.')}
// Ses: önce yazılanlar kaydedilir (ses, metnin son hâline göre hizalansın), sonra audiocache.js'in tek yolu çalışır.
async function audio(op,inp){const x=E&&E.x;if(!x)return;const i=D.texts.indexOf(x);if(i<0)return;if(op==='url'){const u=one((el().querySelector('#lesAuU')||{}).value);if(!/^https:\/\/\S+$/.test(u)){toast('https:// ile başlayan bir ses bağlantısı yapıştır');return}}
 if(op==='del'&&!confirm('Dersin sesi kaldırılsın mı? Metin ve çeviriler kalır.'))return;if(!(await saveNow(true)))return;
 const u=op==='url'?one(el().querySelector('#lesAuU').value):'',au0=x.au;cur=i;
 if(op==='file')await lxAuFile({files:inp.files});
 else if(op==='url'){let t=document.getElementById('aurl'),made=false;if(!t){t=document.createElement('input');t.id='aurl';t.hidden=true;document.body.append(t);made=true}t.value=u;try{await lxAuUrl()}finally{if(made)t.remove()}}
 else await lxAuClear();
 if(x.au!==au0){x.ed=Date.now();try{save()}catch(e){}close(true)}else redraw(x)}
// ---------- v1119 (kılavuz O57, Pilot 28.12 12:28): DERS TEMİZLİĞİ. Hazırlık yapan yapay zekâ reklamı, menü artığını siler, yazım yanlışını düzeltir. ops=[{i,k,s,v}] (v boş = cümle silinir).
// 2 = sesi olmayan, kullanıcının eklediği düz metin: silme + düzeltme. 1 = sesli / videolu kendi dersi: YALNIZ yazım, kelime sayısı aynı kalır, cümle silinmez, zamanlar değişmez. 0 = kütüphane, My Mistakes, kelime listesi: dokunulmaz.
window.lxLesCleanMode=x=>{const k=kind(x);return k==='text'&&!x.au&&!x.yt&&(!(x.cues||[]).length||x.cueEst)?2:k==='text'||k==='cues'?1:0};
const W=s=>one(s).split(' ').filter(Boolean),core=w=>w.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu,''),lev=(a,b)=>{const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]},near=(a,b)=>{a=core(a);b=core(b);return a===b||a.length>2&&lev(a,b)<=Math.max(1,Math.floor(a.length/3))},digits=s=>(s.match(/\d+/g)||[]).join();
function fixOk(s,v,m){if(!v||v===s||/[<>\n]/.test(v)||v.length>900)return false;const A=W(s),B=W(v);if(m===1)return A.length===B.length&&digits(s)===digits(v)&&A.every((a,i)=>near(a,B[i]));
 /* serbest metinde: cümle yeniden yazılamaz; kalan kelimelerin en az %80'i eski cümleden, sırası aynı */const D=B.map(()=>0);let hit=0;for(let j=0,i=0;j<B.length;j++){const k=A.findIndex((a,z)=>z>=i&&near(a,B[j]));if(k>=0){hit++;i=k+1}}const nA=new Set(s.match(/\d+/g)||[]);return hit>=B.length*.8&&B.length>=A.length*.4&&(v.match(/\d+/g)||[]).every(n=>nA.has(n))}
window.lxLesClean=async function(x,ops){const m=lxLesCleanMode(x);if(!m||!Array.isArray(ops)||!ops.length||E&&E.x===x)return null;try{window.lxTrFresh&&lxTrFresh(x,{noSave:1})}catch(e){}/* çevirilerin izi eski metne göre yazılsın */const cu=m===1&&kind(x)==='cues',L=cu?x.cues.map(q=>one(q.t)):sTexts(x).map(one),O=new Map();let del=0,len=0;L.forEach(s=>len+=s.length);
 for(const o of ops){const s=L[o.i],v=one(o.v);if(s==null||s!==one(o.s)||O.has(o.i))continue;if(!v){if(m===2){O.set(o.i,'');del+=s.length}}else if(fixOk(s,v,m))O.set(o.i,v)}
 if(del>len*.4){/* metnin çoğunu silen cevap alınmaz. v1124: istisna, silinenler metnin BAŞINDA ve SONUNDAKİ yığınsa (haberin altındaki başka haberler, menü) ve geriye en az 40 kelimelik gövde kalıyorsa */const keep=L.map((s,i)=>i).filter(i=>O.get(i)!==''),a=keep[0],b=keep[keep.length-1];let kw=0,inn=0,all=0;L.forEach((s,i)=>{if(i<a||i>b)return;all+=s.length;if(O.get(i)==='')inn+=s.length;else kw+=W(s).length});if(!keep.length||kw<40||inn>all*.4)for(const[i,v]of[...O])if(!v)O.delete(i)}
 if(!O.size)return{del:0,fix:0};const s0=snap(x),tr=new Map(),trOf=i=>cu?x.cues[i].tr:(x.trs||{})[i];for(const[i,v]of O)if(v&&trOf(i))tr.set(v,trOf(i));let r;
 if(cu){const R=x.cues.map((q,i)=>({t:O.get(i)||q.t,tr:q.tr||''})),M=x.cues.map(q=>q.trM);r=applyCues(x,'',R);x.cues.forEach((q,i)=>{if(!O.has(i)||!R[i].tr)return;q.tr=R[i].tr;if(M[i])q.trM=1;else delete q.trM;lxTrStamp(x,'cues',i,'tr')})}
 else{const build=Q=>{const S=sentsOf(x);let t=x.t;for(let i=S.length-1;i>=0;i--){if(!Q.has(i))continue;const[a,b]=S[i],z=x.t.slice(a,b),l=/^\s*/.exec(z)[0],e=/\s*$/.exec(z)[0],v=Q.get(i);t=t.slice(0,a)+(v?l+v+e:/\n/.test(l+e)?'\n':'')+t.slice(b)}return clean(t)},good=Q=>{const t=build(Q),w=L.map((s,i)=>Q.has(i)?Q.get(i):s).filter(Boolean),n=sTexts({id:'_tmz'+Date.now(),t,l:x.l}).map(one);return n.length===w.length&&n.every((s,i)=>s===w[i])?t:null};
  let t=good(O);if(t==null){/* cümle sınırı kayıyorsa o değişiklik alınmaz */const Q=new Map();for(const[i,v]of[...O].sort((a,b)=>a[0]-b[0])){Q.set(i,v);if(good(Q)==null)Q.delete(i)}O.clear();Q.forEach((v,i)=>O.set(i,v));t=O.size?good(O):null}
  if(!t)return{del:0,fix:0};const gone=k=>[...O].filter(([i,v])=>!v&&i<k).length,k0=posIdx(x),si=x.si;r=applyText(x,'',t);/* okuma yeri aynı cümlede kalır: önündeki silinen satırlar düşülür */if(k0>=0){x.po=0;posBack(x,k0-gone(k0))}if(si!=null)x.si=Math.max(0,Math.min(si-gone(si),sTexts(x).length-1));sTexts(x).forEach((s,i)=>{const v=tr.get(one(s));if(v&&!(x.trs||{})[i]){x.trs=x.trs||{};x.trs[i]=v;lxTrStamp(x,'sentences',i,'tr')}})}
 /* düzeltilen cümlenin kelimelerine verilen kararlar yeni cümleye taşınır */const C=D.ctxSense||{};for(const[i,v]of O)if(v){const RX=/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*/gu,s=ops.find(o=>o.i===i).s,A=s.match(RX)||[],B=v.match(RX)||[];const oc=(T,j)=>T.slice(0,j).filter(z=>z.toLowerCase()===T[j].toLowerCase()).length;B.forEach((w,j)=>{const a=C[ctxSenseKey(x.l,w,s,oc(B,j))]||A.length===B.length&&C[ctxSenseKey(x.l,A[j],s,oc(A,j))],k=ctxSenseKey(x.l,w,v,oc(B,j));if(a&&!C[k])C[k]={...a}})}
 r.realign=false;const nd=[...O.values()].filter(v=>!v).length;if(r.ch){await bakPut(x,s0);after(x,r)}return{del:nd,fix:O.size-nd}};
window.lxLesEdit=open;window.lxLesClose=close;window.lxLesEdDebug={kind,applyText,applyCues,applyHx,remap,bakGet,saveNow,dirty,form};
})();
