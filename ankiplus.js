// ankiplus.js — v482: AnkiDroid'de olup Lexora'da eksik kalan özellikler
// Kart bilgisi, vade ayarla, unut, sil, beyaz tahta, klavye kısayolları, kardeş (anlam) kartı gömme,
// özel çalışma (limit artır / ileri tekrar / unutulanlar), deste yeniden adlandır / sil, bul ve değiştir.
(function(){
const DAYMS=864e5,BTN=['','Tekrar','Zor','İyi','Kolay'];
const fmtD=t=>t?new Date(t).toLocaleDateString('tr',{day:'2-digit',month:'short',year:'numeric'}):'—';
const typeName=t=>({0:'Yeni',1:'Öğrenme',2:'Tekrar',3:'Yeniden öğrenme'})[t]||'—';
const sheet=h=>{closeSheet();const m=document.createElement('div');m.className='rmenu2 px-sheet';m.innerHTML=`<div class="mbg" onclick="closeSheet()"></div><div class="msh px">${h}</div>`;document.body.append(m)};
const cur=()=>typeof rv!=='undefined'&&rv&&rv.k&&D.words[rv.k]?rv.k:null;

// ── Kart bilgisi ──
window.revInfo=function(k){k=k||cur();const w=k&&D.words[k];if(!w)return;const s=sc(w),log=(D.revlog||[]).filter(r=>r.k===k),first=log[0]&&log[0].t;
 const rows=log.slice(-15).reverse().map(r=>`<tr><td>${fmtD(r.t)}</td><td>${r.kn?'Biliyorum':BTN[r.e]||r.e}</td><td>${r.ni?r.ni+' g':'—'}</td><td>${Math.round((r.ms||0)/100)/10} sn</td></tr>`).join('');
 const kv=(a,b)=>`<tr><td>${a}</td><td><b>${b}</b></td></tr>`;
 sheet(`<b>Kart bilgisi · ${esc(w.w||k)}</b><table class="pxt">${kv('Eklenme',fmtD(w.addAt))}${kv('İlk çalışma',fmtD(first))}${kv('Son çalışma',fmtD(s.lr))}${kv('Sıradaki tekrar',s.t===0?'Yeni':fmtD(s.due))}${kv('Tür',typeName(s.t))}${kv('Aralık',s.ivl?s.ivl+' gün':'—')}${kv('Kolaylık',s.fac?Math.round(s.fac/10)+'%':'—')}${kv('Tekrar sayısı',s.reps||0)}${kv('Unutma',s.lapses||0)}${kv('Seviye',w.lv||1)}${kv('Deste',esc(w.deck||'Kendi kelimelerim'))}</table>${rows?`<b>Geçmiş</b><table class="pxt"><tr><td>Tarih</td><td>Cevap</td><td>Aralık</td><td>Süre</td></tr>${rows}</table>`:''}<button onclick="closeSheet()">Kapat</button>`)};

// ── Vadeyi ayarla ──
window.revDueSheet=function(){const k=cur();if(!k)return;sheet(`<b>Vadeyi ayarla</b><small>Kaç gün sonra tekrar edilsin? (0 = bugün)</small><input id="pdue" type="number" min="0" value="1" inputmode="numeric"><button onclick="revDueDo()">Uygula</button><button onclick="closeSheet()">Vazgeç</button>`)};
window.revDueDo=function(){const k=cur();if(!k)return;const n=Math.max(0,parseInt(document.getElementById('pdue').value,10)||0),w=D.words[k],s=sc(w);snap();if(s.t!==2){s.t=2;s.ivl=Math.max(1,n);s.fac=s.fac||2500;s.reps=Math.max(1,s.reps||0);delete s.step}s.due=dayStart()+n*DAY;w.due=s.due;syncLv(w);closeSheet();toast('📅 Vade: '+(n?n+' gün sonra':'bugün'));rv.ans=false;save();revShow()};

// ── Unut (yeni karta çevir) / Sil ──
window.revForget=function(){if(!cur())return;sheet(`<b>Kart unutulsun mu?</b><small>Tekrar geçmişi silinir, kart yeni kart olur.</small><button onclick="revForgetDo()">Evet, unut</button><button onclick="closeSheet()">Vazgeç</button>`)};
window.revForgetDo=function(){const k=cur();if(!k)return;const w=D.words[k];snap();w.sc={t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,step:0,pos:Date.now()};w.due=0;w.lv=1;closeSheet();toast('♻️ Kart yeni kart yapıldı');rv.ans=false;save();revShow()};
window.revDelete=function(){if(!cur())return;sheet(`<b>Kart silinsin mi?</b><small>Kelime 7 gün çöp kutusunda durur.</small><button class="pxd" onclick="revDeleteDo()">Sil</button><button onclick="closeSheet()">Vazgeç</button>`)};
window.revDeleteDo=function(){const k=cur();if(!k)return;lxTrash.words([k]);delete D.words[k];rv.undo=null;closeSheet();toast('🗑 Kart silindi');rv.ans=false;save();revShow()};

// ── Beyaz tahta ──
window.revBoard=function(){closeSheet();const f=document.querySelector('#cf')||document.getElementById('hxcard');if(!f)return;let b=document.getElementById('wb');if(b){b.remove();return}
 const r=f.getBoundingClientRect();b=document.createElement('div');b.id='wb';b.dataset.k=rv?rv.k:'';b.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:7;touch-action:none`;
 b.innerHTML=`<canvas width="${Math.round(r.width)}" height="${Math.round(r.height)}" style="width:100%;height:100%;touch-action:none"></canvas><button class="wbc" aria-label="Temizle">Temizle</button><button class="wbx" aria-label="Kapat" onclick="document.getElementById('wb').remove()">✕</button>`;document.body.append(b);
 const cv=b.querySelector('canvas'),cx=cv.getContext('2d');cx.lineWidth=4;cx.lineCap='round';cx.lineJoin='round';cx.strokeStyle='#e5484d';let on=false,lx=0,ly=0;
 const pt=e=>{const q=cv.getBoundingClientRect();return[e.clientX-q.left,e.clientY-q.top]};
 cv.onpointerdown=e=>{on=true;[lx,ly]=pt(e);cv.setPointerCapture(e.pointerId);cx.beginPath();cx.arc(lx,ly,2,0,7);cx.fillStyle='#e5484d';cx.fill()};
 cv.onpointermove=e=>{if(!on)return;const[x,y]=pt(e);cx.beginPath();cx.moveTo(lx,ly);cx.lineTo(x,y);cx.stroke();lx=x;ly=y};
 cv.onpointerup=cv.onpointercancel=()=>{on=false};b.querySelector('.wbc').onclick=()=>cx.clearRect(0,0,cv.width,cv.height)};

// ── Kardeş (aynı kelimenin diğer anlam kartları) bugün gizlensin ──
const _ans=window.answer;
window.answer=function(e){const k=typeof rv!=='undefined'&&rv&&rv.k,w=k&&D.words[k];let sib=[];
 if(w&&w.sn&&w.of&&conf().buryRel!==false){for(let n=1;n<=12;n++){const x=w.of+'#'+n,y=D.words[x];if(x!==k&&y&&y.of===w.of&&y.sn&&y.s==1)sib.push(x)}const bd=dayStart();sib.forEach(x=>{D.words[x].bury=bd});if(sib.length){const S=new Set(sib);for(const kk in memoC){const m=memoC[kk];if(kk.startsWith('cards|')&&kk.split('|')[2]==='0'&&m.v===DV)m.r=m.r.filter(x=>!S.has(x[0]))}}}
 const r=_ans.apply(this,arguments);if(sib.length&&rv&&rv.undo)rv.undo.sib=sib;return r};
const _undo=window.revUndo;
window.revUndo=function(){const u=typeof rv!=='undefined'&&rv&&rv.undo,sib=u&&u.sib;const r=_undo.apply(this,arguments);if(sib){sib.forEach(x=>{if(D.words[x])delete D.words[x].bury});DV++;save()}return r};
const _show=window.revShow;
window.revShow=function(){const r=_show.apply(this,arguments);const b=document.getElementById('wb');if(b&&(!rv||b.dataset.k!==rv.k))b.remove();return r};

// ── Klavye kısayolları (Anki ile aynı) ──
addEventListener('keydown',e=>{if(typeof rv==='undefined'||!rv||!document.body.classList.contains('reviewing'))return;if(e.ctrlKey||e.metaKey||e.altKey)return;if(/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||''))return;if(document.querySelector('.rmenu2,#ed'))return;
 const k=e.key;if(!rv.ans){if(k===' '||k==='Enter'){e.preventDefault();rv.ans=true;revShow()}else if(k==='z'&&rv.undo)revUndo();return}
 if(k.length===1&&'12345'.includes(k)){answer(+k)}else if(k===' '||k==='Enter'){e.preventDefault();answer(3)}else if(k==='z'){revUndo()}else if(k==='e'){openEditor(rv.k,()=>revShow())}else if(k==='*'){revAct('mark')}else if(k==='-'){revAct('bury')}else if(k==='@'){revAct('susp')}else if(k==='r'){replay()}else if(k==='i'){revInfo()}});

// ── Özel çalışma ──
const csLg=()=>{try{const n=String(adLS.get('last','')||adTree()[0]).replace(/^!h:/,'');return dkParse(adKey(n)).lg||lang()}catch(e){return lang()}};
window.adCustom=function(){const hx=String(adLS.get('last','')||'');if(hx.startsWith('!h:')&&window.lxHata){lxHata.custom(hx.slice(3));return}const lg=csLg();sheet(`<b>Özel çalışma · ${esc(LNAME[lg]||lg)}</b>
 <label class="pxr">Bugünkü yeni kart limitini artır<input id="cs1" type="number" min="1" value="10"><button onclick="adCustomDo('xn')">Uygula</button></label>
 <label class="pxr">Bugünkü tekrar limitini artır<input id="cs2" type="number" min="1" value="50"><button onclick="adCustomDo('xr')">Uygula</button></label>
 <label class="pxr">İleri tekrar: sonraki kaç günün kartları<input id="cs3" type="number" min="1" value="3"><button onclick="adCustomDo('ah')">Uygula</button></label>
 <label class="pxr">Unutulan kartlar: son kaç gün<input id="cs4" type="number" min="1" value="7"><button onclick="adCustomDo('fg')">Uygula</button></label>
 <button onclick="closeSheet()">Kapat</button>`)};
window.adCustomDo=function(kind){const lg=csLg(),t=today();t.xn=t.xn||{};t.xr=t.xr||{};t.ah=t.ah||{};t.fg=t.fg||{};const v=id=>Math.max(1,parseInt(document.getElementById(id).value,10)||1);
 if(kind==='xn'){const n=v('cs1');t.xn[lg]=(t.xn[lg]||0)+n;toast('➕ Bugün +'+n+' yeni kart')}
 else if(kind==='xr'){const n=v('cs2');t.xr[lg]=(t.xr[lg]||0)+n;toast('➕ Bugün +'+n+' tekrar kartı')}
 else if(kind==='ah'){const n=v('cs3');t.ah[lg]=n;toast('⏩ Sonraki '+n+' gün tekrara eklendi')}
 else{const n=v('cs4'),since=Date.now()-n*DAYMS,set=new Set();(D.revlog||[]).forEach(r=>{if(r.t>=since&&r.e===1&&r.ty===2&&r.k.startsWith(lg+':')&&D.words[r.k]&&D.words[r.k].s==1)set.add(r.k)});t.fg[lg]=[...set];toast('🔁 '+set.size+' unutulan kart eklendi')}
 DV++;save();closeSheet();if(document.querySelector('.ad'))revScreen()};

// ── Deste yeniden adlandır / sil (alt desteler) ──
const dkSplit=n=>{const i=String(n).indexOf('|');return i<0?null:{lg:n.slice(0,i),name:n.slice(i+1)}};
window.adDeckRename=function(n){const x=dkSplit(n);if(!x)return;sheet(`<b>Desteyi yeniden adlandır</b><input id="pdn" value="${esc(x.name)}"><button onclick="adDeckRenameDo('${esc(n).replace(/'/g,"\\'")}')">Kaydet</button><button onclick="closeSheet()">Vazgeç</button>`)};
window.adDeckRenameDo=function(n){const x=dkSplit(n),nn=(document.getElementById('pdn').value||'').trim();if(!x||!nn||nn===x.name){closeSheet();return}let c=0;
 for(const[k,w]of Object.entries(D.words)){if(!k.startsWith(x.lg+':'))continue;const d=w.deck||'Kendi kelimelerim';if(d===x.name)w.deck=nn,c++;else if(d.startsWith(x.name+'::'))w.deck=nn+d.slice(x.name.length),c++}
 DV++;save();closeSheet();toast('✏️ '+c+' kart yeni deste adına taşındı');revScreen()};
window.adDeckDelete=function(n){const x=dkSplit(n);if(!x)return;sheet(`<b>"${esc(x.name)}" silinsin mi?</b><small>Kelimeler silinmez, "Kendi kelimelerim" destesine taşınır.</small><button class="pxd" onclick="adDeckDeleteDo('${esc(n).replace(/'/g,"\\'")}')">Desteyi sil</button><button onclick="closeSheet()">Vazgeç</button>`)};
window.adDeckDeleteDo=function(n){const x=dkSplit(n);if(!x)return;let c=0;for(const[k,w]of Object.entries(D.words)){if(!k.startsWith(x.lg+':'))continue;const d=w.deck||'';if(d===x.name||d.startsWith(x.name+'::')){w.deck='Kendi kelimelerim';c++}}DV++;save();closeSheet();toast('🗑 Deste silindi, '+c+' kart taşındı');revScreen()};

// ── Bul ve değiştir ──
window.adFindRepl=function(){const lg=csLg();sheet(`<b>Bul ve değiştir · ${esc(LNAME[lg]||lg)}</b><small>Türkçe, İngilizce, örnek cümle ve ipucu alanlarında (Anki notları dahil).</small><input id="pfind" placeholder="Bul"><input id="prep" placeholder="Değiştir"><button onclick="adFindReplDo(false)">Kaç yerde var?</button><button id="pgo" onclick="adFindReplDo(true)" hidden>Değiştir</button><div id="pmsg"></div><button onclick="closeSheet()">Kapat</button>`)};
window.adFindReplDo=function(apply){const lg=csLg(),f=document.getElementById('pfind').value,r=document.getElementById('prep').value;if(!f){document.getElementById('pmsg').textContent='Aranacak metni yaz.';return}let cards=0,hits=0;const rep=s=>{if(typeof s!=='string'||!s.includes(f))return s;hits+=s.split(f).length-1;return s.split(f).join(r)};
 for(const[k,w]of Object.entries(D.words)){if(!k.startsWith(lg+':')||w.of)continue;const h0=hits;['tr','en','ex','extr','hint'].forEach(a=>{const v=rep(w[a]);if(apply&&v!==w[a])w[a]=v});if(w.note&&Array.isArray(w.note.f)){const nf=w.note.f.map(rep);if(apply)w.note={...w.note,f:nf}}if(hits>h0){cards++;if(apply)w.amod=Date.now()}}
 if(apply){DV++;save();closeSheet();toast('✏️ '+hits+' yerde değişti ('+cards+' kart)')}else{document.getElementById('pmsg').textContent=hits?hits+' yerde, '+cards+' kartta bulundu.':'Bulunamadı.';document.getElementById('pgo').hidden=!hits}};
})();
