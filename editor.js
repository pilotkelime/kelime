// Kart düzenleyici (Anki "Düzenle"): not alanları, biçimlendirme, resim ekleme, etiket, deste, önizleme.
const safeIn=h=>String(h||'').replace(/<script[\s\S]*?<\/script>/gi,'').replace(/\son(\w+)=/gi,' data-on$1=');
const safeOut=h=>String(h||'').replace(/\sdata-on(\w+)=/gi,' on$1=');
function noteOf(w){const[m,f]=fieldsOf(w);let mid=w.note&&w.note.mid;
 // v743: kartın not türü silinmiş/eksikse (mid var ama D.models'ta yok) standart türe düşülür; yoksa dışa aktarma 'flds' hatasıyla durur
 if(mid&&!(D.models&&D.models[mid]&&D.models[mid].flds))mid=null;
 if(!mid){mid=Object.keys(D.models||{}).find(id=>D.models[id]===m);if(!mid){D.models=D.models||{};if(!D.models.builtin)D.models.builtin={name:BUILTIN.name,flds:BUILTIN.flds,tmpls:[{name:'Kart 1',qfmt:BUILTIN.qfmt,afmt:BUILTIN.afmt}],css:BUILTIN.css};mid='builtin'}}
 const mm=D.models[mid];return{mid,m:mm,f:mm.flds.map(n=>f[n]||'')}}
async function edHtml(h){h=safeIn(h);const names=[...new Set([...h.matchAll(/<img[^>]+src=["']([^"']+)["']/g)].map(x=>x[1]))];
 for(const n of names){if(/^(data:|https?:|blob:)/.test(n))continue;const u=await imgData(n);if(u)h=h.split(`src="${n}"`).join(`src="${u}" data-name="${esc(n)}"`)}return h}
function edBack(el){const c=el.cloneNode(true);c.querySelectorAll('img[data-name]').forEach(i=>{i.setAttribute('src',i.dataset.name);i.removeAttribute('data-name')});
 c.querySelectorAll('[style=""]').forEach(e=>e.removeAttribute('style'));return safeOut(c.innerHTML.replace(/&nbsp;/g,' ').trim())}
let ed=null;
async function openEditor(k,after){const w=D.words[k];if(!w)return;const n=noteOf(w);ed={k,after,mid:n.mid,html:{}};
 const decks=deckList(),cur=w.deck||'Kendi kelimelerim';
 const box=document.createElement('div');box.id='ed';box.className='ed';document.body.append(box);document.body.classList.add('editing');
 box.innerHTML=`<div class="rtop"><button type="button" class="lx-std-x" onclick="closeEditor()" aria-label="Kapat">✕</button><span class="rdn">✏️ Kartı düzenle</span><button onclick="previewCard()" title="Önizle">👁</button><button onclick="saveEditor()" title="Kaydet">✔</button></div>
 <div class="edb"><div class="tb"><button onmousedown="event.preventDefault()" onclick="document.execCommand('bold')"><b>B</b></button><button onmousedown="event.preventDefault()" onclick="document.execCommand('italic')"><i>I</i></button><button onmousedown="event.preventDefault()" onclick="document.execCommand('underline')"><u>U</u></button><button onmousedown="event.preventDefault()" onclick="document.execCommand('removeFormat')">⌫ Biçim</button><small>${esc(n.m.name||'')}</small></div><div class="row"><button onclick="edAI(false)">✨ ${aiName()} ile doldur</button><button onclick="edAI(true)">🖼 Resim üret</button></div><div id="edai"></div>
 ${n.m.flds.map((name,i)=>`<div class="fld"><div class="fh"><b>${esc(name)}</b><span><button onclick="addImg(${i})">🖼 Resim</button><button onclick="toggleHtml(${i})">&lt;/&gt;</button></span></div><div class="fe" id="fe${i}" contenteditable="true"></div><textarea class="fhtml" id="fh${i}" rows="4" style="display:none"></textarea></div>`).join('')}
 ${typeof LX_ART_RE!=='undefined'&&LX_ART_RE[w.l]?(()=>{const cur0=String(w.ar||'').trim()==='-'?'-':(lxArticle(w.l,w)||'');return`<div class="fld ed-art"><div class="fh"><b>Artikel (cinsiyet)</b></div><div class="row" id="edart" data-v="${cur0}">${[['der','der'],['die','die'],['das','das'],['-','yok']].map(([k,n])=>`<button type="button" class="${cur0===k?'on':''}" data-a="${k}" onclick="edArt('${k}')">${n}</button>`).join('')}</div></div>`})():''}
 <label>Etiketler<input id="etag" value="${esc(w.tags||'')}" placeholder="boşlukla ayır"></label>
 <label>Deste<select id="edeck">${[...new Set([cur,...decks])].map(d=>`<option ${d===cur?'selected':''}>${esc(d)}</option>`).join('')}<option value="+">➕ Yeni deste…</option></select></label><input id="edeckn" placeholder="Deste adı (alt deste için :: kullan)" style="display:none">
 <div class="row"><button onclick="resetCard()">↺ Yeni karta çevir</button><button onclick="delCard()">🗑 Kartı sil</button></div><div id="edm"></div>
 <div class="row"><button class="known" onclick="saveEditor()">Kaydet</button></div></div><input type="file" id="eimg" accept="image/*" style="display:none">`;
 $('#edeck').onchange=e=>{$('#edeckn').style.display=e.target.value==='+'?'':'none'};
 for(let i=0;i<n.f.length;i++)$('#fe'+i).innerHTML=await edHtml(n.f[i])}
