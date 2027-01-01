// v1002 (Pilot 26.12, kılavuz K19): ANLAMI BÖL / BİRLEŞTİR.
// Kural (K-serisi): virgülle yazılanlar aynı anlamın eş anlamlısıdır, " / " ile ayrılanlar ayrı anlamdır. "bayıltmak, devre dışı bırakmak" gibi iki AYRI anlam tek kutuya girmişse
// kullanıcı eğik çizgi kuralını bilmeden düzeltebilsin: kartta "Anlamı böl / birleştir" → parçaları seç → "Ayrı anlam yap"; tersine "Üstteki anlamla birleştir".
// TEK YAZMA YOLU (Y4): değişiklik claudefix.js lxClaudeApply ile uygulanır (metin düzeltmeleriyle aynı yol): her anlamın resmi, seviyesi, bayrağı ve kendi kartı anlamıyla birlikte taşınır.
// TEDBİR (Y1): işlemden önceki hâl saklanır, 8 sn "Geri al" çıkar. Birleştirmede alttaki anlamın cümlesi ve resmi karttan çıkar → önce sorulur.
// Bölününce yeni anlamın cümlesi ve resmi yoktur: kart düzeltme kuyruğuna (duzeltme.js, w.ued) girer; otomasyon değişikliği denetler, cümleyi ve İngilizceyi yazar, resmi çizilir.
(function(){
/* v1027: sınır kelimeye göre: 4, çekirdek fiillerde 6 (lxSenseMax) */const MAX=4,MAXF=k=>{try{const w=D.words[k];/* v1260 (K39): bölmede 5 */return typeof lxSplitMax==='function'?lxSplitMax(String(k).split(':')[0],w&&w.w):MAX}catch(_){return MAX}},H=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=n=>typeof lxIcon==='function'?lxIcon(n,'solo'):'';
const parts=t=>String(t||'').split(/\s*[,;]\s*/).map(x=>x.trim()).filter(Boolean);
const plain=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
function rootKey(k){const w=D.words[k];return w&&w.of&&D.words[w.of]?w.of:k}
function info(k){const w=D.words[k];if(!w)return[];let I=[];try{I=lxSlotInfo(w)}catch(e){}const T=senseList(w.tr).map(x=>plain(typeof cleanM==='function'?cleanM(x):x));
 if(I.length!==T.length){const E=senseList(w.en||'');I=T.map((t,i)=>({tr:t,en:plain(E[i]||''),ex:'',extr:''}))}
 return I.map((s,i)=>({tr:T[i]||s.tr,en:s.en||'',sentence:s.ex||'',sentence_tr:s.extr||'',from:i+1}))}
// Kart bu işlem için uygun mu: kök kart, anlamı var, ve bölünecek (virgüllü) ya da birleştirilecek (≥2) anlamı var
function can(k){k=rootKey(k);const w=D.words[k];if(!w||w.of||w.sn||!w.tr||!w.note||typeof lxClaudeApply!=='function')return false;const S=info(k);return S.length>1||S.some(s=>parts(s.tr).length>1)}
function snap(k){const o={};for(const kk of[k,...[1,2,3,4,5,6].map(i=>k+'#'+i)])o[kk]=D.words[kk]?JSON.parse(JSON.stringify(D.words[kk])):null;return o}
function apply(k,senses,msg){const before=snap(k);try{lxClaudeApply(k,{senses})}catch(e){for(const[kk,v]of Object.entries(before)){if(v)D.words[kk]=v;else delete D.words[kk]}try{toast('Yapılamadı: '+(e.message||e))}catch(_){}return false}
 try{DV++}catch(_){}try{save()}catch(_){}
 try{undoBar(msg,before);clearTimeout(undoT);const b=document.getElementById('undob');undoT=setTimeout(()=>b&&b.remove(),8000);if(b)b.querySelector('button').addEventListener('click',()=>{try{DV++}catch(_){}setTimeout(()=>reopen(k),50)})}catch(_){}
 return true}
/* v1004: elle yapılan düzeltme denetim kuyruğuna girer (duzeltme.js) */
function mk(k,b,how){try{if(b&&window.lxUed&&lxUed.mark(k,b,how))save()}catch(e){}}
function reopen(k){document.getElementById('sh2')?.remove();try{const n=window._sn;if(n&&n.ok===k&&typeof lxRowOpen==='function')lxRowOpen(k)}catch(_){}try{if(typeof lxDictRowRefresh==='function')lxDictRowRefresh([k])}catch(_){}}
// i. anlamdan pick'teki parçalar (parça sırası) ayrı anlam olur; hemen altına girer
function split(k,i,pick){k=rootKey(k);const S=info(k),s=S[i];if(!s)return false;const P=parts(s.tr),mv=P.filter((_,j)=>pick.includes(j)),st=P.filter((_,j)=>!pick.includes(j));
 if(!mv.length||!st.length){try{toast('Ayrılacak parçayı seç; en az biri yerinde kalmalı.')}catch(_){}return false}if(S.length>=MAXF(k)){try{toast('Kartta en çok '+MAXF(k)+' anlam olur.')}catch(_){}return false}
 // İngilizce: parça sayısı Türkçeyle aynıysa aynı yerden bölünür; değilse yerinde kalır, yenisini otomasyon yazar
 const EP=parts(s.en),par=EP.length===P.length,enS=par?EP.filter((_,j)=>!pick.includes(j)).join(', '):s.en,enM=par?EP.filter((_,j)=>pick.includes(j)).join(', '):'—';
 const N=[...S.slice(0,i),{...s,tr:st.join(', '),en:enS},{tr:mv.join(', '),en:enM,sentence:'',sentence_tr:'',from:0},...S.slice(i+1)];
 const b=window.lxUed?lxUed.senses(k):null;if(!apply(k,N,'Anlam ikiye bölündü'))return false;
 mk(k,b,'bir anlamı ikiye böldü: "'+st.join(', ')+'" ve "'+mv.join(', ')+'"');
 reopen(k);return true}
// i. anlam (i≥1) üstündekiyle birleşir: karşılıklar virgülle eklenir; üstteki anlamın cümlesi, resmi, seviyesi kalır
function merge(k,i){k=rootKey(k);const S=info(k);if(i<1||!S[i])return false;const a=S[i-1],b=S[i],uniq=x=>[...new Set(x)],tr=uniq([...parts(a.tr),...parts(b.tr)]).join(', '),en=uniq([...parts(a.en),...parts(b.en)].filter(x=>x!=='—')).join(', ');
 const N=[...S.slice(0,i-1),{...a,tr,en},...S.slice(i+1)];const ub=window.lxUed?lxUed.senses(k):null;if(!apply(k,N,'Anlamlar birleştirildi'))return false;mk(k,ub,'iki anlamı birleştirdi: "'+tr+'"');reopen(k);return true}

// ---------- pencere
function open(k0){const k=rootKey(k0||(window._sn&&window._sn.ok));const w=D.words[k];if(!w||!can(k)){try{toast('Bu kartta bölünecek ya da birleştirilecek anlam yok.')}catch(_){}return}
 document.getElementById('sh2')?.remove();const S=info(k),m=document.createElement('div');m.id='sh2';m.className='lx-ab-wrap';const full=S.length>=MAXF(k);
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><section class="msh lx-ab" role="dialog" aria-modal="true" aria-label="Anlamı böl ya da birleştir" data-k="${H(k)}"><header class="lx-ab-h"><div><b>Anlamı böl / birleştir</b><small>${H(w.w)}</small></div><button type="button" class="lx-ab-x" aria-label="Kapat" onclick="this.closest('#sh2').remove()">${ic('close')}</button></header>
 <p class="lx-ab-note">Virgülle yazılanlar <b>aynı anlamın</b> eş anlamlısıdır. Anlamı farklı olan parçaya dokun, sonra “Ayrı anlam yap” de.</p>
 <div class="lx-ab-list">${S.map((s,i)=>{const P=parts(s.tr);return`<div class="lx-ab-s" data-i="${i}"><div class="lx-ab-t"><i>${i+1}</i><div class="lx-ab-p">${P.map((p,j)=>P.length>1?`<button type="button" class="lx-ab-c" data-j="${j}" aria-pressed="false">${H(p)}</button>`:`<span class="lx-ab-c one">${H(p)}</span>`).join('')}</div></div>${s.en&&s.en!=='—'?`<small class="lx-ab-en">${H(s.en)}</small>`:''}
 <div class="lx-ab-a">${P.length>1?`<button type="button" class="lx-btn lx-btn-secondary" data-a="split" disabled>${ic('split')}<span>Ayrı anlam yap</span></button>`:''}${i>0?`<button type="button" class="lx-btn lx-btn-ghost" data-a="merge">${ic('merge')}<span>Üstteki anlamla birleştir</span></button>`:''}</div></div>`}).join('')}</div>
 ${full?`<p class="lx-ab-note warn">Kartta ${MAXF(k)} anlam var; yeni anlam açılamaz, yalnız birleştirilebilir.</p>`:''}<button type="button" class="lx-btn lx-btn-ghost lx-ab-close" onclick="this.closest('#sh2').remove()">Kapat</button></section>`;
 document.body.append(m);
 m.addEventListener('click',e=>{const c=e.target.closest('.lx-ab-c[data-j]');if(c){const on=c.getAttribute('aria-pressed')!=='true',box=c.closest('.lx-ab-s'),all=[...box.querySelectorAll('.lx-ab-c[data-j]')];c.setAttribute('aria-pressed',String(on));c.classList.toggle('on',on);const n=all.filter(x=>x.classList.contains('on')).length,b=box.querySelector('[data-a=split]');if(b)b.disabled=full||!n||n===all.length;return}
  const a=e.target.closest('[data-a]');if(!a)return;const box=a.closest('.lx-ab-s'),i=+box.dataset.i;
  if(a.dataset.a==='split')split(k,i,[...box.querySelectorAll('.lx-ab-c.on')].map(x=>+x.dataset.j));
  else if(a.dataset.a==='merge'){const s=info(k)[i],extra=(s.sentence?' Bu anlamın örnek cümlesi':'')+(s.sentence?' ve resmi karttan çıkar.':'');if(confirm((i+1)+'. anlam üstteki anlamla birleşsin mi?'+extra))merge(k,i)}})}
window.lxAnlam={open,can,split,merge,info,parts};
})();
