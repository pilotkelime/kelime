/* Kütüphane düzeni (v676): tek satır tür sekmesi + tek süzgeç sayfası + kısa sıralama.
   library.js'teki libBody/libViewMenu/libSortMenu/libSortSet/crowHtml/libSet/libCatOpen/lxHomeCats burada yeniden tanımlanır.
   Veri değişmez: kategori birleştirme yalnız gösterimde (c.cat aynen kalır). Süzgeç cihazda: localStorage 'lexora-libf'. */
const LIB_KINDS=[['courses','Tümü'],['video','Video'],['audio','Sesli'],['read','Okuma']];// v847: 'Listeler' sekmesi kalktı
const LIB_ICO={playlist:'headphones',courses:'books',video:'video',audio:'speaker',read:'bookopen'};// v847: sekme sembolleri
const LIB_GICO={lv:'chart',st:'target',cat:'folder',tag:'tag'},LIB_STICO={new:'star',prog:'play',done:'check'};// v848: gruplama sembolleri
const LIB_SORTS=[['smart','Akıllı sıra','Seviye ve numara sırası'],['name','Ada göre','A–Z'],['recent','En yeni','Son eklenen ve değişenler üstte'],['progress','İlerleme','En çok ilerlediklerin üstte']];
const LIB_SORTSHORT={smart:'Akıllı',name:'A–Z',recent:'En yeni',progress:'İlerleme',manual:'Elle',level:'Seviye',category:'Kategori'};
const LIB_LV=['','A1','A2','B1','B2','C1','C2'];
const LIB_LVN=['','Başlangıç','Temel','Orta','Orta üstü','İleri','Ustalık'];
const LIB_ST=[['new','Başlanmamış'],['prog','Devam eden'],['done','Biten']];
// Dağınık kategori adları (LingQ paketleri, otomatik kurallar) tek listeye toplanır
const LIB_CATS=[
 ['Kitap ve Hikâye',/kitap|book|hik[aâ]ye|stor(y|ies)|roman|novel|fiction|kurgu|masal/],
 ['Haber',/haber|news|g[uü]ndem/],
 ['Podcast',/podcast|dinleme|radyo|radio/],
 ['Bilim ve Teknoloji',/bilim|tekn|scien|tech/],
 ['İş ve Kariyer',/(^|[^a-zçğıöşü])i[sş]([^a-zçğıöşü]|$)|kariyer|finans|business|career|ekonomi/],
 ['Havacılık ve Askerî',/havac|asker|aviation|military|u[cç]ak/],
 ['Tarih ve Kültür',/tarih|k[uü]lt[uü]r|histor|culture|sanat/],
 ['Yaşam ve Seyahat',/ya[sş]am|geli[sş]im|seyahat|yemek|travel|food|sa[gğ]l[iı]k|health|self/],
 ['Dil Öğrenme',/dil [oö][gğ]ren|language|gramer|grammar/],
 ['Günlük Konuşma',/konu[sş]ma|sohbet|conversation|diyalog|dialog/],
 ['Video',/^video$/]];
