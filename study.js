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
function soSummary(){const o=so();return[{mix:'Karışık',def:'Anlamı bul',term:'Kelimeyi bul'}[o.ans],{tr:'🇹🇷',en:'🇬🇧',both:'🇹🇷+🇬🇧'}[o.lang],mode==='learn'?`${{both:'Seç + Yaz',mc:'Seçmeli',wr:'Yazma'}[learnType()]} · ${learnCount()} soru`:'',o.pic?'resimden':'',o.star?'⭐ yıldızlılar':''].filter(Boolean).join(' · ')}
function soBar(candidates){const o=so(),n=candidates.filter(isStar).length;
 if((mode==='test'&&q?.test&&q.phase==='run')||(mode==='match'&&q?.match&&q.phase==='run'))return`<div class="so-summary">⚙️ ${soSummary()} <small>Ayarlara sonraki turda dön</small></div>`;
 const choices=(key,items)=>`<select aria-label="${key==='ans'?'Cevap yönü':'Anlam dili'}" onchange="so().${key}=this.value;soChanged('${key}')">${items.map(([v,t])=>`<option value="${v}" ${o[key]===v?'selected':''}>${t}</option>`).join('')}</select>`;
 return`<details class="sob" ${D.soOpen?'open':''} ontoggle="if(this.isConnected)D.soOpen=this.open"><summary>⚙️ Çalışma ayarları <small>${soSummary()}</small></summary>
 <div class="sorow"><label>Cevap${choices('ans',[['mix','Karışık'],['def','Anlamı bul'],['term','Kelimeyi bul']])}</label><label>Anlam${choices('lang',[['tr','🇹🇷 Türkçe'],['en','🇬🇧 İngilizce'],['both','İkisi']])}</label></div>
 ${mode==='learn'?`<div class="sorow"><label>Soru türü<select aria-label="Öğren soru türü" onchange="so().learnType=this.value;soChanged('learnType')"><option value="both" ${learnType()==='both'?'selected':''}>Seçmeli → Yazma</option><option value="mc" ${learnType()==='mc'?'selected':''}>Yalnız seçmeli</option><option value="wr" ${learnType()==='wr'?'selected':''}>Yalnız yazma</option></select></label><label>Turda soru sayısı<input type="number" inputmode="numeric" min="1" max="50" aria-label="Turda soru sayısı" value="${learnCount()}" onchange="so().learnCount=Math.min(50,Math.max(1,Math.round(+this.value||7)));soChanged('learnCount')"></label></div>`:''}
 <div class="so-toggles"><label><input type="checkbox" ${o.img?'checked':''} onchange="so().img=this.checked;soChanged('img')"> Resimler</label>
 <label><input type="checkbox" ${o.pic?'checked':''} onchange="so().pic=this.checked;soChanged('pic')"> Resimden sor</label>
 <label><input type="checkbox" ${o.star?'checked':''} ${n?'':'disabled'} onchange="so().star=this.checked;soChanged('star')"> ⭐ Yıldızlılar (${n})</label></div></details>`}
function soChanged(key){D.soOpen=false;save();if(key==='star'||key==='learnCount'||(mode==='match'&&q?.match))q=null;else if(q?.learn)q.opts=null;play()}
function pool(){const l=pool0();return so().star?l.filter(isStar):l}
