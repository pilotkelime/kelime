// lingqlib.js — LingQ tarzı kütüphane (v247, Claude)
// 1) Seviyeler: kurslar LingQ'daki gibi Başlangıç 1 … İleri 2 rafına ayrılır (c.lvl 1–6).
// 2) LingQ'dan ders getirme: lingq.com'da (giriş yapılmış tarayıcıda) çalışan toplayıcı, kendi kursları ve/veya açık kütüphaneyi
//    seviye seviye; her ders sesi (au), süresi (dur), zaman damgalı cümleleri (cues) ve Türkçe çevirileriyle gelir.
//    Toplayıcı paketi Lexora'ya postMessage ile gönderir (?lq=1) ya da .json indirir (Ekle → Dosya ile de yüklenir).
// 3) Sesli ders oynatıcısı: x.au olan dersler video dersi ekranında YouTube yerine <audio> ile çalar (lqAudioPlayer, YT.Player ile aynı API).
// Veri: ders {au,dur,lqid,lvl,cueEst}, kurs {lvl,lqid,src:'lingq'|'lingq-lib',desc}. Eski alanlara dokunulmaz.
(function(){
const LQLV=['Seviyesiz','Başlangıç 1','Başlangıç 2','Orta 1','Orta 2','İleri 1','İleri 2'];
const LQCEFR=['','A1','A2','B1','B2','C1','C2'];
window.LQLV=LQLV;
const H=s=>typeof esc==='function'?esc(s):String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const httpsOnly=u=>{u=String(u||'').trim();if(u.startsWith('//'))u='https:'+u;return /^https:\/\/[^\s"'<>]+$/.test(u)?u:''};

// "Beginner 2", "intermediate 1", 3, "B1", "Orta 2" -> 1..6 (0 = bilinmiyor)
function lqLevel(v){if(v==null||v==='')return 0;if(typeof v==='number')return v>=1&&v<=6?Math.round(v):0;const s=String(v).toLowerCase().trim();if(/^[1-6]$/.test(s))return +s;
 const m=s.match(/(beginner|intermediate|advanced|başlangıç|baslangic|orta|ileri)\s*([12])/);if(m){const b={beginner:0,'başlangıç':0,baslangic:0,intermediate:2,orta:2,advanced:4,ileri:4}[m[1]];return b+(+m[2])}
 const c=s.match(/(?:^|[^a-z])([abc])([12])(?:$|[^0-9])/);if(c)return {a:0,b:2,c:4}[c[1]]+(+c[2]);return 0}
window.lqLevel=lqLevel;
const _cl=new WeakMap();
function courseLevel(c){if(!c)return 0;if(c.lvl)return lqLevel(c.lvl);const k=_cl.get(c);if(k&&k.v===DV)return k.r;const nl=lqLevel(c.n);if(nl){_cl.set(c,{v:DV,r:nl});return nl}const n=[0,0,0,0,0,0,0];
 for(const t of D.texts){if(t.c!==c.id)continue;let v=lqLevel(t.lvl);if(!v)for(const g of (t.tg||[])){v=lqLevel(g);if(v)break}if(v)n[v]++}
 let r=0;for(let i=1;i<=6;i++)if(n[i]>n[r])r=i;_cl.set(c,{v:DV,r});return r}
window.courseLevel=courseLevel;
window.lqLevelName=v=>v?LQLV[v]:'';

// ---- zaman damgaları -> cue listesi {a,b,t,tr}
function lqTsOf(v){if(v==null)return null;if(Array.isArray(v)){const a=+v[0],b=+v[1];return isFinite(a)&&v[0]!==null?[a,isFinite(b)&&v[1]!==null?b:null]:null}
 if(typeof v==='object'){const a=+(v.start??v.a??v.begin),b=+(v.end??v.b);return isFinite(a)?[a,isFinite(b)?b:null]:null}const n=+v;return isFinite(n)?[n,null]:null}
function lqEstimate(x,dur){const cs=x.cues||[];if(!cs.length||!(dur>0))return false;const w=cs.map(q=>Math.max(4,(q.t||'').length)),tot=w.reduce((a,b)=>a+b,0);let acc=0;
 cs.forEach((q,i)=>{q.a=+(dur*acc/tot).toFixed(2);acc+=w[i];q.b=+(dur*acc/tot).toFixed(2)});x.cueEst=Math.round(dur);return true}
window.lqEstimate=lqEstimate;
// v941: LingQ bazı derslerde ilk satırdan sonraki bütün zamanlara tam 1 saat ekliyor (0, 3600.9, 3603.1 …). Ders 1 saatten kısaysa o saat çıkarılır. Döner: değişti mi
function lqHour(cues,dur){const mx=Math.max(0,...cues.map(q=>+q.a||0));if(mx<3600||!(dur>0)||dur>=3590||mx-3600>dur+30)return false;const H=cues.filter(q=>q.a>=3600);if(H.length<cues.length*.5||cues.some(q=>q.a<3600&&q.a>dur+30))return false;
 cues.forEach(q=>{if(q.a>=3600)q.a=+(q.a-3600).toFixed(2);if(q.b>=3600)q.b=+(q.b-3600).toFixed(2)});for(let i=1;i<cues.length;i++)if(cues[i].a<cues[i-1].a)cues[i].a=cues[i-1].a;return true}
window.lqHourFix=function(x){if(!x||!x.lqid||!(x.cues||[]).length||!lqHour(x.cues,+x.dur||0))return false;x.cues.forEach(q=>{delete q._vlA;delete q._vlB});if(x.yv&&!x.yv.bad)delete x.yv;if(+x.vt>=3600)x.vt-=3600;x.mt=Date.now();return true};
function lqCues(sents,ts,dur){const rows=[];sents.forEach((s,i)=>{const t=String(s[0]||'').trim();if(/\p{L}/u.test(t))rows.push({t,tr:s[1]||'',z:lqTsOf((ts||[])[i])})});if(!rows.length)return null;
 const have=rows.filter(r=>r.z).length;if(have>=Math.max(1,rows.length*.6)){let sc=1;const mx=Math.max(...rows.filter(r=>r.z).map(r=>r.z[0]));if(dur>0&&mx>dur*5)sc=1/1000;
  const cues=rows.map(r=>({a:r.z?+(r.z[0]*sc).toFixed(2):null,b:r.z&&r.z[1]!=null?+(r.z[1]*sc).toFixed(2):null,t:r.t,tr:r.tr}));
  for(let i=0;i<cues.length;i++){if(cues[i].a==null)cues[i].a=i?cues[i-1].a:0}
  for(let i=0;i<cues.length;i++){if(cues[i].b==null)cues[i].b=cues[i+1]?cues[i+1].a:(dur||cues[i].a+5)}
  cues.sort((p,q)=>p.a-q.a);lqHour(cues,+dur||0);return{cues,est:false}}
 const cues=rows.map(r=>({a:0,b:0,t:r.t,tr:r.tr})),o={cues};if(dur>0)lqEstimate(o,dur);return{cues,est:true}}
// Paketteki ders bilgisinden ses/cue alanlarını kur (yeni derste ve eksik alanları tamamlarken)
function lqApply(o,L){let ch=false;
 const video=[L.yt,L.videoUrl,L.video].find(v=>typeof ytId==='function'&&ytId({yt:v}));
 if(video&&!o.yt){o.yt='https://www.youtube.com/watch?v='+ytId({yt:video});ch=true}
 const mp4=typeof lxMp4==='function'&&lxMp4({yt:L.yt});if(mp4&&!o.yt){o.yt=mp4;ch=true}
 const au=httpsOnly(L.au||L.audio);if(au&&!o.au){o.au=au;ch=true}
 const dur=+L.dur||0;if(dur&&!o.dur){o.dur=Math.round(dur);ch=true}
 if(L.lqid&&!o.lqid){o.lqid=L.lqid;ch=true}const lv=lqLevel(L.lvl);if(lv&&!o.lvl){o.lvl=lv;ch=true}
 const cv=httpsOnly(L.cover);if(cv&&!o.cover){o.cover=cv;ch=true}
 const hs=Array.isArray(L.sents)&&L.sents.length,hasTs=Array.isArray(L.ts)&&L.ts.some(z=>lqTsOf(z));
 const upg=hs&&hasTs&&o.cueEst&&!o.cueAl&&(o.cues||[]).length;if(hs&&(upg||!(o.cues||[]).length)&&(o.au||hasTs)){const pc=upg?o.cues:null;const r=lqCues(L.sents,L.ts,o.dur||0);if(r&&upg&&r.est)return ch;if(r){if(pc)r.cues.forEach((q,i)=>{if(!q.tr&&pc[i]&&pc[i].t===q.t&&pc[i].tr)q.tr=pc[i].tr});o.cues=r.cues;if(r.est){o.cueEst=o.cueEst||1;if(o.dur)lqEstimate(o,o.dur)}else delete o.cueEst;if(upg&&!r.est)lqApply.nT=(lqApply.nT||0)+1;ch=true}}
 // LingQ'nun kendi cümle zamanları her durumda esas: paket gerçek zaman taşıyorsa ve dersin cümleleri paketle aynıysa zamanlar aynen yazılır,
 // tahmin/hizalama izleri silinir. Sesi kullanıcı dosyasıyla değiştirilmiş derse (auLocal) dokunulmaz: o ses LingQ'nun sesi değildir.
 else if(hs&&hasTs&&(o.cues||[]).length&&!o.auLocal){const r=lqCues(L.sents,L.ts,o.dur||0),c=o.cues,nt=v=>String(v||'').replace(/\s+/g,' ').trim();
  if(r&&!r.est&&r.cues.length===c.length){const same=r.cues.every((q,i)=>nt(q.t)===nt(c[i].t));let ok=same;
   if(!same){const m=new Map();c.forEach(q=>{const k=nt(q.t);m.set(k,(m.get(k)||0)+1)});ok=r.cues.every(q=>{const k=nt(q.t),n=m.get(k)||0;if(!n)return false;m.set(k,n-1);return true})}
   if(ok){let df=!!(o.cueEst||o.cueAl)||!same;if(!df)df=r.cues.some((q,i)=>c[i].a!==q.a||c[i].b!==q.b);
    if(df){if(same)r.cues.forEach((q,i)=>{c[i].a=q.a;c[i].b=q.b});else{const tr=new Map();c.forEach(q=>{if(q.tr)tr.set(nt(q.t),q.tr)});r.cues.forEach(q=>{if(!q.tr&&tr.has(nt(q.t)))q.tr=tr.get(nt(q.t))});o.cues=r.cues}
     delete o.cueEst;delete o.cueAl;delete o.alStat;delete o.alW;if(o.yv&&!o.yv.bad)delete o.yv;/* v940: video eşlemesi yeni zamanlarla yeniden kurulur */lqApply.nT=(lqApply.nT||0)+1;ch=true}}}}
 return ch}
window.lqApply=lqApply;

// ---- paket içe aktarma (dosya veya LingQ'dan gelen mesaj): yeni dersleri ekler, aynı derste eksik ses/cue/seviye bilgisini tamamlar
window.importPackData=function(P){try{if(window.lxMdPack)P=lxMdPack(P)}catch(e){}let nL=0,nU=0,nA=0,first=null;lqApply.nT=0;const added=[],now=Date.now();
 for(const C of P.courses||[]){if(!C||!C.n)continue;const l=C.l||'en';let c=(C.lqid&&D.courses.find(x=>x.l===l&&x.lqid==C.lqid))||D.courses.find(x=>x.l===l&&x.n===C.n);
  if(!c){c={id:uid('c'),l,n:String(C.n).slice(0,140),at:now};D.courses.push(c)}
  const cv=httpsOnly(C.cover);if(cv&&!c.cover)c.cover=cv;const lv=lqLevel(C.lvl);if(lv&&!c.lvl)c.lvl=lv;if(C.lqid&&!c.lqid)c.lqid=C.lqid;if(C.src&&!c.src)c.src=C.src;if(C.desc&&!c.desc)c.desc=String(C.desc).slice(0,500);if(C.cat&&(!c.cat||c.catAuto)){c.cat=String(C.cat).slice(0,40);delete c.catAuto}c.mt=now;first=first||c.id;
  for(const L of C.lessons||[]){if(!L||!L.n)continue;const hs=Array.isArray(L.sents)&&L.sents.length;
   const ex=(L.lqid&&D.texts.find(t=>t.l===l&&t.lqid==L.lqid))||D.texts.find(t=>t.c===c.id&&t.n===L.n);
   if(ex){let ch=lqApply(ex,L);if(hs&&!ex.trs&&L.sents.some(z=>z[1])){ex.trs=packTrs(ex,L.sents);ch=true}if(L.done&&!ex.done){ex.done=true;ch=true}if(ch){ex.mt=now;nU++;if(ex.au)nA++}continue}
   const text=hs?L.sents.map(z=>z[0]).join('\n'):String(L.t||'');/* v1234 (L57): L.ask = yazısı eklenince alınan YouTube dersi */const askY=!text.trim()&&L.ask&&typeof youtubeVideoId==='function'&&youtubeVideoId(L.yt||'');if(!text.trim()&&!L.au&&!L.audio&&!askY)continue;
   const o={id:uid('t'),l,c:c.id,n:String(L.n).slice(0,200),t:text,yt:L.yt||'',cues:Array.isArray(L.cues)&&L.cues.length?L.cues:null,cover:'',src:'lingq',mt:now};
   if(askY){o.ytPending=true;o.ytAsk=now;o.src='youtube-video'}
   if(L.done)o.done=true;if(L.pos!=null&&isFinite(+L.pos))o.so=+L.pos;
   {const tg=[...(Array.isArray(L.tags)?L.tags:[]),...(L.lvl&&!lqLevel(L.lvl)?[L.lvl]:[]),...(L.by&&!/^Pilot_Ankara$/i.test(L.by)?['👤 '+L.by]:[])].map(String).filter(Boolean);if(tg.length)o.tg=[...new Set(tg)].slice(0,8)}
   if(hs)o.trs=packTrs(o,L.sents);else if(L.trs&&typeof L.trs==='object')o.trs={...L.trs};lqApply(o,L);if(!o.cues)o.cues=null;if(o.au)nA++;D.texts.push(o);added.push(o);nL++}}
 try{ensureCourses()}catch(e){}save();try{queueLessonCovers(added)}catch(e){}return{nL,nU,nA,first,nT:lqApply.nT||0}};

// ---- aynı dersin kopyalarını birleştir (aynı dil + aynı başlık + aynı metin). İlerlemesi/sesi en çok olan kalır, eksik alanlar kopyalardan tamamlanır,
//      ders LingQ numaralı (lqid'li) kopyanın kursuna taşınır; boşalan kurs ensureCourses ile silinir. Silinen id'ler D.gone'a (eşitleme) yazılır.
// v888: imza artık derslerin kendisinden (kimlik, ad ve metin boyu) çıkar; kelime değişikliği (DV) bütün ders metinlerini yeniden taratmaz.
const lqDdSig=T=>{let h=T.length|0;for(const t of T){if(!t)continue;const id=String(t.id||'');for(let i=0;i<id.length;i++)h=(h*31+id.charCodeAt(i))|0;h=(h*31+(t.t||'').length)|0;h=(h*31+(t.n||'').length*7+(t.cp?1:0)+(t.lqid?2:0)+(t.au?4:0)+(t.yt?8:0))|0}return T.length+'|'+h};
window.lqDedupeLessons=function(){const T=D.texts||[];if(T.length<2)return 0;const sig=lqDdSig(T);if(window.__lqdd===sig)return 0;
 const nz=s=>String(s||'').replace(/\s+/g,' ').trim().toLowerCase(),G={};
 // Y5: tekil başlıklarda uzun ders metnini temizlemeye ve anahtar olarak saklamaya gerek yok.
 const titles=new Map(),candidates=[];
 for(const t of T){
  if(!t||!t.id||!t.n||t.cp)continue;
  const key=t.l+'|'+nz(t.n);
  titles.set(key,(titles.get(key)||0)+1);candidates.push([key,t])
 }
 for(const [key,t] of candidates){
  if(titles.get(key)<2)continue;
  const x=nz(t.t),k=key+'|'+(x.length>=20?x:'#'+(t.yt||t.au||t.id));
  (G[k]||(G[k]=[])).push(t)
 }
 const sc=t=>(t.done?1e6:0)+(t.pg||0)*10+(t.si||0)+(t.showTr?1:0)+(t.au?5:0)+(t.cues&&t.cues.length?3:0)+(t.trs?2:0)+(t.lqid?1:0),rm=new Set(),map={},now=Date.now();
 for(const a of Object.values(G)){if(a.length<2)continue;a.sort((x,y)=>sc(y)-sc(x)||(x.id<y.id?-1:1));const keep=a[0],home=a.find(t=>t.lqid);
  for(const o of a.slice(1)){for(const k of Object.keys(o)){if(k==='id'||k==='c'||k==='so'||k==='mt')continue;const v=keep[k];if(v==null||v===''||v===false||(Array.isArray(v)&&!v.length))keep[k]=o[k]}map[o.id]=keep.id;rm.add(o)}
  if(home&&home!==keep){keep.c=home.c;if(home.so!=null)keep.so=home.so}keep.mt=now}
 if(rm.size){D.texts=D.texts.filter(t=>!rm.has(t));D.gone=Array.isArray(D.gone)?D.gone:[];rm.forEach(t=>D.gone.push(t.id));
  const re=id=>map[id]||id;if(D.last)D.last=re(D.last);if(Array.isArray(D.recent))D.recent=[...new Set(D.recent.map(re))];
  for(const pl of Object.values(D.playlists||{}))if(pl&&Array.isArray(pl.ids)){pl.ids=[...new Set(pl.ids.map(re))];(pl.lists||[]).forEach(z=>z.ids=[...new Set((z.ids||[]).map(re))])}}
 window.__lqdd=lqDdSig(D.texts);return rm.size};


// ---- sesli ders oynatıcısı: YT.Player benzeri arayüz
let LQA=null;
function msHandlers(){if(!('mediaSession' in navigator))return;const h=(n,f)=>{try{navigator.mediaSession.setActionHandler(n,f)}catch(e){}};
 const mine=()=>LQA&&LQA.audio&&tab==='vlesson';
 h('play',()=>mine()?LQA.playVideo():window.plToggle&&window.plToggle());h('pause',()=>mine()?LQA.pauseVideo():window.plToggle&&window.plToggle());
 h('nexttrack',()=>mine()?window.vlGo&&vlGo(1):window.plStep&&window.plStep(1));h('previoustrack',()=>mine()?window.vlGo&&vlGo(-1):window.plStep&&window.plStep(-1));
 h('seekbackward',()=>mine()?LQA.seekTo(LQA.getCurrentTime()-5):window.plBack5&&window.plBack5());h('seekforward',()=>{if(mine())LQA.seekTo(LQA.getCurrentTime()+10)})}
window.lqAudioPlayer=function(elId,x,o){o=o||{};if(LQA)try{LQA.destroy()}catch(e){}
 const box=document.getElementById(elId),cv=typeof thumbOf==='function'?thumbOf(x):'',c=typeof courseOf==='function'?courseOf(x.c):null;
 if(box&&!o.video)box.innerHTML=`<div class="lq-aud">${/^https?:/.test(cv)?`<img src="${H(cv)}" alt="">`:''}<div class="lq-aud-tx"><span class="lq-aud-ic" aria-hidden="true">🎧</span><b>${H(x.n||'Ders')}</b><small>${H(c?c.n:'')}${x.cueAl?(x.cueAl===3?' · Whisper ile hizalandı':x.cueAl===2?' · Gemini ile hizalandı':' · ses analiziyle hizalandı'):x.cueEst?' · cümle zamanları tahmini':''}</small></div></div>`;
 if(!o.video)document.body.classList.add('vl-audio');
 const a=o.video?document.createElement('video'):new Audio();a.preload='auto';if(o.video){a.playsInline=true;a.setAttribute('playsinline','');a.className='lx-mp4';if(/^https?:/.test(cv))a.poster=cv;a.addEventListener('click',()=>{try{vlToggle()}catch(e){}});if(box)box.replaceChildren(a)}/* v1085 (L37): video dosyası aynı oynatıcıda, görüntüsüyle */const ev=o.events||{};let st=-1,ready=false,dead=false,needLoad=false,pend=o.start>0?+o.start:null;/* v907: ses inmeden de konum = kalınan yer (0 değil) */
 const P={audio:a,getCurrentTime:()=>pend!=null?pend:(a.currentTime||0),getDuration:()=>a.duration||x.dur||0,seekTo:t=>{t=Math.max(0,+t||0);if(a.readyState<1){pend=t}else{pend=null;try{a.currentTime=t}catch(e){}}},
  playVideo:()=>{const go=()=>a.play().catch(()=>{try{toast('Ses başlamadı, ▶ düğmesine dokun')}catch(e){}});if(needLoad){needLoad=false;try{toast('Ses Drive\'dan alınıyor…')}catch(e){}lxAuEnsure(x).then(()=>{if(dead)return;if(pend==null&&o.start>0)pend=o.start;a.src=x.au;go()}).catch(e=>{needLoad=true;try{toast('Ses alınamadı: '+(e.message||e))}catch(_){}})}else go()},pauseVideo:()=>{try{a.pause()}catch(e){}},
  getPlayerState:()=>a.ended?0:a.paused?(st===-1?-1:2):(a.readyState<3?3:1),setPlaybackRate:r=>{a.playbackRate=+r||1},getPlaybackRate:()=>a.playbackRate,
  mute:()=>{a.muted=true},unMute:()=>{a.muted=false},isMuted:()=>a.muted,setVolume:v=>{a.volume=Math.max(0,Math.min(1,v/100))},
  destroy:()=>{dead=true;try{a.pause();a.removeAttribute('src');a.load()}catch(e){}document.body.classList.remove('vl-audio');if(LQA===P)LQA=null}};
 const emit=s=>{if(dead)return;st=s;try{ev.onStateChange&&ev.onStateChange({data:s,target:P})}catch(e){}};
 a.addEventListener('playing',()=>{emit(1);try{window.plPause&&window.plPause()}catch(e){}if('mediaSession' in navigator){try{navigator.mediaSession.metadata=new MediaMetadata({title:x.n||'Ders',artist:c?c.n:'Lexora',artwork:/^https:/.test(cv)?[{src:cv}]:[]});navigator.mediaSession.playbackState='playing'}catch(e){}msHandlers()}});
 a.addEventListener('pause',()=>{if(!a.ended)emit(2);try{navigator.mediaSession.playbackState='paused'}catch(e){}});
 a.addEventListener('ended',()=>emit(0));a.addEventListener('waiting',()=>emit(3));
 a.addEventListener('loadedmetadata',()=>{const d=a.duration;if(d>0&&isFinite(d)){let ch=false;if(!x.dur||Math.abs(x.dur-d)>2){x.dur=Math.round(d);ch=true}if(x.cueEst&&!x.cueAl&&Math.abs((+x.cueEst||0)-d)>2){lqEstimate(x,d);ch=true}if(ch)save()}
  if(pend!=null){try{a.currentTime=Math.min(pend,Math.max(0,(a.duration||pend+1)-.3))}catch(e){}pend=null}else if(o.start>0)try{a.currentTime=Math.min(o.start,Math.max(0,(a.duration||o.start+1)-.5))}catch(e){}
  if(!ready){ready=true;try{ev.onReady&&ev.onReady({target:P})}catch(e){}if(o.autoplay)P.playVideo()}});
 a.addEventListener('error',()=>{if(dead)return;if(o.video){try{ev.onError&&ev.onError({target:P})}catch(e){}return}try{toast('Ders sesi açılamadı (internet bağlantısı?)')}catch(e){}});
 a.playbackRate=D.vspd||1;if(o.video)a.src=o.video;else if(x.auLocal&&window.lxAuHas){lxAuHas(x.au).then(h=>{if(dead)return;if(h)a.src=x.au;else{needLoad=true;ready=true;try{ev.onReady&&ev.onReady({target:P})}catch(e){}}})}else{a.src=x.au;if(window.lxAudioLocal)lxAudioLocal(x.au).then(u=>{if(u&&a.paused&&!a.currentTime)a.src=u})}LQA=P;window.LQA=P;return P};

// ---- toplayıcı: lingq.com'da çalışır (yer imi / Claude). Dışarıya hiçbir şey göndermez; sadece Lexora penceresine veya dosyaya verir.
function LQ_COLLECT(O){(async()=>{
 if(!/(^|\.)lingq\.com$/.test(location.hostname)){alert('Bu düğmeyi lingq.com sayfasındayken kullan (LingQ hesabına giriş yapılmış olmalı).');return}
 if(window.__lexoraBusy){alert('Lexora aktarımı zaten çalışıyor.');return}window.__lexoraBusy=1;
 const sleep=ms=>new Promise(r=>setTimeout(r,ms)),box=document.createElement('div');
 box.style.cssText='position:fixed;right:14px;bottom:14px;z-index:2147483647;width:330px;max-width:92vw;background:#0b1f3a;color:#fff;border-radius:14px;padding:14px 16px;font:14px/1.4 system-ui,sans-serif;box-shadow:0 10px 30px #0007';
 box.innerHTML='<b style="font-size:15px">Lexora · LingQ aktarımı</b><div id="lxm" style="margin:8px 0;white-space:pre-line">Başlıyor…</div><div id="lxb" style="display:flex;gap:8px;flex-wrap:wrap"></div>';document.body.appendChild(box);
 const say=t=>{box.querySelector('#lxm').textContent=t};let last=0;
 async function get(u){for(let k=0;k<6;k++){const w=last+(O.gap||900)-Date.now();if(w>0)await sleep(w);last=Date.now();let r;try{r=await fetch(u,{credentials:'include',headers:{accept:'application/json'}})}catch(e){await sleep(2500);continue}
  if(r.status===429){await sleep(((+r.headers.get('retry-after'))||3)*1000+400);continue}if(!r.ok)return null;try{return await r.json()}catch(e){return null}}return null}
 async function all(u,max){const out=[];let url=u;while(url&&out.length<max){const j=await get(url);if(!j)break;const a=Array.isArray(j)?j:(j.results||[]);out.push(...a);url=Array.isArray(j)?null:j.next;if(url)url=url.replace(/^http:/,'https:')}return out.slice(0,max)}
 const pick=(o,...ks)=>{for(const k of ks){const v=k.split('.').reduce((a,b)=>a==null?a:a[b],o);if(v!=null&&v!=='')return v}return null};
 const ytu=value=>{const raw=String(value||'').trim();if(typeof lxMp4==='function'&&lxMp4({yt:raw}))return raw;let id='';if(/^[\w-]{11}$/.test(raw))id=raw;else try{const u=new URL(raw),h=u.hostname.toLowerCase().replace(/^www\./,'');if(['http:','https:'].includes(u.protocol))id=h==='youtu.be'?u.pathname.slice(1).split('/')[0]:/^(?:m\.|music\.)?youtube\.com$|^youtube-nocookie\.com$/.test(h)?(u.searchParams.get('v')||u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})(?:\/|$)/)?.[1]||''):''}catch(_){}return /^[\w-]{11}$/.test(id)?'https://www.youtube.com/watch?v='+id:''};
 const pack={kind:'kelime-dersleri',v:2,from:'lingq',at:Date.now(),courses:[]},notes=[];let nLes=0,nAu=0;
 for(const l of O.langs||['en']){let colls=[];
  if(O.mine){for(const u of[`/api/v3/${l}/collections/my/?page_size=100`,`/api/v3/${l}/search/?shelf=my_lessons&type=collection&page_size=100&sortBy=recentlyOpened`]){say(l.toUpperCase()+': kurs listesi okunuyor…');const a=await all(u,O.maxC||400);if(a.length){colls.push(...a.map(c=>({c,src:'lingq'})));break}}if(!colls.length)notes.push(l.toUpperCase()+': kendi kursların okunamadı')}
  if(O.lib){for(let lv=O.lvFrom||1;lv<=(l==='ru'?Math.min(O.lvTo||6,3):(O.lvTo||6));lv++){say(l.toUpperCase()+': kütüphane seviye '+lv+' okunuyor…');const a=await all(`/api/v3/${l}/search/?type=collection&level=${lv}&sortBy=${O.sort||'mostLiked'}&page_size=${O.per||6}`,O.per||6);if(!a.length)notes.push(l.toUpperCase()+' seviye '+lv+': kütüphane listesi boş geldi');a.forEach(c=>colls.push({c,src:'lingq-lib',lv}))}}
  const seen=new Set();colls=colls.filter(z=>{const id=z.c&&(z.c.id||z.c.pk);if(!id||seen.has(id))return false;seen.add(id);return true});
  let ci=0;for(const{c,src,lv}of colls){ci++;const cid=c.id||c.pk,cn=pick(c,'title','name')||('LingQ '+cid);
   const C={l,n:cn,lqid:cid,src,lvl:pick(c,'level','difficulty')||lv||null,cover:pick(c,'originalImageUrl','imageUrl','image')||'',desc:String(pick(c,'description')||'').slice(0,400),cat:src==='lingq-lib'?'LingQ kütüphanesi':'',lessons:[]};
   let ls=await all(`/api/v3/${l}/collections/${cid}/lessons/?page_size=100`,O.maxL||500);ls.sort((a,b)=>(a.pos??a.index??0)-(b.pos??b.index??0)||a.id-b.id);
   let li=0;for(const L of ls){li++;const lid=L.id||L.pk;if(!lid)continue;say(`${l.toUpperCase()} · kurs ${ci}/${colls.length}: ${cn}\nders ${li}/${ls.length} · toplam ${nLes} ders, ${nAu} sesli`);
    const d=(await get(`/api/v3/${l}/lessons/${lid}/`))||{},s=await get(`/api/v3/${l}/lessons/${lid}/sentences/`),arr=(Array.isArray(s)?s:(s&&s.results)||[]).filter(x=>String(x.text||'').trim());
    const sents=arr.map(x=>{const tr=(x.translations||[]).find(y=>y.language==='tr');return[String(x.text).trim(),tr?tr.text:'']}),ts=arr.map(x=>x.timestamp??x.timestamps??null);
    let au=String(pick(d,'audioUrl','audio','audio_url')||pick(L,'audioUrl','audio')||'');if(au.startsWith('//'))au='https:'+au;if(!/^https:\/\//.test(au))au='';
    const o={n:pick(d,'title')||L.title||('Ders '+li),lqid:lid,pos:L.pos??li,au,yt:ytu(pick(d,'videoUrl','video')||pick(L,'videoUrl')||''),dur:+pick(d,'duration')||+L.duration||0,cover:pick(d,'originalImageUrl','imageUrl','image')||pick(L,'originalImageUrl','imageUrl','image')||'',lvl:pick(d,'level')||C.lvl,done:(+pick(L,'percentCompleted')||0)>=100,tags:Array.isArray(d.tags)?d.tags.slice(0,6):[],sents,ts};
    if(!sents.length){const t=pick(d,'text','content');if(t)o.t=String(t)}if(!sents.length&&!o.t&&!au)continue;
    C.lessons.push(o);nLes++;if(au)nAu++}
   if(C.lessons.length)pack.courses.push(C)}}
 window.__lexoraPack=pack;window.__lexoraBusy=0;
 say(`Hazır: ${pack.courses.length} kurs, ${nLes} ders (${nAu} sesli).${notes.length?'\n'+notes.join('\n'):''}\nŞimdi Lexora'ya gönder.`);
 const bb=box.querySelector('#lxb'),btn=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='border:0;border-radius:10px;padding:9px 12px;font:600 14px system-ui;background:#2dd4bf;color:#04263a;cursor:pointer';b.onclick=f;bb.appendChild(b);return b};
 const T=O.target||'https://pilotkelime.github.io/kelime/',TO=new URL(T).origin;
 window.__lexoraSend=()=>{const w=window.open(T+'?lq=1','lexora');if(!w){say('Açılır pencere engellendi. Tarayıcıda bu site için açılır pencerelere izin ver ya da dosyayı indir.');return}say('Lexora açılıyor, paket gönderiliyor…');
  const on=e=>{if(e.origin!==TO||!e.data)return;if(e.data.kind==='lexora-ready')w.postMessage({kind:'lexora-lingq-pack',pack},TO);if(e.data.kind==='lexora-ok'){removeEventListener('message',on);say(`✅ Lexora'ya eklendi: ${e.data.n} yeni ders, ${e.data.u} ders güncellendi (${e.data.a} sesli). Bu pencereyi kapatabilirsin.`)}};addEventListener('message',on)};
 btn("Lexora'ya gönder",window.__lexoraSend);
 btn('Dosya indir',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(pack)],{type:'application/json'}));a.download='lexora-lingq-'+new Date().toISOString().slice(0,10)+'.json';a.click()});
 btn('Kapat',()=>box.remove())})().catch(e=>{window.__lexoraBusy=0;alert('Lexora aktarımı durdu: '+(e&&e.message||e))})}
