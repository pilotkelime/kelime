// v787: Ders Deposu — dersler Drive'da durur, cihaza yalnız istenen ders/kurs iner (Pilot: "resimler gibi; telefonum dolmayacak,
// açtığım ders otomatik eklenecek, istersem kursun tamamını ekleyeceğim").
// Drive düzeni (uygulamanın kendi oluşturduğu görünür klasör "Lexora Depo"; izin drive.file = yalnız uygulamanın kendi dosyaları):
//   depo-index.json            → {v:1,at,courses:[{k:'de:123',l,n,lqid,lvl,cat,cover,desc,nl,na,f:<dosya kimliği>,les:[[lqid,ad,süre,sesli?]]}]}
//   k-<dil>-<lqid>.json        → tek kurslu ders paketi (kind:'kelime-dersleri'), importPackData ile aynen içe alınır
// Depoyu kurma (bilgisayarda ya da telefonda): Drive'daki lexora-lingq-*.json paketleri (okuma izni, gemdrive.js) ya da toplayıcıdan gelen paket
// kurs kurs bölünüp depoya yazılır. Cihaza inen dersin ses/zaman/seviye kuralları importPackData'nınkiyle aynıdır (tek kural).
(function(){
const CID='lexora-gclient',TOK='lexora-depotok',OK='lexora-depo-on',SCOPE='https://www.googleapis.com/auth/drive.file',FOLDER='Lexora Depo',INDEX='depo-index.json',API='https://www.googleapis.com/drive/v3/',UP='https://www.googleapis.com/upload/drive/v3/';
let IDX=null,busy=false,msg='',Q='',LV=0,CAT='',LIM=40;const cache=new Map();
const H=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const gsi=()=>window.google&&google.accounts&&google.accounts.oauth2?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=ok;s.onerror=()=>no(new Error('Google girişi yüklenemedi (internet?)'));document.head.append(s)});
const cached=()=>{try{const t=JSON.parse(localStorage.getItem(TOK)||'null');if(t&&t.exp>Date.now()+90000)return t.tok}catch(e){}return null};
function grant(silent){return new Promise(async(ok,no)=>{try{const cid=localStorage.getItem(CID);if(!cid)return no(new Error('Önce Veri Merkezi’nde Google Drive bağlantısını kur.'));await gsi();let done=false;const fin=(f,v)=>{if(done)return;done=true;clearTimeout(to);f(v)},to=setTimeout(()=>fin(no,new Error(silent?'GIRIS':'Google girişi yanıt vermedi.')),silent?9000:180000);
 const cl=google.accounts.oauth2.initTokenClient({client_id:cid,scope:SCOPE,prompt:silent?'none':'',callback:r=>{if(r.error)return fin(no,new Error(silent?'GIRIS':(r.error_description||r.error)));localStorage.setItem(TOK,JSON.stringify({tok:r.access_token,exp:Date.now()+(r.expires_in||3600)*1000}));localStorage.setItem(OK,'1');fin(ok,r.access_token)},error_callback:()=>fin(no,new Error(silent?'GIRIS':'Giriş penceresi açılamadı veya iptal edildi.'))});cl.requestAccessToken({prompt:silent?'none':''})}catch(e){no(e)}})}
async function tok(inter){const c=cached();if(c)return c;
 // v791: kalıcı oturum varsa penceresiz yenile (gauth.js); yoksa eski yol.
 if(typeof lxG!=='undefined'&&lxG.has(SCOPE)){try{const t=await lxG.token(SCOPE,TOK);localStorage.setItem(OK,'1');return t}catch(e){}}
 try{return await grant(true)}catch(e){if(!inter)throw new Error('GIRIS');return grant(false)}}
async function call(url,t,o){const r=await fetch(url,{...(o||{}),headers:{Authorization:'Bearer '+t,...((o&&o.headers)||{})}});if(r.status===401){localStorage.removeItem(TOK);throw new Error('GIRIS')}if(!r.ok)throw new Error('Drive yanıtı '+r.status);return r}
const q=s=>encodeURIComponent(s);
async function folderId(t,create){const j=await(await call(API+'files?q='+q("mimeType='application/vnd.google-apps.folder' and name='"+FOLDER+"' and trashed=false")+'&fields=files(id,name)&pageSize=10',t)).json();if(j.files&&j.files[0])return j.files[0].id;if(!create)return null;
 return(await(await call(API+'files?fields=id',t,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:FOLDER,mimeType:'application/vnd.google-apps.folder'})})).json()).id}
