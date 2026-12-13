// Playlist: dersleri sırayla dinle.
// İki ses motoru: 'yt' = videonun orijinal sesi (YouTube, ekran açıkken) ve 'tts' = ders metni Gemini sesiyle okunur (<audio> + Media Session, ekran kapalıyken de çalar).
// Veri: D.playlist={ids:[ders id'leri],i:şimdiki sıra,rep:'all'|'one'|'off',rate:1,eng:'yt'|'tts'}. Konumlar localStorage'da (lexora-plpos, lexora-pltts).
(function(){
const byId=id=>D.texts.find(t=>t.id===id);
const store=()=>{if(!D.playlists){D.playlists={};const o=D.playlist;if(o&&Array.isArray(o.ids)){for(const id of o.ids){const t=byId(id),l=t?t.l:'en',q=D.playlists[l]=D.playlists[l]||{ids:[],i:0,rep:o.rep||'all',rate:o.rate||1,eng:o.eng||'yt'};q.ids.push(id)}}}return D.playlists};
const pl=()=>{const S=store(),L=D.lang||'en',p=S[L]=S[L]||{ids:[],i:0,rep:'all',rate:1,eng:'yt'};if(!Array.isArray(p.ids))p.ids=[];if(!p.rep)p.rep='all';if(!p.rate)p.rate=1;if(!p.eng)p.eng='yt';return p};
window.plCfg=pl;
const cur=()=>{const p=pl();return byId(p.ids[p.i])};
const ic=n=>lxIcon(n,'solo');
const I={play:'play',pause:'pause',next:'next',prev:'previous',back5:'repeat',more:'more'};
const POS='lexora-plpos',TK='lexora-pltts';
const getPos=id=>{try{return +(JSON.parse(localStorage.getItem(POS)||'{}')[id]||0)}catch(e){return 0}};
const setPos=(id,s)=>{try{const o=JSON.parse(localStorage.getItem(POS)||'{}');if(s>3)o[id]=Math.floor(s);else delete o[id];localStorage.setItem(POS,JSON.stringify(o))}catch(e){}};
const ttsPos=id=>{try{return JSON.parse(localStorage.getItem(TK)||'{}')[id]||[0,0]}catch(e){return[0,0]}};
const setTtsPos=(id,n,t)=>{try{const o=JSON.parse(localStorage.getItem(TK)||'{}');if(n>0||t>3)o[id]=[n,Math.floor(t)];else delete o[id];localStorage.setItem(TK,JSON.stringify(o))}catch(e){}};
let playLang='',P=null,ready=false,host=null,started=false,state=-1,loadedId='',A=null,T=null,sleepT=null,sleepMin=0;
const hasKey=()=>{try{return !!aiCfg().key}catch(e){return false}};
const vidOf=t=>typeof ytId==='function'&&t?ytId(t):'';
const hasAu=t=>!!t&&/^https:\/\//.test(t.au||'');
const usesTts=t=>!!t&&(hasAu(t)||pl().eng==='tts'||!vidOf(t));
// Ekran kapalıyken (sayfa gizli) sıradaki video dersi YouTube'da başlayamaz; Gemini anahtarı varsa metni okunarak devam eder.
const ttsFor=t=>usesTts(t)||(!!t&&document.hidden&&!!vidOf(t)&&hasKey()&&(t.t||'').length>40);
// ---- ses önbelleği (IndexedDB 'lexora-audio'; yedeğe girmez)
const idb=(()=>{let db;const open=()=>db||(db=new Promise((ok,no)=>{const r=indexedDB.open('lexora-audio',1);r.onupgradeneeded=()=>r.result.createObjectStore('a');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
 return{get:async k=>{try{const d=await open();return await new Promise(ok=>{const q=d.transaction('a').objectStore('a').get(k);q.onsuccess=()=>ok(q.result);q.onerror=()=>ok(null)})}catch(e){return null}},
  put:async(k,v)=>{try{const d=await open();d.transaction('a','readwrite').objectStore('a').put(v,k)}catch(e){}},
  clear:async()=>{try{const d=await open();d.transaction('a','readwrite').objectStore('a').clear()}catch(e){}}}})();
const b64=s=>{const bin=atob(s),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return u};
function wav(pcm,rate){const h=new DataView(new ArrayBuffer(44)),w=(o,s)=>{for(let i=0;i<s.length;i++)h.setUint8(o+i,s.charCodeAt(i))};w(0,'RIFF');h.setUint32(4,36+pcm.length,true);w(8,'WAVEfmt ');h.setUint32(16,16,true);h.setUint16(20,1,true);h.setUint16(22,1,true);h.setUint32(24,rate,true);h.setUint32(28,rate*2,true);h.setUint16(32,2,true);h.setUint16(34,16,true);w(36,'data');h.setUint32(40,pcm.length,true);return new Blob([h,pcm],{type:'audio/wav'})}
const clean=s=>s.replace(/[\p{Extended_Pictographic}️‍]/gu,'').replace(/\s+/g,' ').trim();
function ttsChunks(t){const ss=typeof sentsOf==='function'?sentsOf(t):[[0,t.t.length]],out=[];let c='';for(const[a,b]of ss){const s=clean(t.t.slice(a,b));if(!s)continue;if(c&&c.length+s.length>900){out.push(c);c=''}c+=(c?' ':'')+s}if(c)out.push(c);return out}
async function ttsModel(){const c=aiCfg();if(c.tts)return c.tts;const j=await gemFetch('models?pageSize=1000'),ms=(j.models||[]).map(m=>m.name.replace('models/','')).filter(n=>/gemini/.test(n)&&/tts/.test(n)),m=ms.find(n=>/flash/.test(n))||ms[0];if(!m)throw new Error('Ses üretim modeli bulunamadı');c.tts=m;aiSave(c);return m}
const PF={};
function ttsGet(S,n){if(n>=S.chunks.length)return Promise.resolve(null);const k=`${S.id}|${n}|${S.len}|Kore`;if(PF[k])return PF[k];
 return PF[k]=(async()=>{let b=await idb.get(k);if(b)return b;const m=await ttsModel(),j=await gemFetch(`models/${m}:generateContent`,{contents:[{parts:[{text:S.chunks[n]}]}],generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:'Kore'}}}}});
  const part=((j.candidates||[])[0]?.content?.parts||[]).find(p=>p.inlineData);if(!part)throw new Error('Ses üretilemedi');const rate=+((part.inlineData.mimeType||'').match(/rate=(\d+)/)||[])[1]||24000;b=wav(b64(part.inlineData.data),rate);idb.put(k,b);return b})().catch(e=>{delete PF[k];throw e})}
function audio(){if(A)return A;A=new Audio();A.preload='auto';A.addEventListener('ended',ttsEnded);A.addEventListener('error',()=>{const S=T;if(S&&S.au&&!S.sw&&A.src===S.au)setTimeout(()=>{if(T!==S)return;toast('Ses dosyası açılamadı, sıradakine geçiliyor');window.plStep(1,true)},300)});A.addEventListener('play',()=>{if(T){state=1;setBtns();msState()}});A.addEventListener('pause',()=>{if(T&&!T.sw){state=2;setBtns();msState()}});return A}
function msState(){if('mediaSession' in navigator){try{navigator.mediaSession.playbackState=state===1?'playing':'paused'}catch(e){}}}
async function ttsPlayChunk(n,at){const S=T;if(!S)return;S.n=n;S.sw=true;state=3;setBtns();let blob;
 if(S.au){if(S.loc&&!S.ok){try{toast('Ses Drive\'dan alınıyor…');await lxAuEnsure({au:S.au});S.ok=1}catch(e){toast('Ses alınamadı: '+(e.message||e));return}if(T!==S)return}const a=audio();if(a.src!==S.au)a.src=S.au;a.playbackRate=pl().rate;const seek=()=>{if(at>0)try{a.currentTime=Math.min(at,Math.max(0,(a.duration||at+1)-.5))}catch(e){}};if(a.readyState>=1)seek();else a.onloadedmetadata=seek;try{await a.play()}catch(e){toast('Oynatma başlamadı, ▶ düğmesine dokun')}S.sw=false;return}
 try{blob=await ttsGet(S,n)}catch(e){if(T!==S)return;S.sw=false;state=2;setBtns();toast('Ses üretilemedi: '+(e.message||e));return}
 if(T!==S||S.n!==n)return;const a=audio(),u=URL.createObjectURL(blob),old=S.url;S.url=u;a.src=u;a.playbackRate=pl().rate;a.onloadedmetadata=()=>{if(at>0)try{a.currentTime=Math.min(at,Math.max(0,a.duration-.3))}catch(e){}};
 try{await a.play()}catch(e){toast('Oynatma başlamadı, ▶ düğmesine dokun')}S.sw=false;if(old)URL.revokeObjectURL(old);ttsGet(S,n+1).catch(()=>{});ttsGet(S,n+2).catch(()=>{})}
function ttsEnded(){const S=T;if(!S)return;if(S.n+1<S.chunks.length){ttsPlayChunk(S.n+1,0);return}setTtsPos(S.id,0,0);if(pl().rep==='one'){ttsPlayChunk(0,0);return}window.plStep(1,true)}
function ttsStart(t){if(hasAu(t)){const[,s]=ttsPos(t.id);T={id:t.id,chunks:[0],len:0,n:0,url:null,sw:false,au:t.au,loc:!!t.auLocal};ttsPlayChunk(0,s);return true}const chunks=ttsChunks(t);if(!chunks.length){toast('Bu dersin okunacak metni yok');return false}const[n,s]=ttsPos(t.id);T={id:t.id,chunks,len:t.t.length,n:0,url:null,sw:false};ttsPlayChunk(Math.min(n,chunks.length-1),s);return true}
function ttsStop(){try{A&&A.pause()}catch(e){}if(T&&T.url)URL.revokeObjectURL(T.url);T=null}
// ---- arayüz
function mount(){if(host&&document.body.contains(host))return host;host=document.createElement('div');host.id='plhost';host.className='off';
 host.innerHTML=`<div class="plv"><div id="plyt"></div><div class="plcov" id="plcov"></div></div><button type="button" class="plsz" onclick="plSize()" aria-label="Oynatıcıyı küçült / büyüt">⌄</button><div class="plc"><div class="plt"><b id="plti">Playlist</b><small id="plts"></small></div><input id="plseek" type="range" min="0" max="1000" value="0" aria-label="Konum" oninput="plSeek(this.value)"><div class="plb"><button type="button" onclick="plStep(-1)" aria-label="Önceki ders">${ic(I.prev)}</button><button type="button" class="pl5" onclick="plBack5()" aria-label="5 saniye geri">${ic(I.back5)}</button><button type="button" id="plpp" class="plpp" onclick="plToggle()" aria-label="Oynat/Duraklat">${ic(I.play)}</button><button type="button" onclick="plStep(1)" aria-label="Sonraki ders">${ic(I.next)}</button><button type="button" class="plpill plmore" onclick="plOpts()" aria-label="Seçenekler">${ic(I.more)}</button><button type="button" class="plpill plx" onclick="plStop()" aria-label="Kapat">${ic('close')}</button></div></div>`;
 document.body.appendChild(host);setBtns();return host}
const $h=s=>host&&host.querySelector(s);
function setBtns(){const p=pl();if($h('#plrep'))$h('#plrep').textContent='↻ '+({all:'Tümü',one:'Tek',off:'Kapalı'}[p.rep]||'Tümü');if($h('#plrate'))$h('#plrate').textContent=p.rate+'×';if($h('#pleng'))$h('#pleng').textContent=p.eng==='tts'?'Ses: Ekran kapalı':'Ses: Video';if($h('#plsleep'))$h('#plsleep').textContent='⏲ '+(sleepMin?sleepMin+' dk':'Kapalı');if($h('#plpp'))$h('#plpp').innerHTML=state===3?'<span class="plspin" aria-label="Hazırlanıyor"></span>':ic(state===1?I.pause:I.play)}
function title(){const t=cur();const c=t&&D.courses.find(x=>x.id===t.c);const p=pl();if($h('#plti'))$h('#plti').textContent=t?t.n:'Playlist boş';if($h('#plts'))$h('#plts').textContent=t?`${p.i+1}/${p.ids.length}${c?' · '+c.n:''}`:'';
 const cv=t&&typeof thumbOf==='function'?thumbOf(t):'';if(host){host.classList.toggle('tts',usesTts(t));const e=$h('#plcov');if(e)e.style.backgroundImage=cv&&/^(https?:|data:|blob:)/.test(cv)?`url("${cv}")`:''}
 if('mediaSession' in navigator&&t){try{navigator.mediaSession.metadata=new MediaMetadata({title:t.n,artist:c?c.n:'Lexora',artwork:cv&&/^https?:/.test(cv)?[{src:cv}]:[]})}catch(e){}}}
function ensurePlayer(){return new Promise(ok=>{if(P&&ready)return ok(true);if(P)return ok(false);mount();if(typeof ytApi!=='function')return ok(false);ytApi().then(()=>{if(!window.YT||!YT.Player)return ok(false);P=new YT.Player('plyt',{width:'100%',height:'100%',playerVars:{playsinline:1,rel:0,modestbranding:1},events:{onReady:()=>{ready=true;ok(true)},onStateChange:e=>{if(T)return;state=e.data;setBtns();if(e.data===0)plEnded();if(e.data===1){try{P.setPlaybackRate(pl().rate)}catch(x){}}},onError:()=>{toast('Video açılamadı, sıradakine geçiliyor');setTimeout(()=>plStep(1,true),600)}}})}).catch(()=>ok(false))})}
async function load(i,auto){const p=pl();if(!p.ids.length)return;p.i=Math.max(0,Math.min(i,p.ids.length-1));const t=cur();if(!t)return;const vid=vidOf(t),tts=ttsFor(t);
 if(tts&&!hasAu(t)&&!hasKey()){if(vid&&p.eng!=='tts'){}else{toast('Ekran kapalı dinleme için Ayarlar > Yapay zekâ bölümünde Gemini anahtarı gerekli');if(auto)plStep(1,true);return}}
 started=true;playLang=D.lang;mount();
 if(tts&&(hasAu(t)||hasKey())){try{P&&P.pauseVideo()}catch(e){}loadedId='';ttsStop();title();if(host)host.classList.add('tts');plLayout();ttsStart(t);setBtns();save();if(tab==='lib')plRenderList();return}
 if(!vid){toast('Bu dersin orijinal sesi yok');if(auto)plStep(1,true);return}
 ttsStop();title();plLayout();const ok=await ensurePlayer();if(!ok){toast('YouTube oynatıcısı yüklenemedi (internet?)');return}
 loadedId=t.id;P.loadVideoById({videoId:vid,startSeconds:getPos(t.id)});setBtns();save();if(tab==='lib')plRenderList()}
window.plPlay=i=>load(i);
window.plToggle=async()=>{if(T){const a=audio();if(a.paused)a.play().catch(()=>{});else a.pause();return}if(!P||!ready||!loadedId){return load(pl().i)}if(state===1)P.pauseVideo();else P.playVideo()};
window.plStep=(d,auto)=>{const p=pl();if(!p.ids.length)return;let n=p.i+d;if(n>=p.ids.length){if(p.rep==='off'&&auto){state=2;setBtns();return}n=0}if(n<0)n=p.ids.length-1;setPos(p.ids[p.i],0);setTtsPos(p.ids[p.i],0,0);load(n,auto)};
function plEnded(){const p=pl();setPos(p.ids[p.i],0);if(p.rep==='one'){P.seekTo(0);P.playVideo();return}plStep(1,true)}
window.plRep=()=>{const p=pl();p.rep={all:'one',one:'off',off:'all'}[p.rep]||'all';save();setBtns()};
window.plRate=()=>{const p=pl(),r=[1,1.25,1.5,0.75],i=r.indexOf(p.rate);p.rate=r[(i+1)%r.length];save();setBtns();try{P&&P.setPlaybackRate(p.rate)}catch(e){}if(A)A.playbackRate=p.rate};
window.plSeek=v=>{try{if(T){const a=audio(),f=T.chunks.length*v/1000,n=Math.min(T.chunks.length-1,Math.floor(f));if(n===T.n&&a.duration)a.currentTime=(f-n)*a.duration;else ttsPlayChunk(n,0);return}if(P&&ready){const d=P.getDuration()||0;P.seekTo(d*v/1000,true)}}catch(e){}};
window.plBack5=()=>{try{if(T){const a=audio();a.currentTime=Math.max(0,a.currentTime-5);return}if(P&&ready)P.seekTo(Math.max(0,P.getCurrentTime()-5),true)}catch(e){}};
window.plPause=()=>{try{P&&P.pauseVideo()}catch(e){}try{A&&A.pause()}catch(e){}};
window.plSize=()=>{D.plFull=D.plFull===false;save();plLayout()};
window.plStop=()=>{try{P&&P.pauseVideo()}catch(e){}ttsStop();started=false;state=-1;if(host)host.classList.add('off');document.body.classList.remove('pl-on');try{plLayout()}catch(e){}};
window.plYtApp=()=>{const p=pl(),ids=p.ids.map(byId).filter(Boolean);const order=ids.slice(p.i).concat(ids.slice(0,p.i)).map(vidOf).filter(Boolean).slice(0,50);if(!order.length){toast('Playlist\'te YouTube videosu yok');return}
 try{P&&P.pauseVideo()}catch(e){}ttsStop();state=2;setBtns();window.open('https://www.youtube.com/watch_videos?video_ids='+order.join(','),'_blank','noopener')};
window.plEng=()=>{const p=pl();p.eng=p.eng==='tts'?'yt':'tts';save();setBtns();if(started)load(p.i);else title()};
window.plSleep=()=>{const o=[0,15,30,60],i=o.indexOf(sleepMin);sleepMin=o[(i+1)%o.length];clearTimeout(sleepT);sleepT=null;if(sleepMin)sleepT=setTimeout(()=>{try{P&&P.pauseVideo()}catch(e){}try{A&&A.pause()}catch(e){}sleepMin=0;setBtns();toast('Zamanlayıcı bitti, dinleme durdu')},sleepMin*60000);setBtns();toast(sleepMin?`${sleepMin} dk sonra duracak`:'Zamanlayıcı kapalı')};
window.plHas=t=>!!t&&!!t.id&&pl().ids.includes(t.id);
const canPlay=t=>!!t&&(!!vidOf(t)||hasAu(t)||((t.t||'').length>40));
window.plToggleLesson=i=>{const t=D.texts[i];if(!t)return;if(!canPlay(t)){toast('Bu dersin dinlenecek içeriği yok');return}const p=pl(),k=p.ids.indexOf(t.id);if(k>=0){const was=p.ids[p.i];p.ids.splice(k,1);if(k<p.i)p.i--;if(p.i>=p.ids.length)p.i=Math.max(0,p.ids.length-1);if(was===t.id&&started){plStop();loadedId=''}}else p.ids.push(t.id);save();toast(k>=0?'Playlist\'ten çıkarıldı':'Playlist\'e eklendi');if(tab==='lib'||tab==='course')draw()};
window.plAddCourse=cid=>{const p=pl();let n=0;for(const[t]of lessonsOf(cid)){if(t.id&&(vidOf(t)||hasAu(t)||(p.eng==='tts'&&canPlay(t)))&&!p.ids.includes(t.id)){p.ids.push(t.id);n++}}save();toast(n?`${n} ders playlist'e eklendi`:'Eklenecek yeni ders yok');if(tab==='lib'||tab==='course')draw()};
window.plRemove=i=>{const p=pl(),id=p.ids[i];if(id==null)return;p.ids.splice(i,1);if(i<p.i)p.i--;if(p.i>=p.ids.length)p.i=Math.max(0,p.ids.length-1);if(started&&id===(T?T.id:loadedId)){plStop();loadedId=''}save();draw()};
window.plMove=(i,d)=>{const p=pl(),j=i+d;if(j<0||j>=p.ids.length)return;const cu=p.ids[p.i];[p.ids[i],p.ids[j]]=[p.ids[j],p.ids[i]];p.i=p.ids.indexOf(cu);save();draw()};
window.plClear=()=>{if(!confirm('Playlist temizlensin mi? (Dersler silinmez.)'))return;plStop();loadedId='';const p=pl();p.ids=[];p.i=0;save();draw()};
window.plOpenLesson=i=>{const p=pl(),t=byId(p.ids[i]),k=D.texts.indexOf(t);if(k>=0&&typeof openL==='function')openL(k)};
window.plClearAudio=async()=>{await idb.clear();Object.keys(PF).forEach(k=>delete PF[k]);toast('Ses önbelleği temizlendi')};
// ---- LingQ tarzı sheet'ler
function sheet(html){const o=document.getElementById('plsh');if(o)o.remove();const m=document.createElement('div');m.id='plsh';m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><section class="msh plsheet" role="dialog" aria-modal="true">${html}</section>`;document.body.append(m)}
window.plRowMenu=i=>{const p=pl(),t=byId(p.ids[i]);if(!t)return;const c=D.courses.find(x=>x.id===t.c);
 sheet(`<div class="plsh-h"><b>${esc(t.n)}</b><small>${esc(c?c.n:'')}</small></div><button onclick="plsClose();plPlay(${i})">▶ Oynat</button><button onclick="plsClose();plOpenLesson(${i})">Dersi aç</button><button onclick="plMove(${i},-1);plsClose()">▲ Yukarı taşı</button><button onclick="plMove(${i},1);plsClose()">▼ Aşağı taşı</button><button onclick="plsClose();plRemove(${i})">✕ Playlist'ten çıkar</button>`)};
window.plsClose=()=>{const o=document.getElementById('plsh');if(o)o.remove()};
window.plOpts=()=>{const p=pl();sheet(`<div class="plsh-h"><b>Dinleme seçenekleri</b></div><button onclick="plRep();plOpts()">Döngü · ${{all:'Tümü',one:'Tek ders',off:'Kapalı'}[p.rep]}</button><button onclick="plRate();plOpts()">Oynatma hızı · ${p.rate}×</button><button onclick="plSleep();plOpts()">Zamanlayıcı · ${sleepMin?sleepMin+' dk':'Kapalı'}</button><button onclick="plEng();plsClose()">Ses kaynağı · ${p.eng==='tts'?'Ekran kapalı (Gemini sesi, metni okur)':'Videonun kendi sesi (ekran açık)'}</button><button onclick="plsClose();plYtApp()">YouTube uygulamasında aç · Premium ile ekran kapalı</button><button onclick="plClearAudio()">Ses önbelleğini temizle</button><small class="plsh-n">LingQ ses dosyası olan dersler her zaman kendi sesiyle çalar ve telefon kilitliyken de devam eder. YouTube videoları uygulama içinde yalnızca ekran açıkken çalar. Ekran kapalı modunda video derslerin metni Gemini sesiyle okunur (Gemini anahtarı gerekir, üretilen ses bu cihazda saklanır).</small>`)};
function rowHtml(id,i){const t=byId(id),p=pl();if(!t)return'';const c=D.courses.find(x=>x.id===t.c),cv=typeof thumbOf==='function'?thumbOf(t):'',now=i===p.i&&started;
 return`<div class="plrow${now?' now':''}" data-i="${i}"><button type="button" class="plmain" onclick="plPlay(${i})"><span class="plth">${cv?`<img data-img="${esc(cv)}" alt="">`:''}<i>${now&&state===1?'♪':'▶'}</i></span><span class="plnm"><b>${esc(t.n)}</b><small>${esc(c?c.n:'')}${hasAu(t)?' · LingQ sesi':vidOf(t)?'':' · metin'}</small></span></button><span class="plbtns"><button type="button" onclick="plRowMenu(${i})" aria-label="Seçenekler" title="Seçenekler">${ic(I.more)}</button></span></div>`}
window.plView=function(l){const p=pl();const vids=(D.courses||[]).filter(c=>c.l===l).map(c=>[c,lessonsOf(c.id).filter(([t])=>t.id&&(vidOf(t)||hasAu(t)||(p.eng==='tts'&&canPlay(t)))).length]).filter(z=>z[1]);
 return`<div id="plslot" class="plslot"></div><div class="sec"><h3>Playlist · ${{en:'İngilizce',de:'Almanca',ru:'Rusça'}[l]||l} <small>${p.ids.length}</small></h3>${p.ids.length?`<button type="button" onclick="plClear()">Temizle</button>`:''}</div>${p.ids.some(id=>vidOf(byId(id)))?`<button type="button" class="plytpage" onclick="plYtApp()">▶ YouTube uygulamasında dinle <small>Premium · ekran kapalı</small></button>`:''}
 <div id="pllist" class="pllist">${p.ids.length?p.ids.map((id,i)=>rowHtml(id,i)).join(''):'<div class="box">Playlist boş. Aşağıdan bir kurs ekle ya da kurs içinde derslerin yanındaki <b>♪</b> düğmesine dokun. Sesli (LingQ) dersler telefon kilitliyken de çalar. Video dersler ekran açıkken orijinal sesiyle, <b>Ekran kapalı</b> modunda metni okunarak çalar.</div>'}</div>
 <div class="sec"><h3>Kurslardan ekle</h3></div><div class="lgrid">${vids.length?vids.map(([c,n])=>`<div class="plpickrow"><span><b>${esc(c.n)}</b><small>${n} ders</small></span><button type="button" onclick="plAddCourse('${c.id}')">＋ Hepsini ekle</button></div>`).join(''):'<div class="box">Bu dilde eklenecek ders yok. Videolu dersleri Ekle sayfasından içe aktar.</div>'}</div>`};
function plRenderList(){const el=document.getElementById('pllist');if(!el)return;const p=pl();el.innerHTML=p.ids.map((id,i)=>rowHtml(id,i)).join('');if(typeof fill==='function')try{fill()}catch(e){}}
function plPlace(full){if(!host)return;if(!full){host.style.top='';return}const bb=document.getElementById('brandbar'),slot=document.getElementById('plslot'),min=bb?bb.getBoundingClientRect().bottom+6:6;host.style.top=Math.round(Math.max(min,slot?slot.getBoundingClientRect().top:min))+'px'}
window.addEventListener('scroll',()=>{if(host&&host.classList.contains('full'))plPlace(true)},true);
window.plLayout=function(){if(started&&playLang&&playLang!==D.lang){window.plStop()}if(!host)return;const onPl=tab==='lib'&&typeof libView!=='undefined'&&libView==='playlist',full=onPl&&D.plFull!==false,has=pl().ids.length>0&&started;
 const away=tab==='vlesson';if(away&&state===1&&!T){try{P.pauseVideo()}catch(e){}}
 const stash=document.body.classList.contains('study-focus')&&tab==='study'||!has;
 host.classList.toggle('off',!has||away);host.classList.toggle('plview',onPl);const sz=host.querySelector('.plsz');if(sz)sz.innerHTML=full?'⌄':'⌃';host.classList.toggle('full',full);host.classList.toggle('mini',!full);host.classList.toggle('stash',stash);
 document.body.classList.toggle('pl-on',has&&!away&&!full);
 plPlace(full);
 const slot=document.getElementById('plslot');if(slot){const vis=has&&!away&&!stash,hh=()=>{slot.style.height=(full&&vis?Math.min(host.offsetHeight,Math.round(innerHeight*.7))+10:0)+'px';plPlace(full)};hh();requestAnimationFrame(hh);if(window.ResizeObserver){if(!host.__ro){host.__ro=new ResizeObserver(()=>{const sl=document.getElementById('plslot');if(sl&&host.classList.contains('full')&&!host.classList.contains('off')&&!host.classList.contains('stash')){sl.style.height=Math.min(host.offsetHeight,Math.round(innerHeight*.7))+10+'px';plPlace(true)}});host.__ro.observe(host)}}}
 if(typeof fill==='function'&&full)try{fill()}catch(e){}}
setInterval(()=>{try{if(T&&A){if(state===1&&!T.sw){setTtsPos(T.id,T.n,A.currentTime)}
 if(T.au&&A.duration&&isFinite(A.duration)&&'mediaSession' in navigator&&navigator.mediaSession.setPositionState){try{navigator.mediaSession.setPositionState({duration:A.duration,playbackRate:A.playbackRate||1,position:Math.min(A.currentTime,A.duration)})}catch(e){}}
 if(!T.pre&&T.n===T.chunks.length-1&&A.duration&&A.duration-A.currentTime<45){T.pre=1;const p=pl(),nx=byId(p.ids[(p.i+1)%p.ids.length]);if(nx&&nx.id!==T.id&&!hasAu(nx)&&ttsFor(nx)&&hasKey()){const c=ttsChunks(nx);if(c.length)ttsGet({id:nx.id,chunks:c,len:nx.t.length},Math.min(ttsPos(nx.id)[0],c.length-1)).catch(()=>{})}}const s=$h('#plseek'),d=A.duration;if(s&&d&&document.activeElement!==s)s.value=Math.round(1000*(T.n+A.currentTime/d)/T.chunks.length);return}
 if(!P||!ready||!loadedId)return;const c=P.getCurrentTime(),d=P.getDuration();if(state===1)setPos(loadedId,c);const s=$h('#plseek');if(s&&d&&document.activeElement!==s)s.value=Math.round(1000*c/d)}catch(e){}},1000);
if('mediaSession' in navigator){const h=(n,f)=>{try{navigator.mediaSession.setActionHandler(n,f)}catch(e){}};h('play',()=>window.plToggle());h('pause',()=>window.plToggle());h('nexttrack',()=>window.plStep(1));h('previoustrack',()=>window.plStep(-1));h('seekbackward',()=>window.plBack5());h('seekto',d=>{try{if(T&&A&&d&&d.seekTime!=null)A.currentTime=d.seekTime;else if(P&&d)P.seekTo(d.seekTime,true)}catch(e){}});h('seekforward',()=>{try{if(T){const a=audio();a.currentTime=Math.min(a.duration||1e9,a.currentTime+10)}else if(P)P.seekTo(P.getCurrentTime()+10,true)}catch(e){}})}
function wrapDraw(){if(typeof draw!=='function'||draw.__pl)return;const _d=draw;const w=function(){const r=_d.apply(this,arguments);try{plLayout()}catch(e){}return r};w.__pl=1;window.draw=draw=w}
wrapDraw();window.addEventListener('load',()=>{wrapDraw();setTimeout(wrapDraw,300);setTimeout(wrapDraw,1500)});
window.__plDebug=()=>({T:!!T,state,eng:pl().eng});
})();
