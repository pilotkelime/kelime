// Quizlet çalışma ayarları: cevap yönü, anlam dili, resimler, resimden sorma, yalnızca yıldızlılar.
function so(){return D.so=D.so||{ans:'mix',lang:'tr',img:true,pic:false,star:false}}
const isStar=w=>/(^|\s)marked(\s|$)/.test(w&&w.tags||'');
function starTog(k){const w=D.words[k];if(!w)return;togTag(w,'marked');save();draw()}
const starBtn=k=>k?`<button class="star" title="Yıldızla" onclick="starTog('${esc(k)}')">${isStar(D.words[k])?'⭐':'☆'}</button>`:'';
const cleanM=s=>String(s||'').split('\n')[0].split(' / ')[0].replace(/^\s*\d+[.)]\s*/,'').trim();
function defOf(w){const o=so(),tr=cleanM(w.tr),en=cleanM(w.en);return o.lang=='en'?(en||tr):o.lang=='both'?[tr,en].filter(Boolean).join(' · '):(tr||en)}
function picsOf(w){return so().img?pics(w):''}
const hasPic=w=>!!(w.img||(w.imgs&&w.imgs.length));
// Cevabın neye göre verileceği: 'def' = kelimeyi gör, anlamı bul; 'term' = anlamı/resmi gör, kelimeyi bul
function sideFor(kind){const a=so().ans;return a==='mix'?(kind==='mc'?'def':'term'):a}
function promptHtml(w,side,label){const o=so();
 if(side==='def')return`<small>${label||'Kelime'}</small><h2>${esc(w.w)}</h2>${picsOf(w)}`;
 if(o.pic&&hasPic(w))return`<small>Resimdeki kelime ne?</small>${pics(w)}`;
 return`<small>${label||'Anlam'}</small><h2>${esc(defOf(w))}</h2>${so().lang!=='en'&&w.en&&w.tr&&so().lang!=='both'?`<small>🇬🇧 ${esc(cleanM(w.en))}</small>`:''}${picsOf(w)}`}
const answerText=(w,side)=>side==='def'?defOf(w):w.w;
function checkTyped(typed,w,side){const a=nrm(typed);if(!a)return'no';const cands=side==='def'?[...String(w.tr||'').split(/[,;\/\n]/),...String(w.en||'').split(/[,;\/\n]/)].map(s=>nrm(s.replace(/^\s*\d+[.)]\s*/,''))).filter(Boolean):[nrm(w.w)];
 if(cands.includes(a))return'ok';if(cands.some(c=>c.length>4&&lev(a,c)===1))return'near';return'no'}
function soSummary(){const o=so();return[{mix:'Karışık',def:'Anlamı bul',term:'Kelimeyi bul'}[o.ans],{tr:'🇹🇷',en:'🇬🇧',both:'🇹🇷+🇬🇧'}[o.lang],o.pic?'resimden':'',o.star?'⭐ yıldızlılar':''].filter(Boolean).join(' · ')}
function soBar(){const o=so(),n=(typeof pool0==='function'?pool0():[]).filter(isStar).length,ch=(k,v,t)=>`<button class="${o[k]===v?'on':''}" onclick="so().${k}=${JSON.stringify(v).replace(/"/g,"'")};soChanged()">${t}</button>`;
 return`<details class="sob" ${D.soOpen?'open':''} ontoggle="D.soOpen=this.open"><summary>⚙️ Çalışma ayarları <small>${soSummary()}</small></summary>
 <div class="sorow"><span>Cevap</span>${ch('ans','mix','Karışık')}${ch('ans','def','Anlamı bul')}${ch('ans','term','Kelimeyi bul')}</div>
 <div class="sorow"><span>Anlam</span>${ch('lang','tr','🇹🇷 Türkçe')}${ch('lang','en','🇬🇧 İngilizce')}${ch('lang','both','İkisi')}</div>
 <label class="auto"><input type="checkbox" ${o.img?'checked':''} onchange="so().img=this.checked;soChanged()"> Resimleri göster</label>
 <label class="auto"><input type="checkbox" ${o.pic?'checked':''} onchange="so().pic=this.checked;soChanged()"> Resimden sor (kelimeyi bulurken anlamı gizle)</label>
 <label class="auto"><input type="checkbox" ${o.star?'checked':''} onchange="so().star=this.checked;soChanged()"> ⭐ Yalnızca yıldızlılar (${n})</label></details>`}
function soChanged(){D.soOpen=true;save();q=null;if(typeof onlyKeys!=='undefined')onlyKeys=null;draw()}
function pool(){const l=pool0();return so().star?l.filter(isStar):l}
