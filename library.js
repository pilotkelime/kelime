// LingQ düzeni: dil seçimi, kurslar, dersler, sayfalı okuma, kaldığın yer.
const uid=p=>p+Math.random().toString(36).slice(2,9);
const FLAG={en:'🇬🇧',de:'🇩🇪'},LNAME={en:'İngilizce',de:'Almanca'};
function lang(){return D.lang||(D.lang='en')}
function ensureCourses(){let ch=false;if(!D.courses){D.courses=[];ch=true}
 D.texts.forEach(t=>{if(!t.id){t.id=uid('t');ch=true}if(!t.c||!D.courses.find(c=>c.id===t.c)){const n=t.cover?'Anki desteleri':t.keys?'Kelime listeleri':'Derslerim';let c=D.courses.find(c=>c.l==t.l&&c.n==n);if(!c){c={id:uid('c'),l:t.l,n,at:Date.now()};D.courses.push(c)}t.c=c.id;ch=true}});
 const nc=D.courses.filter(c=>D.texts.some(t=>t.c===c.id));if(nc.length!==D.courses.length){D.courses=nc;ch=true}
 if(ch)save()}
const courseOf=id=>D.courses.find(c=>c.id===id);
const lessonsOf=id=>D.texts.map((t,i)=>[t,i]).filter(([t])=>t.c===id);
function lessonStats(t){const u=[...new Set(words(t).map(w=>t.l+':'+w.toLowerCase()))],n=u.length||1;let kn=0,nw=0,lq=0;
 for(const k of u){const w=D.words[k];if(!w||w.s==0)nw++;else if(w.s==1)lq++;else kn++}return{u:u.length,known:Math.round(100*kn/n),neu:Math.round(100*nw/n),lq}}
function grad(i){return`linear-gradient(135deg,hsl(${i*67+200} 55% 30%),hsl(${i*67+240} 55% 42%))`}

const ytId=t=>{const m=(t&&t.yt||'').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);return m?m[1]:''};
function thumbOf(t){if(t.cover)return t.cover;const y=ytId(t);return y?`https://i.ytimg.com/vi/${y}/mqdefault.jpg`:''}
function coverOf(c){if(c.cover)return c.cover;for(const[t]of lessonsOf(c.id)){const u=thumbOf(t);if(u)return u}return''}
function lcard(t,i){const s=lessonStats(t),cv=thumbOf(t);return`<button class="lcard" onclick="openL(${i})"><div class="lcv" style="background:${grad(i)}">${cv?`<img data-img="${esc(cv)}" alt="">`:`<span>${FLAG[t.l]}</span>`}${t.yt?'<i class="vbadge">🎬</i>':''}${t.done?'<i class="dbadge">✓</i>':''}</div><b>${esc(t.n||t.t.slice(0,40))}</b><small><i class="nw">●</i> %${s.neu} yeni · ${s.u} kelime</small></button>`}
function libScreen(v){ensureCourses();const l=lang(),all=Object.entries(D.words).filter(([k])=>k.startsWith(l+':')).map(x=>x[1]),k=counts(),kn=all.filter(w=>w.s==2).length;
 const last=D.last&&D.texts.find(t=>t.id===D.last&&t.l===l),cs=D.courses.filter(c=>c.l===l),dk=dkey(),cn=coins(dk,l),g=cgoal(),due=k.n+k.l+k.r;
 const recent=D.texts.map((t,i)=>[t,i]).filter(([t])=>t.l===l&&t!==last).slice(-12).reverse();
 v.innerHTML=`<div class="lqtop"><div class="lsw">${['en','de'].map(x=>`<button class="${x==l?'on':''}" onclick="D.lang='${x}';save();draw()">${FLAG[x]}<span>${LNAME[x]}</span></button>`).join('')}</div><span class="tpill" title="Seri" onclick="tab='stats';draw()">🔥 ${streak(l)}</span><span class="tpill" title="Bilinen kelime" onclick="go('dict')">✓ ${kn.toLocaleString('tr')}</span><button class="gear" title="Ayarlar" onclick="tab='settings';draw()">⚙️</button></div>
 <div class="dgoal" onclick="tab='stats';draw()"><div class="dgt"><b>🪙 ${cn} / ${g}</b><small>bugünkü hedef</small><span>${cn>=g?'🎉 Tamam!':Math.max(0,g-cn)+' coin kaldı'}</span></div><div class="dgb"><i style="width:${Math.min(100,100*cn/g)}%"></i></div>
 <div class="dgs"><span>⏱ ${fmtMin(dayVal(dk,'rt',l))}</span><span>🎧 ${fmtMin(dayVal(dk,'lt',l))}</span><span>🆕 ${dayVal(dk,'lq',l)}</span><span>🔁 ${dayVal(dk,'rev',l)}</span></div></div>
 ${due?`<button class="duebar" onclick="go('rev')"><span>🔁 <b>${due}</b> kart tekrar bekliyor</span><span>Tekrara başla ›</span></button>`:''}
 ${backupNag()}
 ${last?(()=>{const i=D.texts.indexOf(last),pg=pagesOf(last).length,cv=thumbOf(last),c=courseOf(last.c),p=Math.round(100*((last.pg||0)+1)/pg);return`<div class="sec"><h3>Kaldığın yerden devam et</h3></div><button class="hcont" onclick="openL(${i})"><div class="hcv" style="background:${grad(i)}">${cv?`<img data-img="${esc(cv)}" alt="">`:`<span>${FLAG[l]}</span>`}<span class="play">▶</span></div><div class="hci"><small>${esc(c?c.n:'')}</small><b>${esc(last.n||'Ders')}</b><div class="bar"><i style="width:${p}%"></i></div><small>Sayfa ${(last.pg||0)+1} / ${pg} · %${lessonStats(last).neu} yeni kelime</small></div></button>`})():''}
 <div class="sec"><h3>Kurslarım <small>${cs.length}</small></h3><button onclick="addTo('')">➕ Ders ekle</button></div>
 ${cs.length?`<div class="shelf">${cs.map((c,i)=>{const ls=lessonsOf(c.id),cv=coverOf(c),kn=ls.length?Math.round(ls.reduce((a,[t])=>a+lessonStats(t).known,0)/ls.length):0,dn=ls.filter(([t])=>t.done).length;
  return`<button class="ccard" onclick="openC('${c.id}')"><div class="ccv" style="background:${grad(i)}">${cv?`<img data-img="${esc(cv)}" alt="">`:`<span>${FLAG[l]}</span>`}<i class="cnt">${ls.length} ders</i></div><b>${esc(c.n)}</b><small>${dn}/${ls.length} bitti · %${kn} bilinen</small><div class="bar"><i style="width:${ls.length?100*dn/ls.length:0}%"></i></div></button>`}).join('')}</div>`:`<div class="box">Henüz ${LNAME[l]} kursun yok. <b>➕ Ders ekle</b> ile başla.</div>`}
 ${recent.length?`<div class="sec"><h3>Son eklenen dersler</h3></div><div class="shelf">${recent.map(([t,i])=>lcard(t,i)).join('')}</div>`:''}`;fill()}
