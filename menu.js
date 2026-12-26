// v939 (Pilot 25.12: "şu görselleri güzelleştir; tüm uygulamada aynı esaslar standart olsun, tek tek söyletme"): TEK MENÜ KALIBI.
// Alttan açılan bütün işlem menüleri (#sh2 > .msh, doğrudan düğmeli) ekrana gelmeden burada aynı biçime sokulur:
//   başlık + sağ üstte ✕ ("Kapat" düğmesinin kendisi) · soldan hizalı satır: simge kutusu, ad, sağda ok ya da seçim işareti · silme en altta ve kırmızı.
// SİMGE SÖZLÜĞÜ TEK: bir komutun simgesi yalnız LX_ACT'te değişir, uygulamanın her yerinde değişir. Yeni menü yazarken düz <button>Ad</button> yeter; simge/emoji ekleme.
(function(){
const LX_ACT=[
 [/^(Kursa git|Kursu aç|Kursa bak|Dersi aç)/,'bookopen'],[/playlist/i,'music'],[/biten dersler/i,'checkc'],[/^Başka kursa|^Taşı/,'move'],[/^Etiket/,'tag'],[/^Metni temizle/,'broom'],
 [/^Birden çok seç|^Seç\b/,'select'],[/^Kurs bilgisi|istatisti/i,'chart'],[/ders ekle|^Anlam ekle|^Yeni\b|^＋/i,'plus'],[/^Elle sırala/,'hand'],[/sırala/i,'sort'],[/^Seviye/,'level'],[/^Kategori/,'folder'],
 [/^Adını değiştir|düzenle/i,'edit'],[/^Bu dile geç/,'translate'],[/^Listeden kaldır|gizle/i,'eyeoff'],[/^Geri yükle|^Geri al/,'undo'],[/yenile|yeniden|sıfırla/i,'repeat'],[/indir/i,'download'],[/^Ses ekle/,'upload'],[/yükle/i,'upload'],[/sözlük/i,'dictionary'],[/ayar/i,'gear'],
 [/\bsil\b|\bSil\b|boşalt/i,'trash']];
window.LX_ACT=LX_ACT;
const act=t=>{const r=LX_ACT.find(x=>x[0].test(t));return r?r[1]:''},SKIP='.reader-prefs,.lvpick,.lx-mv,.lesson-words-sheet,.lesson-jump,.lfs,.lxfin,.depo-sh,.lx-trash,.plsheet,.px,.lqstats,.ad-set,.lx-menu';
const EMO=/^[\s✓]*(?:[\p{Extended_Pictographic}♪＋↕☑✎✋]\uFE0F?\s*)+/u,ic=n=>typeof lxIcon==='function'?lxIcon(n,'solo'):'';
function dress(s){if(!s||s.matches(SKIP))return;const bs=[...s.children].filter(e=>e.tagName==='BUTTON');if(!bs.length&&!s.matches('.lx-langsh'))return;s.classList.add('lx-menu');s.setAttribute('role','dialog');s.setAttribute('aria-modal','true');
 const T=b=>b.textContent.replace(/\s+/g,' ').trim(),first=s.firstElementChild;
 // başlık + ✕
 if(first&&first.matches('.lx-langsh-h')){first.classList.add('lx-mh');const d=document.createElement('div'),x=first.querySelector('button');d.append(first.querySelector('b'));first.prepend(d);if(x)x.classList.add('lx-mx')}
 if(first&&first.tagName==='B'){const h=document.createElement('div');h.className='lx-mh';s.prepend(h);const d=document.createElement('div');h.append(d);d.append(first);first.innerHTML=first.innerHTML.replace(EMO,'');if(s.children[1]&&s.children[1].tagName==='SMALL'&&!s.children[1].classList.contains('lvg'))d.append(s.children[1]);
  const ex=h.querySelector('small button,.lxi-b');const k=bs.filter(b=>T(b)==='Kapat'||bs.length>4&&T(b)==='Vazgeç').pop();if(k){k.classList.add('lx-mx');k.setAttribute('aria-label','Kapat');k.title='Kapat';k.removeAttribute('style');k.innerHTML=ic('close');h.append(k)}s.setAttribute('aria-label',first.textContent.trim())}
 const form=!!s.querySelector('input,select,textarea'),rows=[...s.children].filter(e=>e.tagName==='BUTTON'),confirm=rows.some(b=>/^Vazgeç$/.test(T(b)))&&rows.length<=3;
 if(form||confirm){rows.forEach(b=>{b.classList.add('lx-mb');const t=T(b).replace(EMO,'');if(/^Vazgeç$/.test(t))b.classList.add('ghost');else if(/\bsil\b/i.test(t)){b.classList.add('danger');b.removeAttribute('style')}else if(/^(Kaydet|Ekle)/.test(t))b.classList.add('main');if(!b.querySelector('b,div'))b.textContent=t});return}
 // seçim menüsü (sıralama, görünüm, seviye): simge yok, seçilende sağda ✓
 const pick=s.matches('.lsort:not(.lx-langsh),.lvm')||rows.some(b=>/^✓/.test(b.textContent.trim())||b.classList.contains('on')&&!b.classList.contains('lx-plbtn')),out=[];
 rows.forEach(b=>{if(b.classList.contains('clo')){b.classList.add('lx-mr');out.push(b);return}
  if(b.querySelector('.sort-choice')){b.classList.add('lx-mr','pick');const c=b.querySelector('.sort-ck');if(c){c.classList.add('lx-mc');c.innerHTML=b.classList.contains('on')?ic('check'):''}out.push(b);return}
  const raw=b.textContent.trim(),on=/^✓/.test(raw)||b.classList.contains('on'),t=T(b).replace(EMO,'').replace(/^✓\s*/,''),del=!pick&&/\bsil\b/i.test(t),p=t.split(' · '),n=pick?'':act(t);b.removeAttribute('style');b.classList.add('lx-mr');if(pick)b.classList.add('pick');if(del)b.classList.add('danger');if(on)b.classList.add('on');
  b.innerHTML=(n?`<span class="lx-mi">${ic(n)}</span>`:'')+`<span class="lx-mt"></span>`+(p.length>1&&!pick?'<small class="lx-mv2"></small>':'')+(pick?`<span class="lx-mc">${on?ic('check'):''}</span>`:del?'':`<span class="lx-mg">${ic('chevron')}</span>`);
  b.querySelector('.lx-mt').textContent=pick?t:p[0];const v=b.querySelector('.lx-mv2');if(v)v.textContent=p.slice(1).join(' · ');if(pick)b.setAttribute('aria-pressed',String(on));out.push(b)});
 // silme hep en altta; gruplar köşeli tek kutu
 out.filter(b=>b.classList.contains('danger')).forEach(b=>s.append(b));
 const L=[...s.children];L.forEach((e,i)=>{if(!e.classList.contains('lx-mr'))return;const a=L[i-1],z=L[i+1],g=x=>x&&x.classList.contains('lx-mr')&&x.classList.contains('danger')===e.classList.contains('danger');if(!g(a))e.classList.add('lx-gf');if(!g(z))e.classList.add('lx-gl')})}
window.lxMenuDress=dress;
const go=()=>new MutationObserver(R=>{for(const r of R)for(const n of r.addedNodes)if(n.nodeType===1&&(n.id==='sh2'||n.classList.contains('rmenu2')))try{dress(n.querySelector(':scope>.msh'))}catch(e){}}).observe(document.body,{childList:true});
if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
})();