window.LQ_COLLECT=LQ_COLLECT;
function lqOpts(){const g=D.lqImp||{};return{langs:g.langs||['en','de'],mine:g.mine!==false,lib:!!g.lib,per:g.per||6,maxL:g.maxL||300,lvFrom:1,lvTo:6,target:location.origin+location.pathname.replace(/index\.html$/,'')}}
window.lqBookmarklet=()=>'javascript:'+encodeURIComponent('('+LQ_COLLECT.toString()+')('+JSON.stringify(lqOpts())+')');

// ---- Lexora tarafı: LingQ penceresinden gelen paketi al
(function(){let q;try{q=new URLSearchParams(location.search).get('lq')}catch(e){}if(q!=='1'||!window.opener)return;
 const OK=['https://www.lingq.com','https://lingq.com'];let got=false;
 addEventListener('message',e=>{if(!OK.includes(e.origin)||got)return;const d=e.data;if(!d||d.kind!=='lexora-lingq-pack'||!d.pack||d.pack.kind!=='kelime-dersleri'||!Array.isArray(d.pack.courses))return;got=true;
  const go2=()=>{if(!window.booted){setTimeout(go2,300);return}let r;try{r=importPackData(d.pack)}catch(err){try{toast('Aktarım hatası: '+(err.message||err))}catch(x){}return}
   try{e.source.postMessage({kind:'lexora-ok',n:r.nL,u:r.nU,a:r.nA},e.origin)}catch(x){}
   try{history.replaceState(history.state,'',location.pathname)}catch(x){}
   D.lqLast={at:Date.now(),n:r.nL,u:r.nU,a:r.nA};save();tab='lib';libView='levels';draw();
   try{busyBox('🎧 LingQ dersleri geldi','');busyDone('✅ Aktarım tamam',`${r.nL} yeni ders eklendi, ${r.nU} ders güncellendi. ${r.nA} derste LingQ sesi var. Kütüphane → Seviyeler'de.`)}catch(x){toast(`${r.nL} ders eklendi`)}};go2()});
 let n=0;const ping=()=>{if(got||n++>90)return;if(window.booted)OK.forEach(o=>{try{window.opener.postMessage({kind:'lexora-ready'},o)}catch(e){}});setTimeout(ping,1000)};ping()})();

