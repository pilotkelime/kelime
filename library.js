// LingQ düzeni: dil seçimi, kurslar, dersler, sayfalı okuma, kaldığın yer.
const uid=p=>p+Math.random().toString(36).slice(2,9);
const FLAG={en:'🇬🇧',de:'🇩🇪',ru:'🇷🇺'},LNAME={en:'İngilizce',de:'Almanca',ru:'Rusça'};
function lang(){return D.lang||(D.lang='en')}
function dedupeLib(){let ch=false;D.gone=Array.isArray(D.gone)?D.gone:[];const G=new Set(D.gone);
 if(D.texts.some(t=>G.has(t.id))){D.texts=D.texts.filter(t=>!G.has(t.id));ch=true}if((D.courses||[]).some(c=>G.has(c.id))){D.courses=D.courses.filter(c=>!G.has(c.id));ch=true}
 const byKey={};[...D.courses].sort((a,b)=>a.id<b.id?-1:1).forEach(c=>{const k=c.l+'|'+c.n;if(!byKey[k])byKey[k]=c;else{const keep=byKey[k];D.texts.forEach(t=>{if(t.c===c.id)t.c=keep.id});if(c.cover&&!keep.cover)keep.cover=c.cover;if(c.cat&&!keep.cat)keep.cat=c.cat;D.gone.push(c.id);ch=true}});
 if(ch)D.courses=D.courses.filter(c=>byKey[c.l+'|'+c.n]===c);
 const seen={},rm=new Set(),sc=t=>(t.done?1e6:0)+(t.pg||0)*10+(t.si||0)+(t.showTr?1:0);
 D.texts.forEach(t=>{if(!t.n||!t.id)return;const k=t.l+'|'+t.c+'|'+t.n,p=seen[k];if(!p)seen[k]=t;else{const a=sc(t)>sc(p)||(sc(t)===sc(p)&&t.id<p.id)?t:p;seen[k]=a;rm.add(a===t?p:t)}});
 if(rm.size){D.texts=D.texts.filter(t=>!rm.has(t));rm.forEach(t=>D.gone.push(t.id));ch=true;if(D.last&&!D.texts.some(t=>t.id===D.last))D.last=null}
 try{if(window.lqDedupeLessons&&lqDedupeLessons())ch=true}catch(e){}
 if(D.gone.length>5000)D.gone=D.gone.slice(-5000);return ch}
const tomb=ids=>{D.gone=Array.isArray(D.gone)?D.gone:[];ids.filter(Boolean).forEach(i=>D.gone.push(i))};
function delCDo(){const id=D.curCourse;tomb([...D.texts.filter(t=>t.c===id).map(t=>t.id),id]);D.texts=D.texts.filter(t=>t.c!==id);D.courses=D.courses.filter(c=>c.id!==id);save();go('lib')}
function ensureCourses(){let ch=false;if(!D.courses){D.courses=[];ch=true}
 if(dedupeLib())ch=true;
 D.texts.forEach(t=>{if(!t.id){t.id=uid('t');ch=true}if(!t.c||!D.courses.find(c=>c.id===t.c)){const n=t.cover?'Anki desteleri':t.keys?'Kelime listeleri':'Derslerim';let c=D.courses.find(c=>c.l==t.l&&c.n==n);if(!c){c={id:uid('c'),l:t.l,n,at:Date.now()};D.courses.push(c)}t.c=c.id;ch=true}});
 const nc=D.courses.filter(c=>D.texts.some(t=>t.c===c.id));if(nc.length!==D.courses.length){D.courses=nc;ch=true}
 if(ch)save()}
const courseOf=id=>D.courses.find(c=>c.id===id);
const lessonsOf=id=>{const a=D.texts.map((t,i)=>[t,i]).filter(([t])=>t.c===id),c=courseOf(id),m=(c&&c.sort)||(a.some(([t])=>t.so!=null)?'man':'auto');
 if(m==='name'||m==='auto')a.sort((x,y)=>natKey(x[0].n).localeCompare(natKey(y[0].n)));else if(m==='new')a.reverse();else if(m==='todo')a.sort((x,y)=>(!!x[0].done-!!y[0].done)||(x[1]-y[1]));else a.sort((x,y)=>(x[0].so!=null?x[0].so:x[1]*10)-(y[0].so!=null?y[0].so:y[1]*10));return a};
const _lsC=new WeakMap(),_lsU=new WeakMap();
function lessonStats(t){const c=_lsC.get(t);if(c&&c.v===DV&&c.n===t.t.length)return c.r;let u0=_lsU.get(t);if(!u0||u0.n!==t.t.length||u0.l!==t.l){u0={n:t.t.length,l:t.l,u:[...new Set(words(t).map(w=>t.l+':'+w.toLowerCase()))]};_lsU.set(t,u0)}const u=u0.u,n=u.length||1;let kn=0,nw=0,lq=0;
 for(const k of u){const w=D.words[k];if(!w||w.s==0)nw++;else if(w.s==1)lq++;else kn++}const r={u:u.length,known:Math.round(100*kn/n),neu:Math.round(100*nw/n),lq,nwC:nw,knC:kn};_lsC.set(t,{v:DV,n:t.t.length,r});return r}
function lnum(s){return`<span class="lnum" aria-label="${s.nwC} yeni, ${s.lq} öğreniyor, ${s.knC} biliniyor"><i class="lnb">${s.nwC}</i><i class="lny">${s.lq}</i><i class="lnw">${s.knC}</i></span>`}
function lmeta(t,s){const lv=typeof lqLevelName==='function'&&t.lvl?lqLevelName(lqLevel(t.lvl)):'',d=+t.dur||0,dt=d?(d>=3600?Math.floor(d/3600)+':':'')+String(Math.floor(d%3600/60)).padStart(d>=3600?2:1,'0')+':'+String(Math.round(d%60)).padStart(2,'0'):'';return`%${s.neu} yeni kelime${lv?' · '+esc(lv):''}${dt?' · 🎧 '+dt:''}`}
function grad(i){return`linear-gradient(135deg,hsl(${i*67+200} 55% 30%),hsl(${i*67+240} 55% 42%))`}

