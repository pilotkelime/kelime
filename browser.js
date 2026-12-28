// Kart tarayıcısı (Anki "Göz at"): arama, filtre, sıralama, toplu işlem.
// Arama: düz metin + is:new|learn|review|due|suspended  deck:Ad  tag:etiket
let br={q:'',f:'all',sort:'add',sel:new Set(),lim:100};
const ST=['Yeni','Öğrenme','Tekrar','Yeniden öğrenme'];
let _brC=null;
function brCards(){const ck=[DV,lang(),br.q,br.f,br.sort,dayStart()].join('|');if(_brC&&_brC.k===ck)return _brC.l;const l=brCards0();_brC={k:ck,l};return l}
function brCards0(){const now=Date.now(),eod=dayStart(now)+DAY,toks=br.q.trim().split(/\s+/).filter(Boolean),txt=[],cond=[];
 for(const t of toks){const m=t.match(/^(is|deck|tag|flag):(.+)$/i);if(m)cond.push([m[1].toLowerCase(),m[2].toLowerCase()]);else txt.push(norm(t))}
 if(br.f!=='all')cond.push(['is',br.f]);
 const lg0=lang()+':';let list=Object.entries(D.words).filter(([k,w])=>k.startsWith(lg0)&&isCard(w)).map(([k,w])=>({k,w,s:sc(w)}));
 list=list.filter(({k,w,s})=>{for(const[c,v]of cond){
   if(c==='is'){if(v==='suspended'?!w.susp:w.susp)return false;if(v==='new'&&s.t!==0)return false;if(v==='learn'&&!(s.t===1||s.t===3))return false;if(v==='review'&&s.t!==2)return false;if(v==='due'&&!(s.t!==0&&s.due<eod))return false;if(v==='leech'&&!(/(^|\s)leech(\s|$)/.test(w.tags||'')||(s.lapses||0)>=8))return false;if(v==='marked'&&!isStar(w))return false;if(v==='flagged'&&!w.flag)return false;if(v==='buried'&&w.bury!==dayStart())return false}
   if(c==='flag'&&(+v?!lxFl(w,+v):!!w.flag))return false;
   if(c==='deck'&&!(w.deck||'Kendi kelimelerim').toLowerCase().replace(/_/g,' ').includes(v.replace(/_/g,' ')))return false;
   if(c==='tag'&&!(w.tags||'').toLowerCase().split(/\s+/).some(t=>t.startsWith(v)))return false}
  if(txt.length){const hay=norm([k.slice(3),w.tr,w.en,w.ex,w.tags,w.deck].join(' '));if(!txt.every(t=>hay.includes(t)))return false}return true});
 const by={add:(a,b)=>(a.s.pos||a.w.due||0)-(b.s.pos||b.w.due||0),az:(a,b)=>a.w.w.localeCompare(b.w.w,'en'),due:(a,b)=>(a.s.t===0?9e15:a.s.due)-(b.s.t===0?9e15:b.s.due),ivl:(a,b)=>(b.s.ivl||0)-(a.s.ivl||0),ease:(a,b)=>(a.s.fac||9999)-(b.s.fac||9999),lapse:(a,b)=>(b.s.lapses||0)-(a.s.lapses||0)};
 list.sort(by[br.sort]);
 // Arama varken önce en alakalılar: tam kelime → kelimeyle başlayan → kelime içinde → anlamda → cümle/etikette
 if(txt.length){const q=txt.join(' '),rk=({k,w})=>{const ww=norm(w.w||k.slice(3));if(ww===q)return 0;if(ww.startsWith(q))return 1;if(new RegExp('(^|[^\\p{L}])'+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'u').test(ww))return 2;if(ww.includes(q))return 3;if(norm((w.tr||'')+' '+(w.en||'')).includes(q))return 4;return 5};
  list=list.map((x,i)=>[rk(x),x.w.w?x.w.w.length:99,i,x]).sort((a,b)=>a[0]-b[0]||(a[0]<=1?a[1]-b[1]:0)||a[2]-b[2]).map(z=>z[3])}
 return list}
