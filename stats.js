// İstatistikler (LingQ gibi): günlük coin, okuma/dinleme süresi, seri, son 14 gün grafikleri.
const dkey=(t)=>{const d=t?new Date(t):new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function statsLang(){try{return typeof lang==='function'?lang():(typeof D!=='undefined'&&D.lang)||'en'}catch(_){return'en'}}
function goal(){return D.goal||20}
function cgoal(){return D.cgoal||50}
// Coin kuralları: her biri bir satır, ekranda da aynen gösterilir
const COIN=[['lq',1,'yeni kelime (LingQ)','🆕'],['up',1,'seviye atlatma','⬆️'],['kn',1,'biliniyor oldu','✅'],['rev',0.2,'Anki tekrarı (eski hesap; 18 Aralık 2026 öncesi günler)','🔁'],['r1',0.05,'Anki: Tekrar (unuttum)','🔴'],['r2',0.15,'Anki: Zor','⚪'],['r3',0.25,'Anki: İyi','🟢'],['r4',0.35,'Anki: Kolay','🔵'],['gr',0.5,'yeni kart öğrenildi (öğrenme bitti)','🎓'],['rd',0.01,'okunan kelime (100 = 1)','📖'],['lt',1/60,'dinleme dakikası','🎧'],['rt',0.5/60,'okuma dakikası (2 dk = 1)','⏱']];
function dayVal(k,kind,l){const e=(D.log||{})[k]||{};return e[kind+'_'+l]||0}
const COIN_CUT='2026-12-18';
function coinsF(k,l){return COIN.reduce((a,[f,c])=>a+(f==='rev'&&k>=COIN_CUT?0:dayVal(k,f,l)*c),0)}
function coins(k,l){return Math.floor(coinsF(k,l)+1e-9)}
// Rütbe: toplam coin'e göre
const RANKS=[[0,'Çaylak','🌱'],[100,'Acemi','📘'],[300,'Öğrenci','🎒'],[700,'Gezgin','🧭'],[1500,'Usta','🛠️'],[3000,'Kâşif','🗺️'],[6000,'Bilge','🦉'],[12000,'Efsane','👑']];
function coinTotal(l){return Object.keys(D.log||{}).reduce((a,k)=>a+coinsF(k,l),0)}
function rankOf(l){const t=coinTotal(l);let i=0;RANKS.forEach((r,j)=>{if(t>=r[0])i=j});const n=RANKS[i+1];return{t,r:RANKS[i],next:n,left:n?Math.ceil(n[0]-t):0,p:n?Math.round(100*(t-RANKS[i][0])/(n[0]-RANKS[i][0])):100}}
// Bilinen kelime sayısı: kök kelimeye göre (çekim/anlam kartları ve 'Biliyorum' dediklerin aynı köke sayılır)
let _krC={};function knownRoots(l){const c=_krC[l];if(c&&c.v===DV&&c.n===Object.keys(D.words).length)return c.r;const set=new Set(),p=l+':';for(const[k,w]of Object.entries(D.words)){if(!k.startsWith(p)||!w||w.s!=2)continue;let r=(w.of||w.lem||k).split('#')[0];if(!r.startsWith(p))r=k.split('#')[0];set.add(r.toLowerCase())}const r=set.size;_krC[l]={v:DV,n:Object.keys(D.words).length,r};return r}
function logAct(kind,n,l0){if(n===0)return;n=n||1;D.log=D.log||{};const k=dkey(),l=l0||statsLang(),e=D.log[k]=D.log[k]||{};const c0=coins(k,l),f0=coinsF(k,l),rk0=rankOf(l).r[1];
 e[kind+'_'+l]=(e[kind+'_'+l]||0)+n;const c1=coins(k,l);if(/^(r[1-4]|gr)$/.test(kind)&&c1===c0){const d=coinsF(k,l)-f0;if(d>0)coinPop((Math.round(d*100)/100)+'')}if(rankOf(l).r[1]!==rk0)setTimeout(()=>toast('🏅 Yeni rütbe: '+rankOf(l).r[2]+' '+rankOf(l).r[1]+'!'),700);if(c1>c0){coinPop(c1-c0);if(c0<cgoal()&&c1>=cgoal())setTimeout(()=>toast('🎯 Günlük coin hedefi tamam! 🔥 '+streak(l)+' gün seri'),400)}}
function coinPop(n){try{if(typeof rdCoinRefresh==='function')rdCoinRefresh()}catch(e){}try{const d=document.createElement('div');d.className='cpop';d.textContent='+'+n+' 🪙';document.body.append(d);setTimeout(()=>d.remove(),1300)}catch(e){}}
function streak(l){let n=0;const d=new Date();if(coins(dkey(d),l)<cgoal())d.setDate(d.getDate()-1);
 while(coins(dkey(d),l)>=cgoal()){n++;d.setDate(d.getDate()-1)}return n}
const fmtMin=s=>{const m=Math.round((s||0)/60);return m>=60?Math.floor(m/60)+' sa '+(m%60)+' dk':m+' dk'};

// Süre ölçer: ekran açık ve son 60 sn içinde dokunduysan okuma; video/ses çalıyorsa dinleme; Anki tekrarı ekranındaysan tekrar süresi
let lastAct=Date.now(),tickN=0;['pointerdown','touchstart','scroll','keydown','wheel'].forEach(ev=>addEventListener(ev,()=>{lastAct=Date.now()},{passive:true,capture:true}));
// Reklam sırasında videonun kendi zamanı ilerlemez: yalnız video gerçekten ilerliyorsa dinleme sayılır
let ypLast=-1;
function playing(){try{if(typeof yp!=='undefined'&&yp&&yp.getPlayerState&&yp.getPlayerState()===1){const ct=yp.getCurrentTime()||0,adv=ypLast>=0&&ct-ypLast>1&&ct-ypLast<30;ypLast=ct;if(adv)return true;return false}else ypLast=-1}catch(e){}
 try{if([...document.querySelectorAll('video,audio')].some(m=>!m.paused&&!m.ended))return true}catch(e){}try{if(speechSynthesis.speaking&&['lesson','vlesson'].includes(tab))return true}catch(e){}return false}
function tickLang(){try{if(['lesson','vlesson'].includes(tab)&&typeof cur!=='undefined'&&D.texts[cur])return D.texts[cur].l;if(tab==='rev'&&rv&&rv.k&&D.words[rv.k])return rv.k.slice(0,2)}catch(e){}return statsLang()}
setInterval(()=>{if(!window.booted||!D||!D.words)return;const vis=document.visibilityState==='visible',act=vis&&Date.now()-lastAct<60000,l=tickLang();let hit=false;
 if(playing()){lastPlayAt=Date.now();if(vis){logAct('lt',5,l);hit=true}}
 else if(act&&['lesson','vlesson'].includes(tab)){logAct('rt',5,l);hit=true}
 else if(act&&(tab==='rev'&&rv||tab==='study')){logAct('at',5,l);hit=true}
 if(hit&&++tickN%12===0){clearTimeout(saveT);saveT=setTimeout(flush,400)}},5000);
// Ekran kapalıyken / YouTube uygulamasında dinleme: gidişte konum ve saat not edilir, dönüşte geçen süre (video uzunluğuyla sınırlı) dinlemeye eklenir
let hidP=null,lastPlayAt=0;
// YouTube'dan dönüşte "nerede kaldın?": tahmin hazır gelir; kaydırarak, ±düğmeleriyle ya da son duyduğun cümleye dokunarak düzeltilir.
// Dinleme süresi onaylanan konuma göre eklenir (ileri sardıysan fazla, beklediysen eksik sayılmaz).
function posAsk(x,e,sec){const old=document.getElementById('posq');if(old)old.remove();const t0=e.t0||0,dur=Math.max(t0+(e.left||0),60),est=Math.min(dur,t0+sec);const m=document.createElement('div');m.id='posq';
 const fm=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'),cs=x.cues||[],ci=s=>{let k=0;for(let j=0;j<cs.length;j++){if(cs[j].a<=s+.05)k=j;else break}return k};
 m.innerHTML=`<div class="mbg"></div><div class="msh"><b>▶ YouTube'da nerede kaldın?</b><small>${fm(t0)}'de çıktın, ${fmtMin(sec)} geçti. Son duyduğun cümleye dokun ya da kaydır.</small><div class="pq"><b id="pqt"></b><input id="pqr" type="range" min="0" max="${Math.round(dur)}" step="1" value="${Math.round(est)}"></div><div class="row"><button data-d="-60">−1 dk</button><button data-d="-10">−10 sn</button><button data-d="10">+10 sn</button><button data-d="60">+1 dk</button></div><div class="pql" id="pql"></div><button class="brb" id="pqok">✓ Buradan devam et</button><div class="row"><button id="pqs">${fm(t0)}'den devam (YouTube'da dinlemedim)</button></div></div>`;
 document.body.append(m);const r=m.querySelector('#pqr'),up=()=>{const v=+r.value,k=ci(v);m.querySelector('#pqt').textContent=fm(v)+' / '+fm(dur);
  m.querySelector('#pql').innerHTML=cs.slice(Math.max(0,k-2),k+3).map((q,j)=>{const n=Math.max(0,k-2)+j;return`<button class="pqi${n===k?' on':''}" data-a="${q.a}"><small>${fm(q.a)}</small> ${esc(q.t)}</button>`}).join('')};
 r.oninput=up;up();m.querySelector('#pql').onclick=ev=>{const b=ev.target.closest('.pqi');if(b){r.value=Math.round(+b.dataset.a);up()}};
 m.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{r.value=Math.max(0,Math.min(dur,+r.value+ +b.dataset.d));up()});
 const done=v=>{x.vt=v;const lis=Math.round(Math.min(sec,Math.max(0,v-t0)));if(lis>=20){logAct('lt',lis,e.l||x.l);logAct('lx',lis,e.l||x.l);toast(`🎧 ${fmtMin(lis)} YouTube dinlemesi eklendi`)}save();m.remove();
  try{if(tab==='vlesson'&&D.texts[cur]===x&&yp&&yp.seekTo){yp.seekTo(v,true);yp.pauseVideo()}else{const i=D.texts.indexOf(x);if(i>=0)openL(i)}}catch(_){}};
 m.querySelector('#pqok').onclick=()=>done(+r.value);m.querySelector('#pqs').onclick=()=>done(t0)}