// ---- Kütüphane: Seviyeler görünümü
window.lqLevelsView=function(l,cs){const by=[[],[],[],[],[],[],[]];for(const c of cs)by[courseLevel(c)].push(c);const any=by.slice(1).some(a=>a.length);
 const st=(()=>{let au=0,lq=0;for(const t of D.texts)if(t.l===l){if(t.au)au++;if(t.src==='lingq')lq++}return{au,lq}})();
 let h=`<div class="lq-lvhead"><div><b>Seviyelere göre kurslar</b><small>${st.lq} LingQ dersi · ${st.au} sesli</small></div></div>`;/* v1029 (M15): LingQ'dan getir düğmesi kalktı; dersler kütüphaneden eklenir */
 if(!any)h+=`<div class="box">Henüz seviyesi belli kurs yok. <b>LingQ'dan getir</b> ile kurslar seviyeleriyle gelir; mevcut bir kursa kurs menüsünden (⋯ → Seviye ata) seviye verebilirsin.</div>`;
 for(let v=1;v<=6;v++){const g=typeof sortedCourses==="function"?sortedCourses(by[v]):by[v];if(!g.length)continue;h+=`<div class="sec"><h3><span class="lq-lvb lv${v}">${LQCEFR[v]}</span> ${LQLV[v]} <small>${g.length}</small></h3></div><div class="shelf">${g.map(c=>ccardHtml(c,l)).join('')}</div>`}
 if(by[0].length)h+=`<details class="lq-nolv"><summary>Seviyesi belirsiz kurslar <small>${by[0].length}</small></summary><div class="lgrid">${by[0].map(c=>`<div class="lq-lvrow"><span>${H(c.n)}</span><select aria-label="Seviye" onchange="lqSetLevel('${c.id}',this.value)"><option value="0">Seviye seç</option>${LQLV.slice(1).map((n,i)=>`<option value="${i+1}">${n}</option>`).join('')}</select></div>`).join('')}</div></details>`;
 return h};
