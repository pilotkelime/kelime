// Çalışma modları 2: Boşluk doldur (yazarak / seçenekli), Dikte, Hızlı tur, Zayıf kelimeler.
// Her cevap lxStudyRes ile Anki planına ve seviyeye işler (anki.js). q = ortak oturum nesnesi.
const SM_N=10;
const smK=w=>{if(!q.km)q.km=studyResultKeys(D.words);return q.km.get(w)};
const smLang=w=>(smK(w)||'en:').split(':')[0];
const SM_EMO=/^(?:\s*(?:\p{Extended_Pictographic}|[\u{1F1E6}-\u{1F1FF}])[\uFE0F\u200D]*)+/u; // v947 (K10): kelimeden sonra 1–3 emoji olabilir, hepsi temizlenir
const smPlain=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const smRe=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
// v618: sonuç kart başına önbellekte (cümle/kelime değişince yenilenir); önce ucuz içerme kontrolü — büyük destede donmayı önler
const SM_BC=new WeakMap(),SM_LET=/[\p{L}\p{M}]/u;
function smBlankRe(s,t){const m=new RegExp('(?<![\\p{L}\\p{M}])'+smRe(t)+'(?![\\p{L}\\p{M}])','iu').exec(s);if(!m)return null;const post=s.slice(m.index+m[0].length).replace(SM_EMO,'');return{pre:s.slice(0,m.index),form:m[0],post}}
// v916: cümle, SORULAN anlamın cümlesidir (studyEx): resim ve anlam 2. anlamdan, cümle 1. anlamdan geliyordu (gefallen: 'iyilik' + 'hoşuna gitti')
const smEx=w=>typeof studyEx==='function'?studyEx(w):w;
function smBlank(w){if(!w)return null;const e=smEx(w).ex,c=SM_BC.get(w);if(c&&c.ex===e&&c.w===w.w)return c.r;const r=smBlank0({ex:e,w:w.w});SM_BC.set(w,{ex:e,w:w.w,r});return r}
function smBlank0(w){if(!w.ex||!w.w)return null;const t=String(w.w||'').trim();if(!t||/\s/.test(t))return null;if(String(w.ex).toLowerCase().indexOf(t.toLowerCase())<0&&!/<|&/.test(String(w.ex)))return null;const s=smPlain(w.ex);if(!s)return null;
 // kelime sınırlı, büyük/küçük harf duyarsız arama (her kartta yeni Unicode RegExp derlemek çok yavaştı)
 const ls=s.toLowerCase(),lt=t.toLowerCase();let at=-1,from=0;if(ls.length!==s.length)return smBlankRe(s,t);
 while((from=ls.indexOf(lt,from))>=0){if(!SM_LET.test(s[from-1]||' ')&&!SM_LET.test(s[from+lt.length]||' ')){at=from;break}from++}
 if(at<0)return null;const m={index:at,0:s.slice(at,at+lt.length)};
 const post=s.slice(m.index+m[0].length).replace(SM_EMO,'');return{pre:s.slice(0,m.index),form:m[0],post}}