function lxCatName(raw){raw=String(raw||'').trim().replace(/\s+/g,' ');if(!raw)return'';const s=raw.toLocaleLowerCase('tr');for(const[n,re]of LIB_CATS)if(re.test(s))return n;return raw}
// v847: gruplama. Filtre penceresinde başlığa (Seviye, Durum, Kategori, Etiket) dokununca kütüphane ona göre kutulara ayrılır (libF.show='k', libF.grp)
const LIB_GRP={lv:'Seviye',st:'Durum',cat:'Kategori',tag:'Etiket'},LIB_GRPS={lv:'Seviyeler',st:'Durumlar',cat:'Kategoriler',tag:'Etiketler'};
const libGrpName=(g,v)=>g==='lv'?(LIB_LV[+v]||'Seviyesi belli değil'):g==='st'?(LIB_ST.find(x=>x[0]===v)||[0,v])[1]:v==='-'?(g==='cat'?'Kategorisiz':'Etiketsiz'):v;
const libGrpKeys=(g,m)=>g==='lv'?[String(m.lv)]:g==='st'?[m.st]:g==='cat'?[m.cat||'-']:m.tg.size?[...m.tg]:['-'];
const libGrpFree=g=>g==='lv'?!libF.lv.length:!libF[g];
let libF=(()=>{const d={show:'k',grp:'cat',lv:[],cat:'',st:'',tag:''};try{const s=JSON.parse(localStorage.getItem('lexora-libf')||'{}');if(s&&typeof s==='object'){if(s.show==='l'||s.v2&&s.show==='c')d.show=s.show;if(LIB_GRP[s.grp])d.grp=s.grp;if(Array.isArray(s.lv))d.lv=s.lv.filter(x=>x>=0&&x<=6);for(const k of['cat','st','tag'])if(typeof s[k]==='string')d[k]=s[k]}}catch(e){}return d})();
function libFSave(){try{localStorage.setItem('lexora-libf',JSON.stringify({...libF,v2:1}))}catch(e){}}
function libFCount(){return libF.lv.length+(libF.cat?1:0)+(libF.st?1:0)+(libF.tag?1:0)}
// Kurs başına özet (tür, seviye, kategori, ders sayıları, etiketler): her çizimde tek geçiş
const libLKind=t=>t.keys?'list':ytId(t)?'video':(t.au||t.auLocal)?'audio':'read';
const LIB_KN={video:'video',audio:'sesli',read:'okuma',list:'liste'};
let _libIx=null;
function libIx(){const key=DV+':'+D.texts.length+':'+D.courses.length;if(_libIx&&_libIx.key===key)return _libIx.m;const m=new Map();
 for(const t of D.texts){let e=m.get(t.c);if(!e)m.set(t.c,e={n:0,dn:0,pg:0,k:{video:0,audio:0,read:0,list:0},tg:new Set()});e.n++;if(t.done)e.dn++;else if(t.pg)e.pg++;e.k[libLKind(t)]++;if(Array.isArray(t.tg))t.tg.forEach(x=>e.tg.add(x))}
 for(const c of D.courses){const e=m.get(c.id)||{n:0,dn:0,pg:0,k:{video:0,audio:0,read:0,list:0},tg:new Set()};m.set(c.id,e);
  e.kind=!e.n?'read':(/anki|kelime listeleri/i.test(c.n)||e.k.list===e.n)?'list':e.k.video>=e.n/2?'video':e.k.audio>=e.n/2?'audio':'read';
  e.lv=typeof courseLevel==='function'?(courseLevel(c)||0):0;
  let raw=(c.cat||'').trim();if(!raw&&typeof lqCatOf==='function'){try{raw=lqCatOf(c)||''}catch(x){}}e.cat=lxCatName(raw);
  e.st=!e.n?'new':e.dn===e.n?'done':(e.dn||e.pg)?'prog':'new'}
 _libIx={key,m};return m}
function libMeta(c){return libIx().get(c.id)||{n:0,dn:0,k:{video:0,audio:0,read:0,list:0},kind:'read',lv:0,cat:'',st:'new',tg:new Set()}}
function libPass(c,kind,skip){const m=libMeta(c);if(kind&&(kind==='list'?m.kind!=='list':!(m.k[kind]>0&&m.kind!=='list')))return false;if(skip!=='lv'&&libF.lv.length&&!libF.lv.includes(m.lv))return false;if(skip!=='cat'&&libF.cat&&(libF.cat==='-'?m.cat!=='':m.cat!==libF.cat))return false;if(skip!=='st'&&libF.st&&m.st!==libF.st)return false;if(skip!=='tag'&&libF.tag&&(libF.tag==='-'?m.tg.size>0:!m.tg.has(libF.tag)))return false;return true}
function libKindNow(){return['video','audio','read'].includes(libView)?libView:''}
// Eski görünüm adları (seviyeler, kategoriler, son eklenen, etiketler) yeni düzene çevrilir
function libNorm(){if(libView==='levels'||libView==='list')libView='courses';else if(libView==='categories'){if(typeof libCategory!=='undefined'&&libCategory!=='*'){libF.cat=libCategory===''?'-':lxCatName(libCategory);libCategory='*'}libView='courses'}else if(libView==='recent'){libF.show='l';D.libSort='recent';libView='courses'}else if(libView==='tags'){libF.show='l';libView='courses'}}
function libSet(v){libLimit=60;libView=v;libQ='';libNorm();draw();scrollTo(0,0)}
function libCatOpen(k){libF={show:'c',grp:libF.grp,lv:[],cat:k==='-'?'-':lxCatName(k),st:'',tag:''};libFSave();libView='courses';libQ='';libLimit=60;draw();scrollTo(0,0)}
function libShow(s){libF.show=s==='l'?'l':s==='k'?'k':'c';if(s==='k'){if(libF.grp==='lv')libF.lv=[];else libF[libF.grp]=''}libLimit=60;if(D.libEdit){D.libEdit=false;save()}libFSave();
 // v848: Kategoriler/Kurslar/Dersler arasında geçerken menü ekranda aynı yerde kalır
 const q=()=>document.querySelector('.lib-bar2'),a=q(),y=a?a.getBoundingClientRect().top:null;draw();const b=q();if(y!=null&&b){const need=scrollY+b.getBoundingClientRect().top-y+innerHeight-document.documentElement.scrollHeight;const L=document.querySelector('.lgrid,.lib-cats');if(need>0&&L)L.style.minHeight=Math.ceil(L.getBoundingClientRect().height+need)+'px';scrollBy(0,b.getBoundingClientRect().top-y)}}
