// v787: Ders Deposu — dersler Drive'da durur, cihaza yalnız istenen ders/kurs iner (Pilot: "resimler gibi; telefonum dolmayacak,
// açtığım ders otomatik eklenecek, istersem kursun tamamını ekleyeceğim").
// v792 düzen: Claude bir KATALOG hazırlar (lexora-depo-katalog.json, v2): kurs → hangi Drive paketinde (p), hangi bayt aralığında (o,z).
// Telefon paketleri indirip yeniden YÜKLEMEZ; yalnız kataloğu (~1 MB) ve açılan kursun baytlarını OKUR (drive.readonly, gemdrive.js izni).
// Drive'a hiç yazmadığı için yedeklemeyle çakışamaz. Paket dosyası silinir/değişirse kurs okunamaz → katalog yeniden üretilmeli.
// Eski düzen (v787–v791: telefonda kurulan "Lexora Depo" klasörü) kaldırıldı.
(function(){
const API='https://www.googleapis.com/drive/v3/';
let IDX=null,MT='',busy=false,msg='',Q='',LV=0,CAT='',HV=0,LIM=40;
// v897 (Pilot 24.12: "LingQ'nun arama sayfasına bak; seviyeler, türler… daha kullanışlıysa onu, daha iyi fikrin varsa onu"): Keşfet aramasında LingQ'daki gibi
// Ders / Kurs seçimi, tür (Video / Sesli / Okuma: LingQ'da yok), süre (kısa / orta / uzun) ve sıralama (beğeni, A–Z, süre). Seviye satırı sayfada durur.
// Katalogda olmayan veriler (yeni kelime %, eklenme tarihi, paylaşan, aksan) süzgeç olarak YOK; yeni kelime sayısı ders önizlemesinde görünür.
let SHOW='k',KIND='',LEN=0,SORT='lk';
const KINDS=[['v','Video','video'],['a','Sesli','headphones'],['t','Okuma','text']],LENS=[[1,'Kısa','5 dk altı'],[2,'Orta','5–15 dk'],[3,'Uzun','15 dk üstü']],SORTS=[['lk','En beğenilen'],['az','A–Z'],['dur','Kısadan uzuna']];
const FN=()=>(SHOW==='d'?1:0)+(KIND?1:0)+(LEN?1:0)+(SORT!=='lk'?1:0);
const lesOk=x=>(!KIND||(KIND==='v'?x[3]===2:KIND==='a'?x[3]===1:!x[3]))&&(!LEN||((+x[2]||0)>0&&(LEN===1?x[2]<300:LEN===2?x[2]>=300&&x[2]<=900:x[2]>900)));
const durOf=c=>c.les.reduce((a,x)=>a+(+x[2]||0),0);const cache=new Map();
const H=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const q=s=>encodeURIComponent(s);
// ---- katalog (cihazda ayrı küçük veritabanında önbellek; yedeğe girmez)
const KAT='lexora-depo-katalog.json';
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('lexora-depo',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const cg=async()=>{try{const d=await idb();return await new Promise(ok=>{const q=d.transaction('k').objectStore('k').get('kat');q.onsuccess=()=>{ok(q.result||null);d.close()};q.onerror=()=>{ok(null);d.close()}})}catch(e){return null}};
const cp=async v=>{try{const d=await idb();await new Promise(ok=>{const t=d.transaction('k','readwrite');t.objectStore('k').put(v,'kat');t.oncomplete=t.onerror=t.onabort=()=>{ok();d.close()}})}catch(e){}};
const roTok=inter=>{if(typeof lxDriveRoTok!=='function')throw new Error('Okuma izni modülü yok.');return lxDriveRoTok(inter)};
async function roCall(url,t,o){let r;for(let i=0;;i++){try{r=await fetch(url,{...(o||{}),headers:{Authorization:'Bearer '+t,...((o&&o.headers)||{})}});break}catch(e){if(i>=2)throw new Error('İnternet bağlantısı kurulamadı.');await new Promise(z=>setTimeout(z,700*2**i))}}if(r.status===401){localStorage.removeItem('lexora-gemtok');throw new Error('GIRIS')}if(r.status===404)throw new Error('ders dosyası Drive’da bulunamadı');if(!r.ok)throw new Error('Drive yanıtı '+r.status);return r}
// v849: kullanıcının kütüphanesinde olup depo kataloğunda olmayan kurslar ayrı 'lexora-depo-ek.json' listesinde durur (gemdrive.js lxDepoPush yazar); burada asıl katalogla birleşir
const EKN='lexora-depo-ek.json';let LOC=null;
// v1061: konuk, sahibin paylaştığı klasörün içine bakar (paylaşılan dosya ada göre aramada çıkmayabilir)
const gst=()=>typeof lxGuest==='function'&&lxGuest(),gIn=k=>gst()?"'"+lxGuest.dir[k]+"' in parents and ":'';
// v929: katalogda 'Sesli/Okuma' görünen ama videomap.js'de videosu bulunan ders Keşfet'te de Video sayılır (katalog dosyası değişmez).
const vidMark=d=>{try{if(typeof LX_VIDMAP==='object')for(const c of d&&d.courses||[]){const m=LX_VIDMAP[c.l];if(m)for(const x of c.les||[])if(x[3]!==2&&m[x[0]]&&m[x[0]][0]!=='~')x[3]=2}}catch(e){}return d};
const joinEk=(d,ek)=>vidMark(joinEk0(d,ek));
const joinEk0=(d,ek)=>{const L=ek&&Array.isArray(ek.courses)?ek.courses:[];if(!L.length)return d;const K=new Set(d.courses.map(c=>c.k)),N=new Set(d.courses.map(c=>c.l+':'+c.n));return{...d,courses:[...d.courses,...L.filter(c=>c&&!K.has(c.k)&&!N.has(c.l+':'+c.n))]}};
// LingQ kimliği olmayan kendi dersine/kursuna kalıcı sayısal kimlik
window.lxDepoId=x=>{if(x.lqid)return x.lqid;let a=5381,b=52711;for(const ch of String(x.id)){const c=ch.charCodeAt(0);a=(a*33^c)>>>0;b=(b*31+c)>>>0}return 7e12+(a%1e6)*1e6+b%1e6};
async function loadIndex(inter,force){if(IDX&&!force)return IDX;const loc=await cg();if(loc&&loc.data&&!force){LOC=loc;IDX=joinEk(loc.data,loc.ek);MT=loc.mt;fresh();return IDX}
 const t=await roTok(inter);return pull(t,loc)}
async function pull(t,loc){const f=((await(await roCall(API+'files?q='+q(gIn('ders')+"name='"+KAT+"' and trashed=false")+'&fields=files(id,modifiedTime,size)&orderBy=modifiedTime%20desc&pageSize=1',t)).json()).files||[])[0];
 let ek=(loc&&loc.ek)||null,ekmt=(loc&&loc.ekmt)||'';try{const g=((await(await roCall(API+'files?q='+q(gIn('ek')+"name='"+EKN+"' and trashed=false")+'&fields=files(id,modifiedTime,size)&orderBy=modifiedTime%20desc&pageSize=1',t)).json()).files||[])[0];if(g&&g.modifiedTime!==ekmt){const e=await(await roCall(API+'files/'+g.id+'?alt=media',t)).json();if(e&&Array.isArray(e.courses)){ek=e;ekmt=g.modifiedTime}}}catch(e){if(/GIRIS/.test(e.message))throw e}
 const keep=async(mt,data)=>{const same=loc&&loc.data===data&&loc.ek===ek;LOC={mt,data,ek,ekmt};if(!same){await cp(LOC);IDX=joinEk(data,ek)}else if(!IDX)IDX=joinEk(data,ek);MT=mt;return IDX};
 if(!f&&gst()&&!(loc&&loc.data))throw new Error('ders deposu '+((lxG.info()||{}).email||'bu Google')+' hesabına açık değil. Paylaşılan hesapla bağlan.');
 if(!f)return keep(MT||'',(loc&&loc.data)||{v:2,courses:[]});
 if(loc&&loc.data&&loc.mt===f.modifiedTime)return keep(loc.mt,loc.data);
 const data=await(await roCall(API+'files/'+f.id+'?alt=media',t)).json();if(!data||!Array.isArray(data.courses))throw new Error('Ders kataloğu okunamadı.');return keep(f.modifiedTime,data)}
// arka planda, soru sormadan: Drive'da daha yeni katalog varsa raflar yenilenir
let freshAt=0;async function fresh(){if(Date.now()-freshAt<10*60000)return;freshAt=Date.now();try{const t=await roTok(false),o=IDX;await pull(t,LOC||{mt:MT,data:o});if(IDX!==o){paint();cekRun()}}catch(e){}}
const haveSet=()=>{const s=new Set();for(const x of D.texts||[])if(x)s.add(x.l+':'+lxDepoId(x));return s};
async function courseFile(c,inter){if(cache.has(c.k))return cache.get(c.k);const t=await roTok(inter);let C;
 const r=await roCall(API+'files/'+c.p+'?alt=media',t,{headers:{Range:'bytes='+c.o+'-'+(c.o+c.z-1)}});let b=new Uint8Array(await r.arrayBuffer());if(b.length!==c.z)b=b.subarray(c.o,c.o+c.z);
 try{C=JSON.parse(new TextDecoder().decode(b))}catch(e){}if(!C||C.lqid!=c.lqid)throw new Error('Ders dosyası değişmiş; katalog yenilenmeli.');
 const P={courses:[C]};try{lxMdPack(P)}catch(e){}cache.clear();cache.set(c.k,P);return P}
// ---- cihaza ekleme: tek ders (açılır) ya da kursun tamamı
async function add(k,lqid,open){if(busy){try{toast('Önceki ders iniyor, birazdan tekrar dene.')}catch(e){}return}const c=(IDX&&IDX.courses||[]).find(x=>x.k===k);if(!c)return;busy=true;say(lqid?'Ders indiriliyor…':'Kurs indiriliyor ('+c.nl+' ders)…');
 try{const P=await courseFile(c,true),C=P.courses&&P.courses[0];if(!C)throw new Error('Depodaki kurs dosyası boş.');
  const ls=lqid?C.lessons.filter(x=>x.lqid==lqid):C.lessons;if(!ls.length)throw new Error('Ders depoda bulunamadı.');
  const r=importPackData({kind:'kelime-dersleri',v:2,from:'depo',at:Date.now(),courses:[{...C,cat:c.cat||C.cat||'',lvl:C.lvl||c.lvl||null,lessons:ls}]});
  say('');try{const one=lqid&&!open&&D.texts.find(x=>x&&x.l===c.l&&x.lqid==lqid);if(one&&window.lxLessonAdded)lxLessonAdded(one);else toast(lqid?'Ders eklendi':'✅ '+r.nL+' ders eklendi'+(r.nU?', '+r.nU+' ders güncellendi':''))}catch(e){}
  if(open&&lqid){const i=D.texts.findIndex(x=>x&&x.l===c.l&&x.lqid==lqid);const sh=document.getElementById('sh2');if(sh)sh.remove();if(i>=0){if(open===2)lxFinNext(i);else openL(i);return}}
  if(tab==='lib'&&document.querySelector('.depo #depoList'))draw();
  if(tab==='course'){document.getElementById('sh2')?.remove();const y=scrollY;draw();scrollTo(0,y);return}
  paint();const sh=document.getElementById('sh2');if(sh){if(sh.dataset.les)lessonSheet(k,sh.dataset.les);else courseSheet(k)}}
 catch(e){say('');try{toast(/GIRIS/.test(e.message)?'Google izni gerekli: tekrar dene.':'Olmadı: '+e.message)}catch(_){}}
 finally{busy=false}}
// ---- ekran
function say(t){msg=t||'';const e=document.getElementById('depoMsg');if(e){e.textContent=msg;e.hidden=!msg}}
const ORDER=['Temel Kurslar','Dil Öğrenme','Günlük Konuşma','Podcast','Haber','Kitaplar','Çocuk','Bilim ve Teknoloji','Tarih ve Politika','İş ve Kariyer','Kültür ve Yaşam','Eğlence','Müzik','Video','Diğer'];
const HUE=s=>{let h=0;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))%360;return h};
function rows(){const l=lang(),hv=haveSet(),qq=Q.trim().toLocaleLowerCase('tr');let cs=(IDX&&IDX.courses||[]).filter(c=>c.l===l);
 if(LV)cs=cs.filter(c=>c.lvl===LV);if(HV===1)cs=cs.filter(c=>own(c,hv)<c.nl);if(HV===2)cs=cs.filter(c=>own(c,hv)>0);if(qq)cs=cs.filter(c=>c.n.toLocaleLowerCase('tr').includes(qq)||(c.cat||'').toLocaleLowerCase('tr').includes(qq)||c.les.some(x=>String(x[1]).toLocaleLowerCase('tr').includes(qq)));
 if(KIND||LEN)cs=cs.filter(c=>c.les.some(lesOk));
 if(SORT==='az')cs.sort((a,b)=>a.n.localeCompare(b.n,'tr'));else if(SORT==='dur')cs.sort((a,b)=>(durOf(a)||1e9)-(durOf(b)||1e9)||a.n.localeCompare(b.n,'tr'));else
 cs.sort((a,b)=>(b.lk||0)-(a.lk||0)||(a.lvl||9)-(b.lvl||9)||a.n.localeCompare(b.n,'tr'));
 const by=new Map();for(const c of cs){const k=c.cat||'Diğer';if(!by.has(k))by.set(k,[]);by.get(k).push(c)}
 const cats=[...by.keys()].sort((a,b)=>{const x=ORDER.indexOf(a),y=ORDER.indexOf(b);return(x<0?99:x)-(y<0?99:y)||a.localeCompare(b,'tr')});return{cs,cats,by,hv}}
const ico=n=>typeof lxIcon==='function'?lxIcon(n,'solo'):'',lvn=n=>(typeof LQLV!=='undefined'&&LQLV[n])||'',NF=n=>Number(n||0).toLocaleString('tr');
const CICO={'Temel Kurslar':'star','Dil Öğrenme':'globe','Günlük Konuşma':'chat','Podcast':'headphones','Haber':'newspaper','Kitaplar':'books','Çocuk':'sparkles','Bilim ve Teknoloji':'tools','Tarih ve Politika':'clock','İş ve Kariyer':'chart','Kültür ve Yaşam':'home','Eğlence':'flame','Müzik':'speaker','Video':'video','Diğer':'folder'};
// kapak: çerçeveyi tamamen doldurur (v885; net görsel ve kadraj kapak.js'te); görsel yoksa renkli baş harf
const cover=(c,cls,inner)=>{const u=c.cover?H(c.cover):'',ini=H(String(c.n).replace(/[^\p{L}\p{N} ]/gu,'').trim().split(/\s+/).slice(0,2).map(w=>w[0]||'').join('').toLocaleUpperCase('tr'));return`<span class="kf-cv ${cls||''}" style="--kh:${HUE(c.n)}"><i aria-hidden="true">${ini}</i>${u?`<img class="kf-im" ${window.lxKap&&lxKap.is(c.cover)?lxKap.attr(c.cover):`src="${u}" onerror="this.remove()"`} alt="" loading="lazy">`:''}${inner||''}</span>`};
const own=(c,hv)=>c.les.reduce((n,x)=>n+(hv.has(c.l+':'+x[0])?1:0),0);
function cardHtml(c,hv){const got=own(c,hv);
 return`<button type="button" class="kf-card" onclick="depoCourse('${H(c.k)}')">${cover(c,'',(c.lvl?`<em class="kf-lvl">${H(lvn(c.lvl))}</em>`:'')+(got?`<em class="kf-own" title="Kütüphanende">${got>=c.nl?ico('check'):got+'/'+c.nl}</em>`:''))}<b>${H(c.n)}</b><small>${c.nl} ders</small></button>`}
// Öne çıkanlar: her kategoriden en beğenilen, henüz tamamı eklenmemiş kurs
function featured(cats,by,hv){const out=[];for(const k of cats){const c=by.get(k).find(c=>c.cover&&own(c,hv)<c.nl);if(c)out.push(c)}return out.sort((a,b)=>(b.lk||0)-(a.lk||0)).slice(0,8)}
// v1086 (L37): videolu kurslar rafı, bütün dillerde en üstte: A1–B2, kolaydan zora, aynı seviyede en beğenilen önce; tamamı ekli olan sona
function vidCourses(cs,hv){const f=c=>own(c,hv)>=c.nl?1:0;return cs.filter(c=>!(BAS(c)&&!f(c))&&c.lvl>=1&&c.lvl<=4&&c.les.filter(x=>x[3]===2).length>=c.nl*.6).sort((a,b)=>f(a)-f(b)||a.lvl-b.lvl||(b.lk||0)-(a.lk||0)||a.n.localeCompare(b.n,'tr'))}
// v1233 (D5): yeni başlayanlar rafı: Lexora'nın kendi A1–A2 videolu kursları (Mia & Leo) Keşfet'in en başında; tamamı eklenince raf kalkar, kurs kategorisinde durur
const BAS=c=>+c.lqid>=7100000050000&&+c.lqid<7100000060000;
function basCourses(cs,hv){return cs.filter(c=>BAS(c)&&own(c,hv)<c.nl).sort((a,b)=>(a.lvl||9)-(b.lvl||9)||a.n.localeCompare(b.n,'tr'))}
const featHtml=c=>`<button type="button" class="kf-feat" onclick="depoCourse('${H(c.k)}')">${cover(c)}<span class="kf-ft"><small>${H([c.cat,lvn(c.lvl)].filter(Boolean).join(' · '))}</small><b>${H(c.n)}</b><small>${c.nl} ders</small></span></button>`;
function paint(){const box=document.getElementById('depoList');if(!box)return;if(!IDX){box.innerHTML='<p class="depo-empty">Dersler okunuyor…</p>';return}
 document.querySelector('.depo')?.classList.toggle('cmp',!!(CAT||Q.trim()||FN()));{const fb=document.getElementById('depoFbtn');if(fb){const n=FN();fb.classList.toggle('on',!!n);fb.setAttribute('aria-label','Filtrele'+(n?': '+n+' seçili':''));fb.innerHTML=ico('filter')+(n?`<i class="lib-fn">${n}</i>`:'')}}const{cs,cats,by,hv}=rows(),l=lang(),all=(IDX.courses||[]).filter(c=>c.l===l),mine=all.reduce((s,c)=>s+own(c,hv),0);
 const st=document.getElementById('depoStat');if(st)st.innerHTML=all.length?`<span><b>${NF(all.length)}</b> kurs</span><span><b>${NF(all.reduce((s,c)=>s+c.nl,0))}</b> ders</span><span><b>${NF(mine)}</b> kütüphanende</span>`:'';
 const f=document.getElementById('depoFil');if(f)f.innerHTML=`<div class="kf-seg" role="tablist" aria-label="Gösterilecek kurslar">${['Hepsi','Ekli olmayan','Kütüphanemde'].map((t,n)=>`<button type="button" role="tab" aria-selected="${HV===n}" class="${HV===n?'on':''}" onclick="depoSet('hv',${n})">${t}</button>`).join('')}</div><div class="kf-lv" role="tablist" aria-label="Seviye">${[0,1,2,3,4,5,6].map(n=>`<button type="button" role="tab" aria-selected="${LV===n}" class="${LV===n?'on':''}" onclick="depoSet('lv',${n})">${n?H(lvn(n)||n):'Tüm seviyeler'}</button>`).join('')}</div>`;
 const no=(t,x)=>`<div class="kf-no">${ico(x)}<p>${t}</p></div>`;
 if(!all.length){box.innerHTML=no('Bu dil için henüz ders yok.','books');return}
 if(!cs.length){box.innerHTML=no(HV===2&&!Q.trim()?'Keşfet’ten eklediğin kurslar burada görünecek.':HV===1&&!Q.trim()?'Buradaki bütün kurslar zaten kütüphanende.':'Bu seçimle kurs bulunamadı.',HV===2?'books':'search');return}
 const sec=(k,n,btn)=>`<div class="kf-sec">${btn}<h3>${k} <small>${n}</small></h3>`;
 // tek kategori açık (Tümünü gör) ya da arama: ızgara; yoksa kategori rafları
 if(SHOW==='d'){const qq=Q.trim().toLocaleLowerCase('tr'),src=CAT?(by.get(CAT)||[]):cs,L=[];for(const c of src){const cm=!qq||c.n.toLocaleLowerCase('tr').includes(qq)||(c.cat||'').toLocaleLowerCase('tr').includes(qq);for(const x of c.les)if(lesOk(x)&&(cm||String(x[1]).toLocaleLowerCase('tr').includes(qq)))L.push([c,x])}
  if(SORT==='az')L.sort((a,b)=>String(a[1][1]).localeCompare(String(b[1][1]),'tr'));else if(SORT==='dur')L.sort((a,b)=>((+a[1][2]||1e9)-(+b[1][2]||1e9)));
  if(!L.length){box.innerHTML=no('Bu seçimle ders bulunamadı.','search');return}
  box.innerHTML=(CAT?sec(H(CAT),L.length,`<button type="button" class="kf-back" onclick="depoSet('cat','')" aria-label="Kategorilere dön">${ico('back')}</button>`):sec('Dersler',L.length,''))+`</div><div class="lib-dhits kf-lrows">${L.slice(0,LIM).map(([c,x])=>{const h=hv.has(c.l+':'+x[0]);return`<button type="button" class="depo-l${h?' has':''}" onclick="depoLesson('${H(c.k)}',${+x[0]})"><span class="depo-li" aria-hidden="true">${ico(x[3]===1?'headphones':x[3]===2?'video':'text')}</span><span class="depo-ln"><b>${H(x[1])}</b><small>${H([c.n,lvn(c.lvl),mm(x[2])].filter(Boolean).join(' · '))}</small></span><span class="depo-ls" aria-label="${h?'Kütüphanende':'Önizle'}">${ico(h?'check':'chevron')}</span></button>`}).join('')}</div>`+(L.length>LIM?`<button type="button" class="lx-btn lx-btn-secondary depo-more" onclick="depoSet('more')">Daha fazla göster (${L.length-LIM})</button>`:'');return}
 if(CAT||Q.trim()||FN()){const list=CAT?(by.get(CAT)||[]):cs;box.innerHTML=(CAT?sec(H(CAT),list.length,`<button type="button" class="kf-back" onclick="depoSet('cat','')" aria-label="Kategorilere dön">${ico('back')}</button>`):sec('Sonuçlar',list.length,''))+`</div><div class="kf-grid">${list.slice(0,LIM).map(c=>cardHtml(c,hv)).join('')}</div>`+(list.length>LIM?`<button type="button" class="lx-btn lx-btn-secondary depo-more" onclick="depoSet('more')">Daha fazla göster (${list.length-LIM})</button>`:'');return}
 const ft=HV===2?[]:featured(cats,by,hv);
 const vr=HV===2?[]:vidCourses(cs,hv);
 const bs=HV===2?[]:basCourses(cs,hv);
 box.innerHTML=(HV!==2&&/^(en|de|ru)$/.test(lang())?`<button type="button" class="lx-plcard kf-easy" onclick="feedEasy()"><span class="lx-plc-ico">${ico('newspaper')}</span><span class="lx-plc-tx"><b>Kolay haber, yazı ve video</b><small>A1–B1 · her gün yenilenir</small></span>${ico('chevron')}</button>`:'')+(bs.length?sec('Yeni başlayanlar',bs.length,`<span class="kf-ci" aria-hidden="true">${ico('star')}</span>`)+`</div><div class="kf-rail kf-frail kf-brail">${bs.map(featHtml).join('')}</div>`:'')+(vr.length?sec('Videolu dersler',vr.length,`<span class="kf-ci" aria-hidden="true">${ico('video')}</span>`)+`${vr.length>2?`<button type="button" class="kf-see" onclick="depoSet('kind','v')">Tümü ${ico('chevron')}</button>`:''}</div><div class="kf-rail kf-vrail">${vr.slice(0,24).map(c=>cardHtml(c,hv)).join('')}</div>`:'')+(ft.length>2?sec('Öne çıkanlar','',`<span class="kf-ci" aria-hidden="true">${ico('flame')}</span>`)+`</div><div class="kf-rail kf-frail">${ft.map(featHtml).join('')}</div>`:'')+cats.map(k=>{const list=by.get(k);return sec(H(k),list.length,`<span class="kf-ci" aria-hidden="true">${ico(CICO[k]||'folder')}</span>`)+`${list.length>2?`<button type="button" class="kf-see" onclick="depoSet('cat','${H(k)}')">Tümü ${ico('chevron')}</button>`:''}</div><div class="kf-rail">${list.slice(0,24).map(c=>cardHtml(c,hv)).join('')}</div>`}).join('')}
const local=(c,id)=>(D.texts||[]).findIndex(x=>x&&x.l===c.l&&lxDepoId(x)==id),mm=s=>s?Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0'):'';
function sheet(html,les){const old=document.getElementById('sh2');if(old)old.remove();const m=document.createElement('div');m.id='sh2';if(les)m.dataset.les=les;m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh depo-sh" role="dialog" aria-modal="true">${html}</div>`;document.body.appendChild(m);return m}
function filterSheet(){const old=document.getElementById('sh2'),top=old&&old.querySelector('.lfs')?old.querySelector('.lfs').scrollTop:0,{cs}=rows(),n=FN(),nL=cs.reduce((a,c)=>a+c.les.filter(lesOk).length,0);
 const g=(cls,arr,cur,key)=>`<div class="lfs-grid ${cls}">${arr.map(([v,t,sub])=>`<button type="button" class="${cur===v?'on':''}" aria-pressed="${cur===v}" onclick="depoSet('${key}',${typeof v==='number'?v:"'"+v+"'"})"><b>${t}</b>${sub&&!/^[a-z]+$/.test(sub)?`<small>${sub}</small>`:''}</button>`).join('')}</div>`;
 const m=sheet(`<div class="lfs-head"><b>Filtrele</b><span class="kf-fx">${n?'<button type="button" class="lfs-clear" onclick="depoSet(\'clear\')">Temizle</button>':''}${X()}</span></div>
 <span class="lfs-t">Göster</span>${g('kf-f2',[['k','Kurslar'],['d','Dersler']],SHOW,'show')}
 <span class="lfs-t">Tür</span>${g('lfs-st',KINDS,KIND,'kind')}
 <span class="lfs-t">Süre</span>${g('lfs-st',LENS,LEN,'len')}
 <span class="lfs-t">Sırala</span>${g('lfs-st',SORTS,SORT,'sort')}
 <div class="lfs-foot"><button type="button" class="lfs-go" onclick="this.closest('#sh2').remove()">${SHOW==='d'?NF(nL)+' dersi göster':NF(cs.length)+' kursu göster'}</button></div>`);
 const b=m.querySelector('.msh');b.classList.remove('depo-sh');b.classList.add('lfs','kf-fs');if(top)b.scrollTop=top}
window.depoFilter=filterSheet;
const X=()=>`<button type="button" class="depo-x" aria-label="Kapat" onclick="document.getElementById('sh2').remove()">${ico('close')}</button>`;
// Kursu ekle / Kursa git: kurs ve ders penceresinde aynı düğme
function courseBtn(c,cls){const got=own(c,haveSet());return got>=c.nl?`<button type="button" class="lx-btn ${cls} depo-all" onclick="depoOpenC('${H(c.k)}')">${ico('bookopen')}<span>Kursa git</span></button>`:`<button type="button" class="lx-btn ${cls} depo-all" onclick="depoAdd('${H(c.k)}')">${ico('plus')}<span>${got?'Kalan '+(c.nl-got)+' dersi ekle':'Kursu ekle · '+c.nl+' ders'}</span></button>`}
const dsc=t=>{t=String(t||'').trim();return t.length>=158&&!/[.!?…]$/.test(t)?t.replace(/\s+\S*$/,'')+'…':t};
function courseSheet(k){const c=(IDX.courses||[]).find(x=>x.k===k);if(!c)return;const hv=haveSet(),got=own(c,hv),sec=c.les.reduce((a,x)=>a+(+x[2]||0),0),chip=(i,t)=>t?`<span>${i?ico(i):''}${H(t)}</span>`:'';
 sheet(`<div class="dp-hero">${cover(c,'dp-ban')}${X()}<div class="dp-ht"><b>${H(c.n)}</b></div></div>
 <div class="dp-scroll"><div class="dp-chips">${chip('',lvn(c.lvl))}${chip(CICO[c.cat]||'folder',c.cat||'Diğer')}${chip('text',c.nl+' ders')}${chip('clock',sec>=60?(sec>=3600?Math.floor(sec/3600)+' sa ':'')+Math.floor(sec%3600/60)+' dk':'')}</div>
 ${got?`<div class="dp-prog"><i style="width:${Math.round(100*got/c.nl)}%"></i></div><small class="dp-got">${got>=c.nl?'Kursun tamamı kütüphanende':'Kütüphanende '+got+' / '+c.nl+' ders'}</small>`:''}
 ${c.desc?`<p class="depo-desc">${H(dsc(c.desc))}</p>`:''}
 <div class="depo-les">${c.les.map((x,i)=>{const h=hv.has(c.l+':'+x[0]);return`<button type="button" class="depo-l${h?' has':''}" onclick="depoLesson('${H(c.k)}',${+x[0]})"><span class="depo-li" aria-hidden="true">${ico(x[3]===1?'headphones':x[3]===2?'video':'text')}</span><span class="depo-ln"><b>${H(x[1])}</b><small>${H([(i+1)+'. ders',mm(x[2])].filter(Boolean).join(' · '))}</small></span><span class="depo-ls" aria-label="${h?'Kütüphanende':'Önizle'}">${ico(h?'check':'chevron')}</span></button>`}).join('')}</div></div>
 <div class="dp-act">${courseBtn(c,'lx-btn-primary')}</div>`)}
// v820: ders önizleme — hiçbir şey eklemeden metnin başı, Türkçesi, sesi ve kendi kelimelerine göre yeni kelime sayısı
let seq=0;
async function lessonSheet(k,id){const c=(IDX.courses||[]).find(x=>x.k===k),x=c&&c.les.find(z=>z[0]==id);if(!x)return;const my=++seq,at=local(c,id);
 const m=sheet(`<div class="dp-top"><button type="button" class="depo-x" aria-label="Kursa dön" onclick="depoCourse('${H(k)}')">${ico('back')}</button><div class="dp-tt"><b>${H(x[1])}</b><small>${H([lvn(c.lvl),mm(x[2]),c.n].filter(Boolean).join(' · '))}</small></div>${X()}</div>
 <div class="dp-body" id="dpBody"><p class="depo-empty">Önizleme hazırlanıyor…</p></div>
 <div class="dp-act"><button type="button" class="lx-btn lx-btn-primary" onclick="${at>=0?`depoOpenL('${H(k)}',${+id})`:`depoAdd('${H(k)}',${+id},1)`}">${ico(at>=0?'bookopen':'plus')}<span>${at>=0?'Dersi aç':'Dersi ekle ve aç'}</span></button>${courseBtn(c,'lx-btn-secondary')}</div>`,id);
 const box=()=>my===seq&&m.isConnected?m.querySelector('#dpBody'):null;
 try{const P=await courseFile(c,true),L=P.courses[0].lessons.find(z=>z.lqid==id),b=box();if(!b)return;if(!L)throw new Error('Ders depoda bulunamadı.');
  const S=(Array.isArray(L.sents)&&L.sents.length?L.sents:String(L.t||'').split(/\n+/).map(t=>[t,''])).filter(z=>String(z[0]||'').trim()),t=S.map(z=>z[0]).join('\n');let st=null;try{st=lessonStats({id:'dp',l:c.l,n:'',t})}catch(e){}
  const au=/^https:/.test(L.au||'')?L.au:'',yt=[L.yt,L.videoUrl,(v=>v?'https://www.youtube.com/watch?v='+v:'')(lxVidStrong({l:c.l,lqid:id}))].find(v=>typeof ytId==='function'&&v&&ytId({yt:v})),n=12;
  b.innerHTML=`${st&&t?`<div class="dp-st"><span><b>${st.u}</b>farklı kelime</span><span><b class="lnb">${st.nwC}</b>yeni · %${st.neu}</span><span><b class="lny">${st.lq}</b>öğreniyorum</span><span><b class="lnw">${st.knC}</b>biliyorum</span></div>`:''}${typeof lxMp4==='function'&&lxMp4({yt:L.yt})?`<video class="dp-mp4" controls playsinline preload="none" src="${H(L.yt)}"${/^https:/.test(L.cover||c.cover||'')?` poster="${H(L.cover||c.cover)}"`:''}></video>`:au?`<audio class="dp-au" controls preload="none" src="${H(au)}"></audio>`:yt?`<div class="dp-yt"><img src="https://i.ytimg.com/vi/${H(ytId({yt}))}/hqdefault.jpg" alt="" onerror="this.parentNode.remove()"><span>▶ Video dersi</span></div>`:''}
  <div class="dp-tx">${S.slice(0,n).map(z=>`<p><span>${H(z[0])}</span>${z[1]?`<small>${H(z[1])}</small>`:''}</p>`).join('')||(L.ask?'<p>Bu videonun yazısı, dersi ekledikten sonra kendiliğinden gelir.</p>':'<p>Bu dersin metni yok, yalnız ses.</p>')}${S.length>n?`<p class="dp-more">… toplam ${S.length} cümle</p>`:''}</div>`;
  const a=b.querySelector('audio');if(a){a.ontimeupdate=a.onplaying=()=>{if(!a.isConnected)a.pause()};a.onerror=()=>{if(a.networkState===3)a.remove()}}}
 catch(e){const b=box();if(b)b.innerHTML=`<p class="depo-empty">${/GIRIS/.test(e.message)?'Google izni gerekli.':'Önizleme açılamadı: '+H(e.message)}</p><button type="button" class="lx-btn lx-btn-secondary depo-more" onclick="depoLesson('${H(k)}',${+id})">Tekrar dene</button>`}}
function openLes(k,id){const c=(IDX.courses||[]).find(x=>x.k===k),i=c?local(c,id):-1;if(i<0)return;document.getElementById('sh2')?.remove();openL(i)}
function openCrs(k){const c=(IDX.courses||[]).find(x=>x.k===k);if(!c)return;const t=D.texts[c.les.map(x=>local(c,x[0])).find(i=>i>=0)],o=t&&courseOf(t.c);if(!o)return;document.getElementById('sh2')?.remove();openC(o.id)}
// v848: Keşfet'in üstü: en üstte arama, altında iki eşit bölüm: 'Dersleri keşfet' | 'Güncel keşfet'. Güncel açıkken aramaya dokununca ders aramasına geçilir
window.depoTop=on=>{const b=(k,i,t,s,go)=>`<button type="button" role="tab" aria-selected="${on===k}" class="${on===k?'on':''}" onclick="${go}">${ico(i)}<span><b>${t}</b><small>${s}</small></span></button>`;
 return`<div class="kf-top">${lxSq({cls:'kf-q',lens:ico('search'),hint:'Aradığınız kursun, dersin veya konunun adını yazın',attrs:`aria-label="Keşfette ara" value="${on==='d'?H(Q):''}" ${on==='d'?`oninput="depoSet('q',this.value)"`:`onfocus="tab='depo';draw();document.querySelector('.depo .kf-q input')?.focus()"`}`})}${on==='d'?`<button type="button" id="depoFbtn" class="lib-fbtn" onclick="depoFilter()" aria-label="Filtrele">${ico('filter')}</button>`:''}</div>
 <div class="kf-two" role="tablist" aria-label="Keşfet bölümü">${b('d','books','Dersleri keşfet','Kurs ve kitaplar',on==='d'?'':"tab='depo';draw();scrollTo(0,0)")}${b('g','newspaper','Güncel keşfet','Haber ve makaleler',on==='g'?'':"tab='lib';libSet('feed')")}</div>`};
window.depoScreen=function(v){v.innerHTML=`<div class="depo">${depoTop('d')}<header class="kf-hero"><span class="kf-orb" aria-hidden="true">${ico('globe')}</span><h2>Keşfet</h2><p>Kapağa dokun, dersi dinle ve oku; beğenirsen kütüphanene ekle.</p><div id="depoStat" class="kf-stat"></div></header>
 <div id="depoFil" class="depo-fil"></div><div id="depoMsg" class="depo-msg" role="status"${msg?'':' hidden'}>${H(msg)}</div><div id="depoList" class="depo-list"></div>
 <button type="button" class="lx-btn lx-btn-secondary depo-ref" onclick="depoRefresh()">${ico('repeat')}<span>Listeyi yenile</span></button></div>`;
 openList()};
// v1062: listeyi doldurur (Keşfet ekranı ve boş kütüphane aynı yolu kullanır)
function openList(){paint();if(CAT||Q.trim())document.querySelector('.depo').classList.add('cmp');if(!IDX)loadIndex(false).then(paint).catch(e=>{const b=document.getElementById('depoList');if(/GIRIS/.test(e.message)){if(b)b.innerHTML='<p class="depo-empty depo-gate">Dersleri görmek için Google Drive’a bir kez bağlan.</p><button type="button" class="lx-btn lx-btn-primary depo-more" onclick="depoRefresh()">Drive’a bağlan</button><p class="depo-empty depo-gate">Bağlanmadan da başlayabilirsin:</p><button type="button" class="lx-btn lx-btn-secondary depo-more depo-own" onclick="lxGoAdd(\'paste\')">'+ico('clipboard')+'<span>Metin yapıştır</span></button>'/* v1266 (M24) */}else{if(b)b.innerHTML='';say('Dersler okunamadı: '+e.message)}});else fresh()}
// v1062 (Pilot 27.12: "kütüphane açıldığında kategoriler gözükmeli, hemen ekli olmamalı"): kütüphanesinde hiç ders olmayan kullanıcı 'Tümü'nde depodaki kategorileri görür; hiçbir şey kendiliğinden eklenmez
window.depoEmbed=()=>{Q='';CAT='';LV=0;HV=0;SHOW='k';KIND='';LEN=0;SORT='lk';LIM=40;setTimeout(()=>{if(document.getElementById('depoList'))openList()},0);return`<div class="depo"><div class="sec"><h3>Hazır dersler</h3></div><p class="depo-empty">Kütüphanen boş. Bir kapağa dokun, beğenirsen ekle.</p><div id="depoMsg" class="depo-msg" role="status"${msg?'':' hidden'}>${H(msg)}</div><div id="depoList" class="depo-list"></div></div>`};
window.depoSet=(k,v)=>{if(k==='q'){Q=v;LIM=40}else if(k==='lv'){LV=v;LIM=40}else if(k==='hv'){HV=v;LIM=40}else if(k==='cat'){CAT=v;LIM=40;try{scrollTo(0,0)}catch(e){}}else if(k==='more')LIM+=60;else if(k==='show'){SHOW=v;LIM=40}else if(k==='kind'){KIND=KIND===v?'':v;LIM=40}else if(k==='len'){LEN=LEN===v?0:v;LIM=40}else if(k==='sort'){SORT=v;LIM=40}else if(k==='clear'){SHOW='k';KIND='';LEN=0;SORT='lk';LIM=40}
 paint();if(/^(show|kind|len|sort|clear)$/.test(k)&&document.querySelector('#sh2 .kf-fs'))filterSheet()};
// v888 (Pilot): kütüphanedeki arama Keşfet'teki dersleri de bulur ("LingQ'dan eklenmiş olması lazım ama bulamıyorum"). Henüz kütüphanede olmayan
// ders ve kurslar ayrı bölümde çıkar; dokununca Keşfet'teki önizleme / kurs penceresi açılır. Katalog cihazdaki kopyadan okunur, soru sormaz.
const lowC=new WeakMap(),low=c=>{let a=lowC.get(c);if(!a){a={n:String(c.n).toLocaleLowerCase('tr'),cat:String(c.cat||'').toLocaleLowerCase('tr'),les:c.les.map(x=>String(x[1]).toLocaleLowerCase('tr'))};lowC.set(c,a)}return a};
window.lxDepoReady=()=>IDX?Promise.resolve(true):loadIndex(false).then(()=>!!IDX).catch(()=>false);
window.lxDepoHits=function(q,l){const qq=String(q||'').trim().toLocaleLowerCase('tr');if(!qq||!IDX)return'';const hv=haveSet(),L=[],C=[];
 for(const c of IDX.courses||[]){if(c.l!==l)continue;const a=low(c),got=own(c,hv);if(got<c.nl&&(a.n.includes(qq)||a.cat===qq))C.push(c);for(let i=0;i<a.les.length;i++)if(a.les[i].includes(qq)&&!hv.has(c.l+':'+c.les[i][0]))L.push([c,c.les[i],i])}
 if(!L.length&&!C.length)return'';const by=(a,b)=>(b.lk||0)-(a.lk||0)||a.n.localeCompare(b.n,'tr');C.sort(by);L.sort((a,b)=>(a[1][1].length-b[1][1].length)||by(a[0],b[0]));
 const row=(k,id,i,t,s)=>`<button type="button" class="depo-l" onclick="${id==null?`depoCourse('${H(k)}')`:`depoLesson('${H(k)}',${+id})`}"><span class="depo-li" aria-hidden="true">${ico(i)}</span><span class="depo-ln"><b>${H(t)}</b><small>${H(s)}</small></span><span class="depo-ls" aria-hidden="true">${ico('chevron')}</span></button>`;
 return`<div class="sec"><h3>Keşfet’te bulunanlar <small>${L.length+C.length}</small></h3></div><div class="lib-dhits">${L.slice(0,30).map(([c,x])=>row(c.k,x[0],x[3]===1?'headphones':x[3]===2?'video':'text',x[1],[c.n,lvn(c.lvl),mm(x[2])].filter(Boolean).join(' · '))).join('')}${C.slice(0,12).map(c=>row(c.k,null,'books',c.n,['Kurs',lvn(c.lvl),c.nl+' ders'].filter(Boolean).join(' · '))).join('')}</div>`+(L.length>30||C.length>12?`<button type="button" class="lx-btn lx-btn-secondary depo-more" onclick="depoSet('q',libQ);go('depo')">Hepsini Keşfet’te gör</button>`:'')};
// v937 (Pilot 25.12: "kursuna git diyorum, başka ders yok gibi; TED Talks toplu bir kurs değil mi?"): Keşfet'ten TEK ders eklenen kursun ekranında ve ders içindeki
// 'Kurstaki dersler' listesinde kursun depodaki kalan dersleri de görünür. Katalog cihazdaki kopyadan okunur, soru sormaz. Özel kurs (priv) ve toplama kurslar ('Derslerim') eşlenmez.
function depoOf(c){if(!c||c.priv||c.hx||!IDX)return null;const ids=new Set(lessonsOf(c.id).map(([t])=>String(lxDepoId(t)))),nm=s=>String(s||'').trim().toLocaleLowerCase('tr'),K=(IDX.courses||[]).filter(k=>k.l===c.l),n=k=>k.les.reduce((a,x)=>a+(ids.has(String(x[0]))?1:0),0);
 return(c.lqid&&K.find(k=>k.lqid==c.lqid))||K.filter(k=>nm(k.n)===nm(c.n)).map(k=>[n(k),k]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).map(x=>x[1])[0]||null}
const LIM0=8;let openAll='';
window.lxDepoRest=c=>{const k=depoOf(c);if(!k)return null;const hv=haveSet(),L=k.les.map((x,i)=>[x,i]).filter(([x])=>!hv.has(k.l+':'+x[0]));return{k,L,have:k.nl-L.length}};
window.lxDepoRestHtml=c=>{const r=lxDepoRest(c);if(!r||!r.L.length)return'';const{k,L}=r,all=openAll===k.k,S=all?L:L.slice(0,LIM0);
 return`<div class="sec"><h3>Kursun kalan dersleri <small>${L.length}</small></h3></div><p class="crs-rest-n">Kütüphanende ${r.have} / ${k.nl} ders var. Bir derse dokun: önizle, beğenirsen ekle.</p><button type="button" class="lx-btn lx-btn-primary crs-rest-all" onclick="depoAdd('${H(k.k)}')">${ico('plus')}<span>Kalan ${L.length} dersin hepsini ekle</span></button>
 <div class="lib-dhits">${S.map(([x,i])=>`<button type="button" class="depo-l" onclick="depoLesson('${H(k.k)}',${+x[0]})"><span class="depo-li" aria-hidden="true">${ico(x[3]===1?'headphones':x[3]===2?'video':'text')}</span><span class="depo-ln"><b>${H(x[1])}</b><small>${H([(i+1)+'. ders',mm(x[2])].filter(Boolean).join(' · '))}</small></span><span class="depo-ls" aria-hidden="true">${ico('chevron')}</span></button>`).join('')}</div>${S.length<L.length?`<button type="button" class="lx-btn lx-btn-secondary depo-more" onclick="lxDepoRestAll('${H(k.k)}')">Hepsini göster (${L.length})</button>`:''}`};
function restPaint(){if(tab!=='course')return;const e=document.getElementById('crsRest'),c=courseOf(D.curCourse);if(!e||!c)return;e.innerHTML=lxDepoRestHtml(c);
 const r=lxDepoRest(c),n=document.getElementById('crsN'),t=document.getElementById('crsTop');if(!r||!r.L.length){if(t)t.innerHTML='';return}const dn=lessonsOf(c.id).filter(([x])=>x.done).length;
 if(n)n.textContent=`${r.k.nl} dersin ${r.have} tanesi kütüphanende · ${dn} bitti`;if(t)t.innerHTML=`<button type="button" class="crs-more" onclick="document.getElementById('crsRest').scrollIntoView({behavior:'smooth',block:'start'})">${ico('books')}<span>Bu kursta ${r.L.length} ders daha var</span>${ico('down')}</button>`}
window.lxDepoRestAll=k=>{openAll=k;restPaint()};window.lxDepoRestFill=()=>lxDepoReady().then(ok=>{if(ok)restPaint()});
// v1193 (Pilot 29.12: "dersleri depoda tut… birkaç örneği ve Oliver Twist'i benim Lexora'ma çek"): katalogdaki 'cek' listesi yalnız SAHİBİN
// cihazında, soru sormadan bir kez kütüphaneye iner: [{k:'en:7100000035000',at:…}] kursun tamamı, {k,ids:[lqid…]} yalnız o dersler. Konukta çalışmaz.
// Yapılan D.depoCek['k|at'] ile tutulur (eşitlenir, öbür cihaz yeniden indirmez); aynı ders ikinci kez gelirse importPackData günceller, kopya açmaz.
let cekBusy=false;async function cekRun(){if(cekBusy||gst()||!IDX||typeof D==='undefined'||!D)return 0;const L=[...(Array.isArray(IDX.cek)?IDX.cek:[]),...(Array.isArray(IDX.cekYeni)?IDX.cekYeni:[])];/* cekYeni (v1234): yazısız video kursları; eski sürüm bunları boş sanıp atlamasın diye ayrı listede */if(!L.length)return 0;cekBusy=true;let n=0;
 try{const done=D.depoCek&&typeof D.depoCek==='object'?D.depoCek:(D.depoCek={});for(const e of L){const key=e&&e.k?e.k+'|'+(e.at||0):'';if(!key||done[key])continue;const c=(IDX.courses||[]).find(x=>x.k===e.k);if(!c)continue;
  try{const P=await courseFile(c,false),C=P.courses&&P.courses[0];if(!C)continue;const ids=Array.isArray(e.ids)&&e.ids.length?new Set(e.ids.map(String)):null,ls=(C.lessons||[]).filter(x=>!ids||ids.has(String(x.lqid)));if(!ls.length)continue;
   const r=importPackData({kind:'kelime-dersleri',v:2,from:'depo',at:Date.now(),courses:[{...C,cat:c.cat||C.cat||'',lvl:C.lvl||c.lvl||null,lessons:ls}]});done[key]=Date.now();n+=r.nL||0;try{save()}catch(_){}}
  catch(err){}}
  if(n){try{toast('📚 Kütüphanene '+n+' yeni ders geldi')}catch(_){}try{if(tab==='lib'||tab==='home')draw()}catch(_){}}}finally{cekBusy=false}return n}
window.lxDepoCek=cekRun;
setTimeout(function cekBoot(){try{if(!window.booted||typeof D==='undefined')return setTimeout(cekBoot,3000);if(gst())return;loadIndex(false).then(()=>cekRun()).catch(()=>{})}catch(e){}},9000);
window.depoCourse=courseSheet;window.depoLesson=lessonSheet;window.depoOpenL=openLes;window.depoOpenC=openCrs;window.depoAdd=add;
window.depoRefresh=()=>{say('Liste yenileniyor…');return loadIndex(true,true).then(()=>{say('');paint()}).catch(e=>say('Olmadı: '+(/GIRIS/.test(e.message)?'Google izni alınamadı.':e.message)))};
window.depoDebug={loadIndex,main:async()=>{await loadIndex(false);return(LOC&&LOC.data)||null},get idx(){return IDX},set idx(v){IDX=v},reset(){IDX=null;LOC=null;MT='';freshAt=0;cache.clear()},wipe:()=>cp(null)};
})();
