// Quizlet çalışma ayarları: cevap yönü, anlam dili, resimler, resimden sorma, yalnızca yıldızlılar.
function so(){return D.so=D.so||{ans:'mix',lang:'tr',img:true,pic:false,star:false}}
const isStar=w=>/(^|\s)marked(\s|$)/.test(w&&w.tags||'');
function starTog(k){const w=D.words[k];if(!w)return;togTag(w,'marked');save();draw()}
const starBtn=k=>k?`<button class="star" title="Yıldızla" onclick="starTog('${esc(k)}')">${isStar(D.words[k])?'⭐':'☆'}</button>`:'';
// v722: soru kartının sol üstünde sözlük kısayolu — kelimenin kartını açar (düzeltme için); kapatınca soruya geri dönülür. Anlam kartında (kelime#2) ana kelimenin kartı açılır.
function studyOpenCard(k){try{const w=D.words[k];if(!w)return;const pk=w.of&&D.words[w.of]?w.of:k,pw=D.words[pk],l=pk.split(':')[0];card(pw.w||pk.slice(l.length+1),pw.ex||pw.w||'',l)}catch(_){}}
const dictBtn=k=>k&&D.words[k]?`<button type="button" class="qdict" title="Sözlükte aç" aria-label="Kelimeyi sözlükte aç ve düzelt" onclick="event.stopPropagation();studyOpenCard('${esc(k)}')">${typeof lxIcon==='function'?lxIcon('dictionary','solo'):'📖'}</button>`:'';
const cleanM=s=>String(s||'').split('\n')[0].split(' / ')[0].replace(/^\s*\d+[.)]\s*/,'').trim();
// v723: DERSTEN çalışırken ("Bu dersteki kelimelerin" > Çalış) çok anlamlı kelimede o DERSTE geçen anlam sorulur (ilk anlam değil).
// Kelimenin derste geçtiği cümleler sırayla denenir; "cümledeki anlam" çözücüsü (lxCtx) emin olduğu ilk cümlenin anlamını verir. Emin olunamazsa ilk anlam.
const LXSS=new WeakMap();
function studySenseIx(w){try{const s=typeof lessonWordStudy!=='undefined'?lessonWordStudy:null;if(!s||s.dict||!s.lesson||tab!=='study'||!w||w.of||w.sn||typeof lxCtx!=='function')return 0;const SL=senseList(w.tr||'');if(SL.length<2)return 0;const x=s.lesson,dv=typeof DV==='undefined'?0:DV;let m=LXSS.get(x);if(!m||m.dv!==dv){m={dv,rows:null,ix:new Map()};LXSS.set(x,m)}if(m.ix.has(w))return m.ix.get(w);
 if(!m.rows){m.rows=new Map();for(const r of lessonWordRows(x))if(r&&r.w&&!m.rows.has(r.w))m.rows.set(r.w,r);m.sents=(x.cues&&x.cues.length)?x.cues.map((q,i)=>[String(q.t||'').trim(),()=>lessonTranslation(x,i,'cues','tr')||'']):sentsOf(x).map(([a,b],i)=>[x.t.slice(a,b).trim(),()=>lessonTranslation(x,i,'sentences','tr')||''])}
 const r=m.rows.get(w);let ix=0;if(r&&r.t){const re=new RegExp('(^|[^\\p{L}])'+String(r.t).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}])','iu');for(const [st,trOf] of m.sents){if(!st||!re.test(st))continue;const c=lxCtx(x.l,r.t,w,st,trOf());if(c.sure&&c.i!=null){ix=c.i;break}}}
 m.ix.set(w,ix);return ix}catch(_){return 0}}