window.lqSetLevel=(id,v)=>{const c=courseOf(id);if(!c)return;v=+v||0;if(v)c.lvl=v;else delete c.lvl;c.mt=Date.now();save();toast(v?`${c.n}: ${LQLV[v]}`:'Seviye kaldırıldı');if(tab==='lib'||tab==='course')draw()};
window.lqLevelMenu=()=>{const c=courseOf(D.curCourse);if(!c)return;const v=courseLevel(c),m=document.createElement('div');m.id='sh2';
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh"><b>📶 Kurs seviyesi</b><small>${H(c.n)}</small>${LQLV.slice(1).map((n,i)=>`<button class="${v===i+1?'on':''}" onclick="this.closest('#sh2').remove();lqSetLevel('${c.id}',${i+1})">${LQCEFR[i+1]} · ${n}</button>`).join('')}${c.lvl?`<button onclick="this.closest('#sh2').remove();lqSetLevel('${c.id}',0)">Seviyeyi kaldır</button>`:''}<button onclick="this.closest('#sh2').remove()">Vazgeç</button></div>`;document.body.append(m)};

// ---- "LingQ'dan ders getir" ekranı (tab 'lqimp')
window.lqImpSet=(k,v)=>{D.lqImp=D.lqImp||{};if(k==='lang'){const a=new Set(lqOpts().langs);a.has(v)?a.delete(v):a.add(v);if(!a.size)a.add(v);D.lqImp.langs=[...a]}else D.lqImp[k]=v;save();draw()};
window.lqCopyCode=async()=>{const code='('+LQ_COLLECT.toString()+')('+JSON.stringify(lqOpts())+')';try{await navigator.clipboard.writeText(code);toast('Kod kopyalandı')}catch(e){toast('Kopyalanamadı')}};
window.lqScreen=function(v){const o=lqOpts(),last=D.lqLast,lb=o.langs,seg=(k,val,txt,on)=>`<button type="button" class="${on?'on':''}" onclick="lqImpSet('${k}',${JSON.stringify(val).replace(/"/g,"'")})">${txt}</button>`;
 const by={};for(const t of D.texts)if(t.src==='lingq'){const k=t.l;by[k]=by[k]||{n:0,a:0};by[k].n++;if(t.au)by[k].a++}
 v.innerHTML=`<div class="lx-bak lq-imp"><header class="lx-add-head"><h2>LingQ'dan ders getir</h2><p>Kurslar sesleri, cümle zamanları ve Türkçe çevirileriyle, seviye seviye kütüphanene gelir.</p></header>
 <div class="box lq-card"><b>Ne gelsin?</b>
  <div class="lq-seg"><span>Dil</span>${lxLangs().map(k=>seg('lang',k,lxLangTr(k)+(k==='ru'?' (A1–B1)':''),lb.includes(k))).join('')}</div>
  <div class="lq-seg"><span>Kaynak</span>${seg('mine',!o.mine,'Kendi kurslarım',o.mine)}${seg('lib',!o.lib,'LingQ kütüphanesi',o.lib)}</div>
  ${o.lib?`<div class="lq-seg"><span>Her seviyeden</span>${[4,6,10,15].map(n=>seg('per',n,n+' kurs',o.per===n)).join('')}</div>`:''}
  <div class="lq-seg"><span>Kurs başına</span>${[[20,'20 ders'],[50,'50 ders'],[300,'Tümü']].map(([n,t])=>seg('maxL',n,t,o.maxL===n)).join('')}</div>
  <small class="lx-add-desc">${o.lib?'Kütüphaneden Başlangıç 1 ile İleri 2 arasındaki her seviyeden en beğenilen kurslar alınır. ':''}Aynı ders ikinci kez gelirse kopya olmaz; eksik sesi ve cümle zamanları tamamlanır, ilerlemen korunur.</small></div>
 <div class="box lq-card"><b>1. Bilgisayarda düğmeyi yer imlerine sürükle</b><p><a class="lq-bm" href="${H(lqBookmarklet())}" onclick="event.preventDefault();toast('Bu düğmeyi yer imleri çubuğuna sürükle')">Lexora ⇠ LingQ</a></p><small class="lx-add-desc">Chrome'da yer imleri çubuğu görünmüyorsa Ctrl+Shift+B. Seçenekleri değiştirirsen düğmeyi yeniden sürükle.</small></div>
 <div class="box lq-card"><b>2. lingq.com'da düğmeye bas</b><small class="lx-add-desc">LingQ'ya giriş yapılmış sayfadayken yer imine tıkla. Sağ altta ilerleme görünür; bitince <b>Lexora'ya gönder</b>'e bas. Lexora açılır, dersler eklenir ve Drive eşitlemesiyle telefonuna geçer. Şifre veya anahtar gerekmez.</small>
  <details><summary>Yer imi çalışmazsa</summary><small class="lx-add-desc">Kodu kopyala, lingq.com'da F12 → Console'a yapıştırıp Enter'a bas. Ya da bilgisayarın açıkken Claude'a "LingQ derslerini getir" yaz.</small><button type="button" onclick="lqCopyCode()">Kodu kopyala</button></details></div>
 <div class="box lq-card"><b>Ya da paket dosyası yükle</b><small class="lx-add-desc">Aktarımda "Dosya indir" dediysen o .json dosyasını seç.</small><label class="lx-file-btn"><span class="lx-btn-ico" aria-hidden="true">📦</span><span>Paket seç (.json)</span><input type="file" accept=".json,application/json" hidden onchange="lqPackFile(this)"></label></div>
 <div class="box lq-card"><b>Kütüphanende</b><small class="lx-add-desc">${lxLangs().filter(k=>by[k]).map(k=>`${LNAME[k]||k}: ${by[k].n} LingQ dersi, ${by[k].a} sesli`).join(' · ')||'Henüz LingQ dersi yok.'}${last?` · Son aktarım: ${new Date(last.at).toLocaleDateString('tr-TR')} (${last.n} yeni, ${last.u} güncellenen)`:''}</small><button type="button" onclick="tab='lib';libView='levels';draw()">Seviyelere göre aç</button></div></div>`};
window.lqPackFile=async el=>{const f=el.files&&el.files[0];if(!f)return;try{await importPack(f,()=>{})}finally{el.value=''}};

// ---- stil
const css=`body.vl-audio .lq5 .vlplayer{aspect-ratio:auto;height:132px}body.vl-audio.vlmode .lq5 .vlplayer{height:132px}
.lq-aud{position:absolute;inset:0;display:flex;align-items:center;gap:12px;padding:12px 56px 12px 14px;background:linear-gradient(135deg,#0b1f3a,#134e5e);color:#fff;overflow:hidden}
.lq-aud img{width:96px;height:96px;object-fit:cover;border-radius:12px;flex:none;box-shadow:0 4px 14px #0006}.lq-aud-tx{display:flex;flex-direction:column;min-width:0}.lq-aud-tx b{font-size:16px;line-height:1.25;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.lq-aud-tx small{opacity:.8;margin-top:3px}.lq-aud-ic{font-size:20px}
.lq-lvhead{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:6px 0 4px;padding:12px 14px;border-radius:14px;background:var(--surface-1,var(--card,#0001))}.lq-lvhead b{display:block}.lq-lvhead small{opacity:.75}.lq-lvhead button{min-height:44px;white-space:nowrap}
.lq-lvb{display:inline-block;min-width:30px;padding:2px 6px;border-radius:8px;font-size:12px;font-weight:700;text-align:center;color:#fff;background:#3b82f6;vertical-align:middle}.lq-lvb.lv1,.lq-lvb.lv2{background:#16a34a}.lq-lvb.lv3,.lq-lvb.lv4{background:#d97706}.lq-lvb.lv5,.lq-lvb.lv6{background:#dc2626}
.lq-nolv{margin:12px 0}.lq-nolv summary{cursor:pointer;padding:10px 4px;font-weight:600}.lq-lvrow{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 4px;border-bottom:1px solid var(--line,#0002)}.lq-lvrow span{min-width:0;overflow:hidden;text-overflow:ellipsis}.lq-lvrow select{min-height:40px;max-width:150px}
.lq-card{display:flex;flex-direction:column;gap:8px}.lq-seg{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.lq-seg>span{min-width:96px;opacity:.75;font-size:13px}.lq-seg button{min-height:40px;padding:6px 12px;border-radius:20px}.lq-seg button.on{background:var(--ac,#0d7e80);color:var(--on-ac,#fff)}
.lq-bm{display:inline-block;padding:10px 16px;border-radius:12px;background:#0b1f3a;color:#fff!important;font-weight:700;text-decoration:none}.lq-imp details summary{cursor:pointer;margin:6px 0}
.lcard .abadge,.lrow2 .abadge{position:absolute;left:6px;top:6px;font-style:normal;font-size:12px;background:#000a;color:#fff;border-radius:8px;padding:1px 5px}`;
const s=document.createElement('style');s.id='lqlib-css';s.textContent=css;document.head.appendChild(s);
})();

