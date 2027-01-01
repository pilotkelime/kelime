// v1234 (Pilot 01.01.2027: "YouTube videolarını eklemekte problem yaşıyorum, özellikle yeni kullanıcı", kılavuz L57): KONUĞUN YOUTUBE ALTYAZISI ANAHTARSIZ GELİR.
// 1) Konuk "Dersi ekle"ye basar; video dersi hemen kaydolur (ytPending), isteği kendi Drive'ındaki "Lexora Ders İstekleri" klasörüne yazılır (lexora-altyazi-istek.json; konukresim.js ile aynı yol).
// 2) Sahibin Lexora'sı açıkken isteğe bakar, altyazıyı kendi anahtarıyla (Supadata, olmazsa Gemini) alır, paylaşılan "Depo Ekleri" klasörüne lexora-altyazi-<dil>-<video>.json olarak koyar. Aynı video bir kez alınır, bütün konuklara yarar.
// Depodaki yazısız video dersi (pakette ask:1) eklenince aynı yoldan yazısını alır; sahipte de böyledir.
// 3) Konuk dosyayı indirir, metin kendi dersine yerleşir. Kişisel veri gitmez: istekte yalnız video kimliği ve dil vardır. Konukta kendi anahtarı varsa bu yol kullanılmaz.
(function(){
const IST='lexora-altyazi-istek.json',FMT='lexora-altyazi-istek-v1',OUT='lexora-altyazi-v1',SK='lexora-kyt',RX=/^lexora-altyazi-([a-z]{2})-([\w-]{11})\.json$/,A='https://www.googleapis.com/drive/v3/files',DAY=25,q=encodeURIComponent;
const gst=()=>typeof lxGuest==='function'&&lxGuest(),rd=()=>{try{return JSON.parse(localStorage.getItem(SK)||'{}')||{}}catch(e){return{}}},wr=v=>{try{localStorage.setItem(SK,JSON.stringify(v))}catch(e){}};
const ok=()=>typeof D!=='undefined'&&window.booted&&!noSave&&navigator.onLine&&document.visibilityState==='visible'&&window.lxDrv&&window.lxDrvTx;
async function all(t,qs,f){let L=[],pt='';do{const r=await lxDrv.getAgain(A+'?q='+q(qs)+'&fields='+q('nextPageToken,files('+f+')')+'&pageSize=1000'+(pt?'&pageToken='+q(pt):''),{headers:{Authorization:'Bearer '+t}});if(!r.ok)throw new Error('Drive yanıtı '+r.status);const j=await r.json();L=L.concat(j.files||[]);pt=j.nextPageToken||''}while(pt);return L}
const read=async(t,id)=>{const r=await lxDrv.getAgain(A+'/'+id+'?alt=media',{headers:{Authorization:'Bearer '+t}});if(!r.ok)throw new Error('Drive yanıtı '+r.status);return r.json()};
const vid=x=>youtubeVideoId(x.yt||''),waits=()=>D.texts.filter(x=>x&&x.ytAsk&&x.ytPending&&vid(x));
let busy=false,last=0,hot=0;
// v1236 (Pilot 01.01.2027: "Eklenen videoların alt yazılarını da çek"): önceden yazısız kaydedilmiş video dersleri de bir kez sıraya girer
function old(){let n=0;for(const x of D.texts)if(x&&x.ytPending&&!x.ytAsk&&!x.ytErr&&!x.ytOld&&vid(x)){x.ytOld=1;x.ytAsk=Date.now();x.mt=Date.now();n++}if(n)try{save()}catch(e){}return n}
// ---------- konuk ----------
const on=()=>!!(gst()&&typeof lxYtKeyMiss==='function'&&lxYtKeyMiss()&&window.lxKonukDers&&lxKonukDers.on());
function ask(x){x.ytAsk=Date.now();delete x.ytErr;x.mt=Date.now();try{save()}catch(e){}hot=Date.now()+15*6e4;setTimeout(()=>run(true),800)}
async function take(){const W=waits();if(!W.length)return 0;const t=await lxDriveRoTok(false),L=await all(t,"'"+lxGuest.dir.ek+"' in parents and name contains 'lexora-altyazi-' and trashed=false",'id,name,modifiedTime'),by=new Map();
 for(const f of L){const m=RX.exec(f.name);if(m)by.set(m[1]+m[2],f)}let n=0;
 for(const x of W){const id=vid(x),f=by.get(x.l+id);if(!f)continue;let j;try{j=await read(t,f.id)}catch(e){continue}if(!j||j.format!==OUT||j.id!==id||D.texts.indexOf(x)<0||!x.ytPending)continue;
  if(j.err){/* eski bir "yok" cevabı, sonradan yapılan isteği düşürmez */if(Date.parse(f.modifiedTime||0)<x.ytAsk-36e5*24*7)continue;delete x.ytAsk;x.ytErr=String(j.err).slice(0,200);x.mt=Date.now();n++;toast('Altyazı alınamadı: '+(x.n||'Video').slice(0,40)+'. '+x.ytErr,7000);continue}
  let cs;try{cs=youtubeTranscriptCues(j.cues)}catch(e){continue}
  const dl=j.lang&&lxLangIs(j.lang)?j.lang:x.l;if(dl!==x.l){x.l=dl;x.c=lxCourseFor(dl)}
  Object.assign(x,{t:cs.map(c=>c.t).join('\n'),cues:cs,src:j.src||'youtube-captions',mt:Date.now()});if(j.title&&/^YouTube dersi · /.test(x.n||''))x.n=String(j.title).slice(0,160);delete x.ytPending;delete x.ytAsk;delete x.ytErr;n++;
  try{queueLessonTranslations([x]);queueLessonCovers([x])}catch(e){}toast('Altyazı geldi: '+(x.n||'Ders').slice(0,50),5000)}
 if(n){save();try{const i=D.texts.indexOf(W.find(x=>!x.ytPending));if(tab==='vlesson'&&W.includes(D.texts[cur])&&!D.texts[cur].ytPending)openL(cur);else if(['lib','home','course'].includes(tab)&&!document.getElementById('sh')?.innerHTML)draw()}catch(e){}}return n}
async function post(){const v={};for(const x of waits().slice(-40))v[vid(x)]=x.l;const s=JSON.stringify(v),S=rd();if(S.h===s)return 0;if(s==='{}'&&!S.h)return 0;
 const t=await lxDrv.ftok(false),d=await lxKonukDers.dirs(t);await lxDrvTx.outPut(t,d.out,'kaltyazi',IST,new Blob([JSON.stringify({format:FMT,v})]),'application/json');S.h=s;wr(S);return 1}
// ---------- sahip ----------
const day=()=>{const d=new Date(Date.now());return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()},LIM=/limit|quota|credit|kredi|429|402|billing|depleted|failed to fetch|network|zaman aşımı/i;
async function fetchOne(id,l){let r=null,e1='',e2='';if(youtubeCaptionKey())try{r=await youtubeTranscriptCaptions(id,l,true)}catch(e){e1=e.message||String(e)}
 if(!r&&aiCfg().key)try{r={...await youtubeTranscriptGemini(id,l),src:'youtube-gemini'}}catch(e){e2=e.message||String(e)}
 if(!r||!(r.cues||[]).length){const er=new Error([e1,e2].filter(Boolean).join(' | ')||'Altyazı alınamadı.');er.wait=LIM.test(e1)||LIM.test(e2);er.first=e1||e2;throw er}
 const dl=typeof lxTextLang==='function'?lxTextLang(r.cues.slice(0,400).map(c=>c.t).join(' '),r.lang||l):r.lang||l;let title=r.title||'';
 if(!title)for(const u of['https://noembed.com/embed?url=','https://www.youtube.com/oembed?format=json&url='])try{const o=await(await fetch(u+q('https://www.youtube.com/watch?v='+id),{signal:AbortSignal.timeout(6000)})).json();if(o.title){title=o.title;break}}catch(e){}
 return{format:OUT,id,l,lang:dl,title,src:r.src,cues:r.cues}}
async function serve(){if(lxYtKeyMiss()||window.lxDrvOk&&!lxDrvOk())return 0;const ek=lxGuest.dir.ek,t=await lxDriveRoTok(false);
 const files=await all(t,"name='"+IST+"' and trashed=false",'id,size,owners(emailAddress)');const own=waits();if(!files.length&&!own.length)return 0;
 const r=await lxDrv.getAgain(A+'/'+ek+'?fields=permissions(emailAddress)',{headers:{Authorization:'Bearer '+t}});if(!r.ok)throw new Error('Drive '+r.status);
 const P=new Set(((await r.json()).permissions||[]).map(x=>String(x.emailAddress||'').toLowerCase()).filter(Boolean)),Q=new Map();
 for(const f of files){if(!P.has(String(f.owners?.[0]?.emailAddress||'').toLowerCase())||+f.size>1e5)continue;let j;try{j=await read(t,f.id)}catch(e){continue}if(!j||j.format!==FMT||!j.v||typeof j.v!=='object')continue;for(const[id,l]of Object.entries(j.v).slice(0,40))if(/^[\w-]{11}$/.test(id)&&lxLangIs(l))Q.set(l+id,[id,l])}
 for(const x of own)Q.set(x.l+vid(x),[vid(x),x.l]);// sahibin kendi bekleyen videoları (depodan gelen, v1234)
 if(!Q.size)return 0;const have=new Set((await all(t,"'"+ek+"' in parents and name contains 'lexora-altyazi-' and trashed=false",'name')).map(f=>{const m=RX.exec(f.name);return m?m[1]+m[2]:''}));
 const S=rd(),E=S.e=S.e||{};if(S.d!==day()){S.d=day();S.n=0}let n=0;
 for(const[k,[id,l]]of Q){if(have.has(k)||S.n>=DAY||n>=4||!ok())continue;const b=E[k];if(b&&Date.now()<b.at)continue;let o;
  // sahibin kendi dersinde bu videonun altyazısı varsa kota harcanmaz
  const mine=D.texts.find(x=>x&&x.l===l&&!x.ytPending&&vid(x)===id&&ytHasCaptions(x)&&!x.lqid);
  if(mine)o={format:OUT,id,l,lang:l,title:mine.n||'',src:mine.src||'youtube-captions',cues:mine.cues.map(c=>({a:c.a,z:c.z,t:c.t}))};
  else{S.n++;wr(S);try{o=await fetchOne(id,l)}catch(e){const c=(b&&b.c||0)+(e.wait?0:1);if(c<2){E[k]={c,at:Date.now()+(e.wait?36e5:3*6e4)};wr(S);continue}o={format:OUT,id,l,err:typeof ytErrTr==='function'?ytErrTr(e.first||e.message):e.message}}}
  await lxDrvTx.outPut(await lxDrv.ftok(false),ek,'ka_'+k,'lexora-altyazi-'+l+'-'+id+'.json',new Blob([JSON.stringify(o)]),'application/json');delete E[k];wr(S);n++}
 wr(S);return n}
async function run(force){if(busy||!ok())return null;const g=gst(),now=Date.now();if(g?window.lxKonukDers&&lxKonukDers.on():!lxYtKeyMiss())old();if(!g&&!localStorage.getItem('lexora-gclient'))return null;if(g&&(!(window.lxKonukDers&&lxKonukDers.on())||!waits().length&&!rd().h))return null;if(!force&&now-last<(g?(now<hot?25000:120000):40000))return null;busy=true;last=now;
 try{if(!g){let n=0;try{n=await serve()}finally{await take()}return n}let n=0;try{n=await take()}finally{await post()}return n}catch(e){return null}finally{busy=false}}
setTimeout(()=>run(),9000);setInterval(()=>run(),25000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){hot=Date.now()+5*6e4;setTimeout(()=>run(),5000)}});
window.lxKonukYt={on,ask,run:()=>run(true),waits};
})();