function studyField(w,f){const i=studySenseIx(w);if(!i)return w[f];const L=senseList(w[f]||''),T=senseList(w.tr||'');return f==='tr'?(L[i]||L[0]||''):(L.length===T.length?(L[i]||''):(L[0]||''))}
// v720: anlamda gösterilecek diller işaret kutularıyla seçilir (so().langs = {tr,en,syn}); sıra HER ZAMAN Türkçe → İngilizce → dersin dilinde eş anlamlı.
// Eş anlamlı: İngilizce alanında ' · ' (ya da • |) sonrasındaki kısım; yalnız İngilizce OLMAYAN kelimelerde ayrılır. Eski so().lang ('tr'|'en'|'both') bir kez çevrilir.
function soLangs(){const o=so();if(!o.langs||typeof o.langs!=='object')o.langs={tr:o.lang!=='en',en:o.lang==='en'||o.lang==='both',syn:false};if(!o.langs.tr&&!o.langs.en&&!o.langs.syn)o.langs.tr=true;o.lang=o.langs.tr&&o.langs.en?'both':o.langs.en&&!o.langs.tr?'en':'tr';return o.langs}
function lxEnParts(w){const raw=cleanM(String(w&&studyField(w,'en')||'').replace(/<br\s*\/?>/gi,' · ').replace(/<[^>]*>/g,'')),l=(w&&w.l)||(typeof lang==='function'?lang():'en');if(l==='en')return[raw,''];const a=raw.split(/\s*[·•∙‧・|]\s*/).map(x=>x.trim()).filter(Boolean);if(a.length>1)return[a[0],a.slice(1).join(', ')];if(l==='de'){const ps=raw.split(/\s*[,;]\s*/).filter(Boolean),de=ps.filter(x=>/^(der|die|das)\s+\p{Lu}/u.test(x));if(de.length&&de.length<ps.length)return[ps.filter(x=>!de.includes(x)).join(', '),de.join(', ')]}return[raw,'']}
function defOf(w){const L=soLangs(),tr=cleanM(studyField(w,'tr')),[en,syn]=lxEnParts(w),out=[L.tr&&tr,L.en&&en,L.syn&&syn].filter(Boolean);return out.length?out.join(' · '):(tr||en||syn)}
function setSoLang(el){const L=soLangs(),k=el.dataset.l;L[k]=el.checked;if(!L.tr&&!L.en&&!L.syn){L[k]=true;el.checked=true;toast('En az bir dil açık olmalı.');return}soLangs();soChanged('lang')}
function picsFor(w){const i=studySenseIx(w);return i&&w.imgs&&w.imgs[i]?pics({...w,img:w.imgs[i],imgs:[w.imgs[i]]}):pics(w)}
function picsOf(w){return so().img?picsFor(w):''}
const hasPic=w=>!!(w.img||(w.imgs&&w.imgs.length));
// Cevabın neye göre verileceği: 'def' = kelimeyi gör, anlamı bul; 'term' = anlamı/resmi gör, kelimeyi bul
function sideFor(kind){const a=so().ans;return a==='mix'?(kind==='mc'?'def':'term'):a}
function promptHtml(w,side,label){const o=so();
 if(side==='def')return`${picsOf(w)}${label?`<small>${label}</small>`:''}<h2>${(typeof lxHW==='function'?lxHW:w=>esc(w&&w.w||''))(w)}</h2>`;
 if(o.pic&&hasPic(w))return`<small>Resimdeki kelime ne?</small>${picsFor(w)}`;
 return`${picsOf(w)}${label?`<small>${label}</small>`:''}<h2>${esc(defOf(w))}</h2>`}
const answerText=(w,side)=>side==='def'?defOf(w):w.w;
function checkTyped(typed,w,side){const a=nrm(typed);if(!a)return'no';const cands=side==='def'?[...String(w.tr||'').split(/[,;\/\n]/),...String(w.en||'').split(/[,;\/\n]/)].map(s=>nrm(s.replace(/^\s*\d+[.)]\s*/,''))).filter(Boolean):[nrm(w.w)];
 if(cands.includes(a))return'ok';if(cands.some(c=>c.length>4&&lev(a,c)===1))return'near';return'no'}