function openC(id){D.curCourse=id;tab='course';draw()}
function courseScreen(v){ensureCourses();const c=courseOf(D.curCourse);if(!c){go('lib');return}const ls=lessonsOf(c.id),cv=coverOf(c),st=ls.map(([t])=>lessonStats(t)),nw=st.reduce((a,x)=>a+x.u,0),kn=st.length?Math.round(st.reduce((a,x)=>a+x.known,0)/st.length):0,dn=ls.filter(([t])=>t.done).length;
 const nx=ls.find(([t])=>!t.done);
 v.innerHTML=`<div class="cban" style="background:${grad(D.courses.indexOf(c))}">${cv?`<img data-img="${esc(cv)}" alt="">`:''}<div class="cbo"><button class="cbk" onclick="go('lib')" title="Kütüphane">←</button><button class="cbk cbm" onclick="cMenu()" title="Kurs işlemleri">⋯</button>
 <div class="cbt"><small>${FLAG[c.l]} ${LNAME[c.l]} kursu</small><b>${esc(c.n)}</b><span>${ls.length} ders · ${nw.toLocaleString('tr')} kelime · %${kn} bilinen · ${dn}/${ls.length} bitti</span></div></div></div>
 <div id="cm"></div>${nx?`<button class="brb cnext" onclick="openL(${nx[1]})">▶ ${ls[0][0]===nx[0]&&!nx[0].pg?'Kursa başla':'Sıradaki ders'}: ${esc(nx[0].n||'Ders')}</button>`:''}
 <div class="lgrid">${ls.map(([t,i],n)=>{const s=st[n],pg=pagesOf(t).length,tv=thumbOf(t);return`<div class="lrow2${t.done?' done':''}" onclick="openL(${i})"><div class="lth" style="background:${grad(n)}">${tv?`<img data-img="${esc(tv)}" alt="">`:`<span>${n+1}</span>`}${t.yt?'<i class="vbadge">🎬</i>':''}${t.done?'<i class="dbadge">✓</i>':''}</div>
  <div class="li"><b>${esc(t.n||t.t.slice(0,40))}</b><small><i class="nw">●</i> %${s.neu} yeni · ${s.lq} LingQ · ${s.u} kelime · ${pg} sayfa</small><div class="bar3"><i class="k" style="width:${s.known}%"></i><i class="q" style="width:${100-s.known-s.neu}%"></i></div></div>
  <button class="lmore" onclick="event.stopPropagation();delL(${i})" title="Sil">✕</button></div>`}).join('')||'<div class="box">Bu kursta ders yok.</div>'}</div>`;fill()}