function libFClear(){libF.lv=[];libF.cat='';libF.st='';libF.tag='';libLimit=60;libFSave();draw();if(document.querySelector('#sh2 .lfs'))libFilterSheet()}
function libFDrop(k,v){if(k==='lv')libF.lv=libF.lv.filter(x=>x!==+v);else libF[k]='';if(k===libF.grp&&libF.show==='c'&&libGrpFree(k))libF.show='k';libLimit=60;libFSave();draw()}
// Gruptaki kutuya dokununca o grubun kursları (tür sekmesi korunur); üstteki etiketin ✕'i gruplara döner
function libGrpGo(v){const g=libF.grp;if(g==='lv')libF.lv=[+v];else libF[g]=v;libF.show='c';libLimit=60;libFSave();draw();scrollTo(0,0)}
// Filtre penceresindeki başlık: kütüphaneyi ona göre gruplar; pencere açık kalır
function libGrpSet(g){if(!LIB_GRP[g])return;libF.grp=g;libF.show='k';if(g==='lv')libF.lv=[];else libF[g]='';libLimit=60;if(D.libEdit){D.libEdit=false;save()}libFSave();draw();libFilterSheet()}
function libFTog(k,v){if(k==='lv'){v=+v;libF.lv=libF.lv.includes(v)?libF.lv.filter(x=>x!==v):[...libF.lv,v].sort();if(libF.grp==='lv'&&libF.lv.length&&libF.show==='k')libF.show='c'}else libF[k]=libF[k]===v?'':v;if(k===libF.grp&&!libGrpFree(k)&&libF.show==='k')libF.show='c';libLimit=60;libFSave();draw();libFilterSheet()}
function libFilterSheet(){const l=lang(),kind=libKindNow(),cs=D.courses.filter(c=>c.l===l),old=document.getElementById('sh2'),top=old&&old.querySelector('.lfs')?old.querySelector('.lfs').scrollTop:0;if(old)old.remove();
 const cnt=(skip,f)=>cs.filter(c=>libPass(c,kind,skip)&&f(libMeta(c))).length,LV=LIB_LV;
 const cats=new Map();cs.forEach(c=>{if(!libPass(c,kind,'cat'))return;const k=libMeta(c).cat||'-';cats.set(k,(cats.get(k)||0)+1)});
 const catL=[...cats].filter(x=>x[0]!=='-').sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'tr'));if(cats.has('-'))catL.push(['-',cats.get('-')]);if(libF.cat&&!cats.has(libF.cat))catL.unshift([libF.cat,0]);
 const tags=new Map();cs.forEach(c=>{if(!libPass(c,kind,'tag'))return;libMeta(c).tg.forEach(t=>tags.set(t,(tags.get(t)||0)+1))});const tagL=[...tags].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'tr')).slice(0,18);
 const total=cs.filter(c=>libPass(c,kind)).length,n=libFCount(),hd=g=>{const on=libF.show==='k'&&libF.grp===g;return`<button type="button" class="lfs-h${on?' on':''}" aria-pressed="${on}" onclick="libGrpSet('${g}')"><b>${lxIcon(LIB_GICO[g])}<span>${LIB_GRP[g]}</span></b><small>${on?'✓ buna göre gruplu':'buna göre grupla'}</small></button>`};
 const m=document.createElement('div');m.id='sh2';m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh lfs"><div class="lfs-head"><b>Filtrele</b>${n?'<button type="button" class="lfs-clear" onclick="libFClear()">Temizle</button>':''}</div>
 ${hd('lv')}<div class="lfs-grid lfs-lv">${[1,2,3,4,5,6].map(v=>`<button type="button" class="${libF.lv.includes(v)?'on':''}" aria-pressed="${libF.lv.includes(v)}" onclick="libFTog('lv',${v})"><b>${LV[v]}</b><small>${cnt('lv',x=>x.lv===v)}</small></button>`).join('')}</div>
 ${hd('st')}<div class="lfs-grid lfs-st">${LIB_ST.map(([k,t])=>`<button type="button" class="${libF.st===k?'on':''}" aria-pressed="${libF.st===k}" onclick="libFTog('st','${k}')"><b>${t}</b><small>${cnt('st',x=>x.st===k)}</small></button>`).join('')}</div>
 ${catL.length?`${hd('cat')}<div class="lfs-list">${catL.map(([k,c])=>`<button type="button" class="${libF.cat===k?'on':''}" aria-pressed="${libF.cat===k}" data-v="${esc(k)}" onclick="libFTog('cat',this.dataset.v)"><span>${k==='-'?'Kategorisiz':esc(k)}</span><small>${c}</small></button>`).join('')}</div>`:''}
 ${tagL.length?`${hd('tag')}<div class="lfs-chips">${tagL.map(([k,c])=>`<button type="button" class="${libF.tag===k?'on':''}" aria-pressed="${libF.tag===k}" data-v="${esc(k)}" onclick="libFTog('tag',this.dataset.v)">${esc(k)} <small>${c}</small></button>`).join('')}</div>`:''}
 <div class="lfs-foot"><button type="button" class="lfs-go" onclick="this.closest('#sh2').remove()">${total} kursu göster</button></div></div>`;document.body.append(m);const s=m.querySelector('.lfs');if(s&&top)s.scrollTop=top}
function libViewMenu(){libFilterSheet()}
function libSortMenu(){if(D.libEdit){D.libEdit=false;save();draw();return}const cur=D.libSort||'smart',les=libF.show==='l',opts=LIB_SORTS.filter(o=>!les||o[0]!=='progress').map(o=>o.slice());if(!les)opts.push(['manual','Elle sırala','Kursları oklarla yukarı ya da aşağı taşı']);
 const m=document.createElement('div');m.id='sh2';m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh lsort"><b>Sıralama</b><small class="lsort-info">Akıllı sıra nasıl çalışır?${typeof lxI==='function'?lxI(les?'Dersler kurs sırasıyla gelir; her kursun içinde kendi ders sırası korunur. Kurslar: önce seviye (A1’den C2’ye), aynı seviyede adı numarayla başlayanlar (1, 2, 10…), sonra diğerleri A–Z. “Derslerim” ve kelime listeleri en sonda.':'Önce seviye: A1’den C2’ye, seviyesi belli olmayanlar sonda. Aynı seviyede adı numarayla başlayan kurslar (1, 2, 10…) önce gelir, sonra diğerleri A–Z. “Derslerim” ve kelime listeleri en sonda.'):''}</small>${opts.map(([k,n,h])=>`<button class="${cur===k?'on':''}" onclick="libSortSet('${k}')"><span class="sort-choice"><b>${n}</b><small>${h}</small></span><i class="sort-ck" aria-hidden="true">${cur===k?'✓':''}</i></button>`).join('')}<button type="button" class="sort-close" onclick="this.closest('#sh2').remove()">Kapat</button></div>`;document.body.append(m)}
