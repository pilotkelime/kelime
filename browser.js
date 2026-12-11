// Kart tarayıcısı (Anki "Göz at"): arama, filtre, sıralama, toplu işlem.
// Arama: düz metin + is:new|learn|review|due|suspended  deck:Ad  tag:etiket
let br={q:'',f:'all',sort:'add',sel:new Set(),lim:100};
const ST=['Yeni','Öğrenme','Tekrar','Yeniden öğrenme'];
function brCards(){const now=Date.now(),eod=dayStart(now)+DAY,toks=br.q.trim().split(/\s+/).filter(Boolean),txt=[],cond=[];
 for(const t of toks){const m=t.match(/^(is|deck|tag|flag):(.+)$/i);if(m)cond.push([m[1].toLowerCase(),m[2].toLowerCase()]);else txt.push(norm(t))}
 if(br.f!=='all')cond.push(['is',br.f]);
 const lg0=lang()+':';let list=Object.entries(D.words).filter(([k,w])=>k.startsWith(lg0)&&isCard(w)).map(([k,w])=>({k,w,s:sc(w)}));
 list=list.filter(({k,w,s})=>{for(const[c,v]of cond){
   if(c==='is'){if(v==='suspended'?!w.susp:w.susp)return false;if(v==='new'&&s.t!==0)return false;if(v==='learn'&&!(s.t===1||s.t===3))return false;if(v==='review'&&s.t!==2)return false;if(v==='due'&&!(s.t!==0&&s.due<eod))return false;if(v==='leech'&&!(/(^|\s)leech(\s|$)/.test(w.tags||'')||(s.lapses||0)>=8))return false;if(v==='marked'&&!/(^|\s)marked(\s|$)/.test(w.tags||''))return false;if(v==='flagged'&&!w.flag)return false;if(v==='buried'&&w.bury!==dayStart())return false}
   if(c==='flag'&&(w.flag||0)!==+v)return false;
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
function browseScreen(v){const list=brCards(),shown=list.slice(0,br.lim),selN=[...br.sel].filter(k=>D.words[k]).length;
 v.innerHTML=`<div class="phead"><button onclick="go('rev')" title="Desteler">←</button><b>🔎 Kart tarayıcısı</b></div>
 <input id="bq" placeholder="Ara: kelime, anlam, etiket… (is:due deck:Deste tag:C1)" value="${esc(br.q)}">
 <div class="chips2">${[['all','Tümü'],['new','Yeni'],['learn','Öğrenme'],['review','Tekrar'],['due','Bugün'],['suspended','Askıda'],['flagged','🚩 Bayraklı'],['marked','⭐ İşaretli'],['buried','🪦 Gömülü'],['leech','Sülük']].map(([k,n])=>`<button class="${br.f==k?'on':''}" onclick="br.f='${k}';br.lim=100;draw()">${n}</button>`).join('')}</div>
 <div class="row"><select id="bs" onchange="br.sort=this.value;draw()">${[['add','Eklenme sırası'],['az','A → Z'],['due','Vade'],['ivl','Aralık (uzun önce)'],['ease','Kolaylık (zor önce)'],['lapse','Unutma sayısı']].map(([k,n])=>`<option value="${k}" ${br.sort==k?'selected':''}>${n}</option>`).join('')}</select></div>
 <div class="bhead"><label><input type="checkbox" id="ball" ${selN&&selN>=shown.length?'checked':''}> ${list.length} kart</label><span>${selN?selN+' seçili':''}</span></div>
 ${selN?`<div class="bulk"><button onclick="bulk('susp')">⏸ Askıya al</button><button onclick="bulk('unsusp')">▶ Askıdan çıkar</button><button onclick="bulk('deck')">📁 Deste</button><button onclick="bulk('ai')">✨ ${aiName()}</button><button onclick="bulk('flag')">🚩 Bayrak</button><button onclick="bulk('tag')">🏷 Etiket</button><button onclick="bulk('reset')">↺ Sıfırla</button><button onclick="bulk('del')">🗑 Sil</button></div><div id="bm2"></div>`:''}
 <div class="blist">${shown.map(({k,w,s})=>`<div class="brow ${w.susp?'susp':''}" data-k="${esc(k)}"><input type="checkbox" ${br.sel.has(k)?'checked':''}><div class="bi">${w.flag?`<i class="fdot" style="background:${FLAGS[w.flag][1]}"></i>`:''}${/(^|\s)marked(\s|$)/.test(w.tags||'')?'⭐ ':''}<b>${esc(w.w)}</b> <small>${esc((w.tr||'').split('\n')[0].slice(0,40))}</small><small class="bd">${esc((w.deck||'Kendi kelimelerim').split('::').pop())} · ${w.susp?'⏸ askıda':ST[s.t]}${s.t===0?'':' · '+dueTxt(s)}${s.ivl?' · '+s.ivl+'g':''}${s.lapses?' · '+s.lapses+'×':''}</small></div><span class="lvc l${w.lv||1}">${w.lv||1}</span></div>`).join('')}</div>
 ${list.length>shown.length?`<button onclick="br.lim+=200;draw()">Daha fazla göster (${list.length-shown.length})</button>`:''}`;
 const q=$('#bq');let t;q.oninput=()=>{clearTimeout(t);t=setTimeout(()=>{br.q=q.value;br.lim=100;const p=q.selectionStart;draw();const n=$('#bq');n.focus();n.setSelectionRange(p,p)},300)};
 $('#ball').onchange=e=>{shown.forEach(({k})=>e.target.checked?br.sel.add(k):br.sel.delete(k));draw()};
 v.querySelectorAll('.brow').forEach(r=>{const k=r.dataset.k;r.querySelector('input').onclick=e=>{e.stopPropagation();e.target.checked?br.sel.add(k):br.sel.delete(k);draw()};r.onclick=()=>openEditor(k,()=>draw())})}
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
 if(a==='del')conf2(`<b>${ks.length} kart silinsin mi?</b> Kelimeler havuzdan çıkar.`,()=>{ks.forEach(k=>delete D.words[k]);br.sel.clear();done(ks.length+' kart silindi')})}

function bulkFlag(i){const ks=[...br.sel].filter(k=>D.words[k]);ks.forEach(k=>D.words[k].flag=i);save();toast(i?ks.length+' karta bayrak':'Bayraklar kaldırıldı');draw()}