function lxYoutubeId(value){
 const raw=String(value||'').trim();if(/^[\w-]{11}$/.test(raw))return raw;
 try{const u=new URL(raw),h=u.hostname.toLowerCase().replace(/^www\./,'');if(!['http:','https:'].includes(u.protocol))return '';
 const id=h==='youtu.be'?u.pathname.slice(1).split('/')[0]:/^(?:m\.|music\.)?youtube\.com$|^youtube-nocookie\.com$/.test(h)?(u.searchParams.get('v')||u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})(?:\/|$)/)?.[1]||''):'';
 return /^[\w-]{11}$/.test(id)?id:''}catch(_){return ''}
}
const ytId=t=>{if(!t)return '';for(const v of [t.yt,t.videoUrl,t.video,t.sourceUrl]){const id=lxYoutubeId(v);if(id)return id}return ''};
// Verified official TED upload. Match the complete title, never infer a video from a partial title.
function vlVideoId(x){const id=ytId(x);if(id)return id;
 const title=String(x?.n||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
 return title==='julian treasure the 4 ways sound affects us'?'rRepnhXq33s':''
}
const vlMediaChoices=new WeakMap();
function vlMediaToggle(){const x=D.texts[cur];if(!x||!x.au||!vlVideoId(x))return;
 let time=0,playing=false;try{time=yp.getCurrentTime()||0;playing=[1,3].includes(yp.getPlayerState())}catch(_){}
 vlMediaChoices.set(x,vlMediaChoices.get(x)==='audio'?'video':'audio');vlCarry={lessonId:x.id||String(cur),time,playing};
 vlStop(true);try{yp?.destroy?.()}catch(_){}yp=null;draw()
}
function vlMediaBar(x){if(!vlVideoId(x)||!x.au)return '';const au=vlMediaChoices.get(x)==='audio';return `<div class="vl-media-source"><span>${au?'Ses kaydı':'Video'}</span><button type="button" onclick="vlMediaToggle()">${au?'Videoyu aç':'Ses kaydını aç'}</button><small id="vlMediaStatus" role="status"></small></div>`}
function vlMediaError(x){if(D.texts[cur]!==x||tab!=='vlesson')return;const el=document.getElementById('vlMediaStatus');const msg='Video yüklenemedi. '+(x.au?'Ses kaydını açabilirsin.':'Bağlantıyı YouTube’da açmayı deneyebilirsin.');if(el)el.textContent=msg;else toast(msg)}
function thumbOf(t){if(t.cover)return t.cover;if(/^https:/.test(t.coverUrl||''))return t.coverUrl;const y=ytId(t);return y?`https://i.ytimg.com/vi/${y}/mqdefault.jpg`:''}
function coverOf(c){if(c.cover)return c.cover;for(const[t]of lessonsOf(c.id)){const u=thumbOf(t);if(u)return u}return''}
function lcard(t,i){const s=lessonStats(t),cv=thumbOf(t);return`<button class="lcard" onclick="openL(${i})"><div class="lcv" style="background:${grad(i)}">${cv?`<img data-img="${esc(cv)}" alt="">`:`<span>${FLAG[t.l]}</span>`}${t.yt?'<i class="vbadge">🎬</i>':t.au?'<i class="vbadge">🎧</i>':''}${t.done?'<i class="dbadge">✓</i>':''}${lnum(s)}</div><b>${esc(t.n||t.t.slice(0,40))}</b><small>${lmeta(t,s)}</small></button>`}

// ---- Kütüphane düzeni: sekmeler, tür grupları, arama ----
let libView='home',libQ='';
let libLimit=60;const LIBSORTNAME={smart:'Akıllı sıra',level:'Seviyeye göre',manual:'Elle sıralı',name:'Ada göre (A–Z)',recent:'En son düzenlenen',progress:'Tamamlanma oranı',category:'Kategoriye göre'},LIBSORTSHORT={smart:'Akıllı',level:'Seviye',manual:'Elle',name:'A–Z',recent:'Son',progress:'İlerleme',category:'Kategori'};const LIBSORTVIEWS=['courses','levels','categories','video','audio','read','list'];const LIBTABS=[['courses','Tümü'],['levels','Seviyeler'],['feed','📰 Güncel'],['playlist','♪ Playlist'],['video','Video'],['audio','Sesli'],['read','Okuma'],['list','Listeler'],['categories','Kategoriler'],['recent','Son eklenen'],['tags','Etiketler']];
// Kütüphane görünümleri tek menüde: sağa uzayan sekme satırı yerine alt sayfa
function libViewMenu(){const nm=k=>(LIBTABS.find(x=>x[0]===k)||[0,k])[1],grp=[['Gözat',['courses','levels','categories','tags','recent']],['Tür',['video','audio','read','list']],['Kaynak',['feed','playlist']]];
 const m=document.createElement('div');m.id='sh2';m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh lvm"><b>Görünüm</b>${grp.map(([t,ks])=>`<small class="lvg">${t}</small>${ks.map(k=>`<button class="${libView===k?'on':''}" onclick="libViewPick('${k}')">${nm(k)}</button>`).join('')}`).join('')}<button type="button" class="sort-close" onclick="this.closest('#sh2').remove()">Kapat</button></div>`;document.body.append(m)}
function libViewPick(k){const m=document.getElementById('sh2');if(m)m.remove();libSet(k)}
const KIND={video:['🎬','Video kursları'],audio:['🎧','Sesli kurslar'],read:['📖','Okuma kursları'],list:['🗂','Kart ve kelime listeleri']};
function courseKind(c){const ls=lessonsOf(c.id);if(!ls.length)return'read';if(/anki|kelime listeleri/i.test(c.n)||ls.every(([t])=>t.cover||t.keys))return'list';return ls.filter(([t])=>t.yt).length>=ls.length/2?'video':ls.filter(([t])=>t.au).length>=ls.length/2?'audio':'read'}
const natKey=n=>String(n||'').replace(/\d+/g,m=>m.padStart(5,'0')).toLowerCase();
function sortedCourses(cs){const mode=D.libSort||'smart',lk=c=>typeof courseLevel==='function'?(courseLevel(c)||7):7,lvc=(a,b)=>lk(a)-lk(b),anyLv=cs.some(c=>lk(c)<7),name=(a,b)=>natKey(a.n).localeCompare(natKey(b.n)),rank=c=>/^derslerim$/i.test(c.n)?2:courseKind(c)==='list'?3:/^\d/.test(c.n)?0:1,ord=(a,b)=>(a.ord??1e6)-(b.ord??1e6);const out=[...cs];if(mode==='name')return out.sort(name);if(mode==='recent')return out.sort((a,b)=>(b.mt||b.at||0)-(a.mt||a.at||0)||name(a,b));if(mode==='progress')return out.sort((a,b)=>{const p=c=>{const ls=lessonsOf(c.id);return ls.length?ls.filter(([t])=>t.done).length/ls.length:0};return p(b)-p(a)||name(a,b)});if(mode==='category')return out.sort((a,b)=>(a.cat||'').localeCompare(b.cat||'')||name(a,b));if(mode==='level')return out.sort((a,b)=>lvc(a,b)||rank(a)-rank(b)||name(a,b));if(mode==='manual')return out.sort((a,b)=>ord(a,b)||lvc(a,b)||name(a,b));return out.sort((a,b)=>ord(a,b)||(anyLv?lvc(a,b):0)||rank(a)-rank(b)||name(a,b))}
function ccardHtml(c,l){const ls=lessonsOf(c.id),cv=coverOf(c),kn=ls.length?Math.round(ls.reduce((a,[t])=>a+lessonStats(t).known,0)/ls.length):0,dn=ls.filter(([t])=>t.done).length,i=D.courses.indexOf(c);
 return`<button class="ccard" onclick="openC('${c.id}')"><div class="ccv" style="background:${grad(i)}">${cv?`<img data-img="${esc(cv)}" alt="">`:`<span>${FLAG[l]}</span>`}<i class="cnt">${ls.length} ders</i></div><b>${esc(c.n)}</b><small>${typeof courseLevel==='function'&&courseLevel(c)?LQLV[courseLevel(c)]+' · ':''}${dn}/${ls.length} bitti · %${kn} bilinen</small><div class="bar"><i style="width:${ls.length?100*dn/ls.length:0}%"></i></div></button>`}
function crowHtml(c,l){const ls=lessonsOf(c.id),cv=coverOf(c),dn=ls.filter(([t])=>t.done).length,i=D.courses.indexOf(c),k=KIND[courseKind(c)],canMove=D.libEdit&&(libView==='courses'||libView==='categories'&&libCategory==='*');
 return`<div class="lrow2${ls.length&&dn===ls.length?' done':''}" onclick="openC('${c.id}')"><div class="lth" style="background:${grad(i)}">${cv?`<img data-img="${esc(cv)}" alt="">`:`<span>${FLAG[l]}</span>`}</div><div class="li"><b>${esc(c.n)}</b><small>${k[0]} ${ls.length} ders · ${dn} bitti${c.cat?' · 🏷 '+esc(c.cat):''}</small><div class="bar3"><i class="k" style="width:${ls.length?100*dn/ls.length:0}%"></i></div></div>${canMove?`<span class="lbt"><button onclick="event.stopPropagation();moveC('${c.id}',-1)" aria-label="Yukarı taşı">▲</button><button onclick="event.stopPropagation();moveC('${c.id}',1)" aria-label="Aşağı taşı">▼</button></span>`:''}</div>`}
function lrowHtml(t,i){const s=lessonStats(t),tv=thumbOf(t),c=courseOf(t.c);return`<div class="lrow2${t.done?' done':''}" onclick="openL(${i})"><div class="lth" style="background:${grad(i)}">${tv?`<img data-img="${esc(tv)}" alt="">`:`<span>${FLAG[t.l]}</span>`}${t.yt?'<i class="vbadge">🎬</i>':t.au?'<i class="vbadge">🎧</i>':''}${t.done?'<i class="dbadge">✓</i>':''}</div><div class="li"><b>${esc(t.n||t.t.slice(0,40))}</b><small>${esc(c?c.n:'')} · ${lmeta(t,s)}</small><small>${lnum(s)}</small>${tagChips(t)}</div></div>`}
// Ana sayfa: kurs kategorileri iki sütunlu kapak kartları (en çok kurslu 8 kategori); dokununca o kategorinin kursları açılır
function lxHomeCats(cs){const m=new Map();cs.forEach(c=>{const k=(c.cat||'').trim();if(!k)return;const e=m.get(k)||{n:0,cv:''};e.n++;if(!e.cv)e.cv=coverOf(c);m.set(k,e)});if(!m.size)return'';
 return`<div class="sec"><h3>Kategoriler <small>${m.size}</small></h3><button onclick="libSet('categories')">Tümünü gör ›</button></div><div class="lx-cats">${[...m].sort((a,b)=>b[1].n-a[1].n).slice(0,8).map(([k,e],i)=>`<button type="button" class="lx-cat" data-cat="${esc(k)}" onclick="libCatOpen(this.dataset.cat)" style="background:${grad(i)}">${e.cv?`<img data-img="${esc(e.cv)}" alt="">`:''}<span class="lx-cat-t"><b>${esc(k)}</b><small>${e.n} kurs</small></span></button>`).join('')}</div>`}
function libCatOpen(k){libCategory=k;libView='categories';libQ='';draw()}
function libClearQ(){libQ='';const i=$('#libq');if(i){i.value='';i.focus()}const box=$('#libres');if(box)box.innerHTML=''}
function libSet(v){libLimit=60;libView=v;libQ='';draw()}
function libSearch(q){libQ=q;const box=$('#libres');if(box){box.innerHTML=libResults(lang());fill()}}
function libResults(l){const q=libQ.trim().toLowerCase();if(!q)return'';const hit=D.texts.map((t,i)=>[t,i]).filter(([t])=>t.l===l&&((t.n||'')+' '+((courseOf(t.c)||{}).n||'')+' '+((courseOf(t.c)||{}).cat||'')+' '+tagsOf(t).join(' ')).toLowerCase().includes(q)).slice(0,60);return`<div class="sec"><h3>Sonuçlar <small>${hit.length}</small></h3></div><div class="lgrid">${hit.map(([t,i])=>lrowHtml(t,i)).join('')||'<div class="box">Eşleşen ders yok.</div>'}</div>`}
function lxContinueHtml(last,l){if(!last)return'';const i=D.texts.indexOf(last),pg=pagesOf(last).length,cv=thumbOf(last),c=courseOf(last.c),p=Math.round(100*((last.pg||0)+1)/pg);return`<div class="sec"><h3>Kaldığın yerden devam et</h3></div><div class="hcwrap"><button class="hcmore" onclick="lessonMenu(${i})" aria-label="Ders menüsü">⋯</button><button class="hcont" data-i="${i}" onclick="openL(${i})"><div class="hcv" style="background:${grad(i)}">${cv?`<img data-img="${esc(cv)}" alt="">`:`<span>${FLAG[l]}</span>`}<span class="play">▶</span></div><div class="hci"><small>${esc(c?c.n:'')}</small><b>${esc(last.n||'Ders')}</b><div class="bar"><i style="width:${p}%"></i></div><small>Sayfa ${(last.pg||0)+1} / ${pg} · %${lessonStats(last).neu} yeni kelime</small></div></button></div>`}
function libBody(l,cs){const all=D.texts.map((t,i)=>[t,i]).filter(([t])=>t.l===l),last=lxLastLesson(l),sc=sortedCourses(cs);
 const tabs=LIBTABS;
 const chips=libView==='home'?'':`<label class="lib-search">${lxIcon('search','solo')}<input id="libq" type="search" placeholder="Neyle ilgileniyorsun?" aria-label="Ders veya kurs ara" value="${esc(libQ)}" oninput="libSearch(this.value)" autocomplete="off" enterkeyhint="search"><button type="button" class="lib-clr" aria-label="Aramayı temizle" onclick="libClearQ()">✕</button></label><div class="lib-bar"><button type="button" class="lib-view" onclick="libViewMenu()" aria-label="Görünümü seç"><span>${esc((tabs.find(x=>x[0]===libView)||tabs[0])[1])}</span><i aria-hidden="true">▾</i></button>${LIBSORTVIEWS.includes(libView)?`<button type="button" class="lib-filter lib-sortbtn" aria-label="Sırala: ${esc(LIBSORTNAME[D.libSort||'smart'])}" onclick="libSortMenu()">${lxIcon('filter','solo')}<span>${LIBSORTSHORT[D.libSort||'smart']}</span></button>`:''}</div><div id="libres">${libResults(l)}</div>`;
 const groups=(only)=>['video','audio','read','list'].filter(k=>!only||only===k).map(k=>{const g=sc.filter(c=>courseKind(c)===k);return g.length?`<div class="sec"><h3>${KIND[k][0]} ${KIND[k][1]} <small>${g.length}</small></h3></div><div class="shelf">${g.map(c=>ccardHtml(c,l)).join('')}</div>`:''}).join('');
 let body='';
 if(libView==='home'){const recent=all.filter(([t])=>t!==last).slice(-10).reverse(),worked=lxRecentLessons(l,last,8);
  body=`<button type="button" class="lx-plcard" onclick="libSet('playlist')"><span class="lx-plc-ico">${lxIcon('headphones','solo')}</span><span class="lx-plc-tx"><b>Playlist</b><small>${plCfg().ids.length?(plCfg().ids.length+' ders · sırayla dinle'):'Video derslerini orijinal sesiyle sırayla dinle'}</small></span>${lxIcon('chevron','lx-crow-go')}</button>`+`<button type="button" class="lx-plcard lx-fdcard" onclick="libSet('feed')"><span class="lx-plc-ico" style="font-size:22px">📰</span><span class="lx-plc-tx"><b>Güncel</b><small>VOA, BBC, Wikipedia: haber ve makaleleri derse çevir</small></span>${lxIcon('chevron','lx-crow-go')}</button>`+lxHomeCats(cs)+lxWorkedShelf(l,last)+(recent.length?`<div class="sec"><h3>Son eklenen dersler</h3><button onclick="libSet('recent')">Tümünü gör ›</button></div><div class="shelf">${recent.map(([t,i])=>lcard(t,i)).join('')}</div>`:'');if(!recent.length&&!cs.length)body=`<div class="box">Henüz ${LNAME[l]} kursun yok. Alttaki <b>+</b> ile ders ekle.</div>`;body+=`<div class="lx-ver" style="text-align:center;opacity:.6;font-size:12px;margin:18px 0 6px">Lexora · sürüm ${typeof APPV!='undefined'?APPV:'?'}</div>`}
 else if(libView==='tags'){const tg=allTags(l),hit=libTag?all.filter(([t])=>tagsOf(t).includes(libTag)):[];body=`<div class="sec"><h3>🏷 Etiketler <small>${tg.length}</small></h3></div>${tg.length?`<div class="chips2 wrap">${tg.map(([x,n])=>`<button class="${libTag===x?'on':''}" data-t="${esc(x)}" onclick="libTagSet(this.dataset.t)">${esc(x)} · ${n}</button>`).join('')}</div>`:'<div class="box">Henüz etiket yok. Kurs içinde bir dersin 🏷 düğmesiyle etiket ver (örn. A1, kendi hazırladığım, haber).</div>'}${libTag?`<div class="lgrid">${hit.map(([t,i])=>lrowHtml(t,i)).join('')}</div>`:''}`}
 else if(libView==='courses'){const rec=all.slice(-12).reverse(),wk=lxWorkedShelf(l);const lim=D.libEdit?1e6:libLimit,shownC=sc.slice(0,lim);body=`<div class="sec"><h3>Tüm kurslar <small>${cs.length}</small></h3>${D.libEdit?'<button onclick="libSortMenu()">✓ Bitti</button>':`<small class="lib-sortnote">${esc(LIBSORTNAME[D.libSort||'smart'])}</small>`}</div><div class="lgrid">${shownC.map(c=>crowHtml(c,l)).join('')||'<div class="box">Henüz '+LNAME[l]+' kursun yok. Alttaki <b>+</b> ile ders ekle.</div>'}</div>${sc.length>lim?`<button type="button" class="lib-more" onclick="libLimit+=60;draw()">Daha fazla göster · ${sc.length-lim} kurs</button>`:''}${D.libEdit?'':wk}${D.libEdit?'':rec.length?`<div class="sec"><h3>Son eklenen dersler</h3><button onclick="libSet('recent')">Tümünü gör ›</button></div><div class="shelf">${rec.map(([t,i])=>lcard(t,i)).join('')}</div>`:''}`}
 else if(libView==='categories'){const cats=[...new Set(cs.map(c=>(c.cat||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'tr')),sel=libCategory,shown=sel==='*'?cs:cs.filter(c=>(c.cat||'').trim()===sel);body=`<div class="sec"><h3>Kurs kategorileri <small>${cats.length}</small></h3><span><button onclick="lqAutoCatsBtn()">✨ Otomatik kategorile</button> <button onclick="libSortMenu()">${D.libEdit?'✓ Bitti':'↕ Sırala'}</button> <button onclick="addTo('')">➕ Ders ekle</button></span></div>${cats.length?'':'<div class="box lib-category-help">Kategoriler LingQ gibi etiketlerden otomatik atanır: <b>✨ Otomatik kategorile</b>. Kendi kategorini de <b>⋯ → Kategori ata</b> ile verebilirsin.</div>'}<div class="chips2 wrap"><button class="${sel==='*'?'on':''}" onclick="libCategorySet('*')">Tümü · ${cs.length}</button><button class="${sel===''?'on':''}" onclick="libCategorySet('')">Kategorisiz · ${cs.filter(c=>!c.cat).length}</button>${cats.map(cat=>`<button class="${sel===cat?'on':''}" data-cat="${esc(cat)}" onclick="libCategorySet(this.dataset.cat)">${esc(cat)} · ${cs.filter(c=>c.cat===cat).length}</button>`).join('')}</div>${D.libEdit?'<div class="lib-sort-note">Tüm kategoriler görünürken oklarla kursları taşıyabilirsin.</div>':''}<div class="lgrid">${shown.length?sortedCourses(shown).map(c=>crowHtml(c,l)).join(''):'<div class="box">Bu kategoride kurs yok. Kurs içinden kategori ekleyebilirsin.</div>'}</div>`}
 else if(libView==='levels')body=lqLevelsView(l,sc);
 else if(libView==='playlist')body=plView(l);
 else if(libView==='feed')body=typeof feedView==='function'?feedView(l):'';
 else if(libView==='recent')body=lxWorkedShelf(l)+`<div class="sec"><h3>Son eklenen dersler</h3></div><div class="lgrid">${all.slice(-40).reverse().map(([t,i])=>lrowHtml(t,i)).join('')||'<div class="box">Ders yok.</div>'}</div>`;
 else body=`<div class="sec"><h3>${KIND[libView][0]} ${KIND[libView][1]}</h3></div><div class="lgrid">${sc.filter(c=>courseKind(c)===libView).map(c=>crowHtml(c,l)).join('')||'<div class="box">Bu türde kurs yok.</div>'}</div>`;
 const cont=(libView==='home'||libView==='playlist'||libView==='feed'||D.libEdit)?'':lxContinueHtml(last,l);
 return chips+cont+body}

// ---- Etiket ve sıralama ----
let libTag='',libCategory='*';
const tagsOf=t=>Array.isArray(t.tg)?t.tg:[];
const tagChips=t=>tagsOf(t).length?`<div class="tgs">${tagsOf(t).map(x=>`<span class="tg">${esc(x)}</span>`).join('')}</div>`:'';
function allTags(l){const m={};D.texts.forEach(t=>{if(t.l===l)tagsOf(t).forEach(x=>m[x]=(m[x]||0)+1)});return Object.entries(m).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]))}
function editTags(i){const t=D.texts[i];if(!t)return;const old=document.getElementById('sh2');if(old)old.remove();const m=document.createElement('div');m.id='sh2';
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh"><b>🏷 Etiketler</b><small>${esc(t.n||'')}</small><input id="tgin" value="${esc(tagsOf(t).join(', '))}" placeholder="virgülle ayır: A1, kendi hazırladığım, haber"><div class="chips2">${allTags(t.l).slice(0,24).map(([x])=>`<button onclick="tgAdd(this.dataset.t)" data-t="${esc(x)}">${esc(x)}</button>`).join('')}</div><button onclick="tgSave(${i})">Kaydet</button><button onclick="this.closest('#sh2').remove()">Kapat</button></div>`;document.body.append(m)}
function tgAdd(x){const e=$('#tgin');if(!e)return;const a=e.value.split(',').map(z=>z.trim()).filter(Boolean);if(!a.includes(x))a.push(x);e.value=a.join(', ')}
function tgSave(i){const t=D.texts[i],a=[...new Set(($('#tgin').value||'').split(',').map(z=>z.trim()).filter(Boolean))];if(a.length)t.tg=a;else delete t.tg;t.mt=Date.now();save();const o=document.getElementById('sh2');if(o)o.remove();draw()}
function sortMenu(){const c=courseOf(D.curCourse);if(!c)return;const o=[['auto','Otomatik: kaldığın ders üstte, sonra numara sırası'],['man','Elle sıra (▲▼)'],['name','Ada göre (A→Z, 1,2,10)'],['new','Yeniden eskiye'],['todo','Bitmeyenler önce']];const m=document.createElement('div');m.id='sh2';
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh"><b>↕️ Ders sıralaması</b>${o.map(([k,n])=>`<button onclick="setSort('${k}')">${(c.sort||'auto')===k?'✓ ':''}${n}</button>`).join('')}<button onclick="this.closest('#sh2').remove()">Kapat</button></div>`;document.body.append(m)}
function setSort(k){const c=courseOf(D.curCourse);if(!c)return;c.sort=k;c.mt=Date.now();save();const o=document.getElementById('sh2');if(o)o.remove();draw()}
function freezeOrder(c){const ls=lessonsOf(c.id);ls.forEach(([t],k)=>{t.so=k*10});c.sort='man';c.mt=Date.now()}
function moveL(i,d){const c=courseOf(D.curCourse);if(!c)return;if(c.sort!=='man')freezeOrder(c);const ls=lessonsOf(c.id),p=ls.findIndex(([,j])=>j===i),q=p+d;if(p<0||q<0||q>=ls.length)return;[ls[p],ls[q]]=[ls[q],ls[p]];ls.forEach(([t],k)=>{t.so=k*10;t.mt=Date.now()});save();draw()}
function moveC(id,d){const l=lang(),cs=sortedCourses(D.courses.filter(c=>c.l===l)),p=cs.findIndex(c=>c.id===id),q=p+d;if(p<0||q<0||q>=cs.length)return;[cs[p],cs[q]]=[cs[q],cs[p]];cs.forEach((c,k)=>{c.ord=k*10;c.mt=Date.now()});D.libSort='manual';D.libEdit=true;save();draw()}
function libSortMenu(){if(D.libEdit){D.libEdit=false;save();draw();return}const opts=[['smart','Akıllı sıra','Önce seviye (A1→C2), sonra numaralı kurslar'],['level','Seviyeye göre','Başlangıç 1 → İleri 2, seviyesizler en altta'],['manual','Elle sırala','Kursları oklarla yukarı/aşağı taşı'],['name','Ada göre','A–Z'],['recent','En son düzenlenen','Son değiştirilen kurslar üstte'],['progress','Tamamlanma oranı','İlerlemesi yüksek olanlar üstte'],['category','Kategori adına göre','Aynı kategorideki kursları yan yana getir']];const m=document.createElement('div');m.id='sh2';m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh lsort"><b>↕ Sıralama</b><small>Kursların hangi sırayla listeleneceğini seç.</small>${opts.map(([k,n,h])=>`<button class="${(D.libSort||'smart')===k?'on':''}" onclick="libSortSet('${k}')"><span class="sort-choice"><b>${n}</b><small>${h}</small></span><i class="sort-ck" aria-hidden="true">${(D.libSort||'smart')===k?'✓':''}</i></button>`).join('')}<button onclick="this.closest('#sh2').remove()">Kapat</button></div>`;document.body.append(m)}
function libSortSet(k){if(k==='manual'){const cs=sortedCourses(D.courses.filter(c=>c.l===lang()));cs.forEach((c,i)=>{c.ord=i*10});D.libEdit=true}else{D.libEdit=false;if(k==='smart')D.courses.filter(c=>c.l===lang()).forEach(c=>delete c.ord)}D.libSort=k;save();const m=$('#sh2');if(m)m.remove();draw()}
function libCategorySet(x){libCategory=x;draw()}
function libTagSet(x){libTag=x===libTag?'':x;draw()}
function lxTouch(id){if(!id)return;D.last=id;const r=(D.recent||[]).filter(x=>x!==id);r.unshift(id);D.recent=r.slice(0,30)}
function lxRecentLessons(l,skip,n){const out=[],seen=new Set();for(const id of D.recent||[]){if(seen.has(id))continue;seen.add(id);const t=D.texts.find(x=>x.id===id&&x.l===l);if(t&&t!==skip)out.push(t);if(out.length>=(n||8))break}return out}
function lxWorkedShelf(l,skip){const w=lxRecentLessons(l,skip||null,10);return w.length?`<div class="sec"><h3>Son çalıştıkların</h3></div><div class="shelf">${w.map(t=>lcard(t,D.texts.indexOf(t))).join('')}</div>`:''}
function lxLastLesson(l){let p=(D.recent||[]).map(id=>D.texts.find(t=>t.id===id&&t.l===l)).find(Boolean)||(D.last&&D.texts.find(t=>t.id===D.last&&t.l===l))||null;if(!p){const all=D.texts.filter(t=>t.l===l);p=all.filter(t=>!t.done&&(t.pg||t.si||t.vt)).pop()||all.filter(t=>!t.done).pop()||null}if(!p)return null;if(p.done){const nx=(lessonsOf(p.c).find(([t])=>!t.done)||[])[0];return nx||p}return p}
function libScreen(v){ensureCourses();const l=lang();
 const last=lxLastLesson(l),cs=D.courses.filter(c=>c.l===l),dk=dkey(),cn=coins(dk,l),g=cgoal();
 const recent=D.texts.map((t,i)=>[t,i]).filter(([t])=>t.l===l&&t!==last).slice(-12).reverse();
 const top=libView!=='home'?'':`<div class="dgoal" onclick="tab='stats';draw()"><div class="dgt"><b>🪙 ${cn} / ${g}</b><small>bugünkü hedef</small><span>${cn>=g?'🎉 Tamam!':Math.max(0,g-cn)+' coin kaldı'}</span></div><div class="dgb"><i style="width:${Math.min(100,100*cn/g)}%"></i></div>
 <div class="dgs"><span>⏱ ${fmtMin(dayVal(dk,'rt',l))}</span><span>🎧 ${fmtMin(dayVal(dk,'lt',l))}</span><span>🆕 ${dayVal(dk,'lq',l)}</span><span>🔁 ${dayVal(dk,'rev',l)}</span></div></div>
 ${lxContinueHtml(last,l)}`;v.innerHTML=top+libBody(l,cs);fill()}
function openC(id){D.curCourse=id;tab='course';draw()}
function lessonRow(t,i,n){const s=lessonStats(t),pg=pagesOf(t).length,tv=thumbOf(t);const sm=typeof SELM!=='undefined'&&SELM,on=sm&&SELM.has(t.id);return`<div class="lrow2${t.done?' done':''}${sm?' selm':''}${on?' seled':''}" data-i="${i}" onclick="${sm?`selToggle(${i})`:`openL(${i})`}"><div class="lth" style="background:${grad(n)}">${sm?`<i class="selk">${on?'✓':''}</i>`:''}${tv?`<img data-img="${esc(tv)}" alt="">`:`<span>${n+1}</span>`}${t.yt?'<i class="vbadge">🎬</i>':t.au?'<i class="vbadge">🎧</i>':''}${t.done?'<i class="dbadge">✓</i>':''}</div>
  <div class="li"><b>${esc(t.n||t.t.slice(0,40))}</b><small><i class="nw">●</i> %${s.neu} yeni · ${s.lq} LingQ · ${s.u} kelime · ${pg} sayfa</small><div class="bar3"><i class="k" style="width:${s.known}%"></i><i class="q" style="width:${100-s.known-s.neu}%"></i></div>${tagChips(t)}</div>
  <span class="lbt">${D.curEdit?`<button onclick="event.stopPropagation();moveL(${i},-1)" title="Yukarı">▲</button><button onclick="event.stopPropagation();moveL(${i},1)" title="Aşağı">▼</button>`:''}${(ytId(t)||t.au||(plCfg().eng==='tts'&&(t.t||'').length>40))?`<button class="lx-plbtn${plHas(t)?' on':''}" onclick="event.stopPropagation();plToggleLesson(${i})" title="Playlist" aria-label="Playlist'e ekle/çıkar">♪</button>`:''}<button class="lmove" onclick="event.stopPropagation();moveLessonMenu(${i})" title="Başka kursa taşı" aria-label="Başka kursa taşı">↗</button><button onclick="event.stopPropagation();editTags(${i})" title="Etiketler">🏷</button><button class="lmore" onclick="event.stopPropagation();delL(${i})" title="Dersi sil" aria-label="Dersi sil">🗑</button></span></div>`}
function courseScreen(v){ensureCourses();const c=courseOf(D.curCourse);if(!c){go('lib');return}const ls=lessonsOf(c.id),cv=coverOf(c),st=ls.map(([t])=>lessonStats(t)),nw=st.reduce((a,x)=>a+x.u,0),kn=st.length?Math.round(st.reduce((a,x)=>a+x.known,0)/st.length):0,dn=ls.filter(([t])=>t.done).length;
 const nx=ls.find(([t])=>!t.done);
 v.innerHTML=`<div class="cban" style="background:${grad(D.courses.indexOf(c))}">${cv?`<img data-img="${esc(cv)}" alt="">`:''}<div class="cbo"><button class="cbk" onclick="goHome()" title="Ana sayfa" aria-label="Ana sayfa">${lessonHomeIcon()}</button><button class="cbk cbm" onclick="cMenu()" title="Kurs işlemleri">⋯</button>
 <div class="cbt"><small>${FLAG[c.l]} ${LNAME[c.l]} kursu${c.cat?' · 🏷 '+esc(c.cat):''}</small><b>${esc(c.n)}</b><span>${ls.length} ders · ${nw.toLocaleString('tr')} kelime · %${kn} bilinen · ${dn}/${ls.length} bitti</span></div></div></div>
 <div id="cm"></div>
 ${ls.some(([t])=>ytId(t)||t.au||(plCfg().eng==='tts'&&(t.t||'').length>40))?`<button type="button" class="lx-pl-addall" onclick="plAddCourse('${c.id}')">♪ Dersleri playlist'e ekle</button>`:''}
 ${(()=>{const flat=D.curEdit||['man','name','new','todo'].includes(c.sort||'');if(!ls.length)return'<div class="box">Bu kursta ders yok.</div>';
 if(flat)return`<div class="lgrid">${ls.map(([t,i],n)=>lessonRow(t,i,n)).join('')}</div>`;
 const last=D.last&&ls.find(([t])=>t.id===D.last&&!t.done),cur=last||ls.find(([t])=>!t.done),rest=ls.filter(([t])=>!t.done&&(!cur||t!==cur[0])),dn=ls.filter(([t])=>t.done);
 const idx=x=>ls.indexOf(x);
 return(cur?`<div class="sec"><h3>▶ ${last?'Kaldığın ders':'Sıradaki ders'}</h3></div><div class="lgrid cur">${lessonRow(cur[0],cur[1],idx(cur))}</div>`:'')
 +(rest.length?`<div class="sec"><h3>Sıradakiler <small>${rest.length}</small></h3></div><div class="lgrid">${rest.map(x=>lessonRow(x[0],x[1],idx(x))).join('')}</div>`:'')
 +(dn.length?`<details class="dnl" open><summary>✓ Biten dersler <small>${dn.length}</small></summary><div class="lgrid">${dn.map(x=>lessonRow(x[0],x[1],idx(x))).join('')}</div></details>`:'')
 +(ls.length>1?`<details class="dnl"><summary>📚 Tüm dersler (sırayla) <small>${ls.length}</small></summary><div class="lgrid">${ls.map((x,n)=>lessonRow(x[0],x[1],n)).join('')}</div></details>`:'')})()}`;fill()}
function cMenu(){const c=courseOf(D.curCourse),m=document.createElement('div');m.id='sh2';m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh"><b>${esc(c.n)}</b><button onclick="this.closest('#sh2').remove();addTo(D.curCourse)">➕ Bu kursa ders ekle</button><button onclick="this.closest('#sh2').remove();selStart()">☑️ Seç ve toplu sil</button><button onclick="this.closest('#sh2').remove();sortMenu()">↕️ Ders sıralaması</button><button onclick="this.closest('#sh2').remove();D.curEdit=!D.curEdit;if(D.curEdit)freezeOrder(D.courses.find(c=>c.id===D.curCourse));draw()">✋ Elle sırala (▲▼) ${D.curEdit?'— kapat':''}</button><button onclick="this.closest('#sh2').remove();lqLevelMenu()">📶 Seviye ata${typeof courseLevel==='function'&&courseLevel(c)?' · '+LQLV[courseLevel(c)]:''}</button><button onclick="this.closest('#sh2').remove();courseCategoryMenu()">🗂 Kategori ata${c.cat?' · '+esc(c.cat):''}</button><button onclick="this.closest('#sh2').remove();renameC()">✏️ Adını değiştir</button><button onclick="this.closest('#sh2').remove();delC()">🗑 Kursu sil</button><button onclick="this.closest('#sh2').remove()">Kapat</button></div>`;document.body.append(m)}
function courseCategoryMenu(){const c=courseOf(D.curCourse);if(!c)return;const m=document.createElement('div');m.id='sh2';const cats=[...new Set(D.courses.map(x=>(x.cat||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'tr'));m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh"><b>🗂 Kurs kategorisi</b><small>${esc(c.n)}</small><input id="catName" maxlength="40" value="${esc(c.cat||'')}" placeholder="Örn. Havacılık, Haberler, A1"><div class="chips2 wrap">${cats.map(x=>`<button data-cat="${esc(x)}" onclick="$('#catName').value=this.dataset.cat">${esc(x)}</button>`).join('')}</div><button onclick="courseCategorySave()">Kaydet</button>${c.cat?'<button onclick="courseCategorySave(true)">Kategoriyi kaldır</button>':''}<button onclick="this.closest('#sh2').remove()">Vazgeç</button></div>`;document.body.append(m)}
function courseCategorySave(clear=false){const c=courseOf(D.curCourse);if(!c)return;const val=clear?'':($('#catName')?.value||'').trim().replace(/\s+/g,' ');if(val)c.cat=val;else delete c.cat;c.mt=Date.now();save();const m=$('#sh2');if(m)m.remove();draw();toast(val?`🗂 “${val}” kategorisine eklendi`:'Kategori kaldırıldı')}
function moveLessonMenu(i){const t=D.texts[i];if(!t)return;const from=courseOf(t.c),targets=D.courses.filter(c=>c.l===t.l&&c.id!==t.c),m=document.createElement('div');m.id='sh2';m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh"><b>↗ Dersi başka kursa taşı</b><small>${esc(t.n||'Ders')} · mevcut kurs: ${esc(from?from.n:'')}</small><label>Hedef kurs<select id="moveTo" onchange="$('#moveNewName').style.display=this.value==='+'?'':'none'">${targets.map(c=>`<option value="${esc(c.id)}">${esc(c.n)}${c.cat?' · '+esc(c.cat):''} (${lessonsOf(c.id).length} ders)</option>`).join('')}<option value="+" ${targets.length?'':'selected'}>＋ Yeni kurs oluştur</option></select></label><input id="moveNewName" maxlength="60" placeholder="Yeni kurs adı" style="${targets.length?'display:none':''}"><div class="row"><button onclick="moveLessonDo(${i})">Taşı</button><button onclick="this.closest('#sh2').remove()">Vazgeç</button></div><small>Dersin ilerlemesi, çevirileri ve kelime geçmişi korunur.</small></div>`;document.body.append(m)}
function moveLessonDo(i){const t=D.texts[i];if(!t)return;const source=courseOf(t.c),sel=$('#moveTo')?.value;if(!source||!sel)return;let target=sel==='+'?null:courseOf(sel);if(sel==='+'){const name=($('#moveNewName')?.value||'').trim();if(!name){toast('Yeni kurs adını yaz');return}target=D.courses.find(c=>c.l===t.l&&c.n.toLocaleLowerCase()===name.toLocaleLowerCase()&&c.id!==source.id);if(!target){target={id:uid('c'),l:t.l,n:name,at:Date.now()};D.courses.push(target)}}if(!target||target.l!==t.l||target.id===source.id)return;const norm=s=>(s||'').trim().replace(/\s+/g,' ').toLocaleLowerCase(),dupe=D.texts.find(x=>x.id!==t.id&&x.c===target.id&&x.l===t.l&&norm(x.n)===norm(t.n));if(dupe){toast('Bu kursta aynı adlı ders var. Önce adını değiştir; taşıma durduruldu.');return}const sourceManual=source.sort==='man'||(!source.sort&&lessonsOf(source.id).some(([x])=>x.so!=null)),targetManual=target.sort==='man'||(!target.sort&&lessonsOf(target.id).some(([x])=>x.so!=null));if(sourceManual)freezeOrder(source);if(targetManual)freezeOrder(target);t.c=target.id;t.mt=Date.now();if(targetManual)t.so=(lessonsOf(target.id).length-1)*10;else delete t.so;source.mt=target.mt=Date.now();if(sourceManual)freezeOrder(source);if(!D.texts.some(x=>x.c===source.id)){tomb([source.id]);D.courses=D.courses.filter(x=>x.id!==source.id)}D.curCourse=target.id;D.curEdit=false;save();const m=$('#sh2');if(m)m.remove();draw();toast(`↗ “${t.n||'Ders'}” → ${target.n}`)}
function renameC(){const c=courseOf(D.curCourse);$('#cm').innerHTML=`<div class="box"><input id="cn2" value="${esc(c.n)}"><div class="row"><button onclick="courseOf(D.curCourse).n=$('#cn2').value.trim()||'Kurs';save();draw()">Kaydet</button><button onclick="draw()">Vazgeç</button></div></div>`}
function delC(){const ls=lessonsOf(D.curCourse);$('#cm').innerHTML=`<div class="box"><b>Kursu sil?</b> ${ls.length} ders de silinir. Kelimeler ve Anki ilerlemen kalır.<div class="row"><button onclick="delCDo()">Sil</button><button onclick="draw()">Vazgeç</button></div></div>`}
// v352: derse basılı tut → işlem menüsü (Sil / Taşı / Etiket / Seç)
function lessonMenu(i){const t=D.texts[i];if(!t)return;const old=document.getElementById('sh2');if(old)old.remove();const m=document.createElement('div');m.id='sh2';
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh"><b>${esc(t.n||'Ders')}</b><button onclick="this.closest('#sh2').remove();goHome()">🏠 Ana sayfa</button><button onclick="this.closest('#sh2').remove();delL(${i})" style="color:#c0392b">🗑 Dersi sil</button><button onclick="this.closest('#sh2').remove();lessonCourseGo(${i},0)">📂 Dersin kursuna git</button><button onclick="this.closest('#sh2').remove();lessonCourseGo(${i},1)">✓ Kursun biten dersleri</button><button onclick="this.closest('#sh2').remove();moveLessonMenu(${i})">↗ Başka kursa taşı</button><button onclick="this.closest('#sh2').remove();editTags(${i})">🏷 Etiketler</button>${(!t.yt&&!t.au&&!(t.cues&&t.cues.length))?`<button onclick="this.closest('#sh2').remove();lessonClean(${i})">🧹 Metni temizle (menü/reklam)</button>`:''}<button onclick="this.closest('#sh2').remove();selStart();selToggle(${i})">☑️ Seç (birden çok sil)</button><button onclick="this.closest('#sh2').remove()">Kapat</button></div>`;document.body.append(m)}
function lessonCourseGo(i,done){const t=D.texts[i];if(!t||!courseOf(t.c)){toast('Bu dersin kursu bulunamadı');return}openC(t.c);setTimeout(()=>{if(!done){window.scrollTo(0,0);return}const d=[...document.querySelectorAll('details.dnl')].find(x=>/Biten dersler/.test(x.textContent));if(d){d.open=true;d.scrollIntoView({block:'start'})}else toast('Bu kursta biten ders yok')},80)}
function lessonClean(i){const t=D.texts[i];if(!t)return;if(typeof webCleanLesson==='function'&&webCleanLesson(t,true)){DV++;save();draw();toast('🧹 Metin temizlendi')}else toast('Temizlenecek bir şey bulunamadı')}
(function(){let tm=null,sx=0,sy=0,fired=0;const clr=()=>{clearTimeout(tm);tm=null};
 document.addEventListener('touchstart',ev=>{const r=ev.target.closest&&ev.target.closest('.lrow2[data-i],.hcont[data-i]');if(!r||ev.target.closest('.lbt'))return;const p=ev.touches[0];sx=p.clientX;sy=p.clientY;clr();tm=setTimeout(()=>{tm=null;if(typeof SELM!=='undefined'&&SELM)return;fired=Date.now();try{navigator.vibrate&&navigator.vibrate(25)}catch(e){}lessonMenu(+r.dataset.i)},550)},{passive:true});
 document.addEventListener('touchmove',ev=>{if(!tm)return;const p=ev.touches[0];if(Math.abs(p.clientX-sx)>10||Math.abs(p.clientY-sy)>10)clr()},{passive:true});
 document.addEventListener('touchend',clr,{passive:true});document.addEventListener('touchcancel',clr,{passive:true});
 document.addEventListener('click',ev=>{if(fired&&Date.now()-fired<700&&ev.target.closest&&ev.target.closest('.lrow2,.hcont')){ev.stopPropagation();ev.preventDefault();fired=0}},true);
 document.addEventListener('contextmenu',ev=>{const r=ev.target.closest&&ev.target.closest('.lrow2[data-i],.hcont[data-i]');if(!r)return;ev.preventDefault();if(Date.now()-fired<700)return;fired=Date.now();lessonMenu(+r.dataset.i)})})();
// v351: toplu seçim: bir kurstaki hatalı dersleri işaretleyip birlikte sil
let SELM=null;
function selStart(){SELM=new Set();draw();selBar()}
function selCancel(){SELM=null;const b=document.getElementById('selbar');if(b)b.remove();draw()}
function selToggle(i){const t=D.texts[i];if(!t||!SELM)return;if(SELM.has(t.id))SELM.delete(t.id);else SELM.add(t.id);draw();selBar()}
function selAll(){const ls=lessonsOf(D.curCourse);if(!SELM)return;const all=ls.every(([t])=>SELM.has(t.id));ls.forEach(([t])=>all?SELM.delete(t.id):SELM.add(t.id));draw();selBar()}
function selBar(){let b=document.getElementById('selbar');if(!SELM){if(b)b.remove();return}if(!b){b=document.createElement('div');b.id='selbar';document.body.append(b)}const n=SELM.size;b.innerHTML=`<span>${n} ders seçili</span><button type="button" onclick="selAll()">Tümü</button><button type="button" class="selbad" ${n?'':'disabled'} onclick="selDel()">🗑 Sil</button><button type="button" onclick="selCancel()">Vazgeç</button>`}
function selDel(){if(!SELM||!SELM.size)return;const ids=[...SELM],m=document.createElement('div');m.id='sh2';m.innerHTML=`<div class="mbg"></div><div class="msh"><b>${ids.length} ders silinsin mi?</b><small>Sadece derslerin metni silinir. Kelimelerin, seviyeleri, Anki kartların ve tekrar geçmişin olduğu gibi kalır.</small><button class="brb" id="dy" style="background:#e5484d;color:#fff;border:0">🗑 ${ids.length} dersi sil</button><button id="dn">Vazgeç</button></div>`;document.body.append(m);const sb=document.getElementById('selbar');if(sb)sb.style.display='none';const close=()=>{m.remove();const q=document.getElementById('selbar');if(q)q.style.display=''};m.querySelector('.mbg').onclick=close;$('#dn').onclick=close;
 $('#dy').onclick=()=>{close();const gone=new Set(ids),cids=new Set();for(const t of D.texts)if(gone.has(t.id)){if(t.c)cids.add(t.c);if(t.auLocal&&t.au&&'caches' in window)caches.open('lexora-audio').then(c=>c.delete(t.au)).catch(()=>{})}
  tomb(ids);D.texts=D.texts.filter(t=>!gone.has(t.id));if(D.last&&gone.has(D.last))D.last=null;if(cur>=D.texts.length)cur=0;
  const empty=[...cids].filter(c=>!D.texts.some(x=>x.c===c));if(empty.length){tomb(empty);D.courses=D.courses.filter(c=>!empty.includes(c.id))}
  SELM=null;const b=document.getElementById('selbar');if(b)b.remove();save();if(empty.includes(D.curCourse))go('lib');else draw();toast('🗑 '+ids.length+' ders silindi · kelimeler duruyor')}}
function delL(i){const t=D.texts[i];if(!t)return;t.id=t.id||uid('t');const id=t.id,old=document.getElementById('sh2');if(old)old.remove();const m=document.createElement('div');m.id='sh2';
 m.innerHTML=`<div class="mbg"></div><div class="msh"><b>"${esc(t.n||'Ders')}" silinsin mi?</b><small>Sadece dersin metni silinir. Kelimelerin, seviyeleri, Anki kartların ve tekrar geçmişin olduğu gibi kalır.</small><button class="brb" id="dy" style="background:#e5484d;color:#fff;border:0">🗑 Sil</button><button id="dn">Vazgeç</button></div>`;document.body.append(m);
 const close=()=>m.remove();m.querySelector('.mbg').onclick=close;$('#dn').onclick=close;$('#dy').onclick=()=>{close();const j=D.texts.findIndex(x=>x.id===id);if(j<0)return;const n=D.texts[j].n||'Ders';const cid=D.texts[j].c;const au0=D.texts[j].auLocal&&D.texts[j].au;tomb([id]);D.texts.splice(j,1);if(au0&&'caches' in window)caches.open('lexora-audio').then(c=>c.delete(au0)).catch(()=>{});if(cur>=D.texts.length)cur=0;if(D.last===id)D.last=null;const inRd=(tab==='lesson'||tab==='vlesson');try{if(tab==='vlesson'){vlPause();vlStop(true)}}catch(_){}const empty=cid&&!D.texts.some(x=>x.c===cid);if(empty){const cn=(courseOf(cid)||{}).n||'Kurs';tomb([cid]);D.courses=D.courses.filter(c=>c.id!==cid);save();go('lib');toast(`🗑 "${n}" silindi · kurs boş kaldığı için "${cn}" da kaldırıldı · kelimeler duruyor`)}else{save();if(inRd)go('lib');else draw();toast(`🗑 "${n}" silindi · kelimeler duruyor`)}}}
let addCourse='';function addTo(id){addCourse=id;tab='add';draw()}
function courseSelect(l){ensureCourses();const cs=D.courses.filter(c=>c.l===l),sel=addCourse&&courseOf(addCourse)&&courseOf(addCourse).l===l?addCourse:(cs.find(c=>c.n=='Derslerim')||cs[0]||{}).id;
 return`<label>Kurs<select id="cs" onchange="$('#cnw').style.display=this.value=='+'?'':'none'">${cs.map(c=>`<option value="${c.id}" ${c.id===sel?'selected':''}>${esc(c.n)}</option>`).join('')}<option value="+" ${cs.length?'':'selected'}>➕ Yeni kurs…</option></select></label><input id="cnw" placeholder="Yeni kurs adı" style="${cs.length?'display:none':''}">`}
function pickCourse(l){const s=$('#cs');if(s&&s.value&&s.value!=='+'&&courseOf(s.value))return s.value;const n=($('#cnw')&&$('#cnw').value.trim())||'Derslerim';
 let c=D.courses.find(c=>c.l===l&&c.n===n);if(!c){c={id:uid('c'),l,n,at:Date.now()};D.courses.push(c)}return c.id}
function setLast(l){const t=D.texts[D.texts.length-1];t.id=t.id||uid('t');t.c=pickCourse(l)}

// sayfalar
const pgCache={},PGW=75;
function pagesOf(t){const key=t.id+':'+t.t.length;if(pgCache[key])return pgCache[key];const out=[],re=/[^.!?\n]*(?:[.!?]+["'”’)]*|\n+|$)\s*/g;let st=0,cnt=0,m;
 while((m=re.exec(t.t))&&m[0]){cnt+=(m[0].match(/[\p{L}]+/gu)||[]).length;const end=m.index+m[0].length;if(cnt>=PGW||/\n\s*\n/.test(m[0])&&cnt>=PGW/2){out.push([st,end]);st=end;cnt=0}if(re.lastIndex>=t.t.length)break}
 if(st<t.t.length&&t.t.slice(st).trim())out.push([st,t.t.length]);if(!out.length)out.push([0,t.t.length]);return pgCache[key]=out}
// LingQ okuyucu: üstte ilerleme + coin, metin kutusuz; altta sesli okuma çubuğu; sayfayı kaydırarak çevir
function lessonHomeIcon(){return lxIcon('home','solo')}
function lessonBackIcon(){return'<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M4 12h11M8.5 7.5L4 12l4.5 4.5"/></svg>'}
function lessonBack(){goHome('back')}
function rdCoinBtn(l,stop){const cn=coins(dkey(),l),g=cgoal(),p=Math.min(100,Math.round(100*cn/g));return`<button type="button" class="vcoin vring${cn>=g?' done':''}" style="--p:${p}" onclick="${stop};lessonStatsSheet('${l}')" title="Bugünkü ilerleme" aria-label="Bugünkü ilerleme ${cn} / ${g}"><span class="vr-in"><i>🪙</i><b id="vcoin">${cn}</b></span></button>`}
function rdCoinRefresh(){try{const b=document.querySelector('.vcoin.vring');if(!b)return;const l=(D.texts[cur]||{}).l||statsLang(),cn=coins(dkey(),l),g=cgoal();b.style.setProperty('--p',Math.min(100,Math.round(100*cn/g)));b.classList.toggle('done',cn>=g);const n=b.querySelector('b');if(n)n.textContent=cn}catch(_){}}
function lessonStatsSheet(l){l=l||statsLang();const k=dkey(),cn=coins(k,l),g=cgoal(),v=f=>dayVal(k,f,l),sec=s=>{s=Math.round(s||0);return s>=3600?Math.floor(s/3600)+'<small>sa</small> '+Math.floor(s%3600/60)+'<small>dk</small>':Math.floor(s/60)+'<small>dk</small> '+(s%60)+'<small>sn</small>'},rt=v('rt'),lt=v('lt'),rd=v('rd'),wpm=rt>=30?Math.round(rd/(rt/60)):0;
 document.getElementById('sh2')?.remove();const m=document.createElement('div');m.id='sh2';
 const tile=(a,b,c)=>`<div class="stt"><span>${a}</span><b>${b}</b><i>${c}</i></div>`;
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><section class="msh lqstats" role="dialog" aria-modal="true" aria-label="Bugünkü ilerleme"><div class="lqs-grab"></div><button type="button" class="lqs-all" onclick="document.getElementById('sh2').remove();tab='stats';draw()">Tüm istatistikleri görüntüle ›</button><div class="lqs-day"><div class="lqs-h"><b>Bugünkü ilerleme</b><span>${cn}/${g} 🪙${cn>=g?' 🔥':''}</span></div><div class="lqs-bar"><i style="width:${Math.min(100,Math.round(100*cn/g))}%"></i></div></div><div class="lqs-grid">${tile('Oluşturulmuş LingQlar',v('lq'),'🆕')}${tile('Bilinen kelimeler',v('kn'),'✅')}${tile('Çalışma süresi',sec(rt+lt),'⏱')}${tile('Okuma hızı',wpm?wpm+'<small>wpm</small>':'—','⚡')}${tile('Dinlenen süre',sec(lt),'🎧')}${tile('Okunan kelimeler',Math.round(rd)+'<small>w</small>','📖')}</div></section>`;
 document.body.append(m)}
function rdNextFit(){const e=document.getElementById('nxts');if(!e)return;try{e.style.display='';const box=e.parentNode,r=e.getBoundingClientRect(),bx=box.getBoundingClientRect(),ctl=document.querySelector('.vctl'),collapsed=document.body.classList.contains('vl-controls-collapsed');let lim=bx.top+box.clientHeight;if(ctl&&!collapsed&&getComputedStyle(ctl).display!=='none'){lim=Math.min(lim,ctl.getBoundingClientRect().top-6)}const nav=document.querySelector('.pgnav');if(nav&&collapsed===false&&nav.getBoundingClientRect().bottom>lim+60)lim=Math.min(lim,nav.getBoundingClientRect().top);e.style.display=r.bottom<=lim?'flex':'none'}catch(_){}}
function rdHead(x){const c=courseOf(x.c);let p=0;try{p=mode==='sent'?((x.si||0)+1)/sentsOf(x).length:((x.pg||0)+1)/pagesOf(x).length}catch(e){}
 return`<div class="vlhead lq5"><div class="vtop"><button class="vx" onclick="lessonBack()" title="Geri" aria-label="Geri">${lessonBackIcon()}</button><div class="vprog"><i style="width:${Math.round(100*p)}%"></i></div><button type="button" class="vx vcourse" onclick="lessonJump()" title="Kurstaki dersler" aria-label="Kurstaki dersler">${lxIcon('books','solo')}</button>${rdCoinBtn(x.l,'rdStop()')}</div><div class="rd-title-line"><div class="rdt">${c?'<b>'+esc(c.n)+'</b> · ':''}<b>${esc(x.n||'Ders')}</b></div><span class="rd-pills"><button type="button" id="rdcompact" class="rd-compact-play" onclick="rdToggle()" aria-label="Oynat" title="Oynat">${lxIcon('play','solo')}</button><button type="button" class="lx-tr-pill ${D.vtr?'on':''}" onclick="toggleLessonTr()" title="Çeviriyi aç/kapat" aria-label="Çeviri">${lessonTranslateButton()}</button>${lxGlossPill()}</span></div></div>`}
// v335: metin dersleri video dersiyle AYNI alt oynatıcıyı kullanır (iki satır: hız/geri/oynat/ileri/mod + kelimeler/AI/ayar/gizle)
function rdSkipIcon(back){return `<svg class="vl-skip-svg rd" viewBox="0 0 40 48" aria-hidden="true"><g${back?'':' transform="translate(40 0) scale(-1 1)"'}><path d="M9 9a15 15 0 1 1-3 17M9 3v6h7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g><text x="20" y="25" text-anchor="middle" font-size="14" font-weight="800" fill="currentColor">1</text><text x="20" y="46" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">cümle</text></svg>`}
// v338: metin dersi üst ilerleme çubuğu: thumb'u konumla birlikte hareket eder; sürüklenince sayfa / cümle / kaydırma konumuna atlar
function rdSetProg(f,label){const el=document.querySelector('.vprog');if(!el)return;const p=Math.round(1000*Math.max(0,Math.min(1,f)))/10;el.style.setProperty('--p',p+'%');const b=el.querySelector('i');if(b)b.style.width=p+'%';let c=el.querySelector('.vprog-count');if(!c){c=document.createElement('span');c.className='vprog-count';c.id='vprog-count';el.appendChild(c)}if(label!=null)c.textContent=label}
function rdProgN(){const x=D.texts[cur];if(!x)return 1;if(mode==='sent')return sentsOf(x).length;if(mode==='read'&&!D.rdLegacyPages)return LAY&&LAY.id===x.id?LAY.pages.length:1;if(mode==='scroll')return 100;return pagesOf(x).length}
function rdScrubInit(){const el=document.querySelector('.vprog');if(!el||el._sc||document.body.classList.contains('vlmode')&&tab==='vlesson')return;el._sc=1;el.setAttribute('role','slider');el.setAttribute('aria-label','Ders ilerlemesi');
 let on=false,j=0;const frac=ev=>{const r=el.getBoundingClientRect();return Math.min(1,Math.max(0,(ev.clientX-r.left)/Math.max(1,r.width)))};
 const idx=f=>{const n=rdProgN();return Math.min(n-1,Math.max(0,Math.round(f*(n-1))))};
 const show=ev=>{const n=rdProgN();j=idx(frac(ev));rdSetProg(n>1?j/(n-1):1,mode==='scroll'?(j+1)+'%':(j+1)+'/'+n)};
 el.addEventListener('pointerdown',ev=>{rdStop();on=true;el.classList.add('drag');try{el.setPointerCapture(ev.pointerId)}catch(_){}show(ev);ev.preventDefault()});
 el.addEventListener('pointermove',ev=>{if(on)show(ev)});
 const end=ev=>{if(!on)return;on=false;el.classList.remove('drag');show(ev);const x=D.texts[cur];if(!x)return;
  if(mode==='sent'){x.si=j;save();draw();return}
  if(mode==='scroll'){const box=$('#txt');if(box){const start=scrollY+box.getBoundingClientRect().top,max=Math.max(0,box.offsetHeight-innerHeight+Math.max(0,start));scrollTo(0,start+max*j/99)}return}
  if(mode==='read'&&!D.rdLegacyPages&&LAY&&LAY.pages[j]){x.po=LAY.pages[j][0];x.pg=pageOfPos(x,x.po);save();readPaged(x);return}
  x.pg=j;save();draw()};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',()=>{on=false;el.classList.remove('drag')})}
function rdBar(x){try{document.body.classList.toggle('vl-controls-collapsed',vlCol());document.body.classList.remove('vl-ctl-exp')}catch(_){}
 return`<div class="vctl vlctl rdctl"><button type="button" class="vlgrab" onclick="if(event.detail===0)vlCtlStep(0)" aria-label="Oynatıcıyı küçült / büyüt"><i></i></button><div class="vlctl-left"><button id="rdspd" class="vl-speed" onclick="rdSpeed()" title="Okuma hızı">${D.rspd||1}x</button><button type="button" class="vl-skip vl-back" onclick="rdSkip(-1)" aria-label="Önceki cümle">${rdSkipIcon(true)}</button><button class="vpl" id="rdpl" onclick="rdToggle()" aria-label="Oynat / duraklat">${lxIcon('play','solo')}</button><button type="button" class="vl-skip vl-forward" onclick="rdSkip(1)" aria-label="Sonraki cümle">${rdSkipIcon(false)}</button><button class="vl-action-btn vl-mode-btn" data-mode="${mode}" onclick="rdModeMenu()" title="Okuma modu" aria-label="Okuma modu">${vlModeIcon(mode)}</button></div><div class="vlctl-right"><button class="vl-action-btn vl-words-btn" onclick="lqWords()" title="Bu dersin kelimeleri" aria-label="Bu dersin kelimeleri">${vlBookIcon()}</button><button class="vl-action-btn vl-more-btn" onclick="lessonMenu(cur)" title="Dersi sil / taşı / temizle" aria-label="Ders menüsü">⋯</button>${aiBtn('vl-action-btn')}<button class="vl-action-btn vl-settings-btn" onclick="rdMenu()" title="Ayarlar" aria-label="Ayarlar">${vlSettingsIcon()}</button><button type="button" class="vlctl-collapse" onclick="vlControlsToggle()" aria-label="Kontrolleri ${vlCol()?'göster':'gizle'}" aria-expanded="${!vlCol()}">${vlChev(vlCol())}</button></div></div>`}
// Kitap gibi sayfa: metin, ekranın boş alanına sığacak şekilde cümle sınırlarında sayfalara bölünür (kaydırma yok).
let LAY=null;
function rdMeasure(x,txt,pad){const ss=sentsOf(x),cs=getComputedStyle(txt),lh=parseFloat(cs.lineHeight)||(parseFloat(cs.fontSize)||22)*1.75,limit=txt.clientHeight-lh*0.35-pad-(parseFloat(cs.paddingBottom)||0),pages=[];
 let start=0,cnt=0;txt.innerHTML='';const z=document.createElement('div');z.style.cssText='display:block;height:0;margin:0;padding:0;clear:both';txt.appendChild(z);const top0=()=>z.offsetTop;
 const add=gi=>{const s=ss[gi],nodes=[],ins=n=>{txt.insertBefore(n,z);nodes.push(n)};const sp=document.createElement('span');sp.className='ss';sp.textContent=x.t.slice(s[0],s[1]).trim();ins(sp);const nx=ss[gi+1],br=nx&&/\n\s*\n/.test(x.t.slice(s[1],nx[0]+1));
  if(D.vtr){const tr=lessonTranslation(x,gi,'sentences');if(tr){const d=document.createElement('div');d.className='str rdtr';d.textContent=tr;ins(d)}}
  ins(br?Object.assign(document.createElement('div'),{className:'rdpb'}):document.createTextNode(' '));return nodes};
 for(let gi=0;gi<ss.length;gi++){const nodes=add(gi);cnt++;
  if(cnt>1&&top0()>limit){nodes.forEach(n=>txt.removeChild(n));pages.push([start,gi-1]);while(txt.firstChild!==z)txt.removeChild(txt.firstChild);start=gi;add(gi);cnt=1}}
 if(ss.length)pages.push([start,ss.length-1]);
 txt.innerHTML='';
 return pages.map(([a,b],k)=>[k?ss[a][0]:0,k<pages.length-1?ss[pages[k+1][0]][0]:x.t.length])}
function rdLayout(x,txt){const cs=getComputedStyle(txt),sig=[txt.clientWidth,txt.clientHeight,cs.fontSize,cs.fontFamily,cs.lineHeight,D.vtr?1:0,x.t.length].join('|');
 if(LAY&&LAY.id===x.id&&LAY.sig===sig)return LAY;const prev=LAY&&LAY.id===x.id?LAY.pad:0;LAY={id:x.id,sig,pad:prev,pages:rdMeasure(x,txt,prev),lp:0};return LAY}
function rdLocate(x){const L=LAY;if(x.po==null||pageOfPos(x,x.po)!==Math.min(x.pg||0,pagesOf(x).length-1)){const lg=pagesOf(x);x.po=lg[Math.min(x.pg||0,lg.length-1)][0]}
 let i=L.pages.findIndex(([a,b])=>x.po>=a&&x.po<b);if(i<0)i=x.po>=x.t.length?L.pages.length-1:0;L.lp=i;x.po=L.pages[i][0];x.pg=pageOfPos(x,x.po)}
function rdGo(x,d){if(!LAY||LAY.id!==x.id){x.pg=(x.pg||0)+d;return}const n=LAY.pages.length;LAY.lp=Math.max(0,Math.min(n-1,LAY.lp+d));x.po=LAY.pages[LAY.lp][0];x.pg=pageOfPos(x,x.po);LAY.dir=d}
const PGL='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',PGR='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
// v626: ders okumada sağa/sola kaydırma. Dokunma (touch) olayları yerine işaretçi (pointer) olayları + touch-action:pan-y:
// Android Chrome yatay hareketi kendisi sahiplenip touchend'i iptal edebiliyordu (sayfa dönmüyordu). Dikey kaydırma serbest kalır.
function lxSwipe(el,cb){if(!el||el._lxSw)return;el._lxSw=1;el.style.touchAction='pan-y';let sx=null,sy=null,id=null,t0=0;
 el.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;sx=e.clientX;sy=e.clientY;id=e.pointerId;t0=Date.now()},{passive:true});
 const end=e=>{if(sx==null||e.pointerId!==id)return;const d=e.clientX-sx,dy=e.clientY-sy;sx=null;if(Date.now()-t0>1200||Date.now()-(window._lxSwAt||0)<400)return;if(Math.abs(d)>50&&Math.abs(d)>Math.abs(dy)*1.3){window._lxSwAt=Date.now();cb(d<0?1:-1)}};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',e=>{if(e.pointerId===id)sx=null});
 // v632: dokunmatik yedek — tarayıcı kaydırmayı üstlenip pointercancel gönderse de parmak kalkınca sayfa döner
 let tx=null,ty=null,tt0=0;el.addEventListener('touchstart',e=>{if(e.touches.length!==1){tx=null;return}tx=e.touches[0].clientX;ty=e.touches[0].clientY;tt0=Date.now()},{passive:true});
 el.addEventListener('touchend',e=>{if(tx==null)return;const t=e.changedTouches[0],d=t.clientX-tx,dy=t.clientY-ty;tx=null;if(Date.now()-tt0>1200||Date.now()-(window._lxSwAt||0)<400)return;if(Math.abs(d)>50&&Math.abs(d)>Math.abs(dy)*1.3){window._lxSwAt=Date.now();cb(d<0?1:-1)}},{passive:true})}
function readPaged(x){lxTouch(x.id);
 $('#p').innerHTML=`<div class="rd2" id="txt"></div><div class="pgnav"><button disabled onclick="turn(-1)" aria-label="Önceki sayfa">${PGL}</button><span></span><button disabled onclick="turn(1)" aria-label="Sonraki sayfa">${PGR}</button></div><div id="pm"></div>`;
 const box=$('#txt');let L,ps,lp,last,a,b;
 // v644: alttaki oynatıcı çubuğu açıkken (iki sıra) sayfa onun yüksekliği kadar kısalır → çeviri ve son satırlar çubuğun altında kalmaz
 const rdBarFit=()=>{const bar=document.querySelector('.vctl.rdctl');if(!bar||!bar.offsetParent)return 0;const occ=Math.round(Math.max(0,innerHeight-bar.getBoundingClientRect().top));document.body.style.setProperty('--rdbar',occ+'px');return occ};const occ0=rdBarFit();
 clearTimeout(window._rdBarT);window._rdBarT=setTimeout(()=>{if(tab==='lesson'&&mode==='read'&&D.texts[cur]===x&&Math.abs(rdBarFit()-occ0)>4)readPaged(x)},420);
 for(let tries=0;tries<4;tries++){L=rdLayout(x,box);rdLocate(x);ps=L.pages;lp=L.lp;last=lp===ps.length-1;[a,b]=ps[lp];
  const allS=sentsOf(x),ss=allS.map((se,gi)=>[se[0],se[1],gi]).filter(([s,e])=>e>a&&s<b);
  box.innerHTML=ss.map(([s0,e0,gi],j)=>{const tr=lessonTranslation(x,gi,'sentences');const br=/\n\s*\n/.test(x.t.slice(e0,(ss[j+1]||[e0])[0]+1));return `<span class="ss" data-j="${j}">${tokHtml(x.t.slice(Math.max(s0,a),Math.min(e0,b)).trim(),x.l)}</span>${tr?`<div class="str rdtr"${D.vtr?'':' hidden'}>${esc(tr)}</div>`:''}${br?'<div class="rdpb"></div>':' '}`}).join('');
  lxDecorate(box,x.l,sp=>{const j=+((sp.closest('.ss')||{}).dataset||{}).j;return ss[j]?lessonTranslation(x,ss[j][2],'sentences'):''});
  const zz=document.createElement('div');zz.style.cssText='height:0;clear:both';box.appendChild(zz);const need=zz.offsetTop;zz.remove();if(need<=box.clientHeight-(parseFloat(getComputedStyle(box).paddingBottom)||0)+2||ss.length<=1||tries===3)break;
  const lh=parseFloat(getComputedStyle(box).lineHeight)||36;L.pad=(L.pad||0)+lh;LAY=null;LAY={id:x.id,sig:'x',pad:L.pad,pages:[],lp:0};LAY.sig='';/* yeniden ölç */}
 rdSetProg(ps.length>1?lp/(ps.length-1):1,(lp+1)+'/'+ps.length);const nav=$('.pgnav');nav.children[0].disabled=lp===0;nav.children[1].textContent=`Sayfa ${lp+1} / ${ps.length}`;const nb=nav.children[2];nb.disabled=false;nb.classList.toggle('pgdone',last);nb.innerHTML=last?'Bitir ✓':PGR;nb.setAttribute('aria-label',last?'Dersi bitir':'Sonraki sayfa');nb.setAttribute('onclick',last?'blueKnown(true)':'turn(1)');try{document.getElementById('nxts')?.remove();const aS=sentsOf(x);let lg=-1;aS.forEach((se,gi)=>{if(se[1]>a&&se[0]<b)lg=gi});const nx=lg>=0?aS[lg+1]:null;if(nx&&!last){const nt=x.t.slice(nx[0],nx[1]).trim(),ntr=D.vtr?lessonTranslation(x,lg+1,'sentences'):'';const e=document.createElement('div');e.id='nxts';e.className='nxts';e.onclick=ev=>{ev.stopPropagation();turn(1)};e.innerHTML=`<span class="ss">${esc(nt)}</span>${ntr?`<div class="str rdtr">${esc(ntr)}</div>`:''}`;box.appendChild(e);rdNextFit();if(!window._nxObs){window._nxObs=new MutationObserver(()=>rdNextFit());window._nxObs.observe(document.body,{attributes:true,attributeFilter:['class']});addEventListener('resize',rdNextFit)}}}catch(_){}
 box.onclick=e=>{if(Date.now()-(window._lxSwAt||0)<350)return;const s=e.target.closest('.w');if(s){rdStop();cardAt(s,box,x.t,x.l)}};
 lxSwipe(box,dir=>{if(dir>0&&!last)turn(1);else if(dir<0&&lp>0)turn(-1)});
 // v644: kelime altı anlamları/çeviriler sonradan gelip satırları uzatınca sayfa taşar (son satır/çeviri kesilir) → taşma görülünce sayfa yeniden ölçülür
 try{if(window._rdOvObs)window._rdOvObs.disconnect();const key=x.id+':'+lp;if(window._rdOvKey!==key){window._rdOvKey=key;window._rdOvN=0}let tm=0;const chk=()=>{clearTimeout(tm);tm=setTimeout(()=>{if(!box.isConnected||tab!=='lesson'||mode!=='read')return;const nx=document.getElementById('nxts');const lastEl=[...box.children].filter(e=>e!==nx&&e.offsetParent).pop();const over=lastEl&&lastEl.getBoundingClientRect().bottom>box.getBoundingClientRect().bottom-(parseFloat(getComputedStyle(box).paddingBottom)||0)+2;if(over&&window._rdOvN<3){window._rdOvN++;const lh=parseFloat(getComputedStyle(box).lineHeight)||36,ov=lastEl.getBoundingClientRect().bottom-box.getBoundingClientRect().bottom;if(LAY&&LAY.id===x.id){LAY.pad=(LAY.pad||0)+Math.max(lh,ov+lh*.3);LAY.sig=''}readPaged(x)}},350)};
  window._rdOvObs=new MutationObserver(chk);window._rdOvObs.observe(box,{subtree:true,childList:true,attributes:true,attributeFilter:['class','data-gl','hidden']});chk()}catch(_){}
 try{if(L.dir&&box.animate){box.animate([{opacity:.2,transform:`translateX(${L.dir>0?28:-28}px)`},{opacity:1,transform:'none'}],{duration:170,easing:'ease-out'})}}catch(e){}L.dir=0;save()}
let _rdRz;addEventListener('resize',()=>{clearTimeout(_rdRz);_rdRz=setTimeout(()=>{if(typeof tab!=='undefined'&&tab==='lesson'&&mode==='read'&&LAY)draw()},250)});
function readPage(x){if(mode==='read'&&!D.rdLegacyPages)return readPaged(x);const ps=pagesOf(x);x.pg=Math.min(x.pg||0,ps.length-1);const[a,b]=mode==='scroll'?[0,x.t.length]:ps[x.pg],last=mode==='scroll'||x.pg===ps.length-1;D.last=x.id;
 const allS=sentsOf(x),ss=allS.map((se,gi)=>[se[0],se[1],gi]).filter(([s,e])=>e>a&&s<b);
 $('#p').innerHTML=`<div class="rd2" id="txt">${ss.map(([s0,e0,gi],j)=>{const tr=lessonTranslation(x,gi,'sentences');const br=/\n\s*\n/.test(x.t.slice(e0,(ss[j+1]||[e0])[0]+1));return `<span class="ss" data-j="${j}">${tokHtml(x.t.slice(Math.max(s0,a),Math.min(e0,b)).trim(),x.l)}</span>${tr?`<div class="str rdtr"${D.vtr?'':' hidden'}>${esc(tr)}</div>`:''}${br?'<div class="rdpb"></div>':' '}`}).join('')}</div>
 ${mode==='scroll'?'':`<div class="pgnav"><button ${x.pg?'':'disabled'} onclick="turn(-1)">◀</button><span>Sayfa ${x.pg+1} / ${ps.length}</span><button ${last?'disabled':''} onclick="turn(1)">▶</button></div>`}
 <button class="vfin" onclick="blueKnown(${last})">${last?'Dersi Bitir':'Sayfayı tamamla →'}</button><small class="sub" style="display:block;text-align:center;margin-bottom:90px">${last?'Dersi Bitir':'Sayfayı tamamla'}: sayfadaki mavi (yeni) kelimeler bilinen olur. Sayfayı kaydırarak da çevirebilirsin.</small><div id="pm"></div>`;
 const box=$('#txt');lxDecorateLazy(box,'.ss',x.l,sp=>{const j=+((sp.closest('.ss')||{}).dataset||{}).j;return ss[j]?lessonTranslation(x,ss[j][2],'sentences'):''});box.onclick=e=>{const s=e.target.closest('.w');if(s){rdStop();cardAt(s,box,x.t,x.l)}};if(mode==='scroll'){addEventListener('scroll',rdScrollProgress,{passive:true});requestAnimationFrame(rdScrollProgress)}
 lxSwipe(box,dir=>{if(dir>0&&!last)turn(1);else if(dir<0&&x.pg)turn(-1)});save()}
// Sesli okuma (telefonun sesi): sayfadaki cümleleri sırayla okur, okunan cümle vurgulanır
let rdOn=false,rdJ=0,rdRunId=0,rdPreparing=false;
function rdPlayButtons(html,playing,busy=false){for(const id of ['rdpl','rdcompact']){const b=document.getElementById(id);if(!b)continue;b.innerHTML=html;b.disabled=busy;const label=busy?'Ses hazırlanıyor':playing?'Duraklat':'Oynat';b.setAttribute('aria-label',label);b.title=label}}
function rdPlayState(){rdPlayButtons(lxIcon(rdOn?'pause':'play','solo'),rdOn)}
function rdStop(){rdRunId++;if(rdOn){rdOn=false;try{speechSynthesis.cancel()}catch(e){} }if(typeof ttsStop==='function')ttsStop();removeEventListener('scroll',rdScrollProgress);rdPlayState();document.querySelectorAll('#txt .ss.on').forEach(e=>e.classList.remove('on'));try{rdPen.stop()}catch(_){}}
function rdScrollProgress(){const box=$('#txt'),bar=$('.vprog i');if(!box||!bar)return;const start=scrollY+box.getBoundingClientRect().top,max=Math.max(0,box.offsetHeight-innerHeight+Math.max(0,start));const pct=max?Math.max(0,Math.min(100,Math.round(100*(scrollY-start)/max))):100;bar.style.width=pct+'%';rdSetProg(pct/100,pct+'%')}
async function rdToggle(){if(rdPreparing)return;if(rdOn){rdStop();return}const x=D.texts[cur];if(x&&!x.au&&typeof ttsGenerateLesson==='function'&&typeof ttsConfigured==='function'&&ttsConfigured()&&typeof ttsEnabled==='function'&&ttsEnabled(x.l)){
 const run=++rdRunId;rdPreparing=true;rdPlayButtons('<span class="plspin" aria-label="Ses hazırlanıyor"></span>',false,true);try{await ttsGenerateLesson(x,(n,total)=>{if(rdRunId===run)rdPlayButtons(n+'/'+total,false,true);toast('ElevenLabs sesi hazırlanıyor · '+n+'/'+total)});
  if(rdRunId!==run||D.texts[cur]!==x||tab!=='lesson')return;vlCarry={lessonId:x.id,time:0,playing:true};openL(cur);return
 }catch(e){if(rdRunId===run)toast('Ses üretilemedi: '+(e.message||e));return}finally{rdPreparing=false;if(tab==='lesson')rdPlayState()}}
 rdOn=true;rdPlayState();rdSay()}
function rdSentenceStart(){rdOn=true;rdPlayState();rdSay()}
// v643: normal okuyucuda (seslendirme) akan çizgi: kelimelere telefonun bildirdiği konum (onboundary) ya da süre tahmini ile; sesli dersteki çizginin aynısı (#vlpen2)
window.rdPen=(()=>{let st=null,raf=0;const pen=()=>{let p=document.getElementById('vlpen2');if(!p){p=document.createElement('i');p.id='vlpen2';p.setAttribute('aria-hidden','true');document.body.append(p)}return p};
 const hide=()=>{const p=document.getElementById('vlpen2');if(p)p.style.display='none'};let curW=null;const unmark=()=>{if(curW){curW.classList.remove('vl-word-current');curW=null}};
 function start(el,text,rate){stop();if(!el)return;const ws=[...el.querySelectorAll('.w')];if(!ws.length)return;let ptr=0;const low=text.toLowerCase();const at=ws.map(w=>{const i=low.indexOf(w.textContent.toLowerCase(),ptr);const k=i<0?ptr:i;ptr=k+w.textContent.length;return k});
  const words=(text.match(/\S+/g)||[]).length;st={el,ws,at,len:text.length,t0:performance.now(),dur:Math.max(.8,words*.4/(rate||1)),ci:-1,ciAt:0,cps:null,off:null,lk:null,x:null};loop()}
 function mark(ci){if(!st||ci==null)return;const now=performance.now();st.ci=ci;st.ciAt=now;const el=(now-st.t0)/1000;if(ci>3&&el>.2)st.cps=ci/el}
 function stop(){st=null;cancelAnimationFrame(raf);hide();unmark()}
 function loop(){raf=requestAnimationFrame(loop);if(!st||!st.el.isConnected||!rdOn||tab!=='lesson'){if(!rdOn||tab!=='lesson')stop();return}
  const P=readerPrefs();if(!P.wordFollow||P.wordStyle==='off'||P.wordStyle==='sentence'||document.querySelector('#sh2,#sh:not(:empty)')){hide();unmark();return}
  const now=performance.now(),cps=st.cps||st.len/st.dur;let pos=st.ci>=0?st.ci+(now-st.ciAt)/1000*cps:(now-st.t0)/1000*cps;
  // telefon kelime konumu bildiriyorsa çizgi bildirilen kelimeyi en fazla bir kelime aşar; bildirmiyorsa (1,2 sn içinde hiç gelmezse) süre tahmini; hiçbir zaman geri gitmez
  const bd=st.ci>=0,noBd=!bd&&now-st.t0>1200;if(bd){let k=0;while(k<st.at.length-1&&st.at[k+1]<=st.ci)k++;const cap=st.at[k+2]??st.len;pos=Math.min(pos,cap-.01)}else if(!noBd)pos=Math.min(pos,(st.at[1]??st.len)-.01);
  pos=Math.max(pos,st.last||0);st.last=pos;let i=0;while(i<st.at.length-1&&st.at[i+1]<=pos)i++;
  const A=st.ws[i];// v646: C · Kelime atlama ve Kelime zemini: okunan kelime işaretlenir (çizgi yok)
  if(P.wordStyle!=='flow'){hide();if(curW!==A){unmark();A.classList.add('vl-word-current');curW=A}return}unmark();
  const B=st.ws[i+1],a=st.at[i],b=st.at[i+1]??st.len,u=Math.max(0,Math.min(1,(pos-a)/Math.max(1,b-a)));const ra=A.getClientRects()[0];if(!ra){hide();return}
  const h=ra.height||20,rb=B&&B.getClientRects()[0],sameLine=rb&&Math.abs(rb.top-ra.top)<h*.6;const hx=sameLine?ra.left+(rb.left-ra.left)*u:ra.left+ra.width*u;
  if(ra.bottom<0||ra.top>innerHeight-60){hide();return}
  try{const hit=document.elementFromPoint(Math.min(innerWidth-2,Math.max(2,ra.left+ra.width/2)),ra.top+Math.min(h/2,10));if(hit&&hit!==A&&!A.contains(hit)&&!hit.contains(A)){hide();return}}catch(_){}
  const gp=A.classList.contains('hasgl')?.66*(parseFloat(getComputedStyle(A).fontSize)||18):0,ref=st.el.getBoundingClientRect().top,y0=ra.bottom-gp+1,lk=Math.round((A.offsetTop||0)/Math.max(8,h*.6));
  const same=st.lk===lk&&st.x!=null;st.off=same?Math.min(st.off,y0-ref):y0-ref;st.lk=lk;st.x=same&&Math.abs(hx-st.x)<300?st.x+(hx-st.x)*.55:hx;
  const w=Math.max(110,Math.min(200,h*5.5)),lf=st.x-w*.82,par=st.el.getBoundingClientRect(),cl=Math.max(0,par.left-lf),cr=Math.max(0,lf+w-par.right-4),p=pen();
  p.style.display='block';p.style.width=w+'px';p.style.clipPath='inset(0 '+cr.toFixed(1)+'px 0 '+cl.toFixed(1)+'px)';p.style.transform='translate('+lf.toFixed(1)+'px,'+(ref+st.off).toFixed(1)+'px)'}
 return{start,mark,stop}})();
// v645: sesli okumada sayfa/cümle bitince kendiliğinden sonrakine geçip okumaya devam (Okuma > Sesli okuma > "Bitince otomatik devam et", varsayılan açık)
function rdAutoNextGo(x){if(D.rdAutoNext===false)return false;let go=null;
 if(mode==='read'&&!D.rdLegacyPages&&LAY&&LAY.id===x.id&&LAY.lp<LAY.pages.length-1)go=()=>turn(1);
 else if(mode==='sent'){const n=sentsOf(x).length;if((x.si||0)<n-1)go=()=>sGo(1)}
 if(!go)return false;go();setTimeout(()=>{if(tab!=='lesson'||D.texts[cur]!==x)return;rdOn=true;rdJ=0;try{rdPlayState()}catch(_){}rdSay()},350);return true}
async function rdSay(){const x=D.texts[cur],single=mode==='sent',sp=[...document.querySelectorAll('#txt .ss')];if(!rdOn||!x)return;if(!single&&rdJ>=sp.length){rdJ=0;if(rdAutoNextGo(x))return;rdStop();return}
 const run=++rdRunId,j=rdJ,text=single?sentText(x):sp[j].textContent;
 if(!single){sp.forEach((e,i)=>e.classList.toggle('on',i===j));sp[j].scrollIntoView({block:mode==='scroll'?'start':'center',behavior:'smooth'})}
 try{rdPen.start(single?document.querySelector('#txt'):sp[j],text,D.rspd||1)}catch(_){}
 const current=()=>rdOn&&rdRunId===run&&rdJ===j;
 const next=()=>{if(!current())return;if(single){if(rdAutoNextGo(x))return;rdStop();return}rdJ++;rdSay()};
 if(typeof ttsEnabled==='function'&&ttsEnabled(x.l)){
  let epoch;try{const play=ttsPlay(text,x.l,D.rspd||1);epoch=ttsEpoch;await play;if(current()){if(ttsEpoch===epoch)next();else{rdOn=false;rdPlayState()}}return}
  catch(e){if(!current())return;if(e.name==='AbortError'||(epoch!==undefined&&ttsEpoch!==epoch)){rdOn=false;rdPlayState();return}toast('Bulut sesi alınamadı; telefon sesi kullanılıyor.')}}
 try{const u=new SpeechSynthesisUtterance(text);u.lang=x.l==='de'?'de-DE':x.l==='ru'?'ru-RU':'en-US';u.rate=D.rspd||1;if(typeof pickVoice==='function'){const v=pickVoice(u.lang);if(v){u.voice=v;u.lang=v.lang||u.lang}}u.onboundary=e=>{try{if(current())rdPen.mark(e.charIndex)}catch(_){}};u.onend=next;u.onerror=()=>{if(current())rdStop()};speechSynthesis.cancel();speechSynthesis.resume();speechSynthesis.speak(u)}catch(e){if(current())rdStop()}}
function rdSkip(d){if(mode==='sent'){sGo(d);return}const n=document.querySelectorAll('#txt .ss').length;rdJ=Math.max(0,Math.min(n-1,rdJ+d));if(rdOn){rdRunId++;try{speechSynthesis.cancel()}catch(e){}if(typeof ttsStop==='function')ttsStop();setTimeout(rdSay,80)}else document.querySelectorAll('#txt .ss').forEach((e,j)=>e.classList.toggle('on',j===rdJ))}
const RD_SPEEDS=[0.5,0.6,0.7,0.75,0.8,0.9,1,1.1,1.25,1.5];
function rdSpeed(){const old=document.getElementById('rsm');if(old){old.remove();return}const cur0=D.rspd||1,m=document.createElement('div');m.id='rsm';m.setAttribute('role','menu');m.setAttribute('aria-label','Okuma hızı');
 m.innerHTML='<b>Okuma hızı</b><div class="rsg">'+RD_SPEEDS.map(v=>`<button type="button" role="menuitem" class="${v===cur0?'on':''}" onclick="rdSetSpeed(${v})">${v}x</button>`).join('')+'</div>';document.body.append(m);
 setTimeout(()=>addEventListener('click',function h(e){if(!m.contains(e.target)){m.remove();removeEventListener('click',h,true)}},true),0)}
function rdSetSpeed(v){D.rspd=v;save();const b=$('#rdspd');if(b)b.textContent=v+'x';const m=document.getElementById('rsm');if(m)m.remove();if(typeof rdOn!=='undefined'&&rdOn){rdRunId++;try{speechSynthesis.cancel()}catch(e){}if(typeof ttsStop==='function')ttsStop();setTimeout(rdSay,80)}}
function rdVoiceList(l){try{const vs=speechSynthesis.getVoices(),norm=v=>(v.lang||'').toLowerCase().replace('_','-');const f=l==='ru'?vs.filter(v=>norm(v).startsWith('ru-')):l==='de'?vs.filter(v=>['de-de','de-at'].includes(norm(v))):vs.filter(v=>['en-us','en-gb'].includes(norm(v)));return f.length?f:vs.filter(v=>norm(v).startsWith(l==='ru'?'ru':l==='de'?'de':'en'))}catch(e){return[]}}
function rdVoiceRegion(v){const k=(v.lang||'').toLowerCase().replace('_','-');return({'en-us':'İngilizce · Amerika','en-gb':'İngilizce · Birleşik Krallık','de-de':'Almanca · Almanya','de-at':'Almanca · Avusturya'})[k]||k}
function rdVoiceOptions(l){const vs=rdVoiceList(l),sel=D.rvoice&&D.rvoice[l],cloudOn=typeof ttsEnabled==='function'&&ttsEnabled(l);
 return `<option value="elevenlabs" ${cloudOn?'selected':''}>☁ ElevenLabs · ${l==='de'?'Almanca':l==='ru'?'Rusça':'Amerikan İngilizcesi'}</option><option value="system" ${!cloudOn&&(!sel||sel==='system')?'selected':''}>${vs.length?'Otomatik · telefon sesi':'Uygun ses cihazında bulunamadı'}</option>`+vs.map(v=>{const id=v.voiceURI||v.name;return`<option value="${esc(id)}" ${sel===id||sel===v.name?'selected':''}>${esc(rdVoiceRegion(v))} · ${esc(v.name)}</option>`}).join('')}
function rdVoiceSet(l,id,reopen=true){D.rvoice=D.rvoice||{};D.rvoice[l]=id||'system';save();if(typeof ttsStop==='function')ttsStop();if(reopen)readerPrefsMenu()}
function rdVoiceInfo(l){let n=0;try{n=speechSynthesis.getVoices().length}catch(e){}const vs=rdVoiceList(l),sel=D.rvoice&&D.rvoice[l],cloud=typeof ttsEnabled==='function'&&ttsEnabled(l);return(cloud?'ElevenLabs seçili. ':'Telefon sesi seçili. ')+'Tarayıcının gördüğü ses: '+n+' ('+vs.length+' bu dile uygun'+(vs[0]?': '+vs.slice(0,3).map(v=>v.name).join(', '):'')+').'}
function rdVoiceRefresh(){try{speechSynthesis.cancel();speechSynthesis.getVoices()}catch(e){}setTimeout(readerPrefsMenu,500)}
function rdVoicePreview(l){const text=l==='de'?'Hallo! So klingt diese Stimme.':l==='ru'?'Привет! Вот как звучит этот голос.':'Hello! This is how this voice sounds.',st=document.getElementById('rdvst');if(typeof ttsEnabled==='function'&&ttsEnabled(l)){ttsStop();ttsPlay(text,l,.9).catch(e=>{if(e.name!=='AbortError')speak(text,l,.9)});return}
 let got=0;const set=m=>{const e=document.getElementById('rdvst');if(e)e.textContent=m};set('Deneniyor…');setTimeout(()=>{if(!got)set('Ses gelmedi. Android Ayarlar › Metin okuma çıktısı bölümünde motoru ve sesi kontrol et; motoru yeni değiştirdiysen uygulamayı tamamen kapatıp aç.')},4500);
 speak(text,l,.9,r=>{if(r.ok){got=1;set('✅ Çalıyor'+(r.voice?': '+r.voice:' (telefonun varsayılan sesi)'))}else if(r.retry)set('⚠️ Seçili ses çalmadı ('+r.err+'); telefonun varsayılan sesiyle deneniyor…');else if(r.err){got=1;set('❌ Çalınamadı: '+r.err+'. Android ses motorunu ve ses verisini kontrol et.')}})}
const TRANSLATE_ICON=lxIcon('translate','solo');
const LESSON_LANGS={tr:'Türkçe',en:'İngilizce',de:'Almanca',ru:'Rusça'};
function lessonTargetLang(x){const target=D.vtrLang||'tr';return x&&target===x.l?(x.l==='en'?'de':'en'):target}
function lessonTranslation(x,i,kind='cues',target=lessonTargetLang(x)){if(!x)return'';let v;if(target==='tr')v=kind==='cues'?(x.cues||[])[i]?.tr||'':(x.trs||{})[i]||'';else v=(x.translations?.[target]?.[kind]||{})[i]||'';return typeof v==='string'&&v&&!/\p{L}/u.test(v)&&/\d/.test(v)?'':v}
function lessonTranslationMissing(x,target=lessonTargetLang(x)){if(!x)return false;return(x.cues||[]).some((c,i)=>c&&c.t&&!lessonTranslation(x,i,'cues',target))||!!x.t&&sentsOf(x).some((s,i)=>s&&!lessonTranslation(x,i,'sentences',target))}
// v393: çeviri düğmesinin yanında hızlı "kelime altı anlam" düğmesi: kapalı -> öğrendiklerim -> hepsi
const GL_ICON='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 14l3.2-8L11.4 14M6.1 11.4h4.2"/><path d="M14 8h6M14 12h4"/><path d="M4 19h16" stroke-dasharray="1 3"/></svg>';
const GL_NAMES={off:'Kelime altı anlam: kapalı',learn:'Kelime altı anlam: sarı (öğrendiklerim)',blue:'Kelime altı anlam: mavi (yeni kelimeler)',all:'Kelime altı anlam: mavi ve sarı'};const GL_ORDER=['off','learn','blue','all'];
function lxGlossPill(){const m=readerPrefs().gloss||'off';return`<button type="button" class="lx-gl-pill ${m==='off'?'':'on'}" data-gl="${m}" onclick="event.stopPropagation();lxGlossCycle()" title="${GL_NAMES[m]}" aria-label="${GL_NAMES[m]}">${GL_ICON}<span>${m==='all'?'<i class="gld b"></i><i class="gld y"></i>':m==='learn'?'<i class="gld y"></i>Sarı':m==='blue'?'<i class="gld b"></i>Mavi':'Kapalı'}</span></button>`}
// Menü AÇMADAN döner: kapalı -> sarı -> mavi -> mavi+sarı -> kapalı
function lxGlossCycle(){const m=readerPrefs().gloss||'off',n=GL_ORDER[(Math.max(0,GL_ORDER.indexOf(m))+1)%GL_ORDER.length];D.readerPrefs={...readerPrefs(),gloss:n};save();try{applyReaderPrefs()}catch(_){}document.querySelectorAll('.lx-gl-pill').forEach(b=>{b.outerHTML=lxGlossPill()});lxGlossRefresh();try{toast(GL_NAMES[n])}catch(_){}}
function lessonTranslateButton(){return TRANSLATE_ICON+'<span>'+lessonTargetLang(D.texts[cur]).toUpperCase()+'</span>'}
function setLessonTranslateLang(target){const x=D.texts[cur];if(!x||!LESSON_LANGS[target]||target===x.l)return;D.vtrLang=target;D.vtr=true;x.showTr=true;save();if(tab==='vlesson'){syncLessonTrDom(x);vlCap()}else if(tab==='lesson')draw();if(lessonTranslationMissing(x,target)&&typeof translateLesson==='function')translateLesson(x,{manual:true,fromToggle:true,target});readerPrefsMenu()}
function rdModeMenu(){const old=document.getElementById('vmm');if(old){old.remove();return}const m=document.createElement('div');m.id='vmm';
 m.innerHTML=[['read','📄','Sayfa Modu'],['sent','🗨','Cümle Modu'],['scroll','📜','Kaydırarak oku']].map(([k,i,n])=>`<button class="${mode===k?'on':''}" onclick="document.getElementById('vmm').remove();setMode('${k}')"><span class="vl-mode-icon">${vlModeIcon(k)}</span>${n}</button>`).join('')+(D.texts[cur]&&D.texts[cur].yt?`<button onclick="document.getElementById('vmm').remove();openL(${cur})"><span>🎬</span>Video ile izle</button>`:'');document.body.append(m);
 setTimeout(()=>addEventListener('click',function h(e){if(!m.contains(e.target)){m.remove();removeEventListener('click',h,true)}},true),0)}
function readerPrefs(){const o=Object.assign({theme:'app',font:'system',size:19,line:1.65,weight:'normal',wordFollow:true,wordStyle:'underline',autoFollow:true},D.readerPrefs||{});if(o.sepTheme===undefined)o.sepTheme=o.theme!=='app';return o}
function rpListSize(d){const p=readerPrefs();rpQuick('listSize',Math.max(12,Math.min(34,(p.listSize||Math.round(p.size*.95))+d)))}
function rpGlSize(d){const p=readerPrefs();rpQuick('glSize',Math.max(28,Math.min(70,(p.glSize||40)+d)))}
window.rpQuick=function(k,v){D.readerPrefs={...readerPrefs(),[k]:v};save();applyReaderPrefs();rpSync()};
function rpSync(){const p=readerPrefs(),set=(id,t)=>{const e=document.getElementById(id);if(e)e.textContent=t},val=(id,v)=>{const e=document.getElementById(id);if(e)e.value=v},ls=p.listSize||Math.round(p.size*.95);set('rpsz','YAZI BOYUTU · '+p.size+'px');val('rpsr',p.size);set('rpls','KELİME LİSTESİ BOYUTU · '+ls+'px'+(p.listSize?'':' (otomatik)'));val('rplr',ls);set('rpgs','KELİME ALTI ANLAM BOYUTU · %'+(p.glSize||40));val('rpgr',p.glSize||40);document.querySelectorAll('.rp-reset[data-k]').forEach(b=>b.hidden=!p[b.dataset.k]);const sm=document.querySelector('.rp-seg button:first-child small');if(sm)sm.textContent=sm.textContent.replace(/·.*$/,'· '+p.size+'px')}
function rpSize(d){const p=readerPrefs();rpQuick('size',Math.max(14,Math.min(36,(+p.size||19)+d)))}
window.readerGlobalTheme=function(k){pickTheme(k);D.readerPrefs={...readerPrefs(),sepTheme:false};save();applyReaderPrefs();readerPrefsMenu()};window.readerSepTheme=function(on){const p=readerPrefs();D.readerPrefs={...p,sepTheme:on,theme:on&&p.theme==='app'?'cream':p.theme};save();applyReaderPrefs();readerPrefsMenu()};
function readerPrefSet(k,v){D.readerPrefs={...readerPrefs(),[k]:v};save();applyReaderPrefs();readerPrefsMenu();if(k==='gloss')lxGlossRefresh()}
// Kelime altı anlam ayarı değişince açık olan her okuma yüzeyi yeniden süslenir (v393)
// Açık olan her okuma yüzeyini yeniden çizer (kelime altı anlam / metin düzenleme sonrası). Lesson konumunu korur.
function lxRerender(){const x=D.texts[cur];if(!x)return;try{
 if(tab==='lesson'){if(mode==='read'){LAY=null;readPaged(x)}else if(mode==='scroll')readPage(x);else if(mode==='sent')sentMode(x)}
 else if(tab==='vlesson'){document.querySelectorAll('#vls .vs').forEach(r=>{const q=(x.cues||[])[+r.dataset.i],vt=r.querySelector('.vt');if(q&&vt)vt.innerHTML=vlWords(q.t,x.l);r._gl=0});
  if(D.vlMode==='page'){vlPg=-1;vlPageShow(Math.max(0,vlIdx))}else if(D.vlMode==='sent')vlSentShow(Math.max(0,vlIdx));else lxDecorateLazy($('#vls'),'.vs',x.l,vlTrOf());try{vlCap()}catch(_){}}}catch(_){}}
function lxGlossRefresh(){lxRerender()}
function applyReaderPrefs(){const p=readerPrefs(),eff=p.sepTheme?p.theme:'app';if(document.body.dataset.readerTheme!==undefined&&document.body.dataset.readerTheme!==String(eff)){try{lxThemeSwap()}catch(_){}}document.body.dataset.readerTheme=eff;document.body.dataset.readerFont=p.font;document.body.dataset.readerWeight=p.weight;document.body.dataset.readerPrefsWordStyle=p.wordFollow===false?'off':p.wordStyle;document.body.classList.toggle('lx-senthl',!!p.sentHl);document.body.dataset.readerAccent=p.accent||'teal';document.body.style.setProperty('--reader-size',p.size+'px');document.body.style.setProperty('--reader-line',p.line);if(p.listSize)document.body.style.setProperty('--list-size',p.listSize+'px');else document.body.style.removeProperty('--list-size');if(p.glSize)document.body.style.setProperty('--gl-scale',String(p.glSize/100));else document.body.style.removeProperty('--gl-scale');document.body.dataset.gloss=p.gloss||'off';if(typeof lxTypeApply==='function')lxTypeApply(p)}
function readerPrefsMenu(){const x=D.texts[cur],p=readerPrefs(),m=document.createElement('div');const old=$('#sh2');if(old)old.remove();m.id='sh2';
 const tab0=window.readerPrefTab||'theme',tab=(tab0==='audio'||tab0==='font')?'read':tab0,themes=[['app','◐','Uygulama'],['paper','○','Beyaz'],['cream','◉','Krem'],['mint','●','Nane'],['night','●','Gece'],['ocean','●','Okyanus']],fonts=[['system','Aa','Sistem'],['sans','Aa','Modern'],['rounded','Aa','Yuvarlak'],['serif','Aa','Klasik'],['book','Aa','Kitap'],['mono','Aa','Mono'],['hand','Aa','El yazısı'],['fun','Aa','Komik'],['cond','Aa','Dar'],['thin','Aa','İnce'],['ital','Aa','Eğik'],['wide','Aa','Geniş']];
 const tabs=[['read','Okuma'],['lesson','Ders'],['study','Çalış'],['theme','Görünüm']];
 const accents=[['teal','Turkuaz'],['gold','Kehribar'],['blue','Mavi'],['violet','Eflatun'],['coral','Mercan'],['green','Yeşil']];
 const sentenceAuto=`<label class="auto"><input type="checkbox" ${D.rdAutoNext!==false?'checked':''} onchange="D.rdAutoNext=this.checked;save()"> Sayfa/cümle bitince otomatik devam et</label>`+(mode==='sent'?`<label class="auto"><input type="checkbox" ${D.autoSay?'checked':''} onchange="D.autoSay=this.checked;save()"> Cümleyi açınca otomatik oku</label>`:'');
 const glossHtml=`<small>KELİME ALTI ANLAM</small><div class="row">${[['off','Kapalı'],['learn','Sarı'],['blue','Mavi'],['all','Mavi + sarı']].map(([k,n])=>`<button class="${(p.gloss||'off')===k?'on':''}" onclick="readerPrefSet('gloss','${k}')">${n}</button>`).join('')}</div>`;
 const wtrackHtml=`<small>KELİME TAKİBİ</small><label class="auto"><input type="checkbox" ${p.wordFollow?'checked':''} onchange="if(this.checked&&readerPrefs().wordStyle==='off')D.readerPrefs={...readerPrefs(),wordStyle:'flow'};readerPrefSet('wordFollow',this.checked)"> Okunan kelimeyi işaretle</label><div class="row">${[['flow','A · Akan çizgi'],['sentence','B · Cümle çizgisi'],['underline','C · Kelime atlama'],['marker','Kelime zemini']].map(([k,n])=>`<button class="${p.wordStyle===k?'on':''}" onclick="readerPrefSet('wordStyle','${k}')">${n}</button>`).join('')}</div><label class="auto"><input type="checkbox" ${p.sentHl?'checked':''} onchange="readerPrefSet('sentHl',this.checked)"> Okunan cümlenin hepsini renkli göster</label>${window.rpVl?`<label class="auto"><input type="checkbox" ${p.autoFollow!==false?'checked':''} onchange="vlAutoFollowSet(this.checked)"> Sayfa sesle birlikte kendiliğinden kaysın</label>`:''}`,lookHtml=`<small>KELİMEYE BAKINCA</small><label class="auto"><input type="checkbox" ${D.vCardResume?'checked':''} onchange="D.vCardResume=this.checked;save()"> Kelime kartını kapatınca video/ses kendiliğinden devam etsin (kapalıysa durur)</label><small>SAYFA ÇEVİRİNCE</small><label class="auto"><input type="checkbox" ${D.rdAutoKnown!==false?'checked':''} onchange="D.rdAutoKnown=this.checked;save()"> Sayfayı çevirince mavi (yeni) kelimeleri bilinen yap</label>`,studyHtml=`<small>BU DERSİN KELİMELERİNİ ÇALIŞ</small><div class="row rp-study-modes">${LX_STUDY_TILES.map(([k,i])=>`<button type="button" onclick="this.closest('#sh2').remove();lessonStudyMode('${k}')"><i aria-hidden="true">${i}</i><span>${M[k]}</span></button>`).join('')}</div>`;const fontHtml=`<small>YAZI TİPİ</small><div class="reader-fonts">${fonts.map(([k,g,n])=>`<button class="${p.font===k?'on':''} rf-${k}" onclick="readerPrefSet('font','${k}')"><b>${g}</b><small>${n}</small></button>`).join('')}</div><small>YAZI KALINLIĞI</small><div class="row">${[['normal','Normal'],['bold','Kalın']].map(([k,n])=>`<button class="${p.weight===k?'on':''}" onclick="readerPrefSet('weight','${k}')">${n}</button>`).join('')}</div><small id="rpsz">YAZI BOYUTU · ${p.size}px</small><div class="rpsize"><button type="button" onclick="rpSize(-1)" aria-label="Küçült">−</button><input id="rpsr" type="range" min="14" max="36" step="1" value="${p.size}" oninput="document.body.style.setProperty('--reader-size',this.value+'px');$('#rpsz').textContent='YAZI BOYUTU · '+this.value+'px'" onchange="rpQuick('size',+this.value)"><button type="button" onclick="rpSize(1)" aria-label="Büyüt">+</button></div><small id="rpls">KELİME LİSTESİ BOYUTU · ${p.listSize||Math.round(p.size*.95)}px${p.listSize?'':' (otomatik)'}</small><div class="rpsize"><button type="button" onclick="rpListSize(-1)" aria-label="Küçült">−</button><input id="rplr" type="range" min="12" max="34" step="1" value="${p.listSize||Math.round(p.size*.95)}" oninput="document.body.style.setProperty('--list-size',this.value+'px');$('#rpls').textContent='KELİME LİSTESİ BOYUTU · '+this.value+'px'" onchange="rpQuick('listSize',+this.value)"><button type="button" onclick="rpListSize(1)" aria-label="Büyüt">+</button></div><button type="button" class="rp-reset" data-k="listSize" ${p.listSize?'':'hidden'} onclick="rpQuick('listSize',null)">↺ Otomatik (metne bağlı)</button><small id="rpgs">KELİME ALTI ANLAM BOYUTU · %${p.glSize||40}</small><div class="rpsize"><button type="button" onclick="rpGlSize(-2)" aria-label="Küçült">−</button><input id="rpgr" type="range" min="28" max="70" step="2" value="${p.glSize||40}" oninput="document.body.style.setProperty('--gl-scale',this.value/100);$('#rpgs').textContent='KELİME ALTI ANLAM BOYUTU · %'+this.value" onchange="rpQuick('glSize',+this.value)"><button type="button" onclick="rpGlSize(2)" aria-label="Büyüt">+</button></div><button type="button" class="rp-reset" data-k="glSize" ${p.glSize?'':'hidden'} onclick="rpQuick('glSize',null)">↺ Varsayılan</button><small>SATIR ARALIĞI</small><div class="row">${[[1.45,'Sıkı'],[1.65,'Dengeli'],[1.9,'Rahat']].map(([k,n])=>`<button class="${p.line===k?'on':''}" onclick="readerPrefSet('line',${k})">${n}</button>`).join('')}</div>`,fontOrdered=(()=>{const i=fontHtml.indexOf('<small>YAZI KALINLIĞI</small>');return i>0?fontHtml.slice(i)+fontHtml.slice(0,i):fontHtml})(),lessonSetHtml=`<small>DERS İŞLEMLERİ</small><div class="rp-lesson-acts">${x.c&&courseOf(x.c)?`<button type="button" onclick="this.closest('#sh2').remove();try{vlPause()}catch(_){}try{rdStop()}catch(_){}lessonCourseGo(${cur},0)">📂 Dersin kursuna git · ${esc(courseOf(x.c).n)}</button><button type="button" onclick="this.closest('#sh2').remove();try{vlPause()}catch(_){}try{rdStop()}catch(_){}lessonCourseGo(${cur},1)">✓ Kursun biten dersleri</button>`:''}<button type="button" onclick="this.closest('#sh2').remove();lessonJump()">📚 Kurstaki dersler</button>${window.rpVl?`<button type="button" onclick="this.closest('#sh2').remove();vlStop();openL(${cur},true)">${lxIcon('bookopen','solo')} Metin okuyucusunda aç</button>`:''}<button type="button" onclick="this.closest('#sh2').remove();moveLessonMenu(${cur})">↗ Başka kursa taşı</button><button type="button" onclick="this.closest('#sh2').remove();if(typeof translateLesson==='function')translateLesson(D.texts[${cur}],{manual:true,target:lessonTargetLang(D.texts[${cur}])})">${TRANSLATE_ICON} Çevirileri getir</button>${x.yt?`<button type="button" onclick="this.closest('#sh2').remove();openL(${cur})">▶ Video ile izle</button>`:''}</div>`;const content=tab==='theme'?`<small>TEMA</small><div class="reader-swatches">${(typeof THEMES!=='undefined'?THEMES:[]).map(([k,n,d,c])=>`<button aria-label="${n} teması" class="${(localStorage.getItem(THEME_KEY)||'system')===k?'on':''}" onclick="readerGlobalTheme('${k}')"><i style="background:${c[0]};color:${c[1]};border:1.5px solid ${c[2]}">Aa</i><span>${n}</span></button>`).join('')}</div><label class="rp-sep"><input type="checkbox" ${p.sepTheme?'checked':''} onchange="readerSepTheme(this.checked)"> Okuyucu için ayrı tema</label>${p.sepTheme?`<small>OKUYUCU TEMASI</small><div class="reader-swatches">${themes.filter(t=>t[0]!=='app').map(([k,g,n])=>`<button aria-label="${n} teması" class="${p.theme===k?'on':''} rt-${k}" onclick="readerPrefSet('theme','${k}')"><i>${g}</i><span>${n}</span></button>`).join('')}</div>`:''}<small>VURGU RENGİ</small><div class="reader-accents">${accents.map(([k,n])=>`<button aria-label="${n} vurgu rengi" title="${n}" class="ra-${k} ${((p.accent||'teal')===k?'on':'')}" onclick="readerPrefSet('accent','${k}')"><i></i><span>${n}</span></button>`).join('')}</div><small>YAZI</small><button type="button" class="lt-open" onclick="lxTypeOpen('main')">Yazı ve metin görünümü ›</button>${fontOrdered}`
 :tab==='lesson'?lessonSetHtml
 :tab==='study'?studyHtml
 :`<div class="rp-acc-body" data-k="read">${rpModeHtml()}${glossHtml}${wtrackHtml}${window.rpVl&&typeof vlMenuGroups==='function'?vlMenuGroups():''}<small>ÇEVİRİ</small><div class="reader-translate"><label>Hedef dil<select aria-label="Çeviri hedef dili" onchange="setLessonTranslateLang(this.value)">${Object.entries(LESSON_LANGS).filter(([k])=>k!==x.l).map(([k,n])=>`<option value="${k}" ${lessonTargetLang(x)===k?'selected':''}>${n}</option>`).join('')}</select></label><button type="button" onclick="toggleLessonTr();readerPrefsMenu()" aria-pressed="${!!D.vtr}">${TRANSLATE_ICON}${D.vtr?'Çeviri açık':'Çeviriyi göster'}</button></div><small>Sesli okuma · ${x.l==='ru'?'Rusça':x.l==='de'?'Almanca':'İngilizce'} sesi</small><div class="reader-voice-row"><select class="lx-voice-select" aria-label="Sesli okuma sesi" onchange="rdVoiceSet('${x.l}',this.value)">${rdVoiceOptions(x.l)}</select><button type="button" onclick="rdVoicePreview('${x.l}')" title="Seçili sesi dinle" aria-label="Seçili sesi dinle">${lxIcon('speaker','solo')} Dinle</button></div><p class="reader-help" id="rdvst">${rdVoiceInfo(x.l)}</p><div class="reader-voice-row"><button type="button" onclick="rdVoiceRefresh()">↻ Sesleri yenile</button></div>${typeof ttsEnabled==='function'&&ttsEnabled(x.l)?'<p class="reader-help">Ses dosyası olmayan derste oynat düğmesi sesi bir kez ElevenLabs ile üretir, derse bağlar ve Drive\'a kaydeder.</p>':''}${sentenceAuto}${x.yt?`<small>EKRAN KAPALI DİNLEME</small><div class="reader-lock"><p>Gömülü YouTube videosu ekran kapanınca durur. Kaldığın yerden YouTube uygulamasında dinlemek için düğmeye dokun. Arka planda çalma YouTube hesabına bağlıdır.</p><button type="button" onclick="this.closest('#sh2').remove();vlOpenYT()">${lxIcon('play','solo')} YouTube’da dinle</button></div>`:''}${lookHtml}<div class="reader-audio-sec">${lxAuPane(x)}</div></div>`;
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><section class="msh reader-prefs" role="dialog" aria-modal="true" aria-label="Okuma ayarları"><header class="reader-prefs-head"><div><small>${({read:'OKUMA',lesson:'DERS',study:'ÇALIŞ',theme:'GÖRÜNÜM'})[tab]||'AYARLAR'}</small><b>${esc(x.n||'Ders')}</b></div><button type="button" class="rp-close" onclick="this.closest('#sh2').remove()" aria-label="Kapat">${lxIcon('close','solo')}</button></header><div class="reader-tabs">${tabs.map(([k,n])=>`<button class="${tab===k?'on':''}" onclick="window.readerPrefTab='${k}';window.readerPrefTabLast='${k}';readerPrefsMenu()">${n}</button>`).join('')}</div><div class="reader-content">${content}</div><footer class="reader-prefs-foot"><button type="button" onclick="this.closest('#sh2').remove()">Tamam</button></footer></section>`;document.body.append(m)}
window.rpSeg=function(k){const o=window.rpOpen===undefined?'read':window.rpOpen;window.rpOpen=o===k?'':k;readerPrefsMenu()};
function rdMenu(){window.rpVl=0;window.readerPrefTab=window.readerPrefTabLast||'read';readerPrefsMenu()}
// v647: dersin kelimeleri her yerden (ayarlar > Çalış, kelimeler penceresi) aynı yeni Çalışma ekranında, yalnız bu dersin kelimeleriyle
function lessonStudyMode(m){const x=D.texts[cur];if(!x)return;const keys=lessonAllKeys(x);if(!keys.length){toast('Bu derste çalışılacak kelime yok (sarı ya da bilinen kelime gerekli).');return}startLessonWordStudy(m,keys)}
// One source for the word sheet and its five study modes.
let lessonWordStudy=null;
// Çalışma ekranındaki modlarla aynı sıra ve simgeler (tek liste: her yerde aynı)
const LX_STUDY_TILES=[['learn','🎓'],['fc','🃏'],['cloze','✏️'],['match','🧩'],['test','✅'],['write','✍️'],['dict','🎧'],['fast','⚡'],['weak','💪']];
function lessonAllKeys(x){const s=new Set(words(x).map(w=>x.l+':'+w.toLowerCase()));const nt=' '+norm(x.t).replace(/[^\p{L}\p{M}'-]+/gu,' ')+' ';Object.keys(D.words).forEach(k=>{if(k.startsWith(x.l+':')&&k.includes(' ')&&nt.includes(' '+norm(k.slice(x.l.length+1))+' '))s.add(k)});(x.keys||[]).forEach(k=>s.add(k));return[...s].filter(k=>{const w=D.words[k];return w&&(w.s==1||w.s==2)&&mean(w)})}
function lessonWordRows(x){const seen=new Set(),rows=[],refs=new Map(Object.entries(D.words).map(([k,w])=>[w,k]));if(!x)return rows;const parts=(x.cues&&x.cues.length)?x.cues.map(c=>c.t):[x.t||''];for(const st of parts)for(const t of(st.match(/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*/gu)||[])){const raw=x.l+':'+t.toLowerCase(),source=D.words[raw];if(!source||source.s===3)continue;const w=lvW(source),key=refs.get(w)||raw;if(w.s!==1||seen.has(key))continue;seen.add(key);rows.push({t,w,key,st})}return rows}
function lessonWordPool(x){return lessonWordStudy&&lessonWordStudy.lesson===x?lessonWordStudy.keys.map(k=>D.words[k]).filter(w=>w&&w.s!==3&&mean(w)):null}
const LW_FILL={en:'uh um uhm umm er erm eh hmm hm hmmm mm mmm mhm ah aha aah oh ooh oooh wow whoa woah hey hiya yeah yep yup nope nah ok okay huh hah ha haha hehe ugh oops yay hooray ahem psst shh sh phew yikes ouch eww yuck gosh jeez geez duh blah tada',de:'äh ähm öh ehm hm hmm mhm ach aha oh ooh hey ja nee jo naja ups igitt pfui puh uff hui tja',ru:'ну эм э ээ мм хм ах ох ого эй ага угу ой ай ух'};
function lwUseless(t,l){const w=t.toLowerCase();if((LW_FILL[l]||'').split(' ').includes(w))return'ünlem / dolgu';const L=w.replace(/[^\p{L}]/gu,'');if(L.length>=3&&/^(.)\1+$/u.test(L))return'anlamsız';if(L.length>=2&&/^[IVXLCDM]+$/.test(t))return'Romen rakamı';if(L.length>=3&&!/[aeiouyäöüáéíóúаеёиоуыэюяi]/iu.test(L)&&l!=='ru')return'kısaltma / sesli harf yok';if(L.length>=2&&t===t.toUpperCase()&&/\p{Lu}/u.test(t))return'kısaltma';if(/^[a-zäöüß]$/i.test(L)&&L!=='a'&&L!=='i')return'tek harf';return''}
function lessonBlueRows(x){const seen=new Set(),out=[];if(!x)return out;window.__pnX=x;try{return lessonBlueRows0(x,seen,out)}finally{window.__pnX=null}}
function lessonBlueRows0(x,seen,out){const parts=(x.cues&&x.cues.length)?x.cues.map(c=>c.t):[x.t||''];for(const st of parts){const pp=fixHy(st,x.l).split(/([\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*)/u);for(let i=1;i<pp.length;i+=2){const t=pp[i];if(!/\p{L}/u.test(t))continue;if(lxRoman(t,pp,i))continue;const k=x.l+':'+t.toLowerCase(),w=D.words[k];if(seen.has(k))continue;seen.add(k);if(w&&w.s)continue;if(t.replace(/[^\p{L}]/gu,'').length<2)continue;const un=!(w&&w.unign),pn=lxPn(t,pp,i,x.l),r1=pn===true||(pn!==false&&un&&autoIgn(t,pp,i,x.l))?'özel ad':'',r2=un&&!r1?lwUseless(t,x.l):'';out.push({t,st,key:k,blue:true,pur:!!(r1||r2),why:r1||r2})}}return out}
function lessonIgnoredRows(x){const seen=new Set(),out=[];if(!x)return out;const parts=(x.cues&&x.cues.length)?x.cues.map(c=>c.t):[x.t||''];for(const st of parts){const pp=fixHy(st,x.l).split(/([\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*)/u);for(let i=1;i<pp.length;i+=2){const t=pp[i];if(!/\p{L}/u.test(t))continue;const k=x.l+':'+t.toLowerCase(),w=D.words[k];if(seen.has(k))continue;seen.add(k);if(w&&w.s===3)out.push({t,st,key:k,ign:true})}}return out}
function lwRestore(k){const o=D.words[k];if(!o)return;D.words[k]={...o,s:0};save();lessonWordsPanel();try{toast('Mavi (yeni) listesine geri alındı')}catch(_){}}
function lwIgnore(keys,undo=true){const prev=[];for(const k of keys){const o=D.words[k];prev.push([k,o?{...o}:null]);const t=k.slice(3);D.words[k]={...(o||{}),w:o&&o.w||t,s:3};delete D.words[k].unign}save();lessonWordsPanel();if(undo&&keys.length){document.querySelectorAll('.toast.undo').forEach(t=>t.remove());const el=document.createElement('div');el.className='toast undo';el.innerHTML=`<span>${keys.length} kelime yok sayıldı</span> <button type="button" id="lwUndo">Geri al</button>`;document.body.append(el);el.querySelector('#lwUndo').onclick=()=>{prev.forEach(([k,o])=>{if(o)D.words[k]=o;else delete D.words[k]});save();el.remove();lessonWordsPanel()};setTimeout(()=>el.remove(),6000)}}
function lwUnpurple(k){const o=D.words[k]||{};D.words[k]={...o,w:o.w||k.slice(3),unign:true};save();lessonWordsPanel()}
// Kelimenin geçtiği cümleyi kısa göster (yerini gör)
function lwSnip(st,t,w){st=String(st||'');const esc2=t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),re=new RegExp('(?<![\\p{L}\\p{M}])'+esc2+'(?![\\p{L}\\p{M}])','u'),m=re.exec(st);if(!m)return esc(st.slice(0,120));let a=m.index,b=m.index+t.length;const lo=Math.max(0,a-150),hi=Math.min(st.length,b+150);let s0=lo;for(let i=a-1;i>=lo;i--){if(/[.!?\n]/.test(st[i])){s0=i+1;break}}let e0=hi;for(let i=b;i<hi;i++){if(/[.!?\n]/.test(st[i])){e0=i+1;break}}return(s0>0?'…':'')+esc(st.slice(s0,a)).trimStart()+'<mark>'+esc(st.slice(a,b))+'</mark>'+esc(st.slice(b,e0))+(e0<st.length?'…':'')}
// Kursun tüm derslerinde kelime ara
function lwFindHtml(x,q){q=String(q||'').trim();if(q.length<2)return'<p class="lw-fnote">En az 2 harf yaz, sonra <b>Kursta ara</b>.</p>';const esc2=q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),re=new RegExp('(?<![\\p{L}\\p{M}])'+esc2+'(?![\\p{L}\\p{M}])','iu'),out=[];let total=0;const ls=x.c?lessonsOf(x.c):[[x,D.texts.indexOf(x)]];for(const[t,i]of ls){const src=(t.cues&&t.cues.length)?t.cues.map(c=>c.t).join('\n'):(t.t||'');let n=0;for(const sent of src.split(/(?<=[.!?])\s+|\n+/)){if(!re.test(sent))continue;n++;total++;if(n<=2&&out.length<60){const m=re.exec(sent);out.push(`<button type="button" class="lw-fres" data-ti="${i}"><b>${esc(t.n||'Ders')}</b><small>${lwSnip(sent,m[0])}</small></button>`)}}if(out.length>=60)break}return total?`<p class="lw-fnote"><b>${esc(q)}</b> · ${total} yerde geçiyor${total>out.length?' (ilk '+out.length+' gösteriliyor)':''}. Dokununca o ders açılır.</p>`+out.join(''):`<p class="lw-fnote"><b>${esc(q)}</b> bu kursta bulunamadı.</p>`}
window.lwFilter=window.lwFilter||'all';
function lessonWordsPanel(){const x=D.texts[cur];if(!x)return;const rows=lessonWordRows(x),bl=lessonBlueRows(x),blue=bl.filter(r=>!r.pur),pur=bl.filter(r=>r.pur),ign=lessonIgnoredRows(x),items=[...rows,...blue,...pur,...ign],nAll=rows.length+blue.length+pur.length,eligible=rows.filter(r=>mean(r.w));document.getElementById('sh2')?.remove();const m=document.createElement('div');m.id='sh2';
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><section class="msh lesson-words-sheet" role="dialog" aria-modal="true" aria-labelledby="lessonWordsTitle"><header><span class="lesson-words-icon">${vlBookIcon()}</span><div class="lw-ttl"><b id="lessonWordsTitle">Bu dersteki kelimelerin (${items.length})</b><small>${esc(x.n||'Ders')}</small></div><button type="button" class="lw-studybtn${window.lwStudyOpen||window.lwFilter==='lq'?' on':''}" aria-expanded="${window.lwStudyOpen||window.lwFilter==='lq'?'true':'false'}" onclick="window.lwStudyOpen=!(window.lwStudyOpen||window.lwFilter==='lq');if(window.lwFilter==='lq'&&!window.lwStudyOpen)window.lwFilter='all';lessonWordsPanel()">${lxIcon('target','solo')}<span>Çalış</span></button></header><div class="lesson-study-box"${window.lwStudyOpen||window.lwFilter==='lq'?'':' hidden'}><div class="lesson-study-h"><span class="lesson-study-ico">${lxIcon('target','solo')}</span><b>Çalış</b><small>${window.lwFilter!=='lq'?'<b>🟡 Öğreniyorum</b> listesini seçince açılır':'<b>'+eligible.length+'</b> kelime sorulur'+(eligible.length<4?' · Test için 4, Eşleştir için 2 gerekir':'')}</small></div><div class="lesson-study-actions rp-study-modes">${LX_STUDY_TILES.map(([k,i])=>`<button type="button" data-study="${k}" ${window.lwFilter!=='lq'||eligible.length<(k==='test'?4:k==='match'?2:1)?'disabled':''}><i aria-hidden="true">${i}</i><span>${M[k]}</span></button>`).join('')}</div></div><div class="lesson-words-tools"><b class="lw-h">Kelimeler</b><div class="lw-filters">${[['all','Hepsi',nAll],['blue','🔵 Mavi (yeni)',blue.length],['pur','🌸 Özel ad / gereksiz?',pur.length],['lq','🟡 Öğreniyorum',rows.length],['ign','🚫 Yok sayılan',ign.length]].map(([k,n,c])=>`<button type="button" data-f="${k}" class="${window.lwFilter===k?'on':''}">${n} <small>${c}</small></button>`).join('')}</div>${window.lwFilter==='pur'&&pur.length?`<button type="button" class="lw-bulk" id="lwBulk">🚫 Bu ${pur.length} kelimenin hepsini yok say</button>`:''}<div class="lw-sr"><input type="search" aria-label="Ders kelimelerinde ara" placeholder="Bu kelimelerde ara…"><button type="button" class="lw-find" id="lwFind" title="Kelimeyi kursun tüm derslerinde ara">🔎 Kursta ara</button></div></div><div class="vlq lesson-words-list">${items.map((r,j)=>r.ign?`<button type="button" data-j="${j}" data-k="ign"><span class="lvc lign">yok</span><div class="lw-nm"><b>${esc(r.t)}</b><em class="lw-why">yok sayıldı</em><small class="lw-ctx">${lwSnip(r.st,r.t)}</small><small class="vsgl lw-gl" data-g="${esc(r.t)}">${esc(lxGlossGet(x.l,r.t)||'anlamı gör')}</small></div><small class="lw-act"><span class="lw-rs" role="button" tabindex="0">↩ Mavi yap</span></small></button>`:r.blue?(r.pur?`<button type="button" data-j="${j}" data-k="pur"><span class="lvc lpur">ad</span><div class="lw-nm"><b>${esc(r.t)}</b><em class="lw-why">${esc(r.why||'')}</em><small class="lw-ctx">${lwSnip(r.st,r.t)}</small><small class="vsgl lw-gl" data-g="${esc(r.t)}">${esc(lxGlossGet(x.l,r.t)||'anlamı gör')}</small></div><small class="lw-act"><span class="lw-ign" role="button" tabindex="0">🚫 Yoksay</span><span class="lw-un" role="button" tabindex="0">Mavi yap</span></small></button>`:`<button type="button" data-j="${j}" data-k="blue" class="lw-blue"><span class="lvc lnew">yeni</span><b>${esc(r.t)}</b><small class="vsgl lw-gl" data-g="${esc(r.t)}">${esc(lxGlossGet(x.l,r.t)||'anlamı gör')}</small><span class="lw-q" aria-label="Hızlı seviye">${[1,2,3,4].map(n=>`<span role="button" tabindex="0" data-q="${n}" aria-label="Seviye ${n}">${n}</span>`).join('')}<span role="button" tabindex="0" data-q="5" class="ok" aria-label="Biliyorum">✓</span></span></button>`):`<button type="button" data-j="${j}" data-k="lq"><span class="lvc l${r.w.lv||1}">${r.w.lv||1}</span><b>${esc(r.t)}</b><small>${esc(cleanM(r.w.tr)||cleanM(r.w.en)||'Anlam ekle')}</small></button>`).join('')||'<p>Bu derste henüz öğrenilen kelime yok. Metindeki kelimelere dokunarak seviye ve anlam ekleyebilirsin.</p>'}</div><button type="button" class="lesson-words-close" onclick="this.closest('#sh2').remove()">Kapat</button></section>`;
 document.body.append(m);m.querySelectorAll('[data-study]').forEach(b=>b.onclick=()=>startLessonWordStudy(b.dataset.study,eligible.map(r=>r.key)));const apply=()=>{const query=m.querySelector('input').value.toLocaleLowerCase(x.l);m.querySelectorAll('[data-j]').forEach(b=>b.hidden=!(window.lwFilter==='all'?b.dataset.k!=='ign':b.dataset.k===window.lwFilter)||!b.textContent.toLocaleLowerCase(x.l).includes(query));m.querySelectorAll('[data-f]').forEach(c=>c.classList.toggle('on',c.dataset.f===window.lwFilter))};m.querySelector('input').oninput=()=>{if(window.lwFindOn){window.lwFindOn=false;lessonWordsPanel();return}apply()};const fb=m.querySelector('#lwFind');if(fb)fb.onclick=()=>{const q=m.querySelector('input').value;const lst=m.querySelector('.lesson-words-list');lst.innerHTML=lwFindHtml(x,q);window.lwFindOn=true;lst.querySelectorAll('.lw-fres').forEach(b=>b.onclick=()=>{const i=+b.dataset.ti;m.remove();try{if(tab==='vlesson')vlPause();else rdStop()}catch(_){}window.lwFindOn=false;openL(i)})};m.querySelectorAll('[data-f]').forEach(c=>c.onclick=()=>{window.lwFilter=c.dataset.f;lessonWordsPanel()});apply();try{lxGlossFill(m,x.l)}catch(_){}try{m.querySelector('[data-f].on').scrollIntoView({inline:'center',block:'nearest'})}catch(_){}const bk=m.querySelector('#lwBulk');if(bk)bk.onclick=()=>lwIgnore(pur.map(r=>r.key));m.querySelectorAll('[data-j]').forEach(b=>b.onclick=e=>{const r=items[+b.dataset.j];const qb=e.target.closest('[data-q]');if(qb&&r&&r.blue){lwQuickLevel(r,x,+qb.dataset.q);return}if(e.target.closest('.lw-rs')){lwRestore(r.key);return}if(e.target.closest('.lw-ign')){lwIgnore([r.key]);return}if(e.target.closest('.lw-un')){lwUnpurple(r.key);return}m.remove();if(tab==='vlesson')vlPause();else rdStop();(e.target.closest('.lvc')&&!r.blue?wordLevelCard:card)(r.t,r.st,x.l)})}
function lwQuickLevel(r,x,lv){const k=r.key,o=D.words[k],snap={[k]:o?JSON.parse(JSON.stringify(o)):null},w={...(o||{}),w:(o&&o.w)||r.t.toLowerCase()};delete w.unign;setLevel(w,lv);w.due=w.due||Date.now();if(!w.ex&&r.st)w.ex=(typeof sentenceOf==='function'&&sentenceOf(r.st,r.t))||String(r.st).slice(0,200);if(lv<5&&!w.tr){const g=lxGlossGet(x.l,r.t);if(g)w.tr=g}
 if(w.s==1)logAct('lq',1,k.split(':')[0]);else if(w.s==2)logAct('kn',1,k.split(':')[0]);D.words[k]=w;save();const list=document.querySelector('.lesson-words-list'),y=list?list.scrollTop:0;lessonWordsPanel();const l2=document.querySelector('.lesson-words-list');if(l2)l2.scrollTop=y;
 undoBar(lv===5?`✓ ${r.t} biliniyor`:`${r.t} → seviye ${lv}`,snap);const b=document.getElementById('undob');if(b)b.querySelector('button').addEventListener('click',()=>setTimeout(()=>{if(document.querySelector('.lesson-words-sheet')){const l=document.querySelector('.lesson-words-list'),y2=l?l.scrollTop:0;lessonWordsPanel();const n=document.querySelector('.lesson-words-list');if(n)n.scrollTop=y2}},60))}
function startLessonWordStudy(m,keys){const x=D.texts[cur];if(!x||!M[m]||m==='read'||m==='sent')return;keys=[...new Set(keys)].filter(k=>D.words[k]&&mean(D.words[k]));if(!keys.length){toast('Önce bir kelimeye anlam ekle.');return}const video=tab==='vlesson';let time=x.vt||0,playing=false;if(video){try{time=yp.getCurrentTime()||0;playing=yp.getPlayerState()===1}catch(_){}x.vt=time;save();vlStop(true)}else rdStop();lessonWordStudy={lesson:x,keys,video,time,playing,readMode:mode};document.getElementById('sh2')?.remove();document.querySelector('.lesson-words-sheet')?.closest('.rmenu2,#sh,div')?.remove();onlyKeys=null;tab='study';mode=m;q=null;draw();scrollTo(0,0)}
function lessonWordStudyHeader(x){const s=lessonWordStudy;if(!s||s.lesson!==x)return'';return `<div class="lesson-study-summary"><span class="lesson-words-icon">${vlBookIcon()}</span><span>Bu dersin ${s.keys.length} kelimesiyle çalışıyorsun</span><button onclick="returnFromWordStudy()">${s.video?'Videoya dön':'Derse dön'}</button></div>`}
function returnFromWordStudy(){const s=lessonWordStudy;if(!s)return;const i=D.texts.indexOf(s.lesson);lessonWordStudy=null;if(i<0){go('lib');return}if(s.video)vlCarry={lessonId:s.lesson.id||String(i),time:s.time,playing:s.playing};openL(i,!s.video);if(!s.video&&['read','sent','scroll'].includes(s.readMode))setMode(s.readMode)}
function lqWords(){window.lwFilter='lq';lessonWordsPanel()}
function rdMarkPage(x){const ks=[];document.querySelectorAll('#txt .w.s0').forEach(s=>{const k=x.l+':'+s.textContent.toLowerCase(),w=D.words[k];if((!w||w.s==0)&&!ks.some(z=>z[0]===k)){ks.push([k,w?{...w}:null]);D.words[k]={...(w||{}),w:w&&w.w||s.textContent,s:2}}});if(ks.length){logAct('kn',ks.length);logAct('rd',document.querySelectorAll('#txt .w').length)}return ks}
function rdUndoKnown(){const ks=window._rdKn||[];ks.forEach(([k,o])=>{if(o)D.words[k]=o;else delete D.words[k]});window._rdKn=null;document.querySelectorAll('.toast.undo').forEach(t=>t.remove());save();draw()}
function turn(d){const x=D.texts[cur];if(mode==='read'&&!D.rdLegacyPages&&d>0&&D.rdAutoKnown!==false){const ks=rdMarkPage(x);if(ks.length){window._rdKn=ks;document.querySelectorAll('.toast.undo').forEach(t=>t.remove());const t=document.createElement('div');t.className='toast undo';t.innerHTML=`<span>${ks.length} kelime bilindi</span> <button type="button" onclick="rdUndoKnown()">Geri al</button>`;document.body.append(t);setTimeout(()=>t.remove(),4200)}}
 if(mode==='read'&&!D.rdLegacyPages)rdGo(x,d);else x.pg=(x.pg||0)+d;rdJ=0;save();draw();scrollTo(0,0)}
function blueKnown(last){const x=D.texts[cur];let n=0;document.querySelectorAll('#txt .w.s0').forEach(s=>{const k=x.l+':'+s.textContent.toLowerCase();if(!D.words[k]||D.words[k].s==0){D.words[k]={...(D.words[k]||{}),w:D.words[k]&&D.words[k].w||s.textContent,s:2};n++}});
 logAct('kn',n,x.l);logAct('rd',document.querySelectorAll('#txt .w').length,x.l);if(last){x.done=true;save();lessonDone(n)}else{if(mode==='read'&&!D.rdLegacyPages)rdGo(x,1);else x.pg=(x.pg||0)+1;save();draw();scrollTo(0,0);toast(n+' kelime biliniyor oldu')}}
function lessonDone(n){const x=D.texts[cur],ls=lessonsOf(x.c),i=ls.findIndex(([t])=>t===x),nx=ls.find(([t])=>!t.done&&t!==x),st=lessonStats(x),dk=dkey();rdStop();
 $('#p').innerHTML=`${courseOf(x.c)?`<button type="button" class="vl-finish-course" onclick="openC('${x.c}')"><span>📚 ${esc(courseOf(x.c).n)}</span><small>Kursa bak ›</small></button>`:''}<div class="fin2"><div style="font-size:54px">🎉</div><h2>Ders tamamlandı!</h2><div class="cbig">🪙 ${coins(dk,x.l)}</div><small>bugünkü coin · hedef ${cgoal()} · 🔥 ${streak(x.l)} gün seri</small>
 <div class="stats dk sgrid"><div><b>${n}</b><small>yeni bilinen</small></div><div><b>${st.lq}</b><small>LingQ</small></div><div><b>%${st.known}</b><small>bilinen</small></div><div><b>${st.u}</b><small>farklı kelime</small></div><div><b>${fmtMin(dayVal(dk,'rt',x.l))}</b><small>bugün okuma</small></div><div><b>${fmtMin(dayVal(dk,'lt',x.l))}</b><small>bugün dinleme</small></div></div></div>
 ${nx?`<button class="vfin" onclick="openL(${nx[1]})">▶ Sonraki ders: ${esc(nx[0].n||'')}</button>`:''}${st.lq?`<button onclick="setMode('fc')">🃏 Bu dersin kelimelerini çalış</button>`:''}<div class="vl-finish-row"><button type="button" onclick="lessonReplay()">↻ Dersi tekrar oku</button><button type="button" onclick="openC('${x.c}')">📚 Kursu gözden geçir</button></div><div style="height:90px"></div>`;scrollTo(0,0)}
function lessonReplay(){const x=D.texts[cur];if(!x)return;x.pg=0;x.si=0;save();openL(cur)}
function toast(m,ms){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),ms||2200)}
function lessonHead(x){const c=courseOf(x.c);return`<div class="phead"><button onclick="openC('${x.c}')" title="Kurs">←</button><div class="pt"><small>${c?esc(c.n):''}</small><b>${esc(x.n||'Ders')}</b></div>${x.yt?`<button class="aa" title="Videoyla izle" onclick="openL(${D.texts.indexOf(x)})">🎬</button>`:''}${mode==='read'||mode==='sent'?`<button class="aa" title="Yazı boyutu" onclick="D.fs=((D.fs||1)%4)+1;save();draw()">Aa<sup>${D.fs||1}</sup></button>`:''}</div>`}

// Cümle modu (LingQ): cümle cümle okuma, çeviri, sesli okuma
const snCache={};
function sentsOf(t){const key=t.id+':'+t.t.length;if(snCache[key])return snCache[key];const out=[],re=/[^.!?\n]*(?:[.!?]+["'”’)]*|\n+|$)[ \t]*/g;let m;
 while((m=re.exec(t.t))&&m[0]){if(/[\p{L}]/u.test(m[0]))out.push([m.index,m.index+m[0].length]);if(re.lastIndex>=t.t.length)break}
 if(!out.length)out.push([0,t.t.length]);return snCache[key]=out}
function pageOfPos(t,pos){const ps=pagesOf(t);const i=ps.findIndex(([a,b])=>pos>=a&&pos<b);return i<0?0:i}
function sentMode(x){const ss=sentsOf(x);if(x.si==null){const[a]=pagesOf(x)[x.pg||0];x.si=Math.max(0,ss.findIndex(([s,e])=>e>a))}x.si=Math.min(x.si,ss.length-1);const[a,b]=ss[x.si],tr=lessonTranslation(x,x.si,'sentences'),st=x.t.slice(a,b).trim();D.last=x.id;rdSetProg(ss.length>1?x.si/(ss.length-1):1,(x.si+1)+'/'+ss.length);
 const seen=new Set(),lw=[],pk=[],pq=st.split(/([\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*)/u);for(let pi=1;pi<pq.length;pi+=2){const t=pq[pi],kk=x.l+':'+t.toLowerCase();if(seen.has(kk))continue;seen.add(kk);const w=D.words[kk];if(w&&w.s==1){if(!ctxKnown(w,tr))lw.push([t,lvW(w)])}else if((!w||!w.s)&&!(w&&w.unign)&&pk.length<6&&t.replace(/[^\p{L}]/gu,'').length>=3){const pn=lxPn(t,pq,pi,x.l);if(pn===true||(pn!==false&&autoIgn(t,pq,pi,x.l)))pk.push(t)}}
 $('#p').innerHTML=`<div class="sent2" id="txt">${tokHtml(st,x.l)}</div>
 <div class="str" id="trb" style="font-style:italic;opacity:.75;font-size:19px;${(D.vtr||x.showTr)&&tr?'':'display:none'}">${tr?esc(tr):''}</div>
 ${lw.length?`<div class="vsw">${lw.map(([t,w])=>{const cl=ctxLv(w,tr);return`<div class="vswr" data-t="${esc(t)}"><button type="button" class="lvc l${cl}" aria-label="Kelime seviyesini değiştir">${cl}</button><div><b>${esc(t)}</b><small>${esc(ctxMean(w,tr)||cleanM(w.en)||'')}</small></div><button class="vsay" onclick="event.stopPropagation();speak('${esc(t).replace(/'/g,"\\'")}','${x.l}')">${lxIcon('speaker','solo')}</button></div>`}).join('')}</div>`:''}
 ${pk.length?`<div class="vsw vspk">${pk.map(t=>`<div class="vswr" data-t="${esc(t)}"><span class="lvc lpur" aria-hidden="true">ad</span><div><b>${esc(t)}</b><small class="vsgl" data-g="${esc(t)}">${esc(lxGlossGet(x.l,t)||'anlamı gör')}</small></div><span class="vsact"><button type="button" data-q="3" aria-label="Yok say" title="Yok say"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/></svg></button></span></div>`).join('')}</div>`:''}
 <div class="pgnav"><button ${x.si?'':'disabled'} onclick="sGo(-1)">◀</button><span>kaydırarak da geçebilirsin</span>${x.si<ss.length-1?'<button onclick="sGo(1)">▶</button>':'<button class="pgdone" onclick="sKnown()">Bitir ✓</button>'}</div><div style="height:90px"></div>`;
 lxDecorate($('#txt'),x.l,()=>tr||'');const box=$('#txt');box.onclick=e=>{const s=e.target.closest('.w');if(s)cardAt(s,box,x.t,x.l)};document.querySelectorAll('#p .vswr').forEach(r=>r.onclick=e=>{const qb=e.target.closest('.vsact button');if(qb){const k=x.l+':'+r.dataset.t.toLowerCase(),o=D.words[k];D.words[k]={...(o||{}),w:(o&&o.w)||r.dataset.t.toLowerCase(),s:3};delete D.words[k].unign;DV++;save();sentMode(x);try{toast('“'+r.dataset.t+'” yoksayıldı')}catch(_){}return}(e.target.closest('.lvc:not(.lpur)')?lvPicker:card)(r.dataset.t,st,x.l)});try{lxGlossFill($('#p'),x.l)}catch(_){}
 if(typeof lxSwipe==='function')lxSwipe($('#p'),dir=>sGo(dir));
 if(x.showTr&&!tr)showTr(true);if(D.autoSay&&!x._said){x._said=1;rdSentenceStart()}save()}
function sentText(x){const[a,b]=sentsOf(x)[x.si];return x.t.slice(a,b).trim()}
function sayS(rate){const x=D.texts[cur];if(typeof ttsEnabled==='function'&&ttsEnabled(x.l)){ttsStop();ttsPlay(sentText(x),x.l,rate).catch(e=>{if(e.name==='AbortError')return;toast('Bulut sesi alınamadı; telefon sesi kullanılıyor.');speak(sentText(x),x.l,rate)});return}speak(sentText(x),x.l,rate)}
async function showTr(keep){const x=D.texts[cur],b=$('#trb');if(!keep&&x.showTr&&b.style.display!=='none'){x.showTr=false;b.style.display='none';save();return}
 x.showTr=true;b.style.display='';D.vtr=true;save();const target=lessonTargetLang(x),si=x.si,existing=lessonTranslation(x,si,'sentences',target);if(existing){b.textContent=existing;return}b.textContent='Çevriliyor…';
 try{const r=await translateBatchToTr([sentText(x)],x.l,target),result=r[0];if(!result)throw 0;if(target==='tr'){x.trs=x.trs||{};x.trs[si]=result}else{x.translations=x.translations||{};x.translations[target]=x.translations[target]||{cues:{},sentences:{}};x.translations[target].sentences[si]=result}save();if(x.si===si&&b.isConnected)b.textContent=result}catch(e){if(b.isConnected)b.textContent='Çeviri alınamadı. Tekrar deneyin.'}}
function sGo(d){const x=D.texts[cur],n=sentsOf(x).length;if(d>0&&D.rdAutoKnown!==false&&x.si<n-1){const ks=rdMarkPage(x);if(ks.length){window._rdKn=ks;document.querySelectorAll('.toast.undo').forEach(t=>t.remove());const t=document.createElement('div');t.className='toast undo';t.innerHTML=`<span>${ks.length} kelime bilindi</span> <button type="button" onclick="rdUndoKnown()">Geri al</button>`;document.body.append(t);setTimeout(()=>t.remove(),4200)}}x.si=Math.max(0,Math.min(n-1,(x.si||0)+d));x._said=0;x.pg=pageOfPos(x,sentsOf(x)[x.si][0]);speechSynthesis&&speechSynthesis.cancel();save();draw()}
function sKnown(){const x=D.texts[cur];let n=0;document.querySelectorAll('#txt .w.s0').forEach(s=>{const k=x.l+':'+s.textContent.toLowerCase();if(!D.words[k]||D.words[k].s==0){D.words[k]={...(D.words[k]||{}),w:D.words[k]&&D.words[k].w||s.textContent,s:2};n++}});
 logAct('kn',n,x.l);logAct('rd',document.querySelectorAll('#txt .w').length,x.l);if(x.si>=sentsOf(x).length-1){x.done=true;save();lessonDone(n)}else{save();if(n)toast(n+' kelime biliniyor oldu');sGo(1)}}

// Video ders (LingQ gibi): üstte YouTube + video üstü altyazı (EN/TR), altta Kaydırma ya da Cümle modu
let vlTimer=null,vlIdx=-1,vlUser=0,vlCarry=null;
let vlOverlayHide=null;
function vlOverlayWake(){const box=document.getElementById('vlbox');if(!box)return;box.classList.remove('vl-overlay-idle');clearTimeout(vlOverlayHide);vlOverlayHide=setTimeout(()=>{if(document.getElementById('vlbox')===box)box.classList.add('vl-overlay-idle')},3200)}
// YouTube videos can contain a short intro/outro that is absent from the
// imported transcript. Keep the original card data untouched and map cue
// times only for the current player session.
// TED J6--CMhcCfQ, English caption boundaries from https://eng.lish.video/watch/TED/ca/J6--CMhcCfQ
// Three-token fingerprint, start ms, duration ms, token count. No transcript stored.
const kraneAnchors=[
[4086005499,15260,2000,6],
[295928853,17260,2000,9],
[3986218395,21260,3000,12],
[1599633377,28260,2000,6],
[1939164965,30260,2000,7],
[36421113,32260,3000,11],
[160774468,35260,2000,5],
[1651929478,37260,2000,9],
[4018837407,39260,2000,11],
[2151927500,41260,2000,5],
[1432026807,43260,2000,5],
[3635179805,45260,2000,10],
[602874704,47260,2000,7],
[4189374361,49260,3000,9],
[1514922430,52260,2000,6],
[1796446154,54260,3000,7],
[3097068851,57260,3000,10],
[266348419,60260,2000,2],
[1354316446,62260,2000,4],
[3801413607,64260,2000,4],
[4036577415,66260,2000,4],
[3701092770,68260,2000,5],
[4023985946,70260,3000,14],
[232408408,73260,2000,7],
[4051413747,75260,3000,11],
[349993606,78260,2000,5],
[1167323633,80260,2000,8],
[2443265176,82260,3000,7],
[383608138,85260,2000,6],
[1167323633,87260,2000,6],
[3807296239,89260,2000,4],
[3715500265,93260,2000,4],
[2967037544,95260,2000,10],
[2250913037,97260,3000,8],
[3700861010,100260,2000,7],
[1243398042,102260,3000,9],
[3390215691,105260,2000,6],
[1621814600,107260,2000,7],
[852505569,109260,3000,11],
[2685857632,112260,2000,6],
[1331355517,114260,3000,11],
[719352294,117260,2000,6],
[2158321783,119260,3000,7],
[3741932870,122260,2000,8],
[1011021690,124260,2000,6],
[477180032,126260,2000,9],
[776003163,128260,2000,11],
[3689512454,130260,3000,8],
[3443400928,133260,2000,10],
[3020368291,135260,3000,10],
[1650949629,138260,2000,8],
[733294840,140260,2000,8],
[1919890919,142260,2000,4],
[3185901801,144260,2000,6],
[1970265128,146260,2000,8],
[1205042355,148260,2000,7],
[3875610751,150260,3000,11],
[786567535,154260,2000,7],
[2114211347,156260,3000,12],
[536063797,159260,2000,8],
[3308332800,161260,2000,3],
[3646150799,163260,2000,7],
[4159528689,165260,2000,5],
[4223426850,167260,3000,7],
[3072663441,170260,3000,10],
[3563898146,173260,3000,10],
[2941200791,176260,2000,7],
[2216286436,178260,2000,5],
[2021941740,180260,3000,11],
[1741609764,183260,3000,8],
[1223617059,186260,3000,10],
[3793015613,189260,2000,7],
[3000150943,191260,2000,6],
[669538484,193260,2000,5],
[4291218525,195260,3000,14],
[2076852177,198260,4000,4],
[1520491984,202260,3000,9],
[1520491984,205260,2000,5],
[2117963838,207260,2000,4],
[435321754,209260,2000,6],
[4115725902,211260,3000,7],
[313302812,214260,2000,6],
[539281937,216260,3000,11],
[3466834904,219260,2000,5],
[2349288649,221260,2000,8],
[2752589634,223260,3000,11],
[3923237089,226260,3000,9],
[1208022049,229260,2000,11],
[1208022049,231260,3000,11],
[2728989470,234260,4000,10],
[3208021464,238260,2000,8],
[3445179841,240260,3000,11],
[2835962780,243260,3000,11],
[2493892948,246260,2000,5],
[1032619831,248260,2000,7],
[4253397548,250260,4000,11],
[3705634303,254260,2000,9],
[2005541781,256260,3000,6],
[1609864143,259260,2000,6],
[2714695003,261260,2000,8],
[3635838873,263260,3000,11],
[1716414157,266260,2000,6],
[600049582,268260,3000,5],
[2537024814,271260,3000,7],
[4224943138,274260,2000,4],
[3733610073,276260,2000,8],
[2731006149,278260,3000,9],
[1868913140,281260,2000,4],
[2030838255,283260,3000,4],
[2550788030,286260,2000,5],
[2697789048,288260,2000,5],
[3308109844,290260,2000,7],
[299632136,292260,2000,11],
[384216438,294260,2000,3],
[1012269753,296260,2000,4],
[1039214010,298260,2000,7],
[971034133,300260,2000,4],
[2254154882,302260,3000,8],
[4270187956,305260,3000,3],
[1330266278,308260,2000,5],
[330460127,310260,2000,7],
[3040697360,312260,2000,3],
[855087268,314260,2000,5],
[1868913140,316260,3000,6],
[3789424412,319260,2000,5],
[4093187075,321260,3000,11],
[3794528249,324260,2000,4],
[2795358165,326260,2000,5],
[137558723,328260,2000,9],
[3313710529,330260,2000,4],
[919416263,332260,2000,11],
[2521606502,334260,2000,6],
[2182534529,336260,2000,5],
[1627026936,338260,2000,6],
[2162622975,340260,2000,2],
[3709530129,342260,2000,6],
[4095764785,344260,2000,3],
[2915081218,346260,3000,8],
[1021011651,349260,2000,5],
[3262650660,351260,2000,5],
[1961276674,353260,2000,4],
[2601027502,355260,2000,7],
[2124092399,357260,3000,9],
[3276453970,360260,2000,9],
[3317857946,362260,2000,5],
[1630232221,364260,3000,7],
[41248796,367260,2000,1],
[502236867,369260,2000,6],
[2234116398,371260,2000,5],
[2650126469,373260,2000,8],
[1175992744,375260,2000,4],
[2059984623,377260,2000,9],
[677900740,379260,3000,6],
[1420688740,382260,4000,9],
[3805242224,386260,3000,6],
[2663065750,389260,3000,8],
[565266467,392260,3000,3],
[1813187216,395260,3000,6],
[1572892227,398260,2000,6],
[3745608393,400260,2000,6],
[565197291,402260,3000,5],
[3787856199,405260,3000,7],
[3064545582,408260,2000,3],
[3800596157,410260,2000,3],
[2315408135,412260,2000,2],
[477180032,414260,2000,9],
[1909977292,416260,2000,8],
[1463282523,418260,2000,6],
[722993420,420260,2000,7],
[489807069,422260,3000,11],
[2445714158,425260,2000,5],
[1914559558,427260,4000,7],
[2089693965,431260,3000,5],
[4021216469,434260,2000,6],
[1554607103,436260,3000,6],
[2512139102,439260,2000,5],
[3834531507,441260,2000,4],
[2981924747,443260,3000,7],
[441089437,446260,2000,11],
[2841599543,448260,2000,5],
[4082090008,450260,2000,4],
[3353705600,452260,3000,5],
[3441368876,455260,3000,11],
[4072799105,458260,2000,2],
[669031838,460260,2000,4],
[1890712280,462260,2000,4],
[491182635,464260,2000,7],
[3481332754,466260,2000,4],
[4201335680,468260,2000,4],
[3517847683,470260,3000,9],
[3422422494,473260,2000,4],
[4227413973,475260,3000,4],
[3596867580,479260,2000,4]
];
function kraneTokens(t){return t.toLowerCase().replace(/[’']/g,'').match(/[a-z0-9]+/g)||[]}
function kraneKey(words,i){
 let h=2166136261;
 for(const ch of words.slice(i,i+3).join(' '))h=Math.imul(h^ch.charCodeAt(0),16777619);
 return h>>>0;
}
const kraneTimes=new WeakMap();
function kraneAlign(x){
 const cues=x.cues||[];
 for(const q of cues)kraneTimes.delete(q);
 if(vlMediaChoices.get(x)==='audio'||!cues.length)return;
 const words=[],offsets=[];
 for(const q of cues){offsets.push(words.length);words.push(...kraneTokens(q.t||''))}
 if(words.length<1000||words.length>1700)return;
 const positions=new Map();
 for(let i=0;i<words.length;i++){
   const key=kraneKey(words,i);
   if(!positions.has(key))positions.set(key,[]);
   positions.get(key).push(i);
 }
 const points=[];
 let expected=0;
 for(const [key,start,duration,count] of kraneAnchors){
   const target=expected*words.length/1317;
   expected+=count;
   const candidates=(positions.get(key)||[]).filter(i=>Math.abs(i-target)<45&&i>(points.at(-1)?.i??-1));
   if(candidates.length>1){
     const prev=points.at(-1);
     const predicted=prev?prev.i+prev.count:target;
     candidates.sort((a,b)=>Math.abs(a-predicted)-Math.abs(b-predicted));
     if(Math.abs(candidates[0]-predicted)>1)continue;
   }
   if(!candidates.length)continue;
   points.push({i:candidates[0],start,duration,count});
 }
 if(points.length<150||points[0].i>12||words.length-points.at(-1).i>20)return;
 function time(i,end){
   let j=points.findLastIndex(p=>end?p.i<i:p.i<=i);
   if(j<0)return points[0].start/1000;
   const p=points[j],next=points[j+1],span=(next?.i??words.length)-p.i;
   const stop=next&&span>p.count+1?next.start:Math.min(next?.start??Infinity,p.start+p.duration);
   return (p.start+(stop-p.start)*(i-p.i)/span)/1000;
 }
 const times=offsets.map((i,j)=>({
   a:time(i,false),b:time(offsets[j+1]??words.length,true),
   starts:Array.from({length:(offsets[j+1]??words.length)-i},(_,n)=>time(i+n,false))
 }));
 if(times.some(q=>q.b<q.a))return;
 cues.forEach((q,j)=>kraneTimes.set(q,times[j]));
}
function vlCueTime(q,k='a'){if(kraneTimes.has(q))return kraneTimes.get(q)[k];return Number(q?(q['_vl'+k.toUpperCase()]??q[k]??0):0)}
function vlSyncVideoTimeline(x,dur){
 if(!x||!Number.isFinite(dur)||dur<=0||!(x.cues||[]).length)return;
 const cs=x.cues,first=vlCueTime(cs[0]),last=vlCueTime(cs[cs.length-1],'b')||vlCueTime(cs[cs.length-1]);
 if(last<=first||Math.abs(dur-last)<2||Math.abs(dur-last)/dur<.025){cs.forEach(q=>{delete q._vlA;delete q._vlB});return}
 const scale=(dur-first)/(last-first);
 if(!Number.isFinite(scale)||scale<.7||scale>1.35)return;
 cs.forEach(q=>{Object.defineProperty(q,'_vlA',{value:+(first+(vlCueTime(q)-first)*scale).toFixed(3),writable:true,configurable:true});Object.defineProperty(q,'_vlB',{value:+(first+(vlCueTime(q,'b')-first)*scale).toFixed(3),writable:true,configurable:true})});
}
function vlWords(t,l){let i=0;const full=String(t||''),pp=full.split(/([\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*)/u);return full.replace(/[\p{L}\p{M}]+(?:['’\-][\p{L}\p{M}]+)*/gu,w=>{const k=i++;return`<span data-vw="${k}">${tokHtml(w,l,{parts:pp,pi:2*k+1})}</span>`})}
function vlWordAt(q,t,end){if(kraneTimes.has(q)){const {a,b,starts}=kraneTimes.get(q);if(t<a||t>=b)return -1;
 if(starts.length===(q.t.match(/[\p{L}\p{M}]+(?:['’\-][\p{L}\p{M}]+)*/gu)||[]).length)return starts.findLastIndex(at=>at<=t);
 q={t:q.t,a};end=b;}if(!q)return-1;const words=q.t.match(/[\p{L}\p{M}]+(?:['’\-][\p{L}\p{M}]+)*/gu)||[];if(!words.length)return-1;const times=q.words||q.tokens;if(Array.isArray(times)){const z=times.findIndex(w=>t>=(w.a??w.start??0)&&t<=(w.z??w.end??-1));if(z>=0)return z}const span=Math.max(.3,end-q.a),progress=Math.max(0,Math.min(.999,(t-q.a)/span)),parts=q.t.split(/\s+/);const weights=words.map((w,i)=>w.length+(/[,.!?;:]$/.test(parts[i]||'') ? .55 : 0));const total=weights.reduce((a,b)=>a+b,0);let acc=0;for(let i=0;i<weights.length;i++){acc+=weights[i];if(progress<acc/total)return i}return words.length-1}
function vlSyncWord(k,t,cs){const q=cs[k],p=readerPrefs(),all='.vl-word-current,.vl-word-past,.vl-word-next';document.querySelectorAll(all).forEach(e=>e.classList.remove('vl-word-current','vl-word-past','vl-word-next'));if(!q||!p.wordFollow||p.wordStyle==='flow'||p.wordStyle==='sentence'||p.wordStyle==='off')return;const end=Number(q.z??vlCueTime(q,'b')??vlCueTime(cs[k+1])??(vlCueTime(q)+Math.max(1,(q.t.match(/\S+/g)||[]).length*.38))),i=vlWordAt(q,t,end);if(i<0)return;document.querySelectorAll(`#vcc [data-vw],#vsent .vt [data-vw],#vls .vs[data-i="${k}"] .vt [data-vw],#vpage .vps[data-i="${k}"] [data-vw]`).forEach(e=>e.classList.add(+e.dataset.vw<i?'vl-word-past':+e.dataset.vw===i?'vl-word-current':'vl-word-next'))}
const mmss=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const VCC={off:'Altyazı kapalı',en:'EN',tr:'TR',both:'EN+TR'};
function vlPlayIcon(paused){return lxIcon(paused?'pause':'play','solo')}
function vlPlayingNow(){try{const st=yp.getPlayerState();return st===1||st===3}catch(_){return false}}
function vlCompactPlay(){const playing=vlPlayingNow();return `<button type="button" id="vlplcompact" class="vl-compact-play" onclick="event.stopPropagation();vlToggle()" aria-label="${playing?'Duraklat':'Oynat'}" title="${playing?'Duraklat':'Oynat'}" data-playing="${playing?'1':'0'}">${vlPlayIcon(playing)}</button>`}
function vlCompactSync(playing=vlPlayingNow()){const b=document.getElementById('vlplcompact');if(!b)return;const val=playing?'1':'0';if(b.dataset.playing===val)return;b.dataset.playing=val;b.innerHTML=vlPlayIcon(playing);const label=playing?'Duraklat':'Oynat';b.setAttribute('aria-label',label);b.title=label}
function vlBookIcon(){return lxIcon('dictionary','solo')}
function vlModeIcon(mode){return lxIcon((mode==='page'||mode==='read')?'file':mode==='sent'?'chat':'text','solo')}
function vlSettingsIcon(){return lxIcon('gear','solo')}
function vlMiniIcon(mini){return lxIcon(mini?'down':'up','solo')}
function vlRewindIcon(){return vlSkipIcon(true)}
function vlFinishCta(){const b=$('#vlFinishCta'),x=D.texts[cur],cs=x&&x.cues||[];if(b)b.hidden=cs.length?vlIdx<cs.length-1:false}
function vlSmooth(k,t,cs){if(window.vlScrub||k<0||!cs.length)return;const q=cs[k],nx=cs[k+1],qa=vlCueTime(q),end=nx?vlCueTime(nx):(Number(q.e)||qa+3),fr=Math.max(0,Math.min(1,(t-qa)/Math.max(.5,end-qa))),f=Math.min(1,(k+fr)/cs.length),bar=document.getElementById('vprog'),pr=document.querySelector('.vprog');if(bar)bar.style.width=(100*f)+'%';if(pr)pr.style.setProperty('--p',(100*f)+'%');const b2=document.getElementById('vtl2');if(b2){b2.style.width=(100*f)+'%';b2.style.background='hsl('+(205+f*110).toFixed(0)+' 85% 55%)'}}
function vlProgress(k,n,force){if(window.vlScrub&&!force)return;const total=Math.max(1,n||1),current=Math.max(1,Math.min(total,k+1)),bar=$('#vprog'),label=$('#vprog-count');const bf=force?current/total:Math.max(0,k)/total;const b2=document.getElementById('vtl2');if(b2){b2.style.width=(100*bf)+'%';b2.style.background='hsl('+(205+bf*110).toFixed(0)+' 85% 55%)'}if(bar)bar.style.width=(100*bf)+'%';const pr=$('.vprog');if(pr)pr.style.setProperty('--p',(100*bf)+'%');if(label)label.textContent=current+'/'+total;vlFinishCta()}function vlSkipIcon(back=true){return `<svg class="vl-skip-svg" viewBox="0 0 40 40" aria-hidden="true"><g${back?'':' transform="translate(40 0) scale(-1 1)"'}><path d="M9 9a15 15 0 1 1-3 17M9 3v6h7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g><text x="20" y="22" text-anchor="middle" font-size="13" font-weight="800" fill="currentColor">5</text><text x="20" y="30" text-anchor="middle" font-size="7.5" font-weight="600" fill="currentColor">sn</text></svg>`}
function vlSkipButton(dir){const back=dir==='back';return `<button type="button" class="vl-skip ${back?'vl-back':'vl-forward'}" onclick="${back?'vlBack(5)':'vlForward(5)'}" aria-label="5 saniye ${back?'geri':'ileri'}">${vlSkipIcon(back)}</button>`}
function vlYoutubeMini(at){const lb=at==null?'kaldığın yerden devam et':mmss(at)+' · devam et';return`<button type="button" class="vl-youtube-mini" onclick="event.stopPropagation();vlOpenYT()" aria-label="YouTube’da aç, ${lb}" title="YouTube’da aç · ${lb}"><svg viewBox="0 0 28 20" width="28" height="20" aria-hidden="true"><rect width="28" height="20" rx="5.5" fill="#f00"/><path d="M11.2 5.6v8.8l7.6-4.4z" fill="#fff"/></svg></button>`}
function vlTimeLabel(q,x){let du=0;try{du=yp.getDuration()||0}catch(_){}if(!du){const c=x.cues||[],l=c[c.length-1];du=l?vlCueTime(l,'b')||vlCueTime(l):0}const at=vlCueTime(q);return D.vlRem&&du>at?'−'+mmss(du-at):mmss(at)}
window.vlTimeToggle=function(){D.vlRem=!D.vlRem;save();const x=D.texts[cur];if(!x)return;const q=(x.cues||[])[Math.max(0,vlIdx)];if(!q)return;document.querySelectorAll('.vl-time').forEach(b=>b.textContent=vlTimeLabel(q,x))};
function vlYoutubeButton(at){const detail=at==null?'Kaldığın yerden devam et':mmss(at)+' · devam et';return`<button type="button" class="vl-youtube-launch ${at==null?'':'vl-youtube-inline'}" onclick="vlOpenYT()" aria-label="YouTube uygulamasında kaldığın yerden devam et"><span class="vl-youtube-mark" aria-hidden="true">${lxIcon('play','solo')}</span><span class="vl-youtube-copy"><b>${at==null?'YouTube’da devam et':'YouTube’da aç'}</b><small>${detail}</small></span><span class="vl-youtube-out" aria-hidden="true">${lxIcon('external','solo')}</span></button>`}function vlRepeatIcon(){return lxIcon('repeat','solo')}function vlForward(n){vlHeld=false;window.vlStopAt=null;vlSeeking=null;try{window._vlLoopSkip=1;const t=yp.getCurrentTime()||0,d=yp.getDuration()||0;yp.seekTo(d>0?Math.min(d,t+n):t+n,true)}catch(_){}}function vlSpeedLabel(){return`${D.vspd||1}x`}
function vlTopBar(x,mode){if(mode==='sent')return'';const q=(x.cues||[])[Math.max(0,vlIdx)];return`<div class="vl-youtube-wrap vl-sentence-head"><button type="button" class="vsn vl-time" onclick="event.stopPropagation();vlTimeToggle()" aria-label="Süre: dokununca geçen / kalan süre değişir">${q?vlTimeLabel(q,x):''}</button><div class="vsb">${vlCompactPlay()}<button type="button" class="lx-tr-pill ${D.vtr?'on':''}" onclick="toggleLessonTr()" title="Çeviriyi aç/kapat" aria-label="Çeviri" aria-pressed="${!!D.vtr}">${lessonTranslateButton()}</button>${lxGlossPill()}${vlModePill(mode)}${vlVideoId(x)?vlYoutubeMini(null):''}</div></div>`}
// v632: okuma modu düğmesi üstte, çeviri ve kelime altı düğmelerinin yanında (sesli dersin her modunda aynı yer)
function vlModePill(mode){const nm=mode==='page'?'Sayfa':mode==='sent'?'Cümle':'Kaydırma';return`<button type="button" class="vl-mode-pill vl-mode-btn" data-mode="${mode}" onclick="event.stopPropagation();vlModeMenu(this)" title="${nm} modu · değiştirmek için dokun" aria-label="Okuma modu: ${nm}">${vlModeIcon(mode)}</button>`}
window.vlTimeRefresh=function(){const x=D.texts[cur];const q=x&&(x.cues||[])[Math.max(0,vlIdx)];if(q)document.querySelectorAll('.vl-time').forEach(b=>{const t=vlTimeLabel(q,x);if(b.textContent!==t)b.textContent=t})};
function vlBodyHtml(x,mode){return mode==='scroll'?`<div class="vlscroll-content" id="vlscroll"><div class="vls" id="vls">${(x.cues||[]).map((q,j)=>`<div class="vs" data-i="${j}"><span class="vt">${vlWords(q.t,x.l)}</span>${lessonTranslation(x,j)?`<div class="str"${D.vtr?'':' hidden'}>${esc(lessonTranslation(x,j))}</div>`:''}</div>`).join('')}</div></div>`
 :mode==='page'?`<div class="vlscroll-content" id="vlpagescroll"><div class="vpage" id="vpage"></div><div class="vnav"><button onclick="vlPage(-1)">◀ Sayfa</button><button class="known" onclick="vlDonePage()">✓ Sayfa bitti</button><button onclick="vlPage(1)">Sayfa ▶</button></div><small class="sub">✓ Sayfa bitti: sayfadaki mavi (yeni) kelimeleri bilinen yapar, sonraki sayfaya geçer.</small></div>`
 :`<div class="vsent" id="vsent"></div><small class="sub">Kelimeye dokun: anlamı ve seviyesi. Sağa/sola kaydır: önceki/sonraki cümle.</small>`}
function vlBodyBind(x,mode){
 if(mode==='scroll'){lxDecorateLazy($('#vls'),'.vs',x.l,vlTrOf());$('#vls').onclick=e=>{const s=e.target.closest('.w'),row=e.target.closest('.vs');if(!row)return;const q=x.cues[+row.dataset.i];
  if(s){vlTapIdx=+row.dataset.i;vlCardPause();cardAt(s,row.querySelector('.vt'),q.t,x.l);return}vlSeek(+row.dataset.i)};const sc=$('#vlscroll');if(sc){sc.addEventListener('touchstart',vlTouch,{passive:true});sc.addEventListener('wheel',vlTouch,{passive:true});sc.addEventListener('touchmove',vlUserScroll,{passive:true})}}
 else if(mode==='page'){$('#vpage').onclick=e=>{const s=e.target.closest('.w'),row=e.target.closest('.vps');if(!row)return;const q=x.cues[+row.dataset.i];if(s){vlTapIdx=+row.dataset.i;vlCardPause();cardAt(s,row,q.t,x.l);return}vlSeek(+row.dataset.i)};const sc=$('#vlpagescroll');if(sc){sc.addEventListener('touchstart',vlTouch,{passive:true});sc.addEventListener('wheel',vlTouch,{passive:true});sc.addEventListener('touchmove',vlUserScroll,{passive:true})}vlPageShow(Math.max(0,vlIdx))}
 else{$('#vsent').onclick=e=>{if(e.target.closest('.vl-sentence-head,button,.vsw'))return;const s=e.target.closest('.w');const q=x.cues[Math.max(0,vlIdx)];if(s&&q){vlCardPause();cardAt(s,$('#vsent .vt'),q.t,x.l);return}const tr=$('#vsent .str');if(tr)tr.hidden=!tr.hidden};vlSentShow(Math.max(0,vlIdx))}
}
function vlessonScreen(v){vlFree=0;vlTapIdx=-1;document.body.classList.toggle('vmini',!!D.vmini);document.body.classList.toggle('vl-controls-collapsed',vlCol());document.body.classList.toggle('vl-ctl-exp',vlExpd()&&!vlCol());vlPg=-1;const x=D.texts[cur];if(!x){go('lib');return}try{if(lxFixSplitWords(x))save()}catch(e){}try{window.lxAutoAlign&&lxAutoAlign(x)}catch(e){}if(vlVideoId(x)==='J6--CMhcCfQ')kraneAlign(x);const c=courseOf(x.c),i=cur,mode=D.vlMode||'scroll',cc=D.vcc||'en',carry=vlCarry&&vlCarry.lessonId===(x.id||String(cur))?vlCarry:null;if(carry)vlCarry=null;
 const ncue=(x.cues||[]).length||1,cn=coins(dkey(),x.l);
 v.innerHTML=`<div class="vlhead lq5"><div class="vtop"><button class="vx" onclick="lessonBack()" title="Geri" aria-label="Geri">${lessonBackIcon()}</button><div class="vprog"><i id="vprog" style="width:${Math.max(0,100*Math.max(1,vlIdx+1)/ncue)}%"></i><span id="vprog-count">${Math.max(1,Math.min(ncue,vlIdx+1))}/${ncue}</span></div><button type="button" class="vx vcourse" onclick="lessonJump()" title="Kurstaki dersler" aria-label="Kurstaki dersler">${lxIcon('books','solo')}</button>${rdCoinBtn(x.l,'vlStop()')}</div>
 <div class="vlplayer" id="vlbox"><div id="vlp"></div><div class="vcc" id="vcc"></div><div class="vside"><button class="vpl" id="vpl" onclick="vlToggle()" aria-label="Oynat veya duraklat">${vlPlayIcon(false)}</button><button id="vspd" class="vl-speed" onclick="vlSpeedMenu(this)" title="Oynatma hızı">${vlSpeedLabel()}</button><button onclick="vlLingqs()" title="Bu dersin kelimeleri" aria-label="Bu dersin kelimeleri">${vlBookIcon()}</button><button onclick="vlMenu()" title="Görünüm ve ayarlar" aria-label="Ayarlar">${vlSettingsIcon()}</button></div><div class="vtl"><i id="vtl"></i></div><div class="vfs" id="vfs"><button onclick="vfsTap(event,vlCC)" id="vccf">💬 ${VCC[cc]}</button><button onclick="vfsTap(event,()=>vlFull(false))">✕ Küçült</button></div></div></div>
 ${vlTopBar(x,mode)}
 <div class="vctl vlctl"><button type="button" class="vlgrab" onclick="if(event.detail===0)vlCtlStep(0)" aria-label="Oynatıcıyı genişlet / küçült (yukarı/aşağı çek)"><i></i></button><div class="vlx"><div class="vlx-r1">${vlSkipButton('back')}<button class="vpl" id="vpl3" onclick="vlToggle()" aria-label="Oynat / duraklat">${vlPlayIcon(false)}</button>${vlSkipButton('forward')}</div><div class="vlx-r2"><button type="button" onclick="vlFull(true)" aria-label="Tam ekran">⛶</button><button id="vspd3" class="vl-speed" onclick="vlSpeedMenu(this)" title="Oynatma hızı">${vlSpeedLabel()}</button><button type="button" onclick="vlCtlExpand()" aria-label="Küçült">⌄</button></div><div class="vlx-r3"><input type="range" id="vlseek" min="0" max="1000" value="0" aria-label="Ses konumu" oninput="vlSeekInput(this,0)" onchange="vlSeekInput(this,1)"><div class="vlx-t"><span id="vtE">0:00</span><span id="vtR"></span><span id="vtT"></span></div></div></div><div class="vlctl-left"><button id="vspd2" class="vl-speed" onclick="vlSpeedMenu(this)" title="Oynatma hızı">${vlSpeedLabel()}</button>${vlSkipButton('back')}<button class="vpl" id="vpl2" onclick="vlToggle()" aria-label="Oynat / duraklat">${vlPlayIcon(false)}</button>${vlSkipButton('forward')}<button class="vl-action-btn vl-mini-btn" onclick="vlMini()" title="Videoyu küçült / büyüt" aria-label="Videoyu küçült / büyüt">${vlMiniIcon(!!D.vmini)}</button></div><div class="vlctl-right"><button class="vl-action-btn vl-words-btn" onclick="vlLingqs()" title="Bu dersin kelimeleri" aria-label="Bu dersin kelimeleri">${vlBookIcon()}</button><button class="vl-action-btn vl-more-btn" onclick="lessonMenu(cur)" title="Dersi sil / taşı / temizle" aria-label="Ders menüsü">⋯</button>${aiBtn('vl-action-btn')}<button class="vl-action-btn vl-settings-btn" onclick="vlMenu()" title="Ayarlar" aria-label="Ayarlar">${vlSettingsIcon()}</button><button type="button" class="vlctl-collapse" onclick="vlControlsToggle()" aria-label="Kontrolleri ${vlCol()?'göster':'gizle'}" aria-expanded="${!vlCol()}">${vlChev(vlCol())}</button></div><div class="vtl"><i id="vtl2"></i></div></div>
 <button id="vlFinishCta" class="vl-finish-cta" onclick="vlFinish()" hidden><span>✓ Dersi Bitir</span><small>Dinlemeyi tamamla · kurs ilerlemesini kaydet</small></button>

 ${vlMediaBar(x)}${vlBodyHtml(x,mode)}`;
 vlFinishCta();vlScrubInit();vlPenStart();vlBodyBind(x,mode);vlOverlayWake();document.getElementById('vlbox')?.addEventListener('pointerdown',vlOverlayWake,{passive:true});
 const video=vlVideoId(x),m=video?[null,video]:null,au=(!m||vlMediaChoices.get(x)==='audio')&&x.au&&typeof lqAudioPlayer==='function';if(!m&&!au)return;
 if(!au)document.body.classList.remove('vl-audio');vlWake(true);(au?Promise.resolve():ytApi()).then(()=>{if(tab!=='vlesson')return;const cz=x.cues||[],endT=cz.length?(vlCueTime(cz[cz.length-1],'b')||vlCueTime(cz[cz.length-1])):0,start=carry?Math.floor(carry.time):vlIdx>0&&x.cues[vlIdx]?Math.floor(vlCueTime(x.cues[vlIdx])):(x.vt>3&&(!endT||x.vt<endT-3)?Math.floor(x.vt):0);let resumed=0;const vlEv={onError:()=>vlMediaError(x),onReady:ev=>{if(carry){try{ev.target.seekTo(carry.time,true);ev.target.setPlaybackRate(D.vspd||1);if(carry.playing)ev.target.playVideo()}catch(_){}}},onStateChange:ev=>{vlCompactSync(ev.data===1||ev.data===3);if(!resumed&&ev.data===1){resumed=1;try{if(start>3&&yp.getCurrentTime()<start-3)yp.seekTo(start,true)}catch(_){}}if(ev.data===0&&(!x.done||window._vlRe===(x.id||String(cur))))vlFinish()}};yp=au?lqAudioPlayer('vlp',x,{start,autoplay:carry&&carry.playing,events:vlEv}):new YT.Player('vlp',{videoId:m[1],playerVars:{playsinline:1,rel:0,modestbranding:1,cc_load_policy:0,iv_load_policy:3,start,autoplay:carry&&carry.playing?1:0},events:vlEv});if(start>3)setTimeout(()=>{const b=document.getElementById('vlbox');if(!b||tab!=='vlesson')return;b.querySelectorAll('.vl-resume').forEach(e=>e.remove());const c=document.createElement('div');c.className='vl-resume';c.setAttribute('role','status');c.textContent='▶ Kaldığın yer: '+mmss(start);b.append(c);setTimeout(()=>c.remove(),3200)},600);clearInterval(vlTimer);
 vlTimer=setInterval(()=>{if(tab!=='vlesson'){vlStop();return}let t=0;try{t=yp.getCurrentTime()||0}catch(_){return}try{vlSheetTick(vlSeeking?vlSeeking.at:t)}catch(_){}if(!vlSeekReady(t))return;if(vlHeld){try{if(yp.getPlayerState()!==1)return}catch(_){return}vlHeld=false;}if(D.vlMode==='sent'&&window.vlStopAt!=null&&t>=window.vlStopAt-.05){window.vlStopAt=null;vlHeld=true;vlPause();return}if(t>1&&Math.abs(t-(x.vt||0))>=5){x.vt=t;clearTimeout(saveT);saveT=setTimeout(flush,400)}const cs=x.cues||[];let k=-1;for(let j=0;j<cs.length;j++){if(vlCueTime(cs[j])<=t+0.05)k=j;else break}
   if(k!==vlIdx){const pk=vlIdx;if(D.vloop&&window.vlStopAt==null&&pk>=0&&k===pk+1&&cs[pk]&&!window._vlLoopSkip){try{yp.seekTo(kraneTimes.get(cs[pk])?.a??cs[pk].a,true)}catch(_){}return}window._vlLoopSkip=0;vlIdx=k;vlTimeRefresh();vlShowAny(k);vlCap();vlProgress(k,cs.length)}
   if(k>=0){vlSyncWord(k,t,cs);try{vlSmooth(k,t,cs)}catch(_){}}try{const st=yp.getPlayerState(),pb=0;['#vpl','#vpl2','#vpl3'].forEach(q=>{const b=$(q);if(b)b.innerHTML=vlPlayIcon(st===1||st===3)});vlCompactSync(st===1||st===3);vlSheetTick(t)}catch(_){}
   if(D.vlMode==='sent'&&window.vlStopAt!=null&&t>=window.vlStopAt){window.vlStopAt=null;vlPause()}},200)}).catch(()=>vlMediaError(x));vlCap()}
function vlControlsToggle(){vlUiSet(!vlCol(),vlExpd())}
function vlMini(){D.vmini=!D.vmini;save();document.body.classList.toggle('vmini',!!D.vmini);const b=document.querySelector('.vctl .vl-mini-btn');if(b)b.innerHTML=vlMiniIcon(!!D.vmini);vlCompactSync()}
function vlModeMenu(btn){const old=document.getElementById('vmm');if(old){old.remove();return}const m=document.createElement('div');m.id='vmm';const cur0=D.vlMode||'scroll';
 m.innerHTML=[['page','📄','Sayfa Modu'],['sent','🗨','Cümle Modu'],['scroll','📜','Kaydırma Modu']].map(([k,i,n])=>`<button class="${cur0===k?'on':''}" onclick="document.getElementById('vmm').remove();vlSetMode('${k}')"><span class="vl-mode-icon">${vlModeIcon(k)}</span>${n}</button>`).join('');document.body.append(m);
 setTimeout(()=>addEventListener('click',function h(e){if(!m.contains(e.target)){m.remove();removeEventListener('click',h,true)}},true),0)}
function vlStartIdx(){if(vlTapIdx>=0)return vlTapIdx;if(vlFree){const j=vlTopRow(),cur0=vlRowEls().find(e=>+e.dataset.i===vlIdx);if(j>=0&&cur0&&!vlRowSeen(cur0))return j}return -1}
function vlToggle(){vlHeld=false;window.vlStopAt=null;try{const st=yp.getPlayerState();if(st===1||st===3)yp.pauseVideo();else{const j=D.vlMode==='sent'?-1:vlStartIdx();vlTapIdx=-1;vlFree=0;vlResyncChip(false);if(j>=0){vlSeek(j)}else yp.playVideo();try{yp.setPlaybackRate(D.vspd||1)}catch(_){}}}catch(_){}}
function vlBack(n){vlHeld=false;window.vlStopAt=null;vlSeeking=null;try{window._vlLoopSkip=1;yp.seekTo(Math.max(0,(yp.getCurrentTime()||0)-n),true)}catch(_){}}
function vlSpeedMenu(btn){const old=$('#vlSpeedMenu');if(old){old.remove();return}const rates=[0.5,0.75,0.8,0.9,1,1.25,1.5,1.75,2],m=document.createElement('div');m.id='vlSpeedMenu';m.className='vl-speed-menu';m.setAttribute('role','menu');m.innerHTML=`<small>OYNATMA HIZI</small>${rates.map(n=>`<button role="menuitemradio" aria-checked="${(D.vspd||1)===n}" class="${(D.vspd||1)===n?'on':''}" onclick="vlSpeedSet(${n})">${n}x</button>`).join('')}`;document.body.append(m);const r=btn.getBoundingClientRect(),h=m.offsetHeight,y=r.top>h+12?r.top-h-8:Math.min(innerHeight-h-8,r.bottom+8),left=Math.max(8,Math.min(innerWidth-m.offsetWidth-8,r.left+r.width/2-m.offsetWidth/2));m.style.top=`${Math.max(8,y)}px`;m.style.left=`${left}px`;setTimeout(()=>addEventListener('click',function close(e){if(!m.contains(e.target)&&e.target!==btn){m.remove();removeEventListener('click',close,true)}},true),0)}
function vlSpeedSet(n){D.vspd=Number(n);save();['#vspd','#vspd2','#vspd3'].forEach(q=>{const b=$(q);if(b)b.textContent=vlSpeedLabel()});try{yp.setPlaybackRate(D.vspd)}catch(_){}const m=$('#vlSpeedMenu');if(m)m.remove()}
function vlReplay(){const x=D.texts[cur];if(!x)return;document.getElementById('sh2')?.remove();window._vlRe=x.id||String(cur);vlCarry={lessonId:x.id||String(cur),time:0,playing:true};vlIdx=-1;openL(cur)}
function vlFinish(){const x=D.texts[cur];if(!x)return;window._vlRe=null;const n=vlBlueKnown($('#vls')||$('#vpage')||$('#vsent'));if(n)logAct('kn',n,x.l);x.done=true;save();vlStop();const ls=lessonsOf(x.c),i=ls.findIndex(([t])=>t===x),nx=ls.find(([t])=>!t.done&&t!==x),done=ls.filter(([t])=>t.done).length,total=ls.length,pct=total?Math.round(done*100/total):100,m=document.createElement('div');const title=esc(x.n||'Ders'),nextTitle=nx?esc(nx[0].n||'Sonraki ders'):'';m.id='sh2';m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><section class="msh vl-finish-sheet" role="dialog" aria-modal="true" aria-labelledby="vlFinishTitle">${courseOf(x.c)?`<button type="button" class="vl-finish-course" onclick="document.getElementById('sh2')?.remove();openC('${esc(x.c)}')"><span>📚 ${esc(courseOf(x.c).n)}</span><small>Kursa bak ›</small></button>`:''}<div class="vl-finish-mark">✓</div><h2 id="vlFinishTitle">Ders dinlendi</h2><p class="vl-finish-name">${title}</p><p class="vl-finish-note">${n?`🎉 ${n} kelime bilinen oldu · `:''}Dinleme ilerlemen kaydedildi.</p><div class="vl-finish-progress"><div class="vl-finish-progress-label"><span>Kurs ilerlemesi</span><b>${done} / ${total} ders · %${pct}</b></div><div class="vl-finish-track"><i style="width:${pct}%"></i></div></div>${nx?`<button class="vfin" onclick="document.getElementById('sh2')?.remove();openL(${nx[1]})">▶ Bir sonraki derse geç <small>${nextTitle}</small></button>`:''}<div class="vl-finish-row"><button type="button" class="vl-finish-return" onclick="vlReplay()">↻ Dersi tekrar dinle</button><button type="button" class="vl-finish-return" onclick="document.getElementById('sh2')?.remove();openC('${esc(x.c)}')">📚 Kursu gözden geçir</button></div>${nx?'':'<p class="vl-finish-note">✓ Kursun son dersi tamamlandı</p>'}</section>`;document.getElementById('sh2')?.remove();document.body.append(m)}
function vlAutoFollowSet(on){D.readerPrefs={...readerPrefs(),autoFollow:!!on};save();vlUser=0;vlFree=on?0:1;vlResyncChip(false);if(on&&vlIdx>=0)vlShowAny(vlIdx,true);toast(on?'Okunan bölüm otomatik takip edilecek':'Otomatik takip kapatıldı')}
function vlMenuGroups(){const x=D.texts[cur],mode=D.vlMode||'scroll',cc=D.vcc||'en',isVideo=!!x.yt;
 // v637: ayarlar menüsünde yalnız sesli derse özel bölümler (mod/takip üstte ortak; ders işlemleri Ders sekmesinde)
 const sent=mode==='sent'?`<small>CÜMLE OYNATMA</small><label class="auto"><input type="checkbox" ${D.vAutoSent!==false?'checked':''} onchange="D.vAutoSent=this.checked;save()"> Bitince sıradaki cümleye geç</label><label class="auto"><input type="checkbox" ${D.vloop?'checked':''} onchange="D.vloop=this.checked;save()"> Cümleyi tekrarla</label>`:'';
 const video=isVideo?`<small>VİDEO ALTYAZISI</small><div class="row">${Object.keys(VCC).map(k=>`<button type="button" class="${cc===k?'on':''}" onclick="D.vcc='${k}';save();vlCap();readerPrefsMenu()" aria-pressed="${cc===k}">${VCC[k]}</button>`).join('')}</div><div class="row"><button type="button" onclick="this.closest('#sh2').remove();vlFull(true)">⛶ Tam ekran</button><button type="button" onclick="this.closest('#sh2').remove();vlOpenYT()">${lxIcon('external','solo')} YouTube’da devam et</button></div>`:'';
 return sent+video}
// okuma modu satırı: düz okuyucu ve sesli derste aynı yerde, aynı görünüm
function rpModeHtml(){const v=!!window.rpVl,cm=v?(D.vlMode||'scroll'):mode,L=v?[['scroll','Kaydır'],['page','Sayfa'],['sent','Cümle']]:[['read','Sayfa'],['scroll','Kaydır'],['sent','Cümle']];
 return`<small>OKUMA MODU</small><div class="row rp-mode-row">${L.map(([k,n])=>`<button type="button" class="${cm===k?'on':''}" aria-pressed="${cm===k}" onclick="${v?`vlSetMode('${k}')`:`setMode('${k}')`};readerPrefsMenu()"><span class="vl-mode-icon">${vlModeIcon(k==='read'?'page':k)}</span>${n}</button>`).join('')}</div>`}
function lessonJump(){const x=D.texts[cur];if(!x)return;const old=$('#sh2');if(old)old.remove();const c=courseOf(x.c);const ls=x.c&&c?lessonsOf(x.c):D.texts.map((t,i)=>[t,i]);
 const m=document.createElement('div');m.id='sh2';
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><section class="msh lesson-jump" role="dialog" aria-modal="true" aria-label="Kurstaki dersler"><header class="reader-prefs-head"><div><small>${c?esc(c.n):'DERSLER'}</small><b>Derse git</b></div><button type="button" class="vx" onclick="this.closest('#sh2').remove()" aria-label="Kapat">✕</button></header><div class="lj-list">${ls.map(([t,i],n)=>`<button type="button" class="lj-row${i===cur?' on':''}${t.done?' done':''}" data-i="${i}"><span class="lj-n">${n+1}</span><span class="lj-t">${esc(t.n||'Ders')}</span><span class="lj-b">${i===cur?'▶':t.done?'✓':t.yt?'🎬':t.au?'🎧':''}</span></button>`).join('')}</div></section>`;
 document.body.appendChild(m);
 m.querySelectorAll('.lj-row').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;m.remove();if(i===cur)return;try{if(tab==='vlesson'&&typeof vlStop==='function')vlStop();else if(typeof rdStop==='function')rdStop()}catch(e){}openL(i)});
 const on=m.querySelector('.lj-row.on');if(on)on.scrollIntoView({block:'center'})}
function vlMenu(){window.rpVl=1;window.readerPrefTab=window.readerPrefTabLast||'read';readerPrefsMenu()}
function vlLingqs(){window.lwFilter='lq';lessonWordsPanel()}
function vlSetMode(m){if(m===D.vlMode)return;const x=D.texts[cur];
 const live=tab==='vlesson'&&x&&document.getElementById('vlbox')&&document.getElementById('vlFinishCta')&&typeof yp==='object'&&yp&&typeof yp.getCurrentTime==='function';
 if(live){/* v328: oynatıcıyı yeniden kurmadan yalnızca metin bölümünü değiştir */
  D.vlMode=m;save();vlFree=0;vlTapIdx=-1;vlPg=-1;vlHeld=false;window.vlStopAt=null;try{vlResyncChip(false)}catch(_){}
  document.querySelectorAll('#vlscroll,#vlpagescroll,#vsent').forEach(e=>{const n=e.nextElementSibling;if(n&&n.classList.contains('sub'))n.remove();e.remove()});
  const cta=document.getElementById('vlFinishCta');cta.insertAdjacentHTML('afterend',vlBodyHtml(x,m));
  document.querySelectorAll('.vl-youtube-wrap').forEach(e=>e.remove());document.querySelector('.vctl').insertAdjacentHTML('beforebegin',vlTopBar(x,m));document.body.classList.toggle('vlscrollmode',m==='scroll');document.body.classList.toggle('vlpagemode',m==='page');
  document.querySelectorAll('.vl-mode-btn').forEach(bt=>{bt.dataset.mode=m;bt.innerHTML=vlModeIcon(m);const nm=m==='page'?'Sayfa':m==='sent'?'Cümle':'Kaydırma';bt.title=nm+' modu · değiştirmek için dokun';bt.setAttribute('aria-label','Okuma modu: '+nm)})
  vlBodyBind(x,m);if(m==='scroll'&&vlIdx>=0)vlShowAny(vlIdx,true);try{vlCap()}catch(_){}try{vlProgress(vlIdx,(x.cues||[]).length)}catch(_){}
  return}
 let time=0,playing=false;try{time=yp&&yp.getCurrentTime?yp.getCurrentTime()||0:0;const state=yp&&yp.getPlayerState?yp.getPlayerState():-1;playing=state===1||state===3}catch(_){}if(x){x.vt=time;vlCarry={lessonId:x.id||String(cur),time,playing}}D.vlMode=m;save();vlStop(true);draw()}
function vlCC(){const ks=Object.keys(VCC),i=ks.indexOf(D.vcc||'en');D.vcc=ks[(i+1)%ks.length];save();['#vccb','#vccf'].forEach(q=>{const b=$(q);if(b)b.textContent='💬 '+VCC[D.vcc]});vlCap()}
function vlCap(){const el=$('#vcc'),x=D.texts[cur];if(!el||!x)return;const q=(x.cues||[])[vlIdx],cc=D.vcc||'en';if(!q||cc==='off'){el.innerHTML='';return}
 el.innerHTML=(cc!=='tr'?`<div class="vl-caption-en">${vlWords(q.t,x.l)}</div>`:'')+(cc!=='en'&&lessonTranslation(x,vlIdx)?`<div class="vtrc">${esc(lessonTranslation(x,vlIdx))}</div>`:'')}
function vlCardPause(){try{if(!document.querySelector('#sh .lq')){let pl=false;try{pl=yp.getPlayerState()===1}catch(_){}window._vlResume=pl}}catch(_){}vlPause()}
function vlCardResume(){const r=window._vlResume;window._vlResume=false;if(r&&D.vCardResume){try{yp.playVideo()}catch(_){}}}
function vlPause(){try{yp&&yp.pauseVideo&&yp.pauseVideo()}catch(_){}}
// Ignore stale YouTube time samples while an explicit seek is in flight.
let vlSeeking=null,vlHeld=false;
window.vlSheetTick=function(t){let du=0;try{du=yp.getDuration()||0}catch(_){}if(!du)return;if(!window.vlSeekDrag&&document.body.classList.contains('vl-ctl-exp')){const sk=$('#vlseek');if(sk){sk.value=Math.round(1000*t/du);sk.style.setProperty('--p',sk.value/10)}const e=$('#vtE'),r=$('#vtR'),tt=$('#vtT');if(e)e.textContent=mmss(t);if(r)r.textContent=vlRemLabel(t,du);if(tt)tt.textContent=mmss(du)}['#vtl'].forEach(q=>{const tl=$(q);if(tl)tl.style.width=(100*t/du)+'%'})};
function vlSeekReady(t){if(!vlSeeking)return true;const p=vlSeeking;if(Date.now()>=p.until&&Math.abs(t-p.at)>=.75&&!p.retry){p.retry=1;p.until=Date.now()+3000;try{yp.seekTo(p.at,true)}catch(_){}return false}if(Math.abs(t-p.at)<.75||Date.now()>=p.until){vlSeeking=null;window._vlLoopSkip=0;return true}return false}
function vlCueEnd(cs,j){if(kraneTimes.has(cs[j]))return kraneTimes.get(cs[j]).b;const q=cs[j],end=Number(q.z??q.b??cs[j+1]?.a);return Number.isFinite(end)&&end>q.a?end:q.a+Math.max(1,(q.t.match(/\S+/g)||[]).length*.38)}
function vlSeek(j,stopAt=null){const x=D.texts[cur],q=x&&x.cues[j];if(!q)return;const at=vlCueTime(q);vlFree=0;vlTapIdx=-1;vlResyncChip(false);vlHeld=false;window.vlStopAt=stopAt;window._vlLoopSkip=1;vlSeeking={at,until:Date.now()+4000};vlIdx=j;try{yp.seekTo(at,true);yp.playVideo()}catch(_){vlSeeking=null;window.vlStopAt=null}try{vlSheetTick(at)}catch(_){}vlProgress(j,x.cues.length);vlShowAny(j,true);vlCap()}
function vlGo(d){const x=D.texts[cur],cs=x&&x.cues||[];if(!cs.length)return;const j=Math.min(cs.length-1,Math.max(0,(vlIdx<0?0:vlIdx)+d));vlSeek(j,D.vlMode==='sent'&&D.vAutoSent===false?vlCueEnd(cs,j):null)}
function vlSentShow(k){const box=$('#vsent'),x=D.texts[cur];if(!box||!x)return;const q=(x.cues||[])[Math.max(0,k)];if(!q){box.innerHTML='';return}
 const seen=new Set(),lw=[],nw=[],pk=[],pq=q.t.split(/([\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*)/u);for(let pi=1;pi<pq.length;pi+=2){const t=pq[pi];const kk=x.l+':'+t.toLowerCase();if(seen.has(kk))continue;const w=D.words[kk],pn=lxPn(t,pq,pi,x.l);if(pn===true||(pn!==false&&(!w||!w.s)&&!(w&&w.unign)&&autoIgn(t,pq,pi,x.l))){seen.add(kk);if((!w||!w.s)&&pk.length<6&&t.replace(/[^\p{L}]/gu,'').length>=3)pk.push(t);continue}seen.add(kk);if(w&&w.s==1){if(!ctxKnown(w,lessonTranslation(x,Math.max(0,k))))lw.push([t,lvW(w)])}else if((!w||!w.s)&&t.replace(/[^\p{L}]/gu,'').length>=3&&nw.length<8)nw.push(t)}
 box.innerHTML=`<div class="vl-sentence-head"><button type="button" class="vsn vl-time" onclick="event.stopPropagation();vlTimeToggle()" aria-label="Süre: dokununca geçen / kalan süre değişir">${vlTimeLabel(q,x)}</button><div class="vsb">${vlCompactPlay()}<button class="vl-trbtn ${D.vtr?'on':''}" onclick="event.stopPropagation();toggleLessonTr()" title="Çeviri" aria-label="Çeviri" aria-pressed="${!!D.vtr}">${TRANSLATE_ICON}</button><button class="vl-repeat" onclick="event.stopPropagation();vlGo(0)" title="Cümleyi baştan oynat" aria-label="Cümleyi baştan oynat">${vlRepeatIcon()}<span class="vl-repeat-label">Tekrar</span></button>${lxGlossPill()}${vlModePill('sent')}${vlVideoId(x)?vlYoutubeMini(kraneTimes.get(q)?.a??q.a):''}</div></div><div class="vt">${vlWords(q.t,x.l)}</div>${lessonTranslation(x,Math.max(0,k))?`<div class="str"${D.vtr?'':' hidden'}>${esc(lessonTranslation(x,Math.max(0,k)))}</div>`:''}
 ${nw.length?`<div class="vsw vsnew">${nw.map(t=>`<div class="vswr" data-t="${esc(t)}"><button type="button" class="lvc lnew" aria-label="Kelimeyi ekle" title="Kelimeyi ekle">+</button><div><b>${esc(t)}</b><small class="vsgl" data-g="${esc(t)}">${esc(lxGlossGet(x.l,t)||'anlamı gör')}</small></div><span class="vsact"><button type="button" data-q="3" aria-label="Yoksay" title="Yoksay"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/></svg></button><i></i><button type="button" data-q="2" aria-label="Biliyorum" title="Biliyorum"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg></button></span><button class="vsay" data-t="${esc(t)}" onclick="event.stopPropagation();speak(this.dataset.t,'${x.l}')">${lxIcon('speaker','solo')}</button></div>`).join('')}</div>`:''}${pk.length?`<div class="vsw vspk">${pk.map(t=>`<div class="vswr" data-t="${esc(t)}"><span class="lvc lpur" aria-hidden="true">ad</span><div><b>${esc(t)}</b><small class="vsgl" data-g="${esc(t)}">${esc(lxGlossGet(x.l,t)||'anlamı gör')}</small></div><span class="vsact"><button type="button" data-q="3" aria-label="Yok say" title="Yok say"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/></svg></button></span></div>`).join('')}</div>`:''}${lw.length?`<div class="vsw">${lw.map(([t,w])=>{const cl=ctxLv(w,lessonTranslation(x,Math.max(0,k)));return`<div class="vswr" data-t="${esc(t)}"><button type="button" class="lvc l${cl}" aria-label="Kelime seviyesini değiştir">${cl}</button><div><b>${esc(t)}</b><small>${esc(ctxMean(w,lessonTranslation(x,Math.max(0,k)))||cleanM(w.en)||'')}</small></div><button class="vsay" data-t="${esc(t)}" onclick="event.stopPropagation();speak(this.dataset.t,'${x.l}')">${lxIcon('speaker','solo')}</button></div>`}).join('')}</div>`:''}`;markPhrases(box,x.l);lxGlossFill(box,x.l);
 lxDecorate(box.querySelector('.vt'),x.l,vlTrOf(Math.max(0,k)));
 box.querySelectorAll('.vswr').forEach(r=>r.onclick=e=>{e.stopPropagation();const qb=e.target.closest('.vsact button');if(qb){vlQuickSet(r.dataset.t,+qb.dataset.q);return}if(e.target.closest('.lnew')){vlAddWord(r.dataset.t,q.t);return}vlPause();if(e.target.closest('.lvc:not(.lpur)'))lvPicker(r.dataset.t,q.t,x.l);else card(r.dataset.t,q.t,x.l)})}
function vlTouch(){if(tab==='vlesson')vlUser=Date.now()}
window.lxCardPlay=function(){const x=D.texts[cur];if(!x||!(x.cues||[]).length)return;let j=vlTapIdx>=0?vlTapIdx:(vlIdx<0?0:vlIdx);vlTapIdx=-1;vlFree=0;vlResyncChip(false);vlSeek(j,D.vlMode==='sent'&&D.vAutoSent===false?vlCueEnd(x.cues,j):null);try{yp.setPlaybackRate(D.vspd||1)}catch(_){}};
function vlCol(){try{const v=localStorage.getItem('lexora-vl-col');if(v!==null)return v==='1'}catch(e){}return !!D.vctlCollapsed}
function vlExpd(){try{return localStorage.getItem('lexora-vl-exp')==='1'}catch(e){}return !!D.vctlExp}
function vlUiSet(col,exp){try{localStorage.setItem('lexora-vl-col',col?'1':'0');localStorage.setItem('lexora-vl-exp',exp?'1':'0')}catch(e){}document.body.classList.toggle('vl-controls-collapsed',col);document.body.classList.toggle('vl-ctl-exp',exp&&!col);if(tab==='lesson'&&mode==='read'&&!D.rdLegacyPages){try{const xx=D.texts[cur];if(xx&&$('#txt'))requestAnimationFrame(()=>readPaged(xx))}catch(_){}}
 const b=document.querySelector('.vlctl-collapse');if(b){b.innerHTML=vlChev(col);b.setAttribute('aria-expanded',String(!col));b.setAttribute('aria-label',col?'Kontrolleri göster':'Kontrolleri gizle')}}
function vlCtlStep(dir){let c=vlCol(),e=vlExpd();if(tab!=='vlesson'&&!c&&dir>=0){try{rdMenu()}catch(_){}return}if(dir>0){if(c)c=false;else e=true}else if(dir<0){if(e)e=false;else c=true}else{if(c)c=false;else e=!e}if(tab!=='vlesson')e=false;vlUiSet(c,e)}
(function(){let st=null;document.addEventListener('pointerdown',e=>{const g=e.target.closest&&e.target.closest('.vlgrab');if(!g)return;st={y:e.clientY};try{g.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()},{passive:false,capture:true});document.addEventListener('pointerup',e=>{if(!st)return;const dy=e.clientY-st.y;st=null;vlCtlStep(dy<-14?1:dy>14?-1:0)},true);document.addEventListener('pointercancel',()=>{st=null},true)})();
function vlChev(up){return lxIcon(up?'up':'down','solo')}
window.vlRemLabel=function(t,du){const x=D.texts[cur],cs=(x&&x.cues)||[];let k=-1;for(let j=0;j<cs.length;j++){if(cs[j].a<=t+.05)k=j;else break}const rate=D.vspd||1;return mmss(Math.max(0,(du-t)/rate))+' kaldı'+(rate!==1?' ('+rate+'x)':'')+(cs.length&&k>=0?' · '+(k+1)+'/'+cs.length+' cümle':'')};
function vlCtlExpand(){vlCtlStep(0)}
window.vlSeekInput=function(el,fin){let du=0;try{du=yp.getDuration()||0}catch(_){}if(!du)return;const t=du*el.value/1000;el.style.setProperty('--p',el.value/10);window.vlSeekDrag=!fin;const e=$('#vtE'),r=$('#vtR');if(e)e.textContent=mmss(t);if(r)r.textContent=vlRemLabel(t,du);if(fin){try{window._vlLoopSkip=1;vlHeld=false;vlSeeking={at:t,until:Date.now()+4000};yp.seekTo(t,true)}catch(_){}}};
function vlUserScroll(){if(tab!=='vlesson')return;vlUser=Date.now();vlFree=1;vlTapIdx=-1}
window.vlFree=0;window.vlTapIdx=-1;
function vlRowEls(){return [...document.querySelectorAll('#vls .vs[data-i],#vpage .vps[data-i]')]}
function vlScBox(){const sc=$('#vlscroll')||$('#vlpagescroll');if(!sc)return null;const r=sc.getBoundingClientRect(),bar=document.querySelector('.vctl'),br=bar&&bar.getBoundingClientRect();return{sc,top:r.top+16,bottom:Math.min(r.bottom,br?br.top:innerHeight)-8}}
function vlRowSeen(el){const b=vlScBox();if(!b||!el)return true;const r=el.getBoundingClientRect();return r.bottom>b.top&&r.top<b.bottom}
function vlTopRow(){const b=vlScBox();if(!b)return -1;for(const el of vlRowEls()){if(el.getBoundingClientRect().bottom>b.top+20)return +el.dataset.i}return -1}
function vlResyncChip(show){let c=document.getElementById('vlresync');if(!show){if(c)c.remove();return}const bar=document.querySelector('.vctl');if(!c){c=document.createElement('div');c.id='vlresync';c.style.cssText='position:fixed;right:max(18px,calc((100vw - 640px)/2 + 18px));z-index:60;display:block';c.innerHTML='<button type="button" data-a="back" title="Çalan cümleye dön" aria-label="Çalan cümleye dön" style="width:56px;height:56px;min-height:56px;padding:0;border:0;border-radius:50%;background:color-mix(in srgb,var(--card,#fff) 88%,#8a98ad);color:var(--ink,#1b2430);display:grid;place-items:center;box-shadow:0 3px 12px #0003"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 12h0M6.5 9v6M10 5v14M13.5 8v8M17 4v16M20.5 10v4"/></svg></button>';c.onclick=e=>{const a=e.target.closest('button');if(!a)return;e.stopPropagation();if(a.dataset.a==='back'){vlFree=0;vlUser=0;vlShowAny(vlIdx,true)}else{const j=vlTopRow();if(j>=0)vlSeek(j)}};document.body.append(c)}
 c.style.bottom=(bar?innerHeight-bar.getBoundingClientRect().top+10:90)+'px'}
// v633: metnin gerçekten görünen üst kenarı (üstteki oynatıcı/başlık/düğme satırı ne olursa olsun): ekranın ortasından aşağı doğru ilk metin noktası
function vlTextTop(){const now=performance.now();if(vlTextTop.t&&now-vlTextTop.t<400)return vlTextTop.v;let v=0;const x=innerWidth/2;for(let y=0;y<innerHeight*.75;y+=6){const e=document.elementFromPoint(x,y);if(e&&e.closest('#vls,#vpage,#vlscroll,#vlpagescroll,#vsent .vt')&&!e.closest('.vl-youtube-wrap,.vl-sentence-head,.vlhead,.vctl')){v=y;break}}vlTextTop.t=now;vlTextTop.v=v;return v}
function vlScrollBy(d){if(!d)return;const sc=$('#vlscroll')||$('#vlpagescroll');if(sc&&sc.scrollHeight>sc.clientHeight+4)sc.scrollBy({top:d,behavior:'smooth'});else scrollBy({top:d,behavior:'smooth'})}
function vlMark(k,force){document.querySelectorAll('#vls .vs.on').forEach(e=>e.classList.remove('on'));const r=document.querySelector(`#vls .vs[data-i="${k}"]`);if(!r)return;r.classList.add('on');
 if(readerPrefs().autoFollow===false&&!force)return;
 if(vlFree&&!force){if(vlRowSeen(r)){vlFree=0;vlResyncChip(false)}else{vlResyncChip(true);return}}
 if(force||Date.now()-vlUser>4000){vlResyncChip(false);vlTextTop.t=0;vlScrollBy(r.getBoundingClientRect().top-(vlTextTop()+12))}}
function vlStop(keep){vlResyncChip(false);vlHeld=false;vlSeeking=null;window.vlStopAt=null;vlWake(false);clearInterval(vlTimer);vlTimer=null;removeEventListener('touchmove',vlTouch);try{yp&&yp.pauseVideo&&yp.pauseVideo()}catch(_){}if(!keep)vlIdx=-1}
function vlRefresh(){const x=D.texts[cur];if(!x)return;const sent=$('#vsent');if(sent){vlSentShow(Math.max(0,vlIdx));return}const box=$('#vls')||$('#vpage');if(!box)return;box.querySelectorAll('.w').forEach(s=>{const k=x.l+':'+s.textContent.toLowerCase(),c=wcls(k),dw=D.words[k],gl=s.classList.contains('hasgl');
  // v638: özel ad (data-pn="1") ve otomatik yok sayılan (data-a) kelimeler: kullanıcı seviye verdiyse ya da yok saydıysa o geçerli; pembe yalnız dokunulmamış otomatik olanlarda
  let n=c;if(s.dataset.pn==='1')n=dw&&dw.s===3?'s3':dw&&(dw.s==1||dw.s==2)?c:'s3 sa pn';else if(s.dataset.a&&c==='s0'&&!(dw&&dw.unign))n='s3 sa';
  s.className='w '+n+(gl?' hasgl':'')});markPhrases(box,x.l);try{lxDecorRefreshAll(box)}catch(_){}}
// renk değişince kelime altı anlamları da yeniden hesaplanır (bilinen/yok sayılan anlamsız olur)
function lxDecorRefreshAll(box){if(!box||!box._lxDec)return;box.querySelectorAll('.w').forEach(sp=>{delete sp.dataset.gl;sp.classList.remove('hasgl');sp.style.removeProperty('margin-left');sp.style.removeProperty('margin-right')});const [l,trOf]=box._lxDec;try{lxSenseColor(box,l,trOf)}catch(_){}try{lxWordGloss(box,l,trOf)}catch(_){}try{lxPhUnify(box)}catch(_){}}

const VPS=8;let vlPg=-1;
function vlShowAny(k,force){const m=D.vlMode||'scroll';if(m==='scroll')vlMark(k,force);else if(m==='sent')vlSentShow(k);else vlPageShow(k)}
function vlPageShow(k){const box=$('#vpage'),x=D.texts[cur];if(!box||!x)return;const cs=x.cues||[],p=Math.floor(Math.max(0,k)/VPS);
 if(p!==vlPg){vlPg=p;const a=p*VPS,b=Math.min(cs.length,a+VPS);box.innerHTML=`<div class="vpn">Sayfa ${p+1} / ${Math.ceil(cs.length/VPS)}</div>`+cs.slice(a,b).map((q,j)=>`<span class="vps" data-i="${a+j}"><span class="vt">${vlWords(q.t,x.l)}</span>${lessonTranslation(x,a+j)?`<span class="str vps-tr"${D.vtr?'':' hidden'}>${esc(lessonTranslation(x,a+j))}</span>`:''}</span> `).join('');lxDecorate(box,x.l,vlTrOf());const sc=$('#vlpagescroll');if(sc)sc.scrollTop=0}
 lxSwipe(box,dir=>vlPage(dir));
 box.querySelectorAll('.vps.on').forEach(e=>e.classList.remove('on'));const r=box.querySelector(`.vps[data-i="${k}"]`);if(r){r.classList.add('on');vlKeepPageCueVisible(r)}}
function vlKeepPageCueVisible(row){if(!row||readerPrefs().autoFollow===false)return;if(vlFree){if(vlRowSeen(row)){vlFree=0;vlResyncChip(false)}else{vlResyncChip(true);return}}if(Date.now()-vlUser<3500)return;const sc=$('#vlpagescroll'),bar=document.querySelector('.vctl');if(!sc)return;const sr=sc.getBoundingClientRect(),rr=row.getBoundingClientRect(),br=bar&&bar.getBoundingClientRect(),top=Math.max(sr.top,vlTextTop())+10,bottom=Math.min(sr.bottom,br?br.top-18:innerHeight-24);let delta=0;if(rr.bottom>bottom)delta=rr.bottom-bottom+18;else if(rr.top<top)delta=rr.top-top-12;if(delta)sc.scrollBy({top:delta,behavior:'smooth'})}
function vlPage(d){const x=D.texts[cur],n=Math.ceil((x.cues||[]).length/VPS),p=Math.min(n-1,Math.max(0,(vlPg<0?0:vlPg)+d));vlPg=-1;vlSeek(p*VPS)}
function vlDonePage(){const n=vlBlueKnown($('#vpage'));toast(n?`✓ ${n} kelime bilinen yapıldı`:'Sayfada mavi kelime yok');vlPage(1)}
function vlBlueKnown(box){const x=D.texts[cur];if(!box||!x)return 0;let n=0;box.querySelectorAll('.w.s0').forEach(s=>{const k=x.l+':'+s.textContent.toLowerCase();if(!D.words[k]||D.words[k].s==0){D.words[k]={...(D.words[k]||{}),w:(D.words[k]&&D.words[k].w)||s.textContent,s:2};n++}});if(n){save();vlRefresh()}return n}

// Tam ekran: video + altyazı birlikte büyür (YouTube'un kendi tam ekranından farklı olarak altyazı ve düğmeler görünür)
function vlFull(on){const el=$('#vlbox');if(!el)return;try{if(on){(el.requestFullscreen||el.webkitRequestFullscreen).call(el);setTimeout(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(_){}},300)}else{try{screen.orientation.unlock()}catch(_){}(document.exitFullscreen||document.webkitExitFullscreen).call(document)}}catch(e){toast('Tam ekran açılamadı')}}

// Tam ekran düğmeleri 3 sn sonra kaybolur; kaybolmuşken ilk dokunuş sadece geri getirir
let vfsT=null;
function vfsShow(){const b=$('#vfs');if(!b)return;b.classList.remove('fade');clearTimeout(vfsT);vfsT=setTimeout(()=>{const x=$('#vfs');if(x)x.classList.add('fade')},3000)}
function vfsTap(e,fn){const b=$('#vfs');if(b&&b.classList.contains('fade')){vfsShow();return}fn();vfsShow()}
document.addEventListener('fullscreenchange',()=>{if(document.fullscreenElement&&document.fullscreenElement.id==='vlbox')vfsShow()});
// Ekran kendiliğinden kapanmasın (video izlerken)
let wakeL=null;async function vlWake(on){try{if(on&&'wakeLock'in navigator&&!wakeL){wakeL=await navigator.wakeLock.request('screen');wakeL.addEventListener('release',()=>{wakeL=null})}else if(!on&&wakeL){await wakeL.release();wakeL=null}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&tab==='vlesson')vlWake(true)});
// YouTube uygulamasında aynı yerden aç: Premium ile ekran kapalıyken arka planda ve reklamsız çalar
function vlOpenYT(){const x=D.texts[cur];if(!x)return;const id=vlVideoId(x);if(!id)return;let t=0;try{t=Math.floor(yp.getCurrentTime()||0)}catch(_){}let dur=0;try{dur=yp.getDuration()||0}catch(_){}const cs=x.cues||[];if(!dur&&cs.length)dur=cs[cs.length-1].b||cs[cs.length-1].a||0;x.vt=t;extListenStart(x.l,Math.max(60,dur-t),x.id,t);vlPause();location.href=`https://www.youtube.com/watch?v=${id}&t=${t}s`}

// Claude ile çalış: dersin o anki bölümü + sarı kelimelerle hazır bir istek; Claude'u yeni sohbette açar (metin panoya da kopyalanır)
const AIC={claude:{n:'Claude',u:'https://claude.ai/new?q=',c:'#d97757'},chatgpt:{n:'ChatGPT',u:'https://chatgpt.com/?q=',c:'#10a37f'}};
const aiSel=()=>AIC[D.aiChat]?D.aiChat:'claude';
function aiBtn(extra=''){return`<button class="vcl ${extra}" onclick="claudeMenu()" title="Yapay zekâ ile çalış (Claude / ChatGPT)" aria-label="Yapay zekâ ile çalış"><span class="ai-orb" aria-hidden="true"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="2.4"/><circle cx="8" cy="10" r="1.5"/><circle cx="24" cy="9" r="1.5"/><circle cx="9" cy="23" r="1.5"/><circle cx="24" cy="23" r="1.5"/><path d="m10 11 4 4m7-5-4 5m-7 7 5-5m6 4-4-4"/></svg></span></button>`}
function claudeCtx(){const x=D.texts[cur];if(!x)return null;let part='',where='';
 if(tab==='vlesson'&&(x.cues||[]).length){const cs=x.cues,i=Math.max(0,vlIdx),a=Math.max(0,i-6),b=Math.min(cs.length,a+22);part=cs.slice(a,b).map(q=>q.t).join(' ');where=`around ${mmss(cs[a].a)}–${mmss((cs[b-1]||cs[a]).a)} of the video`}
 else if(mode==='sent'){const ss=sentsOf(x),i=x.si||0,a=Math.max(0,i-3),b=Math.min(ss.length,i+6);part=ss.slice(a,b).map(([p,q])=>x.t.slice(p,q).trim()).join(' ');where=`sentence ${i+1} of ${ss.length}`}
 else{const ps=pagesOf(x),[a,b]=ps[x.pg||0];part=x.t.slice(a,b).trim();where=`page ${(x.pg||0)+1} of ${ps.length}`}
 const seen=new Set(),ws=[];for(const t of(part.match(/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*/gu)||[])){const k=x.l+':'+t.toLowerCase();if(seen.has(k))continue;seen.add(k);const w=D.words[k];if(w&&w.s==1){const r=lvW(w);ws.push(`${t} (${cleanM(r.tr)||cleanM(r.en)||'?'}, level ${r.lv||1})`)}}
 return{x,L:x.l==='ru'?'Russian':x.l==='de'?'German':'English',part:part.slice(0,4500),where,ws:ws.slice(0,25)}}
const CLP={
 talk:c=>`Let's discuss my ${c.L} lesson "${c.x.n||'Lesson'}" (${c.where}). Use the lesson text below as context. Speak naturally and keep the conversation interactive: ask ONE short question at a time in ${c.L}, wait for my answer, then gently correct my sentence. Show my original sentence, a natural version, and a brief reason in Turkish; ask me to repeat the corrected version before continuing. Keep your replies concise so I can use ChatGPT Voice hands-free. Help me use the new words listed below. Start by briefly asking what I thought of this lesson, then ask your first question.\n${c.ws.length?`\nNew words: ${c.ws.join('; ')}.`:''}\n\nLESSON TEXT:\n${c.part}`,
 shadow:c=>`Let's have a shadowing conversation. Use sentences from my ${c.L} lesson "${c.x.n||'Lesson'}" (${c.where}). Give me one sentence at a time (short chunks for long ones), I repeat it aloud and type what I said; you check it, point out mistakes and pronunciation tips in Turkish, then move on. Start easy and build up.${c.ws.length?`\nFocus especially on sentences with my new words: ${c.ws.join('; ')}.`:''}\n\nTEXT:\n${c.part}`,
 explain:c=>`Explain this part of my ${c.L} lesson "${c.x.n||'Lesson'}" (${c.where}) in Turkish: the overall meaning, important grammar points, phrases/collocations and idioms, and anything a Turkish learner might misunderstand.${c.ws.length?` Pay special attention to my new words: ${c.ws.join('; ')}.`:''} Finish with 3 short comprehension questions in ${c.L} and wait for my answers.\n\nTEXT:\n${c.part}`,
 quiz:c=>`Make a practice session for my new ${c.L} words from the lesson "${c.x.n||'Lesson'}". Words: ${c.ws.length?c.ws.join('; '):'(pick the 8 hardest words in the text)'}. One task at a time: fill-in-the-blank, translation from Turkish, and making my own sentence. Correct me like a linguist, explain briefly in Turkish, and keep score.\n\nTEXT (for context):\n${c.part}`};
function claudeMenu(){const c=claudeCtx();if(!c)return;const m=document.createElement('div');m.id='sh2';const old=document.getElementById('sh2');if(old)old.remove();
 const A=AIC[aiSel()];m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh clm" style="--ac2:${A.c}"><b>✨ Yapay zekâ ile çalış</b><small style="opacity:.7">Önce asistanı seç, sonra ne yapmak istediğini:</small><div class="aisw">${Object.entries(AIC).map(([k,a])=>`<button class="${aiSel()===k?'on':''}" style="--ac2:${a.c}" onclick="D.aiChat='${k}';save();claudeMenu()"><i class="aidot"></i>${a.n}</button>`).join('')}</div><small>${esc(c.x.n||'Ders')} · ${c.where.replace(/page (\d+) of (\d+)/,'sayfa $1/$2').replace(/sentence (\d+) of (\d+)/,'cümle $1/$2').replace(/around (.*) of the video/,'videoda $1')}${c.ws.length?` · ${c.ws.length} sarı kelime`:''}</small>
 ${[['talk','💬','Dersi konuşalım','Bu bölüm hakkında sorular sorar, her hatamı düzeltir'],['shadow','🗣','Shadowing','Cümleleri tek tek tekrar ettirir, telaffuz ipucu verir'],['explain','📝','Açıkla','Anlam, gramer, kalıplar · Türkçe, sonunda 3 soru'],['quiz','🎯','Kelimelerimle alıştırma','Bu bölümdeki sarı kelimelerle boşluk doldurma, çeviri']].map(([k,i,n,d])=>`<button class="clo" onclick="claudeGo('${k}')"><span>${i}</span><div><b>${n}</b><small>${d}</small></div></button>`).join('')}
 <button class="clo" onclick="claudeGo('talk','chatgpt')"><span>🎙️</span><div><b>ChatGPT ile sesli sohbet</b><small>Dersi ve sarı kelimeleri bağla; açılınca ses düğmesine dokun</small></div></button>
 <small class="bph">${A.n} yeni sohbette açılır, istek hazır gelir. Boş gelirse kutuya uzun basıp yapıştır (metin panoya da kopyalanır).</small><button onclick="this.closest('#sh2').remove()">Kapat</button></div>`;document.body.append(m)}
async function claudeGo(k,provider){const c=claudeCtx();if(!c)return;const t=CLP[k](c);try{await navigator.clipboard.writeText(t)}catch(e){}try{if(typeof vlPause==='function')vlPause();rdStop()}catch(e){}
 const s=document.getElementById('sh2');if(s)s.remove();const A=AIC[provider||aiSel()]||AIC.chatgpt;toast(k==='talk'&&provider==='chatgpt'?'ChatGPT açılıyor · ders hazır; sesli sohbet için ses düğmesine dokun':`${A.n} açılıyor · ders bağlamı hazırlandı`);try{lastPlayAt=0}catch(e){}const u=A.u+encodeURIComponent(t);setTimeout(()=>{const w=window.open(u,'_blank');if(!w)location.href=u},350)}

function syncLessonTrDom(x){
  if(!x||tab!=='vlesson'||D.texts[cur]!==x)return;
  const put=(row,selector,value,tag,cls)=>{let el=row.querySelector(selector);if(!value){if(el)el.hidden=true;return}if(!el){el=document.createElement(tag);el.className=cls;row.appendChild(el)}el.textContent=value;el.hidden=!D.vtr};
  const cues=x.cues||[];
  document.querySelectorAll('.lx-tr-pill').forEach(b=>{b.classList.toggle('on',!!D.vtr);b.innerHTML=lessonTranslateButton();b.setAttribute('aria-pressed',String(!!D.vtr))});
  document.querySelectorAll('#vls .vs[data-i]').forEach(row=>put(row,'.str',lessonTranslation(x,+row.dataset.i),'div','str'));
  document.querySelectorAll('#vpage .vps[data-i]').forEach(row=>put(row,'.vps-tr',lessonTranslation(x,+row.dataset.i),'span','str vps-tr'));
  const box=document.getElementById('vsent'),cue=cues[Math.max(0,vlIdx)];if(box&&cue)put(box,':scope > .str',lessonTranslation(x,Math.max(0,vlIdx)),'div','str');
  document.querySelectorAll('#vsent .vsb .vl-trbtn').forEach(b=>{b.classList.toggle('on',!!D.vtr);b.setAttribute('aria-pressed',String(!!D.vtr))});
  vlCap();
}
function toggleLessonTr(){
  const x=typeof cur!=='undefined'?D.texts[cur]:null;
  D.vtr=!D.vtr;if(x)x.showTr=D.vtr;save();
  document.querySelectorAll('.lx-tr-pill').forEach(b=>{b.classList.toggle('on',!!D.vtr);b.innerHTML=lessonTranslateButton();b.setAttribute('aria-pressed',String(!!D.vtr))});
  syncLessonTrDom(x);
  if(tab==='lesson'&&mode!=='sent')draw();
  const trb=document.getElementById('trb');if(trb&&x){const tr=lessonTranslation(x,x.si,'sentences');if(D.vtr&&tr){trb.textContent=tr;trb.style.display=''}else trb.style.display='none'}
  if(D.vtr&&x&&typeof translateLesson==='function'){
    if(lessonTranslationMissing(x))translateLesson(x,{manual:true,fromToggle:true,target:lessonTargetLang(x)});
  }
}
window.toggleLessonTr=toggleLessonTr;
// Gezinme hızı: dersin kelime istatistiklerini ve sözlük/hazırlama hesaplarını boş zamanda önceden ısıt
let _warmDV=-1,_warmBusy=false;
function lxWarm(){if(_warmBusy||typeof D==='undefined'||!D||!D.texts)return;_warmBusy=true;const dv=DV,ts=D.texts.slice();let i=0;const ric=window.requestIdleCallback||(f=>setTimeout(()=>f({timeRemaining:()=>8}),30));
 const done=()=>{const l=lang(),jobs=[()=>memo('dall'+l,()=>dictAll(l)),()=>memo('dup',()=>dupGroups()),()=>memo('pend'+l+(prepAllOn()?1:0),()=>pendingWords(l)),()=>memo('sck'+l,()=>senseCheckList(l))];const run=()=>{if(Date.now()-(window.__lt||0)<1500){setTimeout(run,1500);return}const j=jobs.shift();if(!j){_warmDV=dv;_warmBusy=false;return}try{j()}catch(e){}ric(run)};run()};
 const step=dl=>{try{while(i<ts.length&&dl.timeRemaining()>3){lessonStats(ts[i]);i++}}catch(e){i++}if(i<ts.length)ric(step);else ric(done)};ric(step)}
setInterval(()=>{if(typeof DV!=='undefined'&&DV!==_warmDV&&!document.hidden&&Date.now()-(window.__lt||0)>1500)lxWarm()},3000);setTimeout(lxWarm,2500);

function vlScrubInit(){const el=document.querySelector('.vprog');if(!el||el._sc)return;el._sc=1;el.setAttribute('role','slider');el.setAttribute('aria-label','Ders ilerlemesi');
 const N=()=>{const x=D.texts[cur];return(x&&x.cues||[]).length};let last=-1,ax=0,af=0,asp=1,y0=0;
 const frac=ev=>{const r=el.getBoundingClientRect(),dy=Math.abs(ev.clientY-y0),sp=dy>110?.1:dy>50?.3:1;if(sp!==asp){af=Math.min(1,Math.max(0,af+(ev.clientX-ax)/r.width*asp));ax=ev.clientX;asp=sp}return{f:Math.min(1,Math.max(0,af+(ev.clientX-ax)/r.width*asp)),sp}};
 const tip=document.createElement('div');tip.className='vprog-tip';document.body.appendChild(tip);el._tip=tip;
 const show=(j,sp)=>{const x=D.texts[cur],n=x.cues.length,c=x.cues[j];if(j!==last){last=j;vlProgress(j,n,true)}tip.innerHTML='<b>'+(j+1)+' / '+n+'</b> · '+mmss(c.a)+'<small>'+esc(String(c.t).slice(0,70))+'</small><em>'+(sp<1?'ince ayar ×'+sp:'parmağını aşağı kaydır → ince ayar')+'</em>';tip.classList.add('on')};
 const idx=f=>Math.min(N()-1,Math.max(0,Math.round(f*(N()-1))));
 el.addEventListener('pointerdown',ev=>{if(!N())return;const r=el.getBoundingClientRect();window.vlScrub=true;el.classList.add('drag');try{el.setPointerCapture(ev.pointerId)}catch(_){}y0=ev.clientY;asp=1;ax=ev.clientX;af=Math.min(1,Math.max(0,(ev.clientX-r.left)/r.width));last=-1;show(idx(af),1);ev.preventDefault()});
 el.addEventListener('pointermove',ev=>{if(!window.vlScrub)return;const o=frac(ev);show(idx(o.f),o.sp)});
 const end=ev=>{if(!window.vlScrub)return;const o=frac(ev),j=idx(o.f);window.vlScrub=false;el.classList.remove('drag');tip.classList.remove('on');last=-1;const x=D.texts[cur];vlSeek(j,D.vlMode==='sent'?vlCueEnd(x.cues,j):null)};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',()=>{window.vlScrub=false;el.classList.remove('drag');tip.classList.remove('on');last=-1})}
// A) akan çizgi: sesle birlikte kelime kelime dolan, renk değiştiren alt çizgi (rAF)
(function(){let lastT=0,lastS=0,run=false,lastK=-2,clk=null,clkAt=0,elsK=-1,elsAt=0,elsC=[];
 const SEL=k=>`#vcc [data-vw],#vsent .vt [data-vw],#vls .vs[data-i="${k}"] .vt [data-vw],#vpage .vps[data-i="${k}"] [data-vw]`;
 function clear(){document.querySelectorAll('.vl-flow,.vl-trail,.vl-ahead').forEach(e=>{e.classList.remove('vl-flow','vl-trail','vl-ahead');e.style.removeProperty('--wp')});penHide();pen2Hide()}
 let pen=null,penTop=null;
 function penEl(){if(pen&&pen.isConnected)return pen;pen=document.createElement('i');pen.id='vlpen';pen.setAttribute('aria-hidden','true');document.body.append(pen);return pen}
 function penHide(){if(pen&&pen.isConnected)pen.style.display='none'}
 function penShow(x,r,h,L,R,wel){const e=penEl(),pl=document.querySelector('.vlx'),lim=pl&&pl.getBoundingClientRect().height>0?pl.getBoundingClientRect().top:innerHeight;
  if(r.bottom>lim-2||r.top<0||document.querySelector('#sh .lq,#sh2,.lesson-words-sheet')){e.style.display='none';return}
  if(wel){const hit=document.elementFromPoint(Math.min(r.right-1,Math.max(r.left+1,x)),r.top+r.height/2);if(hit&&hit!==wel&&!wel.contains(hit)&&!hit.contains(wel)){e.style.display='none';return}}// v364: kelime üstteki sabit oynatıcı kartının/başlığın arkasındaysa kalem çizgisi kartın üstüne çıkmasın
  const w=Math.max(64,Math.min(120,h*3.6)),y=r.bottom+1,lf=x-w/2,cl=Math.max(0,L-lf),cr=Math.max(0,lf+w-R);
  if(penTop!==null&&Math.abs(y-penTop)>h*.6)e.classList.add('jump');else e.classList.remove('jump');penTop=y;
  e.style.display='block';e.style.width=w+'px';e.style.clipPath='inset(0 '+cr.toFixed(1)+'px 0 '+cl.toFixed(1)+'px)';e.style.transform='translate('+lf.toFixed(1)+'px,'+y.toFixed(1)+'px)'}
 function tick(){if(tab!=='vlesson'){run=false;penHide();pen2Hide();return}requestAnimationFrame(tick);
  // v635: menü/pencere kapanınca okunan yere dönülür (sayfa/satır yeniden bulunur, çizgi geri gelir)
  {const mo=!!document.querySelector('#vmm,#sh2,#vlSpeedMenu,.lesson-words-sheet,#sh:not(:empty)');if(tick.mo&&!mo&&vlIdx>=0){vlFree=0;vlUser=0;try{vlResyncChip(false)}catch(_){}try{vlShowAny(vlIdx,true)}catch(_){}try{vlTextTop.t=0}catch(_){}}tick.mo=mo;if(mo){pen2Hide();return}}
  if(readerPrefs().wordStyle!=='flow'||!readerPrefs().wordFollow){if(lastK!==-2){clear();lastK=-2}pen2Hide();return}
  const x=D.texts[cur],cs=x&&x.cues;if(!cs||vlIdx<0||!cs[vlIdx]){pen2Hide();return}let t=0,pl=false;try{t=yp.getCurrentTime()||0;pl=yp.getPlayerState()===1}catch(_){return}
  const now=performance.now();if(Math.abs(t-lastT)>1e-3||!lastS||!pl||now-lastS>2500){lastT=t;lastS=now}const raw=pl?lastT+Math.min(1,(now-lastS)/1000)*(D.vspd||1):t;
  // v631: düzgün saat — oynatıcı zamanı kaba adımlarla gelir; çizgi geri sıçramaz, farkı yavaşça kapatır
  const dt=Math.min(.1,(now-(clkAt||now))/1000);clkAt=now;const dd=raw-(clk??raw);if(!pl||clk==null||dd>1.2||dd<-1.5)clk=raw;else clk+=dt*(D.vspd||1)*Math.min(1.8,Math.max(.25,1+dd*1.5));const tt=clk;
  const q=cs[vlIdx],end=Number(q.z??q.b??cs[vlIdx+1]?.a),e=Number.isFinite(end)&&end>q.a?end:q.a+Math.max(1,(q.t.match(/\S+/g)||[]).length*.38);
  if(vlIdx!==lastK){clear();lastK=vlIdx}
  const words=q.t.match(/[\p{L}\p{M}]+(?:['’\-][\p{L}\p{M}]+)*/gu)||[];if(!words.length){pen2Hide();return}const parts=q.t.split(/\s+/);const wt=words.map((w,i)=>w.length+(/[,.!?;:]$/.test(parts[i]||'')?.55:0)),tot=wt.reduce((a,b)=>a+b,0),p=Math.max(0,Math.min(1,(tt-q.a)/Math.max(.3,e-q.a)));
  let acc=0;const st=[],en=[];wt.forEach(w=>{st.push(acc/tot);acc+=w;en.push(acc/tot)});
  let ci=0;for(let i=0;i<st.length;i++){if(p>=st[i])ci=i}
  // v397: ayrı katman yok; çizgi kelimenin kendi altına (arka plan) çizilir -> yer kayması olmaz, tüm yüzeylerde aynı
  const u=Math.max(0,Math.min(1,(p-st[ci])/Math.max(.001,en[ci]-st[ci])));
  // v446: kelime başına değil, satır boyunca kesintisiz kayan tek bir "kalem" çizgisi (zıplama yok; boşluklarda da akar)
  document.querySelectorAll('.vl-flow').forEach(el=>{el.classList.remove('vl-flow');el.style.removeProperty('--wp')});
  let els=elsC;if(elsK!==vlIdx||now-elsAt>400||!els.length||!els[0].isConnected){els=[...document.querySelectorAll(SEL(vlIdx))].filter(el=>el.getClientRects().length);if(els.some(el=>!el.closest('#vcc')))els=els.filter(el=>!el.closest('#vcc'));elsC=els;elsK=vlIdx;elsAt=now}const A=els.find(el=>+el.dataset.vw===ci);
  if(!A){pen2Hide();return}
  const B=els.find(el=>+el.dataset.vw===ci+1&&el.parentElement===A.parentElement),ra=A.getClientRects()[0],h=ra.height||20;let hx;
  if(B){const rb=B.getClientRects()[0];hx=Math.abs(rb.top-ra.top)<h*.6?ra.left+(rb.left-ra.left)*u:ra.left+ra.width*u}else hx=ra.left+ra.width*u;
  pen2Show(hx,ra,h,A,q)}
 // kalem: tek eleman, yatayda yumuşak takip (EMA), satır değişince doğrudan geçer
 let pen2=null,p2x=null,p2y=null,p2k=-1,p2lk=null,p2off=null;
 function pen2Hide(){if(pen2&&pen2.isConnected)pen2.style.display='none';p2x=null}
 function pen2Show(hx,r,h,wel,q){if(!pen2||!pen2.isConnected){pen2=document.createElement('i');pen2.id='vlpen2';pen2.setAttribute('aria-hidden','true');document.body.append(pen2)}
  const pl=document.querySelector('.vlx'),lim=pl&&pl.getBoundingClientRect().height>0?pl.getBoundingClientRect().top:innerHeight;
  const tTop=vlTextTop();
  // v633: okunan satır aşağıda kaldıysa ya da üstteki oynatıcının/düğmelerin altına girdiyse sayfa kendiliğinden kayar (elle kaydırmadan 3,5 sn sonra)
  if((r.bottom>lim-6||r.top<tTop-2)&&readerPrefs().autoFollow!==false&&!vlFree&&Date.now()-vlUser>3500&&performance.now()-(pen2Show.at||0)>700&&(D.vlMode||'scroll')!=='sent'){pen2Show.at=performance.now();vlScrollBy(r.top-(tTop+Math.min(140,(lim-tTop)*.3)))}
  if(r.bottom>lim-2||r.top<tTop-2||r.top<0||document.querySelector('#vmm,#sh .lq,#sh .msh,#sh2,.lesson-words-sheet')){pen2.style.display='none';return}
  // kelimenin üstünde başka bir şey (oynatıcı, düğme, menü) varsa çizgi çizilmez
  try{const hit=document.elementFromPoint(Math.min(r.right-1,Math.max(r.left+1,r.left+r.width/2)),r.top+Math.min(r.height/2,10));if(hit&&hit!==wel&&!wel.contains(hit)&&!hit.contains(wel)){pen2.style.display='none';return}}catch(_){}
  // v627: kelime altı anlam açıksa çizgi her zaman anlamların altından geçer (anlamı olmayan kelimede de aynı hizada)
  // v631: çizgi kelimenin hemen altından geçer (kelime ile altındaki anlamın arasından); satır içinde yükseklik sabit
  let gp=0;if(wel&&wel.classList.contains('hasgl')){if(!wel._fs)wel._fs=parseFloat(getComputedStyle(wel).fontSize)||18;gp=.66*wel._fs}
  const y0=r.bottom-gp+1,w=Math.max(110,Math.min(200,h*5.5)),rowEl=wel.closest('.vs,.vps,.vt,#vsent')||wel.parentElement,ref=rowEl.getBoundingClientRect().top,lk=vlIdx+':'+Math.round((wel.offsetTop||0)/Math.max(8,h*.6)),same=p2x!==null&&p2lk===lk;
  if(!same||Math.abs(hx-p2x)>w*1.6)p2x=hx;else p2x+=(hx-p2x)*.55;
  // v641: satır içinde yükseklik sabit ama sayfaya bağlı (satırın kendi konumuna göre) → sayfa kayınca çizgi metinle birlikte kayar
  const off0=y0-ref;p2off=same&&p2off!=null?Math.min(p2off,off0):off0;const y=ref+p2off;p2y=y;p2k=vlIdx;p2lk=lk;const par=wel.parentElement.getBoundingClientRect(),lf=p2x-w*.82,cl=Math.max(0,par.left-lf),cr=Math.max(0,lf+w-par.right-8);
  pen2.style.display='block';pen2.style.width=w+'px';pen2.style.clipPath='inset(0 '+cr.toFixed(1)+'px 0 '+cl.toFixed(1)+'px)';pen2.style.transform='translate('+lf.toFixed(1)+'px,'+y.toFixed(1)+'px)'}
 window.vlPenStart=function(){if(run)return;run=true;lastK=-2;requestAnimationFrame(tick)};
let sx=0,sy=0,dx=0,on=false,lock=0,el=null;
 function box(){return document.getElementById('vsent')}
 document.addEventListener('touchstart',ev=>{if(tab!=='vlesson'||D.vlMode!=='sent'||ev.touches.length!==1)return;if(ev.target.closest('.vprog,.vlplayer,.vctl,.vtop,#vmm,#sh,#sh2,.vsb button,input,select,textarea'))return;const b=box();if(!b)return;sx=ev.touches[0].clientX;sy=ev.touches[0].clientY;dx=0;on=true;lock=0;el=b;b.style.transition='none'},{passive:true});
 document.addEventListener('touchmove',ev=>{if(!on)return;const t=ev.touches[0],mx=t.clientX-sx,my=t.clientY-sy;if(!lock){if(Math.abs(mx)>10&&Math.abs(mx)>Math.abs(my)*1.3)lock=1;else if(Math.abs(my)>12){lock=2;on=false;el.style.transform='';return}}if(lock===1){dx=mx;el.style.transform='translateX('+dx*.9+'px) rotate('+dx/60+'deg)';el.style.opacity=String(Math.max(.25,1-Math.abs(dx)/320))}},{passive:true});
 document.addEventListener('touchend',()=>{if(!on)return;on=false;const b=el;if(lock!==1||!b){if(b){b.style.transition='';b.style.transform='';b.style.opacity=''}return}
  const d=dx<0?1:-1;if(Math.abs(dx)<70){b.style.transition='transform .18s,opacity .18s';b.style.transform='';b.style.opacity='';return}
  b.style.transition='transform .14s,opacity .14s';b.style.transform='translateX('+(dx<0?-120:120)+'px)';b.style.opacity='0';
  setTimeout(()=>{vlGo(d);const n=box();if(!n)return;n.style.transition='none';n.style.transform='translateX('+(d>0?60:-60)+'px)';n.style.opacity='0';requestAnimationFrame(()=>requestAnimationFrame(()=>{n.style.transition='transform .2s,opacity .2s';n.style.transform='';n.style.opacity=''}))},140)},{passive:true});
})();

// Mavi + : kelimeyi doğrudan ekle (seviye 1, gösterilen kısa anlam + cümle). Ham anlam nihai değildir: "Claude ile hazırla" listesine girer (Türkçe anlamlar + İngilizce eş anlamlar, tür bazlı)
window.vlAddWord=function(t,st){const x=D.texts[cur];if(!x)return;const k=x.l+':'+t.toLowerCase(),o=D.words[k],snap={[k]:o?JSON.parse(JSON.stringify(o)):null},w={...(o||{}),w:(o&&o.w)||t.toLowerCase()};delete w.unign;setLevel(w,1);w.due=w.due||Date.now();if(!w.ex&&st)w.ex=(typeof sentenceOf==='function'&&sentenceOf(st,t))||String(st).slice(0,200);if(!w.tr){const g=lxGlossGet(x.l,t);if(g)w.tr=g}try{if(typeof prepared==='function'&&!prepared(w))w.prep=1}catch(_){}D.words[k]=w;try{logAct('lq',1,x.l)}catch(_){}save();try{DV++}catch(_){}vlRefresh();try{undoBar(`➕ ${t} eklendi · anlamı “Claude ile hazırla” listesinde`,snap)}catch(_){}};
// v454 seviye seçici: cümle modunda seviye yuvarlağına dokununca küçük panel (1-4, Biliyorum, Yok say); kelime adına dokununca sözlük
window.lvPicker=function(t,st,l){document.getElementById('sh2')?.remove();const k=l+':'+t.toLowerCase(),w0=D.words[k],c0=w0&&w0.s==1?(w0.lv||1):0;
 const m=document.createElement('div');m.id='sh2';m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh lvpick" role="dialog" aria-label="Kelime seviyesi"><header><b>${esc(t)}</b><small>Seviyeyi seç</small></header><div class="lvp-row">${[1,2,3,4].map(n=>`<button type="button" data-q="${n}" class="lvc l${n}${c0===n?' cur':''}" aria-label="Seviye ${n}">${n}</button>`).join('')}<button type="button" data-q="5" class="lvp-ok" aria-label="Biliyorum">✓</button></div><div class="lvp-act"><button type="button" data-a="dict">${lxIcon('dictionary')} Sözlük</button><button type="button" data-a="ign">🚫 Yok say</button></div></div>`;
 document.body.append(m);
 m.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const lv=+b.dataset.q,o=D.words[k],snap={[k]:o?JSON.parse(JSON.stringify(o)):null},w={...(o||{}),w:(o&&o.w)||t.toLowerCase()};delete w.unign;setLevel(w,lv);w.due=w.due||Date.now();if(!w.ex&&st)w.ex=(typeof sentenceOf==='function'&&sentenceOf(st,t))||String(st).slice(0,200);if(lv<5&&!w.tr){const g=lxGlossGet(l,t);if(g)w.tr=g}if(w.s==1)logAct('lq',1,k.split(':')[0]);else if(w.s==2)logAct('kn',1,k.split(':')[0]);D.words[k]=w;DV++;save();m.remove();lvRefreshSent();undoBar(lv===5?`✓ ${t} biliniyor`:`${t} → seviye ${lv}`,snap)});
 m.querySelector('[data-a=ign]').onclick=()=>{m.remove();if(tab==='vlesson')vlQuickSet(t,3);else{const o=D.words[k];D.words[k]={...(o||{}),w:(o&&o.w)||t.toLowerCase(),s:3};delete D.words[k].unign;DV++;save();lvRefreshSent();try{toast('“'+t+'” yoksayıldı')}catch(_){}}};
 m.querySelector('[data-a=dict]').onclick=()=>{m.remove();card(t,st,l)}};
function lvRefreshSent(){const x=D.texts[cur];if(!x)return;if(tab==='vlesson')vlRefresh();else if(typeof sentMode==='function'&&mode==='sent')sentMode(x)}
window.vlQuickSet=function(t,st){const x=D.texts[cur];if(!x)return;const k=x.l+':'+t.toLowerCase(),o=D.words[k];D.words[k]={...(o||{}),w:(o&&o.w)||t.toLowerCase(),s:st};delete D.words[k].unign;save();vlRefresh();try{toast(st===3?`“${t}” yoksayıldı`:`“${t}” biliniyor`)}catch(_){}};

// Yeni kelimeler için kısa anlam (ayrıntısız): cihazda önbelleklenir; kart açılınca ayrıntılı anlam zaten gelir
(function(){let C={};try{C=JSON.parse(localStorage.getItem('lexora-gloss')||'{}')||{}}catch(e){}let dirty=0;const pend={};
 const key=(l,t)=>l+':'+String(t).toLowerCase();
 window.lxGlossGet=(l,t)=>C[key(l,t)]||'';
 // v627: en çok 3 istek aynı anda (servis toplu isteği reddediyordu → anlam boş kalıyordu); birkaç aday saklanır ('|' ile), bağlama göre seçilir
 let act=0;const Q=[];const slot=()=>new Promise(r=>{if(act<3){act++;r()}else Q.push(r)}),free=()=>{const n=Q.shift();if(n)n();else act--};
 async function fetchG(l,t){try{if(l==='en'&&typeof lxContr==='function'){const k=lxContr(t);if(k&&k.gl)return k.gl}}catch(_){}await slot();try{let c=[];try{if(typeof toTr==='function'){const r=await toTr(t,l);c=(Array.isArray(r)?r:[String(r||'')]).map(x=>String(x||'').split(/[;\n]/)[0].trim()).filter(Boolean)}}catch(e){}
  if(!c.length){try{if(typeof sentGtx==='function'){const g=String(await sentGtx(t,l,'tr')||'').split(/[;\n]/)[0].trim();if(g)c=[g]}}catch(e){}}
  c=[...new Set(c.filter(x=>x.toLowerCase()!==String(t).toLowerCase()))].slice(0,6);return c.join('|')}finally{free()}}
 window.lxGlossAsk=(l,t)=>{const k=key(l,t);if(C[k])return Promise.resolve(C[k]);return(pend[k]=pend[k]||fetchG(l,t).then(g=>{delete pend[k];if(g&&g.toLowerCase()!==t.toLowerCase()){C[k]=g.slice(0,120);dirty=1;clearTimeout(window.__lxGt);window.__lxGt=setTimeout(()=>{try{localStorage.setItem('lexora-gloss',JSON.stringify(C))}catch(e){}},800)}return C[k]||''}))};
 window.lxGlossFill=function(box,l){if(!box||!l)return;box.querySelectorAll('.vsgl').forEach(el=>{const t=el.dataset.g;if(!t||C[key(l,t)])return;const k=key(l,t);(pend[k]=pend[k]||fetchG(l,t).then(g=>{delete pend[k];if(g&&g.toLowerCase()!==t.toLowerCase()){C[k]=g.slice(0,120);dirty=1;const ks=Object.keys(C);if(ks.length>1200)for(const x of ks.slice(0,300))delete C[x];clearTimeout(window.__lxGt);window.__lxGt=setTimeout(()=>{try{localStorage.setItem('lexora-gloss',JSON.stringify(C))}catch(e){}},800)}return C[k]||''})).then(g=>{if(g&&el.isConnected)el.textContent=String(g).split('|')[0]})})}})();

// v627: bağlamdaki anlam — bütün anlamların bütün parçaları (ve eş anlamlıları) cümle çevirisinde aranır; bulunan, çevirideki kelimedir
function lxGlTok(s){try{return [...mtoks(s)]}catch(e){return String(s||'').toLowerCase().match(/[\p{L}]+/gu)||[]}}
function lxGlIn(T,p){const ms=lxGlTok(p);return ms.length&&ms.every(a=>a.length<3||T.some(b=>b.startsWith(a.slice(0,Math.max(3,a.length-2)))))&&ms.some(a=>a.length>=3)}
// v631: önce anlamların KENDİ parçaları tam kelime olarak, sonra gizli karşılıklar tam, en son ek (önek) eşleşmesi; böylece 'beyaz' 2. anlamı bulur, 1. anlamın 'beyazı' karşılığına kaymaz
function lxGlEx(T,p){const ms=lxGlTok(p).filter(a=>a.length>=3);return ms.length>0&&ms.every(a=>T.includes(a))}
function lxGlCtx(SL,alt,i0,tt,word){if(!tt)return null;const T=lxGlTok(tt),order=[i0,...SL.map((_,j)=>j).filter(j=>j!==i0)];
 const P=j=>String(SL[j]||'').replace(/^\s*\d+[.)]\s*/,'').replace(/\([^)]*\)/g,' ').split(/[,;]/).map(x=>x.trim()).filter(x=>x&&x.toLowerCase()!==String(word).toLowerCase()),A=j=>alt&&alt[j]?String(alt[j]).split(/[,;]/).map(x=>x.trim()).filter(Boolean):[];
 for(const [src,fn] of [[P,lxGlEx],[A,lxGlEx],[P,lxGlIn],[A,lxGlIn]])for(const j of order)for(const p of src(j))if(fn(T,p))return[j,p];return null}
function lxGlPickCand(c,tt){const L=String(c||'').split('|').filter(Boolean);if(L.length<2||!tt)return L[0]||'';const T=lxGlTok(tt);return L.find(p=>lxGlIn(T,p.replace(/\([^)]*\)/g,' ')))||L[0]}
// üst üste binmeyi önle: anlam kelimeden genişse kelimeye iki yandan boşluk verilir
let _glCv=null;function lxGlSpace(sp){try{const g=sp.dataset.gl;if(!g){sp.style.removeProperty('margin-left');sp.style.removeProperty('margin-right');return}const cs=getComputedStyle(sp),fs=parseFloat(cs.fontSize)||18,sc=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gl-scale'))||.4;
 _glCv=_glCv||document.createElement('canvas').getContext('2d');_glCv.font='800 '+(fs*sc)+'px '+cs.fontFamily;const gw=_glCv.measureText(g).width+4,ww=sp.getBoundingClientRect().width;const ex=Math.max(0,(gw-ww)/2);
 if(ex>0.5){sp.style.marginLeft=ex.toFixed(1)+'px';sp.style.marginRight=ex.toFixed(1)+'px'}else{sp.style.removeProperty('margin-left');sp.style.removeProperty('margin-right')}}catch(e){}}
// v389: Kindle tarzı kelime altı anlam (Okuma görünümü > Okuma > Kelime altı anlam): kapalı / öğrendiklerim (sarı) / hepsi (mavi+sarı)
function pickPart(sense,tr,word){let parts=String(sense).replace(/^\s*\d+[.)]\s*/,'').split(/[,;]/).map(x=>x.trim()).filter(Boolean);const f=parts.filter(x=>x.toLowerCase()!==word.toLowerCase());if(f.length)parts=f;if(!parts.length)return sense;if(tr){const T=[...mtoks(tr)];for(const p of parts){const ms=[...mtoks(p)];if(ms.some(a=>a.length>=3&&T.some(b=>b.startsWith(a.slice(0,Math.max(3,a.length-2))))))return p}}return parts[0]}
window.lxWordGloss=function(box,l,trOf){const m=(readerPrefs().gloss)||'off';if(m==='off'||!box)return;const SKIP=/^(that|this|with|from|have|they|were|been|will|would|there|their|what|when|your|about|which|them|then|than|into|also|some|more|only|over)$/i,short=g=>{g=String(g||'').split('|')[0].replace(/^\s*\d+[.)]\s*/,'').replace(/\([^)]*\)/g,' ').split(/[,;]/)[0].replace(/\s+/g,' ').trim();if(g.length>16){const c=g.slice(0,16),i=c.lastIndexOf(' ');g=(i>6?c.slice(0,i):c.slice(0,15))+'…'}return g};
 box.querySelectorAll('.w').forEach(sp=>{if(sp.dataset.gl!==undefined||sp.classList.contains('s3'))return;const known=sp.classList.contains('s2'),learn=sp.classList.contains('s1'),blue=sp.classList.contains('s0');const useY=m==='learn'||m==='all',useB=m==='blue'||m==='all';if(known||!((learn&&useY)||(blue&&useB)))return;
  const word=sp.textContent.trim();if(!word||word.length<2)return;if(!learn&&(word.length<4||SKIP.test(word)))return;
  let w=D.words[l+':'+word.toLowerCase()];if(w&&w.of&&D.words[w.of])w=D.words[w.of];if(!w||!w.tr){let lk=null;try{lk=findLemma(l,word)}catch(_){}if(lk&&D.words[lk])w=D.words[lk]}
  let g='',tt='';try{tt=trOf?trOf(sp):''}catch(_){}if(w&&w.tr){const cx=lxGlSense(w,tt,word),SL=cx.SL,i=cx.i;g=cx.hit?short(cx.hit[1]):short(pickPart(SL[i]||SL[0],tt,word));try{if(lxSenseLv(w,i)>=5){g='';sp.classList.remove('s1','l1','l2','l3','l4','l5');sp.classList.add('s2');sp.dataset.gl='';return}}catch(_){}}
  if(!g&&useB&&blue)g=short(lxGlPickCand(lxGlossGet(l,word),tt));
  if(g){sp.dataset.gl=g;sp.classList.add('hasgl')}
  else if(useB&&blue){sp.dataset.gl='';sp.classList.add('hasgl');lxGlossAsk(l,word).then(x=>{if(!sp.isConnected)return;if(x){sp.dataset.gl=short(lxGlPickCand(x,tt));lxGlSpace(sp)}}).catch(()=>{})}});
 try{box.querySelectorAll('.w.hasgl').forEach(lxGlSpace)}catch(_){}
 try{lxPhUnify(box)}catch(_){}};
// ====== v393: ORTAK SÜSLEME KATMANI ======
// Okuma yüzeylerinin HEPSİ (düz okuma: sayfa/kaydırma/cümle; sesli ders: kaydırma/sayfa/cümle) ve TÜM diller bu iki işlevi çağırır.
// Yeni bir metin süsü (öbek, kelime altı anlam, ...) eklenecekse yalnız burada eklenir; böylece yüzeyler birbirinden ayrışmaz.
// Sıra: öbekleri işaretle -> kelime altı anlam -> öbek üyelerinin kutu yüksekliğini eşitle.
// v399: anlam başına seviye (w.sl[i]); yoksa kelimenin seviyesi (bilinen=5)
window.lxSenseLv=function(w,i){if(!w)return 1;if(w.s==2)return 5;try{const k=w.l&&w.w?w.l+':'+String(w.w).toLowerCase():null,c=k&&D.words[k+'#'+(i+1)];if(c&&c.of===k&&c.s==2)return 5}catch(_){}if(w.sl&&w.sl[i]!=null)return +w.sl[i];return w.lv||1};
// v631: bağlamdaki anlamın sırası TEK yerden (renk ve kelime altı aynı anlamı kullanır)
window.lxGlSense=function(w,tt,word){const SL=senseList(w.tr||'');let i=0;if(SL.length>1&&tt){try{const c=senseOfCtx(SL,tt,'',w.alt);if(c!=null)i=c}catch(_){}}let hit=null;try{hit=lxGlCtx(SL,w.alt,i,tt,word)}catch(_){}if(hit)i=hit[0];return{SL,i,hit}};
// bağlamdaki anlamın seviyesine göre kelime rengi (yalnız anlam başına seviyesi olan kelimeler)
window.lxSenseColor=function(box,l,trOf){if(!box||!trOf)return;box.querySelectorAll('.w').forEach(sp=>{if(sp.dataset.ph!=null||sp.classList.contains('s3')||sp.classList.contains('s0'))return;
 const word=sp.textContent.trim().toLowerCase();let w=D.words[l+':'+word];if(w&&w.of&&D.words[w.of])w=D.words[w.of];if(!w||!w.sl||!w.tr)return;
 const SL=senseList(w.tr);if(SL.length<2&&w.s!=2)return;let i=0;try{i=lxGlSense(w,trOf(sp),word).i}catch(_){return}
 const lv=lxSenseLv(w,i);sp.classList.remove('s1','s2','l1','l2','l3','l4','l5');if(lv>=5)sp.classList.add('s2');else sp.classList.add('s1','l'+Math.max(1,lv))})};
window.lxDecorate=function(box,l,trOf){if(!box)return;box._lxDec=[l,trOf];(window._lxDecB=window._lxDecB||new Set()).add(box);try{markPhrases(box,l)}catch(_){}try{lxSenseColor(box,l,trOf)}catch(_){}try{lxWordGloss(box,l,trOf)}catch(_){}try{lxPhUnify(box)}catch(_){}};
// Uzun listelerde (kaydırma modları) öbekler hemen, kelime altı anlam ekrana gelen satırlara göre işlenir.
window.lxDecorateLazy=function(box,rowSel,l,trOf){if(!box)return;box._lxDec=[l,trOf];try{(window._lxDecB=window._lxDecB||new Set()).add(box)}catch(_){}
 try{markPhrases(box,l)}catch(_){}if(window._lxGo){try{window._lxGo.disconnect()}catch(_){}window._lxGo=null}
 if((readerPrefs().gloss||'off')==='off')return;const rows=[...box.querySelectorAll(rowSel)];const run=r=>{if(r._gl)return;r._gl=1;try{lxWordGloss(r,l,trOf)}catch(_){}};
 if(!('IntersectionObserver' in window)){rows.forEach(run);return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)run(e.target)}),{rootMargin:'300px 0px'});window._lxGo=io;rows.forEach(r=>io.observe(r))};
function vlTrOf(idx){const x=D.texts[cur];return sp=>{const r=sp.closest('.vs,.vps');const i=r?+r.dataset.i:(idx!=null?idx:Math.max(0,vlIdx));return x?lessonTranslation(x,i)||'':''}}

// v628: kelimenin (ya da anlamının) seviyesi değişince açık metindeki o kelimenin kelime altı anlamı ve rengi hemen yenilenir
window.lxDecorRefresh=function(word){try{const t=String(word||'').toLowerCase();if(!t||!window._lxDecB)return;for(const box of [...window._lxDecB]){if(!box.isConnected){window._lxDecB.delete(box);continue}let n=0;
 box.querySelectorAll('.w').forEach(sp=>{if(sp.textContent.trim().toLowerCase()!==t)return;try{const l0=box._lxDec[0];let w=D.words[l0+':'+t];if(w&&w.of&&D.words[w.of])w=D.words[w.of];if(w&&(w.s==1||w.s==2)){sp.classList.remove('s0','s1','s2','l1','l2','l3','l4','l5');if(w.s==2)sp.classList.add('s2');else sp.classList.add('s1','l'+Math.max(1,w.lv||1))}}catch(_){}delete sp.dataset.gl;sp.classList.remove('hasgl');sp.style.removeProperty('margin-left');sp.style.removeProperty('margin-right');n++});
 if(!n)continue;const [l,trOf]=box._lxDec;try{lxSenseColor(box,l,trOf)}catch(_){}try{lxWordGloss(box,l,trOf)}catch(_){}}}catch(e){}};