// Çeldirici: aynı dil, aynı tür, benzer uzunluk/yazım. Havuz + (varsa) sözlükten rastgele örnek.
function smCands(all,l){if(q.cd&&q.cdL===l)return q.cd;const seen=new Set(all),out=[...all];const ks=Object.keys(D.words),n=ks.length;let g=0;for(let t=0;t<3000&&g<500;t++){const k=ks[Math.random()*n|0];if(!k.startsWith(l+':'))continue;const x=D.words[k];if(!x||x.of||x.s===3||seen.has(x)||/\s/.test(x.w||'')||!(x.tr||x.en))continue;seen.add(x);out.push(x);g++}q.cd=out;q.cdL=l;return out}
function smDistract(w,all,n,by){
 const used=new Set(),blank=by?null:smBlank(w);
 const words=new Set(blank?(blank.pre+' '+blank.post).toLowerCase().match(/[\p{L}\p{M}’'-]+/gu)||[]:[]);
 const meanings=x=>String(x.tr||'').toLocaleLowerCase('tr').split(/[,;/]/).map(t=>t.replace(/^\s*\d+[.)]\s*/,'').trim()).filter(Boolean);
 const target=new Set(meanings(w));const c=smCands(all,smLang(w)),t=String(w.w||'').toLowerCase(),L=t.length,pos=String(w.pos||'').split(' / ')[0].toLowerCase(),mean=cleanM(w.tr).toLowerCase();const sc=[];
 for(const x of c){if(x===w)continue;const xt=String(x.w||'').toLowerCase();if(!xt||xt===t||used.has(xt)||words.has(xt)||x.s===3||smLang(x)!==smLang(w))continue;
  if(!by&&meanings(x).some(a=>target.has(a)))continue;
  used.add(xt);if(by==='def'&&cleanM(x.tr).toLowerCase()===mean)continue;
  let s=Math.random()*2;const xp=String(x.pos||'').split(' / ')[0].toLowerCase();if(pos&&xp===pos)s+=3;
  if(by!=='def'){const d=Math.abs(xt.length-L);s+=Math.max(0,3-d);if(xt[0]===t[0])s+=1.5;if(xt.slice(-2)===t.slice(-2))s+=1.5;if(L<=12&&xt.length<=14){const e=lev(xt,t);if(e<=2)s+=5;else if(e<=3)s+=2.5}}
  else{const xm=cleanM(x.tr).toLowerCase();s+=Math.max(0,2-Math.abs(xm.length-mean.length)/6)}
  sc.push([s,x])}
 sc.sort((a,b)=>b[0]-a[0]);return mix(sc.slice(0,Math.max(n*3,9)).map(x=>x[1])).slice(0,n)}
/* v1264 (A38): yalnız "3 / 10" yazan üst satır ortak ilerleme satırı olur */const smTop=t=>{const m=/^<small>(\d+) \/ (\d+)<\/small>$/.exec(t);return m&&typeof lxProg==='function'?lxProg(+m[1],+m[2]):`<div class="sm-top">${t}</div>`};const smShell=(top,body,foot,strip='')=>`<div class="sm">${smTop(top)}${strip}<div class="sm-body">${body}</div><div class="sm-foot">${foot}</div></div>`;
function smEnd(p,title){const n=q.ok+q.bad,pc=n?Math.round(100*q.ok/n):0,wr=q.wrong||[];
 p.innerHTML=smShell(`<small>${title}</small>`,`<div class="sm-big">${pc}%</div><div>${q.ok} doğru · ${q.bad} yanlış</div>${wr.length?`<div class="sm-wr">${wr.slice(0,8).map(w=>`<span>${esc(w.w)}</span>`).join('')}</div>`:'<div>🎉 Hepsi doğru</div>'}`,`<button class="known" onclick="q=null;draw()">↺ Yeni tur</button>${wr.length?`<button onclick="smRetry()">Yanlışları tekrar çalış</button>`:''}`)}
function smRetry(){const w=q.wrong||[],m=q.sm;q={sm:m,list:mix(w),i:0,ok:0,bad:0,wrong:[],km:q.km};draw()}
function smSeg(key,opts){const v=so()[key]||opts[0][0];return`<div class="sm-seg">${opts.map(([k,n])=>`<button class="${v===k?'on':''}" onclick="so().${key}='${k}';q=null;save();draw()">${n}</button>`).join('')}</div>`}
// v960: Ayarlar > Sıra bu modlarda da geçerli: liste sıralı gelir (lxOrd), her yeni tur o sıradaki SORULMAMIŞ 10 kelimeyi alır; hepsi sorulunca başa döner. Karışık = rastgele (null)
const SM_SEEN={};
function smOrd(L){if(typeof ordNow!=='function'||ordNow()==='rnd')return null;const k=mode+'|'+ordNow()+'|'+tab+'|'+studyDeck,S=SM_SEEN[k]=SM_SEEN[k]||new WeakSet();let c=L.filter(w=>!S.has(w));if(!c.length){SM_SEEN[k]=new WeakSet();c=L}c=c.slice(0,SM_N);c.forEach(w=>SM_SEEN[k].add(w));return ordNow()==='lesson'?c:mix(c)}
function smSession(all,need,filter){if(q&&q.sm===mode&&q.list)return true;const L=(filter?all.filter(filter):all).slice();if(L.length<need)return false;const lp=typeof lsnPick==='function'?lsnPick(L,SM_N):null;q={sm:mode,list:lp?mix(lp):smOrd(L)||(studySample?studySample(L,Math.min(SM_N,L.length)):mix(L).slice(0,SM_N)),i:0,ok:0,bad:0,wrong:[]};return true}
function smResult(w,ok){const k=smK(w);if(k)lxStudyRes(k,!!ok);if(ok)q.ok++;else{q.bad++;q.wrong.push(w)}save()}
// ---------- Boşluk doldur ----------
function clozePlay(p,all){const need=1,usable=all.filter(w=>smBlank(w));if(!smSession(usable,need)){p.innerHTML=`<div class="box">Bu mod için cümlesi olan kelime gerekli. Derste/destede cümleli kelime bulunamadı.</div>`;return}
 if(q.i>=q.list.length)return smEnd(p,'Boşluk doldur');
 const w=q.list[q.i],b=smBlank(w),ty=so().clType||'mix',type=ty==='mix'?(q.i%2?'wr':'mc'):ty,cur=`<small>${q.i+1} / ${q.list.length}</small>`,/* v1102 (A27): Karışık / Seçenekli / Yazarak ayarlar penceresinde (study.js soBar) */
  /* v964: düğme şeridi hep üstte durur, cümleyle aşağı inmez; boşluk tek düz çizgidir (eskiden hem kesik hem düz) */strip=typeof studyStrip==='function'?studyStrip(smK(w),'clozeAns(-1)',1):'',
  /* v1012 (Pilot 26.12): cevaptan sonra cümlenin sonuna çeviri bayrağı gelir; basınca cümlenin Türkçesi açılır */stx=(()=>{try{return smPlain(smEx(w).extr||'').split(/\s+\/\s+/)[0].trim()}catch(_){return''}})(),
  body=`${picsOf(w)}<div class="sm-sent">${esc(b.pre)}<span class="sm-gap" id="gap" style="--n:${Math.max(4,Math.min(12,b.form.length))}" aria-label="boşluk">&nbsp;</span>${esc(b.post)}${stx?`<button type="button" class="cl-sf" id="clSf" hidden aria-pressed="false" aria-label="Cümlenin Türkçesini göster ya da gizle" title="Cümlenin Türkçesi" onclick="clozeSentTr()">🇹🇷</button>`:''}<span class="cl-tr${so().img&&hasPic(w)?'':' nopic'}" id="clTr" hidden>${clTrHtml(w)}</span></div>${stx?`<div class="cl-st" id="clSt" hidden>${esc(stx)}</div>`:''}`;
 q.cur=w;q.done=false;
 if(type==='mc'&&q.optI!==q.i){q.opt=mix([w,...smDistract(w,usable,3)]);q.optI=q.i}
 if(type==='mc'&&q.opt?.length===4){/* aynı soru yeniden çizilince şıklar değişmez */p.innerHTML=smShell(cur,body,q.opt.map((o,j)=>`<button class="sm-opt" onclick="clozeAns(${j})">${esc(o.w)}</button>`).join('')+'<div id="sf"></div>',strip)}
 else{p.innerHTML=smShell(cur,body,`${type==='mc'?'<small>Yeterli farklı seçenek yok. Metindeki kelimeyi yaz.</small>':''}<input id="sa" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Boşluğa gelen kelime"><button class="known" id="sc">Kontrol et</button><div id="sf"></div>`,strip);const inp=$('#sa');inp.focus();$('#sc').onclick=()=>clozeAns(-2);inp.onkeydown=e=>{if(e.key==='Enter')clozeAns(-2)}}lFit()}
// v917 (Pilot: "anlam kopya veriyor", "yer daraltmasın, beklemeyelim"): Boşluk'ta anlam gizli gelir. Şeritteki 🇹🇷 açar/kapatır; resmin alt kenarına bant olarak biner, yer kaplamaz.
// Cevap verince kendiliğinden açılır (geçiş süresi değişmez) ve 🇹🇷 yerine hoparlör gelir.
// v991 (Pilot 26.12 "ne hatası var?"): anlam kutusunda ilk dil (Türkçe) koyu, sonrakiler ince yazılır; iki dil birbirine karışmaz.
function clTrHtml(w){const a=String(defOf(w)||'').split(' · ');return a.map((x,i)=>i?`<span class="cl-o">${esc(x)}</span>`:`<b>${esc(x)}</b>`).join('<i aria-hidden="true"> · </i>')}
function clozeTr(on){const e=document.getElementById('clTr');if(!e)return;e.hidden=on===undefined?!e.hidden:!on;const b=document.querySelector('#p .sstrip .qtr');if(b)b.setAttribute('aria-pressed',String(!e.hidden))}
function clozeSentTr(){const e=document.getElementById('clSt'),b=document.getElementById('clSf');if(!e)return;e.hidden=!e.hidden;if(b)b.setAttribute('aria-pressed',String(!e.hidden));try{lFit()}catch(_){}}
function clozeAns(j){if(q.done)return;const w=q.cur,b=smBlank(w);let ok,typed='',ci=null;
 if(j>=0)ok=q.opt[j]===w;else if(j===-1)ok=false;else{typed=($('#sa')||{}).value||'';if(!nrm(typed))return;ok=nrm(typed)===nrm(b.form)||nrm(typed)===nrm(w.w);/* v1192: harf farkı (lxCaseInfo); harfi tam tutan biçim varsa not çıkmaz */if(ok){const cs=[b.form,w.w].filter(x=>nrm(x)===nrm(typed)).map(x=>lxCaseInfo(typed,x,w.l));ci=cs.some(c=>!c)?null:cs.find(c=>!c.bad)||cs[0]||null;if(ci&&ci.bad)ok=false}}
 q.done=true;clozeTr(true);{const t=document.querySelector('#p .sstrip .qtr');if(t){t.className='qsay';t.innerHTML=STUDY_SOUND_ICON;t.setAttribute('aria-label','Kelimeyi dinle');t.title='Dinle';t.onclick=studySay}}const near=!ok&&typed&&nrm(b.form).length>=5&&lev(nrm(typed),nrm(b.form))<=1;
 {const sf=$('#clSf');if(sf)sf.hidden=false}const gap=$('#gap');if(gap){gap.textContent=b.form;gap.className='sm-gap '+(ok?'ok':'bad')}
 document.querySelectorAll('.sm-opt').forEach((x,i)=>{if(q.opt&&q.opt[i]===w)x.classList.add('ok');else if(i===j)x.classList.add('bad');x.disabled=true});
 smResult(w,ok);const f=$('#sf'),keep=q;
 /* cümle yerinden oynamasın: alt alan ilk yüksekliğini korur */const ft=document.querySelector('#p .sm-foot');if(ft)ft.style.minHeight=ft.offsetHeight+'px';
 /* v1179: seçenekli soruda yanlış ya da Bilmiyorum: seçenekler anlamlarıyla tek kutuda (woBox, Öğren ile aynı) */if(!ok&&q.opt&&document.querySelector('#p .sm-opt')&&typeof woBox==='function'){document.querySelectorAll('#p .sm-opt').forEach(x=>x.hidden=true);for(const id of['#sc','#sa']){const e=$(id);if(e){e.hidden=true;e.blur&&e.blur()}}f.innerHTML=woBox(q.opt,w,j,o=>o.w,'smNext()');lFit();return}
 document.querySelectorAll('.sm-opt').forEach(x=>{/* v991: doğru bilince kelime cümlede yeşil yazılı; aynı kelime altta ikinci kez büyük düğme olarak durmaz */if(ok||!x.classList.contains('ok')&&!x.classList.contains('bad'))x.hidden=true});for(const id of['#sc','#sa']){const e=$(id);if(e){e.hidden=true;e.blur&&e.blur()}}f.innerHTML=`${ok||j>=0/* seçeneklide doğrusu zaten yeşil ve cümlede yazılı */?(ci?`<div class="fb ok"><div class="case-note">${esc(ci.msg)}</div></div>`:''):`<div class="fb bad">${near||ci?'Çok yaklaştın! ':''}❌ Doğrusu: <b>${esc(b.form)}</b>${ci?`<div class="case-note">${esc(ci.msg)}</div>`:''}</div>`}<button class="known lx-devam" onclick="smNext()">Devam</button>`;if(ok)lPop('Doğru!');
 lFit();if(ok&&!ci)smAuto(keep,smPlain(smEx(w).ex)+defOf(w))}
// v964 (Pilot: "çok hızlı geçiyor, anlamı da göreyim"): doğru cevaptan sonra cümle ve anlamı okuyacak kadar beklenir (uzunluğa göre 2,8–6,5 sn); 'Devam' hemen geçer. Kart, ayar ya da büyük resim açıkken geçmez.
/* v1051 (Pilot 27.12: "Devam'a basmadan diğer soruya geçmesin, kullanıcı karar versin"; A20): yalnız ayar açıksa kendiliğinden geçer */function smAuto(keep,txt){if(!soAuto())return;const i=keep.i,go=()=>{if(q!==keep||q.i!==i||q.hold===i)return;const sh=document.getElementById('sh');if(sh&&sh.children.length||document.getElementById('lxPicZoom')||document.querySelector('.lx-fpop')||document.querySelector('#clSt:not([hidden])')/* cümle çevirisi açıkken geçmez; Devam geçirir */){setTimeout(go,900);return}smNext()};setTimeout(go,Math.min(6500,2400+45*String(txt||'').length))}
function smNext(){q.i++;draw()}
// ---------- Dikte ----------
function dictPlay(p,all){if(!smSession(all,1)){p.innerHTML=`<div class="box">Dikte için kelime yok.</div>`;return}
 if(q.i>=q.list.length)return smEnd(p,'Dikte');const w=q.list[q.i];q.cur=w;q.done=false;
 p.innerHTML=smShell(`<small>${q.i+1} / ${q.list.length}</small>`,`<button class="sm-play" onclick="dictSay()" aria-label="Dinle">🔊</button><div class="sm-hint">Dinle ve yaz</div><div class="sm-hint" id="dh"></div>`,`<input id="sa" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Duyduğun kelimeyi yaz"><button class="known" id="sc">Kontrol et</button><div class="row"><button onclick="document.getElementById('dh').textContent=defOf(q.cur)">İpucu: anlamı</button><button onclick="dictAns(true)">Bilmiyorum</button></div><div id="sf"></div>`);
 const inp=$('#sa');$('#sc').onclick=()=>dictAns();inp.onkeydown=e=>{if(e.key==='Enter')dictAns()};setTimeout(()=>{dictSay();inp.focus()},120)}
function dictSay(){const w=q&&q.cur;if(w)speak(w.w,smLang(w))}
function dictAns(skip){if(q.done)return;const w=q.cur,typed=($('#sa')||{}).value||'';if(!skip&&!nrm(typed))return;let ok=!skip&&nrm(typed)===nrm(w.w);/* v1192: harf farkı (lxCaseInfo) */const ci=ok?lxCaseInfo(typed,w.w,w.l):null;if(ci&&ci.bad)ok=false;q.done=true;smResult(w,ok);const f=$('#sf'),keep=q,near=!ok&&!skip&&nrm(w.w).length>=5&&lev(nrm(typed),nrm(w.w))<=1;
 f.innerHTML=`<div class="fb ${ok?'ok':'bad'}">${ok?'':(near?'Çok yaklaştın! ':'')+'❌ Doğrusu: '}<b>${esc(w.w)}</b> = ${esc(defOf(w))}${ci?`<div class="case-note">${esc(ci.msg)}</div>`:''}</div><button class="known lx-devam" onclick="smNext()">Devam</button>`;if(ok){lPop('Doğru!');if(!ci)smAuto(keep,w.w+defOf(w))}}
// ---------- Türkçeden söyle (v1203, L56) ----------
// Kartın Türkçe anlamı okunur ve yazılır; kullanıcı mikrofona ders dilinde söyler. Telefonun konuşma tanıması duyduğunu kelimeyle karşılaştırır.
// Telaffuz puanı yok: yalnız doğru kelime söylendi mi. Yanlış duyulursa 3 kez yeniden söylenebilir; mikrofon yoksa yazarak cevaplanır. Sonuç öteki modlar gibi seviyeye ve tekrar planına gider. Bütün dillerde aynı.
const sayRec=()=>window.SpeechRecognition||window.webkitSpeechRecognition;
const SAY_ART=/^(?:der|die|das|den|dem|des|ein|eine|einen|the|a|an|to|el|la|los|las|le|les|un|une|il|lo)\s+/;
function sayTr(w){w=w||q&&q.cur;if(!w)return'';const t=typeof senseList==='function'?senseList(w.tr||''):[];return cleanM(t[0]||w.tr||'')||defOf(w)}
function sayMatch(alts,w){const t=nrm(w.w),tb=t.replace(SAY_ART,'');if(!t)return 0;for(const a0 of alts){const a=nrm(a0),ab=a.replace(SAY_ART,'');if(a===t||ab===tb||(' '+a+' ').includes(' '+t+' ')||(tb.length>2&&(' '+a+' ').includes(' '+tb+' ')))return 2;if(tb.length>=5&&ab.split(' ').some(x=>lev(x,tb)<=1))return 1}return 0}
function sayPlay(p,all){if(!smSession(all,1)){p.innerHTML=`<div class="box">Söylemek için kelime yok.</div>`;return}
 if(q.i>=q.list.length)return smEnd(p,'Türkçeden söyle');const w=q.list[q.i],sr=!!sayRec();q.cur=w;q.done=false;q.tries=0;q.typing=!sr;
 p.innerHTML=smShell(`<small>${q.i+1} / ${q.list.length}</small>`,`<div class="sm-hint">Türkçesini dinle, ${esc(lxLangTr(w.l||smLang(w)))} söyle</div><div class="say-tr">${esc(defOf(w))}</div><button type="button" class="say-again" onclick="saySpeak()" aria-label="Türkçesini yeniden dinle">${lxIcon('speaker','solo')}</button>`,`${sr?`<button type="button" class="sm-play say-mic" id="sm-mic" onclick="sayListen()" aria-label="Söyle">${lxIcon('mic','solo')}</button><div class="sm-hint say-st" id="ss" role="status">Mikrofona dokun ve söyle</div>`:''}<div class="say-ty" id="sty" ${sr?'hidden':''}><input id="sa" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ders dilinde yaz"><button class="known" id="sc">Kontrol et</button></div><div class="row">${sr?`<button type="button" onclick="sayType()">Yazarak cevapla</button>`:''}<button type="button" onclick="sayEnd(false,'')">Bilmiyorum</button></div><div id="sf"></div>`);
 const inp=$('#sa');$('#sc').onclick=()=>sayTyped();inp.onkeydown=e=>{if(e.key==='Enter')sayTyped()};setTimeout(()=>{saySpeak();if(!sr)inp.focus()},120)}
function saySpeak(){const w=q&&q.cur;if(w)speak(sayTr(w),'tr')}
function sayType(){q.typing=true;sayStop();const b=$('#sty');if(b){b.hidden=false;const i=$('#sa');i&&i.focus()}}
function sayStop(){const r=q&&q.rec;if(r){q.rec=null;r._x=1;try{r.abort()}catch(_){}}const m=$('#sm-mic');if(m)m.classList.remove('on')}
function sayListen(){if(!q||q.done)return;if(q.rec)return sayStop();const R=sayRec();if(!R)return sayType();const w=q.cur,keep=q,r=new R();try{speechSynthesis.cancel()}catch(_){}
 r.lang=typeof lxLangTts==='function'?lxLangTts(w.l||smLang(w)):(w.l||smLang(w));r.interimResults=false;r.continuous=false;r.maxAlternatives=5;let got=false;
 const st=t=>{const e=$('#ss');if(e)e.textContent=t};
 r.onresult=e=>{if(r._x||q!==keep)return;got=true;const res=e.results&&e.results[0],alts=[];if(res)for(let i=0;i<res.length;i++)alts.push(res[i].transcript);sayHeard(alts)};
 r.onerror=e=>{if(r._x||q!==keep)return;if(e&&(e.error==='not-allowed'||e.error==='service-not-allowed')){q.rec=null;toast('Mikrofon izni yok, yazarak cevaplayabilirsin');sayType();return}if(e&&e.error==='no-speech')st('Duyamadım, yeniden dokun')};
 r.onend=()=>{if(q!==keep||r._x)return;q.rec=null;const m=$('#sm-mic');if(m)m.classList.remove('on');if(!got&&!q.done){const e=$('#ss');if(e&&e.textContent==='Dinliyorum…')st('Duyamadım, yeniden dokun')}};
 q.rec=r;try{r.start();const m=$('#sm-mic');if(m)m.classList.add('on');st('Dinliyorum…')}catch(_){q.rec=null;sayType()}}
function sayHeard(alts){if(!q||q.done)return;const w=q.cur,m=sayMatch(alts,w),said=String(alts[0]||'').trim();if(m)return sayEnd(true,said,m===1);q.tries++;if(q.tries>=3)return sayEnd(false,said);
 const e=$('#ss');if(e)e.innerHTML=`Duyduğum: <b>${esc(said||'…')}</b> · yeniden dene (${3-q.tries} hak)`}
function sayTyped(){if(!q||q.done)return;const t=($('#sa')||{}).value||'';if(!nrm(t))return;const m=sayMatch([t],q.cur);sayEnd(m===2,t.trim(),false,true)}
function sayEnd(ok,said,near,typed){if(!q||q.done)return;sayStop();const w=q.cur,keep=q;q.done=true;smResult(w,ok);const f=$('#sf');
 for(const id of['#sm-mic','#sty','#ss']){const e=$(id);if(e)e.hidden=true}const r=document.querySelector('#p .sm-foot .row');if(r)r.hidden=true;
 f.innerHTML=`<div class="fb ${ok?'ok':'bad'}">${ok?(near?'Çok yaklaştın, doğru sayıldı: ':''):(said?`${typed?'Yazdığın':'Duyduğum'}: <b>${esc(said)}</b><br>`:'')+'❌ Doğrusu: '}<b>${esc(w.w)}</b> <button type="button" class="say-w" onclick="speak(q.cur.w,smLang(q.cur))" aria-label="Kelimeyi dinle">${lxIcon('speaker','solo')}</button></div><button class="known lx-devam" onclick="smNext()">Devam</button>`;
 speak(w.w,smLang(w));if(ok){lPop('Doğru!');smAuto(keep,w.w+defOf(w))}}
// ---------- Cümle kur (v759) ----------
// Kartın kendi örnek cümlesi parçalara ayrılır ve karışık verilir; kullanıcı kutulara dokunarak cümleyi sırayla kurar.
// Soru: cümlenin Türkçe çevirisi (+ varsa resim). Hatasız ve ipuçsuz kurulursa doğru sayılır (lxStudyRes → Anki planı ve seviye). Bütün dillerde aynı.
const SB_MIN=3,SB_MAX=14;
// Strip opening dialogue markers only in the exercise. Keep hyphens and signed numbers.
function sbDialogue(text){return String(text||'').replace(/^\s*(?:[-–—―]+\s+|[–—―]+(?=\p{L})|-(?=\p{Lu}))/u,'')}
function sbText(text){return sbDialogue(smPlain(text).replace(/\p{Extended_Pictographic}\uFE0F?/gu,' ').replace(/\s+/g,' ').trim())}
function sbTokens(w){const s=sbText(w&&smEx(w).ex);if(!s||/\s\/\s/.test(s))return null;const t=s.split(' ').filter(Boolean);return t.length>=SB_MIN&&t.length<=SB_MAX?t:null}
const sbNorm=t=>String(t||'').toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
function sbPrompt(w){const tr=smPlain(String(smEx(w).extr||'').split(/\s+\/\s+/)[0]);return sbDialogue(tr)||defOf(w)}
// v793: dersten gelince kart cümlesi değil, dersin Cümle modunda ekranda duran cümlesi kurulur; bitince 'Sonraki cümle' ile ders sırasıyla sürer.
// Bu cümle bir karta ait olmadığından Anki planına/seviyeye işlemez. Uzun cümlede komşu kelimeler birleşir (en çok SB_MAX kutu).
function sbLesson(){const s=typeof lessonWordStudy!=='undefined'?lessonWordStudy:null;return tab==='study'&&s&&!s.dict?s:null}
function sbLessonText(x,c){if(c.kind==='cues')return((x.cues||[])[c.i]||{}).t;const r=sentsOf(x)[c.i];return r&&x.t.slice(r[0],r[1])}
function sbLessonCount(x,c){return c.kind==='cues'?(x.cues||[]).length:sentsOf(x).length}
// v1008 (Pilot 26.12: "Raffi Berg and" yarım ve özel; kurulacak cümle değil): yalnız gerçek cümleler kurulur. En az 4 kelime; kelimelerin yarıdan fazlası büyük harfli ad değil (Almanca hariç); bağlaç ya da edatla yarım bitmiyor.
const _sbG=new WeakMap();
function sbGoodText(t,l){const W=smPlain(t||'').match(/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*/gu)||[];if(W.length<4)return false;if(l!=='de'&&W.slice(1).filter(x=>/^\p{Lu}/u.test(x)).length>(W.length-1)/2)return false;return!/^(and|or|but|by|with|of|the|a|an|to|und|oder|aber|von|mit|и|или|но)$/i.test(W[W.length-1])}
/* v1099 (A26, Pilot 27.12): dersin başındaki başlık satırı ("A1-072 Nicos Weg 62 - Meine Eltern") cümle değildir; ayar açılmadıkça sorulmaz. Yalnız ilk iki satıra bakılır; noktayla biten gerçek cümle, ad ile birebir aynı değilse başlık sayılmaz. */
function lxTitleSent(x,t,i){if(!x||i>1)return false;const s=smPlain(t||'').trim(),a=sbNorm(s),b=sbNorm(x.n);if(!a)return false;if(a===b)return true;if(/[.!?…]["”’»)]*$/.test(s))return false;return/^[ABC][12]\s*[-–.:]\s*\d/.test(s)||(b.length>5&&a.includes(b)&&a.length<=b.length*2)||(a.length>5&&b.includes(a))}
const lxTitleAsk=()=>so().titleAsk===true;
function sbGood(x,c){const n=sbLessonCount(x,c),key=c.kind+n+':'+(x.t||'').length+':'+lxTitleAsk()+':'+(x.n||''),o=_sbG.get(x);if(o&&o.key===key)return o.ix;const ix=[];for(let i=0;i<n;i++){const t=sbLessonText(x,{kind:c.kind,i});if(sbGoodText(t,x.l)&&(lxTitleAsk()||!lxTitleSent(x,t,i)))ix.push(i)};const r=ix.length?ix:Array.from({length:n},(_,i)=>i);_sbG.set(x,{key,ix:r});return r}
function sbChunks(text){const t=sbText(text).split(/\s+/).filter(Boolean),w=[];for(const y of t){if(w.length&&!/[\p{L}\p{N}]/u.test(y))w[w.length-1]+=' '+y;else w.push(y)}
 if(w.length<=SB_MAX)return w;const n=SB_MAX,o=[];for(let i=0;i<n;i++)o.push(w.slice(Math.round(i*w.length/n),Math.round((i+1)*w.length/n)).join(' '));return o}
function sbLessonPlay(p,s){const x=s.lesson,c=s.sent;if(!c){p.innerHTML='<div class="box">Cümle kur, ders Cümle modundayken çalışır. Derse dönüp Cümle modunu aç.</div>';return}
 {const G=sbGood(x,c);if(G.length&&!G.includes(c.i))c.i=G.find(i=>i>c.i)??G[G.length-1]}
 if(!q||q.sm!=='build'||!q.lesson||q.at!==c.i){const tk=sbChunks(sbLessonText(x,c));let order=mix(tk.map((_,i)=>i));if(tk.length>1&&order.every((v,i)=>sbNorm(tk[v])===sbNorm(tk[i])))order=order.slice(1).concat(order[0]);
  const w={w:'',lsn:1,ask:lessonTranslation(x,c.i,c.kind)||''};q={sm:'build',lesson:x,at:c.i,list:[w],i:0,ok:0,bad:0,wrong:[],cur:w,done:false,sb:{tk,order,ans:[],miss:0,hint:0}};
  if(tk.length<2){q.done=true;q.sbOk=true;q.sb.ans=tk.map((_,i)=>i)}else if(!w.ask)setTimeout(sbSay,150)}
 sbDraw(p)}
function sbSay(){if(!q||!q.sb)return;speak(q.sb.tk.join(' '),q.lesson?q.lesson.l:q.game||smLang(q.cur))}
// Dersin yeri de birlikte ilerler: derse dönünce son kurulan cümlede kalınır
function sbLessonNext(){const s=sbLesson();if(!s||!s.sent)return;const c=s.sent,x=s.lesson,nx=sbGood(x,c).find(i=>i>c.i);if(nx==null)return;c.i=nx;if(s.fin){/* bitişten açıldı: dersin yeri değişmez */}else if(c.kind==='cues'){s.time=(x.cues[c.i]||{}).a||0;s.playing=false;x.vt=s.time}else x.si=c.i;save();q=null;draw()}
// v794: Seviye modu oyunu — hazır cümleler (sentlevels.js), 10 basamak A1 → C1. İlerleme D.sbLv[dil][basamak]=en iyi yüzde. %80 = geçildi; bütün basamaklar açıktır, sıradaki öne çıkar.
function sbGameLang(){let l='';try{l=dkParse(studyDeck).lg}catch(_){}return SBL_LANG.includes(l)?l:lang()}
function sbGameNext(l){const d=(D.sbLv||{})[l]||{};let n=0;while(n<SBL_RAW.length-1&&(d[n]||0)>=80)n++;return n}
function sbGameStart(n){const l=sbGameLang(),list=sblRows(n,l).map(r=>({w:'',ask:r.tr,t:r.t,alt:r.alt}));if(!list.length){toast('Bu dilde hazır cümle yok');return}q={sm:'build',game:l,lv:n,list,i:0,ok:0,bad:0,wrong:[]};draw();scrollTo(0,0)}
function sbGameRetry(){const w=q.wrong;q={...q,list:w,i:0,ok:0,bad:0,wrong:[],retry:1,cur:null};draw()}
function sbGamePick(p){const l=sbGameLang(),d=(D.sbLv||{})[l]||{},nx=sbGameNext(l);p.innerHTML=`<div class="sbg"><div class="sbg-h"><b>Cümle kur · ${esc(LNAME[l]||l)}</b><small>Basitten zora 10 basamak, her birinde 10 cümle</small></div><button type="button" class="known sbg-go" onclick="sbGameStart(${nx})">▶ ${nx+1}. basamaktan ${Object.keys(d).length?'devam et':'başla'} · ${SBL_CEFR[nx]}</button><div class="sbg-grid">${SBL_RAW.map((_,n)=>`<button type="button" class="${n===nx?'on':''}${(d[n]||0)>=80?' done':''}" onclick="sbGameStart(${n})" aria-label="${n+1}. basamak, ${SBL_CEFR[n]}${d[n]!=null?', en iyi yüzde '+d[n]:''}"><b>${n+1}</b><span>${SBL_CEFR[n]}</span><small>${d[n]!=null?((d[n]>=80?'✓ ':'')+'%'+d[n]):'—'}</small></button>`).join('')}</div></div>`}
function sbGameEnd(p){const n=q.ok+q.bad,pc=n?Math.round(100*q.ok/n):0,l=q.game,last=q.lv>=SBL_RAW.length-1;if(!q.retry&&!q.saved){q.saved=1;D.sbLv=D.sbLv||{};const d=D.sbLv[l]=D.sbLv[l]||{};d[q.lv]=Math.max(d[q.lv]||0,pc);save()}
 const pass=((D.sbLv||{})[l]||{})[q.lv]>=80;p.innerHTML=smShell(`<small>${q.lv+1}. basamak · ${SBL_CEFR[q.lv]}</small>`,`<div class="sm-big">%${pc}</div><div>${q.ok} doğru · ${q.bad} yanlış</div><div class="sm-hint">${pass?(last?'🏆 Son basamağı da geçtin':'🎉 Basamak geçildi'):'Basamağı geçmek için %80 gerekir'}</div>`,`${q.wrong.length?'<button type="button" onclick="sbGameRetry()">Yanlışları yeniden kur</button>':''}<div class="row"><button type="button" onclick="q=null;draw()">Basamaklar</button><button type="button" onclick="sbGameStart(${q.lv})">↺ Tekrar oyna</button></div>${pass&&!last?`<button type="button" class="known" onclick="sbGameStart(${q.lv+1})">Sonraki basamak ›</button>`:''}`)}
function sbGamePlay(p){if(!q||q.sm!=='build'||!q.game)return sbGamePick(p);if(q.i>=q.list.length)return sbGameEnd(p);
 const w=q.list[q.i];if(q.cur!==w){const tk=sbChunks(w.t);let order=mix(tk.map((_,i)=>i));if(tk.length>1&&order.every((v,i)=>v===i))order=order.slice(1).concat(order[0]);q.cur=w;q.done=false;q.sb={tk,order,ans:[],miss:0,hint:0}}
 sbDraw(p)}
// Dizilişin doğruluğu: kutular tek tek ya da cümle bütün olarak (tekrarlanan kelime, öteki doğru dizilişler)
function sbRight(b,w){if(b.ans.every((i,n)=>sbNorm(b.tk[i])===sbNorm(b.tk[n])))return true;const j=sbNorm(b.ans.map(i=>b.tk[i]).join(''));return(w.alt||[]).some(a=>sbNorm(a)===j)}
function buildPlay(p,all){const ls=sbLesson();if(ls)return sbLessonPlay(p,ls);if(tab==='study'&&!lessonWordStudy)return sbGamePlay(p);const usable=all.filter(w=>sbTokens(w));if(!smSession(usable,1)){p.innerHTML=`<div class="box">Bu mod için ${SB_MIN}–${SB_MAX} kelimelik örnek cümlesi olan kart gerekli. Derste/destede uygun kart bulunamadı.</div>`;return}
 if(q.i>=q.list.length)return smEnd(p,'Cümle kur');
 const w=q.list[q.i];if(q.cur!==w||!q.sb){const tk=sbTokens(w);let order=mix(tk.map((_,i)=>i));if(tk.length>1&&order.every((v,i)=>v===i))order=order.slice(1).concat(order[0]);q.cur=w;q.done=false;q.sb={tk,order,ans:[],miss:0,hint:0}}
 sbDraw(p)}
function sbDraw(p){p=p||$('#p');const w=q.cur,b=q.sb;if(!w||!b)return;const used=new Set(b.ans),full=b.ans.length===b.tk.length;
 const slot=b.ans.map((i,n)=>`<button type="button" class="sb-t in${q.done?(b.good||sbNorm(b.tk[i])===sbNorm(b.tk[n])?' ok':' bad'):''}" ${q.done?'disabled':''} onclick="sbBack(${n})">${esc(b.tk[i])}</button>`).join('');
 const bank=b.order.map(i=>`<button type="button" class="sb-t${used.has(i)?' used':''}" ${used.has(i)||q.done?'disabled':''} onclick="sbPick(${i})">${esc(b.tk[i])}</button>`).join('');
 const L=q.lesson,G=q.game,GI=L?sbGood(L,sbLesson().sent):[],more=L&&GI.some(i=>i>q.at);const body=`${L||G?'':picsOf(w)}<div class="sm-hint sb-q">${L||G?(w.ask?/* v1008 (Pilot: "Türkçesi açık durunca kopya oluyor; düğmeyle açılsın") */`<span class="sb-ask"><button type="button" class="sb-askb" onclick="sbSay()" aria-label="Cümleyi dinle" title="Dinle">${lxIcon('speaker','solo')}</button><span class="sb-askt" ${q.trOn||q.done?'':'hidden'}>${esc(sbDialogue(w.ask))}</span>${q.trOn||q.done?'':'<span class="sb-askh">Türkçesi gizli</span>'}<button type="button" class="sb-askb tr${q.trOn?' on':''}" aria-pressed="${!!q.trOn}" onclick="q.trOn=!q.trOn;sbDraw()" aria-label="Türkçe çeviriyi göster ya da gizle" title="Türkçesi">🇹🇷</button></span>`:'<button type="button" class="sm-play" onclick="sbSay()" aria-label="Dinle">🔊</button> Dinle ve kur'):esc(sbPrompt(w))}</div><div class="sb-line${b.ans.length?'':' empty'}" id="sbLine" aria-label="Kurduğun cümle">${slot||'<span class="sb-ph">Kelimelere sırayla dokun</span>'}</div><div class="sb-bank" id="sbBank" aria-label="Kelimeler">${bank}</div>`;
 const foot=q.done?`<div id="sf">${q.sbOk?'':`<div class="fb bad">❌ Doğrusu: <b>${esc(b.tk.join(' '))}</b></div>`}</div><div class="row"><button type="button" onclick="sbSay()">🔊 Dinle</button>${L?`<button type="button" onclick="q=null;draw()">↺ Tekrar kur</button>`:'<button type="button" class="known lx-devam" onclick="smNext()">Devam</button>'}</div>${L?`<button type="button" class="known" onclick="${more?'sbLessonNext()':'returnFromWordStudy()'}">${more?'Sonraki cümle ›':sbLesson().fin?'Bitir':'Derse dön'}</button>`:''}`
  :`<button type="button" class="known" id="sc" ${full?'':'disabled'} onclick="sbCheck()">Kontrol et</button><div class="row"><button type="button" onclick="sbHint()">İpucu</button><button type="button" onclick="sbCheck(true)">Bilmiyorum</button></div><div id="sf"></div>`;
 p.innerHTML=smShell(`<small>${L?'Cümle '+(GI.indexOf(q.at)+1||q.at+1)+' / '+(GI.length||sbLessonCount(L,sbLesson().sent)):(q.i+1)+' / '+q.list.length}</small>${G?`<b>${q.lv+1}. basamak · ${SBL_CEFR[q.lv]}</b>`:''}`,body,foot)}
function sbPick(i){const b=q.sb;if(!b||q.done||b.ans.includes(i))return;b.ans.push(i);sbDraw()}
function sbBack(n){const b=q.sb;if(!b||q.done)return;b.ans.splice(n,1);sbDraw()}
function sbHint(){const b=q.sb;if(!b||q.done)return;let n=0;while(n<b.ans.length&&sbNorm(b.tk[b.ans[n]])===sbNorm(b.tk[n]))n++;b.ans.length=n;if(n>=b.tk.length){sbDraw();return}
 const want=sbNorm(b.tk[n]),i=!b.ans.includes(n)?n:b.order.find(x=>!b.ans.includes(x)&&sbNorm(b.tk[x])===want);if(i!==undefined){b.ans.push(i);b.hint++}sbDraw()}
function sbCheck(skip){const b=q.sb,w=q.cur;if(!b||q.done)return;if(!skip&&b.ans.length!==b.tk.length)return;
 const right=!skip&&sbRight(b,w);
 if(!right&&!skip&&b.miss<1){b.miss++;const f=$('#sf');// bir kez düzeltme hakkı: yanlış yerdekiler geri iner
  let n=0;while(n<b.ans.length&&sbNorm(b.tk[b.ans[n]])===sbNorm(b.tk[n]))n++;b.ans.length=n;sbDraw();const g=$('#sf');if(g)g.innerHTML='<div class="fb bad">Sıra tutmadı. Doğru başlayan kısım kaldı, devam et.</div>';return}
 q.done=true;b.good=right;q.sbOk=right&&b.miss===0&&b.hint===0;if(skip)b.ans=b.tk.map((_,i)=>i);if(q.game){if(q.sbOk)q.ok++;else{q.bad++;q.wrong.push(w)}}else if(!q.lesson)smResult(w,q.sbOk);
 if(right&&!q.sbOk){sbDraw();const g=$('#sf');if(g)g.innerHTML='<div class="fb ok">✅ Tamamlandı (yardımla'+(q.lesson||q.game?'':'; tekrar gelecek')+')</div>'}else sbDraw();if(q.sbOk)lPop('Doğru!');
 try{if(conf().autoSound!==false)sbSay()}catch(e){}}
// ---------- Hızlı tur (60 sn) ----------
function fastPlay(p,all){if(all.length<4){p.innerHTML=`<div class="box">Hızlı tur için en az 4 kelime gerekli.</div>`;return}
 if(!q||q.sm!=='fast'||!q.t0){q={sm:'fast',t0:0,ok:0,bad:0,wrong:[],pool:all,order:mix(all),i:0,left:60};p.innerHTML=smShell('<small>Hızlı tur</small>',`<div class="sm-big">60 sn</div><div>Süre bitene kadar çoktan seçmeli sorular. Çeldiriciler benzer kelimelerdir.</div>`,`<button class="known" onclick="fastGo()">▶ Başla</button>`);q.t0=0;q.ready=true;return}
 if(q.t0===-1)return smEnd(p,'Hızlı tur');fastQ(p)}
function fastGo(){q.t0=Date.now();q.left=60;const keep=q,iv=setInterval(()=>{if(q!==keep||tab==='x'){clearInterval(iv);return}const l=Math.max(0,60-Math.round((Date.now()-keep.t0)/1000));const e=$('#ft');if(e)e.textContent=l+' sn';if(l<=0){clearInterval(iv);keep.t0=-1;const b=(D.fastBest=D.fastBest||{}),lg=smLang(keep.order[0]||{});if(keep.ok>(b[lg]||0)){b[lg]=keep.ok;keep.rec=1}save();draw()}},250);draw()}
function fastQ(p){const w=q.order[q.i%q.order.length];q.i++;const a=so().ans,by=a==='def'||a==='term'?a:Math.random()<.5?'def':'term';q.cur=w;q.by=by;q.opt=mix([w,...smDistract(w,q.pool,3,by)]);q.done=false;
 const body=by==='def'?`<div class="sm-q">${studyHW(w)}</div>`:`<div class="sm-q">${esc(defOf(w))}</div>`,lab=o=>by==='def'?esc(defOf(o)):studyHW(o);
 p.innerHTML=smShell(`<small>✅ ${q.ok} · ❌ ${q.bad}</small><b id="ft">${Math.max(0,60-Math.round((Date.now()-q.t0)/1000))} sn</b>`,body,q.opt.map((o,j)=>`<button class="sm-opt" onclick="fastAns(${j})">${lab(o)}</button>`).join(''))}
function fastAns(j){if(q.done||q.t0<=0)return;q.done=true;const w=q.cur,ok=q.opt[j]===w;smResult(w,ok);document.querySelectorAll('.sm-opt').forEach((x,i)=>{if(q.opt[i]===w)x.classList.add('ok');else if(i===j)x.classList.add('bad');x.disabled=true});const keep=q;setTimeout(()=>{if(q===keep&&q.t0>0)draw()},ok?250:700)}
// ---------- Zayıf kelimeler ----------
function weakPlay(p,all){const ks=studyResultKeys(D.words),rows=[];for(const w of all){if(w.s!==1)continue;const s=w.sc||{},sc=(s.lapses||0)*2+(s.t===3?3:0)+((D.ls&&Object.values(D.ls).some(o=>o&&o.lv&&o.lv[ks.get(w)]===0&&ks.get(w)))?1:0);if(sc>0)rows.push([sc,ks.get(w)])}
 rows.sort((a,b)=>b[0]-a[0]);if(!rows.length){p.innerHTML=`<div class="box">🎉 Zayıf kelime yok. Unuttuğun ya da yanlış yaptığın kelimeler burada toplanır.</div>`;return}
 onlyKeys=new Set(rows.slice(0,20).map(r=>r[1]));/* v964: sayı ilerleme satırında (lProg) */learnPlay(p,all)}