// v783: LingQ zaman onarımı (kendiliğinden, bir kez). Uygulamayla gelen lqts-<dil>.json yalnız LingQ'nun cümle zamanlarını taşır (ders metni yok).
// Cihazdaki LingQ dersinin cümleleri aynıysa (sayı + ilk/son cümle imzası) zamanlar LingQ'nunkiyle AYNEN değiştirilir; hizalama/tahmin yapılmaz.
// Sesi kullanıcı dosyasıyla değiştirilmiş derse (auLocal) ve cümleleri farklı derse dokunulmaz. Dosya sürümü değişince yeniden çalışır.
const LQTS_VER={de:1};
function lqTsSig(cs){const n=t=>String(t||'').toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');return cs.length+':'+n(cs[0].t).slice(0,14)+':'+n(cs[cs.length-1].t).slice(-14)}
window.lqTsRepair=async function(force){let tot=0,seen=0;const done=D.lqtsFix||(D.lqtsFix={});
 for(const l of Object.keys(LQTS_VER)){if(!force&&done[l]===LQTS_VER[l])continue;
  const xs=(D.texts||[]).filter(x=>x&&x.l===l&&x.lqid&&!x.auLocal&&(x.cues||[]).length);if(!xs.length)continue;
  let J;try{const r=await fetch('lqts-'+l+'.json?v='+LQTS_VER[l]);if(!r.ok)continue;J=await r.json()}catch(e){continue}
  let n=0;for(const x of xs){const e=J.L&&J.L[x.lqid];if(!e)continue;const c=x.cues,A=e[1];if(!A||A.length!==c.length||lqTsSig(c)!==e[0])continue;seen++;
   const X=e[3]||{};let df=!!(x.cueEst||x.cueAl);
   for(let i=0;i<c.length;i++){const a=A[i],b=X[i]!=null?X[i]:(i<A.length-1?A[i+1]:e[2]);if(c[i].a!==a||c[i].b!==b){c[i].a=a;c[i].b=b;df=true}}
   if(df){delete x.cueEst;delete x.cueAl;delete x.alStat;delete x.alW;x.mt=Date.now();n++}}
  done[l]=LQTS_VER[l];tot+=n}
 if(tot){try{DV++}catch(e){}}try{save()}catch(e){}
 if(tot)try{toast('🎯 '+tot+' dersin ses–yazı zamanı LingQ\'nun kendi zamanlarıyla düzeltildi',6000)}catch(e){}
 return{fixed:tot,matched:seen}};
(function lqTsBoot(k){if(window.booted&&typeof D!=='undefined'&&D.texts){setTimeout(()=>{try{lqTsRepair()}catch(e){}},2500)}else if(k<60)setTimeout(()=>lqTsBoot(k+1),1000)})(0);