function soSummary(){const o=so();return[{mix:'Karışık',def:'Anlamı bul',term:'Kelimeyi bul'}[o.ans],(L=>[L.tr&&'🇹🇷',L.en&&'🇬🇧',L.syn&&'eş anl.'].filter(Boolean).join('+'))(soLangs()),mode==='learn'?`${{both:'Seç + Yaz',mc:'Seçmeli',wr:'Yazma'}[learnType()]} · ${learnCount()} soru`:'',o.pic?'resimden':'',o.star?'⭐ yıldızlılar':'',mode==='fc'?(conf().autoSound!==false?'Otomatik ses':'Ses kapalı'):''].filter(Boolean).join(' · ')}
const STUDY_SOUND_ICON=lxIcon('speaker','solo');
function toggleStudyAutoSound(checked){conf().autoSound=checked===undefined?conf().autoSound===false:checked;save();draw()}
function closeStudySettings(){const sh=document.getElementById('sh');if(sh){sh.innerHTML='';sh.classList.remove('study-settings-host')}D.soOpen=false}
function openStudySettings(){const sh=document.getElementById('sh');if(!sh)return;sh.classList.add('study-settings-host');sh.innerHTML=`<section class="study-settings-sheet" aria-label="Çalışma ayarları"><header><div><small>ÇALIŞMA</small><h2>Ayarlar</h2></div><button type="button" onclick="closeStudySettings()" aria-label="Ayarları kapat">✕</button></header>${soBar(pool0(),true)}</section>`}
function soBar(candidates,expanded=false){const o=so();
 if((mode==='test'&&q?.test&&q.phase==='run')||(mode==='match'&&q?.match&&q.phase==='run'))return`<div class="so-summary"><span>${soSummary()}</span></div>`;
 if(tab==='study'&&!expanded)return`<button class="study-settings-trigger" type="button" onclick="openStudySettings()" aria-label="Çalışma ayarlarını aç"><span class="study-settings-glyph">⚙</span><b>Ayarlar</b><small>${soSummary()}</small><span class="study-settings-chevron" aria-hidden="true">›</span></button>`;
 const n=candidates.filter(isStar).length;
 const choices=(key,items)=>`<select aria-label="${key==='ans'?'Cevap yönü':'Anlam dili'}" onchange="so().${key}=this.value;soChanged('${key}')">${items.map(([v,t])=>`<option value="${v}" ${o[key]===v?'selected':''}>${t}</option>`).join('')}</select>`;
 return`<details class="sob" ${expanded||D.soOpen?'open':''} ontoggle="if(this.isConnected)D.soOpen=this.open"><summary>⚙️ Çalışma ayarları <small>${soSummary()}</small></summary>
 <div class="sorow"><label>Cevap${choices('ans',[['mix','Karışık'],['def','Anlamı bul'],['term','Kelimeyi bul']])}</label><label>Sıra<select aria-label="Çalışma sırası" onchange="so().ord=this.value;soChanged('ord')">${[['imp','Önem derecesi (Anki)'],['lesson','Ders / liste sırası'],['level','Seviye (zayıf önce)'],['rnd','Karışık']].map(([v,t])=>`<option value="${v}" ${(o.ord||'imp')===v?'selected':''}>${t}</option>`).join('')}</select></label></div>
 <div class="sorow so-qtypes so-langs" role="group" aria-label="Anlamda gösterilecek diller"><span class="so-qlabel">Anlamda göster</span>${(L=>[['tr','🇹🇷 Türkçe'],['en','🇬🇧 İngilizce'],['syn',(()=>{let l='en';try{l=lang()}catch(_){}return l==='de'?'🇩🇪 Eş anlamlı':l==='ru'?'🇷🇺 Eş anlamlı':'Eş anlamlı'})()]].map(([k,t])=>`<label><input type="checkbox" data-l="${k}" ${L[k]?'checked':''} onchange="setSoLang(this)"> ${t}</label>`).join(''))(soLangs())}</div>
 ${mode==='learn'?`<div class="sorow so-qtypes" role="group" aria-label="Öğren soru türleri"><span class="so-qlabel">Soru türleri</span><label><input type="checkbox" data-q="mc" ${learnType()!=='wr'?'checked':''} onchange="setLearnTypes(this)"> Seçmeli</label><label><input type="checkbox" data-q="wr" ${learnType()!=='mc'?'checked':''} onchange="setLearnTypes(this)"> Yazma</label></div><div class="sorow"><label>Turda soru sayısı<input type="number" inputmode="numeric" min="1" max="50" aria-label="Turda soru sayısı" value="${learnCount()}" onchange="so().learnCount=Math.min(50,Math.max(1,Math.round(+this.value||7)));soChanged('learnCount')"></label></div>`:''}
 ${mode==='match'&&o.pic?`<div class="sorow"><label>Resimli kart eşleşmesi<select aria-label="Resimli kart eşleşmesi" onchange="so().picPair=this.value;soChanged('picPair')"><option value="def" ${o.picPair!=='word'?'selected':''}>Resim ↔ Anlam</option><option value="word" ${o.picPair==='word'?'selected':''}>Resim ↔ Kelime</option></select></label></div>`:''}
 <div class="so-toggles"><label><input type="checkbox" ${o.img?'checked':''} onchange="so().img=this.checked;soChanged('img')"> Resimler</label>
 <label><input type="checkbox" ${o.pic?'checked':''} onchange="so().pic=this.checked;soChanged('pic')"> Resimden sor</label>
 <label><input type="checkbox" ${o.star?'checked':''} ${n?'':'disabled'} onchange="so().star=this.checked;soChanged('star')"> ⭐ Yıldızlılar (${n})</label></div>
 ${mode==='fc'?`<label class="so-audio"><input type="checkbox" ${conf().autoSound!==false?'checked':''} onchange="toggleStudyAutoSound(this.checked)"><span>${STUDY_SOUND_ICON}</span><span><b>Kart sesini otomatik oynat</b><small>Ön ve arka yüzdeki ses ayarını uygular</small></span></label><div class="so-autoparts">${typeof lxAutoAudioHtml==='function'?lxAutoAudioHtml().split('</label>').slice(1).join('</label>'):''}</div>${typeof lxTtsTest==='function'?'<button type="button" class="lx-btn lx-btn-secondary" style="min-height:46px;width:100%" onclick="lxTtsTest()">'+lxIcon('speaker','solo')+' Ses testi</button><div id="ttst" style="font-size:13px;white-space:pre-line;line-height:1.4"></div>':''}`:''}</details>`}
