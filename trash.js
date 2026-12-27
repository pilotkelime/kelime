// v800: Çöp kutusu — silinen kelime, ders ve kurs 7 gün saklanır, sonra kendiliğinden kalıcı silinir. Kayıt D.trash'te (bu cihaza özel, eşitlenmez):
// [{id,at,kind:'word'|'lesson'|'course',n,l,words?,texts?:[[sıra,ders]],courses?}]. Geri yüklenen ders/kurs yeni kimlik alır (eski kimlik D.gone'da, eşitleme yeniden silmesin).
(function(){
const KEEP=7*864e5,cp=o=>JSON.parse(JSON.stringify(o));
const list=()=>D.trash=Array.isArray(D.trash)?D.trash:[];
const put=e=>{list().unshift({id:uid('z'),at:Date.now(),...e});if(D.trash.length>300)drop(D.trash.splice(300))};
// kalıcı silinen dersin yerel ses dosyası, başka ders ya da çöpteki kayıt kullanmıyorsa kaldırılır
function drop(es){if(!('caches'in window))return;const used=new Set(D.texts.map(t=>t.au));list().forEach(e=>(e.texts||[]).forEach(x=>used.add(x[1].au)));es.forEach(e=>(e.texts||[]).forEach(([,t])=>{if(t.auLocal&&t.au&&!used.has(t.au))caches.open('lexora-audio').then(c=>c.delete(t.au)).catch(()=>{})}))}
function purge(){if(!Array.isArray(D.trash)||!D.trash.length)return;const old=D.trash.filter(e=>Date.now()-e.at>KEEP);if(!old.length)return;D.trash=D.trash.filter(e=>!old.includes(e));drop(old);saveUi()}
function words(keys){const w={},ks=new Set();for(const k of keys){if(D.words[k])ks.add(k);for(let i=1;i<=8;i++)if(D.words[k+'#'+i])ks.add(k+'#'+i)}ks.forEach(k=>w[k]=cp(D.words[k]));const mains=Object.keys(w).filter(k=>!k.includes('#')||!w[k.split('#')[0]]);if(!mains.length)return;
 put({kind:'word',l:mains[0].slice(0,2),n:mains.length>1?mains.length+' kelime: '+mains.slice(0,4).map(k=>w[k].w||k.slice(3)).join(', ')+(mains.length>4?'…':''):(w[mains[0]].w||mains[0].slice(3)),words:w})}
// ids: silinecek dersler; cids: silinecek (boş kalan) kurslar — silmeden ÖNCE çağrılır
function lessons(ids,cids){const S=new Set(ids),C=(cids||[]).map(id=>courseOf(id)).filter(Boolean),T=D.texts.map((t,i)=>[i,t]).filter(x=>S.has(x[1].id));if(!T.length&&!C.length)return;const one=T[0]&&T[0][1],crs=(cids||[]).length&&C[0];
 put({kind:crs?'course':'lesson',l:(one||C[0]).l,n:crs?C[0].n+' · '+T.length+' ders':T.length>1?T.length+' ders: '+T.slice(0,3).map(x=>x[1].n||'Ders').join(', ')+(T.length>3?'…':''):(one.n||'Ders'),texts:cp(T),courses:cp(C),cn:one&&(courseOf(one.c)||{}).n})}
function restore(id){const e=list().find(x=>x.id===id);if(!e)return;let skip=0;
 if(e.words)for(const[k,w]of Object.entries(e.words)){if(D.words[k]&&D.words[k].s){skip++;continue}D.words[k]=cp(w)}
 if(e.texts){const cm={},tm={};(e.courses||[]).forEach(c=>{const same=D.courses.find(x=>x.l===c.l&&x.n===c.n);if(same)cm[c.id]=same.id;else{const n={...cp(c),id:uid('c')};cm[c.id]=n.id;D.courses.push(n)}});
  e.texts.forEach(([i,t0])=>{const t=cp(t0);tm[t.id]=t.id=uid('t');tm[t0.id]=t.id;if(cm[t.c])t.c=cm[t.c];else if(!courseOf(t.c)){const nm=e.cn||'Derslerim';let c=D.courses.find(x=>x.l===t.l&&x.n===nm);if(!c){c={id:uid('c'),l:t.l,n:nm,at:Date.now()};D.courses.push(c)}t.c=c.id}D.texts.splice(Math.min(i,D.texts.length),0,t);if(cur>=i&&D.texts.length>1)cur++});if(cur>=D.texts.length)cur=0;
  Object.values(D.playlists||{}).forEach(p=>(p&&p.lists||[]).forEach(q=>{if(Array.isArray(q.ids))q.ids=q.ids.map(x=>tm[x]||x)}))}
 D.trash=D.trash.filter(x=>x!==e);save();toast(skip?'Geri yüklendi · '+skip+' kelime zaten sözlükte':'✓ Geri yüklendi: '+e.n);draw();view()}
function del(id){const es=list().filter(x=>id==='*'||x.id===id);if(!es.length)return;if(!confirm(id==='*'?'Çöp kutusu boşaltılsın mı? Geri alınamaz.':'“'+es[0].n+'” kalıcı olarak silinsin mi?'))return;D.trash=D.trash.filter(x=>!es.includes(x));drop(es);saveUi();view()}
function view(){purge();document.getElementById('sh2')?.remove();const L=list().filter(e=>e.kind!=='word'||Object.keys(e.words).some(k=>!D.words[k]||!D.words[k].s)),m=document.createElement('div'),K={word:['dictionary','Kelime'],lesson:['text','Ders'],course:['books','Kurs']};m.id='sh2';
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><section class="msh lx-trash" role="dialog" aria-modal="true" aria-label="Çöp kutusu"><header class="reader-prefs-head"><div><small>7 GÜN SAKLANIR</small><b>Çöp kutusu</b></div><button type="button" class="rp-close" onclick="this.closest('#sh2').remove()" aria-label="Kapat">${lxIcon('close','solo')}</button></header>
 <div class="tr-list">${L.length?L.map(e=>{const g=Math.max(1,Math.ceil((KEEP-(Date.now()-e.at))/864e5));return`<div class="tr-row"><span class="tr-i">${lxIcon(K[e.kind][0],'solo')}</span><span class="tr-t"><b>${esc(e.n)}</b><small>${FLAG[e.l]||''} ${K[e.kind][1]} · ${g} gün kaldı</small>${e.kind==='course'&&(e.texts||[]).length?`<small class="tr-ls">${esc(e.texts.slice(0,3).map(x=>x[1].n||'Ders').join(', '))}${e.texts.length>3?` ve ${e.texts.length-3} ders daha`:''}</small>`:''}</span><button type="button" onclick="lxTrash.restore('${e.id}')" aria-label="Geri yükle">${lxIcon('undo','solo')}<span>Geri yükle</span></button><button type="button" class="d" onclick="lxTrash.del('${e.id}')" aria-label="Kalıcı sil">${lxIcon('trash','solo')}</button></div>`}).join(''):'<p class="tr-e">Çöp kutusu boş.</p>'}</div>${L.length?'<button type="button" class="tr-all" onclick="lxTrash.del(\'*\')">Çöp kutusunu boşalt</button>':''}</section>`;document.body.append(m)}
window.lxTrash={words,lessons,restore,del,view,purge,count:()=>(D.trash||[]).length};
(function w(){if(window.booted)purge();else setTimeout(w,3000)})();
})();