function cMenu(){const m=document.createElement('div');m.id='sh2';m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh"><b>${esc(courseOf(D.curCourse).n)}</b><button onclick="this.closest('#sh2').remove();addTo(D.curCourse)">➕ Bu kursa ders ekle</button><button onclick="this.closest('#sh2').remove();renameC()">✏️ Adını değiştir</button><button onclick="this.closest('#sh2').remove();delC()">🗑 Kursu sil</button><button onclick="this.closest('#sh2').remove()">Kapat</button></div>`;document.body.append(m)}
function renameC(){const c=courseOf(D.curCourse);$('#cm').innerHTML=`<div class="box"><input id="cn2" value="${esc(c.n)}"><div class="row"><button onclick="courseOf(D.curCourse).n=$('#cn2').value.trim()||'Kurs';save();draw()">Kaydet</button><button onclick="draw()">Vazgeç</button></div></div>`}
function delC(){const ls=lessonsOf(D.curCourse);$('#cm').innerHTML=`<div class="box"><b>Kursu sil?</b> ${ls.length} ders de silinir. Kelimeler ve Anki ilerlemen kalır.<div class="row"><button onclick="D.texts=D.texts.filter(t=>t.c!==D.curCourse);D.courses=D.courses.filter(c=>c.id!==D.curCourse);save();go('lib')">Sil</button><button onclick="draw()">Vazgeç</button></div></div>`}
function delL(i){const t=D.texts[i];if(!t)return;t.id=t.id||uid('t');const id=t.id,old=document.getElementById('sh2');if(old)old.remove();const m=document.createElement('div');m.id='sh2';
 m.innerHTML=`<div class="mbg"></div><div class="msh"><b>"${esc(t.n||'Ders')}" silinsin mi?</b><small>Sadece dersin metni silinir. Kelimelerin, seviyeleri, Anki kartların ve tekrar geçmişin olduğu gibi kalır.</small><button class="brb" id="dy" style="background:#e5484d;color:#fff;border:0">🗑 Sil</button><button id="dn">Vazgeç</button></div>`;document.body.append(m);
 const close=()=>m.remove();m.querySelector('.mbg').onclick=close;$('#dn').onclick=close;$('#dy').onclick=()=>{close();const j=D.texts.findIndex(x=>x.id===id);if(j<0)return;const n=D.texts[j].n||'Ders';const cid=D.texts[j].c;D.texts.splice(j,1);if(cur>=D.texts.length)cur=0;if(D.last===id)D.last=null;const empty=cid&&!D.texts.some(x=>x.c===cid);if(empty){const cn=(courseOf(cid)||{}).n||'Kurs';D.courses=D.courses.filter(c=>c.id!==cid);save();go('lib');toast(`🗑 "${n}" silindi · kurs boş kaldığı için "${cn}" da kaldırıldı · kelimeler duruyor`)}else{save();draw();toast(`🗑 "${n}" silindi · kelimeler duruyor`)}}}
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
function rdHead(x){const c=courseOf(x.c);let p=0;try{p=mode==='sent'?((x.si||0)+1)/sentsOf(x).length:((x.pg||0)+1)/pagesOf(x).length}catch(e){}
 return`<div class="vlhead lq5"><div class="vtop"><button class="vx" onclick="rdStop();openC('${x.c}')" title="Dersten çık">←</button><div class="vprog"><i style="width:${Math.round(100*p)}%"></i></div><button class="vcoin" onclick="rdStop();tab='stats';draw()" title="Bugünkü coin">🪙<b>${coins(dkey(),x.l)}</b></button></div><div class="rdt">${c?esc(c.n)+' · ':''}<b>${esc(x.n||'Ders')}</b></div></div>`}
function rdBar(x){return`<div class="vctl"><button class="vpl" id="rdpl" onclick="rdToggle()">▶</button><button onclick="rdSkip(-1)" title="Önceki cümle">⏮</button><button id="rdspd" onclick="rdSpeed()">${D.rspd||1}x</button><span class="vsp"></span><button onclick="rdModeMenu()" title="Okuma modu">${mode==='sent'?'🗨':'📄'}</button><button onclick="lqWords()" title="Bu dersin kelimeleri">🃏</button><button onclick="rdMenu()" title="Ayarlar">⚙️</button></div>`}
function readPage(x){const ps=pagesOf(x);x.pg=Math.min(x.pg||0,ps.length-1);const[a,b]=ps[x.pg],last=x.pg===ps.length-1;D.last=x.id;
 const ss=sentsOf(x).filter(([s,e])=>e>a&&s<b);
 $('#p').innerHTML=`<div class="rd2" id="txt">${ss.map(([s0,e0],j)=>`<span class="ss" data-j="${j}">${tokHtml(x.t.slice(Math.max(s0,a),Math.min(e0,b)).trim(),x.l)}</span>${/\n\s*\n/.test(x.t.slice(e0,(ss[j+1]||[e0])[0]+1))?'<br><br>':' '}`).join('')}</div>
 <div class="pgnav"><button ${x.pg?'':'disabled'} onclick="turn(-1)">◀</button><span>Sayfa ${x.pg+1} / ${ps.length}</span><button ${last?'disabled':''} onclick="turn(1)">▶</button></div>
 <button class="vfin" onclick="blueKnown(${last})">${last?'Dersi Bitir':'Sayfayı tamamla →'}</button><small class="sub" style="display:block;text-align:center;margin-bottom:90px">${last?'Dersi Bitir':'Sayfayı tamamla'}: sayfadaki mavi (yeni) kelimeler bilinen olur. Sayfayı kaydırarak da çevirebilirsin.</small><div id="pm"></div>`;
 const box=$('#txt');markPhrases(box,x.l);box.onclick=e=>{const s=e.target.closest('.w');if(s){rdStop();cardAt(s,box,x.t,x.l)}};
 let sx=null,sy=null;box.ontouchstart=e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY};box.ontouchend=e=>{if(sx==null)return;const d=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;sx=null;if(Math.abs(d)>70&&Math.abs(d)>Math.abs(dy)*1.5){if(d<0&&!last)turn(1);else if(d>0&&x.pg)turn(-1)}};save()}
// Sesli okuma (telefonun sesi): sayfadaki cümleleri sırayla okur, okunan cümle vurgulanır
let rdOn=false,rdJ=0;
function rdStop(){if(rdOn){rdOn=false;try{speechSynthesis.cancel()}catch(e){}}const b=$('#rdpl');if(b)b.textContent='▶';document.querySelectorAll('#txt .ss.on').forEach(e=>e.classList.remove('on'))}
function rdToggle(){if(rdOn){rdStop();return}if(mode==='sent'){sayS(D.rspd||1);return}rdOn=true;const b=$('#rdpl');if(b)b.textContent='⏸';rdSay()}
function rdSay(){const x=D.texts[cur],sp=[...document.querySelectorAll('#txt .ss')];if(!rdOn||!x)return;if(rdJ>=sp.length){rdJ=0;rdStop();return}
 sp.forEach((e,j)=>e.classList.toggle('on',j===rdJ));sp[rdJ].scrollIntoView({block:'center',behavior:'smooth'});
 try{const u=new SpeechSynthesisUtterance(sp[rdJ].textContent);u.lang=x.l==='de'?'de-DE':'en-US';u.rate=D.rspd||1;u.onend=()=>{if(!rdOn)return;rdJ++;rdSay()};speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){rdStop()}}
function rdSkip(d){if(mode==='sent'){sGo(d);return}const n=document.querySelectorAll('#txt .ss').length;rdJ=Math.max(0,Math.min(n-1,rdJ+d));if(rdOn){try{speechSynthesis.cancel()}catch(e){}setTimeout(rdSay,80)}else document.querySelectorAll('#txt .ss').forEach((e,j)=>e.classList.toggle('on',j===rdJ))}
function rdSpeed(){const L=[1,0.75,0.5,1.25,1.5],i=L.indexOf(D.rspd||1);D.rspd=L[(i+1)%L.length];save();const b=$('#rdspd');if(b)b.textContent=D.rspd+'x'}
function rdModeMenu(){const old=document.getElementById('vmm');if(old){old.remove();return}const m=document.createElement('div');m.id='vmm';
 m.innerHTML=[['read','📄','Sayfa Modu'],['sent','🗨','Cümle Modu']].map(([k,i,n])=>`<button class="${mode===k?'on':''}" onclick="document.getElementById('vmm').remove();setMode('${k}')"><span>${i}</span>${n}</button>`).join('')+(D.texts[cur]&&D.texts[cur].yt?`<button onclick="document.getElementById('vmm').remove();openL(${cur})"><span>🎬</span>Video ile izle</button>`:'');document.body.append(m);
 setTimeout(()=>addEventListener('click',function h(e){if(!m.contains(e.target)){m.remove();removeEventListener('click',h,true)}},true),0)}