async function listFolder(t,fid){const m=new Map();let page='';do{const j=await(await call(API+'files?q='+q("'"+fid+"' in parents and trashed=false")+'&fields=nextPageToken,files(id,name,modifiedTime,size)&pageSize=1000'+(page?'&pageToken='+q(page):''),t)).json();for(const x of j.files||[])m.set(x.name,x);page=j.nextPageToken||''}while(page);return m}
async function putFile(t,fid,name,text,id){if(id){await call(UP+'files/'+id+'?uploadType=media&fields=id',t,{method:'PATCH',headers:{'Content-Type':'application/json'},body:text});return id}
 const b='lexdepo'+Date.now(),body='--'+b+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify({name,parents:[fid]})+'\r\n--'+b+'\r\nContent-Type: application/json\r\n\r\n'+text+'\r\n--'+b+'--';
 return(await(await call(UP+'files?uploadType=multipart&fields=id',t,{method:'POST',headers:{'Content-Type':'multipart/related; boundary='+b},body})).json()).id}
const kg=async k=>{try{return typeof kvGet==='function'?await kvGet(k):null}catch(e){return null}},kp=async(k,v)=>{try{if(typeof kvPut==='function')await kvPut(k,v)}catch(e){}};
// ---- dizin
async function loadIndex(inter,force){if(IDX&&!force)return IDX;const loc=await kg('depoIndex');if(loc&&!force){IDX=loc.data;IDX._mt=loc.mt;return IDX}
 const t=await tok(inter),fid=await folderId(t,false);if(!fid){IDX={v:1,at:0,courses:[]};return IDX}
 const f=(await listFolder(t,fid)).get(INDEX);if(!f){IDX={v:1,at:0,courses:[]};return IDX}
 if(loc&&loc.mt===f.modifiedTime){IDX=loc.data;IDX._mt=loc.mt;return IDX}
 const data=await(await call(API+'files/'+f.id+'?alt=media',t)).json();await kp('depoIndex',{mt:f.modifiedTime,data});IDX=data;IDX._mt=f.modifiedTime;return IDX}
const haveSet=()=>{const s=new Set();for(const x of D.texts||[])if(x&&x.lqid)s.add(x.l+':'+x.lqid);return s};
async function courseFile(c,inter){if(cache.has(c.k))return cache.get(c.k);const t=await tok(inter),P=await(await call(API+'files/'+c.f+'?alt=media',t)).json();cache.clear();cache.set(c.k,P);return P}
// ---- cihaza ekleme: tek ders (açılır) ya da kursun tamamı
async function add(k,lqid,open){if(busy)return;const c=(IDX&&IDX.courses||[]).find(x=>x.k===k);if(!c)return;busy=true;say(lqid?'Ders indiriliyor…':'Kurs indiriliyor ('+c.nl+' ders)…');
 try{const P=await courseFile(c,true),C=P.courses&&P.courses[0];if(!C)throw new Error('Depodaki kurs dosyası boş.');
  const ls=lqid?C.lessons.filter(x=>x.lqid==lqid):C.lessons;if(!ls.length)throw new Error('Ders depoda bulunamadı.');
  const r=importPackData({kind:'kelime-dersleri',v:2,from:'depo',at:Date.now(),courses:[{...C,cat:C.cat||c.cat||'',lessons:ls}]});
  say('');try{toast(lqid?'Ders eklendi':'✅ '+r.nL+' ders eklendi'+(r.nU?', '+r.nU+' ders güncellendi':''))}catch(e){}
  if(open&&lqid){const i=D.texts.findIndex(x=>x&&x.l===c.l&&x.lqid==lqid);const sh=document.getElementById('sh2');if(sh)sh.remove();if(i>=0){openL(i);return}}
  paint();const sh=document.getElementById('sh2');if(sh)courseSheet(k)}
 catch(e){say('');try{toast(/GIRIS/.test(e.message)?'Google izni gerekli: tekrar dene.':'Olmadı: '+e.message)}catch(_){}}
 finally{busy=false}}