function dueTxt(s){if(s.t===0)return'yeni';const d=s.due-Date.now();if(d<=0)return'şimdi';return fmtIvl(d).replace('<','')+' sonra'}
function brDate(t){const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
let _brR=null;
function brNewRank(){const ck=DV+'|'+lang();if(_brR&&_brR.k===ck)return _brR.m;const m=brNewRank0();_brR={k:ck,m};return m}
function brNewRank0(){const lg=lang()+':',all=Object.entries(D.words).filter(([k,w])=>k.startsWith(lg)&&isCard(w)).map(([k,w])=>[k,sc(w)]).filter(x=>x[1].t===0).sort((a,b)=>(a[1].pos||0)-(b[1].pos||0)),m=new Map();all.forEach((x,i)=>m.set(x[0],i+1));return m}
// v557: AnkiDroid kart tarayıcısı görünümü: Sıralama Alanı / Vade / Kolaylık / Hatalar
function browseScreen(v){const list=brCards(),shown=list.slice(0,br.lim),selN=[...br.sel].filter(k=>D.words[k]).length,rank=brNewRank(),lg=lang(),title=LNAME[lg]||lg,FN=[['all','Tümü'],['due','Bugün'],['new','Yeni'],['learn','Öğrenme'],['review','Tekrar'],['suspended','Askıda'],['flagged','Bayraklı'],['marked','İşaretli'],['buried','Gömülü'],['leech','Sülük']];
 document.body.classList.add('adfull');
 v.innerHTML=`<div class="brd"><header class="brd-bar"><button class="ad-ib" onclick="document.body.classList.remove('adfull');go('rev')" aria-label="Geri">${lxIcon('back','solo')}</button><button type="button" class="brd-t" onclick="brPick()" aria-haspopup="menu" aria-label="Dil seç: ${esc(title)}"><b>${selN?selN+' seçili':esc(title)}</b><small>${list.length.toLocaleString('tr-TR')} kart gösteriliyor</small></button><i class="brd-dn" aria-hidden="true">${lxIcon('down','solo')}</i><span class="ad-sp"></span><button class="ad-ib" onclick="document.body.classList.remove('adfull');adAdd()" aria-label="Ekle">${adI('add')}</button><button class="ad-ib" onclick="br.so=!br.so;draw()" aria-label="Ara">${adI('search')}</button><button class="ad-ib" onclick="brMenu()" aria-label="Diğer">${adI('more')}</button></header>
 ${br.so||br.q?`<div class="brd-s">${lxSq({hint:'Aradığınız kelimeyi, anlamı veya etiketi yazın',attrs:`id="bq" aria-label="Kartlarda ara" value="${esc(br.q)}"`})}</div>`:''}
 <div class="brd-f" role="group" aria-label="Kart durumu">${FN.map(([k,n])=>`<button type="button" class="${br.f==k?'on':''}" aria-pressed="${br.f==k}" onclick="br.f='${k}';br.lim=100;draw()">${n}</button>`).join('')}</div>
 ${selN?`<div class="bulk"><button onclick="bulk('susp')">Askıya al</button><button onclick="bulk('unsusp')">Askıdan çıkar</button><button onclick="bulk('deck')">Deste</button><button onclick="bulk('ai')">${aiName()}</button><button onclick="bulk('flag')">Bayrak</button><button onclick="bulk('tag')">Etiket</button><button onclick="bulk('reset')">Sıfırla</button><button onclick="bulk('del')">Sil</button><button onclick="br.sel.clear();draw()">Seçimi kaldır</button></div><div id="bm2"></div>`:''}
 <div class="brd-h">${[['az','Kelime'],['due','Vade'],['ease','Kolaylık'],['lapse','Hata']].map(([k,n])=>`<button type="button" class="${br.sort===k?'on':''}" aria-pressed="${br.sort===k}" onclick="br.sort=br.sort==='${k}'?'add':'${k}';draw()">${n}</button>`).join('')}</div>
 <div class="brd-l">${shown.map(({k,w,s})=>{const sus=!!w.susp,mk=/(^|\s)marked(\s|$)/.test(w.tags||''),bur=w.bury===dayStart(),due=s.t===0?'Yeni #'+(rank.get(k)||'?'):brDate(s.due),ease=s.t===0?'(yeni)':(s.t===1||s.t===3)?'(öğrenme)':Math.round((s.fac||2500)/10)+'%',cls=(sel=>sel?'sel':w.flag?'fl':sus||bur?'sus':mk?'mk':'')(br.sel.has(k));return`<div class="brd-r ${cls}" data-k="${esc(k)}"${w.flag&&!br.sel.has(k)?` style="background:${FLAGS[w.flag===12?1:w.flag][1]}"`:''}><span class="c1">${esc(w.w)}</span><span>${sus||bur?'('+due+')':due}</span><span>${ease}</span><span>${s.lapses||0}</span></div>`}).join('')}</div>
 ${list.length>shown.length?`<button class="brd-more" onclick="br.lim+=200;draw()">Daha fazla göster (${list.length-shown.length})</button>`:''}</div>`;
 const q=$('#bq');if(q){let t;q.oninput=()=>{clearTimeout(t);t=setTimeout(()=>{br.q=q.value;br.lim=100;const p=q.selectionStart;draw();const n=$('#bq');n.focus();n.setSelectionRange(p,p)},300)}}
 v.querySelectorAll('.brd-r').forEach(r=>{const k=r.dataset.k;let tm=null,lp=false;const tog=()=>{br.sel.has(k)?br.sel.delete(k):br.sel.add(k);brSelUi()};
  r.addEventListener('touchstart',()=>{lp=false;clearTimeout(tm);tm=setTimeout(()=>{lp=true;tog()},520)},{passive:true});['touchend','touchmove','touchcancel'].forEach(ev=>r.addEventListener(ev,()=>clearTimeout(tm),{passive:true}));
  r.oncontextmenu=e=>{e.preventDefault()};r.onclick=()=>{if(lp){lp=false;return}if(br.sel.size)tog();else openEditor(k,()=>draw())}})}
// Dil seçici: burada yalnız çalışma bölümündeki (1–4. seviye) kartlar vardır; bilinenler çalışmadan çıktığı için görünmez
function brPick(){const c={};for(const[k,w]of Object.entries(D.words))if(isCard(w)){const l=k.split(':')[0];c[l]=(c[l]||0)+1}adMenuSheet(LX_APP_LANGS.map(([l])=>`<button class="brd-pk${l===lang()?' on':''}" onclick="closeSheet();br.sel.clear();br.lim=100;D.lang==='${l}'||setAppLang('${l}')"><span>${FLAG[l]||''} ${LNAME[l]||l}</span><small>${(c[l]||0).toLocaleString('tr-TR')} kart</small></button>`));document.querySelector('.ad-pop .ad-menu').classList.add('brd-menu')}
function brMenu(){adMenuSheet([`<button onclick="closeSheet();br.sel=new Set(brCards().slice(0,br.lim).map(x=>x.k));draw()">Hepsini seç</button>`,`<button onclick="closeSheet();br.sel.clear();draw()">Seçimi kaldır</button>`,...[['add','Eklenme sırası'],['ivl','En uzun aralık']].map(([k,n])=>`<button onclick="closeSheet();br.sort='${k}';draw()">Sırala: ${n}${br.sort===k?' ✓':''}</button>`)])}
function bulk(a){const ks=[...br.sel].filter(k=>D.words[k]),m=$('#bm2'),done=msg=>{save();toast(msg);draw()};
 if(a==='susp'){ks.forEach(k=>D.words[k].susp=true);return done(ks.length+' kart askıya alındı')}
 if(a==='unsusp'){ks.forEach(k=>D.words[k].susp=false);return done(ks.length+' kart askıdan çıktı')}
 if(a==='deck'){m.innerHTML=`<div class="box"><select id="bd2">${deckList(lang()).map(d=>`<option>${esc(d)}</option>`).join('')}<option value="+">➕ Yeni deste…</option></select><input id="bd3" placeholder="Yeni deste adı" style="display:none"><div class="row"><button id="bdo">Taşı</button><button onclick="$('#bm2').textContent=''">Vazgeç</button></div></div>`;
  $('#bd2').onchange=e=>$('#bd3').style.display=e.target.value==='+'?'':'none';$('#bdo').onclick=()=>{let d=$('#bd2').value;if(d==='+')d=$('#bd3').value.trim()||'Kendi kelimelerim';ks.forEach(k=>D.words[k].deck=d);done(ks.length+' kart taşındı')};return}
 if(a==='ai'){if(!aiReady()){m.innerHTML='<div class="box">Önce ⚙️ Ayarlar\'dan yapay zekâ anahtarını gir.</div>';return}m.innerHTML=`<div class="box"><b>${ks.length} kart</b> ${aiName()} ile doldurulsun mu? Mevcut anlam, cümle ve ipucu alanlarının üzerine yazılır.<label class="auto"><input type="checkbox" id="aiimg" ${aiCfg().key&&aiCfg().img?'':'disabled'}> Resim de üret (Gemini; daha yavaş ve ücretli)</label><div class="row"><button id="aigo">✨ Doldur</button><button onclick="$('#bm2').textContent=''">Vazgeç</button></div></div>`;$('#aigo').onclick=()=>aiBulk(ks,$('#aiimg').checked);return}
 if(a==='flag'){m.innerHTML=`<div class="box flags">${FLAGS.map(([n,c],i)=>`<button title="${n}" style="background:${c||'var(--card)'}" onclick="bulkFlag(${i})">${i?'':'✕'}</button>`).join('')}</div>`;return}
 if(a==='tag'){m.innerHTML=`<div class="box"><input id="bt2" placeholder="Eklenecek etiket"><div class="row"><button id="bto">Ekle</button><button id="btr">Kaldır</button></div></div>`;
  const tg=()=>$('#bt2').value.trim().split(/\s+/).filter(Boolean);
  $('#bto').onclick=()=>{ks.forEach(k=>{const w=D.words[k],s=new Set((w.tags||'').split(/\s+/).filter(Boolean));tg().forEach(t=>s.add(t));w.tags=[...s].join(' ')});done('Etiket eklendi')};
  $('#btr').onclick=()=>{ks.forEach(k=>{const w=D.words[k],r=new Set(tg());w.tags=(w.tags||'').split(/\s+/).filter(t=>t&&!r.has(t)).join(' ')});done('Etiket kaldırıldı')};return}
 const conf2=(txt,fn)=>{m.innerHTML=`<div class="box">${txt}<div class="row"><button id="bok">Evet</button><button onclick="$('#bm2').textContent=''">Vazgeç</button></div></div>`;$('#bok').onclick=fn};
 if(a==='reset')conf2(`<b>${ks.length} kartın</b> tekrar geçmişi silinip yeni kart yapılsın mı?`,()=>{ks.forEach(k=>D.words[k].sc={t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,step:0,pos:Date.now()});done(ks.length+' kart sıfırlandı')});
 if(a==='del')conf2(`<b>${ks.length} kart silinsin mi?</b> Kelimeler havuzdan çıkar.`,()=>{lxTrash.words(ks);ks.forEach(k=>delete D.words[k]);br.sel.clear();done(ks.length+' kart silindi')})}

function bulkFlag(i){const ks=[...br.sel].filter(k=>D.words[k]);ks.forEach(k=>{if(i===1||i===2)lxFlPut(D.words[k],i,1);else D.words[k].flag=i;D.words[k].amod=Date.now()});try{DV++}catch(_){}save();toast(i?ks.length+' karta bayrak':'Bayraklar kaldırıldı');draw()}

function brSelUi(){document.querySelectorAll('.brd-r').forEach(r=>{const s=br.sel.has(r.dataset.k);r.classList.toggle('sel',s);if(s)r.style.background='';});const n=br.sel.size,t=document.querySelector('.brd-t b');if(t)t.textContent=n?n+' seçili':(LNAME[lang()]||lang());if(!!n!==!!document.querySelector('.bulk'))draw()}
