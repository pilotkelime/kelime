// v787: Ders Deposu — dersler Drive'da durur, cihaza yalnız istenen ders/kurs iner (Pilot: "resimler gibi; telefonum dolmayacak,
// açtığım ders otomatik eklenecek, istersem kursun tamamını ekleyeceğim").
// v792 düzen: Claude bir KATALOG hazırlar (lexora-depo-katalog.json, v2): kurs → hangi Drive paketinde (p), hangi bayt aralığında (o,z).
// Telefon paketleri indirip yeniden YÜKLEMEZ; yalnız kataloğu (~1 MB) ve açılan kursun baytlarını OKUR (drive.readonly, gemdrive.js izni).
// Drive'a hiç yazmadığı için yedeklemeyle çakışamaz. Paket dosyası silinir/değişirse kurs okunamaz → katalog yeniden üretilmeli.
// Eski düzen (v787–v791: telefonda kurulan "Lexora Depo" klasörü) kaldırıldı.
(function(){
const API='https://www.googleapis.com/drive/v3/';
let IDX=null,MT='',busy=false,msg='',Q='',LV=0,CAT='',LIM=40;const cache=new Map();
const H=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const q=s=>encodeURIComponent(s);
// ---- katalog (cihazda ayrı küçük veritabanında önbellek; yedeğe girmez)
const KAT='lexora-depo-katalog.json';
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('lexora-depo',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const cg=async()=>{try{const d=await idb();return await new Promise(ok=>{const q=d.transaction('k').objectStore('k').get('kat');q.onsuccess=()=>{ok(q.result||null);d.close()};q.onerror=()=>{ok(null);d.close()}})}catch(e){return null}};
const cp=async v=>{try{const d=await idb();await new Promise(ok=>{const t=d.transaction('k','readwrite');t.objectStore('k').put(v,'kat');t.oncomplete=t.onerror=t.onabort=()=>{ok();d.close()}})}catch(e){}};
const roTok=inter=>{if(typeof lxDriveRoTok!=='function')throw new Error('Okuma izni modülü yok.');return lxDriveRoTok(inter)};
async function roCall(url,t,o){let r;for(let i=0;;i++){try{r=await fetch(url,{...(o||{}),headers:{Authorization:'Bearer '+t,...((o&&o.headers)||{})}});break}catch(e){if(i>=2)throw new Error('İnternet bağlantısı kurulamadı.');await new Promise(z=>setTimeout(z,700*2**i))}}if(r.status===401){localStorage.removeItem('lexora-gemtok');throw new Error('GIRIS')}if(r.status===404)throw new Error('ders dosyası Drive’da bulunamadı');if(!r.ok)throw new Error('Drive yanıtı '+r.status);return r}
async function loadIndex(inter,force){if(IDX&&!force)return IDX;const loc=await cg();if(loc&&loc.data&&!force){IDX=loc.data;MT=loc.mt;fresh();return IDX}
 const t=await roTok(inter);return pull(t,loc)}
async function pull(t,loc){const f=((await(await roCall(API+'files?q='+q("name='"+KAT+"' and trashed=false")+'&fields=files(id,modifiedTime,size)&orderBy=modifiedTime%20desc&pageSize=1',t)).json()).files||[])[0];
 if(!f){IDX=(loc&&loc.data)||{v:2,courses:[]};return IDX}
 if(loc&&loc.data&&loc.mt===f.modifiedTime){IDX=loc.data;MT=loc.mt;return IDX}
 const data=await(await roCall(API+'files/'+f.id+'?alt=media',t)).json();if(!data||!Array.isArray(data.courses))throw new Error('Ders kataloğu okunamadı.');await cp({mt:f.modifiedTime,data});IDX=data;MT=f.modifiedTime;return IDX}
// arka planda, soru sormadan: Drive'da daha yeni katalog varsa raflar yenilenir
let freshAt=0;async function fresh(){if(Date.now()-freshAt<10*60000)return;freshAt=Date.now();try{const t=await roTok(false),o=IDX;await pull(t,{mt:MT,data:o});if(IDX!==o)paint()}catch(e){}}
const haveSet=()=>{const s=new Set();for(const x of D.texts||[])if(x&&x.lqid)s.add(x.l+':'+x.lqid);return s};
async function courseFile(c,inter){if(cache.has(c.k))return cache.get(c.k);const t=await roTok(inter);let C;
 const r=await roCall(API+'files/'+c.p+'?alt=media',t,{headers:{Range:'bytes='+c.o+'-'+(c.o+c.z-1)}});let b=new Uint8Array(await r.arrayBuffer());if(b.length!==c.z)b=b.subarray(c.o,c.o+c.z);
 try{C=JSON.parse(new TextDecoder().decode(b))}catch(e){}if(!C||C.lqid!=c.lqid)throw new Error('Ders dosyası değişmiş; katalog yenilenmeli.');
 const P={courses:[C]};cache.clear();cache.set(c.k,P);return P}
// ---- cihaza ekleme: tek ders (açılır) ya da kursun tamamı
async function add(k,lqid,open){if(busy){try{toast('Önceki ders iniyor, birazdan tekrar dene.')}catch(e){}return}const c=(IDX&&IDX.courses||[]).find(x=>x.k===k);if(!c)return;busy=true;say(lqid?'Ders indiriliyor…':'Kurs indiriliyor ('+c.nl+' ders)…');
 try{const P=await courseFile(c,true),C=P.courses&&P.courses[0];if(!C)throw new Error('Depodaki kurs dosyası boş.');
  const ls=lqid?C.lessons.filter(x=>x.lqid==lqid):C.lessons;if(!ls.length)throw new Error('Ders depoda bulunamadı.');
  const r=importPackData({kind:'kelime-dersleri',v:2,from:'depo',at:Date.now(),courses:[{...C,cat:c.cat||C.cat||'',lvl:C.lvl||c.lvl||null,lessons:ls}]});
  say('');try{toast(lqid?'Ders eklendi':'✅ '+r.nL+' ders eklendi'+(r.nU?', '+r.nU+' ders güncellendi':''))}catch(e){}
  if(open&&lqid){const i=D.texts.findIndex(x=>x&&x.l===c.l&&x.lqid==lqid);const sh=document.getElementById('sh2');if(sh)sh.remove();if(i>=0){openL(i);return}}
  paint();const sh=document.getElementById('sh2');if(sh){if(sh.dataset.les)lessonSheet(k,sh.dataset.les);else courseSheet(k)}}
 catch(e){say('');try{toast(/GIRIS/.test(e.message)?'Google izni gerekli: tekrar dene.':'Olmadı: '+e.message)}catch(_){}}
 finally{busy=false}}
// ---- ekran
function say(t){msg=t||'';const e=document.getElementById('depoMsg');if(e){e.textContent=msg;e.hidden=!msg}}
const ORDER=['Temel Kurslar','Dil Öğrenme','Günlük Konuşma','Podcast','Haber','Kitaplar','Çocuk','Bilim ve Teknoloji','Tarih ve Politika','İş ve Kariyer','Kültür ve Yaşam','Eğlence','Müzik','Video','Diğer'];
const HUE=s=>{let h=0;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))%360;return h};
function rows(){const l=lang(),hv=haveSet(),qq=Q.trim().toLocaleLowerCase('tr');let cs=(IDX&&IDX.courses||[]).filter(c=>c.l===l);
 if(LV)cs=cs.filter(c=>c.lvl===LV);if(qq)cs=cs.filter(c=>c.n.toLocaleLowerCase('tr').includes(qq)||(c.cat||'').toLocaleLowerCase('tr').includes(qq)||c.les.some(x=>String(x[1]).toLocaleLowerCase('tr').includes(qq)));
 cs.sort((a,b)=>(b.lk||0)-(a.lk||0)||(a.lvl||9)-(b.lvl||9)||a.n.localeCompare(b.n,'tr'));
 const by=new Map();for(const c of cs){const k=c.cat||'Diğer';if(!by.has(k))by.set(k,[]);by.get(k).push(c)}
 const cats=[...by.keys()].sort((a,b)=>{const x=ORDER.indexOf(a),y=ORDER.indexOf(b);return(x<0?99:x)-(y<0?99:y)||a.localeCompare(b,'tr')});return{cs,cats,by,hv}}
function cardHtml(c,hv){const lv=typeof LQLV!=='undefined'?LQLV:[],got=c.les.filter(x=>hv.has(c.l+':'+x[0])).length,ini=H(String(c.n).replace(/[^\p{L}\p{N} ]/gu,'').trim().split(/\s+/).slice(0,2).map(w=>w[0]||'').join('').toLocaleUpperCase('tr'));
 return`<button type="button" class="kf-card" onclick="depoCourse('${H(c.k)}')"><span class="kf-cv" style="--kh:${HUE(c.n)}"><i aria-hidden="true">${ini}</i>${c.cover?`<img src="${H(c.cover)}" alt="" loading="lazy" onerror="this.remove()">`:''}${got?`<em>${got>=c.nl?'✓':got+'/'+c.nl}</em>`:''}</span><b>${H(c.n)}</b><small>${H([lv[c.lvl]||'',c.nl+' ders'].filter(Boolean).join(' · '))}</small></button>`}
function paint(){const box=document.getElementById('depoList');if(!box)return;if(!IDX){box.innerHTML='<p class="depo-empty">Dersler okunuyor…</p>';return}
 const{cs,cats,by,hv}=rows(),l=lang(),all=(IDX.courses||[]).filter(c=>c.l===l),lv=typeof LQLV!=='undefined'?LQLV:[];
 const st=document.getElementById('depoStat');if(st)st.textContent=all.length?all.length+' kurs · '+all.reduce((s,c)=>s+c.nl,0)+' ders · cihazında '+all.reduce((s,c)=>s+c.les.filter(x=>hv.has(c.l+':'+x[0])).length,0)+' ders':'';
 const f=document.getElementById('depoFil');if(f)f.innerHTML=`<div class="kf-lv" role="tablist" aria-label="Seviye">${[0,1,2,3,4,5,6].map(n=>`<button type="button" role="tab" aria-selected="${LV===n}" class="${LV===n?'on':''}" onclick="depoSet('lv',${n})">${n?H(lv[n]||n):'Tüm seviyeler'}</button>`).join('')}</div>`;
 if(!all.length){box.innerHTML='<p class="depo-empty">Bu dil için henüz ders yok.</p>';return}
 if(!cs.length){box.innerHTML='<p class="depo-empty">Bu seçimle kurs bulunamadı.</p>';return}
 // tek kategori açık (Tümünü gör) ya da arama: ızgara; yoksa kategori rafları
 if(CAT||Q.trim()){const list=CAT?(by.get(CAT)||[]):cs;box.innerHTML=(CAT?`<div class="kf-sec"><button type="button" class="kf-back" onclick="depoSet('cat','')" aria-label="Kategorilere dön">‹</button><h3>${H(CAT)} <small>${list.length}</small></h3></div>`:`<div class="kf-sec"><h3>Sonuçlar <small>${list.length}</small></h3></div>`)+`<div class="kf-grid">${list.slice(0,LIM).map(c=>cardHtml(c,hv)).join('')}</div>`+(list.length>LIM?`<button type="button" class="lx-btn lx-btn-secondary depo-more" onclick="depoSet('more')">Daha fazla göster (${list.length-LIM})</button>`:'');return}
 box.innerHTML=cats.map(k=>{const list=by.get(k);return`<div class="kf-sec"><h3>${H(k)} <small>${list.length}</small></h3>${list.length>3?`<button type="button" onclick="depoSet('cat','${H(k)}')">Tümünü gör ›</button>`:''}</div><div class="kf-rail">${list.slice(0,12).map(c=>cardHtml(c,hv)).join('')}</div>`}).join('')}
const local=(c,id)=>(D.texts||[]).findIndex(x=>x&&x.l===c.l&&x.lqid==id),mm=s=>s?Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0'):'',lvn=n=>(typeof LQLV!=='undefined'&&LQLV[n])||'';
const cover=(c,u)=>`<span class="kf-cv dp-cv" style="--kh:${HUE(c.n)}"><i aria-hidden="true">${H(String(c.n).slice(0,1).toLocaleUpperCase('tr'))}</i>${u?`<img src="${H(u)}" alt="" onerror="this.remove()">`:''}</span>`;
function sheet(html,les){const old=document.getElementById('sh2');if(old)old.remove();const m=document.createElement('div');m.id='sh2';if(les)m.dataset.les=les;m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh depo-sh" role="dialog" aria-modal="true">${html}</div>`;document.body.appendChild(m);return m}
const X=`<button type="button" class="depo-x" aria-label="Kapat" onclick="document.getElementById('sh2').remove()">✕</button>`;
// Kursu ekle / Kursu aç: kurs ve ders penceresinde aynı düğme
function courseBtn(c,cls){const hv=haveSet(),got=c.les.filter(x=>hv.has(c.l+':'+x[0])).length;return got>=c.nl?`<button type="button" class="lx-btn ${cls} depo-all" onclick="depoOpenC('${H(c.k)}')">✓ Kurs kütüphanende · Aç</button>`:`<button type="button" class="lx-btn ${cls} depo-all" onclick="depoAdd('${H(c.k)}')">Kursu ekle (${got?'kalan ':''}${c.nl-got} ders)</button>`}
function courseSheet(k){const c=(IDX.courses||[]).find(x=>x.k===k);if(!c)return;const hv=haveSet(),got=c.les.filter(x=>hv.has(c.l+':'+x[0])).length,sec=c.les.reduce((a,x)=>a+(+x[2]||0),0);
 sheet(`<div class="dp-top">${cover(c,c.cover)}<div class="dp-tt"><b>${H(c.n)}</b><small>${H([lvn(c.lvl),c.cat||'',c.nl+' ders',sec>=60?(sec>=3600?Math.floor(sec/3600)+' sa ':'')+Math.floor(sec%3600/60)+' dk':''].filter(Boolean).join(' · '))}</small>${got?`<small class="dp-got">Kütüphanende ${got}/${c.nl}</small>`:''}</div>${X}</div>
 ${c.desc?`<p class="depo-desc" onclick="this.classList.toggle('on')">${H(c.desc)}</p>`:''}${courseBtn(c,'lx-btn-primary')}
 <div class="depo-les">${c.les.map(x=>`<button type="button" class="depo-l" onclick="depoLesson('${H(c.k)}',${+x[0]})"><span class="depo-li" aria-hidden="true">${x[3]===1?'🎧':x[3]===2?'▶️':'📄'}</span><span class="depo-ln">${H(x[1])}</span><small>${hv.has(c.l+':'+x[0])?'✓ ekli':mm(x[2])}</small></button>`).join('')}</div>`)}
// v820: ders önizleme — hiçbir şey eklemeden metnin başı, Türkçesi, sesi ve kendi kelimelerine göre yeni kelime sayısı
let seq=0;
async function lessonSheet(k,id){const c=(IDX.courses||[]).find(x=>x.k===k),x=c&&c.les.find(z=>z[0]==id);if(!x)return;const my=++seq,at=local(c,id);
 const m=sheet(`<div class="dp-top"><button type="button" class="depo-x" aria-label="Kursa dön" onclick="depoCourse('${H(k)}')">‹</button><div class="dp-tt"><b>${H(x[1])}</b><small>${H([c.n,lvn(c.lvl),mm(x[2])].filter(Boolean).join(' · '))}</small></div>${X}</div>
 <div class="dp-body" id="dpBody"><p class="depo-empty">Önizleme hazırlanıyor…</p></div>
 <div class="dp-act"><button type="button" class="lx-btn lx-btn-primary" onclick="${at>=0?`depoOpenL('${H(k)}',${+id})`:`depoAdd('${H(k)}',${+id},1)`}">${at>=0?'Dersi aç':'Dersi ekle ve aç'}</button>${courseBtn(c,'lx-btn-secondary')}</div>`,id);
 const box=()=>my===seq&&m.isConnected?m.querySelector('#dpBody'):null;
 try{const P=await courseFile(c,true),L=P.courses[0].lessons.find(z=>z.lqid==id),b=box();if(!b)return;if(!L)throw new Error('Ders depoda bulunamadı.');
  const S=(Array.isArray(L.sents)&&L.sents.length?L.sents:String(L.t||'').split(/\n+/).map(t=>[t,''])).filter(z=>String(z[0]||'').trim()),t=S.map(z=>z[0]).join('\n');let st=null;try{st=lessonStats({id:'dp',l:c.l,n:'',t})}catch(e){}
  const au=/^https:/.test(L.au||'')?L.au:'',yt=[L.yt,L.videoUrl].find(v=>typeof ytId==='function'&&v&&ytId({yt:v})),n=12;
  b.innerHTML=`${st&&t?`<div class="dp-st"><span><b>${st.u}</b>farklı kelime</span><span><b class="lnb">${st.nwC}</b>yeni · %${st.neu}</span><span><b class="lny">${st.lq}</b>öğreniyorum</span><span><b class="lnw">${st.knC}</b>biliyorum</span></div>`:''}${au?`<audio class="dp-au" controls preload="none" src="${H(au)}"></audio>`:yt?`<div class="dp-yt"><img src="https://i.ytimg.com/vi/${H(ytId({yt}))}/hqdefault.jpg" alt="" onerror="this.parentNode.remove()"><span>▶ Video dersi</span></div>`:''}
  <div class="dp-tx">${S.slice(0,n).map(z=>`<p><span>${H(z[0])}</span>${z[1]?`<small>${H(z[1])}</small>`:''}</p>`).join('')||'<p>Bu dersin metni yok, yalnız ses.</p>'}${S.length>n?`<p class="dp-more">… toplam ${S.length} cümle</p>`:''}</div>`;
  const a=b.querySelector('audio');if(a){a.ontimeupdate=a.onplaying=()=>{if(!a.isConnected)a.pause()};a.onerror=()=>{if(a.networkState===3)a.remove()}}}
 catch(e){const b=box();if(b)b.innerHTML=`<p class="depo-empty">${/GIRIS/.test(e.message)?'Google izni gerekli.':'Önizleme açılamadı: '+H(e.message)}</p><button type="button" class="lx-btn lx-btn-secondary depo-more" onclick="depoLesson('${H(k)}',${+id})">Tekrar dene</button>`}}
function openLes(k,id){const c=(IDX.courses||[]).find(x=>x.k===k),i=c?local(c,id):-1;if(i<0)return;document.getElementById('sh2')?.remove();openL(i)}
function openCrs(k){const c=(IDX.courses||[]).find(x=>x.k===k);if(!c)return;const t=D.texts[c.les.map(x=>local(c,x[0])).find(i=>i>=0)],o=t&&courseOf(t.c);if(!o)return;document.getElementById('sh2')?.remove();openC(o.id)}
window.depoScreen=function(v){v.innerHTML=`<div class="lx-bak depo"><header class="lx-add-head"><h2>Keşfet</h2><p>Kapağa dokun, derslere göz at, önizle. Beğendiğin dersi ya da kursun tamamını kütüphanene ekle.</p></header>
 <label class="lib-search depo-q">${typeof lxIcon==='function'?lxIcon('search','solo'):''}<input type="search" placeholder="Kurs, ders veya konu ara" aria-label="Keşfette ara" value="${H(Q)}" oninput="depoSet('q',this.value)" autocomplete="off" enterkeyhint="search"></label>
 <div id="depoFil" class="depo-fil"></div><div id="depoMsg" class="depo-msg" role="status"${msg?'':' hidden'}>${H(msg)}</div><div id="depoList" class="depo-list"></div>
 <small id="depoStat" class="depo-stat"></small>
 <button type="button" class="lx-btn lx-btn-secondary depo-ref" onclick="depoRefresh()">Listeyi yenile</button></div>`;
 paint();if(!IDX)loadIndex(false).then(paint).catch(e=>{const b=document.getElementById('depoList');if(/GIRIS/.test(e.message)){if(b)b.innerHTML='<p class="depo-empty">Dersleri görmek için Google Drive’a bir kez bağlan.</p><button type="button" class="lx-btn lx-btn-primary depo-more" onclick="depoRefresh()">Drive’a bağlan</button>'}else{if(b)b.innerHTML='';say('Dersler okunamadı: '+e.message)}});else fresh()};
window.depoSet=(k,v)=>{if(k==='q'){Q=v;LIM=40}else if(k==='lv'){LV=v;LIM=40}else if(k==='cat'){CAT=v;LIM=40;try{scrollTo(0,0)}catch(e){}}else if(k==='more')LIM+=60;paint()};
window.depoCourse=courseSheet;window.depoLesson=lessonSheet;window.depoOpenL=openLes;window.depoOpenC=openCrs;window.depoAdd=add;
window.depoRefresh=()=>{say('Liste yenileniyor…');return loadIndex(true,true).then(()=>{say('');paint()}).catch(e=>say('Olmadı: '+(/GIRIS/.test(e.message)?'Google izni alınamadı.':e.message)))};
window.depoDebug={loadIndex,get idx(){return IDX},set idx(v){IDX=v},reset(){IDX=null;MT='';freshAt=0;cache.clear()},wipe:()=>cp(null)};
})();