function extListenStart(l,left,id,t0,auto){try{localStorage.setItem('kelime-ext',JSON.stringify({at:Date.now(),l,left:Math.min(left||3600,4*3600),id,t0:t0||0,auto:auto?1:0}))}catch(e){}}
function extListenEnd(){if(!window.booted)return;let e=null;try{e=JSON.parse(localStorage.getItem('kelime-ext')||'null');localStorage.removeItem('kelime-ext')}catch(_){}if(!e)return;
 const sec=Math.round(Math.min((Date.now()-e.at)/1000,e.left||0)),x=e.id&&D.texts.find(t=>t.id===e.id);if(!x||window._sharedPos===x.id)return;if(e.auto&&(!x.yt||x.au))return;
 if(sec>=(e.auto?40:10))setTimeout(()=>posAsk(x,e,sec),600)}
addEventListener('visibilitychange',()=>{const now=Date.now();
 if(document.visibilityState==='hidden'){hidP=null;let st=-1,ct=0;try{if(typeof yp!=='undefined'&&yp&&yp.getPlayerState){st=yp.getPlayerState();ct=yp.getCurrentTime()||0}}catch(e){}
  if(st===1)hidP={at:now,ct,l:tickLang()};
  // YouTube logosuna / uygulamaya geçiş: video oynuyorsa ya da az önce oynuyorduysa kaldığı yer not edilir
  if(tab==='vlesson'&&D.texts[cur]&&D.texts[cur].yt&&!D.texts[cur].au&&(st===1||now-lastPlayAt<20000)&&!localStorage.getItem('kelime-ext')){const x=D.texts[cur],cz=x.cues||[];let dur=0;try{dur=yp.getDuration()||0}catch(_){}if(!dur&&cz.length)dur=cz[cz.length-1].b||cz[cz.length-1].a||0;x.id=x.id||uid('t');x.vt=ct;extListenStart(x.l,Math.max(60,dur-ct),x.id,ct,1)}
  if(tickN||hidP){try{flush()}catch(e){}}}
 else{if(hidP){try{const ct=yp.getCurrentTime()||0,sec=Math.round(Math.min((now-hidP.at)/1000,ct-hidP.ct));if(sec>=5){localStorage.removeItem('kelime-ext');logAct('lt',sec,hidP.l);logAct('lx',sec,hidP.l);clearTimeout(saveT);saveT=setTimeout(flush,400);if(sec>=60)toast(`🎧 Ekran kapalıyken ${fmtMin(sec)} dinleme eklendi`)}}catch(e){}hidP=null}
  extListenEnd()}});