function libSortSet(k){if(k==='manual'){const cs=sortedCourses(D.courses.filter(c=>c.l===lang()));cs.forEach((c,i)=>{c.ord=i*10});D.libEdit=true;libView='courses';libF.show='c'}else{D.libEdit=false;if(k==='smart')D.courses.filter(c=>c.l===lang()).forEach(c=>delete c.ord)}D.libSort=k;libLimit=60;save();const m=$('#sh2');if(m)m.remove();draw()}
// v801: kurs satırı da ders kartıyla aynı (lxCard); kelime sayıları lxCsWatch ile ekrana gelince dolar. Elle sıralamada kısa satır kalır.
function crowHtml(c,l){const m=libMeta(c),cv=coverOf(c),i=D.courses.indexOf(c),LV=LIB_LV,kd=libKindNow(),cnt=(kd&&kd!=='list'&&m.k[kd]!==m.n?m.k[kd]+' '+LIB_KN[kd]+' · '+m.n+' ders':m.n+' ders')+(m.dn?' · '+m.dn+' bitti':''),dn=m.n&&m.dn===m.n?' done':'';
 if(D.libEdit)return`<div class="lrow2 lib-crow${dn}" onclick="openC('${c.id}')"><div class="lth" style="background:${grad(i)}">${cv?`<img data-img="${esc(cv)}" alt="">`:`<span>${FLAG[l]}</span>`}</div><div class="li"><b>${esc(c.n)}</b><small class="lib-meta"><span>${cnt}</span></small></div><span class="lbt"><button onclick="event.stopPropagation();moveC('${c.id}',-1)" aria-label="Yukarı taşı">▲</button><button onclick="event.stopPropagation();moveC('${c.id}',1)" aria-label="Aşağı taşı">▼</button></span></div>`;
 const has=lxCourseHas(c),old=_csC.get(c),s=has||(old&&old.r)||{nwC:'…',lq:'…',knC:'…',neu:'…'};if(!has){clearTimeout(window._csW);window._csW=setTimeout(lxCsWatch,0)}
 return lxCard({cls:' lib-crow'+dn,attr:` data-cs="${esc(c.id)}"${has?'':' data-cw'}`,go:`openC('${c.id}')`,bg:grad(i),cv,ph:FLAG[l],badge:(m.kind==='video'?'<i class="vbadge">🎬</i>':m.kind==='audio'?'<i class="vbadge">🎧</i>':'')+(dn?'<i class="dbadge">✓</i>':''),s,pt:'Biten dersler',pct:m.n?Math.round(100*m.dn/m.n):0,n:c.n,menu:`cMenuAt('${c.id}')`,ml:'Kurs menüsü',
  rows:[[m.cat?`<small class="lib-cat">${esc(m.cat)}</small>`:'',m.lv?`<small class="lx-lc-r">${esc(typeof LQLV!=='undefined'?LQLV[m.lv]:LV[m.lv])}</small>`:''],[`<small class="lx-cs-new">%${s.neu} yeni kelime</small>`,`<small class="lx-lc-r lib-meta">${cnt}</small>`]]})}