function setLearnTypes(el){const box=el.closest('.so-qtypes'),mc=box.querySelector('[data-q=mc]'),wr=box.querySelector('[data-q=wr]');if(!mc.checked&&!wr.checked){el.checked=true;toast('En az bir soru türü açık olmalı.');return}so().learnType=mc.checked&&wr.checked?'both':wr.checked?'wr':'mc';soChanged('learnType')}
// v721: ayar değişince pencere KAPANMAZ; değişiklik arkada hemen uygulanır, pencere kullanıcı ✕'e basana kadar açık kalır (kaydırma konumu korunur)
function soChanged(key){const sheet=tab==='study'&&typeof document.querySelector==='function'&&document.querySelector('#sh .study-settings-sheet'),y=sheet?sheet.scrollTop:0;if(!sheet)D.soOpen=false;save();if(key==='star'||key==='learnCount'||key==='ord'||(mode==='match'&&q?.match))q=null;else if(q?.learn)q.opts=null;play();if(sheet){openStudySettings();const n=document.querySelector('#sh .study-settings-sheet');if(n)n.scrollTop=y}}
const LXIMPC=new WeakMap();// v599: önem puanı kelime başına bir kez hesaplanır (her çizimde 14 bin kez değil)
function lxOrd(list){const m=so().ord||'imp';if(m==='lesson'||m==='rnd'&&false)return list;const imp=w=>{let v=LXIMPC.get(w);if(v===undefined){v=lxImp([(w.l||'en')+':',w])+(w.cfx?0:5e7);LXIMPC.set(w,v)}return v};
 if(m==='rnd')return mix(list);const a=list.map((w,i)=>[w,i,imp(w)]);
 a.sort(m==='level'?((x,y)=>((x[0].lv||1)-(y[0].lv||1))||(x[2]-y[2])||x[1]-y[1]):((x,y)=>(x[2]-y[2])||x[1]-y[1]));return a.map(x=>x[0])}
function pool(){const l=pool0();return so().star?l.filter(isStar):l}