function fieldVal(i){const h=$('#fh'+i);return h.style.display!=='none'?h.value:edBack($('#fe'+i))}
async function toggleHtml(i){const e=$('#fe'+i),h=$('#fh'+i);if(h.style.display==='none'){h.value=edBack(e);h.style.display='';e.style.display='none'}else{e.innerHTML=await edHtml(h.value);h.style.display='none';e.style.display=''}}
function shrink(file){return new Promise((ok,no)=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const s=Math.min(1,1024/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?ok(b):no(new Error('Resim işlenemedi')),'image/jpeg',.85)};img.onerror=()=>no(new Error('Resim açılamadı'));img.src=u})}
function addImg(i){const inp=$('#eimg');inp.value='';inp.onchange=async()=>{const f=inp.files[0];if(!f)return;try{const b=await shrink(f),name='img-'+Date.now()+'.jpg';await putImgs([[name,b]]);const u=await imgData(name),e=$('#fe'+i);
 if($('#fh'+i).style.display!=='none')$('#fh'+i).value+=`<img src="${name}">`;else e.insertAdjacentHTML('beforeend',`<img src="${u}" data-name="${name}">`)}catch(x){$('#edm').textContent=x.message}};inp.click()}
const strip=h=>{const d=document.createElement('div');d.innerHTML=safeIn(h);d.querySelectorAll('span[style*="display:none"],span[style*="display: none"]').forEach(s=>s.remove());d.querySelectorAll('br').forEach(b=>b.replaceWith('\n'));d.querySelectorAll('div,p').forEach(e=>e.append('\n'));return d.textContent.replace(/[ \t]+/g,' ').replace(/\n+/g,'\n').trim()};
function collectEditor(){const w=D.words[ed.k],m=D.models[ed.mid],f=m.flds.map((_,i)=>fieldVal(i));return{w,m,f}}
// v636: Almanca artikel (cinsiyet) düzeltme: der/die/das/yok; Kelime alanında yanlış artikel varsa o da düzeltilir
function edArt(k){const r=$('#edart');if(!r)return;r.dataset.v=k;r.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.a===k))}
async function saveEditor(){const uk=ed.k,ub=window.lxUed?lxUed.senses(uk):null;const{w,m,f}=collectEditor(),get=n=>{const i=m.flds.indexOf(n);return i<0?null:f[i]};
 try{const r=$('#edart');if(r&&r.dataset.v){const k=r.dataset.v,ki=m.flds.indexOf('Kelime'),re=LX_ART_RE[w.l];if(k==='-'){w.ar='-';if(ki>=0&&re)f[ki]=String(f[ki]).replace(/^(\s*(?:<[^>]*>)*\s*)(der|die|das)\s+/i,'$1')}else{const bare=String(w.w||'').replace(re,'').trim(),old=String(w.ar||'').trim();w.ar=re.test(old)?old.replace(/^(der|die|das)(\s)/i,k+'$2'):(k+' '+bare+(old&&old!=='-'?' · '+old:''));if(ki>=0&&re&&/^(\s*(?:<[^>]*>)*\s*)(der|die|das)\s+/i.test(f[ki]))f[ki]=String(f[ki]).replace(/^(\s*(?:<[^>]*>)*\s*)(der|die|das)(\s+)/i,'$1'+k+'$3')}}}catch(_){}
 w.amod=Date.now();w.note={mid:ed.mid,f,ord:w.note&&w.note.ord||0};w.tags=$('#etag').value.trim();let d=$('#edeck').value;if(d==='+')d=$('#edeckn').value.trim()||'Kendi kelimelerim';w.deck=d==='Kendi kelimelerim'&&!w.deck?undefined:d;
 if(get('Türkçe')!=null)w.tr=strip(get('Türkçe'));if(get('İngilizce')!=null)w.en=strip(get('İngilizce'));
 if(get('Cümle')!=null){const c=document.createElement('div');c.innerHTML=safeIn(get('Cümle'));const hid=[...c.querySelectorAll('span[style*="display:none"],span[style*="display: none"]')].map(s=>s.textContent.trim()).join(' ');w.ex=strip(get('Cümle'));if(hid)w.extr=hid}
 if(get('Resim')!=null){const ims=[...get('Resim').matchAll(/<img[^>]+src=["']([^"']+)["']/g)].map(x=>x[1]);w.imgs=ims;w.img=ims[0]||''}
 try{if(ub&&typeof lxTextRev==='function')lxUed.mark(uk,ub,'kartı düzenledi')}catch(_){}save();toast('Kart kaydedildi');closeEditor(true)}