// Ana sayfadaki kategori kartları da birleştirilmiş adları kullanır
function lxHomeCats(cs){const m=new Map();cs.forEach(c=>{const k=libMeta(c).cat||'-',e=m.get(k)||{n:0,cv:''};e.n++;if(!e.cv)e.cv=coverOf(c);m.set(k,e)});if(!m.size)return'';/* v848: ana sayfada kütüphanedeki kategorilerin TAMAMI, aynı sayı ve sırayla */
 return`<div class="sec"><h3>Kategoriler <small>${m.size}</small></h3><button onclick="libGrpOpen('cat')">Kütüphanede aç ›</button></div><div class="lx-cats">${[...m].sort((a,b)=>(a[0]==='-')-(b[0]==='-')||b[1].n-a[1].n||a[0].localeCompare(b[0],'tr')).map(([k,e],i)=>`<button type="button" class="lx-cat" data-cat="${esc(k)}" onclick="libCatOpen(this.dataset.cat)" style="background:${grad(i)}">${e.cv?`<img data-img="${esc(e.cv)}" alt="">`:''}<span class="lx-cat-t"><b>${k==='-'?'Kategorisiz':esc(k)}</b><small>${e.n} kurs</small></span></button>`).join('')}</div>`}
// v894: Hatalarım dersi ana sayfada (Pilot: "bu dersi de ana sayfaya koysak"; "doküman kısmı da olmalı"). Kart = son gecenin dersi (doküman olarak açılır), sağda dinle (Playlist).
// Ders henüz gelmediyse de kart durur; dokununca Drive'dan alır. Başlık dersin dilinde (My Mistakes / Meine Fehler).
const LX_HM_T={en:'My Mistakes',de:'Meine Fehler',ru:'Мои ошибки',el:'Τα λάθη μου',fr:'Mes erreurs',es:'Mis errores',it:'I miei errori'};
function lxHomeMistakes(l){if(typeof lxHata==='undefined')return'';const ts=D.texts.map((t,i)=>[t,i]).filter(([t])=>t&&t.src==='hatalar'&&t.l===l),T=LX_HM_T[l]||LX_HM_T.en,ico=`<span class="lx-hm-ico">${lxIcon('edit','solo')}</span>`;
 if(!ts.length)return`<div class="sec lx-hm-sec"><h3 lang="${l}">${T}</h3></div><div class="lx-hm"><button type="button" class="lx-hm-main" onclick="lxHomeHxGet(this)">${ico}<span class="lx-hm-tx"><b>Henüz ders yok</b><small>Konuşma pratiğindeki düzeltmelerin her gece ders olarak buraya gelir. Şimdi almak için dokun.</small></span></button></div>`;
 const[t,i]=ts[ts.length-1],n=(t.cues||[]).length||String(t.t||'').split('\n').filter(Boolean).length,c=lxHata.counts?lxHata.counts(l):null,due=c?(c.n||0)+(c.l||0)+(c.r||0):0;
 return`<div class="sec lx-hm-sec"><h3 lang="${l}">${T}</h3>${ts.length>1?`<button onclick="openC('${t.c}')">Tümünü gör ›</button>`:''}</div><div class="lx-hm"><button type="button" class="lx-hm-main" onclick="openL(${i})" aria-label="${esc(t.n)} dersini aç">${ico}<span class="lx-hm-tx"><b lang="${l}">${esc(t.n)}</b><small>${n} cümle · dersi aç${due?' · '+due+' tekrar':''}</small></span></button><button type="button" class="lx-hm-play" onclick="lxHata.play('${l}')" aria-label="${T} dersini dinle">${lxIcon('headphones','solo')}</button></div>`}