function rdMenu(){const x=D.texts[cur],m=document.createElement('div');m.id='sh2';
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh"><b>${esc(x.n||'Ders')}</b><small>Yazı boyutu</small><div class="row">${[1,2,3,4].map(n=>`<button class="${(D.fs||1)==n?'on':''}" onclick="D.fs=${n};save();this.closest('#sh2').remove();draw()" style="font-size:${12+n*3}px">Aa</button>`).join('')}</div>
 <small>Bu dersin kelimelerini çalış</small><div class="row">${[['fc','🃏 Kart'],['match','🧩 Eşleştir'],['test','✅ Test'],['write','✍️ Yaz'],['learn','🎓 Öğren']].map(([k,n])=>`<button onclick="this.closest('#sh2').remove();setMode('${k}')">${n}</button>`).join('')}</div>
 ${x.yt?`<button onclick="this.closest('#sh2').remove();openL(${cur})">🎬 Video ile izle</button>`:''}<label class="auto"><input type="checkbox" ${D.autoSay?'checked':''} onchange="D.autoSay=this.checked;save()"> Cümle modunda cümleyi otomatik oku</label><button onclick="this.closest('#sh2').remove()">Kapat</button></div>`;document.body.append(m)}
function lqWords(){const x=D.texts[cur];if(!x)return;const seen=new Set(),rows=[];const sents=sentsOf(x);for(const[a,b]of sents){const st=x.t.slice(a,b);for(const t of(st.match(/[\p{L}'’-]+/gu)||[])){const k=x.l+':'+t.toLowerCase();if(seen.has(k))continue;seen.add(k);const w=D.words[k];if(w&&w.s==1)rows.push([t,lvW(w),st])}}
 const m=document.createElement('div');m.id='sh2';m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh"><b>🃏 Bu dersteki kelimelerin (${rows.length})</b>${rows.length?`<div class="vlq">${rows.map(([t,w],j)=>`<button data-j="${j}"><span class="lvc l${w.lv||1}">${w.lv||1}</span><b>${esc(t)}</b><small>${esc(cleanM(w.tr)||cleanM(w.en)||'')}</small></button>`).join('')}</div>`:'<small>Bu derste henüz seviye verdiğin kelime yok.</small>'}<button onclick="this.closest('#sh2').remove()">Kapat</button></div>`;
 document.body.append(m);m.querySelectorAll('.vlq button').forEach(b=>b.onclick=()=>{const[t,,s]=rows[+b.dataset.j];m.remove();rdStop();card(t,s,x.l)})}
function turn(d){const x=D.texts[cur];x.pg=(x.pg||0)+d;rdJ=0;save();draw();scrollTo(0,0)}
function blueKnown(last){const x=D.texts[cur];let n=0;document.querySelectorAll('#txt .w.s0').forEach(s=>{const k=x.l+':'+s.textContent.toLowerCase();if(!D.words[k]||D.words[k].s==0){D.words[k]={...(D.words[k]||{}),w:D.words[k]&&D.words[k].w||s.textContent,s:2};n++}});
 logAct('kn',n);logAct('rd',document.querySelectorAll('#txt .w').length);if(last){x.done=true;save();lessonDone(n)}else{x.pg=(x.pg||0)+1;save();draw();scrollTo(0,0);toast(n+' kelime biliniyor oldu')}}
function lessonDone(n){const x=D.texts[cur],ls=lessonsOf(x.c),i=ls.findIndex(([t])=>t===x),nx=ls[i+1],st=lessonStats(x),dk=dkey();rdStop();
 $('#p').innerHTML=`<div class="fin2"><div style="font-size:54px">🎉</div><h2>Ders tamamlandı!</h2><div class="cbig">🪙 ${coins(dk,x.l)}</div><small>bugünkü coin · hedef ${cgoal()} · 🔥 ${streak(x.l)} gün seri</small>
 <div class="stats dk sgrid"><div><b>${n}</b><small>yeni bilinen</small></div><div><b>${st.lq}</b><small>LingQ</small></div><div><b>%${st.known}</b><small>bilinen</small></div><div><b>${st.u}</b><small>farklı kelime</small></div><div><b>${fmtMin(dayVal(dk,'rt',x.l))}</b><small>bugün okuma</small></div><div><b>${fmtMin(dayVal(dk,'lt',x.l))}</b><small>bugün dinleme</small></div></div></div>
 ${nx?`<button class="vfin" onclick="openL(${nx[1]})">▶ Sonraki ders: ${esc(nx[0].n||'')}</button>`:''}${st.lq?`<button onclick="setMode('fc')">🃏 Bu dersin kelimelerini çalış</button>`:''}<button onclick="openC('${x.c}')">← Kursa dön</button><div style="height:90px"></div>`;scrollTo(0,0)}
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2200)}
function lessonHead(x){const c=courseOf(x.c);return`<div class="phead"><button onclick="openC('${x.c}')" title="Kurs">←</button><div class="pt"><small>${c?esc(c.n):''}</small><b>${esc(x.n||'Ders')}</b></div>${x.yt?`<button class="aa" title="Videoyla izle" onclick="openL(${D.texts.indexOf(x)})">🎬</button>`:''}${mode==='read'||mode==='sent'?`<button class="aa" title="Yazı boyutu" onclick="D.fs=((D.fs||1)%4)+1;save();draw()">Aa<sup>${D.fs||1}</sup></button>`:''}</div>`}