setTimeout(()=>{if(document.visibilityState==='visible')extListenEnd()},4000);

function heroStats(){const l=statsLang(),t=coins(dkey(),l),g=cgoal(),p=Math.min(100,Math.round(100*t/g));
 return`<div class="goalrow" onclick="tab='stats';draw()"><div class="ring" style="--p:${p}"><span>${t}</span></div><div><b>🪙 ${t}/${g} coin · 🔥 ${streak(l)} gün seri · ${rankOf(l).r[2]} ${rankOf(l).r[1]}</b><small>⏱ ${fmtMin(dayVal(dkey(),'rt',l))} okuma · 🎧 ${fmtMin(dayVal(dkey(),'lt',l))} dinleme · istatistikler için dokun</small></div></div>`}
function statsScreen(v){const l=statsLang(),all=Object.entries(D.words).filter(([k])=>k.startsWith(l+':')).map(x=>x[1]),lv=[1,2,3,4].map(n=>all.filter(w=>w.s==1&&!w.of&&(w.lv||1)==n).length);
 const N=D.sdays||14,days=[...Array(N)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-(N-1)+i);return d}),F=['lq','kn','up','rev','rd','rt','lt','lx','at'],
  rows=days.map(d=>{const k=dkey(d),r={d,k,c:coins(k,l)};F.forEach(f=>r[f]=dayVal(k,f,l));return r}),td=rows[N-1],sum=f=>rows.reduce((a,r)=>a+r[f],0);
 const mx=Math.max(cgoal(),...rows.map(r=>r.c),1),mt=Math.max(...rows.map(r=>Math.max(r.rt,r.lt)),600),
  allK=Object.keys(D.log||{}),tot=f=>allK.reduce((a,k)=>a+dayVal(k,f,l),0),totC=allK.reduce((a,k)=>a+coins(k,l),0),act=allK.filter(k=>coins(k,l)>0).length;
 const tile=(v,lab)=>`<div><b>${v}</b><small>${lab}</small></div>`;
 v.innerHTML=`<div class="phead"><button onclick="go('lib')" title="Kütüphane">←</button><b>📊 ${FLAG[l]} İstatistikler</b></div><div class="hero">${heroStats()}</div>
 <div class="box"><b>Bugün</b><div class="stats dk sgrid">${tile('🪙 '+td.c,'coin')}${tile(fmtMin(td.rt),'okuma')}${tile(fmtMin(td.lt),'dinleme'+(td.lx?'<br>('+fmtMin(td.lx)+' ekran kapalı/YouTube)':''))}${tile(fmtMin(td.at),'Anki süresi')}${tile(td.rev,'kart tekrarı')}${tile(td.lq,'yeni kelime')}${tile(td.up,'seviye atladı')}${tile(td.kn,'biliniyor oldu')}${tile(td.rd.toLocaleString('tr'),'okunan kelime')}</div></div>
 <div class="box"><b>Coin · son ${N} gün</b> <span class="row" style="display:inline-flex;margin-left:6px">${[7,14,30].map(n=>`<button class="${N==n?'on':''}" style="padding:2px 8px" onclick="D.sdays=${n};save();draw()">${n}</button>`).join('')}</span><small class="lg"><i class="c1"></i>coin <i class="c3"></i>hedef</small>
 <div class="chart">${rows.map(r=>`<div class="col" title="${r.k}: ${r.c} coin"><div class="bars"><i class="b1${r.c>=cgoal()?' ok':''}" style="height:${100*r.c/mx}%"></i></div><small>${N>14&&r.d.getDate()%3?'':r.d.getDate()}</small></div>`).join('')}<div class="gl" style="bottom:calc(${100*cgoal()/mx}% * .78 + 18px)"></div></div>
 <small>${N} günde: 🪙 ${sum('c')} coin · ${sum('lq')} yeni kelime · ${sum('kn')} biliniyor · ${sum('rev')} tekrar · ${sum('rd').toLocaleString('tr')} kelime okundu</small></div>
 <div class="box"><b>Süre · son ${N} gün</b><small class="lg"><i class="c4"></i>okuma <i class="c5"></i>dinleme</small>
 <div class="chart">${rows.map(r=>`<div class="col" title="${r.k}: okuma ${fmtMin(r.rt)}, dinleme ${fmtMin(r.lt)}"><div class="bars"><i class="b4" style="height:${100*r.rt/mt}%"></i><i class="b5" style="height:${100*r.lt/mt}%"></i></div><small>${N>14&&r.d.getDate()%3?'':r.d.getDate()}</small></div>`).join('')}</div>
 <small>${N} günde: ⏱ ${fmtMin(sum('rt'))} okuma · 🎧 ${fmtMin(sum('lt'))} dinleme (${fmtMin(sum('lx'))} ekran kapalı/YouTube'da) · 🔁 ${fmtMin(sum('at'))} Anki</small></div>
 <div class="box"><b>Rütben: ${rankOf(l).r[2]} ${rankOf(l).r[1]}</b><div class="rkbar"><i style="width:${rankOf(l).p}%"></i></div><small>${rankOf(l).next?`Sonraki rütbe ${rankOf(l).next[2]} ${rankOf(l).next[1]} için ${rankOf(l).left} coin kaldı`:'En yüksek rütbedesin!'}</small></div>
 <div class="box"><b>Toplam</b><div class="stats dk sgrid">${tile('🪙 '+totC.toLocaleString('tr'),'coin')}${tile(act,'çalışılan gün')}${tile(fmtMin(tot('rt')),'okuma')}${tile(fmtMin(tot('lt')),'dinleme')}</div></div>
 <div class="box"><b>Kelimelerin</b><div class="stats dk"><div><b>${knownRoots(l).toLocaleString('tr')}</b><small>bilinen (kök kelime)</small></div><div><b>${all.filter(w=>w.s==1).length}</b><small>LingQ</small></div><div><b>${all.filter(w=>w.s==3).length}</b><small>yok sayılan</small></div></div>
 <div class="lvbar">${lv.map((n,i)=>`<div><i class="l${i+1}" style="height:${Math.max(4,100*n/Math.max(1,...lv))}%"></i><b>${n}</b><small>Seviye ${i+1}</small></div>`).join('')}</div></div>
 <div class="box"><b>Günlük coin hedefi</b><small style="display:block">Hedefe ulaştığın her gün 🔥 seri bir artar.</small><div class="row">${[20,50,100,150,250].map(n=>`<button class="${cgoal()==n?'on':''}" onclick="D.cgoal=${n};save();draw()">${n}</button>`).join('')}</div>
 <details style="margin-top:8px"><summary>🪙 Coin nasıl kazanılır?</summary><small>${COIN.filter(x=>x[0]!=='rev').map(([f,c,lab,ic])=>`${ic} ${lab}${c>=1?' = '+c+' coin':''}`).join('<br>')}<br>Anki'de her cevap derecesine göre: Tekrar 0,05 · Zor 0,15 · İyi 0,25 · Kolay 0,35 coin.<br>Rütbeler: ${RANKS.map(r=>r[2]+' '+r[1]+' ('+r[0]+')').join(' → ')}<br>Süreler: ekran açıkken ve son 1 dakikada ekrana dokunduysan okuma sayılır; video ya da ses çalarken dinleme sayılır (ekran kapalıyken bile).</small></details></div>`}