function lxHomeHxGet(b){if(b){b.disabled=true;const s=b.querySelector('small');if(s)s.textContent='Drive’dan alınıyor…'}Promise.resolve().then(()=>lxHata.sync(true)).catch(()=>0).then(()=>{const has=D.texts.some(t=>t&&t.src==='hatalar'&&t.l===lang());if(!has)try{toast('Henüz yeni '+(LX_HM_T[lang()]||LX_HM_T.en)+' dersi yok. Her gece 00:00’da gelir.',5000)}catch(e){}if(tab==='lib'&&libView==='home')draw()})}
// v894: "Sıradaki dersler": kaldığın kursta sıradaki bitmemiş dersler (öneri rafı)
function lxHomeNext(l,last){if(!last||!last.c)return'';const c=courseOf(last.c);if(!c||c.hx)return'';const a=lessonsOf(last.c),k=a.findIndex(([t])=>t===last);if(k<0)return'';const nx=a.slice(k+1).filter(([t])=>!t.done).slice(0,8);if(!nx.length)return'';
 return`<div class="sec lx-next-sec"><h3>Sıradaki dersler</h3><button onclick="openC('${c.id}')">Kursu aç ›</button></div><div class="shelf">${nx.map(([t,i])=>lcard(t,i)).join('')}</div>`}
function libGrpOpen(g){libF={show:'k',grp:g,lv:[],cat:'',st:'',tag:''};libFSave();libSet('courses')}
function libLessons(l,courses,kind){const mode=D.libSort||'smart',ok=new Set(courses.map(c=>c.id)),tag0=libF.tag,kk=kind&&kind!=='list'?kind:'',tag=tag0||kk,tagsOfK=t=>!((tag0&&!tagsOf(t).includes(tag0))||(kk&&libLKind(t)!==kk));let out;
 if(mode==='name'||mode==='recent'){out=D.texts.map((t,i)=>[t,i]).filter(([t])=>t.l===l&&ok.has(t.c)&&tagsOfK(t));if(mode==='name')out.sort((a,b)=>natKey(a[0].n).localeCompare(natKey(b[0].n)));else out.reverse()}
 else{const by=new Map();D.texts.forEach((t,i)=>{if(t.l!==l||!ok.has(t.c)||!tagsOfK(t))return;let a=by.get(t.c);if(!a)by.set(t.c,a=[]);a.push([t,i])});out=[];for(const c of courses){const a=by.get(c.id);if(!a)continue;const man=c.sort==='man'||a.some(([t])=>t.so!=null);a.sort(man?(x,y)=>(x[0].so??1e6)-(y[0].so??1e6)||x[1]-y[1]:(x,y)=>natKey(x[0].n).localeCompare(natKey(y[0].n))||x[1]-y[1]);for(const x of a)out.push(x)}}
 return out}