// Cümle modu (LingQ): cümle cümle okuma, çeviri, sesli okuma
const snCache={};
function sentsOf(t){const key=t.id+':'+t.t.length;if(snCache[key])return snCache[key];const out=[],re=/[^.!?\n]*(?:[.!?]+["'”’)]*|\n+|$)[ \t]*/g;let m;
 while((m=re.exec(t.t))&&m[0]){if(/[\p{L}]/u.test(m[0]))out.push([m.index,m.index+m[0].length]);if(re.lastIndex>=t.t.length)break}
 if(!out.length)out.push([0,t.t.length]);return snCache[key]=out}
function pageOfPos(t,pos){const ps=pagesOf(t);const i=ps.findIndex(([a,b])=>pos>=a&&pos<b);return i<0?0:i}
function sentMode(x){const ss=sentsOf(x);if(x.si==null){const[a]=pagesOf(x)[x.pg||0];x.si=Math.max(0,ss.findIndex(([s,e])=>e>a))}x.si=Math.min(x.si,ss.length-1);const[a,b]=ss[x.si],tr=(x.trs||{})[x.si],st=x.t.slice(a,b).trim();D.last=x.id;
 const seen=new Set(),lw=[];for(const t of(st.match(/[\p{L}'’-]+/gu)||[])){const kk=x.l+':'+t.toLowerCase();if(seen.has(kk))continue;seen.add(kk);const w=D.words[kk];if(w&&w.s==1)lw.push([t,lvW(w)])}
 $('#p').innerHTML=`<small style="opacity:.55">Cümle ${x.si+1} / ${ss.length}</small><div class="sent2" id="txt">${tokHtml(st,x.l)}</div>
 <div class="vsb"><button class="${x.showTr?'on':''}" onclick="showTr()" title="Çeviri">文A</button><button onclick="sayS(D.rspd||1)" title="Dinle">🔊</button><button onclick="sayS(.7)" title="Yavaş dinle">🐢</button></div>
 <div class="str" id="trb" style="font-style:italic;opacity:.75;font-size:19px;${x.showTr&&tr?'':'display:none'}">${tr?esc(tr):''}</div>
 ${lw.length?`<div class="vsw">${lw.map(([t,w])=>`<div class="vswr" data-t="${esc(t)}"><span class="lvc l${w.lv||1}">${w.lv||1}</span><div><b>${esc(t)}</b><small>${esc(cleanM(w.tr)||cleanM(w.en)||'')}</small></div><button class="vsay" onclick="event.stopPropagation();speak('${esc(t).replace(/'/g,"\\'")}','${x.l}')">🔊</button></div>`).join('')}</div>`:''}
 <div class="pgnav"><button ${x.si?'':'disabled'} onclick="sGo(-1)">◀</button><span>kaydırarak da geçebilirsin</span><button ${x.si<ss.length-1?'':'disabled'} onclick="sGo(1)">▶</button></div>
 <button class="vfin" onclick="sKnown()">${x.si<ss.length-1?'✓ Bildim · Sonraki cümle':'Dersi Bitir'}</button><small class="sub" style="display:block;text-align:center;margin-bottom:90px">Cümledeki mavi kelimeler bilinen olur.</small>`;
 markPhrases($('#txt'),x.l);const box=$('#txt');box.onclick=e=>{const s=e.target.closest('.w');if(s)cardAt(s,box,x.t,x.l)};document.querySelectorAll('#p .vswr').forEach(r=>r.onclick=()=>card(r.dataset.t,st,x.l));
 let sx=null;$('#p').ontouchstart=e=>{sx=e.touches[0].clientX};$('#p').ontouchend=e=>{if(sx==null)return;const d=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>70)sGo(d<0?1:-1)};
 if(x.showTr&&!tr)showTr(true);if(D.autoSay&&!x._said){x._said=1;sayS(D.rspd||1)}save()}
function sentText(x){const[a,b]=sentsOf(x)[x.si];return x.t.slice(a,b).trim()}
function sayS(rate){const x=D.texts[cur];speak(sentText(x),x.l,rate)}
async function showTr(keep){const x=D.texts[cur],b=$('#trb');if(!keep&&x.showTr&&b.style.display!=='none'){x.showTr=false;b.style.display='none';save();return}
 x.showTr=true;b.style.display='';x.trs=x.trs||{};if(x.trs[x.si]){b.textContent=x.trs[x.si];return}b.textContent='Çevriliyor…';const si=x.si;
 try{const r=await toTr(sentText(x),x.l);if(!r[0])throw 0;x.trs[si]=r[0];save();if(x.si===si&&b.isConnected)b.textContent=r[0]}catch(e){if(b.isConnected)b.innerHTML=`Çeviri alınamadı. <a href="https://translate.google.com/?sl=${x.l}&tl=tr&text=${encodeURIComponent(sentText(x))}" target="_blank">Google Çeviri'de aç</a>`}}
function sGo(d){const x=D.texts[cur],n=sentsOf(x).length;x.si=Math.max(0,Math.min(n-1,(x.si||0)+d));x._said=0;x.pg=pageOfPos(x,sentsOf(x)[x.si][0]);speechSynthesis&&speechSynthesis.cancel();save();draw()}
function sKnown(){const x=D.texts[cur];let n=0;document.querySelectorAll('#txt .w.s0').forEach(s=>{const k=x.l+':'+s.textContent.toLowerCase();if(!D.words[k]||D.words[k].s==0){D.words[k]={...(D.words[k]||{}),w:D.words[k]&&D.words[k].w||s.textContent,s:2};n++}});
 logAct('kn',n);logAct('rd',document.querySelectorAll('#txt .w').length);if(x.si>=sentsOf(x).length-1){x.done=true;save();lessonDone(n)}else{save();if(n)toast(n+' kelime biliniyor oldu');sGo(1)}}

// Video ders (LingQ gibi): üstte YouTube + video üstü altyazı (EN/TR), altta Kaydırma ya da Cümle modu
let vlTimer=null,vlIdx=-1,vlUser=0;
function vlWords(t,l){return tokHtml(t,l)}
const mmss=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const VCC={off:'Altyazı kapalı',en:'EN',tr:'TR',both:'EN+TR'};
function vlessonScreen(v){vlPg=-1;const x=D.texts[cur];if(!x){go('lib');return}const c=courseOf(x.c),i=cur,mode=D.vlMode||'scroll',cc=D.vcc||'en';
 const ncue=(x.cues||[]).length||1,cn=coins(dkey(),x.l);
 v.innerHTML=`<div class="vlhead lq5"><div class="vtop"><button class="vx" onclick="vlStop();openC('${x.c}')" title="Dersten çık">←</button><div class="vprog"><i id="vprog" style="width:${Math.max(0,100*(vlIdx+1)/ncue)}%"></i></div><button class="vcoin" onclick="vlStop();tab='stats';draw()" title="Bugünkü coin">🪙<b id="vcoin">${cn}</b></button></div>
 <div class="vlplayer" id="vlbox"><div id="vlp"></div><div class="vcc" id="vcc"></div><div class="vside"><button class="vpl" id="vpl" onclick="vlToggle()">▶</button><button onclick="vlBack(5)" title="5 sn geri">⟲<small>5</small></button><button id="vspd" onclick="vlSpeed()">${(D.vspd||1)}x</button><button onclick="vlLingqs()" title="Bu dersin kelimeleri">🃏</button><button onclick="vlMenu()" title="Görünüm ve ayarlar">⚙️</button></div><div class="vtl"><i id="vtl"></i></div><div class="vfs" id="vfs"><button onclick="vfsTap(event,vlCC)" id="vccf">💬 ${VCC[cc]}</button><button onclick="vfsTap(event,()=>vlFull(false))">✕ Küçült</button></div></div></div>
 <div class="vctl"><button class="vpl" id="vpl2" onclick="vlToggle()">▶</button><button onclick="vlBack(5)" title="5 sn geri">⟲<small>5</small></button><button id="vspd2" onclick="vlSpeed()">${(D.vspd||1)}x</button><span class="vsp"></span><button onclick="vlModeMenu(this)" title="Okuma modu">${{scroll:'📜',page:'📄',sent:'🗨'}[mode]}</button><button onclick="vlLingqs()" title="Bu dersin kelimeleri">🃏</button><button onclick="vlMenu()" title="Ayarlar">⚙️</button><button onclick="vlMini()" title="Videoyu küçült / büyüt">${D.vmini?'⌄':'⌃'}</button><div class="vtl"><i id="vtl2"></i></div></div>

 ${mode==='scroll'?`<div class="vls" id="vls">${(x.cues||[]).map((q,j)=>`<div class="vs" data-i="${j}"><span class="vt">${vlWords(q.t,x.l)}</span>${q.tr?`<div class="str"${D.vtr?'':' hidden'}>${esc(q.tr)}</div>`:''}</div>`).join('')}</div><button class="vfin" onclick="vlFinish()">${x.done?'✓ Ders bitti · Kursa dön':'Dersi Bitir'}</button><small class="sub" style="display:block;text-align:center;margin-bottom:90px">Dersi Bitir: kalan mavi (yeni) kelimeler bilinen olur.</small>`
 :mode==='page'?`<div class="vpage" id="vpage"></div><div class="vnav"><button onclick="vlPage(-1)">◀ Sayfa</button><button class="known" onclick="vlDonePage()">✓ Sayfa bitti</button><button onclick="vlPage(1)">Sayfa ▶</button></div><small class="sub">✓ Sayfa bitti: sayfadaki mavi (yeni) kelimeleri bilinen yapar, sonraki sayfaya geçer.</small>`
 :`<div class="vsent" id="vsent"></div><div class="vnav"><button onclick="vlGo(-1)">◀</button><button onclick="vlGo(0)">⟳ Tekrar</button><button onclick="vlGo(1)">▶</button><button class="known" onclick="vlBlueKnown($('#vsent'));vlGo(1)">✓ Bildim ▶</button></div><small class="sub">✓ Bildim: cümledeki mavi kelimeler bilinen olur.</small>`}`;
 if(mode==='scroll'){markPhrases($('#vls'),x.l);$('#vls').onclick=e=>{const s=e.target.closest('.w'),row=e.target.closest('.vs');if(!row)return;const q=x.cues[+row.dataset.i];
  if(s){vlPause();cardAt(s,row.querySelector('.vt'),q.t,x.l);return}vlSeek(+row.dataset.i)};addEventListener('touchmove',vlTouch,{passive:true})}
 else if(mode==='page'){$('#vpage').onclick=e=>{const s=e.target.closest('.w'),row=e.target.closest('.vps');if(!row)return;const q=x.cues[+row.dataset.i];if(s){vlPause();cardAt(s,row,q.t,x.l);return}vlSeek(+row.dataset.i)};vlPageShow(Math.max(0,vlIdx))}
 else{$('#vsent').onclick=e=>{const s=e.target.closest('.w');const q=x.cues[Math.max(0,vlIdx)];if(s&&q){vlPause();cardAt(s,$('#vsent .vt'),q.t,x.l);return}const tr=$('#vsent .str');if(tr)tr.hidden=!tr.hidden};vlSentShow(Math.max(0,vlIdx))}
 const m=(x.yt||'').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);if(!m)return;
 vlWake(true);ytApi().then(()=>{if(tab!=='vlesson')return;const cz=x.cues||[],endT=cz.length?(cz[cz.length-1].b||cz[cz.length-1].a):0,start=vlIdx>0&&x.cues[vlIdx]?Math.floor(x.cues[vlIdx].a):(x.vt>3&&(!endT||x.vt<endT-3)?Math.floor(x.vt):0);let resumed=0;yp=new YT.Player('vlp',{videoId:m[1],playerVars:{playsinline:1,rel:0,modestbranding:1,cc_load_policy:0,iv_load_policy:3,start},events:{onStateChange:ev=>{if(!resumed&&ev.data===1){resumed=1;try{if(start>3&&yp.getCurrentTime()<start-3)yp.seekTo(start,true)}catch(_){}}}}});if(start>3)setTimeout(()=>toast(`▶ Kaldığın yer: ${mmss(start)} · oynatınca buradan devam eder`),600);clearInterval(vlTimer);
  vlTimer=setInterval(()=>{if(tab!=='vlesson'){vlStop();return}let t=0;try{t=yp.getCurrentTime()||0}catch(_){return}if(t>1&&Math.abs(t-(x.vt||0))>=5){x.vt=t;clearTimeout(saveT);saveT=setTimeout(flush,400)}const cs=x.cues||[];let k=-1;for(let j=0;j<cs.length;j++){if(cs[j].a<=t+0.05)k=j;else break}
   if(k!==vlIdx){const pk=vlIdx;if(D.vloop&&pk>=0&&k===pk+1&&cs[pk]&&!window._vlLoopSkip){try{yp.seekTo(cs[pk].a,true)}catch(_){}return}window._vlLoopSkip=0;vlIdx=k;vlShowAny(k);vlCap();const pr=$('#vprog');if(pr)pr.style.width=(100*(k+1)/cs.length)+'%'}
   try{const st=yp.getPlayerState(),pb=0;['#vpl','#vpl2'].forEach(q=>{const b=$(q);if(b)b.textContent=st===1||st===3?'⏸':'▶'});const du=yp.getDuration()||0;['#vtl','#vtl2'].forEach(q=>{const tl=$(q);if(tl&&du)tl.style.width=(100*t/du)+'%'})}catch(_){}
   if(D.vlMode==='sent'&&window.vlStopAt!=null&&t>=window.vlStopAt){window.vlStopAt=null;vlPause()}},200)});vlCap()}
function vlMini(){D.vmini=!D.vmini;save();document.body.classList.toggle('vmini',!!D.vmini);const b=document.querySelector('.vctl button[title^="Videoyu"]');if(b)b.textContent=D.vmini?'⌄':'⌃'}
function vlModeMenu(btn){const old=document.getElementById('vmm');if(old){old.remove();return}const m=document.createElement('div');m.id='vmm';const cur0=D.vlMode||'scroll';
 m.innerHTML=[['page','📄','Sayfa Modu'],['sent','🗨','Cümle Modu'],['scroll','📜','Kaydırma Modu']].map(([k,i,n])=>`<button class="${cur0===k?'on':''}" onclick="document.getElementById('vmm').remove();vlSetMode('${k}')"><span>${i}</span>${n}</button>`).join('');document.body.append(m);
 setTimeout(()=>addEventListener('click',function h(e){if(!m.contains(e.target)){m.remove();removeEventListener('click',h,true)}},true),0)}
function vlToggle(){try{const st=yp.getPlayerState();if(st===1||st===3)yp.pauseVideo();else{yp.playVideo();try{yp.setPlaybackRate(D.vspd||1)}catch(_){}}}catch(_){}}
function vlBack(n){try{window._vlLoopSkip=1;yp.seekTo(Math.max(0,(yp.getCurrentTime()||0)-n),true)}catch(_){}}
function vlSpeed(){const L=[1,0.75,0.5,1.25,1.5],i=L.indexOf(D.vspd||1);D.vspd=L[(i+1)%L.length];save();['#vspd','#vspd2'].forEach(q=>{const b=$(q);if(b)b.textContent=D.vspd+'x'});try{yp.setPlaybackRate(D.vspd)}catch(_){}}
function vlFinish(){const x=D.texts[cur];if(!x)return;const n=vlBlueKnown($('#vls')||$('#vpage')||$('#vsent'));if(n)logAct('kn',n,x.l);x.done=true;save();vlStop();toast(n?`🎉 Ders bitti · ${n} kelime bilinen oldu`:'🎉 Ders bitti');openC(x.c)}
function vlMenu(){const x=D.texts[cur],mode=D.vlMode||'scroll',cc=D.vcc||'en',m=document.createElement('div');m.id='sh2';
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh"><b>${esc(x.n||'Ders')}</b><small>Görünüm</small><div class="row">${[['scroll','📜 Kaydır'],['page','📄 Sayfa'],['sent','🗨 Cümle']].map(([k,n])=>`<button class="${mode===k?'on':''}" onclick="this.closest('#sh2').remove();vlSetMode('${k}')">${n}</button>`).join('')}</div>
 <small>Video altyazısı</small><div class="row">${Object.keys(VCC).map(k=>`<button class="${cc===k?'on':''}" onclick="D.vcc='${k}';save();vlCap();this.closest('#sh2').remove()">${VCC[k]}</button>`).join('')}</div>
 <button onclick="D.vtr=!D.vtr;save();document.querySelectorAll('#vls .str').forEach(e=>e.hidden=!D.vtr);this.closest('#sh2').remove()">${D.vtr?'🇹🇷 Metindeki çeviriyi gizle':'🇹🇷 Metinde çeviriyi göster'}</button>
 <button onclick="vlUser=vlUser===Infinity?0:Infinity;toast(vlUser===Infinity?'Otomatik kaydırma kapalı':'Video ile birlikte kayar');this.closest('#sh2').remove()">⇣ Otomatik kaydırma: ${vlUser===Infinity?'kapalı':'açık'}</button>
 <button onclick="D.vloop=!D.vloop;save();toast(D.vloop?'🔁 Cümle tekrarı açık':'Cümle tekrarı kapalı');this.closest('#sh2').remove()">🔁 Cümleyi tekrarla: ${D.vloop?'açık':'kapalı'}</button><button onclick="this.closest('#sh2').remove();vlFull(true)">⛶ Tam ekran</button><button onclick="this.closest('#sh2').remove();vlOpenYT()">▶ YouTube uygulamasında aç (ekran kapalı dinleme)</button><button onclick="this.closest('#sh2').remove();vlStop();openL(${cur},true)">📖 Metin olarak oku</button><button onclick="this.closest('#sh2').remove()">Kapat</button></div>`;document.body.append(m)}
function vlLingqs(){const x=D.texts[cur];if(!x)return;const seen=new Set(),rows=[];for(const q of x.cues||[])for(const t of(q.t.match(/[\p{L}'’-]+/gu)||[])){const k=x.l+':'+t.toLowerCase();if(seen.has(k))continue;seen.add(k);const w=D.words[k];if(w&&w.s==1)rows.push([t,lvW(w),q.t])}
 const m=document.createElement('div');m.id='sh2';m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh"><b>🃏 Bu dersteki kelimelerin (${rows.length})</b>${rows.length?`<div class="vlq">${rows.map(([t,w,s],j)=>`<button data-j="${j}"><span class="lvc l${w.lv||1}">${w.lv||1}</span><b>${esc(t)}</b><small>${esc(cleanM(w.tr)||cleanM(w.en)||'')}</small></button>`).join('')}</div>`:'<small>Bu derste henüz seviye verdiğin kelime yok.</small>'}<button onclick="this.closest('#sh2').remove()">Kapat</button></div>`;
 document.body.append(m);m.querySelectorAll('.vlq button').forEach(b=>b.onclick=()=>{const[t,,s]=rows[+b.dataset.j];m.remove();vlPause();card(t,s,x.l)})}
function vlSetMode(m){D.vlMode=m;save();vlStop(true);draw()}
function vlCC(){const ks=Object.keys(VCC),i=ks.indexOf(D.vcc||'en');D.vcc=ks[(i+1)%ks.length];save();['#vccb','#vccf'].forEach(q=>{const b=$(q);if(b)b.textContent='💬 '+VCC[D.vcc]});vlCap()}
function vlCap(){const el=$('#vcc'),x=D.texts[cur];if(!el||!x)return;const q=(x.cues||[])[vlIdx],cc=D.vcc||'en';if(!q||cc==='off'){el.innerHTML='';return}
 el.innerHTML=(cc!=='tr'?`<div>${esc(q.t)}</div>`:'')+(cc!=='en'&&q.tr?`<div class="vtrc">${esc(q.tr)}</div>`:'')}
function vlPause(){try{yp&&yp.pauseVideo&&yp.pauseVideo()}catch(_){}}
function vlSeek(j){const x=D.texts[cur],q=x&&x.cues[j];if(!q)return;try{yp.seekTo(q.a,true);yp.playVideo()}catch(_){}vlIdx=j;vlShowAny(j,true);vlCap()}
function vlGo(d){const x=D.texts[cur];const j=Math.min((x.cues||[]).length-1,Math.max(0,(vlIdx<0?0:vlIdx)+d));const q=x.cues[j];window.vlStopAt=q?q.z:null;vlSeek(j)}
function vlSentShow(k){const box=$('#vsent'),x=D.texts[cur];if(!box||!x)return;const q=(x.cues||[])[Math.max(0,k)];if(!q){box.innerHTML='';return}
 const seen=new Set(),lw=[];for(const t of(q.t.match(/[\p{L}'’-]+/gu)||[])){const kk=x.l+':'+t.toLowerCase();if(seen.has(kk))continue;seen.add(kk);const w=D.words[kk];if(w&&w.s==1)lw.push([t,lvW(w)])}
 box.innerHTML=`<div class="vsn">${Math.max(0,k)+1} / ${x.cues.length} · ${mmss(q.a)}</div><div class="vt">${vlWords(q.t,x.l)}</div><div class="vsb"><button class="${D.vtr?'on':''}" onclick="event.stopPropagation();D.vtr=!D.vtr;save();this.classList.toggle('on',D.vtr);const t=document.querySelector('#vsent .str');if(t)t.hidden=!D.vtr" title="Çeviri">文A</button><button onclick="event.stopPropagation();vlGo(0)" title="Cümleyi tekrar oynat">⟳</button></div>${q.tr?`<div class="str"${D.vtr?'':' hidden'}>${esc(q.tr)}</div>`:''}
 ${lw.length?`<div class="vsw">${lw.map(([t,w])=>`<div class="vswr" data-t="${esc(t)}"><span class="lvc l${w.lv||1}">${w.lv||1}</span><div><b>${esc(t)}</b><small>${esc(cleanM(w.tr)||cleanM(w.en)||'')}</small></div><button class="vsay" data-t="${esc(t)}" onclick="event.stopPropagation();speak(this.dataset.t,'${x.l}')">🔊</button></div>`).join('')}</div>`:''}`;markPhrases(box,x.l);
 box.querySelectorAll('.vswr').forEach(r=>r.onclick=e=>{e.stopPropagation();vlPause();card(r.dataset.t,q.t,x.l)})}
function vlTouch(){if(tab==='vlesson'&&$('#vlfol')&&$('#vlfol').classList.contains('on'))vlUser=Date.now()}
function vlMark(k,force){document.querySelectorAll('#vls .vs.on').forEach(e=>e.classList.remove('on'));const r=document.querySelector(`#vls .vs[data-i="${k}"]`);if(!r)return;r.classList.add('on');
 if(force||Date.now()-vlUser>4000){const hh=(document.querySelector('.vlhead')||{}).offsetHeight||0,y=r.getBoundingClientRect().top+scrollY-hh-8;scrollTo({top:y,behavior:'smooth'})}}
function vlStop(keep){vlWake(false);clearInterval(vlTimer);vlTimer=null;removeEventListener('touchmove',vlTouch);try{yp&&yp.pauseVideo&&yp.pauseVideo()}catch(_){}if(!keep)vlIdx=-1}
function vlRefresh(){const x=D.texts[cur];if(!x)return;const box=$('#vls')||$('#vsent')||$('#vpage');if(!box)return;box.querySelectorAll('.w').forEach(s=>{const c=wcls(x.l+':'+s.textContent.toLowerCase());s.className='w '+(c==='s0'&&s.dataset.a?'s3 sa':c)});markPhrases(box,x.l)}

const VPS=8;let vlPg=-1;
function vlShowAny(k,force){const m=D.vlMode||'scroll';if(m==='scroll')vlMark(k,force);else if(m==='sent')vlSentShow(k);else vlPageShow(k)}
function vlPageShow(k){const box=$('#vpage'),x=D.texts[cur];if(!box||!x)return;const cs=x.cues||[],p=Math.floor(Math.max(0,k)/VPS);
 if(p!==vlPg){vlPg=p;const a=p*VPS,b=Math.min(cs.length,a+VPS);box.innerHTML=`<div class="vpn">Sayfa ${p+1} / ${Math.ceil(cs.length/VPS)}</div>`+cs.slice(a,b).map((q,j)=>`<span class="vps" data-i="${a+j}">${vlWords(q.t,x.l)}</span> `).join('');markPhrases(box,x.l);const hh=(document.querySelector('.vlhead')||{}).offsetHeight||0;scrollTo({top:Math.max(0,box.getBoundingClientRect().top+scrollY-hh-6),behavior:'smooth'})}
 box.querySelectorAll('.vps.on').forEach(e=>e.classList.remove('on'));const r=box.querySelector(`.vps[data-i="${k}"]`);if(r)r.classList.add('on')}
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
function vlOpenYT(){const x=D.texts[cur];if(!x)return;const m=(x.yt||'').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);if(!m)return;let t=0;try{t=Math.floor(yp.getCurrentTime()||0)}catch(_){}let dur=0;try{dur=yp.getDuration()||0}catch(_){}const cs=x.cues||[];if(!dur&&cs.length)dur=cs[cs.length-1].b||cs[cs.length-1].a||0;x.vt=t;extListenStart(x.l,Math.max(60,dur-t),x.id,t);vlPause();location.href=`https://www.youtube.com/watch?v=${m[1]}&t=${t}s`}