// ---- depoyu kurma / güncelleme
const lvOf=v=>{try{return lqLevel(v)||0}catch(e){return 0}};
function catOf(C){if(C.cat==='LingQ Guided')return 'Temel Kurslar';if(C.cat&&C.cat!=='LingQ kütüphanesi')return C.cat;try{if(typeof lqCatOfTags==='function'){const g=lqCatOfTags(C);if(g)return g}}catch(e){}return ''}
function entry(C,fileId){const ls=C.lessons||[];return{k:C.l+':'+C.lqid,l:C.l,n:String(C.n||'').slice(0,140),lqid:C.lqid,lvl:lvOf(C.lvl)||lvOf(ls[0]&&ls[0].lvl),cat:catOf(C),cover:/^https:\/\//.test(C.cover||'')?C.cover:'',desc:String(C.desc||'').slice(0,160),nl:ls.length,na:ls.filter(x=>x.au||x.yt).length,lk:+C.likes||0,f:fileId,les:ls.map(x=>[x.lqid,String(x.n||'').slice(0,90),Math.round(+x.dur||0),x.au?1:x.yt?2:0])}}
async function ingest(packs,progress){const t=await tok(true),fid=await folderId(t,true),files=await listFolder(t,fid);let idx={v:1,at:0,courses:[]};
 if(files.get(INDEX)){try{idx=await(await call(API+'files/'+files.get(INDEX).id+'?alt=media',t)).json()}catch(e){}}
 const by=new Map((idx.courses||[]).map(c=>[c.k,c]));let nNew=0,nUp=0,nSkip=0,i=0;const all=[];for(const P of packs)for(const C of P.courses||[])if(C&&C.lqid&&C.n&&(C.lessons||[]).length)all.push(C);
 for(const C of all){i++;C.l=C.l||'en';const k=C.l+':'+C.lqid,old=by.get(k),name='k-'+C.l+'-'+C.lqid+'.json';
  if(old&&old.nl>=C.lessons.length&&files.get(name)){nSkip++;continue}
  progress&&progress('Kurs '+i+' / '+all.length+': '+C.n);
  const cat=catOf(C);const id=await putFile(t,fid,name,JSON.stringify({kind:'kelime-dersleri',v:2,from:'depo',at:Date.now(),courses:[{...C,cat}]}),files.get(name)&&files.get(name).id);
  by.set(k,entry({...C,cat},id));old?nUp++:nNew++;
  if((nNew+nUp)%25===0){idx.courses=[...by.values()];idx.at=Date.now();const xid=await putFile(t,fid,INDEX,JSON.stringify(idx),files.get(INDEX)&&files.get(INDEX).id);files.set(INDEX,{id:xid})}}
 idx.courses=[...by.values()];idx.at=Date.now();await putFile(t,fid,INDEX,JSON.stringify(idx),files.get(INDEX)&&files.get(INDEX).id);
 IDX=null;await kp('depoIndex',null);cache.clear();return{nNew,nUp,nSkip,total:idx.courses.length}}
// Drive'daki lexora-lingq-*.json paketlerinden kur (okuma izni: gemdrive.js). Parçalı büyük dosyanın bütünü atlanır.
async function buildFromDrive(){if(busy)return;if(typeof lxDriveRoTok!=='function')throw new Error('Okuma izni modülü yok.');busy=true;
 try{say('Drive’daki ders paketleri aranıyor…');const rt=await lxDriveRoTok(true);let fs=[],page='';
  do{const j=await(await call(API+'files?q='+q("name contains 'lexora-lingq-' and trashed=false")+'&fields=nextPageToken,files(id,name,size)&pageSize=200'+(page?'&pageToken='+q(page):''),rt)).json();fs.push(...(j.files||[]));page=j.nextPageToken||''}while(page);
  fs=fs.filter(f=>/^lexora-lingq-.*\.json$/i.test(f.name));const parts=new Set(fs.map(f=>(/^(.*)-parca\d+\.json$/i.exec(f.name)||[])[1]).filter(Boolean));fs=fs.filter(f=>!parts.has(f.name.replace(/\.json$/i,''))).sort((a,b)=>a.name.localeCompare(b.name));
  if(!fs.length)throw new Error('Drive’da lexora-lingq-… ders paketi bulunamadı.');
  let T={nNew:0,nUp:0,nSkip:0,total:0},i=0;for(const f of fs){i++;say('Paket '+i+' / '+fs.length+': '+f.name+' indiriliyor…');let P;try{P=await(await call(API+'files/'+f.id+'?alt=media',rt)).json()}catch(e){if(/GIRIS/.test(e.message))throw e;continue}
   const r=await ingest([P],m=>say('Paket '+i+' / '+fs.length+' · '+m));T.nNew+=r.nNew;T.nUp+=r.nUp;T.nSkip+=r.nSkip;T.total=r.total}
  say('');try{toast('✅ Dersler hazır: '+T.total+' kurs ('+T.nNew+' yeni, '+T.nUp+' güncellendi)',7000)}catch(e){}await loadIndex(true,true);paint();return T}
 catch(e){say('Olmadı: '+(/GIRIS/.test(e.message)?'Google izni alınamadı.':e.message));return null}finally{busy=false}}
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
 if(!all.length){box.innerHTML='<p class="depo-empty">Bu dil için henüz ders yok. Aşağıdaki “Dersleri Drive’dan hazırla” ile bir kez kur.</p>';return}
 if(!cs.length){box.innerHTML='<p class="depo-empty">Bu seçimle kurs bulunamadı.</p>';return}
 // tek kategori açık (Tümünü gör) ya da arama: ızgara; yoksa kategori rafları
 if(CAT||Q.trim()){const list=CAT?(by.get(CAT)||[]):cs;box.innerHTML=(CAT?`<div class="kf-sec"><button type="button" class="kf-back" onclick="depoSet('cat','')" aria-label="Kategorilere dön">‹</button><h3>${H(CAT)} <small>${list.length}</small></h3></div>`:`<div class="kf-sec"><h3>Sonuçlar <small>${list.length}</small></h3></div>`)+`<div class="kf-grid">${list.slice(0,LIM).map(c=>cardHtml(c,hv)).join('')}</div>`+(list.length>LIM?`<button type="button" class="lx-btn lx-btn-secondary depo-more" onclick="depoSet('more')">Daha fazla göster (${list.length-LIM})</button>`:'');return}
 box.innerHTML=cats.map(k=>{const list=by.get(k);return`<div class="kf-sec"><h3>${H(k)} <small>${list.length}</small></h3>${list.length>3?`<button type="button" onclick="depoSet('cat','${H(k)}')">Tümünü gör ›</button>`:''}</div><div class="kf-rail">${list.slice(0,12).map(c=>cardHtml(c,hv)).join('')}</div>`}).join('')}
function courseSheet(k){const c=(IDX.courses||[]).find(x=>x.k===k);if(!c)return;const hv=haveSet(),old=document.getElementById('sh2');if(old)old.remove();const m=document.createElement('div');m.id='sh2';const got=c.les.filter(x=>hv.has(c.l+':'+x[0])).length,lv=typeof LQLV!=='undefined'?LQLV:[];
 const mm=s=>s?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):'';
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh depo-sh"><div class="depo-shh"><b>${H(c.n)}</b><button type="button" class="depo-x" aria-label="Kapat" onclick="document.getElementById('sh2').remove()">✕</button></div>
 <small class="depo-meta">${H([lv[c.lvl]||'',c.cat||'',c.nl+' ders'].filter(Boolean).join(' · '))}${got?' · cihazında '+got:''}</small>${c.desc?`<p class="depo-desc">${H(c.desc)}</p>`:''}
 <button type="button" class="lx-btn lx-btn-primary depo-all" onclick="depoAdd('${H(c.k)}')"${got>=c.nl?' disabled':''}>${got>=c.nl?'Kursun tamamı cihazında':'Kursun tamamını ekle ('+(c.nl-got)+' ders)'}</button>
 <div class="depo-les">${c.les.map(x=>`<button type="button" class="depo-l" onclick="depoAdd('${H(c.k)}',${+x[0]},1)"><span class="depo-li" aria-hidden="true">${x[3]===1?'🎧':x[3]===2?'▶️':'📄'}</span><span class="depo-ln">${H(x[1])}</span><small>${hv.has(c.l+':'+x[0])?'✓ ekli':mm(x[2])}</small></button>`).join('')}</div></div>`;document.body.appendChild(m)}
window.depoScreen=function(v){v.innerHTML=`<div class="lx-bak depo"><header class="lx-add-head"><h2>Keşfet</h2><p>Kategorilere göz at, beğendiğin dersi aç. Açtığın ders cihazına eklenir; istersen kursun tamamını eklersin.</p></header>
 <label class="lib-search depo-q">${typeof lxIcon==='function'?lxIcon('search','solo'):''}<input type="search" placeholder="Kurs, ders veya konu ara" aria-label="Keşfette ara" value="${H(Q)}" oninput="depoSet('q',this.value)" autocomplete="off" enterkeyhint="search"></label>
 <div id="depoFil" class="depo-fil"></div><div id="depoMsg" class="depo-msg" role="status"${msg?'':' hidden'}>${H(msg)}</div><div id="depoList" class="depo-list"></div>
 <small id="depoStat" class="depo-stat"></small>
 <details class="depo-adm"><summary>Dersleri Drive’dan hazırla</summary><small class="lx-add-desc">Dersler Drive’ındaki “Lexora Depo” klasöründe durur; cihazına yalnız açtığın ders iner. Drive’daki ders paketlerinden bir kez kurulur, sonra yalnız yeni kurslar eklenir. İlk seferde Google iki izin sorar: paketleri okuma ve depo klasörünü yazma.</small><button type="button" class="lx-btn lx-btn-secondary" style="width:100%" onclick="depoBuild(this)">☁️ Dersleri Drive’dan hazırla / güncelle</button><button type="button" class="lx-btn lx-btn-secondary" style="width:100%;margin-top:8px" onclick="depoRefresh()">Listeyi yenile</button></details></div>`;
 paint();if(!IDX)loadIndex(!!localStorage.getItem(OK)).then(paint).catch(e=>{IDX=IDX||{v:1,courses:[]};paint();say(/GIRIS/.test(e.message)?'Dersleri görmek için bir kez Google izni gerekli: en alttaki “Listeyi yenile”ye bas.':'Dersler okunamadı: '+e.message)})};
window.depoSet=(k,v)=>{if(k==='q'){Q=v;LIM=40}else if(k==='lv'){LV=v;LIM=40}else if(k==='cat'){CAT=v;LIM=40;try{scrollTo(0,0)}catch(e){}}else if(k==='more')LIM+=60;paint()};
window.depoCourse=courseSheet;window.depoAdd=add;
window.depoBuild=btn=>{if(btn)btn.disabled=true;return buildFromDrive().finally(()=>{if(btn)btn.disabled=false})};
window.depoRefresh=()=>{say('Liste yenileniyor…');return loadIndex(true,true).then(()=>{say('');paint()}).catch(e=>say('Olmadı: '+(/GIRIS/.test(e.message)?'Google izni alınamadı.':e.message)))};
window.depoDebug={ingest,entry,loadIndex,get idx(){return IDX},reset(){IDX=null;cache.clear()}};
// ---- toplayıcıdan (lingq.com sekmesi) depoya doğrudan paket: Lexora ?depo=1 ile açılır
if(/[?&]depo=1/.test(location.search)){const ORI='https://www.lingq.com';let n=0,chain=Promise.resolve();
 addEventListener('message',e=>{if(e.origin!==ORI||!e.data||e.data.kind!=='lexora-depo-pack'||!e.data.pack||e.data.pack.kind!=='kelime-dersleri'||!Array.isArray(e.data.pack.courses))return;const src=e.source;
  chain=chain.then(()=>ingest([e.data.pack],m=>say(m))).then(r=>{n+=r.nNew+r.nUp;try{src.postMessage({kind:'lexora-depo-ok',id:e.data.id,n,total:r.total},ORI)}catch(_){}}).catch(err=>{try{src.postMessage({kind:'lexora-depo-err',id:e.data.id,err:String(err&&err.message||err)},ORI)}catch(_){}})});
 const ping=()=>{try{if(window.opener)window.opener.postMessage({kind:'lexora-depo-ready'},ORI)}catch(e){}};const iv=setInterval(()=>{if(window.booted){ping()}},1500);setTimeout(()=>clearInterval(iv),600000)}
})();