function libBody(l,cs){if(libView==='cont'&&typeof lxContView==='function')return lxContView(l);libNorm();setTimeout(()=>{const k=document.querySelector('.lib-kinds .on'),b=k&&k.parentNode;if(b)b.scrollLeft=Math.max(0,k.offsetLeft-b.clientWidth/2+k.offsetWidth/2)},0);const all=D.texts.map((t,i)=>[t,i]).filter(([t])=>t.l===l),last=lxLastLesson(l),sc=sortedCourses(cs);
 if(libView==='home'){const recent=all.filter(([t])=>t!==last&&t.src!=='hatalar').slice(-10).reverse();
  /* v894 (Pilot 24.12): ana sayfa 'şimdi ne yapacağım?' sorusuna cevap verir: kaldığın ders (home.js en üste taşır) → bugünün tekrarı → Hatalarım dersi → sıradaki dersler → son eklenenler.
     Playlist / Güncel kartları ve Kategoriler burada YOK: gezinme kütüphanede (sekmeler + Keşfet). */
  let body=lxHomeMistakes(l)+lxHomeNext(l,last)+(recent.length?`<div class="sec"><h3>Son eklenen dersler</h3><button onclick="libSet('recent')">Tümünü gör ›</button></div><div class="shelf">${recent.map(([t,i])=>lcard(t,i)).join('')}</div>`:'');
  if(!recent.length&&!cs.length)body=`<div class="box">Henüz ${LNAME[l]} kursun yok. Alttaki <b>+</b> ile ders ekle.</div>`;
  return body+`<div class="lx-ver" style="text-align:center;opacity:.6;font-size:12px;margin:18px 0 6px">Lexora · sürüm ${typeof APPV!='undefined'?APPV:'?'}</div>`}
 const src=libView==='feed'||libView==='playlist',kind=libKindNow(),nF=libFCount(),LV=LIB_LV;
 const tb=(k,n)=>`<button type="button" role="tab" aria-selected="${libView===k}" class="${libView===k?'on':''}" onclick="libSet('${k}')">${lxIcon(LIB_ICO[k]||'books')}<span>${n}</span></button>`,tabs=`<div class="lib-kinds" role="tablist" aria-label="Kütüphane bölümü">${tb('playlist','Playlist')}${LIB_KINDS.map(([k,n])=>tb(k,n)+(k==='courses'?`<button type="button" role="tab" aria-selected="${libView==='feed'}" class="${libView==='feed'?'on':''}" onclick="go('depo')">${lxIcon('globe')}<span>Keşfet</span></button>`:'')).join('')}</div>`;
 const head=`<div class="lib-top">${lxSq({cls:'lib-search',clr:'lib-clr',lens:lxIcon('search','solo'),hint:'Aradığınız dersin veya kursun adını yazın',attrs:`id="libq" aria-label="Ders veya kurs ara" value="${esc(libQ)}" oninput="libSearch(this.value)"`})}${src?'':`<button type="button" class="lib-fbtn${nF?' on':''}" onclick="libFilterSheet()" aria-label="Filtrele${nF?': '+nF+' seçili':''}">${lxIcon('filter','solo')}${nF?`<i class="lib-fn">${nF}</i>`:''}</button>`}</div>${tabs}<div id="libres">${libResults(l)}</div>`;
 if(libView==='playlist')return head+plView(l);
 if(libView==='feed')return`<div class="depo">${typeof depoTop==='function'?depoTop('g'):''}</div>`+(typeof feedView==='function'?feedView(l):'');
 if(D.libEdit)return head+`<div class="sec lib-sec"><h3>Elle sıralama <small>${sc.length}</small></h3><button onclick="libSortMenu()">✓ Bitti</button></div><div class="lgrid">${sc.map(c=>crowHtml(c,l)).join('')}</div>`;
 const fc=sc.filter(c=>libPass(c,kind)),les=libF.show==='l',grp=libF.grp,kat=libF.show==='k'&&libGrpFree(grp),lessons=les?libLessons(l,fc,kind):null,nL=les?lessons.length:fc.reduce((a,c)=>a+(kind&&kind!=='list'?libMeta(c).k[kind]:libMeta(c).n),0);
 const act=nF?`<div class="lib-act">${libF.lv.map(v=>`<button type="button" onclick="libFDrop('lv',${v})">${libGrpName('lv',v)}<i aria-hidden="true">✕</i></button>`).join('')}${libF.st?`<button type="button" onclick="libFDrop('st')">${(LIB_ST.find(x=>x[0]===libF.st)||[0,''])[1]}<i aria-hidden="true">✕</i></button>`:''}${libF.cat?`<button type="button" onclick="libFDrop('cat')">${libF.cat==='-'?'Kategorisiz':esc(libF.cat)}<i aria-hidden="true">✕</i></button>`:''}${libF.tag?`<button type="button" onclick="libFDrop('tag')">${esc(libGrpName('tag',libF.tag))}<i aria-hidden="true">✕</i></button>`:''}<button type="button" class="lib-actc" onclick="libFClear()">Temizle</button></div>`:'';
 const bar=`<div class="lib-bar2"><div class="lib-seg" role="group" aria-label="Gösterim"><button type="button" class="${kat?'on':''}" aria-pressed="${kat}" onclick="libShow('k')">${lxIcon(LIB_GICO[grp])}<span>${LIB_GRPS[grp]}</span></button><button type="button" class="${les||kat?'':'on'}" aria-pressed="${!les&&!kat}" onclick="libShow('c')">${lxIcon('books')}<span>Kurslar <small>${fc.length}</small></span></button><button type="button" class="${les?'on':''}" aria-pressed="${les}" onclick="libShow('l')">${lxIcon('bookopen')}<span>Dersler <small>${nL}</small></span></button></div><button type="button" class="lib-sortbtn"${kat?' hidden':''} aria-label="Sırala: ${esc(LIB_SORTSHORT[D.libSort||'smart']||'')}" onclick="libSortMenu()"><span>${LIB_SORTSHORT[D.libSort||'smart']||'Sırala'}</span><i aria-hidden="true">▾</i></button></div>`;
 const empty=`<div class="box lib-empty">${cs.length?(nF?'Bu filtrelerle eşleşen '+(les?'ders':'kurs')+' yok.<button type="button" onclick="libFClear()">Filtreleri temizle</button>':'Bu bölümde henüz '+(les?'ders':'kurs')+' yok.'):'Henüz '+LNAME[l]+' kursun yok. Alttaki <b>+</b> ile ders ekle.'}</div>`;
 const items=les?lessons:fc,shown=items.slice(0,libLimit),list=`<div class="lgrid">${shown.length?(les?shown.map(([t,i])=>lrowHtml(t,i)).join(''):shown.map(c=>crowHtml(c,l)).join('')):empty}</div>${items.length>libLimit?`<button type="button" class="lib-more" onclick="libLimit+=60;draw()">Daha fazla göster · ${items.length-libLimit} ${les?'ders':'kurs'}</button>`:''}`;
 const cont=!nF&&!kind?/* v848: Dersler'de de durur, menü yukarı kaymaz */lxContinueHtml(last,l):'';
 if(kat&&fc.length){const m=new Map();fc.forEach(c=>{const x=libMeta(c),d=kind&&kind!=='list'?x.k[kind]:x.n;for(const k of libGrpKeys(grp,x)){const e=m.get(k)||{n:0,d:0,cv:''};e.n++;e.d+=d;if(!e.cv)e.cv=coverOf(c);m.set(k,e)}});
  const last0=k=>k==='-'||grp==='lv'&&k==='0',so=grp==='st'?['prog','new','done']:null,ks=[...m].sort((a,b)=>last0(a[0])-last0(b[0])||(grp==='lv'?a[0]-b[0]:so?so.indexOf(a[0])-so.indexOf(b[0]):b[1].n-a[1].n||a[0].localeCompare(b[0],'tr')));
  return head+act+cont+bar+`<div class="lx-cats lib-cats">${ks.map(([k,e],i)=>`<button type="button" class="lx-cat" data-cat="${esc(k)}" onclick="libGrpGo(this.dataset.cat)" style="background:${grad(i)}">${e.cv?`<img data-img="${esc(e.cv)}" alt="">`:''}<span class="lib-gbadge" aria-hidden="true">${grp==='lv'&&+k?LIB_LV[+k]:lxIcon(grp==='st'?LIB_STICO[k]:LIB_GICO[grp])}</span><span class="lx-cat-t"><b>${grp==='lv'&&+k?LIB_LVN[+k]:esc(libGrpName(grp,k))}</b><small>${e.n} kurs · ${e.d} ders</small></span></button>`).join('')}</div>`}
 return head+act+cont+bar+list}
