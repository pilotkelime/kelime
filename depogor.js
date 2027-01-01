// v920 (Pilot 24.12: "depodaki kelimeleri de görüntüleyebileceğim bir kısa yol geçici olarak yap"): SÖZLÜK DEPOSU GÖRÜNTÜLEYİCİ — GEÇİCİ.
// Yalnız OKUR (telefondaki 'lexora-sozluk' veritabanı, sozlukdepo.js doldurur); hesaptaki kelimelere, seviyelere, Drive'a dokunmaz.
// Kaldırmak için: bu dosya + index.html/sw.js satırındaki adı + lemma.js'teki .lxdg-open düğmesi + sozlukdepo.js'teki lxSozluk.all.
(function(){
const LN={en:'İngilizce',de:'Almanca',ru:'Rusça',es:'İspanyolca'},STEP=60;let PIC=false,PN=null,URLS=new Map();let L='en',Q='',SORT='az',ROWS=[],HIT=[],shown=0,dl=null,seq=0,t=0;
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const B=s=>E(s).replace(/&lt;b&gt;/g,'<b>').replace(/&lt;\/b&gt;/g,'</b>');/* paketten gelen metinde yalnız kalın yazıya izin var */
const plain=s=>String(s||'').replace(/<[^>]*>/g,''),low=s=>plain(s).toLocaleLowerCase('tr');
const NUM=n=>n.toLocaleString('tr');
const CSS=`dialog.lxdg-v{box-sizing:border-box;width:100vw;max-width:680px;height:100dvh;max-height:none;margin:0 auto;padding:0;border:0;background:var(--bg);color:var(--fg);overflow:hidden}
dialog.lxdg-v[open]{display:flex;flex-direction:column}.lxdg-v .lxdg-h{flex:none;padding:calc(8px + env(safe-area-inset-top)) 12px 8px;background:var(--card);border-bottom:1px solid var(--line)}
.lxdg-v .lxdg-t{display:flex;align-items:center;gap:8px}.lxdg-v .lxdg-t h2{flex:1;margin:0;font-size:20px;line-height:1.2}.lxdg-v .lxdg-t button{flex:none;width:44px;height:44px;margin:0;padding:0;border:0;background:none;font-size:22px}
.lxdg-v .lxdg-l{display:flex;gap:6px;margin:6px 0}.lxdg-v .lxdg-l button{flex:1;min-width:0;min-height:44px;margin:0;padding:4px;font-size:15px;font-weight:600;line-height:1.2}.lxdg-v .lxdg-l small{display:block;font-weight:400;opacity:.75;font-size:12px}
.lxdg-v .lxdg-l button[aria-pressed=true]{background:var(--ac);border-color:var(--ac);color:var(--bg)}
.lxdg-v .lxdg-q{display:flex;gap:6px}.lxdg-v .lxdg-q input{flex:1;min-width:0;min-height:44px;margin:0;font-size:16px}.lxdg-v .lxdg-q button{flex:none;min-height:44px;margin:0;font-size:14px}
.lxdg-v .lxdg-c{margin:6px 2px 0;font-size:13px;opacity:.75}.lxdg-v .lxdg-b{flex:1;overflow:auto;overscroll-behavior:contain;padding:4px 12px calc(20px + env(safe-area-inset-bottom))}
.lxdg-v details{border-bottom:1px solid var(--line)}.lxdg-v summary{display:block;list-style:none;cursor:pointer;padding:10px 2px;min-height:44px;box-sizing:border-box}.lxdg-v summary::-webkit-details-marker{display:none}
.lxdg-v .lxdg-w{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.lxdg-v .lxdg-w b{font-size:18px;overflow-wrap:anywhere}.lxdg-v .lxdg-w small{opacity:.7;font-size:12px}.lxdg-v .lxdg-m{font-size:15px;opacity:.9;overflow-wrap:anywhere}
.lxdg-v .lxdg-in{padding:0 2px 12px;overflow-wrap:anywhere}.lxdg-v .lxdg-s{margin:0 0 10px;padding:10px 12px;border-radius:12px;background:var(--card);border:1px solid var(--line)}.lxdg-v .lxdg-s p{margin:4px 0 0}.lxdg-v .lxdg-s .t{opacity:.8}.lxdg-v .lxdg-s .e{font-size:14px;opacity:.75}
.lxdg-v .lxdg-p{margin:8px 0 0;font-size:13px;opacity:.75}.lxdg-v .lxdg-p img{display:block;max-width:100%;max-height:52vh;margin:0 auto;border-radius:12px}.lxdg-v .lxdg-p.on{opacity:1}.lxdg-v .lxdg-q button[aria-pressed=true]{background:var(--ac);border-color:var(--ac);color:var(--bg)}
.lxdg-v .lxdg-g{display:flex;gap:8px;margin-top:8px;overflow-x:auto}.lxdg-v .lxdg-g span{flex:none;width:132px;aspect-ratio:3/4;border-radius:12px;background:var(--line);overflow:hidden}.lxdg-v .lxdg-g img{display:block;width:100%;height:100%;object-fit:cover}
.lxdg-v .lxdg-k{font-size:14px;margin:0 0 8px}.lxdg-v .lxdg-in button{min-height:44px;margin:0}
.ddline{display:flex;align-items:center;gap:8px}.ddline .dcount{flex:1;min-width:0}.dtool .lxdg-open.dtb{flex:none;margin-inline-start:auto;justify-content:center;padding:0 12px}.dtool .lxdg-open.dtb+.dselbtn.dtb{margin-inline-start:0}@media(max-width:400px){.dtool .lxdg-open.dtb{padding:0 9px}}`;
function own(w){try{const x=D.words[typeof wkey==='function'?wkey(L,w):L+':'+w.toLowerCase()];return!!(x&&(x.s==1||x.s==2||x.s==3||x.of))}catch(e){return false}}
// v1228 (Pilot 31.12: "resimlerini indirmeden depo diye baktığım kelimelerde de görebilir miyim? Durum nedir bilmek istiyorum", kılavuz R43)
const key=w=>typeof wkey==='function'?wkey(L,w):L+':'+w.toLowerCase(),hash=(r,i)=>lxSlotHash(key(r.w),lxSlotPlain(r.c.senses[i].sentence)),DR=()=>window.lxDepoResim?lxDepoResim.ids():{ids:{},redo:{}};
function mine(r,i){try{const k=key(r.w),w=D.words[k];if(!w||w.of)return'';const h=hash(r,i),s=lxSlotInfo(w).find(s=>s.img&&s.ex&&lxSlotHash(k,s.ex)===h);return s?s.img:''}catch(e){return''}}
const has=(r,S)=>r.c.senses.reduce((n,s,i)=>n+(S.ids[L+hash(r,i)]&&!S.redo[L+hash(r,i)]||mine(r,i)?1:0),0);
async function pics(my){const S=DR();let n=0,k=0;for(const r of ROWS){if(++k%400===0){await new Promise(z=>setTimeout(z,0));if(my!==seq||!dl)return}n+=r.pn=has(r,S);if(r.pn){let m=0;r.c.senses.forEach((x,i)=>{const v=S.t&&S.t[L+hash(r,i)]||0;if(v>m)m=v});r.pt=m}}if(my!==seq||!dl)return;PN=n;if(PIC)list();else{count();dl.querySelectorAll('.lxdg-b details').forEach(e=>{const r=HIT[+e.dataset.i],b=e.querySelector('[data-pn]');if(r&&b)b.textContent=pnTxt(r)})}}
const pnTxt=r=>r.pn?' · 🖼'+(r.c.senses.length>1?' '+r.pn+'/'+r.c.senses.length:''):'';
async function show(box,r){const l=L,d=dl,S=DR();for(const p of box.querySelectorAll('.lxdg-p')){const i=+p.dataset.p,h=hash(r,i),id=l+h,say=t=>{p.textContent=t};const put=b=>{const u=URLS.get(id)||URL.createObjectURL(b);URLS.set(id,u);const m=new Image();m.alt='';m.src=u;p.replaceChildren(m);p.classList.add('on')};
  try{const m=mine(r,i);if(URLS.has(id)){put();continue}if(m){const b=await getImg(m);if(dl!==d)return;if(b&&b.size){put(b);continue}}
   if(S.redo[id]){say('🖼 Resim hatalı bulundu, yeniden çizilecek.');continue}if(!S.ids[id]){say('🖼 Resim henüz çizilmedi.');continue}
   say('🖼 Resim geliyor…');const b=await lxDepoResim.peek(l,h);if(dl!==d)return;if(b)put(b);else say('🖼 Resim bulunamadı.')}catch(e){if(dl===d)say('🖼 Resim hazır ama Drive’a ulaşılamadı.')}}}
const row=(r,i)=>{const c=r.c;return`<details data-i="${i}"><summary><span class="lxdg-w"><b>${E(r.w)}</b><small>${E(c.pos)} · ${E(c.cefr)}${own(r.w)?' · sözlüğünde':''}<span data-pn>${pnTxt(r)}</span></small></span><span class="lxdg-m">${E(c.senses.map(s=>s.tr).join(' / '))}</span>${PIC&&r.pn?gal(r):''}</summary></details>`};
// v1238 (R46, Pilot 01.01.2027: "kendi sözlüğüm gibi üretilen resimlere de bakabileyim"): "Resimli" açıkken kartlar resimleriyle dizilir, en yeni çizilen önce; resim yalnız ekrana gelince iner, telefona kaydedilmez
const gal=r=>{const S=DR();return'<span class="lxdg-g">'+r.c.senses.map((s,i)=>S.ids[L+hash(r,i)]&&!S.redo[L+hash(r,i)]||mine(r,i)?'<span data-h="'+i+'"></span>':'').join('')+'</span>'};
let IO=null;const QU=[];let run=0;
async function thumb(e,r,i,l,d){const h=hash(r,i),id=l+h;try{let u=URLS.get(id);if(!u){let b=null;const m=mine(r,i);if(m)b=await getImg(m);if(!(b&&b.size))b=await lxDepoResim.peek(l,h);if(dl!==d||L!==l||!b)return;u=URLS.get(id)||URL.createObjectURL(b);URLS.set(id,u)}if(dl!==d||!e.isConnected)return;const m=new Image();m.alt='';m.loading='lazy';m.src=u;e.replaceChildren(m)}catch(_){}}
function pump(){while(run<3&&QU.length){const f=QU.shift();run++;f().finally(()=>{run--;pump()})}}
function watch(){if(!PIC||!dl)return;const d=dl,l=L;if(!IO)IO=new IntersectionObserver(es=>{for(const x of es)if(x.isIntersecting){IO.unobserve(x.target);const g=x.target,r=HIT[+g.closest('details').dataset.i];if(!r)continue;for(const e of g.querySelectorAll('[data-h]'))QU.push(()=>thumb(e,r,+e.dataset.h,l,d))}pump()},{root:dl.querySelector('.lxdg-b'),rootMargin:'300px'});dl.querySelectorAll('.lxdg-g:not([data-o])').forEach(g=>{g.dataset.o=1;IO.observe(g)})}
const body=r=>{const c=r.c;return`<div class="lxdg-in">${c.forms?`<p class="lxdg-k">${E(c.forms)}</p>`:''}${c.senses.map((s,i)=>`<div class="lxdg-s"><b>${c.senses.length>1?i+1+'. ':''}${E(s.tr)}</b><p class="e">${E(s.en)}</p><p lang="${L}">${B(s.sentence)}</p><p class="t">${B(s.sentence_tr)}</p><div class="lxdg-p" data-p="${i}"></div></div>`).join('')}<p class="lxdg-k">💡 ${B(c.hint)}</p><button type="button" data-say>🔊 Dinle</button></div>`};
const $q=s=>dl.querySelector(s);
function more(){if(shown>=HIT.length)return;const n=Math.min(HIT.length,shown+STEP);$q('.lxdg-b').insertAdjacentHTML('beforeend',HIT.slice(shown,n).map((r,i)=>row(r,shown+i)).join(''));shown=n;watch()}
function count(){const q=low(Q).trim(),w=window.lxGemOut&&lxGemOut.dep?lxGemOut.dep(L):0;$q('.lxdg-c').textContent=(PIC&&!q?NUM(HIT.length)+' resimli kart, en yeni çizilen önce':q?NUM(HIT.length)+' sonuç':NUM(HIT.length)+' hazır kart')+(PN==null?'':' · 🖼 '+NUM(PN)+' resim hazır'+(w?', '+NUM(w)+' resim Gemini’de sırada':''))}
function list(){const q=low(Q).trim(),b=$q('.lxdg-b');QU.length=0;if(IO){IO.disconnect();IO=null}let a=PIC?ROWS.filter(x=>x.pn).sort((x,y)=>(y.pt||0)-(x.pt||0)):ROWS;
 if(q){const p=x=>x.lw===q?0:x.lw.startsWith(q)?1:x.lw.includes(q)?2:x.lt.split(/[,/] */).includes(q)?3:4;a=a.filter(x=>x.lw.includes(q)||x.lt.includes(q)).map(x=>[p(x),x]).sort((m,n)=>m[0]-n[0]).map(x=>x[1])}
 HIT=a;shown=0;b.innerHTML='';b.scrollTop=0;count();
 if(!a.length)b.innerHTML=`<p>${q?'Bu aramaya uyan kart depoda yok.':PIC?(PN==null?'Resimlere bakılıyor…':'Bu dilde depoda henüz resimli kart yok.'):'Depo bu telefona henüz inmemiş. Yenile düğmesine (⟳) dokun.'}</p>`;more()}
function sort(){if(SORT==='az'){const c=new Intl.Collator(L,{sensitivity:'base'});ROWS.sort((a,b)=>c.compare(a.w,b.w))}else{const key=r=>{const m=/-(\d{8})-(\d+)/.exec(r.f||'')||[0,'0','0'];return m[1]+'-'+String(+m[2]%1000).padStart(4,'0')};ROWS.sort((a,b)=>key(a)<key(b)?1:key(a)>key(b)?-1:0)}}
async function load(){clearTimeout(t);/* bekleyen arama yenilemesi açılan satırı kapatmasın */const my=++seq,l=L;PN=null;$q('.lxdg-c').textContent='Yükleniyor…';dl.querySelectorAll('.lxdg-l button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
 const a=await lxSozluk.all(l);if(my!==seq||!dl)return;ROWS=a.map(r=>({...r,lw:low(r.w),lt:low(r.c.senses.map(s=>s.tr).join(', '))}));sort();list();pics(my);/* Drive'daki yeni resimler */if(window.lxDepoResim&&navigator.onLine)lxDrv.ftok(false).then(t=>lxDepoResim.index(t)).then(()=>{if(my===seq&&dl)pics(my)}).catch(()=>{})}
async function counts(){for(const l in LN){const n=await lxSozluk.all(l,true),e=dl&&$q('.lxdg-l [data-l='+l+'] small');if(e)e.textContent=NUM(n)}}
window.lxDepoGor=function(){if(dl)return;if(!window.lxSozluk)return;const now=typeof lang==='function'?lang():'en';L=LN[now]?now:'en';Q='';SORT='az';PIC=false;
 dl=document.createElement('dialog');dl.className='lxdg-v';dl.setAttribute('aria-label','Sözlük deposu');
 dl.innerHTML=`<div class="lxdg-h"><div class="lxdg-t"><h2>📚 Sözlük deposu</h2><button type="button" data-r aria-label="Depoyu yenile" title="Yenile">⟳</button><button type="button" class="lx-std-x" data-x aria-label="Kapat">✕</button></div><div class="lxdg-l">${Object.keys(LN).map(l=>`<button type="button" data-l="${l}">${LN[l]}<small>…</small></button>`).join('')}</div><div class="lxdg-q"><input type="search" placeholder="Kelime ya da Türkçesi" aria-label="Depoda ara" autocapitalize="off" autocomplete="off" spellcheck="false"><button type="button" data-g aria-pressed="false">🖼 Resimli</button><button type="button" data-s>A–Z</button></div><div class="lxdg-c" aria-live="polite"></div></div><div class="lxdg-b"></div>`;
 document.body.appendChild(dl);const d=dl;d.addEventListener('close',()=>{seq++;try{speechSynthesis.cancel()}catch(e){}d.remove();dl=null;QU.length=0;if(IO){IO.disconnect();IO=null}for(const u of URLS.values())URL.revokeObjectURL(u);URLS.clear();ROWS=[];HIT=[]});
 $q('input').oninput=e=>{Q=e.target.value;clearTimeout(t);t=setTimeout(()=>{if(dl===d)list()},120)};
 $q('.lxdg-b').addEventListener('scroll',e=>{const b=e.target;if(b.scrollTop+b.clientHeight>b.scrollHeight-900)more()},{passive:true});
 d.addEventListener('toggle',e=>{const x=e.target;if(x.tagName==='DETAILS'&&x.open&&!x.querySelector('.lxdg-in')){const r=HIT[+x.dataset.i];x.insertAdjacentHTML('beforeend',body(r));show(x,r)}},true);
 d.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.x!=null)return d.close();
  if(b.dataset.l){L=b.dataset.l;return load()}
  if(b.dataset.g!=null){PIC=!PIC;b.setAttribute('aria-pressed',PIC);return list()}
  if(b.dataset.s!=null){SORT=SORT==='az'?'new':'az';b.textContent=SORT==='az'?'A–Z':'En yeni';sort();return list()}
  if(b.dataset.say!=null){const r=HIT[+b.closest('details').dataset.i];return speak(r.w,L)}
  if(b.dataset.r!=null){if(b.disabled)return;b.disabled=true;$q('.lxdg-c').textContent='Drive’dan yeni paketler alınıyor…';let n=0;try{n=await lxSozluk.sync(true)}catch(_){}try{await lxDepoResim.refresh()}catch(_){}if(dl!==d)return;b.disabled=false;await load();counts();try{toast(n?'📚 Yeni kartlar geldi.':'Yeni paket yok ya da Drive’a ulaşılamadı.',4000)}catch(_){}}});
 d.showModal();load();counts()};
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:CSS}));
})();
