// Playlist: video derslerinin orijinal sesini (YouTube) sırayla dinle.
// Veri: D.playlist={ids:[ders id'leri],i:şimdiki sıra,rep:'all'|'one'|'off',rate:1}. Konum localStorage'da (lexora-plpos).
(function(){
const pl=()=>{const p=D.playlist=D.playlist||{ids:[],i:0,rep:'all',rate:1};if(!Array.isArray(p.ids))p.ids=[];if(!p.rep)p.rep='all';if(!p.rate)p.rate=1;return p};
const byId=id=>D.texts.find(t=>t.id===id);
const cur=()=>{const p=pl();return byId(p.ids[p.i])};
const ic=d=>`<svg viewBox="0 0 24 24" class="lx-i solo" aria-hidden="true" fill="currentColor"><path d="${d}"/></svg>`;
const I={play:'M8 5v14l11-7z',pause:'M6 5h4v14H6zm8 0h4v14h-4z',next:'M6 6l9 6-9 6zM17 6h2v12h-2z',prev:'M18 6l-9 6 9 6zM5 6h2v12H5z'};
const POS='lexora-plpos';
const getPos=id=>{try{return +(JSON.parse(localStorage.getItem(POS)||'{}')[id]||0)}catch(e){return 0}};
const setPos=(id,s)=>{try{const o=JSON.parse(localStorage.getItem(POS)||'{}');if(s>3)o[id]=Math.floor(s);else delete o[id];localStorage.setItem(POS,JSON.stringify(o))}catch(e){}};
let P=null,ready=false,host=null,timer=null,started=false,state=-1,loadedId='';
function mount(){if(host&&document.body.contains(host))return host;host=document.createElement('div');host.id='plhost';host.className='off';
 host.innerHTML=`<div class="plv"><div id="plyt"></div></div><div class="plc"><div class="plt"><b id="plti">Playlist</b><small id="plts"></small></div><input id="plseek" type="range" min="0" max="1000" value="0" aria-label="Konum" oninput="plSeek(this.value)"><div class="plb"><button type="button" onclick="plStep(-1)" aria-label="Önceki ders">${ic(I.prev)}</button><button type="button" id="plpp" class="plpp" onclick="plToggle()" aria-label="Oynat/Duraklat">${ic(I.play)}</button><button type="button" onclick="plStep(1)" aria-label="Sonraki ders">${ic(I.next)}</button><button type="button" id="plrep" class="plpill" onclick="plRep()"></button><button type="button" id="plrate" class="plpill" onclick="plRate()"></button><button type="button" class="plpill plx" onclick="plStop()" aria-label="Kapat">✕</button></div></div>`;
 document.body.appendChild(host);setBtns();return host}
const $h=s=>host&&host.querySelector(s);
function setBtns(){const p=pl();if($h('#plrep'))$h('#plrep').textContent={all:'Tümü',one:'Tek',off:'Kapalı'}[p.rep]||'Tümü';if($h('#plrate'))$h('#plrate').textContent=p.rate+'×';if($h('#plpp'))$h('#plpp').innerHTML=ic(state===1?I.pause:I.play)}
function title(){const t=cur();const c=t&&D.courses.find(x=>x.id===t.c);const p=pl();if($h('#plti'))$h('#plti').textContent=t?t.n:'Playlist boş';if($h('#plts'))$h('#plts').textContent=t?`${p.i+1}/${p.ids.length}${c?' · '+c.n:''}`:''
 if('mediaSession' in navigator&&t){try{navigator.mediaSession.metadata=new MediaMetadata({title:t.n,artist:c?c.n:'Lexora'})}catch(e){}}}
function ensurePlayer(){return new Promise(ok=>{if(P&&ready)return ok(true);if(P)return ok(false);mount();if(typeof ytApi!=='function')return ok(false);ytApi().then(()=>{if(!window.YT||!YT.Player)return ok(false);P=new YT.Player('plyt',{width:'100%',height:'100%',playerVars:{playsinline:1,rel:0,modestbranding:1},events:{onReady:()=>{ready=true;ok(true)},onStateChange:e=>{state=e.data;setBtns();if(e.data===0)plEnded();if(e.data===1){try{P.setPlaybackRate(pl().rate)}catch(x){}}},onError:()=>{toast('Video açılamadı, sıradakine geçiliyor');setTimeout(()=>plStep(1,true),600)}}})}).catch(()=>ok(false))})}
async function load(i,auto){const p=pl();if(!p.ids.length)return;p.i=Math.max(0,Math.min(i,p.ids.length-1));const t=cur();if(!t){return}const vid=typeof ytId==='function'?ytId(t):'';if(!vid){toast('Bu dersin orijinal sesi yok');if(auto)plStep(1,true);return}
 started=true;mount();plLayout();title();const ok=await ensurePlayer();if(!ok){toast('YouTube oynatıcısı yüklenemedi (internet?)');return}
 loadedId=t.id;P.loadVideoById({videoId:vid,startSeconds:getPos(t.id)});setBtns();save();if(tab==='lib')plRenderList()}
window.plPlay=i=>load(i);
window.plToggle=async()=>{if(!P||!ready||!loadedId){return load(pl().i)}if(state===1)P.pauseVideo();else P.playVideo()};
window.plStep=(d,auto)=>{const p=pl();if(!p.ids.length)return;let n=p.i+d;if(n>=p.ids.length){if(p.rep==='off'&&auto){state=2;setBtns();return}n=0}if(n<0)n=p.ids.length-1;setPos(p.ids[p.i],0);load(n,auto)};
function plEnded(){const p=pl();setPos(p.ids[p.i],0);if(p.rep==='one'){P.seekTo(0);P.playVideo();return}plStep(1,true)}
window.plRep=()=>{const p=pl();p.rep={all:'one',one:'off',off:'all'}[p.rep]||'all';save();setBtns()};
window.plRate=()=>{const p=pl(),r=[1,1.25,1.5,0.75],i=r.indexOf(p.rate);p.rate=r[(i+1)%r.length];save();setBtns();try{P&&P.setPlaybackRate(p.rate)}catch(e){}};
window.plSeek=v=>{try{if(P&&ready){const d=P.getDuration()||0;P.seekTo(d*v/1000,true)}}catch(e){}};
window.plStop=()=>{try{P&&P.pauseVideo()}catch(e){}started=false;state=-1;if(host)host.classList.add('off');document.body.classList.remove('pl-on')};
window.plHas=t=>!!t&&!!t.id&&pl().ids.includes(t.id);
window.plToggleLesson=i=>{const t=D.texts[i];if(!t)return;if(!(typeof ytId==='function'&&ytId(t))){toast('Bu dersin orijinal sesi yok (YouTube videosu değil)');return}const p=pl(),k=p.ids.indexOf(t.id);if(k>=0){const was=p.ids[p.i];p.ids.splice(k,1);if(k<p.i)p.i--;if(p.i>=p.ids.length)p.i=Math.max(0,p.ids.length-1);if(was===t.id&&loadedId===t.id){plStop();loadedId=''}}else p.ids.push(t.id);save();toast(k>=0?'Playlist\'ten çıkarıldı':'Playlist\'e eklendi');if(tab==='lib'||tab==='course')draw()};
window.plAddCourse=cid=>{const p=pl();let n=0;for(const [t] of lessonsOf(cid)){if(t.id&&ytId(t)&&!p.ids.includes(t.id)){p.ids.push(t.id);n++}}save();toast(n?`${n} video playlist'e eklendi`:'Eklenecek yeni video yok');if(tab==='lib'||tab==='course')draw()};
window.plRemove=i=>{const p=pl(),id=p.ids[i];if(id==null)return;p.ids.splice(i,1);if(i<p.i)p.i--;if(p.i>=p.ids.length)p.i=Math.max(0,p.ids.length-1);if(id===loadedId){plStop();loadedId=''}save();draw()};
window.plMove=(i,d)=>{const p=pl(),j=i+d;if(j<0||j>=p.ids.length)return;const cu=p.ids[p.i];[p.ids[i],p.ids[j]]=[p.ids[j],p.ids[i]];p.i=p.ids.indexOf(cu);save();draw()};
window.plClear=()=>{if(!confirm('Playlist temizlensin mi? (Dersler silinmez.)'))return;plStop();loadedId='';const p=pl();p.ids=[];p.i=0;save();draw()};
window.plOpenLesson=i=>{const p=pl(),t=byId(p.ids[i]),k=D.texts.indexOf(t);if(k>=0&&typeof openL==='function')openL(k)};
function rowHtml(id,i){const t=byId(id),p=pl();if(!t)return'';const c=D.courses.find(x=>x.id===t.c),cv=typeof thumbOf==='function'?thumbOf(t):'',now=i===p.i&&started;
 return`<div class="plrow${now?' now':''}" data-i="${i}"><button type="button" class="plmain" onclick="plPlay(${i})"><span class="plth">${cv?`<img data-img="${esc(cv)}" alt="">`:''}<i>${now&&state===1?'♪':'▶'}</i></span><span class="plnm"><b>${esc(t.n)}</b><small>${esc(c?c.n:'')}</small></span></button><span class="plbtns"><button type="button" onclick="plOpenLesson(${i})" aria-label="Dersi aç" title="Dersi aç">↗</button><button type="button" onclick="plMove(${i},-1)" aria-label="Yukarı">▲</button><button type="button" onclick="plMove(${i},1)" aria-label="Aşağı">▼</button><button type="button" onclick="plRemove(${i})" aria-label="Çıkar">✕</button></span></div>`}
window.plView=function(l){const p=pl();const vids=(D.courses||[]).filter(c=>c.l===l).map(c=>[c,lessonsOf(c.id).filter(([t])=>t.id&&ytId(t)).length]).filter(z=>z[1]);
 return`<div id="plslot" class="plslot"></div><div class="sec"><h3>Playlist <small>${p.ids.length}</small></h3>${p.ids.length?`<button type="button" onclick="plClear()">Temizle</button>`:''}</div>
 <div id="pllist" class="pllist">${p.ids.length?p.ids.map((id,i)=>rowHtml(id,i)).join(''):'<div class="box">Playlist boş. Aşağıdan bir video kursu ekle ya da kurs içinde derslerin yanındaki <b>♪</b> düğmesine dokun. Dersler, videonun <b>orijinal sesiyle</b> sırayla çalar.</div>'}</div>
 <div class="sec"><h3>Video kurslarından ekle</h3></div><div class="lgrid">${vids.length?vids.map(([c,n])=>`<div class="plpickrow"><span><b>${esc(c.n)}</b><small>${n} video</small></span><button type="button" onclick="plAddCourse('${c.id}')">＋ Hepsini ekle</button></div>`).join(''):'<div class="box">Bu dilde YouTube videolu kurs yok. Videolu dersleri Ekle sayfasından içe aktar.</div>'}</div>`};
function plRenderList(){const el=document.getElementById('pllist');if(!el)return;const p=pl();el.innerHTML=p.ids.map((id,i)=>rowHtml(id,i)).join('');if(typeof fill==='function')try{fill()}catch(e){}}
function plPlace(full){if(!host)return;if(!full){host.style.top='';return}const bb=document.getElementById('brandbar'),slot=document.getElementById('plslot'),min=bb?bb.getBoundingClientRect().bottom+6:6;host.style.top=Math.round(Math.max(min,slot?slot.getBoundingClientRect().top:min))+'px'}
window.addEventListener('scroll',()=>{if(host&&host.classList.contains('full'))plPlace(true)},true);
window.plLayout=function(){if(!host)return;const full=tab==='lib'&&typeof libView!=='undefined'&&libView==='playlist',has=pl().ids.length>0&&started;
 const away=tab==='vlesson';if(away&&state===1){try{P.pauseVideo()}catch(e){}}
 host.classList.toggle('off',!has||away);host.classList.toggle('full',full);host.classList.toggle('mini',!full);host.classList.toggle('stash',document.body.classList.contains('study-focus')||(!has));
 document.body.classList.toggle('pl-on',has&&!away&&!full);
 plPlace(full);
 const slot=document.getElementById('plslot');if(slot){const hh=()=>{slot.style.height=(full&&has?host.offsetHeight+10:0)+'px';plPlace(full)};hh();requestAnimationFrame(hh)}
 if(typeof fill==='function'&&full)try{fill()}catch(e){}}
setInterval(()=>{if(!P||!ready||!loadedId)return;try{const c=P.getCurrentTime(),d=P.getDuration();if(state===1)setPos(loadedId,c);const s=$h('#plseek');if(s&&d&&document.activeElement!==s)s.value=Math.round(1000*c/d)}catch(e){}},1000);
if('mediaSession' in navigator){try{navigator.mediaSession.setActionHandler('play',()=>window.plToggle());navigator.mediaSession.setActionHandler('pause',()=>window.plToggle());navigator.mediaSession.setActionHandler('nexttrack',()=>window.plStep(1));navigator.mediaSession.setActionHandler('previoustrack',()=>window.plStep(-1))}catch(e){}}
function wrapDraw(){if(typeof draw!=='function'||draw.__pl)return;const _d=draw;const w=function(){const r=_d.apply(this,arguments);try{plLayout()}catch(e){}return r};w.__pl=1;window.draw=draw=w}
wrapDraw();window.addEventListener('load',()=>{wrapDraw();setTimeout(wrapDraw,300);setTimeout(wrapDraw,1500)});
})();