function closeEditor(saved){const b=$('#ed');if(b)b.remove();document.body.classList.remove('editing');const a=ed&&ed.after;ed=null;if(a)a(saved);else draw()}
async function previewCard(){const{w,m,f}=collectEditor(),tmp={...w,note:{mid:ed.mid,f,ord:w.note&&w.note.ord||0}};
 const p=document.createElement('div');p.className='pv';p.innerHTML=`<div class="rtop"><button onclick="this.closest('.pv').remove()">←</button><span class="rdn">Önizleme</span><button id="pvf">Ön</button><button id="pvb">Arka</button></div><iframe id="pvi" sandbox="allow-scripts" title="Önizleme"></iframe>`;document.body.append(p);
 const show=async a=>{$('#pvi').srcdoc=await cardHtml(tmp,a,false,true)};$('#pvf').onclick=()=>show(false);$('#pvb').onclick=()=>show(true);show(true)}
function resetCard(){$('#edm').innerHTML=`<div class="box">Kartın tekrar geçmişi silinip yeni kart yapılsın mı?<div class="row"><button onclick="const w=D.words[ed.k];w.sc={t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,step:0,pos:Date.now()};save();$('#edm').textContent='Kart yeni karta çevrildi.'">Evet</button><button onclick="$('#edm').textContent=''">Vazgeç</button></div></div>`}
function delCard(){$('#edm').innerHTML=`<div class="box"><b>Kart silinsin mi?</b> Kelime de havuzdan çıkar (metinde yeniden mavi görünür).<div class="row"><button onclick="lxTrash.words([ed.k]);delete D.words[ed.k];save();closeEditor(true)">Sil</button><button onclick="$('#edm').textContent=''">Vazgeç</button></div></div>`}

const keyOf=w=>Object.keys(D.words).find(k=>D.words[k]===w);

async function edAI(img){const m=$('#edai'),k=ed.k,after=ed.after;if(img?!aiCfg().key:!aiReady()){m.innerHTML=`<div class="box">Önce ⚙️ Ayarlar'dan ${img?'Gemini':'yapay zekâ'} anahtarını gir.</div>`;return}
 m.innerHTML=`<div class="box">${img?'🖼 Resim üretiliyor… (10-30 sn)':'✨ Dolduruluyor…'}</div>`;
 try{if(img)await aiImage(k);else{const w=D.words[k],r=await aiJson(cardPrompt(w.w,w.ex||'',k.slice(0,2)));aiApply(k,r)}$('#ed').remove();document.body.classList.remove('editing');ed=null;openEditor(k,after);toast(img?'Resim eklendi':'Alanlar dolduruldu')}
 catch(e){m.innerHTML=`<div class="box">Hata: ${esc(e.message)}</div>`}}
