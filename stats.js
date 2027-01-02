// İstatistikler (LingQ gibi): günlük coin, okuma/dinleme süresi, seri, son 14 gün grafikleri.
const dkey=(t)=>{const d=t?new Date(t):new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function statsLang(){try{return typeof lang==='function'?lang():(typeof D!=='undefined'&&D.lang)||'en'}catch(_){return'en'}}
function goal(){return D.goal||20}
function cgoal(){return D.cgoal||50}
// Coin kuralları: her biri bir satır, ekranda da aynen gösterilir
const COIN=[['wv',1,'kelime değeri (LingQ gibi): LingQ yapmak 1×, her seviye artışı 1×, bilinen olana kadar toplam 5× · değer sıklığa göre 1–4','💎'],['lq',1,'yeni kelime (LingQ) (20 Aralık 2026 öncesi)','🆕'],['up',1,'seviye atlatma (20 Aralık 2026 öncesi)','⬆️'],['kn',1,'biliniyor oldu (20 Aralık 2026 öncesi)','✅'],['rev',0.2,'Anki tekrarı (eski hesap; 18 Aralık 2026 öncesi günler)','🔁'],['r1',0.05,'Lexi: Tekrar (unuttum)','🔴'],['r2',0.15,'Lexi: Zor','⚪'],['r3',0.25,'Lexi: İyi','🟢'],['r4',0.35,'Lexi: Kolay','🔵'],['gr',0.5,'yeni kart öğrenildi (öğrenme bitti)','🎓'],['rd',0.01,'okunan kelime (100 = 1)','📖'],['lt',1/60,'dinleme dakikası','🎧'],['rt',0.5/60,'okuma dakikası (2 dk = 1)','⏱']];
function dayVal(k,kind,l){if(LX_ST[kind]&&k===dkey()&&!(window._stHold&&_stW===D.words))lxStatScan();const e=(D.log||{})[k]||{};return e[kind+'_'+l]||0}
const COIN_CUT='2026-12-18';
// v615: 20 Aralık 2026'dan itibaren kelime olayları sabit 1 coin değil, LingQ gibi kelime değeriyle ('wv') sayılır
const COIN_CUT2=(typeof window!=='undefined'&&window.__lxCut2)||'2026-12-20',COIN_OLDW=new Set(['lq','up','kn']);
function coinW(f,c,k){return (f==='rev'&&k>=COIN_CUT)||(COIN_OLDW.has(f)&&k>=COIN_CUT2)?0:c}
function coinsF(k,l){return COIN.reduce((a,[f,c])=>a+dayVal(k,f,l)*coinW(f,c,k),0)}
// Coin kaynakları: aynı kurallar her dil için
const COIN_SRC=[['word','Kelime (LingQ, seviye, bilinen)','💎',['wv','lq','up','kn']],['study','Kelime çalışması (Lexi ve çalışma modları)','🔁',['rev','r1','r2','r3','r4','gr']],['read','Okuma','📖',['rd','rt']],['listen','Dinleme','🎧',['lt']]];
function coinsBy(k,l){const o={};COIN_SRC.forEach(([id,,,fs])=>{o[id]=fs.reduce((a,f)=>{const c=COIN.find(x=>x[0]===f);return a+(c?dayVal(k,f,l)*coinW(f,c[1],k):0)},0)});return o}
/* v1056 (Pilot 27.12: "istatistik sistemi düzgün çalışıyor mu?"): bugünkü "yeni kelime / seviye atladı / biliniyor oldu" sayıları düğmelerden değil KELİMELERİN KENDİSİNDEN çıkar: her kelimenin gün başındaki hâli tutulur (D.dst), bugünkü hâliyle karşılaştırılır. Böylece Geri al sayıyı da geri alır, aynı kelimeyi açıp kapamak bir kez sayılır, hangi düğmeden / çalışma modundan / topluca değiştiği fark etmez. "Biliniyor oldu" üstteki "Bilinen" ile aynı kök sayımını kullanır. Eşitlemeyle ya da içe aktarmayla gelen kelime bugünün işi sayılmaz (lxStatPut / lxStatBase). */
const LX_ST={lq:1,up:1,kn:1};let _st={};var _stW=null,_stV=-1,_stN=-1;
const lxStS=w=>!w?0:w.s==2?5:w.s==1?Math.max(1,Math.min(4,+w.lv||1)):0;
/* v1196 (A22): içe aktarmada (imp) kelimelerin bugünkü hâli coin tabanına da yazılır: içe aktarılan bilinen kelimeler coin vermez */
function lxStatBase(imp){try{const W=D.words;_st={};if(imp){const M=D.wcst=D.wcst||{};for(const k in W){if(k.includes('#'))continue;const v=wordSt(W[k]);if(v>(M[k]||0))M[k]=v}}for(const k in W)if(!k.includes('#'))_st[k]=lxStS(W[k]);_stW=W;_stV=typeof DV==='undefined'?0:DV;_stN=Object.keys(W).length}catch(_){}}
function lxStatPut(k){if(_stW===D.words&&!k.includes('#')){_st[k]=lxStS(D.words[k])}}
function lxStatScan(){try{if(!window.booted||!D||!D.words)return;const W=D.words,dv=typeof DV==='undefined'?0:DV,day=dkey();if(_stW!==W){lxStatBase();}
 const T=D.dst&&D.dst.d===day&&D.dst.m?D.dst:(D.dst={d:day,m:{},c:{}});if(_stV===dv&&T._v===dv)return;
 const seen=new Set();for(const k in W){if(k.includes('#'))continue;seen.add(k);const n=lxStS(W[k]),o=_st[k]||0;if(n!==o){if(!(k in T.m))T.m[k]=o;_st[k]=n}}
 for(const k in _st)if(!seen.has(k)&&_st[k]){if(!(k in T.m))T.m[k]=_st[k];_st[k]=0}
 _stV=dv;Object.defineProperty(T,'_v',{value:dv,enumerable:false,writable:true,configurable:true});
 const C={},add=(l,f,v)=>{const o=C[l]=C[l]||{lq:0,up:0,kn:0};o[f]+=v},NR={},CH={};
 for(const k in T.m){const o=T.m[k],w=W[k],n=lxStS(w),l=k.slice(0,k.indexOf(':'));if(!l||n===o)continue;const r=lxKnRoot(k,w||{});
  if(!o&&n>=1&&n<=4){/* yeni kelime: kökü bugünden önce de çalışılıyorsa çekimli biçim ayrıca sayılmaz */const ro=r!==k&&W[r]?(r in T.m?T.m[r]:lxStS(W[r])):0;if(!ro)(NR[l]=NR[l]||new Set()).add(r)}
  if(o>=1&&o<=4&&n>o&&n<=4&&!(w&&w.of))add(l,'up',n-o);
  if(n===5){const c=CH[l]=CH[l]||new Map();c.set(r,(c.get(r)||0)+1)}}
 for(const l in NR)add(l,'lq',NR[l].size);
 for(const l in CH){const S=lxKnMap(l);let n=0;CH[l].forEach((c,r)=>{if(S.has(r)&&(S.get(r)<=c||(r in T.m&&T.m[r]!==5)))n++});add(l,'kn',n)}
 let ch=false;const L=D.log=D.log||{},e=L[day]=L[day]||{},P=T.c||{};for(const l of new Set([...Object.keys(C),...Object.keys(P)]))for(const f in LX_ST){const v=(C[l]||{})[f]||0,p=(P[l]||{})[f]||0;if(v===p)continue;const kk=f+'_'+l,x=Math.max(0,(e[kk]||0)+v-p);if(x)e[kk]=x;else delete e[kk];ch=true}
 T.c=C;if(ch){clearTimeout(saveT);saveT=setTimeout(flushSoon,800)}}catch(_){}}
setInterval(()=>{if(Date.now()-(window.__lt||0)>=1500)lxStatScan()},2500);
// Kayıtlı tüm diller (günlükte geçen + tanımlı olanlar); yeni dil eklenince kendiliğinden görünür
function statLangs(){const s=new Set(Object.keys(typeof LNAME!=='undefined'?LNAME:{}));for(const e of Object.values(D.log||{}))for(const x of Object.keys(e)){const m=x.match(/_([a-z]{2,3})$/);if(m)s.add(m[1])}for(const k of Object.keys(D.words||{})){const m=k.match(/^([a-z]{2,3}):/);if(m)s.add(m[1])}return[...s]}
// Kelime değeri (LingQ): sık kelime 4, seyrek 1. Sıklık dosyası yoksa 1.
function wordVal(l,w){try{const r=typeof fqRank==='function'?fqRank(l,w):0;if(!r)return 1;return r<=1000?4:r<=3000?3:r<=10000?2:1}catch(e){return 1}}
// Kelime durumu: 0 mavi/yok sayılan, 1–4 LingQ seviyesi, 5 bilinen
function wordSt(w){if(!w)return 0;if(w.s==2)return 5;if(w.s==1)return Math.max(1,Math.min(4,+w.lv||1));return 0}
// Her kelimenin ulaştığı en yüksek durum D.wcst'de tutulur: aynı adım iki kez coin vermez (seviye düşüp çıkınca tekrar kazanılmaz)
let wcDV=-1;function wcScan(){try{if(!window.booted||!D||!D.words||typeof DV==='undefined'||DV===wcDV)return;/* v921: kullanıcı ekrana dokunurken tarama yapma (bütün sözlüğü gezer); bir sonraki turda yapılır */if(Date.now()-(window.__lt||0)<1500)return;wcDV=DV;const M=D.wcst=D.wcst||{},init=!D.wcInit,day=dkey(),live=day>=COIN_CUT2&&!init;let ch=false;const gain={};
 const WS=D.words;for(const k in WS){const w=WS[k];if(!w||(!w.s&&!M[k]))continue;const st=wordSt(w),old=M[k]||0;if(st<=old||k.indexOf('#')>=0)continue;const l=k.slice(0,k.indexOf(':'));
  if(live){if(typeof fqReady==='function'&&!fqReady(l)){if(typeof fqLoad==='function')fqLoad(l).then(()=>{wcDV=-1});wcDV=-1;continue}gain[l]=(gain[l]||0)+(st-old)*wordVal(l,w)}
  M[k]=st;ch=true}
 if(init||day<COIN_CUT2){D.wcInit=1}
 for(const[l,n]of Object.entries(gain))logAct('wv',n,l);
 if(ch){clearTimeout(saveT);saveT=setTimeout(flushSoon,800)}}catch(e){}}
setInterval(wcScan,2500);
function coins(k,l){return Math.floor(coinsF(k,l)+1e-9)}
// Rütbe: toplam coin'e göre
const RANKS=[[0,'Çaylak','🌱'],[100,'Acemi','📘'],[300,'Öğrenci','🎒'],[700,'Gezgin','🧭'],[1500,'Usta','🛠️'],[3000,'Kâşif','🗺️'],[6000,'Bilge','🦉'],[12000,'Efsane','👑']];
function coinTotal(l){return Object.keys(D.log||{}).reduce((a,k)=>a+coinsF(k,l),0)}
function rankOf(l){const t=coinTotal(l);let i=0;RANKS.forEach((r,j)=>{if(t>=r[0])i=j});const n=RANKS[i+1];return{t,r:RANKS[i],next:n,left:n?Math.ceil(n[0]-t):0,p:n?Math.round(100*(t-RANKS[i][0])/(n[0]-RANKS[i][0])):100}}
// Bilinen kelime sayısı: kök kelimeye göre (çekim/anlam kartları ve 'Biliyorum' dediklerin aynı köke sayılır)
/* v888: bütün diller tek taramada sayılır (ana sayfa üç dili birden sorar) */let _krC=null,_kfC=null,_krR=null;
/* kök kartında yazılı çekimler (gehen: ging, gegangen) ve Almanca umlautlu çoğul (Häuser → Haus; yalnız büyük harfli ad) */
function lxKnForm(p,t){const v=typeof DV==='undefined'?0:DV;if(!_kfC||_kfC.v!==v||_kfC.w!==D.words){const m=new Map();for(const k in D.words){const w=D.words[k];if(!w||!w.ar||w.of||w.s==3||k.includes('#'))continue;const q=k.slice(0,k.indexOf(':')+1);for(const x of String(w.ar).split(/[^\p{L}'’]+/u)){const y=x.toLowerCase();if(y.length>2&&!/^(der|die|das|sich|hat|ist|haben|sein)$/.test(y)&&!m.has(q+y))m.set(q+y,k)}}_kfC={v,w:D.words,m}}const h=_kfC.m.get(p+t);if(h&&h!==p+t)return h;
 if(p==='de:'&&/[äöü]/.test(t)){const u=t.replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u');for(const s of['ern','er','en','e','n','s']){if(!u.endsWith(s)||u.length-s.length<3)continue;const r=p+u.slice(0,-s.length),w=D.words[r];if(w&&!w.of&&(w.tr||w.note)&&/^\p{Lu}/u.test(String(w.w||'').replace(/^(der|die|das)\s+/i,'')))return r}}return''}
/* Kelimenin sayıldığı kök. v1056: kartı olmayan bilinen biçim (sayfa çevirince bilinen olan "geht") uygulamanın kök bulucusuyla (findLemma) var olan kökün kartına bağlanır; eskiden yalnız of / lem yazılı kayıt bağlanıyor, geht + gehst + gehe ayrı ayrı sayılıyordu */
function lxKnRoot(k,w){const p=k.slice(0,k.indexOf(':')+1);let r=(w.of||w.lem||'').split('#')[0];if(!r&&w.s==2&&!w.tr&&!w.note&&!w.nolink&&typeof findLemma==='function')try{/* bulunan kök saklanır; kelime ya da anlamlı kart sayısı değişince yeniden aranır */const C=_krR&&_krR.w===D.words?_krR.m:null;if(C&&C.has(k))r=C.get(k);else{r=lxKnForm(p,k.slice(p.length))||findLemma(p.slice(0,-1),k.slice(p.length))||'';if(C)C.set(k,r)}}catch(_){}return r&&r.startsWith(p)?r:k.split('#')[0]}
function lxKnMap(l){const N=typeof lxWordN==='function'?lxWordN():Object.keys(D.words).length;if(_krC&&_krC.v===DV&&_krC.n===N&&_krC.w===D.words)return _krC.S[l+':']||new Map();const S={},W=D.words;{let t=0;for(const k in W){const w=W[k];if(w&&(w.tr||w.note)&&!w.of)t+=w.s==3?1:2}const g=N+'|'+t;if(!_krR||_krR.g!==g||_krR.w!==W){_krR={g,w:W,m:new Map()};try{lemmaIdx=null}catch(_){}}}for(const k in W){const w=W[k];if(!w||w.s!=2)continue;const ci=k.indexOf(':');if(ci<1)continue;const p=k.slice(0,ci+1),M=S[p]||(S[p]=new Map()),inc=r=>M.set(r,(M.get(r)||0)+1);if(k.includes('#')){const rk=k.split('#')[0],rw=W[rk];if(rw&&rw.s!=2){let all=true,n=0;for(let j=1;j<20;j++){const c=W[rk+'#'+j];if(!c){if(j>1)break;continue}n++;if(c.s!=2){all=false;break}}if(all&&n>=2)inc(rk)}continue}
 // v639: kök kaydı varsa kök de "biliniyor" olmalı (biçim/anlam kartı biliniyor diye öğrenilen kök sayılmaz)
 const r=lxKnRoot(k,w),rw=W[r];if(rw&&r!==k&&rw.s!=2)continue;inc(r)}_krC={v:DV,n:N,w:W,S};return S[l+':']||new Map()}
function knownRoots(l){return lxKnMap(l).size}
function logAct(kind,n,l0){if(LX_ST[kind])return;/* v1056: bu üçü lxStatScan'den gelir */if(n===0)return;n=n||1;D.log=D.log||{};const k=dkey(),l=l0||statsLang(),e=D.log[k]=D.log[k]||{};const c0=coins(k,l),f0=coinsF(k,l),rk0=rankOf(l).r[1];
 e[kind+'_'+l]=(e[kind+'_'+l]||0)+n;const c1=coins(k,l);if(/^(r[1-4]|gr)$/.test(kind)&&c1===c0){const d=coinsF(k,l)-f0;if(d>0)coinPop((Math.round(d*100)/100)+'')}if(rankOf(l).r[1]!==rk0&&D.goalNote!==false)setTimeout(()=>toast('🏅 Yeni rütbe: '+rankOf(l).r[2]+' '+rankOf(l).r[1]+'!'),700);if(c1>c0){coinPop(c1-c0);if(c0<cgoal()&&c1>=cgoal()&&D.goalNote!==false)setTimeout(()=>toast('🎯 Günlük coin hedefi tamam! 🔥 '+streak(l)+' gün seri'),400)}}
function coinPop(n){try{if(typeof rdCoinRefresh==='function')rdCoinRefresh()}catch(e){}if(D.coinPopOn===false)return;try{const d=document.createElement('div');d.className='cpop';d.textContent='+'+n+' 🪙';document.body.append(d);setTimeout(()=>d.remove(),1300)}catch(e){}}
function streak(l){let n=0;const d=new Date();if(coins(dkey(d),l)<cgoal())d.setDate(d.getDate()-1);
 while(coins(dkey(d),l)>=cgoal()){n++;d.setDate(d.getDate()-1)}return n}
const fmtMin=s=>{const m=Math.round((s||0)/60);return m>=60?Math.floor(m/60)+' sa '+(m%60)+' dk':m+' dk'};

// Süre ölçer: ekran açık ve son 60 sn içinde dokunduysan okuma; video/ses çalıyorsa dinleme; Anki tekrarı ekranındaysan tekrar süresi
let lastAct=Date.now(),tickN=0;['pointerdown','touchstart','scroll','keydown','wheel'].forEach(ev=>addEventListener(ev,()=>{lastAct=Date.now()},{passive:true,capture:true}));
// Reklam sırasında videonun kendi zamanı ilerlemez: yalnız video gerçekten ilerliyorsa dinleme sayılır
let ypLast=-1;
function playing(){try{if(typeof yp!=='undefined'&&yp&&yp.getPlayerState&&yp.getPlayerState()===1){const ct=typeof lxVidRawT==='function'?lxVidRawT(yp):yp.getCurrentTime()||0,adv=ypLast>=0&&ct-ypLast>1&&ct-ypLast<30;ypLast=ct;if(adv)return true;return false}else ypLast=-1}catch(e){}
 try{if([...document.querySelectorAll('video,audio')].some(m=>!m.paused&&!m.ended))return true}catch(e){}try{if(speechSynthesis.speaking&&['lesson','vlesson'].includes(tab))return true}catch(e){}return false}
function tickLang(){try{if(['lesson','vlesson'].includes(tab)&&typeof cur!=='undefined'&&D.texts[cur])return D.texts[cur].l;if(tab==='rev'&&rv&&rv.k&&D.words[rv.k])return rv.k.slice(0,2)}catch(e){}return statsLang()}
setInterval(()=>{if(!window.booted||!D||!D.words)return;const vis=document.visibilityState==='visible',act=vis&&Date.now()-lastAct<60000,l=tickLang();let hit=false;
 if(playing()){lastPlayAt=Date.now();if(vis){logAct('lt',5,l);hit=true}}
 else if(act&&['lesson','vlesson'].includes(tab)){logAct('rt',5,l);hit=true}
 else if(act&&(tab==='rev'&&rv||tab==='study')){logAct('at',5,l);hit=true}
 if(hit&&++tickN%12===0){clearTimeout(saveT);saveT=setTimeout(flushPos,400)}},5000);
// Ekran kapalıyken / YouTube uygulamasında dinleme: gidişte konum ve saat not edilir, dönüşte geçen süre (video uzunluğuyla sınırlı) dinlemeye eklenir
let hidP=null,lastPlayAt=0;
function extListenStart(l,left,id,t0,auto){try{localStorage.setItem('kelime-ext',JSON.stringify({at:Date.now(),l,left:Math.min(left||3600,4*3600),id,t0:t0||0,auto:auto?1:0}))}catch(e){}}
function extListenEnd(){if(!window.booted)return;/* v798: YouTube'dan dönüşte soru sorulmaz; ders çıktığın yerden sürer */try{localStorage.removeItem('kelime-ext')}catch(_){}}
addEventListener('visibilitychange',()=>{const now=Date.now();
 if(document.visibilityState==='hidden'){hidP=null;let st=-1,ct=0;try{if(typeof yp!=='undefined'&&yp&&yp.getPlayerState){st=yp.getPlayerState();ct=yp.getCurrentTime()||0}}catch(e){}
  if(st===1)hidP={at:now,ct:typeof lxVidRawT==='function'?lxVidRawT(yp):ct,l:tickLang()};
  // YouTube logosuna / uygulamaya geçiş: video oynuyorsa ya da az önce oynuyorduysa kaldığı yer not edilir
  if(tab==='vlesson'&&D.texts[cur]&&D.texts[cur].yt&&!D.texts[cur].au&&(st===1||now-lastPlayAt<20000)&&!localStorage.getItem('kelime-ext')){const x=D.texts[cur],cz=x.cues||[];let dur=0;try{dur=yp.getDuration()||0}catch(_){}if(!dur&&cz.length)dur=cz[cz.length-1].b||cz[cz.length-1].a||0;x.id=x.id||uid('t');x.vt=ct;extListenStart(x.l,Math.max(60,dur-ct),x.id,ct,1)}
  if(tickN||hidP){try{flush()}catch(e){}}}
 else{if(hidP){try{const ct=typeof lxVidRawT==='function'?lxVidRawT(yp):yp.getCurrentTime()||0,sec=Math.round(Math.min((now-hidP.at)/1000,ct-hidP.ct));if(sec>=5){localStorage.removeItem('kelime-ext');logAct('lt',sec,hidP.l);logAct('lx',sec,hidP.l);clearTimeout(saveT);saveT=setTimeout(flushPos,400);if(sec>=60)toast(`🎧 Ekran kapalıyken ${fmtMin(sec)} dinleme eklendi`)}}catch(e){}hidP=null}
  extListenEnd()}});
setTimeout(()=>{if(document.visibilityState==='visible')extListenEnd()},4000);

function heroStats(){const l=statsLang(),t=coins(dkey(),l),g=cgoal(),p=Math.min(100,Math.round(100*t/g));
 if(tab==='stats')return`<div class="goalrow"><div class="ring" style="--p:${p}"><span>%${p}</span></div><div><b class="st-hb">${t.toLocaleString('tr')} / ${g} coin</b><small>${t>=g?'Günlük hedef tamam':(g-t)+' coin kaldı'}</small><div class="st-chips"><span>🔥 ${streak(l)} gün seri</span><span>${rankOf(l).r[2]} ${rankOf(l).r[1]}</span></div></div></div>`;
 return`<div class="goalrow" onclick="tab='stats';draw()"><div class="ring" style="--p:${p}"><span>${t}</span></div><div><b>🪙 ${t}/${g} coin · 🔥 ${streak(l)} gün seri · ${rankOf(l).r[2]} ${rankOf(l).r[1]}</b><small>⏱ ${fmtMin(dayVal(dkey(),'rt',l))} okuma · 🎧 ${fmtMin(dayVal(dkey(),'lt',l))} dinleme · istatistikler için dokun</small></div></div>`}
function statsScreen(v){const l=statsLang(),all=Object.entries(D.words).filter(([k])=>k.startsWith(l+':')).map(x=>x[1]),lv=[1,2,3,4].map(n=>all.filter(w=>w.s==1&&!w.of&&(w.lv||1)==n).length);
 const N=D.sdays||14,days=[...Array(N)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-(N-1)+i);return d}),F=['lq','kn','up','rev','rd','rt','lt','lx','at'],
  rows=days.map(d=>{const k=dkey(d),r={d,k,c:coins(k,l)};F.forEach(f=>r[f]=dayVal(k,f,l));return r}),td=rows[N-1],sum=f=>rows.reduce((a,r)=>a+r[f],0);
 const mx=Math.max(cgoal(),...rows.map(r=>r.c),1),mt=Math.max(...rows.map(r=>Math.max(r.rt,r.lt)),600),
  allK=Object.keys(D.log||{}),tot=f=>allK.reduce((a,k)=>a+dayVal(k,f,l),0),totC=allK.reduce((a,k)=>a+coins(k,l),0),act=allK.filter(k=>coins(k,l)>0).length;
 const tile=(v,lab)=>`<div><b>${v}</b><small>${lab}</small></div>`;
 v.innerHTML=`<div class="phead"><button type="button" onclick="go('lib')" title="Kütüphane" aria-label="Geri">${lxIcon('back')}</button><b>📊 ${FLAG[l]} İstatistikler</b></div><div class="hero">${heroStats()}</div>
 ${lxTodayBox(td)}
 ${lxWeekBox(l)}${coinSrcBox(l,rows.map(r=>r.k),allK)}${allLangBox()}
 <div class="box st-box"><b>Coin · son ${N} gün</b> <span class="row" style="display:inline-flex;margin-left:6px">${[7,14,30].map(n=>`<button class="${N==n?'on':''}" style="padding:2px 8px" onclick="D.sdays=${n};save();draw()">${n}</button>`).join('')}</span><small class="lg"><i class="c1"></i>coin <i class="c3"></i>hedef</small>
 <div class="chart">${rows.map(r=>`<div class="col" title="${r.k}: ${r.c} coin"><div class="bars"><i class="b1${r.c>=cgoal()?' ok':''}" style="height:${100*r.c/mx}%"></i></div><small>${N>14&&r.d.getDate()%3?'':r.d.getDate()}</small></div>`).join('')}<div class="gl" style="bottom:calc(${100*cgoal()/mx}% * .78 + 18px)"></div></div>
 <small>${N} günde: 🪙 ${sum('c')} coin · ${sum('lq')} yeni kelime · ${sum('kn')} biliniyor · ${sum('rev')} tekrar · ${sum('rd').toLocaleString('tr')} kelime okundu</small></div>
 <div class="box st-box"><b>Süre · son ${N} gün</b><small class="lg"><i class="c4 st-re"></i>okuma <i class="c5 st-li"></i>dinleme</small>
 <div class="chart">${rows.map(r=>`<div class="col" title="${r.k}: okuma ${fmtMin(r.rt)}, dinleme ${fmtMin(r.lt)}"><div class="bars"><i class="b4 st-re" style="height:${100*r.rt/mt}%"></i><i class="b5 st-li" style="height:${100*r.lt/mt}%"></i></div><small>${N>14&&r.d.getDate()%3?'':r.d.getDate()}</small></div>`).join('')}</div>
 <small>${N} günde: ⏱ ${fmtMin(sum('rt'))} okuma · 🎧 ${fmtMin(sum('lt'))} dinleme (${fmtMin(sum('lx'))} ekran kapalı/YouTube'da) · 🔁 ${fmtMin(sum('at'))} Lexi</small></div>
 <div class="box st-box"><b>Rütben: ${rankOf(l).r[2]} ${rankOf(l).r[1]}</b>${stRanks(l)}<div class="rkbar"><i style="width:${rankOf(l).p}%"></i></div><small>${rankOf(l).next?`Sonraki rütbe ${rankOf(l).next[2]} ${rankOf(l).next[1]} için ${rankOf(l).left} coin kaldı`:'En yüksek rütbedesin!'}</small></div>
 <div class="box st-box"><b>Toplam</b><div class="stats dk sgrid st-two">${stTile('star',totC.toLocaleString('tr'),'coin','co')}${stTile('flame',act,'çalışılan gün','st')}${stTile('bookopen',fmtMin(tot('rt')),'okuma','re')}${stTile('headphones',fmtMin(tot('lt')),'dinleme','li')}</div></div>
 <div class="box st-box"><b>Kelimelerin</b><div class="stats dk"><div><b>${knownRoots(l).toLocaleString('tr')}</b><small>bilinen (kök kelime)</small></div><div><b>${lv.reduce((a,b)=>a+b,0)}</b><small>LingQ</small></div><div><b>${all.filter(w=>w.s==3).length}</b><small>yok sayılan</small></div></div>
 <div class="lvbar">${lv.map((n,i)=>`<div><i class="l${i+1}" style="height:${Math.max(4,100*n/Math.max(1,...lv))}%"></i><b>${n}</b><small>Seviye ${i+1}</small></div>`).join('')}</div></div>
 <div class="box st-box"><b>Günlük coin hedefi</b><small style="display:block">Hedefe ulaştığın her gün 🔥 seri bir artar.</small><div class="row">${[20,50,100,150,250].map(n=>`<button class="${cgoal()==n?'on':''}" onclick="D.cgoal=${n};save();draw()">${n}</button>`).join('')}</div>
 <details style="margin-top:8px"><summary>🪙 Coin nasıl kazanılır?</summary><small>${COIN.filter(x=>!['rev','lq','up','kn'].includes(x[0])).map(([f,c,lab,ic])=>`${ic} ${lab}${c>=1&&f!=='wv'?' = '+c+' coin':''}`).join('<br>')}<br>Lexi modunda her cevap derecesine göre: Tekrar 0,05 · Zor 0,15 · İyi 0,25 · Kolay 0,35 coin.<br>Rütbeler: ${RANKS.map(r=>r[2]+' '+r[1]+' ('+r[0]+')').join(' → ')}<br>Süreler: ekran açıkken ve son 1 dakikada ekrana dokunduysan okuma sayılır; video ya da ses çalarken dinleme sayılır (ekran kapalıyken bile).</small></details></div>`}

/* v1206 (Pilot 29.12 18:54, yeni öneriler 5; yol haritası 5): haftalık özet. Bu hafta (Pzt–bugün) geçen haftanın aynı günleriyle karşılaştırılır.
   Yalnız ölçülen şeyler: okuma süresi ve kelimesi, dinleme, yeni ve bilinen kelime, kart çalışması, gramer (ga/gc v1206'dan itibaren sayılır), çalışılan gün. */
function lxWeekDays(off){const d=new Date();d.setHours(12,0,0,0);const n=(d.getDay()+6)%7;return[...Array(n+1)].map((_,i)=>{const x=new Date(d);x.setDate(d.getDate()-n+i-7*off);return dkey(x)})}
function lxWeekSum(ks,l){const v=f=>ks.reduce((a,k)=>a+dayVal(k,f,l),0),o={rt:v('rt'),rd:v('rd'),lt:v('lt'),lq:v('lq'),kn:v('kn'),cs:/* v1263 (A34): bir cevap hem 'rev' hem 'r1–r4' yazar; bir kez sayılır. Eski günlerde yalnız 'rev' vardır */ks.reduce((a,k)=>a+Math.max(dayVal(k,'rev',l),dayVal(k,'r1',l)+dayVal(k,'r2',l)+dayVal(k,'r3',l)+dayVal(k,'r4',l)),0),ga:v('ga'),gc:v('gc'),gu:v('gu'),dy:ks.filter(k=>coins(k,l)>0||dayVal(k,'rev',l)>0).length};o.gp=o.ga?Math.round(100*o.gc/o.ga):null;return o}
/* v1255 (A35, Pilot 01.01.2027: "çok görsellikten uzak, bir sürü sayılar var; daha görsel şeyler yap"): istatistik ekranı görseldir. Sayılar aynı kaynaktan gelir, yalnız gösterim değişti.
   Renk işe bağlıdır ve her kutuda aynıdır: kelime (wo), çalışma (sy), okuma (re), dinleme (li); renk tek başına anlam taşımaz, yanında hep yazı ve sayı durur. */
const stTile=(ic,v,lab,c,ex)=>`<div><span class="st-ic st-${c||'ac'}" aria-hidden="true">${lxIcon(ic,'solo')}</span><b>${v}</b><small>${lab}</small>${ex||''}</div>`;
const stStack=(P,lab)=>{const T=P.reduce((a,x)=>a+x[1],0);return`<div class="st-stack${T?'':' empty'}" role="img" aria-label="${lab}">${T?P.filter(x=>x[1]>0).map(x=>`<i class="st-${x[0]}" style="flex-grow:${x[1]}"></i>`).join(''):''}</div>`};
function lxTodayBox(td){const P=[['re',td.rt,'okuma'],['li',td.lt,'dinleme'],['sy',td.at,'Lexi']],T=td.rt+td.lt+td.at;
 return`<div class="box st-box lx-today"><div class="st-h"><b>Bugün</b><span>${fmtMin(T)}</span></div>${stStack(P,'Bugünkü süre: '+P.map(x=>x[2]+' '+fmtMin(x[1])).join(', '))}
 <div class="st-leg">${P.map(x=>`<span><i class="st-${x[0]}"></i><b>${fmtMin(x[1])}</b><small>${x[2]}</small></span>`).join('')}</div>${td.lx?`<small class="st-note">Dinlemenin ${fmtMin(td.lx)} kadarı ekran kapalı ya da YouTube’da</small>`:''}
 <div class="stats dk sgrid">${stTile('star',td.c.toLocaleString('tr'),'coin','co')}${stTile('text',td.rd.toLocaleString('tr'),'okunan kelime','re')}${stTile('review',td.rev,'kart tekrarı','sy')}${stTile('plus',td.lq,'yeni kelime','wo')}${stTile('level',td.up,'seviye atladı','wo')}${stTile('check',td.kn,'biliniyor oldu','wo')}</div></div>`}
function stRanks(l){const t=rankOf(l).t;let i=0;RANKS.forEach((r,j)=>{if(t>=r[0])i=j});return`<div class="st-ranks" aria-hidden="true">${RANKS.map((r,j)=>`<span class="${j<i?'past':j===i?'now':''}">${r[2]}</span>`).join('')}</div>`}
function lxWeekBox(l){const K=lxWeekDays(0),KB=lxWeekDays(1),A=lxWeekSum(K,l),B=lxWeekSum(KB,l),n=K.length,N=x=>x.toLocaleString('tr');
 const dl=(a,b,f)=>{if(a===b)return`<em class="wk-d">aynı</em>`;const up=a>b,d=Math.abs(a-b);return`<em class="wk-d ${up?'up':'dn'}">${up?'▲':'▼'} ${f?f(d):N(d)}</em>`};
 const t=(ic,c,v,lab,a,b,f)=>{const m=Math.max(a,b,1);return stTile(ic,v,lab,c,`<span class="st-vs" role="img" aria-label="bu hafta ${f?f(a):N(a)}, geçen hafta ${f?f(b):N(b)}"><i class="st-${c}${a?'':' z'}" style="width:${100*a/m}%"></i><i class="was${b?'':' z'}" style="width:${100*b/m}%"></i></span>${dl(a,b,f)}`)};
 const gp=A.gp==null?'–':'%'+A.gp,gpB=B.gp==null?A.gp:B.gp;
 /* yedi gün: dolu sütun bu hafta, soluk sütun geçen haftanın aynı günü */const D7=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'],mon=new Date();mon.setHours(12,0,0,0);mon.setDate(mon.getDate()-(n-1));const at=i=>{const x=new Date(mon);x.setDate(mon.getDate()+i);return dkey(x)},ca=D7.map((_,i)=>i<n?coins(at(i),l):0),cb=D7.map((_,i)=>coins(at(i-7),l)),mx=Math.max(...ca,...cb,1),G=cgoal();
 const days=`<div class="st-days" role="img" aria-label="Günlük coin: ${D7.slice(0,n).map((d,i)=>d+' '+ca[i]).join(', ')}">${D7.map((d,i)=>`<div class="${i===n-1?'now':i>=n?'fut':''}" title="${d}: ${ca[i]} coin · geçen hafta ${cb[i]}"><em>${i<n&&ca[i]?ca[i]:''}</em><span><i class="was" style="height:${100*cb[i]/mx}%"></i><i class="cur${ca[i]>=G?' ok':''}" style="height:${100*ca[i]/mx}%"></i></span><small>${d}</small></div>`).join('')}</div>`;
 return`<div class="box st-box lx-week"><div class="st-h"><b>Bu hafta</b><span class="wk-dy">${A.dy} / ${n} gün çalıştın</span></div>${days}<small class="wk-sub st-key"><i class="cur"></i>bu hafta <i class="was"></i>geçen haftanın aynı günleri</small><div class="stats dk sgrid">
 ${t('bookopen','re',fmtMin(A.rt),'okuma',A.rt,B.rt,fmtMin)}${t('headphones','li',fmtMin(A.lt),'dinleme',A.lt,B.lt,fmtMin)}${t('text','re',N(A.rd),'okunan kelime',A.rd,B.rd)}
 ${t('plus','wo',N(A.lq),'yeni kelime',A.lq,B.lq)}${t('check','wo',N(A.kn),'biliniyor oldu',A.kn,B.kn)}${t('cards','sy',N(A.cs),'kart çalışması',A.cs,B.cs)}</div>
 <div class="st-gram"><span class="st-ring" style="--p:${A.gp||0}" role="img" aria-label="gramer doğru ${gp}"><b>${gp}</b></span><span class="st-gt"><b>Gramer</b><small>${A.ga?N(A.ga)+' soru, '+N(A.gc)+' doğru':'Bu hafta soru çözmedin'}</small>${A.gu?`<small>${A.gu} kez konu seviyesi yükseldi</small>`:''}</span><span class="st-gd">${dl(A.ga,B.ga,x=>N(x)+' soru')}${A.gp==null||B.gp==null?'':dl(A.gp,gpB,x=>'%'+x)}</span></div></div>`}
// v615: coin kaynakları (bugün / seçili gün aralığı / toplam) ve tüm dillerin özeti
const ST_SRC={word:['wo','Kelime'],study:['sy','Çalışma'],read:['re','Okuma'],listen:['li','Dinleme']};
function coinSrcBox(l,ks,allK){const sum=(arr)=>{const o={};COIN_SRC.forEach(([id])=>o[id]=0);arr.forEach(k=>{const b=coinsBy(k,l);for(const id in b)o[id]+=b[id]});return o},f=n=>(n>=100?Math.floor(n):Math.floor(n*10)/10).toLocaleString('tr');
 const R=[['d','Bugün',[dkey()]],['n',ks.length+' gün',ks],['a','Toplam',allK]],r=R.find(x=>x[0]===window._stSrc)||R[0],V=sum(r[2]),T=COIN_SRC.reduce((a,[id])=>a+Math.max(0,V[id]),0),C=2*Math.PI*42;let off=0;
 const arcs=T?COIN_SRC.filter(([id])=>V[id]>0).map(([id])=>{const len=C*V[id]/T,g=V[id]<T?2.5:0,x=`<circle class="st-${ST_SRC[id][0]}" cx="50" cy="50" r="42" stroke-dasharray="${Math.max(.8,len-g)} ${C}" stroke-dashoffset="${-off}"></circle>`;off+=len;return x}).join(''):'';
 window._stSrcA=[l,ks,allK];
 return`<div class="box st-box lx-csrc"><b>Coin nereden geldi?</b><div class="st-seg" role="group" aria-label="Dönem">${R.map(x=>`<button type="button" class="${x===r?'on':''}" aria-pressed="${x===r}" onclick="stSrcSet('${x[0]}')">${x[1]}</button>`).join('')}</div>
 <div class="st-donut"><div class="st-dw"><svg viewBox="0 0 100 100" role="img" aria-label="${r[1]}: ${COIN_SRC.map(([id])=>ST_SRC[id][1]+' '+f(V[id])).join(', ')}"><circle class="bg" cx="50" cy="50" r="42"></circle>${arcs}</svg><span><b>${f(T)}</b><small>coin</small></span></div>
 <div class="st-dl">${COIN_SRC.map(([id,lab])=>`<div title="${lab}"><i class="st-${ST_SRC[id][0]}"></i><span>${ST_SRC[id][1]}</span><b>${f(V[id])}</b><small>${T?'%'+Math.round(100*Math.max(0,V[id])/T):'–'}</small></div>`).join('')}</div></div></div>`}
window.stSrcSet=function(k){window._stSrc=k;const e=document.querySelector('.lx-csrc');if(e&&window._stSrcA)e.outerHTML=coinSrcBox(...window._stSrcA)};
function allLangBox(){const ls=statLangs().filter(l=>Object.keys(D.log||{}).some(k=>coinsF(k,l)>0)||Object.keys(D.words||{}).some(k=>k.startsWith(l+':')));if(ls.length<2)return'';
 const L=ls.map(l=>({l,t:Math.floor(coinTotal(l)),d:coins(dkey(),l),k:knownRoots(l),r:rankOf(l).r})).sort((a,b)=>b.t-a.t),mx=Math.max(1,...L.map(x=>x.t)),N=x=>x.toLocaleString('tr');
 return`<div class="box st-box lx-langs"><b>Tüm diller</b>${L.map(x=>`<div class="st-lang"><span class="st-fl" aria-hidden="true">${(typeof FLAG!=='undefined'&&FLAG[x.l])||'🌐'}</span><div><div class="st-ln"><b>${(typeof LNAME!=='undefined'&&LNAME[x.l])||x.l}</b><small>${x.r[2]} ${x.r[1]}</small><em>${N(x.t)} coin</em></div><div class="st-bar"><i style="width:${Math.max(x.t?2:0,100*x.t/mx)}%"></i></div><small>${N(x.k)} bilinen kelime${x.d?' · bugün +'+N(x.d)+' coin':''}</small></div></div>`).join('')}</div>`}
