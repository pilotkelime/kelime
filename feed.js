// Güncel akış: Wikipedia'nın herkese açık (CORS izinli) günlük akışından haber, en çok okunan, günün maddesi ve tarihte bugün.
// Metinler CC BY-SA; derse kaynak adresi (wu) yazılır. İsteğe bağlı: günde bir kez otomatik 3 ders ekler (D.feedAuto).
(function(){
const WK={en:'en',de:'de',ru:'ru'};
const e=s=>typeof esc==='function'?esc(s):String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const strip=h=>String(h||'').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#0?39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
const pad=n=>String(n).padStart(2,'0'),ymd=d=>d.getFullYear()+'/'+pad(d.getMonth()+1)+'/'+pad(d.getDate());
let F={},busy={},err={},V={},B={},M={},YS={};
const Y={},A={};
const FILES={en:'voa.json',de:'wikinews-de.json'};
const lk=(l,d)=>'lexora-feed|'+l+'|'+d;
async function getJson(u){const r=await fetch(u,{headers:{Accept:'application/json'}});if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}
function norm(j){const out={news:[],read:[],tfa:null,otd:[]};
 for(const n of j.news||[]){const lks=(n.links||[]).filter(x=>x&&x.titles);const t=strip(n.story);if(t.length<20)continue;out.news.push({title:t.length>110?t.slice(0,107)+'…':t,story:t,links:lks.slice(0,3).map(x=>({t:x.titles.normalized||x.title,x:x.extract||'',img:x.thumbnail&&x.thumbnail.source||''}))})}
 for(const m of ((j.mostread||{}).articles||[]).filter(a=>a&&a.titles&&a.extract&&a.extract.length>60&&!/^(Main_Page|Special:|Wikipedia:|Portal:|Help:)/.test(a.title||'')).slice(0,10))out.read.push({title:m.titles.normalized||m.title,key:m.title,blurb:m.description||'',x:m.extract,views:m.views,img:m.thumbnail&&m.thumbnail.source||''});
 if(j.tfa&&j.tfa.extract)out.tfa={title:j.tfa.titles.normalized||j.tfa.title,key:j.tfa.title,blurb:j.tfa.description||'',x:j.tfa.extract,img:j.tfa.thumbnail&&j.tfa.thumbnail.source||''};
 for(const o of ((j.onthisday||[]).slice(0,6)))out.otd.push({title:(o.year!=null?o.year+' — ':'')+strip(o.text),year:o.year,pages:(o.pages||[]).slice(0,1).map(p=>({t:p.titles&&p.titles.normalized||p.title,key:p.title}))});
 return out}
async function jf(n){const r=await fetch('feeds/'+n+'?d='+ymd(new Date()),{cache:'no-store'});if(!r.ok)return[];const j=await r.json();return j.items||[]}
async function aLoad(l){if(A[l]!==undefined||l!=='en')return;A[l]=null;try{A[l]=(await jf('bbcaudio.json')).filter(x=>x&&x.au&&x.title).slice(0,120)}catch(x){}if(tab==='lib'&&libView==='feed')draw()}
async function ytLoad(l){if(Y[l]!==undefined)return;Y[l]=null;try{Y[l]=(await jf('youtube.json')).filter(x=>x&&x.id&&x.lang===l).slice(0,300)}catch(x){}if(tab==='lib'&&libView==='feed')draw()}
/* v1030 (L29): kapağı olmadan eklenmiş Güncel dersi, kaynağın resmi sonradan bulununca kapağını alır */
function covFill(l){let n=0;const m=new Map();for(const a of[V[l],B[l],M[l]])for(const x of a||[])if(x.img&&x.link)m.set(x.link,x.img);if(m.size)for(const t of D.texts)if(t.l===l&&t.wu&&!t.cover&&!t.coverUrl&&m.has(t.wu)){t.coverUrl=m.get(t.wu);n++}if(n)save();return n}
async function voaLoad(l){ytLoad(l);aLoad(l);if(V[l]!==undefined||!WK[l])return;V[l]=null;if(FILES[l])try{V[l]=(await jf(FILES[l])).filter(x=>x&&x.text&&x.text.length>=120).slice(0,60)}catch(x){}
 /* v1029: açık lisanslı, tam metinli kaynaklar (feeds/acik.json; metin sunucuda alınır) */try{const O=(await jf('acik.json')).filter(x=>x&&x.lang===l&&x.text&&x.text.length>=1200&&SRC[x.src]).slice(0,160);if(O.length)V[l]=(V[l]||[]).concat(O)}catch(x){}
 /* v1258 (L60): kolay kaynaklar (feeds/kolay.json): metni hazır olanlar V'ye, metni siteden alınanlar M'ye girer */let KL=[];try{const K=(await jf('kolay.json')).filter(x=>x&&x.lang===l&&x.title&&x.link&&SRC[x.src]);const H=K.filter(x=>x.text&&x.text.length>=300);for(const x of H)x.text=x.text.replace(/\n\nMehr über [^\n]{1,120} findest du[^\n]*$/,'');KL=K.filter(x=>!x.text);if(H.length)V[l]=(V[l]||[]).concat(H)}catch(x){}
 if(l==='en'){try{B[l]=(await jf('bbc.json')).filter(x=>x&&x.title&&x.link).slice(0,100)}catch(x){}try{M[l]=(await jf('mags.json')).filter(x=>x&&x.title&&x.link&&SRC[x.src]).slice(0,300)}catch(x){}}if(KL.length)M[l]=(M[l]||[]).concat(KL);try{covFill(l)}catch(x){}if(tab==='lib'&&libView==='feed')draw()}
const tmo=(p,ms,msg)=>Promise.race([p,new Promise((_,rj)=>setTimeout(()=>rj(new Error(msg||'Zaman aşımı')),ms))]);
const ADD={};let feedLim={};
const redraw=()=>{try{if(tab==='lib'&&libView==='feed')draw()}catch(x){}};
const IMGQ={},FC={};
async function wpThumb(l,k){try{const r=await fetch('https://'+WK[l]+'.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(String(k).replace(/ /g,'_')));if(!r.ok)return'';const j=await r.json();return j.thumbnail&&j.thumbnail.source||''}catch(e){return''}}
async function imgFill(l){if(IMGQ[l]||!F[l])return;IMGQ[l]=1;const d=F[l],w=WK[l],jobs=[];
 if(d.tfa&&!d.tfa.img)jobs.push([d.tfa,d.tfa.key]);(d.read||[]).forEach(a=>{if(!a.img)jobs.push([a,a.key])});(d.news||[]).forEach(n=>{const k=n.links[0];if(k&&!k.img)jobs.push([k,k.t])});(d.otd||[]).forEach(o=>{const p=o.pages[0];if(p&&!o.img)jobs.push([o,p.key])});
 let ch=0;for(const[o,k]of jobs.slice(0,24)){try{const r=await fetch('https://'+w+'.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(String(k).replace(/ /g,'_')));if(!r.ok)continue;const j=await r.json(),u=j.thumbnail&&j.thumbnail.source;if(u){o.img=u;ch++}}catch(e){}}
 if(ch){try{localStorage.setItem(lk(l,ymd(new Date())),JSON.stringify(d))}catch(e){}if(tab==='lib'&&libView==='feed')draw()}}
function cnt(ck,l,text){if(FC[ck])return FC[ck];if(!text||typeof lessonStats!=='function')return null;try{return FC[ck]=lessonStats({l,t:text,n:''})}catch(e){return null}}
window.feedLoad=async function(l,force){voaLoad(l);const w=WK[l];if(!w){err[l]='Bu dil için akış yok (EN, DE, RU).';return}const dk=ymd(new Date());
 if(!force){try{const c=JSON.parse(localStorage.getItem(lk(l,dk))||'null');if(c&&c.v===2){F[l]=c;return}}catch(x){}}
 if(busy[l])return;busy[l]=1;err[l]='';
 try{let j;for(let back=0;back<2;back++){const d=new Date(Date.now()-back*864e5);try{j=await getJson('https://'+w+'.wikipedia.org/api/rest_v1/feed/featured/'+ymd(d));if(j&&(j.mostread||j.tfa||(j.news||[]).length))break}catch(x){if(back)throw x}}
  F[l]=norm(j||{});F[l].at=Date.now();F[l].v=2;try{localStorage.setItem(lk(l,dk),JSON.stringify(F[l]))}catch(x){}}
 catch(x){err[l]='Akış alınamadı ('+(x.message||x)+'). İnternetini kontrol edip yenile.'}
 finally{busy[l]=0;if(tab==='lib'&&libView==='feed')draw()}};
async function fullText(l,title){const w=WK[l];const j=await getJson('https://'+w+'.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&exsectionformat=plain&redirects=1&format=json&origin=*&titles='+encodeURIComponent(title));
 const p=Object.values((j.query||{}).pages||{})[0];let t=(p&&p.extract||'').replace(/\n{3,}/g,'\n\n').trim();if(t.length>6000){t=t.slice(0,6000);const i=t.lastIndexOf('\n');if(i>3000)t=t.slice(0,i)}return t}
function course(l,n){n=n||'Güncel (Wikipedia)';let c=D.courses.find(c=>c.l===l&&c.n===n);if(!c){c={id:uid('c'),l,n,at:Date.now(),cat:'Haber'};D.courses.push(c)}return c.id}
function addLesson(l,name,text,key,ex){const w=WK[l],url=ex&&ex.url||(key?'https://'+w+'.wikipedia.org/wiki/'+encodeURIComponent(key):'https://'+w+'.wikipedia.org/'),cid=course(l,ex&&ex.course);
 const parts=typeof splitLong==='function'&&!(ex&&ex.au)?splitLong(name,text):[{n:name,t:text}];const added=[];
 for(const x of parts){const t={id:uid('t'),l,c:cid,n:x.n,t:x.t,src:'web',wu:url,coverUrl:ex&&ex.img||''};if(ex&&ex.lic){t.lic=ex.lic;if(ex.by)t.by=ex.by}if(ex&&ex.au&&parts.length===1){t.au=ex.au;if(window.lxEstCues)lxEstCues(t)}D.texts.push(t);added.push(t)}
 D.feedSeen=(D.feedSeen||[]).concat(['k:'+l+':'+(key||name)]).slice(-400);save();if(ex&&ex.au&&window.lxAudioSave)lxAudioSave(ex.au);try{queueLessonCovers(added);queueLessonTranslations(added)}catch(x){}added.forEach(t=>{if(t.au&&window.lxAuImportQ)lxAuImportQ(t)});return added}
const seenEver=(l,key)=>(D.feedSeen||[]).includes('k:'+l+':'+key);
// Listede yalnız şu an kitaplıkta gerçekten var olan dersler gizlenir: dersi silersen Güncel'de tekrar çıkar (otomatik ekleme ise silinenleri yeniden eklemez: seenEver).
let _hk=null;function have(l){if(_hk&&_hk.v===DV&&_hk.l===l)return _hk.s;const s=new Set();for(const t of D.texts||[]){if(!t||t.l!==l)continue;[t.wu,t.yt,t.auSrc,t.au].forEach(u=>{if(u)s.add(u)})}_hk={v:DV,l,s};return s}
const seen=(l,key)=>{const s=have(l);if(!key)return false;if(s.has(key))return true;const w=WK[l];return !!w&&s.has('https://'+w+'.wikipedia.org/wiki/'+encodeURIComponent(key))};
const G={};
async function feedGet(kind,i){const l=lang(),d=F[l],ck=l+'|'+kind+i+'|'+((V[l]||[])[i]||{}).link;if(G[ck])return G[ck];let name,text,key,ex;
 if(kind==='v'){const v=(V[l]||[])[i];name=v.title;key=v.link;text=v.text;ex={url:v.link,course:v.name||'VOA Learning English',au:v.au,img:v.img,by:v.by||'',lic:v.lic||''}}
 else if(kind==='b'){const v=(B[l]||[])[i];if(typeof webFetchArticle!=='function')throw new Error('Sayfa alma kapalı');const r=await tmo(webFetchArticle(v.link,()=>{},v.title),30000,'Sayfa 30 sn içinde alınamadı');name=v.title;key=v.link;text=r.text;ex={url:v.link,course:'BBC News',img:r.img||v.img||'',au:r.au||''}}
 else if(kind==='m'){const v=(M[l]||[])[i];if(typeof webFetchArticle!=='function')throw new Error('Sayfa alma kapalı');const r=await tmo(webFetchArticle(v.link,()=>{},v.title),30000,'Sayfa 30 sn içinde alınamadı');name=v.title;key=v.link;text=r.text;ex={url:v.link,course:v.name||'Dergi',img:r.img||v.img||'',au:r.au||''}}
 else if(kind==='ys'){const v=(YS[l]||[])[i];return{name:v.title,text:v.desc||v.title,key:v.link,yt:1,ex:{url:v.link,id:v.id,course:'YouTube · '+(v.ch||'arama'),img:v.img}}}
 else if(kind==='a'){const v=(A[l]||[])[i];return{name:v.title,text:v.desc||v.title,key:v.au,aud:1,a:v,ex:{url:v.link||'',au:v.au,img:v.img,course:v.name}}}
 else if(kind==='y'){const v=(Y[l]||[])[i];return{name:v.title,text:v.desc||v.title,key:v.link,yt:1,ex:{url:v.link,id:v.id,course:'YouTube · '+(v.ch||'kanal'),img:v.img}}}
 else{if(!d)throw new Error('Akış yok');
  if(kind==='n'){const n=d.news[i];name=n.title;key=n.links[0]&&n.links[0].t;text=n.story+'\n\n'+n.links.map(x=>x.x).filter(Boolean).map(strip).join('\n\n');ex={img:(n.links[0]||{}).img||''}}
  else{const a=kind==='r'?d.read[i]:kind==='t'?d.tfa:null,o=kind==='o'?d.otd[i]:null;
   if(o){name=o.title.slice(0,80);key=o.pages[0]&&o.pages[0].key||name;text=o.title+(o.pages[0]?'\n\n'+await fullText(l,o.pages[0].key):'');ex={img:o.img||''}}
   else{name=a.title;key=a.key;text=await fullText(l,a.key);if(text.length<200)text=a.x;ex={img:a.img||''}}}}
 if(ex&&!ex.img&&'nrto'.includes(kind)&&key)ex.img=await wpThumb(l,key);
 if(!text||text.length<60)throw new Error('Metin çok kısa');
 /* v1029: siteden çekilen yazının yalnız başı gelmişse (ücretli duvar, özet) ders yapılmaz; elle ekleme yolu gösterilir */if(FD_LINK(kind)&&(text.match(/\S+/g)||[]).length<(lvB(lvOf((M[l]||[])[i]||{src:'bbc'}))==='e'?60:150))throw new Error('Yazının yalnız başı alınabildi');
 return G[ck]={name,text,key,ex}}
// BBC 6 Minute English sayfasından transkripti ayıkla (konuşmacı adı satırları atılır); bulunamazsa '' döner
function bbcTranscript(t){const L=String(t||'').split(/\n+/).map(x=>x.trim()).filter(Boolean);let i=L.findIndex(x=>/^transcript\b/i.test(x));if(i<0)return'';let out=[];for(i++;i<L.length;i++){const x=L[i];if(/^(vocabulary|more on this story|related|you may also|download|quiz|worksheet)\b/i.test(x))break;if(/^note:/i.test(x)||/word for word transcript/i.test(x))continue;if(/^[A-ZÀ-Ý][\p{L}'. -]{0,24}$/u.test(x)&&x.split(' ').length<=3&&!/[.!?,]/.test(x))continue;out.push(x)}return out.join('\n')}
async function audAdd(l,g){const a=g.a,mark=()=>{D.feedSeen=(D.feedSeen||[]).concat(['k:'+l+':'+g.key]).slice(-400)};
 if(D.texts.some(t=>t.l===l&&(t.auSrc===g.ex.au||t.au===g.ex.au))){mark();save();return null}
 // 1) ucuz olan önce: sayfadaki hazır transkript (6 Minute English)
 let text='',cues=null;if(a.src==='6min'&&a.link&&typeof webFetchArticle==='function'){try{const w=await tmo(webFetchArticle(a.link,()=>{}),25000,'Sayfa alınamadı');text=bbcTranscript(w.text)}catch(e){}}
 // 2) transkript yoksa sesten döküm gerekir: anahtar/kredi yoksa 27 dk'lık sesi indirmeden hemen bildir
 if(text.length<400){if(typeof audioTranscriptGemini!=='function'||!aiCfg().key)throw new Error(a.src==='6min'?'Sayfadaki transkript alınamadı; Gemini anahtarı olursa sesten dökümü çıkarırım':'Bu podcast\'in yazılı metni yok; sesten döküm için Ayarlar\'a Gemini anahtarı ekle');
  if(window._aiDown>Date.now())throw new Error('Gemini kredisi/kotası bitmiş görünüyor; yazılı metni olmayan podcast şimdi eklenemez (AI Studio\'dan kredi yükle ya da 6 Minute English / yazılı kaynakları ekle)')}
 const blob=await lxFetchAudio(g.ex.au);
 if(text.length<400){try{cues=await audioTranscriptGemini(blob,l)}catch(e){if(typeof aiDownMark==='function')aiDownMark(e);throw e}text=cues.map(c=>c.t).join('\n')}
 const t={id:uid('t'),l,c:course(l,g.ex.course),n:g.name,t:text,src:'web',wu:g.ex.url||g.ex.au,coverUrl:g.ex.img||''},ty=/^audio\//.test(blob.type)?blob.type:'audio/mpeg',url=new URL('__audio/'+t.id+'-'+Date.now()+'.mp3',location.href).href;
 await lxAuStore(url,new Blob([blob],{type:ty}));t.au=url;t.auLocal=1;t.auSrc=g.ex.au;
 if(cues){t.cues=cues}else lxEstCues(t);
 D.texts.push(t);mark();save();try{queueLessonCovers([t]);queueLessonTranslations([t])}catch(e){}if(t.cueEst)lxAlign(t);return t}
async function ytAdd(l,g){const id=g.ex.id,mark=()=>{D.feedSeen=(D.feedSeen||[]).concat(['k:'+l+':'+g.key]).slice(-400)};
 if(D.texts.some(t=>t.l===l&&typeof youtubeVideoId==='function'&&youtubeVideoId(t.yt||'')===id)){mark();save();return null}
 if(window.lxKonukYt&&lxKonukYt.on()){const x={id:uid('t'),l,c:course(l,g.ex.course),n:g.name,t:'',cues:[],yt:g.ex.url,src:'youtube-video',coverUrl:g.ex.img||'',ytPending:true};D.texts.push(x);mark();save();lxKonukYt.ask(x);toast('Video eklendi. Yazısı hazırlanınca derse kendiliğinden gelir.',6000);return x}
 if(typeof youtubeCaptionKey!=='function'||(!youtubeCaptionKey()&&!aiCfg().key))throw new Error('Altyazı için Ayarlar\'dan Supadata veya Gemini anahtarı gerekli');
 let r,ce='';if(youtubeCaptionKey()){try{r=await youtubeTranscriptCaptions(id,l)}catch(x){ce=x.message||String(x)}}
 if(!r&&aiCfg().key){try{r={...await youtubeTranscriptGemini(id,l),src:'youtube-gemini'}}catch(x){throw new Error((ce?ce+' | ':'')+(x.message||x))}}
 if(!r||!(r.cues||[]).length)throw new Error(ce||'Altyazı alınamadı');
 const x={id:uid('t'),l,c:course(l,g.ex.course),n:g.name,t:r.cues.map(c=>c.t).join('\n'),yt:g.ex.url,cues:r.cues,src:r.src,coverUrl:g.ex.img||''};
 D.texts.push(x);mark();save();try{queueLessonTranslations([x])}catch(e){}return x}
// v339: Ekle arka planda çalışır: önizleme hemen kapanır, bitince "Ders eklendi" ya da "Eklenemedi: sebep" bildirimi gelir
window.feedAdd=function(kind,i,fromPv){const l=lang(),en=entries(l).find(x=>x.kind===kind&&x.i===i),ak=l+'|'+(en&&en.key||kind+i),nm=(en&&en.title)||'Ders';
 if(ADD[ak]){toast('Bu ders zaten ekleniyor…');return Promise.resolve()}
 ADD[ak]=1;feedClosePv();redraw();/* v999: "Ekleniyor (arka planda)" bildirimi kalktı; durum Ekle düğmesinin içinde döner */
 return(async()=>{try{const g=await feedGet(kind,i);
  if(g.aud){const x=await tmo(audAdd(l,g),12*60e3,'Zaman aşımı (ses işlemi 12 dakikayı geçti)');x?lxLessonAdded(x):toast('Bu ders zaten ekli',4200)}
  else if(g.yt){const x=await tmo(ytAdd(l,g),4*60e3,'Zaman aşımı (altyazı alınamadı)');x?lxLessonAdded(x):toast('Bu video zaten derslerinde',4200)}
  else{const added=addLesson(l,g.name,g.text,g.key,g.ex);lxLessonAdded(added[0],added.length);const wn=!fromPv&&lxTextWarn(g.text,en&&en.lv);if(wn)toast(wn+' İstersen dersi silip başka bir yazı seçebilirsin.',6500)}}
 catch(x){toast('⚠️ Eklenemedi: '+nm.slice(0,40)+' — '+(x.message||x),7000)}
 finally{delete ADD[ak];redraw()}})()};
// v999 (Pilot 26.12: "ders eklendikten sonra dersi açalım mı diye sorsun, ya da çarpıyla kapatalım"): ders eklenince alt çubuğun üstünde kart çıkar: kapak, ad, "Dersi aç" ve ✕.
// Kendiliğinden kapanmaz; yeni ders eklenince yenisiyle değişir, bir ders açılınca kalkar. Güncel ve Dersleri keşfet aynı kartı kullanır.
window.lxLessonAdded=async function(t,n){if(!t)return;/* v1064: "Ders eklendi" yalnız ders gerçekten kaydedildikten sonra yazılır */const ok=await lxSaved(8000).catch(()=>false);if(!ok)toast('Ders eklendi ama henüz kaydedilemedi. Uygulamayı birkaç saniye kapatma.',6000);document.getElementById('lxAdded')?.remove();const el=document.createElement('div');el.id='lxAdded';el.className='lx-added';el.setAttribute('role','status');
 const ic=(k,f)=>typeof lxIcon==='function'?lxIcon(k):f,cv=t.cover||t.coverUrl||'';
 el.innerHTML=`<span class="la-cv">${ic('bookopen','📖')}${cv&&/^(https?:|data:|blob:)/.test(cv)?`<img src="${e(cv)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:''}</span><span class="la-t"><small>${n>1?n+' ders eklendi':'Ders eklendi'}</small><b>${e(t.n||'Ders')}</b></span><button type="button" class="la-go">Dersi aç</button><button type="button" class="la-x" aria-label="Kapat">${ic('close','✕')}</button>`;
 document.body.append(el);el.querySelector('.la-x').onclick=()=>el.remove();
 el.querySelector('.la-go').onclick=()=>{el.remove();const i=D.texts.findIndex(x=>x&&x.id===t.id);if(i<0){toast('Bu ders artık kitaplıkta yok');return}try{feedClosePv();document.getElementById('sh2')?.remove()}catch(x){}openL(i)};
 const iv=setInterval(()=>{if(!el.isConnected)return clearInterval(iv);try{if(/lesson/.test(tab))el.remove()}catch(x){}},600)};
window.feedClosePv=function(){const o=document.getElementById('fdpv');if(o)o.remove();document.body.classList.remove('fdpv-open')};
// v1127 (L42, Pilot 28.12: "çok kısa olan haberi, reklam dolu haberi ikaz edebilir"): kısa ya da menü/reklam karışmış metin eklenmeden önce söylenir. Eklemeyi engellemez.
window.lxTextWarn=function(t,lv){const w=(String(t||'').match(/\S+/g)||[]).length,L=String(t||'').split('\n').map(x=>x.trim()).filter(Boolean);if(L.length>=8&&typeof webGoodRatio==='function'&&webGoodRatio(L)<.6)return'Metne reklam ya da menü karışmış olabilir.';if(w<(/^A1/.test(lv||'')?40:150))return'Bu yazı çok kısa: '+w+' kelime.';return''};
window.feedPreview=async function(kind,i){feedClosePv();const l=lang(),en=entries(l).find(x=>x.kind===kind&&x.i===i);if(!en)return;const m=SRC[en.src];
 const o=document.createElement('div');o.id='fdpv';o.className='fdpv-bg';o.onclick=ev=>{if(ev.target===o)feedClosePv()};
 o.innerHTML=`<div class="fdpv" role="dialog" aria-label="Önizleme"><div class="fdpv-h"><span class="fdm"><i style="background:${m.c}"></i>${e(m.n)}${en.sub?' · '+e(en.sub):''}</span><button type="button" class="fdpv-x" onclick="feedClosePv()" aria-label="Kapat">✕</button></div><div class="fdpv-cv" id="fdpv-cv" style="--c:${m.c}">${en.img?`<img src="${e(en.img)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:''}<span>${e(m.n.slice(0,1))}</span></div><h3>${e(en.title)}</h3><div class="fdpv-b" id="fdpv-b"><p class="fdpv-ld">Metin yükleniyor…</p></div><div class="fdpv-f"><button type="button" id="fdpv-add" class="fdpv-add" disabled onclick="feedAdd('${kind}',${i},1)">＋ Derse ekle</button></div></div>`;document.body.append(o);document.body.classList.add('fdpv-open');
 try{const g=await feedGet(kind,i);if(!document.getElementById('fdpv'))return;const words=(g.text.match(/\S+/g)||[]).length,ytm=g.yt?(window.lxKonukYt&&lxKonukYt.on()?'▶ Video · yazısı, ekledikten sonra kendiliğinden gelir':lxYtKeyMiss()?'▶ Video · altyazı için önce Ayarlar’dan Supadata ya da Gemini anahtarı kaydedilmeli':'▶ Video · altyazı, derse eklenirken alınır'):g.aud?'🎧 Orijinal ses · ses ve metin birlikte eklenir':words+' kelime'+(g.ex&&g.ex.au?' · 🎧 sesli':''),paras=g.text.split(/\n{2,}|\n/).map(x=>x.trim()).filter(Boolean);let shown=0,html='';for(const p of paras){if(shown>3200){html+='<p class="fdpv-more">… devamı derse eklenince okunur</p>';break}html+='<p>'+e(p)+'</p>';shown+=p.length}
  document.getElementById('fdpv-b').innerHTML=`<p class="fdpv-meta">${ytm}${g.ex&&g.ex.url?` · <a href="${e(g.ex.url)}" target="_blank" rel="noopener">kaynakta aç</a>`:''}</p>${(x=>x?`<p class="fdpv-meta fdpv-warn"><b>${e(x)}</b></p>`:'')(!g.yt&&!g.aud&&lxTextWarn(g.text,en.lv))}${html}`;const cv=document.getElementById('fdpv-cv'),st=!g.yt&&!g.aud&&cnt(l+kind+i+(en.key||''),l,g.text);if(cv&&st&&!cv.querySelector('.lnum')){cv.insertAdjacentHTML('beforeend',lnum(st));const mt=document.querySelector('.fdpv-meta');if(mt)mt.innerHTML+=` · <b>${st.nwC}</b> yeni · ${st.lq} öğreniyor · ${st.knC} biliniyor`;if(tab==='lib'&&libView==='feed')draw()}const b=document.getElementById('fdpv-add');if(b)b.disabled=false}
 catch(x){const b=document.getElementById('fdpv-b');if(b){const lk=(kind==='m'?(M[l]||[])[i]:kind==='b'?(B[l]||[])[i]:null),url=lk&&lk.link||'';b.innerHTML='<p class="fdpv-ld">Bu sitenin metni şu an alınamadı ('+e(String(x.message||x).slice(0,60))+'). Her zaman eklenebilen kaynaklar: VOA, NASA, The Conversation, MIT News, Wikipedia.</p>'+(url?'<p class="fdpv-ld"><b>Elle ekle:</b> 1) Makaleyi aç, tüm metni seçip kopyala. 2) Buraya dön, "Panodan ekle"ye dokun.</p><p><a class="fdpv-add fdpv-lnk" href="'+e(url)+'" target="_blank" rel="noopener">🔗 Makaleyi aç</a></p><p><button type="button" class="fdpv-add" onclick="feedPaste(\''+kind+'\','+i+')">📋 Panodan ekle</button></p>':'')+'<p><button type="button" class="fdpv-add" onclick="feedPreview(\''+kind+'\','+i+')">Tekrar dene</button></p>'}}};
window.feedPaste=async function(kind,i){const l=lang(),v=kind==='m'?(M[l]||[])[i]:kind==='b'?(B[l]||[])[i]:null;if(!v)return;let t='';try{t=await navigator.clipboard.readText()}catch(x){toast('Pano okunamadı: izin ver ya da metni "Metin yapıştır" kartına yapıştır',5000);return}
 t=typeof webNoise==='function'?webNoise(t,v.title):t;if((t.match(/\S+/g)||[]).length<60){toast('Panodaki metin çok kısa: makalenin tüm metnini kopyala',5000);return}
 const ex={url:v.link,course:v.name||(kind==='b'?'BBC News':'Dergi'),img:v.img||'',au:''};feedClosePv();try{const a=addLesson(l,v.title,t,v.link,ex);lxLessonAdded(a[0],a.length)}catch(x){toast('⚠️ Eklenemedi: '+(x.message||x),6000)}redraw()};
window.feedAuto=function(on){D.feedAuto=!!on;save();draw()};
function ytResults(html){let j=null;const m=html.match(/(?:var\s+)?ytInitialData\s*=\s*(\{[\s\S]*?\});\s*<\/script>/);if(m){try{j=JSON.parse(m[1])}catch(x){}}if(!j)return[];const out=[],seenId=new Set();(function walk(o,d){if(!o||typeof o!=='object'||d>30||out.length>=24)return;if(o.videoRenderer&&o.videoRenderer.videoId){const v=o.videoRenderer;if(!seenId.has(v.videoId)&&v.lengthText){seenId.add(v.videoId);const tx=r=>r&&(r.simpleText||(r.runs||[]).map(a=>a.text).join(''))||'';const th=(v.thumbnail&&v.thumbnail.thumbnails||[]);out.push({id:v.videoId,title:tx(v.title),ch:tx(v.ownerText||v.longBylineText),desc:[tx(v.lengthText),tx(v.publishedTimeText),tx(v.viewCountText)].filter(Boolean).join(' · '),img:'https://i.ytimg.com/vi/'+v.videoId+'/hqdefault.jpg',link:'https://www.youtube.com/watch?v='+v.videoId})}return}for(const k in o)walk(o[k],d+1)})(j,0);return out}
window.ytParseResults=ytResults;
async function ytSearchFetch(q,l){const u='https://www.youtube.com/results?hl='+encodeURIComponent(l||'en')+'&sp=EgIQAQ%253D%253D&search_query='+encodeURIComponent(q);let last='';for(const p of [x=>x,x=>'https://corsproxy.io/?'+encodeURIComponent(x),x=>'https://api.allorigins.win/raw?url='+encodeURIComponent(x)]){try{const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),12000);const r=await fetch(p(u),{signal:ctl.signal});clearTimeout(tm);if(!r.ok){last='HTTP '+r.status;continue}const t=await r.text();const res=ytResults(t);if(res.length)return res;last='sonuç ayrıştırılamadı'}catch(x){last=x.name==='AbortError'?'zaman aşımı':(x.message||String(x))}}throw new Error('YouTube araması yapılamadı ('+last+'). Biraz sonra tekrar dene.')}
window.feedYtSearch=function(f){const q=(f.q.value||'').trim();if(!q)return false;const l=lang();YS.q=q;YS.busy=1;YS.err='';YS[l]=[];draw();ytSearchFetch(q,l).then(r=>{YS[l]=r}).catch(x=>{YS.err=x.message||String(x)}).finally(()=>{YS.busy=0;if(tab==='lib'&&libView==='feed')draw()});return false};
window.feedYtClear=function(){const l=lang();YS[l]=[];YS.q='';YS.err='';YS.busy=0;draw()};
window.feedRefresh=function(){const l=lang();feedLim={};delete F[l];feedLoad(l,true);draw()};
const SRC={dogo:{n:'DOGOnews',c:'#ef6c00',lv:'A2–B1'},logo:{n:'ZDF logo!',c:'#f9a825',lv:'A2–B1'},dwt:{n:'DW Top-Thema',c:'#0277bd',lv:'B1'},scx:{n:'scinexx',c:'#00796b',lv:'B2'},naut:{n:'Nautilus',c:'#283593',lv:'C1'},quanta:{n:'Quanta Magazine',c:'#ff6b35',lv:'C1'},aeon:{n:'Aeon',c:'#37474f',lv:'C1'},ts:{n:'tagesschau',c:'#0d47a1',lv:'B2'},spek:{n:'Spektrum',c:'#b71c1c',lv:'C1'},npl:{n:'N + 1',c:'#4527a0',lv:'C1'},sw:{n:'Simple Wikipedia',c:'#3b6ea5',lv:'A2–B1'},mini:{n:'MiniKlexikon',c:'#e07b00',lv:'A1–A2'},klex:{n:'Klexikon',c:'#2f7d4f',lv:'A2–B1'},nil:{n:'News in Levels',c:'#c62828',lv:'A1–B1'},nr:{n:'BBC Newsround',c:'#7a1fa2',lv:'B1'},snx:{n:'Science News Explores',c:'#00838f',lv:'B1'},nl:{n:'nachrichtenleicht',c:'#1565c0',lv:'A2–B1'},fut:{n:'Futurity',c:'#00695c',lv:'B2'},know:{n:'Knowable Magazine',c:'#ad4e00',lv:'C1'},gv:{n:'Global Voices',c:'#33691e',lv:'B2'},b6:{n:'6 Minute English',c:'#0a7a5a',lv:'B1'},gnp:{n:'Global News',c:'#8a1c1c',lv:'C1'},yt:{n:'YouTube',c:'#c4302b',lv:'B2–C1'},voa:{n:'VOA',c:'#1b5fc1',lv:'A2–B1'},bbc:{n:'BBC',c:'#bb1919',lv:'B2'},wp:{n:'Wikipedia',c:'#4a4f57',lv:'B2–C1'},wn:{n:'Wikinews',c:'#23804f',lv:'B2'},sciam:{n:'Scientific American',c:'#1d6fa5',lv:'C1'},newsci:{n:'New Scientist',c:'#d6246e',lv:'C1'},sd:{n:'ScienceDaily',c:'#2e7d32',lv:'C1'},disc:{n:'Discover',c:'#e07b00',lv:'B2'},pop:{n:'Popular Science',c:'#c62828',lv:'B2'},live:{n:'Live Science',c:'#6a4bc4',lv:'B2'},smith:{n:'Smithsonian',c:'#7a5230',lv:'C1'},guard:{n:'Guardian Science',c:'#05598f',lv:'C1'},conv:{n:'The Conversation',c:'#d8352a',lv:'B2–C1'},nasa:{n:'NASA',c:'#0b3d91',lv:'B2'},mit:{n:'MIT News',c:'#a31f34',lv:'C1'},netz:{n:'netzpolitik.org',c:'#1c7c54',lv:'C1'}};
// v1029 (L28): metni hazır gelen (her zaman eklenebilen) kaynaklar önce; metni siteden çekilen kaynaklar (BBC, dergiler) her zaman çalışmayabilir, sonda durur ve öyle yazar.
const FD_LINK=k=>k==='b'||k==='m';
/* kaynak düğmelerinin sırası: tam metinli yazılar, sonra sesli/videolu, en sonda metni siteden alınanlar */const FD_PRI=['mini','klex','sw','nil','nl','dogo','logo','dwt','nr','snx','fut','gv','know','mit','conv','nasa','netz','voa','wn','wp','b6','gnp','yt'],FD_ORD=k=>{const i=FD_PRI.indexOf(k);return i<0?99:i};
/* v1258 (L61, Pilot 01.01.2027 22:15: "Her seviyeye göre kendini kanıtlayan popüler siteler ekle"): seviyeye göre elle seçilmiş siteler. [seviye kümesi, seviye, ad, adres, ne var] */
const SITES={en:[
 ['e','A1–C1','LearnEnglish (British Council)','https://learnenglish.britishcouncil.org/','Seviyeli okuma, dinleme ve video'],
 ['e','A1–B1','News in Levels','https://www.newsinlevels.com/','Aynı haber üç kolay seviyede, sesli'],
 ['e','A1–B2','Breaking News English','https://breakingnewsenglish.com/','Güncel haberler yedi seviyede'],
 ['e','A2–B1','Simple English Wikipedia','https://simple.wikipedia.org/','Kısa ve sade ansiklopedi yazıları'],
 ['e','A2–B2','BBC Learning English','https://www.bbc.co.uk/learningenglish/','Kısa video ve ses dersleri, metinleriyle'],
 ['e','B1','Science News Explores','https://www.snexplores.org/','Gençler için bilim haberleri'],
 ['e','B1','Frontiers for Young Minds','https://kids.frontiersin.org/','Bilim insanlarının gençlere yazdığı makaleler'],
 ['m','B2','Futurity','https://www.futurity.org/','Üniversitelerden araştırma haberleri'],
 ['m','B2','NASA','https://www.nasa.gov/','Uzay ve havacılık, reklamsız'],
 ['m','B2','Global Voices','https://globalvoices.org/','Dünyanın her yerinden insan hikâyeleri'],
 ['h','B2–C1','The Conversation','https://theconversation.com/','Akademisyenlerin yazdığı açıklayıcı yazılar'],
 ['h','B2–C1','TED','https://www.ted.com/talks','Konuşmalar, tam metinleriyle'],
 ['h','C1','Quanta Magazine','https://www.quantamagazine.org/','Fizik, matematik, biyoloji; ödüllü'],
 ['h','C1','Knowable Magazine','https://knowablemagazine.org/','Bilimsel derlemelere dayanan yazılar'],
 ['h','C1','Aeon','https://aeon.co/','Uzun düşünce yazıları ve kısa filmler']],
de:[
 ['e','A1–B1','DW Deutsch lernen','https://learngerman.dw.com/','Nicos Weg ve seviyeli dersler'],
 ['e','A1–A2','MiniKlexikon','https://miniklexikon.zum.de/','Yeni okuyanlar için çok kolay yazılar'],
 ['e','A1–B1','Goethe-Institut','https://www.goethe.de/de/spr/ueb.html','Ücretsiz alıştırma ve videolar'],
 ['e','A2–B1','nachrichtenleicht','https://www.nachrichtenleicht.de/','Haftanın haberleri sade dille, sesli'],
 ['e','A2–B1','Klexikon','https://klexikon.zum.de/','Çocuk ansiklopedisi'],
 ['m','B2','tagesschau','https://www.tagesschau.de/','Günün haberleri'],
 ['m','B2','Planet Wissen','https://www.planet-wissen.de/','Bilim, doğa ve tarih yazıları'],
 ['h','C1','Spektrum der Wissenschaft','https://www.spektrum.de/','Bilim dergisi; bazı yazılar ücretli'],
 ['h','C1','Max-Planck-Gesellschaft','https://www.mpg.de/','Araştırma haberleri'],
 ['h','C1','netzpolitik.org','https://netzpolitik.org/','Teknoloji ve toplum, açık lisanslı']],
ru:[
 ['e','A1–B1','Образование на русском','https://pushkininstitute.ru/','Puşkin Enstitüsü’nün ücretsiz dersleri'],
 ['m','B2','Global Voices','https://ru.globalvoices.org/','Dünyadan insan hikâyeleri'],
 ['h','C1','Arzamas','https://arzamas.academy/','Tarih ve kültür dersleri'],
 ['h','C1','N + 1','https://nplus1.ru/','Bilim ve teknoloji haberleri']]};
function siteBox(l,lev){const L=(SITES[l]||[]).filter(x=>lev==='all'||x[0]===lev);if(!L.length)return'';
 return`<details class="fdsites"${window._fdSt?' open':''} ontoggle="window._fdSt=this.open"><summary><span>${typeof lxIcon==='function'?lxIcon('globe','solo'):''}</span><b>Bu seviyenin popüler siteleri</b><small>${L.length}</small></summary><div>${L.map(x=>`<a href="${e(x[3])}" target="_blank" rel="noopener"><span><b>${e(x[2])}</b><small>${e(x[4])}</small></span><em class="fdlv lv-${x[0]}">${e(x[1])}</em></a>`).join('')}<p>Beğendiğin yazının adresini kopyala, buradan derse çevir.</p><button type="button" class="fdst-go" onclick="lxGoAdd(null)">Adresten ders yap</button></div></details>`}
/* v1259 (L62, Pilot 01.01.2027 22:55: "güncel olanları rahat takip edebilmem için seviye ve daha görsel, kategori benzeri görünüm"): Güncel'in başında simgeli konu kutuları. Kutu, seçili seviyedeki yazıları konuya göre süzer; sayı o konuda kaç yazı olduğunu yazar. */
const CATS=[['all','Hepsi','sparkles'],['news','Haber','newspaper'],['sci','Bilim','cap'],['know','Bilgi','books'],['space','Uzay','globe'],['tech','Teknoloji','tools'],['vid','Video','video'],['aud','Dinle','headphones']];
const CATOF={nil:'news',nr:'news',nl:'news',bbc:'news',voa:'news',wn:'news',ts:'news',gv:'news',dogo:'news',logo:'news',dwt:'news',snx:'sci',fut:'sci',know:'sci',quanta:'sci',sciam:'sci',newsci:'sci',sd:'sci',disc:'sci',pop:'sci',live:'sci',guard:'sci',spek:'sci',npl:'sci',conv:'sci',scx:'sci',naut:'sci',sw:'know',mini:'know',klex:'know',wp:'know',smith:'know',aeon:'know',nasa:'space',netz:'tech',mit:'tech',yt:'vid',b6:'aud',gnp:'aud'};
const catOf=x=>x.kind==='a'?'aud':CATOF[x.src]||'know';let feedCat='all';
window.feedCatSet=function(k){feedCat=k;feedSrc='all';feedLim={};draw()};
let feedSrc='all';
/* v1258 (L60, Pilot 01.01.2027: "daha düşük seviyelerde videolar, güncel haberler de olsun; sadece üst seviyeler eklenmesin"): her yazı ve videonun seviyesi vardır (kaynağın ya da kanalın seviyesi), Güncel seviyeye göre süzülür.
   Seçim dil başına hatırlanır. Hiç seçilmemişse: bilinen kelimesi 2.000'den az olan dilde, kolay yazı yeterliyse (8+) Kolay açılır. */
const YTL={'BBC Learning English':'A2–B1','English with Lucy':'B1',"Rachel's English":'B1','CNN 10':'B1','Deutsch lernen mit der DW':'A1–B1','Easy German':'A2–B1','Deutsch mit Marija':'A1–A2','Learn German with Anja':'A1–A2'};
const lvOf=x=>x.lv||(x.src==='yt'||x.ch?YTL[x.ch]:'')||(SRC[x.src]||SRC.yt).lv,lvB=v=>/^A/.test(v)||v==='B1'?'e':/^B2$|^B1–B2$/.test(v)?'m':'h';
const LVS=[['all','Hepsi',''],['e','Kolay','A1–B1'],['m','Orta','B2'],['h','İleri','B2–C1']];
function curLev(l,all){const c=(D.fdLev||{})[l];if(c)return c;let k=0;try{k=knownRoots(l)}catch(x){}return k<2000&&all.filter(x=>lvB(x.lv)==='e').length>=8?'e':'all'}
window.feedLevSet=function(k){const l=lang();D.fdLev={...(D.fdLev||{}),[l]:k};feedSrc='all';feedLim={};save();draw()};
window.feedEasy=function(){const l=lang();D.fdLev={...(D.fdLev||{}),[l]:'e'};feedSrc='all';save();tab='lib';libSet('feed')};
window.feedSrcSet=function(k){feedSrc=k;draw()};
window.feedMore=function(){feedLim[feedSrc]=(feedLim[feedSrc]||10)+10;draw()};
function durMin(d){d=String(d||'');let s=0;if(/:/.test(d))d.split(':').forEach(p=>s=s*60+(+p||0));else s=+d||0;return s?Math.max(1,Math.round(s/60))+' dk':'ses'}
function tsOf(d){const t=Date.parse(d||'');return isNaN(t)?0:t}
function today0(){const d=new Date();d.setHours(0,0,0,0);return d.getTime()}
function ago(t){if(!t)return'';const m=(Date.now()-t)/6e4;if(m<60)return Math.max(1,Math.round(m))+' dk önce';if(m<1440)return Math.round(m/60)+' sa önce';const d=Math.round(m/1440);if(d<2)return'dün';if(d<30)return d+' gün önce';return new Date(t).toLocaleDateString('tr-TR',{day:'numeric',month:'short',year:d>300?'numeric':undefined})}
function entries(l){const d=F[l]||{news:[],read:[],otd:[],tfa:null},out=[];
 (V[l]||[]).forEach((x,i)=>out.push({src:x.src&&SRC[x.src]?x.src:(l==='de'?'wn':'voa'),kind:'v',i,title:x.title,sub:(x.au?'🎧 sesli':x.by?x.by:''),x:x.desc||x.text,full:x.text,img:x.img,key:x.link,ts:tsOf(x.date)}));
 (B[l]||[]).forEach((x,i)=>out.push({src:'bbc',kind:'b',i,title:x.title,sub:'metin siteden alınır',x:x.desc,img:x.img,key:x.link,lab:'Dersi çıkar',ts:tsOf(x.date)}));
 (A[l]||[]).forEach((x,i)=>out.push({src:x.src==='6min'?'b6':'gnp',kind:'a',i,title:x.title,sub:'🎧 '+durMin(x.dur),x:x.desc,img:x.img,key:x.au,lab:'Dersi çıkar',ts:tsOf(x.date)}));
 (M[l]||[]).forEach((x,i)=>out.push({src:x.src,kind:'m',i,title:x.title,sub:'metin siteden alınır',x:x.desc,img:x.img,key:x.link,lab:'Dersi çıkar',ts:tsOf(x.date)}));
 (YS[l]||[]).forEach((x,i)=>out.push({src:'yt',kind:'ys',sr:1,i,title:x.title,sub:x.ch,x:x.desc,img:x.img,key:x.link,ts:0}));
 (Y[l]||[]).forEach((x,i)=>out.push({src:'yt',kind:'y',i,title:x.title,sub:x.ch,x:x.desc,img:x.img,key:x.link,ts:tsOf(x.date)}));
 (d.news||[]).forEach((x,i)=>out.push({src:'wp',kind:'n',i,title:x.title,sub:'Haberlerde',x:x.story,img:(x.links[0]||{}).img,key:(x.links[0]&&x.links[0].t)||x.title}));
 if(d.tfa)out.push({src:'wp',kind:'t',i:0,title:d.tfa.title,sub:'Günün seçkin maddesi',x:d.tfa.x,img:d.tfa.img,key:d.tfa.key});
 (d.read||[]).forEach((x,i)=>out.push({src:'wp',kind:'r',i,title:x.title,sub:'En çok okunan',x:x.x,img:x.img,key:x.key}));
 (d.otd||[]).forEach((x,i)=>out.push({src:'wp',kind:'o',i,title:x.title,sub:'Tarihte bugün',x:'',img:x.img||'',key:(x.pages[0]&&x.pages[0].key)||x.title.slice(0,80)}));
 for(const x of out){const o=x.kind==='v'?V[l][x.i]:x.kind==='m'?M[l][x.i]:x.kind==='y'?Y[l][x.i]:null;x.lv=lvOf(o&&o.lv?o:{src:x.src,ch:x.src==='yt'?x.sub:''});if(o&&o.enc)x.enc=1}
 return out.map((x,n)=>(x.dt=x.enc?0:x.ts,x.ts||(x.ts=today0()-n),/* L62: tarihsiz ansiklopedi yazısı günün haberinin önüne geçmez */x.enc&&(x.ts-=2*864e5),x)).sort((a,b)=>(FD_LINK(a.kind)-FD_LINK(b.kind))||b.ts-a.ts)}
function card(x,l){const m=SRC[x.src],ini=e(m.n.slice(0,1)),ex=strip(x.x||'').slice(0,150);
 return`<div class="fdc"><div class="fdimg" style="--c:${m.c}" onclick="feedPreview('${x.kind}',${x.i})">${x.img?`<img src="${e(x.img)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`:''}<span>${ini}</span>${(()=>{const c=cnt(l+x.kind+x.i+(x.key||''),l,x.full);return c?lnum(c):''})()}</div><div class="fdb" onclick="feedPreview('${x.kind}',${x.i})"><div class="fdm"><i style="background:${m.c}"></i>${e(m.n)}<em class="fdlv lv-${lvB(x.lv)}">${e(x.lv)}</em>${x.sub?' · '+e(x.sub):''}${x.dt?' · '+e(ago(x.dt)):''}</div><b>${e(x.title)}</b>${ex?`<p>${e(ex)}${strip(x.x||'').length>150?'…':''}</p>`:''}</div>${ADD[l+'|'+x.key]?`<button type="button" class="fdadd adding" data-fd="${x.kind}${x.i}" disabled aria-label="Ekleniyor"><span class="fdspin"></span><small>Ekleniyor</small></button>`:`<button type="button" class="fdadd" data-fd="${x.kind}${x.i}" aria-label="${e(x.lab||'Derse ekle')}: ${e(x.title)}" onclick="feedAdd('${x.kind}',${x.i})"><span>＋</span><small>${e('Ekle')}</small></button>`}</div>`}
window.feedView=function(l){if(!WK[l])return`<div class="box">Güncel akış şimdilik İngilizce, Almanca ve Rusça için var.</div>`;
 if(!F[l]&&!busy[l]&&!err[l])feedLoad(l);const d=F[l];if(d)imgFill(l);
 const top=`<div class="fdhead"><div><h3>📰 Güncel</h3><small>Haber ve makaleleri tek dokunuşla derse çevir</small></div><button type="button" class="fdref" onclick="feedRefresh()" aria-label="Yenile">↻</button></div>`;
 const auto=`<label class="fdauto"><span>Her gün 3 yeni ders kendiliğinden eklensin</span><input type="checkbox" ${D.feedAuto?'checked':''} onchange="feedAuto(this.checked)"></label>`;
 if(err[l]&&!V[l]&&!B[l])return top+auto+`<div class="box">${e(err[l])}</div>`;
 const all0=entries(l).filter(x=>!seen(l,x.key)),allL=all0.filter(x=>!x.sr),lev=curLev(l,allL),allV=allL.filter(x=>lev==='all'||lvB(x.lv)===lev),all=allV.filter(x=>feedCat==='all'||catOf(x)===feedCat),sres=all0.filter(x=>x.sr),srcs=[...new Set(all.map(x=>x.src))].sort((a,b)=>FD_ORD(a)-FD_ORD(b));if(feedSrc!=='all'&&!srcs.includes(feedSrc))feedSrc='all';
 const levs=`<div class="fdlevs" role="group" aria-label="Seviye">${LVS.map(([k,n,t])=>`<button type="button" class="${lev===k?'on':''}" aria-pressed="${lev===k}" onclick="feedLevSet('${k}')"><b>${n}</b><small>${t||allL.length+' yazı'}</small></button>`).join('')}</div>`;
 const ci=k=>typeof lxIcon==='function'?lxIcon(k,'solo'):'',cats=`<div class="fdcats" role="group" aria-label="Konu">${CATS.map(([k,n,ic])=>{const c=k==='all'?allV.length:allV.filter(x=>catOf(x)===k).length;return`<button type="button" class="fdcat c-${k}${feedCat===k?' on':''}${c?'':' none'}" aria-pressed="${feedCat===k}" onclick="feedCatSet('${k}')"><span aria-hidden="true">${ci(ic)}</span><b>${n}</b><small>${c}</small></button>`}).join('')}</div>`;
 const chips=`<div class="fdchips"><button type="button" class="${feedSrc==='all'?'on':''}" onclick="feedSrcSet('all')">Tümü <small>${all.length}</small></button>${srcs.map(k=>`<button type="button" class="${feedSrc===k?'on':''}" onclick="feedSrcSet('${k}')"><i style="background:${SRC[k].c}"></i>${SRC[k].n} <small>${all.filter(x=>x.src===k).length}</small></button>`).join('')}</div>`;
 const listAll=all.filter(x=>feedSrc==='all'||x.src===feedSrc),lim=feedLim[feedSrc]||10,list=listAll.slice(0,lim),moreN=listAll.length-list.length;
 const sbox=`<form class="fdsearch" onsubmit="return feedYtSearch(this)">${lxSq({hint:"YouTube'da aramak istediğiniz videoyu yazın (ör. TED climate)",attrs:`name="q" aria-label="YouTube'da video ara" value="${e(YS.q||'')}"`})}<button type="submit">Ara</button></form>${YS.q||feedSrc==='yt'?lxYtKeyNote():''}${YS.busy?'<div class="box">Aranıyor…</div>':YS.err?`<div class="box">${e(YS.err)}</div>`:YS.q?`<div class="fdsrh"><b>“${e(YS.q)}” sonuçları</b><button type="button" onclick="feedYtClear()">Temizle</button></div>${sres.length?sres.map(x=>card(x,l)).join(''):'<div class="box">Sonuç yok.</div>'}`:''}`;
 const body=!d&&!V[l]&&!B[l]?'<div class="box">Akış yükleniyor…</div>':list.length?list.map(x=>card(x,l)).join('')+(moreN>0?`<button type="button" class="fdmore" onclick="feedMore()"><span class="fdm-ico"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 7v5l3 2"/></svg></span><span class="fdm-tx"><b>Eskileri yükle</b><small>${Math.min(10,moreN)} ders daha · ${moreN} eski kayıt var</small><span class="fdm-bar"><i style="width:${Math.round(100*list.length/(list.length+moreN))}%"></i></span></span><span class="fdm-go">⌄</span></button>`:`<div class="fdend"><span>✓</span> Hepsi bu kadar · ${list.length} ders gösterildi, daha eski kayıt yok</div>`):(lev!=='all'||feedCat!=='all')&&!all.length&&allL.length?'<div class="box">Bu seviyede'+(feedCat!=='all'?' ve konuda':'')+' şu an yazı yok. Başka bir seviye'+(feedCat!=='all'?' ya da konu':'')+' seçebilirsin.</div>':'<div class="box">Hepsini ekledin 🎉 Yeni içerik için yarın tekrar bak ya da ↻ ile yenile.</div>';
 return top+sbox+levs+cats+chips+body.replace(/$/,'')+siteBox(l,lev)+auto+`<small class="fdsrc">Kaynaklar: Wikipedia ve Simple English Wikipedia (CC BY-SA 4.0), MiniKlexikon ve Klexikon (CC BY-SA 4.0), Futurity (CC BY 4.0), Knowable Magazine (CC BY-ND 4.0), Global Voices (CC BY 3.0), VOA Learning English (kamu malı), NASA (kamu malı), The Conversation (CC BY-ND 4.0), MIT News (CC BY-NC-ND 3.0), netzpolitik.org (CC BY-NC-SA 4.0), Wikinews (CC BY 2.5): tam metin, değiştirilmeden, yazarı ve adresiyle. News in Levels, BBC Newsround, Science News Explores, nachrichtenleicht.de, DOGOnews, ZDF logo!, DW Top-Thema, scinexx, Nautilus, Quanta, Aeon, tagesschau, Spektrum, N + 1, Scientific American, New Scientist, ScienceDaily, Discover, Popular Science, Live Science, Smithsonian, Guardian Science (yalnız başlık ve özet; metin kendi cihazından alınır), YouTube (yalnız başlık ve özet), BBC News (yalnız başlık; metin kendi cihazından alınır). Her dersin kaynak adresi derste kayıtlıdır.</small>`};
// günde bir kez otomatik ekleme
async function auto(){if(!D||!D.feedAuto||!window.booted)return;const l=lang();if(!WK[l])return;const dk=ymd(new Date()),k='lexora-feedauto|'+l;if(localStorage.getItem(k)===dk)return;
 try{await feedLoad(l);await voaLoad(l);const d=F[l];if(!d)return;let n=0;const le=curLev(l,entries(l).filter(x=>!x.sr)),okL=x=>le==='all'||lvB(lvOf(x))===le;/* L60: seçili seviyede yazı; seviye seçiliyse Wikipedia yalnız uygun düşerse */const cand=[...(V[l]||[]).map((x,i)=>['v',i,x.link,x]).filter(a=>okL(a[3])&&!seenEver(l,a[2])&&!seen(l,a[2])).slice(0,le==='all'?2:3),...(le==='e'?[]:[...(d.news||[]).map((x,i)=>['n',i,x.links[0]&&x.links[0].t||x.title]),...(d.tfa?[['t',0,d.tfa.key]]:[]),...(d.read||[]).slice(0,4).map((x,i)=>['r',i,x.key])])];
  for(const[kind,i,key]of cand){if(n>=3)break;if(seenEver(l,key)||seen(l,key))continue;try{let name,text,k2=key,ex;if(kind==='v'){const x=V[l][i];name=x.title;text=x.text;ex={url:x.link,course:x.name||'VOA Learning English',au:x.au,img:x.img}}else if(kind==='n'){const x=d.news[i];name=x.title;text=x.story+'\n\n'+x.links.map(y=>y.x).filter(Boolean).map(strip).join('\n\n')}else{const a=kind==='t'?d.tfa:d.read[i];name=a.title;text=await fullText(l,a.key);if(text.length<200)text=a.x}
   if(text&&text.length>=60){addLesson(l,name,text,k2,ex);n++}}catch(x){}}
  localStorage.setItem(k,dk);if(n)toast('📰 '+n+' güncel ders eklendi')}catch(x){}}
setTimeout(auto,6000);
})();
