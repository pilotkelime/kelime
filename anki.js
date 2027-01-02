function hintFmt(h){return esc(String(h||'')).replace(/&lt;(\/?)b&gt;/g,'<$1b>').replace(/\n/g,'<br>')}
// Anki uyumlu tekrar motoru (SM-2, Anki v3 kuralları) ve Anki şablon çizici.
const DEF_CONF={new:{delays:[1,10],ints:[1,4],initialFactor:2500,perDay:20},rev:{perDay:200,ease4:1.3,hardFactor:1.2,ivlFct:1,maxIvl:36500},lapse:{delays:[10],mult:0,minInt:1},learnAhead:20,rollover:4};
const MIN=6e4,DAY=864e5;
function conf(){if(!D.conf)D.conf=JSON.parse(JSON.stringify(DEF_CONF));const c=D.conf;if(!c.rst471){c.rst471=1;if(c.new)c.new.perDay=20;D.day=null}if(!c.rv200){c.rv200=1;if(c.rev)c.rev.perDay=200}if(!c.nd1){c.nd1=1;if(c.new)c.new.perDay=1;_nq=null;window.NPV=(window.NPV||0)+1}if(!c.np20){c.np20=1;if(c.new)c.new.perDay=20;_nq=null;window.NPV=(window.NPV||0)+1}return c}// v753 np20: günlük yeni kart bir kerelik 20 (her dil); sonra elle değiştirilen korunur
/* v921: 'bugünün başlangıcı' kart başına birkaç kez soruluyordu (her seferinde yeni tarih hesabı). Sonuç, gün gerçekten dönene kadar saklanır; verilen bir an için hesap eskisi gibi. */
function dayStartAt(t){const d=new Date(t);d.setHours(conf().rollover,0,0,0);if(d.getTime()>t)d.setDate(d.getDate()-1);return d.getTime()}
let _dsC=null;function dayStart(t){if(t)return dayStartAt(t);const now=Date.now(),ro=conf().rollover,c=_dsC;if(c&&c.ro===ro&&now>=c.s&&now<c.e)return c.s;const s=dayStartAt(now),e=dayStartAt(s+26*36e5);_dsC={ro,s,e:e>s?e:s+864e5};return s}
let _tdS=-1,_tdK='';function today(){const s=dayStart();if(s!==_tdS){_tdS=s;_tdK=new Date(s).toDateString()}const k=_tdK;if(!D.day||D.day.k!==k)D.day={k,n:0,r:0,nl:{},rl:{}};if(!D.day.nl)D.day.nl={};if(!D.day.rl)D.day.rl={};return D.day}
/* v466 günlük yeni kart sınırı her dil için ayrı (Almanca 20, İngilizce 20) */
function revDone(deck){const t=today(),lg=dkParse(deck).lg;return lg&&lg!=='all'?(t.rl[lg]||0)-((t.xr||{})[lg]||0):t.r}
function newQuota(deck){const c=conf(),t=today(),lg=dkParse(deck).lg,ok=lg&&lg!=='all';return Math.max(0,c.new.perDay+(ok?((t.xn||{})[lg]||0):0)-(ok?(t.nl[lg]||0):t.n))}
function revDue(x,deck,eod){const t=today(),lg=dkParse(deck).lg;return x[2].due<eod+((t.ah&&t.ah[lg])||0)*DAY||!!(t.fg&&t.fg[lg]&&t.fg[lg].includes(x[0]))}
function sc(w){if(!w.sc)w.sc=w.int>0?{t:2,ivl:Math.max(1,Math.round(w.int)),fac:2500,due:dayStart(w.due||Date.now()),reps:1,lapses:0,step:0}:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,step:0,pos:Date.now()};return w.sc}

// Anki'nin aralık bulanıklığı (fuzz)
function fuzzRange(ivl){if(ivl<2.5)return[ivl,ivl];let d=1;for(const[a,b,f]of[[2.5,7,.15],[7,20,.1],[20,1e9,.05]])d+=f*Math.max(0,Math.min(ivl,b)-a);const lo=Math.max(2,Math.round(ivl-d)),hi=Math.round(ivl+d);return[lo,Math.max(lo,hi)]}
function fuzz(ivl){const[lo,hi]=fuzzRange(ivl);return lo+Math.floor(Math.random()*(hi-lo+1))}
function hardDelay(dl,step){if(step>0)return dl[step];return dl.length>1?(dl[0]+dl[1])/2:Math.min(dl[0]*1.5,dl[0]+1440)}

// FSRS-6 (Anki 25.x ile aynı formüller). Parametreler Anki'deki deste ön ayarından (İngilizce Tümü 25).
const FW6=[0.212,1.2931,2.3065,8.2956,6.4133,0.8334,3.0194,0.001,1.8722,0.1666,0.796,1.4835,0.0614,0.2629,1.6483,0.6014,1.8729,0.5425,0.0912,0.0658,0.1542];
const FW_EN=[1.0335,6.3036,11.2437,40.4392,6.4133,0.8334,3.0194,0.0010,1.8722,0.1666,0.7960,1.4835,0.0614,0.2629,1.6483,0.6014,1.8729,0.5425,0.0912,0.0658,0.1542];
let W=FW6;
// v829: Pilot'un Anki'sindeki gibi (4b0ab8e, 5.12.2026): İngilizce kişisel ayar (İngilizce Tümü 25), Almanca Anki'nin standart parametreleri; ayrı ayarı olmayan dil de Anki gibi standart.
// Dil kelimenin kendisinden okunur: Lexora'da eklenen Almanca kelime de Almanca destesinin ayarıyla hesaplanır. FARK BİLEREK: diller eşitlenmez.
let _scKey='';// çalışma modlarından (Öğren, Test…) cevaplanan kartın dili
function fwFor(w){const c=conf(),ok=a=>a&&a.length===21,l=w&&(w.l||(/^Almanca/.test(w.deck||'')?'de':/^Rusça/.test(w.deck||'')?'ru':'en'));if(l==='de')return ok(c.fwDe)?c.fwDe:FW6;if(l!=='en')return FW6;return ok(c.fw)?c.fw:FW6}
const FDEC=()=>-W[20],FFAC=()=>Math.pow(0.9,1/FDEC())-1;
const clampD=d=>Math.min(10,Math.max(1,d)),D0=g=>clampD(W[4]-Math.exp(W[5]*(g-1))+1);
const retr=(t,S)=>Math.pow(1+FFAC()*t/S,FDEC());
const nextD=(d,g)=>{const dp=d+(-W[6]*(g-3))*(10-d)/9;return clampD(W[7]*(W[4]-Math.exp(W[5]*3)+1)+(1-W[7])*dp)};/* v829: Anki/FSRS-6'da ortalamaya dönüş hedefi D0(4) sınırlanmadan kullanılır */
const recallS=(d,S,R,g)=>S*(1+Math.exp(W[8])*(11-d)*Math.pow(S,-W[9])*(Math.exp(W[10]*(1-R))-1)*(g===2?W[15]:1)*(g===4?W[16]:1));
const forgetS=(d,S,R)=>Math.min(W[11]*Math.pow(d,-W[12])*(Math.pow(S+1,W[13])-1)*Math.exp(W[14]*(1-R)),S/Math.exp(W[17]*W[18]));
const shortS=(S,g)=>{let inc=Math.exp(W[17]*(g-3+W[18]))*Math.pow(S,-W[19]);if(g>=3)inc=Math.max(inc,1);return S*inc};
function fsrsIvl(S){const c=conf(),r=c.dr||0.9;return Math.min(c.rev.maxIvl,Math.max(1,Math.round(S/FFAC()*(Math.pow(r,1/FDEC())-1))))}
function fsrsMigrate(s){if(s.t!==0&&s.stab==null){s.stab=Math.max(0.5,s.ivl||1);s.diff=clampD(1+(3000-(s.fac||2500))/200);if(!s.lr)s.lr=s.t===2?s.due-(s.ivl||1)*DAY:Date.now()}}
function fsrsInfo(s){if(s.stab==null||s.t===0)return'';const t=Math.max(0,(dayStart()-dayStart(s.lr||Date.now()))/DAY);return`Kararlılık ${s.stab.toFixed(1)}g · Zorluk ${s.diff.toFixed(1)}/10 · Hatırlama %${Math.round(100*retr(t,s.stab))}`}
function nextScF(s0,ease,now,fz){const c=conf(),s={...s0},G=ease;delete s.mn;{const k=_scKey||(typeof rv!=='undefined'&&rv&&rv.k)||'',w=D.words[k];W=fwFor(w?{l:k.split(':')[0],deck:w.deck}:null)}s.reps=(s.reps||0)+1;fsrsMigrate(s);const fzI=x=>fz?Math.min(c.rev.maxIvl,fuzz(x)):x;
 const learn=(dl,grad)=>{if(!dl.length)return grad();
  if(G===1){s.step=0;s.due=now+dl[0]*MIN}else if(G===2){s.step=Math.min(s.step||0,dl.length-1);s.due=now+hardDelay(dl,s.step)*MIN}
  else if(G===3&&(s.step||0)+1<dl.length){s.step=(s.step||0)+1;s.due=now+dl[s.step]*MIN}else grad()};
 const grad=()=>{s.t=2;s.ivl=fzI(fsrsIvl(s.stab));s.due=dayStart(now)+s.ivl*DAY;s.step=0;s.lr=now};
 if(s.t===0){s.t=1;s.step=0;s.stab=W[G-1];s.diff=D0(G);s.lr=now;learn(c.new.delays,grad)}
 else if(s.t===1||s.t===3){s.stab=shortS(s.stab,G);s.diff=nextD(s.diff,G);s.lr=now;learn(s.t===1?c.new.delays:c.lapse.delays,grad)}
 else{const t=Math.max(0,(dayStart(now)-dayStart(s.lr))/DAY),R=retr(t,s.stab),d=s.diff;
  if(t<1){s.stab=shortS(s.stab,G);s.diff=nextD(d,G);if(G===1){s.lapses=(s.lapses||0)+1;if(c.lapse.delays.length){s.t=3;s.step=0;s.due=now+c.lapse.delays[0]*MIN;s.lr=now;return s}}s.ivl=fzI(fsrsIvl(s.stab));s.due=dayStart(now)+s.ivl*DAY;s.lr=now;return s}
  if(G===1){s.lapses=(s.lapses||0)+1;s.stab=forgetS(d,s.stab,R);s.diff=nextD(d,1);s.ivl=fsrsIvl(s.stab);s.lr=now;
   if(c.lapse.delays.length){s.t=3;s.step=0;s.due=now+c.lapse.delays[0]*MIN}else s.due=dayStart(now)+s.ivl*DAY}
  else{const S=[0,0,recallS(d,s.stab,R,2),recallS(d,s.stab,R,3),recallS(d,s.stab,R,4)];let ih=fsrsIvl(S[2]),ig=fsrsIvl(S[3]),ie=fsrsIvl(S[4]);ih=Math.min(ih,ig);ig=Math.max(ig,ih+1);ie=Math.max(ie,ig+1);
   s.stab=S[G];s.diff=nextD(d,G);s.ivl=fzI([0,0,ih,ig,ie][G]);s.due=dayStart(now)+s.ivl*DAY;s.lr=now}}
 return s}
// Anki'deki ayarlar (5.12.2026, AnkiDroid/Anki "İngilizce Tümü 25" ön ayarı)
const ANKI_PRESET={fsrs:true,dr:0.9,newPerDay:20,revPerDay:200,learn:[1,10],relearn:[10],leech:8,leechAction:1,maxIvl:36500,revRandom:true};
function applyAnkiPreset(){const c=conf(),p=ANKI_PRESET;c.fsrs=p.fsrs;c.dr=p.dr;c.new.perDay=p.newPerDay;c.rev.perDay=p.revPerDay;c.new.delays=p.learn.slice();c.lapse.delays=p.relearn.slice();c.lapse.leechFails=p.leech;c.lapse.leechAction=p.leechAction;c.rev.maxIvl=p.maxIvl;c.revRandom=p.revRandom;c.fw=FW_EN.slice();c.fwDe=null;c.preset='Anki: İngilizce Tümü 25'}

// ease: 1 Tekrar, 2 Zor, 3 İyi, 4 Kolay
function nextSc(s0,ease,now,fz){if(conf().fsrs)return nextScF(s0,ease,now,fz);const c=conf(),s={...s0};delete s.mn;s.reps=(s.reps||0)+1;
 const learn=(dl,grad)=>{if(!dl.length)return grad();
  if(ease===1){s.step=0;s.due=now+dl[0]*MIN}
  else if(ease===2){s.step=Math.min(s.step||0,dl.length-1);s.due=now+hardDelay(dl,s.step)*MIN}
  else if(ease===3&&(s.step||0)+1<dl.length){s.step=(s.step||0)+1;s.due=now+dl[s.step]*MIN}
  else grad()};
 if(s.t===0||s.t===1){if(s.t===0){s.t=1;s.step=0}
  learn(c.new.delays,()=>{s.t=2;s.fac=c.new.initialFactor;const iv=ease===4?c.new.ints[1]:c.new.ints[0];s.ivl=fz?fuzz(iv):iv;s.due=dayStart(now)+s.ivl*DAY;s.step=0})}
 else if(s.t===3){
  if(!c.lapse.delays.length){s.t=2;s.due=dayStart(now)+s.ivl*DAY}
  else learn(c.lapse.delays,()=>{s.t=2;if(ease===4)s.ivl+=1;s.due=dayStart(now)+s.ivl*DAY;s.step=0})}
 else{const r=c.rev,late=Math.max(0,Math.round((dayStart(now)-s.due)/DAY)),f=s.fac/1000,cap=x=>Math.min(r.maxIvl,Math.max(1,x));
  if(ease===1){s.lapses=(s.lapses||0)+1;s.fac=Math.max(1300,s.fac-200);s.ivl=Math.max(c.lapse.minInt,Math.round(s.ivl*c.lapse.mult));
   if(c.lapse.delays.length){s.t=3;s.step=0;s.due=now+c.lapse.delays[0]*MIN}else s.due=dayStart(now)+s.ivl*DAY}
  else{const hard=cap(Math.round(r.hardFactor>1?Math.max(s.ivl+1,s.ivl*r.hardFactor*r.ivlFct):s.ivl*r.hardFactor*r.ivlFct)),
    good=cap(Math.max(hard+1,Math.round((s.ivl+late/2)*f*r.ivlFct))),
    easy=cap(Math.max(good+1,Math.round((s.ivl+late)*f*r.ease4*r.ivlFct)));
   let iv=[0,0,hard,good,easy][ease];if(fz)iv=cap(fuzz(iv));
   if(ease===2)s.fac=Math.max(1300,s.fac-150);if(ease===4)s.fac+=150;
   s.ivl=iv;s.due=dayStart(now)+iv*DAY}}
 if(s.t===2&&s0.t!==2||s0.t===2)s.lr=now;
 return s}

function fmtIvl(ms){const m=ms/MIN;if(m<60)return'<'+Math.max(1,Math.round(m))+'dk';if(m<1440)return Math.round(m/60)+'sa';const d=Math.round(ms/DAY);if(d<30)return d+'g';if(d<365)return(d/30).toFixed(1).replace('.0','')+'ay';return(d/365).toFixed(1).replace('.0','')+'y'}
function btnLabel(s,ease,now){const n=nextSc(s,ease,now,false);return fmtIvl(n.t===2?n.ivl*DAY:n.due-now)}

// Tek seviye: LingQ seviyesi Anki ilerlemesinden türetilir; elle seviye verilince takvim ayarlanır
function lvFromSc(s){if(!s||s.t!==2)return 1;return s.ivl>=21?4:s.ivl>=7?3:2}
function syncLv(w){if(w&&w.s==1&&(!w.of||w.sn)){w.lv=lvFromSc(sc(w));if(w.sl&&!w.sn)slSync(w)}}
// v798: kelime seviyesi = en zayıf anlamın seviyesi. Anlamların ayrı kartı varsa seviyeler o kartlardan; yoksa tekrarın verdiği yeni seviye en zayıf anlam(lar)a yazılır (kartta 3, listede 4 görünüyordu)
function slSync(w){const T=senseList(w.tr).length;if(T<2)return;const pk=(w.l||'')+':'+String(w.w||'').toLowerCase(),kids=[];if(conf().senseCards)for(let i=0;i<T;i++){const c=D.words[pk+'#'+(i+1)];if(c&&c.of===pk&&c.sn)kids.push([i,c.s==2?5:(+c.lv||1)])}
 if(kids.length){kids.forEach(([i,v])=>w.sl[i]=v);const m=Math.min(...Object.values(w.sl).map(Number));if(m<5)w.lv=m;return}
 const ks=Object.keys(w.sl).filter(i=>+i<T),mn=Math.min(...ks.map(i=>+w.sl[i])),lv=w.lv;if(!ks.length||mn===lv||mn>=5)return;ks.forEach(i=>{if(lv>mn?w.sl[i]<lv:+w.sl[i]===mn)w.sl[i]=lv})}
// v815: kelime öğrenmeye ilk alındığı an (hangi yoldan olursa olsun) addAt'e yazılır → "En yeni" ve "Son güncellenen"
// v827: Hiç sorulmamış kart (seviyesi yalnız elle değişmiş) 1'e indirilince "yeniden öğrenme" olup sıranın başına geçmez; YENİ karta döner ve önem sırasındaki yerinde bekler.
let _rvk=null;function lxRevKeys(){const L=D.revlog||[];if(!_rvk||_rvk.L!==L||_rvk.n!==L.length){const S=new Set();for(const e of L)if(e&&e.k)S.add(e.k);_rvk={L,n:L.length,S}}return _rvk.S}
function lxNeverAsked(w,s){if(s.mn)return true;if(s.lapses>0||(s.reps||0)>1||isAnkiNew(w))return false;const k=w.of&&w.sn?w.of+'#'+w.sn:(w.l?w.l+':'+String(w.w||'').toLowerCase():''),o=k&&D.words[k];return!!o&&(o===w||o.sc===s)&&!lxRevKeys().has(k)}
// v1170 (A29, Pilot 29.12: "Evet"): derste elle seviye verilmiş ama Lexi'de hiç sorulmamış kart tekrar gibi öne geçmez; YENİ kart sırasında (sıklık, günde 20) bekler.
// Seviyesi (lv, sc) olduğu gibi kalır; ilk cevapta takvim o seviyeden hesaplanır. Anlam kartında kelimenin kendisi sorulmuşsa sorulmuş sayılır.
function lxWait(x){const w=x[1],s=x[2];return s.t===2&&(s.mn===1||(s.reps||0)<=1&&!(s.lapses>0)&&!isAnkiNew(w)&&!lxRevKeys().has(x[0])&&!(w.of&&lxRevKeys().has(w.of)))}
function lxScNew(s){const pos=s.pos||Date.now();for(const f of Object.keys(s))delete s[f];Object.assign(s,{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,step:0,pos});_nq=null;window.NPV=(window.NPV||0)+1;return s}
function lxLrnRepair(){let n=0;const R=lxRevKeys();for(const[k,w]of Object.entries(D.words)){const s=w&&w.s==1&&w.sc;if(s&&s.t===3&&!(s.lapses>0)&&(s.reps||0)<=1&&!isAnkiNew(w)&&!R.has(k)){lxScNew(s);syncLv(w);n++}}return n}
function setLevel(w,lvl){w.stAt=Date.now();/* v821: son çalışma/seviye anı (iki cihaz çakışırsa en yenisi geçerli) */if(lvl>=5){w.s=2;return}if(w.s===2&&w.susp)w.susp=false;/* v858: 'bildim' kartı askıya alır; seviyesi yeniden düşürülen kelime Anki moduna geri döner */if(w.s!==1&&!w.of)w.addAt=Date.now();w.s=1;const s=sc(w),now=Date.now();
 if(!w.of){if(lvl===1){if(s.t===2){if(lxNeverAsked(w,s))lxScNew(s);else{s.t=3;s.step=0;s.due=now;s.lr=now}}}
  else if(lvFromSc(s)!==lvl){const iv={2:3,3:10,4:30}[lvl];if(s.t===0||s.mn)s.mn=1;s.t=2;s.ivl=iv;s.fac=s.fac||2500;s.due=dayStart(now)+iv*DAY;s.lr=now;s.reps=Math.max(1,s.reps||0);if(s.stab!=null||conf().fsrs){s.stab=iv;s.diff=s.diff||5}}}
 w.lv=w.of?lvl:lvFromSc(s)}
// kartlar ve desteler
function dkParse(deck){if(deck&&deck.startsWith('@L:')){const [lg,dn]=deck.slice(3).split('|');return{lg,dn:dn||''}}return{lg:'',dn:deck||''}}
function dkLabel(d){const x=dkParse(d);if(x.lg&&!x.dn)return x.lg==='all'?'📚 Tüm kelimeler':(FLAG[x.lg]||'')+' '+(LNAME[x.lg]||x.lg);return(x.dn||d).split('::').pop()}
function cards(deck,incl){return memo('cards|'+deck+'|'+(incl?1:0)+'|'+dayStart(),()=>cardsRaw(deck,incl)).slice()}
function cardsRaw(deck,incl){const bd=dayStart(),x=dkParse(deck),dn=x.dn,lg=x.lg&&x.lg!=='all'?x.lg+':':'';const sn=conf().senseCards;if(sn&&!conf().imgfix509){try{senseImgFix()}catch(e){}}/* v888: aynı süzgeç, ara diziler olmadan */const out=[],W=D.words,ps=D.adPaused,nolg=!(x.lg&&x.lg!=='all');
 /* v923: dil destesi (alt deste adı yok) istenince sözlük dil başına bir kez değil, TEK geçişte dillere ayrılır; deste listesi üç dil için üç tam tarama yapıyordu. Süzgeç ve sıra aynı. */
 if(!nolg&&!dn){const B=memo('cardsB|'+(incl?1:0)+'|'+bd+'|'+(sn?1:0),()=>{const m=new Map();for(const k in W){const w=W[k];if(w&&w.s==1&&(sn?(!w.of||w.sn)&&!w.spl:!w.of)&&(incl||(!w.susp&&w.bury!==bd))){const i=k.indexOf(':'),g=i<0?'':k.slice(0,i);let a=m.get(g);if(!a){a=[];m.set(g,a)}a.push(k)}}return m}),a=B.get(x.lg)||[];for(const k of a){const w=W[k];if(w&&w.s==1&&(sn?(!w.of||w.sn)&&!w.spl:!w.of)&&(incl||(!w.susp&&w.bury!==bd)))out.push([k,w,sc(w)])}/* saklanan listeden okurken süzgeç yeniden sorulur: arada gömülen/askıya alınan kart sızmaz */return out}
 for(const k in W){const w=W[k];if(w.s==1&&(sn?(!w.of||w.sn)&&!w.spl:!w.of)&&(incl||(!w.susp&&w.bury!==bd))&&(!lg||k.startsWith(lg))&&(!(ps&&nolg&&ps[k.split(':')[0]]))&&(!dn||(w.deck||'Kendi kelimelerim')===dn||(w.deck||'').startsWith(dn+'::')))out.push([k,w,sc(w)])}return out}
// v374: yeni kart kuyruğu — Anki'den gelenler kendi sırasıyla, Lexora'da eklenenler önem sırasıyla sona eklenir
const CEFRI={A1:0,A2:1,B1:2,B2:3,C1:4,C2:5};
function isAnkiNew(w){return!!(w.note&&w.note.cid)}
function newMinLv(){const c=conf();if(!c.nm1){c.nm1=1;c.newMinLv=1}return c.newMinLv==null?1:c.newMinLv}
function wCefr(w){const m=String(w.cefr||'')+' '+String(w.tags||'');let x=m.match(/\b([ABC][12])\b/);if(!x&&w.note&&w.note.f){const t=w.note.f.join(' ');x=t.match(/\b([ABC][12])\b/)}return x?CEFRI[x[1]]:3}
function wFreq(w){const t=String(w.tags||'');return/Siklik::3/.test(t)?3:/Siklik::2/.test(t)?2:/Siklik::1/.test(t)?1:2}
function wPhrase(k,w){const i=k.indexOf(':');return/\s/.test(i<0?'':k.slice(i+1))||/phrase|idiom|öbek|deyim/i.test(String(w.pos||''))}
function newScore(k,w){const seen=Array.isArray(w.seen)?w.seen.length:0;return wFreq(w)*100-wCefr(w)*10+(/YDS/.test(String(w.tags||''))?15:0)+(w.lv||1)*3+Math.min(seen,5)}
/* v466 kelime tam hazırlanmadan (anlam + örnek + ipucu notu) desteye girmez; Anki'den gelen kartlar zaten hazır */
function cardReady(w){if(isAnkiNew(w))return true;if(!(w.tr||w.en)||w.misq)return false;return typeof prepared==='function'?!!(prepared(w)&&(w.ex||w.note)):true}
let _npC=null;function newPool(cs){const mn=newMinLv(),key=cs.length+'|'+mn+'|'+dayStart()+'|'+(window.NPV||0)+'|'+(cs.length?cs[0][0]+cs[cs.length-1][0]:'');if(_npC&&_npC.key===key&&_npC.ref===(cs[0]&&cs[0][1]))return _npC.out.slice();const out=cs.filter(x=>(x[2].t===0||lxWait(x))&&(isAnkiNew(x[1])||((x[1].lv||1)>=mn&&cardReady(x[1]))));_npC={key,ref:cs[0]&&cs[0][1],out};return out.slice()}
// v570: Yeni kart sırası = ÖNEM DERECESİ. Önce kullanım sıklığı listesindeki sıra (fqRank), listede olmayanlar ⭐ önem yıldızına (Siklik::1-3 etiketi) göre; eşitlikte Anki sırası. v753: her 20 kartta en çok 3 öbek.
function lxStars(w){const m=String((w&&w.tags)||'').match(/Siklik::([123])/i);if(m)return+m[1];const s=String((w&&w.pos)||'').match(/⭐/g);return s?Math.min(3,s.length):0}
function lxImp(x){const l=x[0].split(':')[0],r=typeof fqRank==='function'?fqRank(l,x[1]):0;if(r>0)return r;const st=lxStars(x[1]);return 1e6+(3-st)*1e5}
const LX_NEW_BLOCK=20,LX_NEW_PHR=3,LX_NEW_SLOTS=[6,12,18];
function newOrdered(cs){const pool=newPool(cs),sc=new Map(pool.map(x=>[x[0],lxImp(x)+(x[1]&&x[1].cfx?0:5e7)]));// v585: Claude ile düzeltilmiş (hazır) kartlar önce, kendi içinde önem sırasıyla
 const all=pool.slice().sort((a,b)=>sc.get(a[0])-sc.get(b[0])||(isAnkiNew(b[1])-isAnkiNew(a[1]))||((a[2].pos||0)-(b[2].pos||0))||a[0].localeCompare(b[0]));
 // v753: her 20 yeni kartta EN ÇOK 3 öbek (LX_NEW_BLOCK/LX_NEW_PHR), araya dağıtılır (7., 13., 19. sıra); kalan 17 tek kelime önem sırasıyla (isim/fiil/sıfat karışık).
 // Tek kelime biterse boş yerler öbekle dolar; öbek biterse tek kelimeyle. Bütün diller aynı kural.
 const phC=new Map(),isPh=x=>{let v=phC.get(x[0]);if(v===undefined){v=wPhrase(x[0],x[1]);phC.set(x[0],v)}return v};/* v923: öbek sorusu kart başına bir kez (eskiden dört kez) */
 const mix=list=>{const S=list.filter(x=>!isPh(x)),P=list.filter(x=>isPh(x)),out=[];let i=0,j=0;
  while(i<S.length||j<P.length){for(let n=0;n<LX_NEW_BLOCK&&(i<S.length||j<P.length);n++){const slot=LX_NEW_SLOTS.includes(n);if(slot&&j<P.length)out.push(P[j++]);else if(i<S.length)out.push(S[i++]);else out.push(P[j++])}}
  return out};
 const R=all.filter(x=>x[1]&&x[1].cfx),U=all.filter(x=>!(x[1]&&x[1].cfx));return mix(R).concat(mix(U))}// v588: hazır kartlar kendi içinde karışır, hazır olmayanlar sona
let _nq=null;/* lxWordN index.html'de (tek tanım; buradaki ikinci kopya v921'da kaldırıldı, ötekini eziyordu) */
function newQueue(deck,cs){const key=deck+'|'+dayStart()+'|'+lxWordN()+'|'+newMinLv()+'|'+(typeof fqReady==='function'?lxLangs().map(l=>fqReady(l)?1:0).join(''):'');if(!_nq||_nq.key!==key)_nq={key,keys:newOrdered(cs).map(x=>x[0])};const pool=new Map(newPool(cs).map(x=>[x[0],x]));const out=[];for(const k of _nq.keys){const x=pool.get(k);if(x)out.push(x)}if(out.length<pool.size){_nq=null;return newOrdered(cs)}return out}
function counts(deck){const now=Date.now(),c=conf(),t=today(),eod=dayStart(now)+DAY,cs=cards(deck);
 return{n:Math.min(newPool(cs).length,newQuota(deck)),l:cs.filter(x=>(x[2].t===1||x[2].t===3)&&x[2].due<eod).length,r:Math.max(0,Math.min(cs.filter(x=>x[2].t===2&&revDue(x,deck,eod)&&!lxWait(x)).length,c.rev.perDay-revDone(deck)))}}

// v470: anlam başına kart — çok anlamlı kelime (AI hazırlığı: tr/en ' / ' ile ayrı, aiSenses[i].ex, imgs[i]) anlam kartlarına bölünür
const _snC=new Map();function senseNum(w){const t=w.tr;if(typeof t!=='string')return senseList(t).length;let n=_snC.get(t);if(n===undefined){n=senseList(t).length;if(_snC.size>200000)_snC.clear();_snC.set(t,n)}return n}
// A joined example stored in slot one must not become one child's sentence.
function lxJoinedExamples(w,n){
 const parts=v=>String(v||'').split(' / ').map(x=>x.trim());
 const ex=parts(w.ex),tr=parts(w.extr);
 if(n<2||ex.length!==n||tr.length!==n||[...ex,...tr].some(x=>!x||/^(?:x|❌|✗|null)$/i.test(x)))return null;
 const first=w.aiSenses?.[0];
 if(first&&(first.ex!==w.ex||first.tr!==w.extr))return null;
 return ex.map((s,i)=>({ex:s,extr:tr[i]}))
}
function senseParts(w){const sp=s=>senseList(s).map(x=>x.replace(/^\s*\d+[.)]\s*/,'').trim()).filter(Boolean),tr=sp(w.tr),n=tr.length;if(n<2)return null;const en=sp(w.en),S=w.aiSenses&&w.aiSenses.length===n?w.aiSenses:null;let ss=null;try{const x=typeof sentsOfW==='function'?sentsOfW(w):[];if(x.length&&x.length<=n)ss=x}catch(e){}
 const im=w.imgs||(w.img?[w.img]:[]),per=im.length===n,plain=h=>String(h||'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();
 const joined=lxJoinedExamples(w,n);
 return tr.map((t,i)=>({tr:t,en:en.length===n?en[i]:'',ex:joined&&(!S||!i||!S[i]?.ex)?joined[i].ex:S?(S[i].ex||''):ss&&ss[i]?ss[i].s:'',extr:joined&&(!S||!i||!S[i]?.ex)?joined[i].extr:(S&&S[i]&&S[i].tr)||(ss&&ss[i]?plain(ss[i].t):'')||(S&&i===0?plain(w.extr):''),imgs:per?[im[i]]:(im[i]?[im[i]]:[])}))}
// v489: eski anlam kartlarında eksik cümle çevirisini ana kelimeden bir kez doldurur
function senseBackfill(){if(conf().xtr489)return 0;conf().xtr489=1;let n=0;const done={};for(const[k,w]of Object.entries(D.words)){if(!w.sn||!w.of||w.extr)continue;const p=D.words[w.of];if(!p)continue;const P=done[w.of]||(done[w.of]=senseParts(p)||[]),x=P[w.sn-1];if(x&&x.extr&&(!w.ex||w.ex===x.ex)){w.extr=x.extr;n++}if(x&&x.ex&&!w.ex){w.ex=x.ex;n++}}if(n){DV++;save()}return n}
// v509: eski sürümlerde anlam kartlarına ana kelimenin TÜM resimleri kopyalanmıştı (resim sayısı anlam sayısına eşit değilse). Tek seferlik onarım: çocuk kartın resimleri ana kelimeyle aynıysa yalnız kendi anlamının resmi kalır. Ana kelime ve özel (elle değiştirilmiş) resimler değişmez.
function senseImgFix(){if(conf().imgfix509)return 0;conf().imgfix509=1;let n=0;const J=a=>JSON.stringify(a||[]);const done={};for(const[k,w]of Object.entries(D.words)){if(!w.sn||!w.of)continue;const p=D.words[w.of];if(!p)continue;const pi=p.imgs||(p.img?[p.img]:[]),ci=w.imgs||(w.img?[w.img]:[]);if(ci.length<2||J(ci)!==J(pi))continue;const P=done[w.of]||(done[w.of]=senseParts(p)||[]),x=P[w.sn-1];if(!x)continue;w.imgs=x.imgs.slice();w.img=x.imgs[0]||'';n++}if(n){DV++}save();return n}
function kidFix(){let n=0;const W=D.words;for(const k in W){const w=W[k];if(!w||!w.of)continue;const p=D.words[w.of];if(!p||!p.cfx||w.cfxH===p.cfx)continue;w.hint=p.hint;w.pos=p.pos;w.cefr=p.cefr;w.category=p.category;w.cfxH=p.cfx;n++}if(n){DV++;save()}return n}
let _ssDV=-1;function senseSyncLazy(){if(_ssDV===DV)return 0;const n=senseSync()+kidFix();_ssDV=DV;return n}
function senseSync(){if(!conf().senseCards)return 0;senseBackfill();let n=0;const W=D.words;for(const k in W){const w=W[k];if(!w||w.s!=1||w.of||w.sn)continue;const nn=senseNum(w);if(nn<2||w.spl===nn)continue;const P=senseParts(w);if(!P||w.spl===P.length)continue;const cp=o=>JSON.parse(JSON.stringify(o));P.forEach((p,i)=>{const ck=k+'#'+(i+1);if(D.words[ck])return;D.words[ck]={w:w.w,l:w.l,s:1,lv:w.lv||1,tr:p.tr,en:p.en,ex:p.ex,extr:p.extr||undefined,img:p.imgs[0]||'',imgs:p.imgs,deck:w.deck,pos:w.pos,ar:w.ar,hint:w.hint,tags:w.tags,addAt:w.addAt,of:k,sn:i+1,sc:cp(sc(w)),due:w.due,susp:w.susp||undefined};n++});w.spl=P.length}if(n){DV++;save()}return n}
function senseRoll(w){if(!w||!w.sn||!w.of)return;const p=D.words[w.of];if(!p)return;const ks=[];for(let n=1;n<=12;n++){const x=D.words[w.of+'#'+n];if(x&&x.of===w.of&&x.sn)ks.push([w.of+'#'+n,x])}if(!ks.length)return;if(ks.every(([k,x])=>x.s==2)){p.s=2;p.susp=true}else{const lv=Math.min(...ks.filter(([k,x])=>x.s==1).map(([k,x])=>x.lv||1));if(isFinite(lv))p.lv=lv}}
const _rk=new Map();function rkOf(k,w){const lg=k.split(':')[0];if(!fqReady(lg))return 1e9;let v=_rk.get(k+'|'+w.w);if(v===undefined){v=fqRank(lg,w)||1e9;_rk.set(k+'|'+w.w,v)}return v}
function minBy(a,f){let m=a[0];for(let i=1;i<a.length;i++)if(f(a[i],m)<0)m=a[i];return m}
function nextCard(deck){const now=Date.now(),c=conf(),t=today(),eod=dayStart(now)+DAY,cs=cards(deck),by=(a,b)=>a[2].due-b[2].due;
 const lrn=cs.filter(x=>x[2].t===1||x[2].t===3),rev=cs.filter(x=>x[2].t===2&&revDue(x,deck,eod)&&!lxWait(x)),rcmp=c.revFreq===false?(c.revRandom?((a,b)=>hsh(a[0]+t.k)-hsh(b[0]+t.k)):by):((a,b)=>rkOf(a[0],a[1])-rkOf(b[0],b[1])||hsh(a[0]+t.k)-hsh(b[0]+t.k)),nw=newQueue(deck,cs);
 const dR=revDone(deck),lgk=dkParse(deck).lg,dN=lgk&&lgk!=='all'?(t.nl[lgk]||0):t.n,revLeft=Math.min(rev.length,c.rev.perDay-dR),newLeft=Math.min(nw.length,newQuota(deck));
 const L0=lrn.length?minBy(lrn,by):null,R0=()=>minBy(rev,rcmp);
 if(L0&&L0[2].due<=now)return L0;
 if(revLeft>0&&newLeft>0)return newLeft*(Math.max(0,dR)+1)>revLeft*(dN+1)?nw[0]:R0();
 if(revLeft>0)return R0();if(newLeft>0)return nw[0];
 if(L0&&L0[2].due<=now+c.learnAhead*MIN)return L0;
 return null}
function hsh(x){let h=2166136261;for(let i=0;i<x.length;i++){h^=x.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function nextLearnAt(deck){const l=cards(deck).filter(x=>x[2].t===1||x[2].t===3).sort((a,b)=>a[2].due-b[2].due);return l.length&&l[0][2].due<dayStart()+DAY?l[0][2].due:0}
function deckList(lg){const names=new Set();for(const[k,w]of Object.entries(D.words))if(isCard(w)&&(!lg||k.startsWith(lg+':'))){const p=(w.deck||'Kendi kelimelerim').split('::');for(let i=1;i<=p.length;i++)names.add(p.slice(0,i).join('::'))}return[...names].sort((a,b)=>a.localeCompare(b,'tr'))}

// Anki şablonu
const BUILTIN={name:'Kelime Atölyesi',flds:['Kelime','Resim','Cümle','Türkçe','İngilizce','Etiketler'],
 qfmt:'<div class="vis">{{Resim}}</div><div class="sent">{{Cümle}}</div><div class="word">{{Kelime}}</div>',
 afmt:'{{FrontSide}}<hr id="answer"><div class="tr">{{Türkçe}}</div><div class="en">{{İngilizce}}</div><div class="tags">{{Etiketler}}</div>',
 css:'html,body{margin:0;padding:4px}.card{font-family:Arial,Helvetica,sans-serif;font-size:20px;line-height:1.5;text-align:center;color:#1f2a44;background:#fff}.vis img{display:block;width:100%;border-radius:18px;margin:0 auto 6px}.vis{display:grid;gap:6px}.sent{font-size:18px;margin:6px 4px}.sent b{color:#1f2a44}.word{font-size:34px;font-weight:700;margin:6px 0}hr#answer{border:0;border-top:1px solid #999;margin:10px 4px}.tr{font-size:24px;color:#0b7a4b;margin:6px 4px;white-space:pre-line}.en{font-size:19px;color:#2456a6;margin:6px 4px;white-space:pre-line}.tags{font-size:15px;color:#6b7280;margin:8px 4px}.hint{margin:14px 6px 4px;padding:10px 12px;border-radius:12px;font-size:17px;line-height:1.45;text-align:left;background:rgba(242,194,0,.15);border-left:4px solid #f2c200;color:#a07800}.hint b{display:block;font-size:13px;opacity:.8;margin-bottom:2px}'};
// v772: standart kart türü (mid 'builtin') D.models'ta HER ZAMAN bulunur. Eşitleme 'models' anahtarını tek parça değiştirince bu tanım kaybolabiliyor,
// o zaman denetçi (lxCardIssues) 15 bin kartın alanlarını okuyamayıp hepsini 'eksik' sayıyordu (kartlar tamdı). true döndürürse tanım yeniden kuruldu.
function lxModelsHeal(){try{if(typeof D==='undefined'||!D)return false;D.models=D.models||{};const m=D.models.builtin;if(m&&Array.isArray(m.flds)&&m.flds.length)return false;D.models.builtin={name:BUILTIN.name,flds:BUILTIN.flds.slice(),tmpls:[{name:'Kart 1',qfmt:BUILTIN.qfmt,afmt:BUILTIN.afmt}],css:BUILTIN.css};return true}catch(e){return false}}
const BUILTIN_B={...BUILTIN,qfmt:'<div class="vis">{{Resim}}</div><div class="word">{{Kelime}}</div>',afmt:'{{FrontSide}}<hr id="answer"><div class="sent">{{Cümle}}</div><div class="tr">{{Türkçe}}</div><div class="en">{{İngilizce}}</div><div class="tags">{{Etiketler}}</div>'};
function lxAutoSet(k,v){const c=conf();c[k]=!!v;if(k==='autoFW')c.ttsFront=!!v;if(k==='autoBS')c.ttsBack=!!v;save()}
function lxAutoAudioHtml(){const c=conf(),bs=c.autoBS!==undefined?c.autoBS:c.ttsBack!==false,L=[['autoSound','Kart sesini otomatik oynat',c.autoSound!==false],['autoFW','Ön yüz: kelime',c.autoFW!==false],['autoBW','Arka yüz: kelime',!!c.autoBW],['autoBS','Arka yüz: örnek cümle',bs],['autoBT','Arka yüz: Türkçe anlam',!!c.autoBT],['autoBE','Arka yüz: İngilizce anlam',!!c.autoBE]];
 return L.map(([k,t,on])=>`<label class="auto"><input type="checkbox" ${on?'checked':''} onchange="lxAutoSet('${k}',this.checked)"> ${t}</label>`).join('')}
function lxAutoAudioSheet(){closeSheet();const m=document.createElement('div');m.className='rmenu2';m.innerHTML=`<div class="mbg" onclick="closeSheet()"></div><div class="msh ad-set"><b>Otomatik ses</b><small>Seçtiklerin sırayla okunur: kelime, cümle, Türkçe, İngilizce.</small>${lxAutoAudioHtml()}<button onclick="lxTtsTest()">${lxIcon('speaker','solo')} Ses testi</button><div id="ttst" style="font-size:13px;white-space:pre-line;line-height:1.4"></div><button onclick="closeSheet()">Tamam</button></div>`;document.body.appendChild(m)}
// Ses testi: telefondaki ses motorunu dener, sonucu ekrana yazar (ekran görüntüsüyle sorun bulunur)
async function lxTtsTest(){const out=document.getElementById('ttst'),L=[];const w=x=>{L.push(x);if(out)out.textContent=L.join('\n')};
 try{if(!('speechSynthesis' in window)){w('Bu tarayıcıda sesli okuma yok.');return}let vs=speechSynthesis.getVoices();if(!vs.length){await new Promise(r=>setTimeout(r,800));vs=speechSynthesis.getVoices()}
  w('Sesler: '+vs.length+' · '+[...new Set(vs.map(v=>v.lang))].slice(0,12).join(', '));const c=conf();w('Otomatik ses: '+(c.autoSound!==false?'açık':'kapalı')+' · sıra: ön '+lxAutoSeq(c,false).join('+')+' / arka '+lxAutoSeq(c,true).join('+'));
  for(const [t,lg,rt] of [['This is a test.','en-US',1],['This is a test.','en-US',0.9],['Das ist ein Test.','de-DE',1]]){const v=pickVoice(lg);const r=await new Promise(res=>{let ok=0;const u=new SpeechSynthesisUtterance(t);u.lang=lg;u.rate=rt;if(v){u.voice=v;u.lang=v.lang||lg}u.onstart=()=>{ok=1};u.onend=()=>res(ok?'✅ okundu':'⚠️ bitti ama başlamadı');u.onerror=e=>res('❌ '+(e&&e.error||'hata'));try{speechSynthesis.cancel()}catch(e){}setTimeout(()=>{try{speechSynthesis.speak(u)}catch(e){res('❌ '+e.message)}},400);setTimeout(()=>res(ok?'⏳ sürüyor':'❌ 6 sn içinde başlamadı'),6000)});w(lg+' hız '+rt+' ('+(v?v.name:'varsayılan ses')+'): '+r)}
  try{const g=JSON.parse(localStorage.getItem('kelime-ttslog')||'[]').slice(0,4);if(g.length)w('Son hatalar: '+g.map(x=>x.err+' '+x.lang+(x.voice?' '+x.voice:'')).join(' | '))}catch(e){}
 }catch(e){w('Test hatası: '+e.message)}}
// v604: otomatik seslendirme parçaları (ön yüz: kelime; arka yüz: kelime, cümle, Türkçe, İngilizce) — sırayla çalınır
function lxAutoSeq(c,ans){if(!ans)return c.autoFW!==false?['word']:[];const bs=c.autoBS!==undefined?c.autoBS:c.ttsBack!==false;return [c.autoBW&&'word',bs&&'sent',c.autoBT&&'tr',c.autoBE&&'en'].filter(Boolean)}
// Almanca kartlardaki görünür '(çeviri)' bloğu, İngilizce kartlardaki gibi 🇹🇷 bayrağının arkasına alınır (yalnız gösterimde; kayıtlı not değişmez)
function lxFlagTr(h){return String(h||'').replace(/\s*<div class="strz">\(?([\s\S]*?)\)?<\/div>/g,(m,t)=>t.trim()?' <span '+TOG+'>🇹🇷</span><span style="display:none;font-size:16px;font-style:italic;opacity:.85;margin:2px 0 4px">'+t+'</span>':'')}
// v612: tüm dillerde kelime kartları tek standart şablonla çizilir (içe aktarılan destenin kendi şablonu kullanılmaz; not alanları aynen kalır)
function lxStdModel(m){return !!m&&Array.isArray(m.flds)&&['Kelime','Cümle','Türkçe'].every(n=>m.flds.includes(n))}
function fieldsOf(w){if(w.note&&D.models&&D.models[w.note.mid]){const m=D.models[w.note.mid],f={};m.flds.forEach((n,i)=>f[n]=w.note.f[i]||'');try{lxMergeMeans(f)}catch(e){}if(f['Cümle'])f['Cümle']=lxFlagTr(f['Cümle']);if(lxStdModel(m))return[w.sn&&conf().senseSentBack?BUILTIN_B:BUILTIN,f];return[m,f]}
 const m=w.sn&&conf().senseSentBack?BUILTIN_B:BUILTIN;
 const im=(w.imgs||(w.img?[w.img]:[])).map(s=>`<img src="${esc(s)}">`).join(''),f={Kelime:esc(w.w),Resim:im,Cümle:w.ex?`<div>${bold(w.ex,w.w)}${w.extr?` <span>🇹🇷</span><span>${esc(w.extr)}</span>`:''}</div>`:'',Türkçe:esc(w.tr||'').replace(/\n/g,'<br>'),İngilizce:esc(w.en||'').replace(/\n/g,'<br>'),Etiketler:esc(w.pos||'')+(w.ar?' · '+esc(w.ar):'')+(w.hint?`<div class="hint"><span style="display:block;font-size:13px;font-weight:bold;opacity:.8;margin-bottom:2px">💡 Hafıza ipucu</span>${hintFmt(w.hint)}</div>`:'')};
 m.flds.forEach(n=>{if(!(n in f))f[n]=''});try{lxMergeMeans(f)}catch(e){}return[m,f]}
// v563: her anlamın Türkçesinin hemen altına İngilizcesi (sözlükteki gibi). Satır sayıları eşitse iki alan iç içe geçirilir.
function lxLines(h){const t=document.createElement('div');t.innerHTML=h||'';const out=[];let cur=[];const flush=()=>{const s=cur.map(n=>n.nodeType===1?n.outerHTML:n.textContent).join('');if(s.replace(/<[^>]*>/g,'').trim())out.push(s);cur=[]};
 for(const n of [...t.childNodes]){if(n.nodeName==='BR'){flush();continue}if(n.nodeType===1&&/^(DIV|P|LI)$/.test(n.tagName)){flush();cur.push(n);flush();continue}cur.push(n)}flush();return out}
function lxMergeMeans(f){if(!f['Türkçe']||!f['İngilizce'])return;const T=lxLines(f['Türkçe']),E=lxLines(f['İngilizce']);if(T.length<2||T.length!==E.length)return;const wrap=(s,c)=>/^<(div|p)\b/i.test(s)?s:`<div class="${c}">${s}</div>`;const col=s=>{const m=String(s).match(/color:\s*([^;"']+)/i);return m?m[1].trim():''},nn=s=>String(s).replace(/(^|>)(\s*)\d+[.)]\s*/,'$1$2');f['Türkçe']=T.map((s,i)=>{const c=col(s)||col(E[i]),e=nn(E[i]).replace(/<(div|p)\b[^>]*>([\s\S]*)<\/\1>/i,'$2');return wrap(s,'tr1')+`<div class="en1"${c?` style="color:${c}"`:''}>${e}</div>`}).join('');f['İngilizce']=''}

function tmpl(t,f,front){const val=n=>{n=n.trim();const p=n.split(':'),name=p.pop();if(name==='FrontSide')return front||'';let v=f[name]!=null?f[name]:'';if(p.includes('text'))v=v.replace(/<[^>]*>/g,'');const tt=p.find(x=>/^tts\b/.test(x));if(tt){const sp=(tt.match(/speed=([\d.]+)/)||[])[1]||'1',lg=(tt.split(/\s+/)[1]||'en_US').replace('_','-'),txt=String(v).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();return txt?`<button class="ttsb" data-lang="${lg}" data-rate="${sp}" data-t="${esc(txt)}">${lxIcon('speaker','solo')}</button>`:''}if(p.some(x=>/^(type|cloze|hint)/.test(x)))return'';return v};
 for(let i=0;i<5;i++)t=t.replace(/{{#([^}]+)}}([\s\S]*?){{\/\1}}/g,(m,n,b)=>String(val(n)).replace(/<[^>]*>/g,'').trim()||/<img/.test(val(n))?b:'').replace(/{{\^([^}]+)}}([\s\S]*?){{\/\1}}/g,(m,n,b)=>String(val(n)).trim()?'':b);
 return t.replace(/{{(?![#\/^!])([^}]+)}}/g,(m,n)=>val(n)).replace(/\[sound:([^\]]+)\]/g,(m,n)=>`<button class="snd" data-snd="${esc(n)}">${lxIcon('speaker','solo')}</button>`)}
const dataUrls={};
async function imgData(k){if(dataUrls[k])return dataUrls[k];const b=await getImg(k).catch(()=>null);if(!b)return'';return dataUrls[k]=await new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>ok('');r.readAsDataURL(b)})}
const plain=t=>String(t||'').replace(/<[^>]*>/g,' ').replace(/[^\p{L}\p{N}\s'’,.;:!?()-]/gu,' ').replace(/\s+/g,' ').trim();
// v483: kural — ön yüz: resim → resmin altında örnek cümle → kelime; arka yüz: çeviriler. Şablon farklıysa sırayı düzeltir.
function normFront(q,a){const F=n=>`\\{\\{(?:[^}:]*:)*${n}\\}\\}`,W=n=>new RegExp(`(<(div|p|span)\\b[^>]*>\\s*${F(n)}\\s*</\\2>)`),B=n=>new RegExp(F(n));
 const sw=(s,x,y)=>{const i=s.indexOf(x),j=s.indexOf(y);if(i<0||j<0||i>=j)return s;return s.slice(0,i)+y+s.slice(i+x.length,j)+x+s.slice(j+y.length)};
 let hq=q,ha=a;const sM=hq.match(W('Cümle')),iM=hq.match(W('Resim'));
 if(sM&&iM)hq=sw(hq,sM[1],iM[1]);else if(!sM&&!iM){const s2=hq.match(B('Cümle')),i2=hq.match(B('Resim'));if(s2&&i2)hq=sw(hq,s2[0],i2[0])}
 if(!B('Cümle').test(hq)&&B('Resim').test(hq)&&B('Cümle').test(ha)){const aM=ha.match(W('Cümle'));const chunk=aM?aM[1]:'<div class="sent">{{Cümle}}</div>';const im=hq.match(W('Resim'))||hq.match(B('Resim'));const at=im?hq.indexOf(im[0])+im[0].length:hq.length;hq=hq.slice(0,at)+chunk+hq.slice(at);if(aM)ha=ha.replace(aM[1],'')}
 return[hq,ha]}
// v491: çok resimli kartta resimler ve cümleler eşleşir (kelime paneliyle aynı kural): ilk min(resim,cümle) cümle kendi resminin altında, fazla cümleler altta numaralı.
function pairField(w){if(w.sn)return null;const im=w.imgs||(w.img?[w.img]:[]);if(im.length<2)return null;let ss=[];try{ss=sentsOfW(w);if(typeof lxSentTrFill==='function')ss=lxSentTrFill(w,ss)}catch(e){}if(ss.length<2)return null;if(w.note&&im.length===ss.length&&!lxStdModel(D.models&&D.models[w.note.mid]))return null;// v617: standart şablonda çok anlamlı kart her zaman yan yana numaralı düzenle
 const m=Math.min(im.length,ss.length),word=w.w||'',L=(()=>{try{return cardLang(w)}catch(e){return'en'}})(),cap=(x,i,num)=>`<div class="vs-cap pcap">${num?`<b class="pcn">${i+1}.</b> `:''}${x.t?lxStdSent(bold(x.s,word)+' <span>🇹🇷</span><span>'+(typeof lxTrHl==='function'?lxTrHl(x.t,x.h,w,i,ss.length):(x.h?x.t:esc(x.t)))+'</span>',L,''):bold(x.s,word)}</div>`;
 return`<div class="pp${im.length%2?' odd':''}">${im.map((src,i)=>`<div class="pr"><span class="pn">${i+1}.</span><img src="${esc(src)}">${i<m?cap(ss[i],i,false):''}</div>`).join('')}</div>${ss.length>m?`<div class="pprest">${ss.slice(m).map((x,j)=>cap(x,m+j,true)).join('')}</div>`:''}`}
// v613: cümle/çeviri düzeni kart HTML'i üretilirken kurulur (kart içi betiğe bağlı değil):
// cümle sonunda dilin bayrağı, çeviri gizli (.lxtr, sabit CSS) ve sonunda 🇹🇷; dokununca açılır/kapanır.
const LX_TRF='🇹🇷',LX_LF=lxLangMap('f');
/* v1151 (K6, Pilot 28.12 18:33): cümle satırının içindeki hoparlör çeviriyi açmaz, sesi okur; çeviriyi bayrak ya da cümlenin kendisi açar */const LX_TOGJS="if(event.target.closest('button,.ttsb,.snd'))return;var p=this.closest('.lxs')||this.parentNode,t=p&&p.querySelector('.lxtr');if(t){t.classList.toggle('on');event.stopPropagation()}";
function lxStdSent(h,l,extr,w){if(!h||!String(h).trim())return h;const d=new DOMParser().parseFromString('<div id="r">'+lxFlagTr(h)+'</div>','text/html').getElementById('r');if(!d)return h;
 const skip=n=>{while(n&&((n.nodeType===3&&!n.textContent.trim())||(n.nodeType===1&&n.classList.contains('ttsb'))))n=n.nextSibling;return n};
 const NF=[...d.querySelectorAll('span')].filter(f=>f.textContent.trim()===LX_TRF).length;
 let found=0;[...d.querySelectorAll('span')].forEach(f=>{if(f.textContent.trim()!==LX_TRF||f.closest('.lxtr,.vs-tr'))return;let n=skip(f.nextSibling);
  if(n&&n.nodeType===3){const sp=d.ownerDocument.createElement('span');let x=n;while(x&&(x.nodeType===3||(x.nodeType===1&&!/^(BUTTON|DIV|P|BR)$/.test(x.tagName)))){const nx=x.nextSibling;sp.appendChild(x);x=nx}sp.innerHTML=sp.innerHTML.replace(/^\s*\(/,'').replace(/\)\s*$/,'');f.after(sp);n=sp}
  if(!n||n.nodeType!==1||!/^(SPAN|DIV)$/.test(n.tagName)||!n.textContent.trim()){if(!extr)return;n=d.ownerDocument.createElement('span');n.textContent=String(extr).split(/\s+\/\s+/)[0];f.after(n)}
  /* v869: çeviride karşılık kalın değilse burada kalınlaşır (kayıt değişmez) */try{if(w&&typeof lxTrHl==='function'&&!n.querySelector('b,strong')&&!n.children.length){const tx=n.textContent.replace(LX_TRF,'').trim();if(tx)n.innerHTML=lxTrHl(tx,false,w,found,NF)}else if(w&&typeof lxTrHl==='function'&&n.children.length&&[...n.children].every(x=>/^(B|STRONG)$/.test(x.tagName)&&!x.children.length))n.innerHTML=lxTrHl(n.innerHTML,true,w,found,NF)/* v881: yarım kalın bütün karşılığa genişler */}catch(e){}
  for(const a of [...f.attributes])f.removeAttribute(a.name);f.className='lxflag';f.textContent=LX_LF[l]||LX_LF.en;f.setAttribute('onclick',LX_TOGJS);
  n.removeAttribute('style');n.className='lxtr';n.setAttribute('onclick',LX_TOGJS);if(!n.textContent.includes(LX_TRF))n.append(' '+LX_TRF);found++});
 return `<div class="lxs" onclick="${LX_TOGJS.replace(/"/g,'&quot;')}">${d.innerHTML}</div>`}
// v616: artikelli dillerde (şimdilik Almanca) isim kartının başlığına artikel eklenir. Kaynak sırası: kelime alanı → kartın biçim alanı (w.ar) → art-<dil>.txt.
// Yeni artikelli dil eklemek için LX_ART_RE'ye bir satır ve art-<dil>.txt dosyası yeter.
const LX_ART_RE={de:/^(der|die|das)\s/i},LX_ART={};
function lxArtLoad(l){if(!LX_ART_RE[l])return Promise.resolve();const e=LX_ART[l];if(e&&(e.m||e.p))return e.p||Promise.resolve();const o=LX_ART[l]={m:null,p:null};
 o.p=fetch('art-'+l+'.txt').then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{const m=new Map();for(const x of t.split('\n')){if(!x||x[0]==='#')continue;const i=x.indexOf('\t');if(i>0)m.set(x.slice(0,i),x.slice(i+1))}o.m=m;o.p=null}).catch(()=>{o.p=null;o.m=null;delete LX_ART[l]});return o.p}
// açılışta artikel dosyası yüklenir: çalışma modlarının ilk ekranında da artikel görünür
setTimeout(function lxArtPre(){try{if(!window.booted||!D||!D.words)return setTimeout(lxArtPre,1500);const ks=Object.keys(D.words);Object.keys(LX_ART_RE).forEach(l=>{if(ks.some(k=>k.startsWith(l+':')))lxArtLoad(l)})}catch(e){}},1500);
function lxArticle(l,w){const re=LX_ART_RE[l];if(!re||!w)return'';if(String(w.ar||'').trim()==='-')return'';const ar=String(w.ar||'').replace(/<[^>]*>/g,' ').trim(),ma=ar.match(re);if(ma)return ma[1].toLowerCase();
 const m=LX_ART[l]&&LX_ART[l].m;if(!m)return'';const raw=String(w.w||'').trim();if(!raw||/\s/.test(raw))return'';const C=raw[0].toUpperCase()+raw.slice(1);
 let a=m.get(raw)||m.get(C);if(!a)for(let i=1;i<C.length-2;i++){const t=C[i].toUpperCase()+C.slice(i+1);if(t.length>=3&&m.has(t)){a=m.get(t);break}}
 if(!a)return'';return a.replace('*','')}
function lxIsNoun(l,w,tags){const t=String(tags||'')+' '+String(w.pos||'');if(/\b(Nomen|Substantiv|Noun|isim)\b/i.test(t))return true;if(/\b(Verb|Adjektiv|Adjective|Adverb|Präposition|Pronomen|Konjunktion|Eigenname|Name|Proper|Ausdruck|Phrase|Abkürzung|Kürzel|Interjektion|Numeral|Zahlwort|Partikel|Artikel)\b/i.test(t))return false;return l==='de'&&/^[A-ZÄÖÜ]/.test(String(w.w||''))}
// Çalışma modlarında (Öğren/Test/Eşleştir) kelime başlığı: kartla aynı artikel kuralı
function lxHW(w){try{if(!w)return'';const l=w.l||(typeof lang==='function'?lang():'en');if(LX_ART_RE[l]&&!LX_ART[l])lxArtLoad(l);return lxHead(l,w,esc(w.w),'')}catch(e){return esc(w&&w.w||'')}}
function lxHead(l,w,html,tags){const re=LX_ART_RE[l];if(!re)return html;const plain=String(html||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').trim();if(!plain||re.test(plain)||!lxIsNoun(l,w,tags))return html;const a=lxArticle(l,w);return a?a+' '+html:html}
// v1106 (kılavuz A28): ayar açıksa arka yüzde Türkçesi (altında İngilizcesi) ön yüzdeki kelimenin yerine geçer; kelime çizginin altına iner. Yalnız gösterim.
function lxBackSwap(h){try{const d=new DOMParser().parseFromString('<div id="r">'+h+'</div>','text/html').getElementById('r'),wd=d&&d.querySelector('.word,.term'),tr=d&&d.querySelector('.tr'),hr=d&&d.querySelector('hr#answer');if(!wd||!tr||!hr||!tr.textContent.trim()||!(wd.compareDocumentPosition(hr)&4)||!(hr.compareDocumentPosition(tr)&4))return h;
 const en=d.querySelector('.en'),mk=d.ownerDocument.createElement('i');tr.before(mk);wd.before(tr);if(en&&en.textContent.trim())tr.after(en);mk.replaceWith(wd);tr.classList.add('trup');return d.innerHTML}catch(e){return h}}
async function cardHtml(w,ans,large=false,nofit=false){const[m,f]=fieldsOf(w);try{const cl=cardLang(w);if(LX_ART_RE[cl]){await lxArtLoad(cl);if(f['Kelime'])f['Kelime']=lxHead(cl,w,f['Kelime'],f['Etiketler'])}}catch(e){}try{if(f['Cümle'])f['Cümle']=lxStdSent(f['Cümle'],cardLang(w),w.extr,w)}catch(e){}{const pf=pairField(w);if(pf){f.Resim=pf;f.Cümle=''}}const tp=(m.tmpls?m.tmpls[w.note&&w.note.ord||0]:m)||m;const nf=(w.sn&&conf().senseSentBack)?[tp.qfmt,tp.afmt]:normFront(tp.qfmt||'',tp.afmt||'');const ip=conf().imgPos||'both',qNo=tmpl(nf[0],{...f,Resim:''});let q=ip==='back'?qNo:tmpl(nf[0],f),h;
 if(ip==='both')h=ans?tmpl(nf[1],f,q):q;else if(ip==='front')h=ans?tmpl(nf[1],f,qNo):q;else h=ans?tmpl(nf[1],f,tmpl(nf[0],f)):q;
 const swp=ans&&conf().backTr!==false;/* v1108: ilk hâli açık */if(swp)h=lxBackSwap(h);
 const names=[...new Set([...h.matchAll(/<img[^>]+src=["']([^"']+)["']/g)].map(x=>x[1]))];
 for(const n of names){if(/^(data:|https?:|blob:)/.test(n))continue;const u=await imgData(n);h=h.split(`"${n}"`).join(`"${u}"`).split(`'${n}'`).join(`'${u}'`)}
 const snds=[...new Set([...h.matchAll(/data-snd="([^"]+)"/g)].map(x=>x[1]))];for(const n of snds){const u=await imgData(n.replace(/&amp;/g,'&'));h=h.split(`data-snd="${n}"`).join(u?`data-src="${u}"`:'disabled')}
 const c=conf(),soundOn=c.autoSound!==false,seq=soundOn?lxAutoSeq(c,ans):[],auto=seq.length?` data-seq="${seq.join(',')}"`:'';
 const rootStyle=getComputedStyle(document.documentElement),bodyStyle=getComputedStyle(document.body);
 const themeVar=n=>rootStyle.getPropertyValue(n).trim()||bodyStyle.getPropertyValue(n).trim();
 const bg=themeVar('--bg')||'#15181d',fg=themeVar('--fg')||'#e9ecf0',ac=themeVar('--ac')||'#26c2c5';
 const scheme=rootStyle.colorScheme||'dark';
 const snC=w.sn?themeVar('--m'+((w.sn-1)%5)):'',senseCss=snC?`.word,.word *,.sent b,.tr,.tr *,.en,.en *{color:${snC}!important}.en{opacity:.9}`:'';
 const spokenLang=lxLangTts(cardLang(w));
 const pairCss=senseCss+'.tr .en1{font-size:18px;font-weight:400;margin:4px 0 10px;line-height:1.3;opacity:.9}.tr .tr1{margin-top:6px;font-weight:700;font-size:24px;line-height:1.3}.pp{display:grid!important;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 4px}.pp.odd .pr:last-child{grid-column:1/-1;width:50%;justify-self:center}.pr{position:relative;min-width:0}.pr img{display:block;width:100%!important;height:auto;border-radius:14px;margin:0 auto 2px!important}.pn{position:absolute;left:6px;top:6px;background:rgba(0,0,0,.62);color:#fff;border-radius:8px;padding:0 8px;font-weight:700;font-size:16px;line-height:26px}.pcap{font-size:18px;line-height:1.4;margin:4px 2px}.pprest .pcap{margin:8px 4px}.pcn{opacity:.75}',cardTheme=pairCss+':root{color-scheme:'+scheme+';--lex-fg:'+fg+'}html,body{background:'+bg+'!important;color:'+fg+'!important}body.card,#qa{color:'+fg+'!important}.snd,.ttsb{background:color-mix(in srgb,'+ac+' 16%,transparent)!important;color:'+fg+'!important}.inline-audio{color:'+ac+'!important}';
 const studyStyle=large?'html body.study-large #qa .vocab-visual,html body.study-large #qa .vis{width:100%!important;max-width:none!important}html body.study-large #qa .vocab-visual img,html body.study-large #qa .vis img{display:block!important;width:auto!important;max-width:100%!important;height:auto!important;max-height:min(62vh,680px)!important;object-fit:contain!important;margin:0 auto!important;border-radius:16px!important}':'';
 return`<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${m.css||''}</style><style>html,body{overscroll-behavior:none!important}html body img{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-user-drag:none}html body /* v875 (Pilot): kart resimleri her şablonda hafif yuvarlak köşeli; kutu resmin kendisi kadar (yoksa köşe resmin dışında kalıp görünmüyordu) */img{border-radius:16px!important}.lxtr{display:none!important;font-size:16px!important;font-style:italic!important;opacity:.85;margin:4px 0!important}html body .lxtr.on{display:block!important}html body .lxflag{cursor:pointer;padding:0 4px;white-space:nowrap;display:inline!important}</style></head><body class="card card${(w.note&&w.note.ord||0)+1} mobile android${large?' study-large':''}"${auto}><style>.snd,.ttsb{border:0;background:#0f6b5518;border-radius:50%;width:38px;height:38px;font-size:18px;margin:2px;cursor:pointer}html body .inline-audio{display:inline-flex!important;vertical-align:middle;align-items:center;justify-content:center;width:44px!important;height:44px!important;min-width:44px!important;padding:0!important;margin:0 0 0 2px!important;border:0!important;border-radius:8px!important;background:transparent!important;cursor:pointer;line-height:1!important}html body .inline-audio svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}html body .audio-meaning-line{display:block}html body .vs-cap .vs-tr{display:none!important}html body .vs-cap.trshow .vs-tr{display:block!important}html body .vs-cap{cursor:pointer}${cardTheme}${studyStyle}/* v1074 (kılavuz O46): telefon yatayken kart sıkışır, anlam ilk bakışta görünür */@media(max-height:260px){#qa{padding-top:2px!important}html body .inline-audio{height:34px!important;min-height:0!important}html body .word{font-size:26px!important;margin:2px 0!important}hr{margin:4px!important}html body .tr{margin:2px 4px!important}html body .sent{margin:2px 4px!important}}</style><div id="qa">${h}</div><script>${ans?"addEventListener('load',function(){if(innerHeight>260&&!document.querySelector('.trup'))return;var t=document.querySelector('.tr'),r=t&&t.getBoundingClientRect();if(r&&r.bottom>innerHeight)scrollTo(0,scrollY+Math.min(r.top-4,r.bottom-innerHeight+6))});":''}(function(){
var spokenLang=${JSON.stringify(spokenLang)};
function audioText(el){var copy=el.cloneNode(true);[].forEach.call(copy.querySelectorAll('.vs-tr,.lxtr,.inline-audio,.ttsb,.snd,[style*="display:none"],[style*="display: none"]'),function(x){x.remove()});return copy.textContent.replace(/(\\ud83c[\\udde6-\\uddff]){2}/g,'').replace(/\\s+/g,' ').trim()}
function audioButton(el,lang,label,auto){var t=audioText(el);if(!t)return;var b=document.createElement('button');b.type='button';b.className='ttsb inline-audio'+(auto?' kauto':'');b.setAttribute('aria-label',label+' seslendir');b.title=label+' seslendir';b.dataset.t=t;b.dataset.lang=lang;b.dataset.rate='0.9';b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/></svg>';el.appendChild(b)}
function meaningAudio(box,lang,label){if(!box)return;var blocks=[].filter.call(box.children,function(e){return /^(DIV|P|LI)$/.test(e.tagName)&&audioText(e)});if(blocks.length){blocks.forEach(function(e){var en=e.classList.contains('en1')||(e.querySelector&&0);audioButton(e,en?'en-US':lang,en?'İngilizce anlam':label,false)});return}var nodes=[].slice.call(box.childNodes),parts=[],part=[];nodes.forEach(function(n){if(n.nodeName==='BR'){if(part.length)parts.push(part);part=[];n.remove()}else part.push(n)});if(part.length)parts.push(part);if(parts.length>1){parts.forEach(function(ns){var line=document.createElement('span');line.className='audio-meaning-line';ns[0].before(line);ns.forEach(function(n){line.appendChild(n)});audioButton(line,lang,label,false)})}else audioButton(box,lang,label,false)}
function inlineAudio(){[].forEach.call(document.querySelectorAll('#qa .ttsb'),function(b){b.remove()});var caps=[].slice.call(document.querySelectorAll('#qa .vs-cap'));if(!caps.length)caps=[].slice.call(document.querySelectorAll('#qa .sent'));caps.forEach(function(el,i){var lines=el.classList.contains('sent')?[].filter.call(el.children,function(c){return /^(DIV|P)$/.test(c.tagName)&&audioText(c)}):[];(lines.length?lines:[el]).forEach(function(line,j){audioButton(line,spokenLang,'Cümle',i===0&&j===0)})});[].forEach.call(document.querySelectorAll('#qa .term,#qa .word'),function(el){audioButton(el,spokenLang,'Kelime',false)});if(document.getElementById('answer')){[].forEach.call(document.querySelectorAll('#qa .tr'),function(el){meaningAudio(el,'tr-TR','Türkçe anlam')});[].forEach.call(document.querySelectorAll('#qa .en'),function(el){meaningAudio(el,'en-US','İngilizce anlam')})}[].forEach.call(document.querySelectorAll('#qa .snd'),function(b){b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/></svg>';b.classList.add('inline-audio');b.setAttribute('aria-label','Ses kaydını oynat')})}
addEventListener('load',inlineAudio);
var LF=${JSON.stringify(lxLangFlag(cardLang(w))||'\ud83c\uddec\ud83c\udde7')},TRF='\ud83c\uddf9\ud83c\uddf7';
var XTR=${JSON.stringify(String(w.extr||'').split(/\s+\/\s+/)[0]).replace(/</g,'\\u003c')};
(function(){var st=document.createElement('style');st.textContent='html body .lxtr{display:none!important;font-size:16px!important;font-style:italic!important;opacity:.85;margin:4px 0 4px!important}html body .lxtr.on{display:block!important}html body .lxflag{cursor:pointer;padding:0 4px;white-space:nowrap;display:inline!important}';document.head.appendChild(st)})();
function lxSkip(n){while(n&&((n.nodeType===3&&!n.textContent.trim())||(n.nodeType===1&&n.classList.contains('ttsb'))))n=n.nextSibling;return n}
function lxMark(f,n){f.textContent=LF;f.classList.add('lxflag');f.removeAttribute('onclick');n.classList.add('lxtr');n.style.removeProperty('display');if(n.textContent.indexOf(TRF)<0)n.appendChild(document.createTextNode(' '+TRF))}
function lxNorm(){[].forEach.call(document.body.querySelectorAll('span'),function(f){if(f.classList.contains('lxflag')||f.textContent.trim()!==TRF||f.closest('.vs-tr,.lxtr'))return;var n=lxSkip(f.nextSibling);if(n&&n.nodeType===3){var sp=document.createElement('span'),x=n;while(x&&(x.nodeType===3||(x.nodeType===1&&!/^(BUTTON|DIV|P|BR)$/.test(x.tagName)&&!x.classList.contains('ttsb')))){var nx=x.nextSibling;sp.appendChild(x);x=nx}sp.innerHTML=sp.innerHTML.replace(/^\s*\(|\)\s*$/g,'');f.after(sp);n=sp}if(!n||n.nodeType!==1||!/^(SPAN|DIV)$/.test(n.tagName)||!n.textContent.trim()){if(!XTR)return;var c=document.createElement('span');c.textContent=XTR;f.after(c);n=c}lxMark(f,n)})}
try{lxNorm()}catch(x){}addEventListener('load',function(){try{lxNorm()}catch(x){}});
document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var f=t.closest('.lxflag'),lt=t.closest('.lxtr');if(!f&&lt){f=lt.previousElementSibling;while(f&&!f.classList.contains('lxflag'))f=f.previousElementSibling}if(!f){if(t.closest('button,a,input,select,textarea,.ttsb,.snd'))return;f=[].slice.call(document.body.querySelectorAll('.lxflag')).filter(function(x){return x.parentElement&&x.parentElement.contains(t)})[0]}if(!f)return;var n=f.nextElementSibling;while(n&&!n.classList.contains('lxtr'))n=n.nextElementSibling;if(!n)return;e.stopImmediatePropagation();e.preventDefault();n.classList.toggle('on');later()},true);
function tap(e){var b=e.target.closest(".snd,.ttsb");if(b){play(b);return}var cp=e.target.closest(".vs-cap");if(cp&&cp.querySelector(".vs-tr")){cp.classList.toggle("trshow");later();return}if(e.target.closest("[onclick],a,button,input,summary,select,textarea"))return;parent.postMessage({ktap:1},"*")}
var au=new Audio();${lxSpeakClean.toString()}
function play(b){try{speechSynthesis.cancel()}catch(x){}au.pause();if(b.dataset.src){au.src=b.dataset.src;au.play().catch(function(){})}else if(b.dataset.t){try{var u=new SpeechSynthesisUtterance(lxSpeakClean(b.dataset.t));u.lang=b.dataset.lang;u.rate=+b.dataset.rate||1;setTimeout(function(){speechSynthesis.speak(u)},250)}catch(x){}}}
function ask(b){var d=b.dataset;parent.postMessage({ksound:1,kplay:{t:d.t||"",lang:d.lang||"",rate:+d.rate||1,src:d.src||""}},"*")}
function autoplay(){var seq=(document.body.getAttribute("data-seq")||"").split(",").filter(Boolean);if(!seq.length)return;var q=[],pick=function(b){var d=b.dataset;q.push({t:d.t||"",lang:d.lang||"",rate:+d.rate||1,src:d.src||""})};seq.forEach(function(p){var bs=[];if(p==="word")bs=[].slice.call(document.querySelectorAll("#qa .word .ttsb,#qa .term .ttsb")).slice(0,1);else if(p==="sent"){var k=document.querySelector(".kauto")||document.querySelector(".snd[data-src]");if(k)bs=[k]}else if(p==="tr")bs=[].slice.call(document.querySelectorAll("#qa .tr .ttsb"));else if(p==="en")bs=[].slice.call(document.querySelectorAll("#qa .en .ttsb"));bs.forEach(pick)});if(q.length)parent.postMessage({ksound:1,kplay:{q:q}},"*")}
addEventListener("load",function(){setTimeout(autoplay,150)});
(function(){var sx=0,sy=0,y0=0,st=0;addEventListener("touchstart",function(e){var t=e.touches[0];sx=t.clientX;sy=t.clientY;y0=window.scrollY;st=Date.now()},{passive:true});addEventListener("touchend",function(e){if(!document.getElementById("answer")||Date.now()-st>900)return;var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy,ax=Math.abs(dx),ay=Math.abs(dy),d=null;if(ax>70&&ax>ay*1.6)d=dx<0?"l":"r";else if(ay>90&&ay>ax*1.6){var mx=document.documentElement.scrollHeight-innerHeight;if(dy<0){if(mx<=3||y0>=mx-3)d="u"}else if(y0<=3)d="d"}if(d)parent.postMessage({kswipe:d},"*")},{passive:true})})();document.addEventListener("click",tap);
/* v960: karttaki resme basılı tutunca büyür (kılavuz R); büyütme ana sayfada açılır, dokununca kapanır */(function(){var tm=0,x=0,y=0,z=0,off=function(){clearTimeout(tm);tm=0};addEventListener("pointerdown",function(e){off();var im=e.isPrimary&&!e.button&&e.target.closest&&e.target.closest("img");if(!im)return;x=e.clientX;y=e.clientY;tm=setTimeout(function(){tm=0;var r=im.getBoundingClientRect();if(!im.naturalWidth||r.width>innerWidth*.8)return;/* tek büyük resim zaten büyüktür */z=Date.now();parent.postMessage({kzoom:{src:im.currentSrc||im.src,l:r.left,t:r.top,w:r.width,h:r.height,nw:im.naturalWidth,nh:im.naturalHeight}},"*")},350)},true);addEventListener("pointermove",function(e){if(tm&&Math.hypot(e.clientX-x,e.clientY-y)>12)off()},true);addEventListener("pointercancel",off,true);addEventListener("pointerup",function(){off();if(z)z=Date.now()},true);addEventListener("scroll",off,true);["contextmenu","dragstart"].forEach(function(n){addEventListener(n,function(e){if(e.target.closest&&e.target.closest("img"))e.preventDefault()},true)});addEventListener("click",function(e){if(z&&Date.now()-z<600){z=0;e.stopImmediatePropagation();e.preventDefault()}},true)})();
var NOFIT=${nofit?1:0};if(NOFIT){var cs=document.createElement('style');cs.textContent='html,body{min-height:100%;padding-top:0!important;margin-top:0!important}body>*:first-child{margin-top:0!important}body.noimg{min-height:100vh;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center}';document.head.appendChild(cs);addEventListener('DOMContentLoaded',function(){if(!document.querySelector('img'))document.body.classList.add('noimg')});var ha=!!document.getElementById('answer');if(ha){var hs=document.createElement('style');hs.id='hs';hs.textContent='body{visibility:hidden}';document.head.appendChild(hs)}/* v877 (Pilot): arka yüz sayfa başından açılır (resim tam görünür); eskiden cevap çizgisine kaydırıyordu → sayfa ortadan başlıyordu. Hiçbir şey küçültülmez, aşağısı kaydırılarak görülür */var go2=function(){try{scrollTo(0,0)}catch(e){}var h=document.getElementById('hs');if(h)h.remove()};addEventListener('load',go2);setTimeout(go2,500)}function fit(){if(NOFIT||document.body.classList.contains('study-large'))return;var imgs=[].slice.call(document.images).filter(function(i){return i.offsetParent&&i.naturalHeight});if(!imgs.length)return;var rows=imgs.length>1?Math.ceil(imgs.length/2):1,H=innerHeight;
 imgs.forEach(function(i){i.style.removeProperty("max-height")});var back=!!document.getElementById("answer");
 imgs.forEach(function(i){i._h0=i.getBoundingClientRect().height});
 for(var k=0;k<5;k++){var over=document.documentElement.scrollHeight-H;if(over<=2)break;
  imgs.forEach(function(i){var h=i.getBoundingClientRect().height,n=Math.max(back?Math.min(i._h0,Math.max(110,i._h0*.65)):90,h-over/rows-2);[["max-height",n+"px"],["width","auto"],["max-width","100%"],["object-fit","contain"],["margin","0 auto"],["display","block"]].forEach(function(x){i.style.setProperty(x[0],x[1],"important")})})}}
var t;function later(){clearTimeout(t);t=setTimeout(fit,60)}
function rgb(c){var a=String(c||'').match(/[0-9.]+/g);if(!a||a.length<3)return null;a=a.map(Number);return[a[0],a[1],a[2],a.length>3?a[3]:1]}function lum(c){var v=c.slice(0,3).map(function(x){x=x/255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*v[0]+.7152*v[1]+.0722*v[2]}function mix(f,b,a){return[f[0]*a+b[0]*(1-a),f[1]*a+b[1]*(1-a),f[2]*a+b[2]*(1-a),1]}function contrast(a,b){var x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)}function textBg(el){var chain=[],p=el;while(p&&p!==document.documentElement){var c=rgb(getComputedStyle(p).backgroundColor);if(c&&c[3]>.02)chain.push(c);p=p.parentElement}var base=rgb(getComputedStyle(document.body).backgroundColor)||[8,21,38,1];for(var i=chain.length-1;i>=0;i--)base=chain[i][3]<1?mix(chain[i],base,chain[i][3]):chain[i];return base}function contrastFix(){var target=rgb(getComputedStyle(document.documentElement).getPropertyValue('--lex-fg'))||rgb(getComputedStyle(document.body).color)||[234,241,248,1];[].forEach.call(document.querySelectorAll('#qa *'),function(el){if(el.tagName==='IMG'||el.closest('svg')||![].some.call(el.childNodes,function(n){return n.nodeType===3&&n.textContent.trim()}))return;var c=rgb(getComputedStyle(el).color);if(c&&contrast(c,textBg(el))<4.5)el.style.setProperty('color','rgb('+target.slice(0,3).join(',')+')','important')})}function colorSenses(){var bg=getComputedStyle(document.querySelector(".card")||document.body).backgroundColor.match(/\\d+/g)||[255,255,255],dark=(+bg[0]*.3+ +bg[1]*.59+ +bg[2]*.11)<110&&bg.length&&!(bg.length>3&&+bg[3]===0),P=dark?["#4fd1a5","#ff8a80","#82b1ff","#d7a6ff","#ffb74d"]:["#0b6e4f","#c0392b","#1d5fd1","#8e44ad","#c25e00"];
 function num(el){var m=(el.textContent||"").match(/^\\s*(\\d+)\\s*[.)]/);return m?+m[1]:0}
 [].forEach.call(document.querySelectorAll(".tr,.en"),function(box){var kids=[].filter.call(box.children,function(c){return num(c)>0});if(kids.length<2)return;kids.forEach(function(c){c.style.setProperty("color",P[(num(c)-1)%5],"important");[].forEach.call(c.querySelectorAll("b,span"),function(x){x.style.setProperty("color","inherit","important")})})});
 [].forEach.call(document.querySelectorAll(".vocab-number,.vs-n"),function(b){var n=parseInt(b.textContent,10);if(n>0){b.style.setProperty("background",P[(n-1)%5],"important");b.style.setProperty("color",dark?"#111":"#fff","important")}})}
addEventListener("load",function(){colorSenses();contrastFix();setTimeout(function(){colorSenses();contrastFix()},120)});addEventListener("load",fit);addEventListener("resize",later);[].forEach.call(document.images,function(i){i.addEventListener("load",later)});setTimeout(fit,250)})()</script></body></html>`}
addEventListener("message",e=>{if(!e.data||!e.data.ktap)return;const f=document.querySelector("#cf");if(!f||e.source!==f.contentWindow)return;
 if(document.body.classList.contains("reviewing")&&rv&&!rv.ans){rv.ans=true;revShow()}
 else if((tab=="lesson"||tab=="study")&&mode=="fc"&&q&&!q.flip){q.flip=true;draw()}});
function sizeFc(){const f=document.querySelector(".fcf");if(!f)return;if(tab==='study'&&mode==='fc'){f.style.height='';return}if(tab==='lesson'&&mode==='fc'){f.style.height=Math.max(560,Math.round(innerHeight*.78))+"px";return}const nav=document.querySelector("#nav");f.style.height=Math.max(260,innerHeight-f.getBoundingClientRect().top-(nav?nav.offsetHeight:0)-74)+"px"}
addEventListener("resize",sizeFc);
let lxPtrObs=null;function lxNoPullRefresh(){const h=document.documentElement;h.classList.add('lx-card');if(!lxPtrObs){lxPtrObs=new MutationObserver(()=>{if(!document.querySelector('#cf'))h.classList.remove('lx-card')});lxPtrObs.observe(document.body,{childList:true,subtree:true})}}
async function showCard(frame,w,ans){lxQTok++;try{lxNoPullRefresh()}catch(e){}const lg=(tab==='study'||tab==='lesson')&&mode==='fc';frame.srcdoc=await cardHtml(w,ans,lg,!lg)+(lg&&!ans&&tab==='study'?LX_FCMID:'')}
/* v1264 (A38): Kart modunda ön yüz boş alanın ortasında durur, sığıyorsa biraz büyür */
const LX_FCMID='<script>(function(){function f(){var b=document.body;if(!b)return;b.style.zoom=1;b.style.paddingTop="0px";var r=document.createRange();r.selectNodeContents(b);var h=r.getBoundingClientRect().height,H=innerHeight;if(!h||h>=H*.8)return;var z=h*1.5<H?1.2:1;b.style.zoom=z;b.style.paddingTop=Math.max(0,(H-h*z)*.4/z)+"px"}f();addEventListener("load",f);addEventListener("resize",f);setTimeout(f,250)})()<\/script>';

// tekrar ekranı
let rv=null;
const STUDY_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="14" height="15" rx="2"/><path d="M7 2h12a2 2 0 0 1 2 2v13M7 9h6m-6 4h4"/><path d="m13 16 2 2 4-4"/></svg>';
function ankiStartBtn(){const lg=lang();if(!Object.entries(D.words).some(([k,w])=>k.startsWith(lg+':')&&isCard(w)))return'';const key='@L:'+lg,k=counts(key);return`<button class="anki-start" onclick="startRev('${encodeURIComponent(key)}')"><span><b>Lexi ile çalışmaya başla</b><small>${esc(dkLabel(key))}</small></span><i><b class="cn">${k.n}</b><b class="cl">${k.l}</b><b class="cr">${k.r}</b></i></button>`}
function deckRows(){const row=(key,label)=>{const k=counts(key),e=encodeURIComponent(key);return`<div class="deckrow deckrow2"><button class="deck decklg" onclick="startRev('${e}')" aria-label="${label} Lexi tekrarını aç"><span>${label}<small class="deck-hint">Lexi tekrarı · aralıklı</small></span><b class="cn">${k.n}<small>Yeni</small></b><b class="cl">${k.l}<small>Öğrenme</small></b><b class="cr">${k.r}<small>Tekrar</small></b><i class="go" aria-hidden="true">Başla ›</i></button><button class="st stwide" aria-label="${label} çalışma modlarını aç" title="Çalışma modları" onclick="studyDeckOpen('${e}')">${STUDY_ICON}<span><b>Çalışma modları</b><small>Kart · Eşleştir · Test · Yaz · Öğren</small></span><i aria-hidden="true">›</i></button></div>`};let h='';const lg=lang();if(Object.entries(D.words).some(([k,w])=>k.startsWith(lg+':')&&isCard(w)))h+=row('@L:'+lg,esc(dkLabel('@L:'+lg)));return h||`<div class="box">${LNAME[lg]||lg} için henüz kart yok. Anki destesi yükle ya da derste kelime işaretle. Başka bir dilin kartları için üstteki EN · DE · RU seçiminden dili değiştir.</div>`}
function needReimport(){return!Object.keys(D.models||{}).length&&Object.values(D.words).some(w=>w.img&&!w.note)}
const reimportMsg='<div class="box">📥 Kartların Anki şablonunla birebir görünmesi için .apkg desteni <b>➕ Ekle</b> ekranından bir kez daha yükle. İlerlemen korunur.</div>';
function queueInfo(){const lg=lang(),cs=cards('@L:'+lg),pool=newPool(cs),an=pool.filter(x=>isAnkiNew(x[1])).length,nat=pool.length-an,held=cs.filter(x=>x[2].t===0||lxWait(x)).length-pool.length,top=newQueue('@L:'+lg,cs).slice(0,8).map(x=>x[1].w||x[0].split(':').slice(1).join(':'));
 const due=cs.filter(x=>x[2].t===2&&x[2].due<dayStart()+DAY&&!lxWait(x)).length;
 return`<div class="box rev-queue"><b>🔁 Sıra ve ilerleme</b><small>Tekrarlar aralıklı tekrar zamanlamasıyla gelir. Bugün <b>${due}</b> tekrar bekliyor. Yeni kartlar kullanım sıklığına göre gelir, en çok kullanılan önce; düzeltilmiş hazır kartlar öne geçer. Her 20 kartta en çok 3 öbek olur. Kuyrukta Anki'den gelen <b>${an}</b> kart ve Lexora'da eklediğin <b>${nat}</b> kelime var.${held>0?` Seviye 1'de bekleyen <b>${held}</b> kelime kuyruğa girmedi.`:''}</small>${top.length?`<small>Sıradaki yeni kelimeler: ${top.map(esc).join(' · ')}</small>`:''}<button class="brb" onclick="lxGoAdd('anki')">📥 Anki'den ilerlemeyi al</button><small>Anki'de Dosya → Dışa aktar → "Anki Deste Paketi (.apkg)", "Zamanlama bilgisini dahil et" açık. Dosyayı seçince tekrar ilerlemesi (kaldığın yer) buraya işlenir; resim ve anlamlara dokunulmaz.</small></div>`}
function revLegacy(){const v=$('#v');document.body.classList.remove('reviewing','adfull');rv=null;const c=conf();
 v.innerHTML=`<div class="rev-landing"><header class="rev-intro"><span class="rev-eyebrow">LEXORA · KELİME ATÖLYESİ</span><h2>Kelime çalış</h2><p>Lexi moduyla aralıklı tekrar yap ya da çalışma modlarından birini aç.</p><div class="rev-daily"><span><strong>${c.new.perDay}</strong> günlük yeni</span><span><strong>${c.rev.perDay}</strong> günlük tekrar</span><span>${c.fsrs?'FSRS-6':'SM-2'}</span></div></header>${needReimport()?reimportMsg:''}${ankiStartBtn()}<div class="rev-section-title"><div><small>DESTEN</small><h3>${LNAME[lang()]||lang()}</h3></div><span>Lexi tekrarı veya Çalışma</span></div><div class="decks">${deckRows()}</div>${queueInfo()}<div class="rev-tools"><button class="brb" onclick="tab='browse';draw()">Kart tarayıcısı</button><button class="brb" onclick="tab='astats';draw()">İstatistikler</button><button class="brb" onclick="tab='export';draw()">Anki ile eşitle</button></div>
 <details class="box"><summary>⚙️ Deste ayarları</summary>
 <label>Günlük yeni kart <small>her dil için ayrı</small><input id="c1" type="number" value="${c.new.perDay}"></label><label>Günlük tekrar<input id="c2" type="number" value="${c.rev.perDay}"></label>
 <label>Öğrenme adımları (dk)<input id="c3" value="${c.new.delays.join(' ')}"></label><label>Mezuniyet aralığı (gün)<input id="c4" type="number" value="${c.new.ints[0]}"></label><label>Kolay aralığı (gün)<input id="c5" type="number" value="${c.new.ints[1]}"></label>
 <label>Yeniden öğrenme adımları (dk)<input id="c6" value="${c.lapse.delays.join(' ')}"></label><label>Başlangıç kolaylığı (%)<input id="c7" type="number" value="${c.new.initialFactor/10}"></label>
 <b>Ses</b><label class="auto"><input type="checkbox" id="c10" ${c.autoSound!==false?'checked':''}> Karttaki sesleri otomatik çal</label><small>Otomatik okunacaklar (sırayla):</small><label class="auto"><input type="checkbox" id="c11" ${c.autoFW!==false?'checked':''}> Ön yüz: kelime</label><label class="auto"><input type="checkbox" id="c18" ${c.autoBW?'checked':''}> Arka yüz: kelime</label><label class="auto"><input type="checkbox" id="c12" ${(c.autoBS!==undefined?c.autoBS:c.ttsBack!==false)?'checked':''}> Arka yüz: örnek cümle</label><label class="auto"><input type="checkbox" id="c19" ${c.autoBT?'checked':''}> Arka yüz: Türkçe anlam</label><label class="auto"><input type="checkbox" id="c20" ${c.autoBE?'checked':''}> Arka yüz: İngilizce anlam</label><label class="auto"><input type="checkbox" id="c14" ${c.senseCards?'checked':''}> <span>Anlam başına kart<br><small>Çok anlamlı kelime, her anlam için ayrı kart olur</small></span></label><label class="auto"><input type="checkbox" id="c15" ${c.senseSentBack?'checked':''}> <span>Anlam kartında örnek cümle arka yüzde<br><small>Kapalıyken cümle ön yüzde, resmin altında görünür</small></span></label><label>Resim nerede görünsün <small>Çalışma ekranındaki kartlarda</small><select id="c17"><option value="both" ${(c.imgPos||'both')==='both'?'selected':''}>Ön ve arka yüzde</option><option value="front" ${c.imgPos==='front'?'selected':''}>Sadece ön yüzde</option><option value="back" ${c.imgPos==='back'?'selected':''}>Sadece arka yüzde</option></select></label><label class="auto"><input type="checkbox" id="c16" ${c.buryRel!==false?'checked':''}> <span>Kardeş anlam kartlarını bugün gizle<br><small>Bir anlamı çalışınca aynı kelimenin diğer anlam kartları yarına kalır</small></span></label><b>Algoritma</b>
 <label>Yeni kuyruğuna girmek için en düşük kelime seviyesi <small>Lexora'da eklenen kelimeler için; 1 yaparsan dokunulmamış (mavi) kelimeler de girer</small><select id="c13"><option value="1" ${newMinLv()==1?'selected':''}>1 · hepsi (hazırlanmış olanlar)</option><option value="2" ${newMinLv()==2?'selected':''}>2</option><option value="3" ${newMinLv()==3?'selected':''}>3</option></select></label><label class="auto"><input type="checkbox" id="c8" ${c.fsrs?'checked':''}> FSRS algoritmasını kullan</label><label>İstenen hatırlama oranı (%) <small>FSRS için; yükseldikçe tekrar sıklaşır</small><input id="c9" type="number" min="70" max="97" value="${Math.round((c.dr||0.9)*100)}"></label>
 <button onclick="saveConf()">Kaydet</button></details></div>`}
function saveConf(){const c=conf(),num=(id,d)=>{const x=+$('#'+id).value;return x>0?x:d},steps=id=>$('#'+id).value.split(/[\s,]+/).map(Number).filter(x=>x>0);
 c.new.perDay=num('c1',20);c.rev.perDay=num('c2',200);c.new.delays=steps('c3');c.new.ints=[num('c4',1),num('c5',4),0];c.lapse.delays=steps('c6');c.new.initialFactor=num('c7',250)*10;c.fsrs=$('#c8').checked;c.newMinLv=+($('#c13')||{value:2}).value||2;_nq=null;c.autoSound=$('#c10').checked;c.senseCards=!!($('#c14')&&$('#c14').checked);c.senseSentBack=!!($('#c15')&&$('#c15').checked);c.buryRel=!!($('#c16')&&$('#c16').checked);c.imgPos=($('#c17')||{value:'both'}).value;c.autoFW=!!$('#c11').checked;c.ttsFront=c.autoFW;c.autoBW=!!($('#c18')&&$('#c18').checked);c.autoBT=!!($('#c19')&&$('#c19').checked);c.autoBE=!!($('#c20')&&$('#c20').checked);c.autoBS=!!$('#c12').checked;c.ttsBack=c.autoBS;c.dr=Math.min(.97,Math.max(.7,num('c9',90)/100));save();revScreen()}
// v619: Günün kelimesi (tek kart açılışı): çok anlamlı kelimede her anlamın hatırlama seviyesi ayrı işaretlenir.
// Anlam kartı (k#n) varsa onun seviyesi ve planı da değişir; kelimenin seviyesi en düşük anlamın seviyesidir (sözlükteki anlam seviyesiyle aynı kural).
function lxSenseLvOf(k,i){const w=D.words[k],c=D.words[k+'#'+(i+1)];if(c&&c.of===k)return c.s==2?5:(+c.lv||1);if(w&&w.sl&&w.sl[i]!=null)return +w.sl[i];return w?(w.s==2?5:(+w.lv||1)):1}
function lxSetSenseLv(k,i,lv){const w=D.words[k];if(!w)return;const T=senseList(w.tr);if(!w.sl){w.sl={};T.forEach((_,j)=>w.sl[j]=lxSenseLvOf(k,j))}w.sl[i]=lv;
 const c=D.words[k+'#'+(i+1)];if(c&&c.of===k){const of=c.of;delete c.of;try{setLevel(c,lv)}finally{c.of=of}if(lv<5){c.susp=false}else c.susp=true}
 const m=Math.min(...T.map((_,j)=>w.sl[j]!=null?+w.sl[j]:lxSenseLvOf(k,j)));setLevel(w,m);if(m>=5)w.susp=true;DV++;save();
 const p=document.getElementById('lxsl');if(p)p.outerHTML=lxSensePanel(k);toast(`${i+1}. anlam → ${lv==5?'biliniyor':'seviye '+lv} · kelime: ${m>=5?'biliniyor':'seviye '+m}`)}
// v1008 (Pilot 26.12, butt: 3. anlam seviye 1, kelime "biliniyor"; kılavuz A7): kelime ancak BÜTÜN anlamları bilinince bilinir. Bilinen kelimeye yeni anlam eklenince (metin düzeltmesi, anlam ekleme, bölme) kelime en zayıf anlamın seviyesine iner; bütün anlamlar bilinince yeniden bilinen olur.
// Her yazma yolu bunu çağırır; eski kartlar açılışta bir kez onarılır (D.slFixV).
function lxSlFix(k){const w=D.words[k];if(!w||w.of||w.sn||!w.sl||!(w.s==1||w.s==2))return false;const T=senseList(w.tr).length;if(T<2)return false;const was=w.s==2;let m=5;for(let j=0;j<T;j++){if(w.sl[j]==null)w.sl[j]=was?5:(+w.lv||1);if(+w.sl[j]<m)m=+w.sl[j]}for(const j of Object.keys(w.sl))if(+j>=T)delete w.sl[j];
 if(was&&m<5){setLevel(w,m);return true}if(!was&&m>=5){setLevel(w,5);w.susp=true;return true}return false}
// v1079: seviyesi 2–4 işaretlenmiş taslak kelimenin kartı dolunca bütün anlamları 1 yazılıyor, kelimenin kendi seviyesi 2–4 kalıyordu. Kelime seviyesi hep en zayıf anlamın seviyesi olduğundan bu hâl yalnız o hatadan doğar: anlamlar kelimenin seviyesine çıkar.
function lxSlLost(k){const w=D.words[k];if(!w||w.of||w.sn||w.s!=1||!w.cfx||!w.sl||!(w.lv>=2&&w.lv<=4))return false;const T=senseList(w.tr).length;if(T<2)return false;for(let j=0;j<T;j++)if(+w.sl[j]!==1||D.words[k+'#'+(j+1)])return false;for(let j=0;j<T;j++)w.sl[j]=+w.lv;return true}
function lxSlRepair(){try{if(typeof D==='undefined'||!D.words||D.slFixV>=2)return 0;let n=0;const old=D.slFixV>=1;for(const k in D.words)try{if(lxSlLost(k))n++;else if(!old&&lxSlFix(k))n++}catch(_){}D.slFixV=2;if(n){try{DV++}catch(_){}}save();return n}catch(_){return 0}}
(function w8(){if(typeof window==='undefined')return;if(window.booted&&typeof D!=='undefined'&&D.words)setTimeout(lxSlRepair,4000);else setTimeout(w8,1500)})();
function lxSensePanel(k){try{const w=D.words[k];if(!w)return'';const T=senseList(w.tr);if(T.length<2)return'';
 return`<div id="lxsl" class="lxsl"><small>Her anlam için hatırlama seviyesi</small>${T.map((t,i)=>{const v=lxSenseLvOf(k,i);return`<div class="lxsl-r"><span class="lxsl-t" style="color:var(--m${i%5})">${i+1}. ${esc(String(t).replace(/<[^>]*>/g,''))}</span><span class="lxsl-b">${[1,2,3,4,5].map(n=>`<button type="button" class="${v==n?'on l'+n:''}" aria-label="${i+1}. anlam ${n==5?'biliniyor':'seviye '+n}" onclick="lxSetSenseLv('${esc(k)}',${i},${n})">${n==5?'✓':n}</button>`).join('')}</span></div>`}).join('')}</div>`}catch(e){return''}}
function revOne(key){if(!D.words[key])return false;rv={deck:'@L:'+key.split(':')[0],ans:false,undo:null,only:key};document.body.classList.add('reviewing');revShow();return true}
function startRev(d){senseSyncLazy();rv={deck:decodeURIComponent(d),ans:false,undo:null};try{lxLangs().forEach(l=>{if(typeof fqReady==='function'&&!fqReady(l))fqLoad(l).then(()=>{if(rv&&!rv.ans)_rk.clear()})})}catch(e){}document.body.classList.add('reviewing');revShow()}
function revShow(){const v=$('#v'),k=counts(rv.deck),cur=rv.only?[rv.only,D.words[rv.only],sc(D.words[rv.only])]:(rv.ans&&rv.cc&&rv.cc===rv.k&&D.words[rv.k]&&D.words[rv.k].s==1?[rv.k,D.words[rv.k],sc(D.words[rv.k])]:nextCard(rv.deck));
 const ct=cur?cur[2].t:-1,ul=c=>cur&&((c==='cn'&&ct===0)||(c==='cl'&&(ct===1||ct===3))||(c==='cr'&&ct===2))?' cur':'';
 const top=`<div class="rtop rtop-anki"><button class="rback" title="Geri" aria-label="Geri" onclick="${rv.only?"go('lib')":'revScreen()'}">${lxIcon('back','solo')}</button><span class="rcounts"><b class="cn${ul('cn')}">${k.n}</b><b class="cl${ul('cl')}">${k.l}</b><b class="cr${ul('cr')}">${k.r}</b></span>${lxCoinChip()}${cur?(lv=>`<span class="rlvl rlv${lv}" role="button" tabindex="0" title="Seviyeyi değiştir" aria-label="Seviye ${lv}, değiştir" onclick="revLvPick(this)" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();revLvPick(this)}"><span class="rlb">${[1,2,3,4,5].map(i=>`<i class="${i<=lv?'on':''}"></i>`).join('')}</span><b>Sv ${lv}</b></span>`)(cur[1].lv||lvFromSc(cur[2])):''}<span class="rsp"></span>${rv.undo?'<button title="Geri al" aria-label="Geri al" onclick="revUndo()">'+lxIcon('undo','solo')+'</button>':''}${cur?'<button title="Ayarlar" aria-label="Ayarlar" onclick="revGear()">'+lxIcon('gear','solo')+'</button><button title="Seçenekler" aria-label="Seçenekler" onclick="revMenu()">'+lxIcon('more','solo')+'</button>':''}</div>`;
 if(!cur){const at=nextLearnAt(rv.deck);v.innerHTML=`<div class="rev">${top}<div class="rdone"><h2>🎉 Tebrikler!</h2><p>Bu deste için şimdilik bitti.${at?'<br>Sonraki öğrenme kartı '+new Date(at).toLocaleTimeString('tr',{hour:'2-digit',minute:'2-digit'})+' sularında.':''}</p>${rv.undo?'<button onclick="revUndo()">↶ Geri al</button>':''}<button onclick="revScreen()">Destelere dön</button></div></div>`;return}
 rv.k=cur[0];rv.cc=rv.k;const w=cur[1],s=cur[2],now=Date.now();
 const fn=w.flag||(lxSfl(w,1).length&&lxSfl(w,2).length?12:lxSfl(w,1).length?1:lxSfl(w,2).length?2:0),fl=fn?`<span class="flagic" aria-label="Bayrak: ${fn===12?'resim ve metin hatası':FLAGS[fn][0]}">${flagSvg(fn)}</span>`:'',mk=/(^|\s)marked(\s|$)/.test(w.tags||'')?'<span class="mark">⭐</span>':'';
 const sn=w.sn&&D.words[w.of]?`<button class="rsense" style="--sc:${getComputedStyle(document.documentElement).getPropertyValue('--m'+((w.sn-1)%5)).trim()||'#fff'}" onclick="revSenseOpen()" aria-label="Kelimenin tüm anlamları">Anlam ${w.sn}/${D.words[w.of].spl||Math.max(senseNum(D.words[w.of]),w.sn)} · ${esc(w.w)} <span>›</span></button>`:'';
 v.innerHTML=`<div class="rev">${top}${fl}${mk}${sn}<iframe id="cf" sandbox="allow-scripts" allow="autoplay" title="Kart"></iframe>${rv.only&&rv.ans?lxSensePanel(rv.k):''}<div class="rbot">${rv.ans?[['Tekrar','a1','↑'],['Zor','a2','←'],['İyi','a3','→'],['Kolay','a4','↓'],['Biliyorum','a5','✓']].map(([n,c,ar],i)=>`<button class="${c}" onclick="answer(${i+1})"><small>${i===4?'bitir':btnLabel(s,i+1,now)}</small>${n}<em class="ar">${ar}</em></button>`).join(''):'<button class="show" onclick="rv.ans=true;revShow()">Cevabı göster</button>'}</div></div>`;
 if(!rv.ans||!rv.shown||rv.sk!==rv.k){rv.shown=Date.now();rv.sk=rv.k}rv.snd=false;const sa=rv.ans,sk=rv.k;showCard($('#cf'),w,sa).then(()=>setTimeout(()=>{if(rv&&rv.k===sk&&rv.ans===sa)autoTts(w,sa)},700))}
// v962: Lexi modunda üst satırdaki seviye de dokununca değişir (sözlükteki seviye kutusuyla aynı kural: anlam kartında yalnız o anlam). Kartın takvimi yeni seviyeye göre kurulur; "Geri al" hepsini eski hâline getirir.
function revLvPick(el){const k=rv&&rv.k,w=k&&D.words[k];if(!w)return;const cur=w.s==2?5:(w.lv||lvFromSc(sc(w))),was=rv.ans,own=rv;
 const set=n=>{if(n===cur)return;const b=w.of&&D.words[w.of]?w.of:k.split('#')[0],ks=new Set([k,b,w.lem].filter(Boolean));for(let i=1;i<=8;i++)ks.add(b+'#'+i);const S={};for(const q of ks)if(D.words[q])S[q]=JSON.parse(JSON.stringify(D.words[q]));
  const show=()=>{if(typeof _nq!=='undefined')_nq=null;try{DV++}catch(_){}save();if(rv===own&&document.body.classList.contains('reviewing'))revShow()};
  lxRowLvSet(k,n);if(n===5)D.words[k].susp=true;rv.undo=null;rv.cc=null;rv.ans=false;show();undoBar(n===0?`${w.w} yok sayıldı`:n===5?`✓ ${w.w} biliniyor`:`${w.w} → seviye ${n}`,S);
  const u=document.getElementById('undob');if(u)u.querySelector('button').onclick=()=>{for(const[q,v]of Object.entries(S)){const c=D.words[q];if(c){for(const z of Object.keys(c))delete c[z];Object.assign(c,v)}else D.words[q]=v}u.remove();if(rv===own){rv.k=rv.cc=k;rv.ans=was}show();toast('Geri alındı')}};
 lxLvPop({over:1,t:w.w,cur,anchor:el,pick:set,ign:()=>set(0),dict:()=>card(w.w,w.ex||w.w,k.slice(0,2),w.sn&&w.of?{dictSenseKey:k}:undefined)})}
function revSenseOpen(){const w=D.words[rv.k],p=w&&D.words[w.of];if(!p)return;card(p.w,p.ex||p.w,w.of.slice(0,2))}
/* v921: kartın dili. Eskiden her çağrıda bütün sözlük baştan sona aranıyordu (kart başına birkaç kez; büyük sözlükte çeyrek saniye). Şimdi kayıt→anahtar tablosu bir kez kurulur; tabloda olmayan (yeni) kayıt gelince yenilenir. */
let _clM=null,_clD=null,_clV=-1;function lxWordKeyOf(w){if(!w||typeof w!=='object')return'';const v=window.NPV||0;let k=_clD===D&&_clM?_clM.get(w):undefined;if(k===undefined||(k?D.words[k]!==w:_clV!==v)){_clM=new WeakMap();_clD=D;_clV=v;const W=D.words;for(const q in W){const o=W[q];if(o&&typeof o==='object')_clM.set(o,q)}k=_clM.get(w);if(k===undefined)_clM.set(w,k='')}return k||''}
function cardLang(w){/* v1109: dersten çalışırken gösterilen tek anlamlı görünümün dili kökünden okunur (acostarse kartında 🇬🇧 çıkıyordu) */const k=w&&w.sn&&w.of&&D.words[w.of]?w.of:lxWordKeyOf(w);const p=k.slice(0,k.indexOf(':'));return lxLangIs(p)?p:'en'}
let lxQTok=0;
// v620: otomatik okuma sırası. Emoji/bayrak okunmaz; telefonda o dilin sesi yoksa atlanır; hata olursa bir kez yeniden denenir, olmazsa uyarı vermeden geçilir.
// eski, telefonda çalışan temizleme kuralı (replay ile aynı): yalnız harf, rakam ve noktalama okunur
// v911 (Pilot: "sesi oku deyince Pl. ve oku da okuyor"): sese gitmeyecek dilbilgisi notları ve işaretler. Kart çerçevesine de aynı işlev gömülür (toString), tek kural.
function lxSpeakClean(t){return String(t||'').replace(/\s*[(\[]\s*(?:(?:plural|singular|pl|sg|nom|gen|dat|akk|perf|prät|part|inf|adj|adv|refl|trans|intrans|çoğul|tekil|çekimli|мн|ед|ч|м|ж|ср|св|нсв|сов|несов|noun|verb|n|v|f|m)\.?[\s,\/]*)+[)\]]/gi,' ').replace(/(^|\s)(?:Pl|Sg)\.(?=[\s,)→]|$)/g,'$1').replace(/\s*(?:->|=>|[→←↔⇒➜➔≈=·•|])\s*/g,', ').replace(/\s+/g,' ').replace(/\s+([,.!?;:])/g,'$1').replace(/(?:,\s*){2,}/g,', ').replace(/^[\s,]+|[\s,]+$/g,'')}
function lxSpeakable(t){return lxSpeakClean(t).replace(/[^\p{L}\p{N}\p{M}\s'’,.!?;:-]/gu,' ').replace(/\s+/g,' ').trim()}
function lxHasVoice(lg){try{const vs=speechSynthesis.getVoices();if(!vs||!vs.length)return true;const b=String(lg||'').slice(0,2).toLowerCase();return vs.some(v=>String(v.lang||'').toLowerCase().replace('_','-').startsWith(b))}catch(e){return true}}
let lxTtsWarned=0;
function lxSpeakWait(t,lang,rate,my){return new Promise(r=>{let n=0,st=false,done=false,err=null;const fin=()=>{if(done)return;done=true;clearInterval(iv);r(err)};
 speak(t,lang,rate,x=>{if(x&&x.retry)window._ttsV=x.voice;if(x&&x.err&&!x.retry){err=x.err;try{const L=JSON.parse(localStorage.getItem('kelime-ttslog')||'[]');L.unshift({at:Date.now(),err:x.err,lang,voice:window._ttsV||'',n:t.length});localStorage.setItem('kelime-ttslog',JSON.stringify(L.slice(0,20)))}catch(e){}if(!lxTtsWarned++)toast((lxLangTr(lang.slice(0,2))||'')+' seslendirme başlatılamadı. Telefonun ses ayarlarını kontrol et.',3200);fin()}});
 const iv=setInterval(()=>{const sp=speechSynthesis.speaking||speechSynthesis.pending;if(sp)st=true;n++;if(!st&&n===20&&!err){err='başlamadı';try{const L=JSON.parse(localStorage.getItem('kelime-ttslog')||'[]');L.unshift({at:Date.now(),err,lang,voice:'',n:t.length});localStorage.setItem('kelime-ttslog',JSON.stringify(L.slice(0,20)))}catch(e){}if(!lxTtsWarned++)toast('🔇 Otomatik ses başlamadı ('+lang+'). Otomatik ses ayarı → Ses testi');fin();return}if(my!==lxQTok||(st&&!sp)||n>160)fin()},150)})}
async function lxRunQ(items){const my=++lxQTok;try{appAudio.pause()}catch(e){}
 // Android Chrome: cancel() hemen ardından speak() gelince okuma yutulabiliyor — yalnız gerekiyorsa durdur ve yeterince bekle
 try{if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();await new Promise(r=>setTimeout(r,400))}}catch(e){}if(my!==lxQTok)return;
 for(const it of items){if(my!==lxQTok)return;
  if(it.src){appAudio.src=it.src;await new Promise(r=>{appAudio.onended=r;appAudio.onerror=r;appAudio.play().catch(r)})}
  else if(it.t){const t=lxSpeakable(it.t);if(!t||!lxHasVoice(it.lang))continue;// v625: normal hız (1). Bazı Android ses motorları 0,9 hızda synthesis-failed veriyor
   const e=await lxSpeakWait(t,it.lang,1,my);if(e&&my===lxQTok){await new Promise(r=>setTimeout(r,400));await lxSpeakWait(t,it.lang,1,my)}}}}
function autoTts(w,ans){}// v620: sıra kart değişince showCard'da iptal edilir (eskiden 0,7 sn sonra yeni sırayı da kesiyordu)
function replay(){const w=D.words[rv.k];if(!w)return;speak(rv.ans&&w.ex?w.ex.replace(/[^\p{L}\p{N}\s'’,.!?-]/gu,' '):w.w,cardLang(w))}
const appAudio=new Audio();
addEventListener("message",e=>{const d=e.data;if(d&&d.kswipe&&rv&&rv.ans){const f=document.querySelector("#cf");if(f&&e.source===f.contentWindow){const m={u:[1,"↑ Tekrar"],l:[2,"← Zor"],r:[3,"→ İyi"],d:[4,"↓ Kolay"]}[d.kswipe];if(m){toast(m[1]);answer(m[0])}}return}if(!d||!d.kplay)return;const f=document.querySelector("#cf");if(!f||e.source!==f.contentWindow)return;if(rv)rv.snd=true;
 if(d.kplay.q){lxRunQ(d.kplay.q);return}
 appAudio.pause();if(d.kplay.src){appAudio.src=d.kplay.src;appAudio.play().catch(()=>{})}else if(d.kplay.t){const t=lxSpeakable(d.kplay.t);if(t)speak(t,d.kplay.lang,d.kplay.rate)}});
// v926 (Pilot: "bayrağın anlamını anlatan bir şekil, yuvarlağımsı olmasın"): direkli, çatal uçlu GERÇEK bayrak; kırmızının içinde resim, sarının içinde yazı satırları. on=0 → yalnız çizgi (işaretli değil).
// v932: her yerde tek bayrak simgesi: karttaki 'Resim hatası / Metin hatası' düğmelerinin sade bayrağı
function lxFlagShape(f,on,sz){return lxIcon(f===1?'flagRed':'flagYellow','lx-fl solo').replace('<svg','<svg style="width:'+(sz||22)+'px;height:'+(sz||22)+'px"')}
function flagSvg(i,sz){if(i===12)return`<span class="fl2">${lxFlagShape(1,1,Math.round((sz||22)*.82))}${lxFlagShape(2,1,Math.round((sz||22)*.82))}</span>`;if((i===1||i===2)&&(sz||22)>=20)return lxFlagShape(i,1,sz||22);const c=i&&FLAGS[i]?FLAGS[i][1]:'none',s=i?'none':'#9aa4b2';return`<svg viewBox="0 0 24 24" width="${sz||22}" height="${sz||22}" aria-hidden="true"><path d="M5 21V4h2v1h11l-2.2 4.2L18 13.5H7V21z" fill="${c}" stroke="${s}" stroke-width="${i?0:1.6}" stroke-linejoin="round"/></svg>`}
function revFlagMenu(){const w=D.words[rv.k],T=w.sn?[]:senseList(w.tr),ms=i=>i>0&&i<3&&T.length>1,on=i=>(i?lxFl(w,i):!w.flag)&&(i||!lxSfl(w,1).length&&!lxSfl(w,2).length)||ms(i)&&lxSfl(w,i).length>0;rvPop(`<div class="fgh">Bayrak${w.sn?` · yalnız ${w.sn}. anlam`:''}</div>`+FLAGS.map(([n,c],i)=>`<button class="fgrow${on(i)?' on':''}" onclick="${ms(i)?`revFlagSense(${i})`:`revAct('flag',${i})`}"><span class="rvi">${flagSvg(i,26)}</span><span>${i?n:'Bayrak Yok'}</span>${on(i)?'<i>✓</i>':ms(i)?'<i>›</i>':''}</button>${i===2?`<button class="fgrow${w.flag===12?' on':''}" onclick="revAct('flagall')"><span class="rvi">${flagSvg(12,26)}</span><span>İkisi birden</span>${w.flag===12?'<i>✓</i>':''}</button>`:''}`).join(''))}
// v909: çok anlamlı kart tek kart olarak çalışılıyorsa bayrak hangi anlama konacak sorulur (anlam kartında zaten yalnız o anlamdır). Sarı = metnin hepsi: anlam, cümle, çeviri, ipucu.
function revFlagSense(f){const w=D.words[rv.k],T=senseList(w.tr);closeSheet();rvPop(`<div class="fgh">${f===1?'Resim':'Metin'} hatası hangi anlamda?</div>`+T.map((t,i)=>{const on=lxSfl(w,f).includes(i);return`<button class="fgrow${on?' on':''}" onclick="revAct('sflag',[${i},${f}])"><span class="rvi">${flagSvg(f,26)}</span><span>${i+1}. ${esc(cleanM(t))}</span>${on?'<i>✓</i>':''}</button>`}).join('')+`<button class="fgrow${lxFl(w,f)?' on':''}" onclick="revAct('flag',${f})"><span class="rvi">${flagSvg(f,26)}</span><span>Kartın tamamı</span>${lxFl(w,f)?'<i>✓</i>':''}</button>`)}
// v615: Kırmızı = resim hatası (Gemini'ye yeniden çizim), Sarı = metin hatası (Claude düzeltmesi). Anki'deki 2 numaralı bayrak (turuncu) burada sarıdır.
const FLAGS=[['Yok',''],['Kırmızı · resim hatası','#e5484d'],['Sarı · metin hatası','#f5c400'],['Yeşil · kontrol edildi','#30a46c'],['Mavi','#3b82f6'],['Pembe','#e93d82'],['Turkuaz','#12a594'],['Mor','#8e4ec6']];
function snap(){if(typeof rv!=='undefined'&&rv)rv.redo=null;const k=rv.k;rv.undo={k,w:JSON.parse(JSON.stringify(D.words[k])),day:JSON.parse(JSON.stringify(today())),rl:(D.revlog||[]).length}}

// v554: cevap hızı — her cevapta 54 MB'lık depoyu yazmak ve 68 bin kartı yeniden taramak telefonu donduruyordu.
// Yazma en geç 15 sn'de bir toplanır (kapanırken/arka plana geçerken zaten yazılır); kart listeleri cevaplanan kart için yerinde güncellenir.
function lxSaveLazy(){_wAll=true;DV++;if(typeof lemmaIdx!=='undefined')lemmaIdx=null;if(!saveT)saveT=setTimeout(flushSoon,40000)}
function lxAnsSave(keys,structural,wasNew){if(wasNew||structural)window.NPV=(window.NPV||0)+1;
 const keep=[];if(!structural){for(const k in memoC){const m=memoC[k];if(k.startsWith('cards|')&&m.v===DV)keep.push(m)}
  for(const k of keys){const w=D.words[k];if(w&&(w.s!=1||w.susp||w.bury))structural=true}}
 lxSaveLazy();
 if(structural)return;
 for(const m of keep){for(const k of keys){const w=D.words[k];if(!w)continue;const e=m.r.find(x=>x[0]===k);if(e)e[2]=sc(w)}m.v=DV}
}
// Çalışma modları (Kart/Öğren/Test/Yaz) ve LingQ dersleri → Anki planı ve seviye (tek ilerleme).
// r: true/false (otomatik: aynı kelime 20 dk içinde bir kez ilerler, vadesi gelmemiş doğru sayılmaz) ya da 1–5 (elle puan: Tekrar/Zor/İyi/Kolay/Biliyorum, her zaman işler).
function lxStudyRes(k,r){try{if(k&&D.words[k])window.lxCoach?.mark(k,typeof r==='number'?r>=3:!!r)}catch(_){}try{const w=D.words[k];if(!w||w.s!==1||(w.of&&!w.sn))return 0;const s=sc(w),now=Date.now();let e=typeof r==='number'?r:(r?3:1);const kn=e===5;if(kn)e=4;
 const ex=typeof r==='number',recent=now-(s.lr||0)<20*6e4;
 if(!ex){if(e>=3){if(recent)return 0;/* v1013 (Pilot 26.12: "her modda bilme durumuna göre yükselsin"): vadesi gelmemiş kelime de doğru bilinince ilerler, ama günde bir kez (aynı gün ikinci doğru sayılmaz). Otomatik sonuç en çok 4. seviyeye çıkarır; 'bilinen' yalnız Biliyorum ile olur */if(s.t===2&&s.due>dayStart(now)+DAY-1&&(s.lr||0)>=dayStart(now))return 0}
  else{if(s.t===0)return 0;if(now-(s.lr||0)<2*6e4)return 0}}
 const t=today(),lg=k.split(':')[0],l0=w.lv||lvFromSc(s),wt=lxWait([k,w,s]);if(wt||s.t===0)window.NPV=(window.NPV||0)+1;
 logAct('rev',1,lg);logAct('r'+e,1,lg);if(s.t===0||wt){t.n++;t.nl[lg]=(t.nl[lg]||0)+1}else if(s.t===2){t.r++;t.rl[lg]=(t.rl[lg]||0)+1}
 _scKey=k;try{w.sc=nextSc(s,e,now,true)}finally{_scKey=''}w.sc.lr=now;w.due=w.sc.due;if(s.t!==2&&w.sc.t===2)logAct('gr',1,lg);syncLv(w);senseRoll(w);
 if(kn){w.s=2;w.susp=true;senseRoll(w);logAct('kn',1,lg)}else if(w.lv&&w.lv!==l0)toast('📶 '+(w.w||'')+' · seviye '+l0+' → '+w.lv);
 D.revlog=D.revlog||[];D.revlog.push({t:now,k,e,kn:kn?1:undefined,ty:s.t,iv:s.t===2?s.ivl:0,ni:w.sc.t===2?w.sc.ivl:0,ms:0,src:'st'});if(D.revlog.length>100000)D.revlog.splice(0,D.revlog.length-100000);
 if(typeof _nq!=='undefined')_nq=null;DV++;save();return 1}catch(x){return 0}}
function answer(e){const kn=e===5;if(kn)e=4;const w=D.words[rv.k],s=sc(w),wt=lxWait([rv.k,w,s]),t=today(),lgA=rv.k.split(':')[0];logAct('rev',1,lgA);logAct('r'+(kn?4:e),1,lgA);snap();if(s.t===0||wt){t.n++;const lg0=rv.k.split(':')[0];t.nl[lg0]=(t.nl[lg0]||0)+1}else if(s.t===2){t.r++;const lg1=rv.k.split(':')[0];t.rl[lg1]=(t.rl[lg1]||0)+1}
 const l0=w.lv||lvFromSc(s);w.sc=nextSc(s,e,Date.now(),true);w.due=w.sc.due;if(s.t!==2&&w.sc.t===2)logAct('gr',1,lgA);syncLv(w);senseRoll(w);if(!kn&&w.s==1&&w.lv&&w.lv!==l0)toast('📶 '+(w.w||'')+' · seviye '+l0+' → '+w.lv);if(kn){w.s=2;w.susp=true;senseRoll(w);logAct('kn',1,lgA)}D.revlog=D.revlog||[];D.revlog.push({t:Date.now(),k:rv.k,e,kn:kn?1:undefined,ty:s.t,iv:s.t===2?s.ivl:0,ni:w.sc.t===2?w.sc.ivl:0,ms:Math.min(60000,Date.now()-(rv.shown||Date.now()))});if(D.revlog.length>100000)D.revlog.splice(0,D.revlog.length-100000);
 if(e===1&&s.t===2){const lf=conf().lapse.leechFails||8,n=w.sc.lapses;if(n>=lf&&(n-lf)%Math.max(1,Math.ceil(lf/2))===0){addTag(w,'leech');if(false){}else toast('⚠️ Sülük kart: "'+w.w+'" '+n+' kez unutuldu. Kartı düzenlemeyi düşün.')}}
 if(rv.only){if(typeof lxMarkDailyWordReviewed==='function')lxMarkDailyWordReviewed(rv.only);const ws=D.words[rv.k]?D.words[rv.k].w:'';save();toast('✅ '+ws+' · '+(kn?'Biliyorum':['','Tekrar','Zor','İyi','Kolay'][e]));go('lib');return}
 rv.ans=false;lxAnsSave([rv.k,w.of].filter(Boolean),kn,s.t===0||wt);revShow()}
function addTag(w,t){const s=new Set((w.tags||'').split(/\s+/).filter(Boolean));s.add(t);w.tags=[...s].join(' ')}
function togTag(w,t){const s=new Set((w.tags||'').split(/\s+/).filter(Boolean));s.has(t)?s.delete(t):s.add(t);w.tags=[...s].join(' ')}
function revUndo(){if(!rv||!rv.undo)return;rv.cc=null;const u=rv.undo;try{rv.redo={k:u.k,w:JSON.parse(JSON.stringify(D.words[u.k])),day:JSON.parse(JSON.stringify(D.day)),rl:D.revlog&&u.rl!=null?D.revlog.slice(u.rl):[],u}}catch(e){rv.redo=null}D.words[u.k]=u.w;D.day=u.day;if(D.revlog&&u.rl!=null)D.revlog.length=Math.min(D.revlog.length,u.rl);rv.undo=null;rv.ans=true;save();revShow()}
function revAct(a,x){const w=D.words[rv.k];closeSheet();snap();
 if(a==='susp'){w.susp=true;toast('Kart askıya alındı')}
 if(a==='bury'){w.bury=dayStart();toast('Kart yarına kadar gömüldü')}
 if(a==='sflag')lxSenseFlagSet(rv.k,x[0],x[1]);
 if(a==='flagall'){const on=w.flag!==12;lxFlPut(w,1,on);lxFlPut(w,2,on);w.amod=Date.now();try{DV++}catch(_){}toast(on?'Resim ve metin hatası işaretlendi · önce metin düzelir, sonra resim yeniden çizilir':'Bayraklar kaldırıldı')}
 if(a==='flag'){if(!x){delete w.fr;delete w.fy}if(!x)w.flag=0;else if(x<3)lxFlPut(w,x,!lxFl(w,x));else w.flag=w.flag===x?0:x;w.amod=Date.now();try{DV++}catch(_){}}
 if(a==='mark'){starSet(w)}
 if(a==='susp'||a==='bury')rv.ans=false;save();revShow()}
function revRedo(){if(!rv||!rv.redo){return}closeSheet();const r=rv.redo;rv.redo=null;rv.cc=null;D.words[r.k]=r.w;D.day=r.day;if(D.revlog&&r.u.rl!=null){D.revlog.length=Math.min(D.revlog.length,r.u.rl);for(const e of r.rl)D.revlog.push(e)}rv.undo=r.u;rv.ans=false;DV++;save();revShow()}
function suspend(){revAct('susp')}
function closeSheet(){const m=document.querySelector('.rmenu2');if(m)m.remove()}
function revSettings(){revLegacy();const d=document.querySelector('#v details.box');if(d){d.open=true;d.scrollIntoView({block:'start'})}}
function rvPop(items){closeSheet();const m=document.createElement('div');m.className='rmenu2 rv-pop';m.innerHTML=`<div class="mbg" onclick="closeSheet()"></div><div class="rv-menu">${items}</div>`;document.body.append(m)}
const RVI={bury:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14v12H5z" stroke-dasharray="3 3"/><path d="M3 20h10"/><path d="M3 20V8"/></svg>',board:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17c3-1 4-5 7-5s2 4 5 3"/><path d="M15 5l4 4-8 8H7v-4z"/></svg>'};
function revMenu(){const w=D.words[rv.k],mk=/(^|\s)marked(\s|$)/.test(w.tags||''),I=n=>lxIcon(n,'solo');
 rvPop(`<button onclick="closeSheet();openEditor(rv.k,()=>revShow())"><span class="rvi">${I('edit')}</span><span>Kartı düzenle${LX_ART_RE[w.l]?' · artikel':''}</span></button>
 <button class="rvm-dis${rv.redo?' on':''}" ${rv.redo?'':'disabled'} onclick="revRedo()"><span class="rvi rvi-redo">${I('undo')}</span><span>Yeniden yap</span></button>
 <button onclick="revFlagMenu()"><span class="rvi">${flagSvg(w.flag||0,24)}</span><span>Bayrak</span><i class="ad-tri"></i></button>
 <button onclick="revAct('mark')"><span class="rvi">${I('star')}</span><span>${mk?'İşareti kaldır':'Notu İşaretle'}</span></button>
  <button onclick="revAct('bury')"><span class="rvi">${RVI.bury}</span><span>Kartı Göm</span></button>
 <button onclick="revAct('susp')"><span class="rvi">${I('pause')}</span><span>Kartı Askıya Al</span></button>
 <button onclick="closeSheet();revDelete()"><span class="rvi">${I('trash')}</span><span>Notu Sil</span></button>
 <button onclick="closeSheet();revBoard()"><span class="rvi">${RVI.board}</span><span>Yazı tahtasını etkinleştir</span></button>`)}
function revGear(){const w=D.words[rv.k],I=n=>lxIcon(n,'solo');
 rvPop(`<b class="ad-mh">Kart ve deste</b>
 <button onclick="closeSheet();replay()"><span class="rvi">${I('speaker')}</span><span>Seslendir</span></button>
 <button onclick="closeSheet();lxAutoAudioSheet()"><span class="rvi">${I('speaker')}</span><span>Otomatik ses ayarı</span></button>
 <button onclick="closeSheet();adStudySet()"><span class="rvi">${I('gear')}</span><span>Deste ayarları</span></button>
 <button onclick="closeSheet();revInfo()"><span class="rvi">${I('text')}</span><span>Kart bilgisi</span></button>
 <button onclick="closeSheet();revDueSheet()"><span class="rvi">${I('clock')}</span><span>Vadeyi ayarla</span></button>
 <button onclick="closeSheet();revForget()"><span class="rvi">${I('repeat')}</span><span>Unut (yeni kart yap)</span></button>
 <small class="rv-sm">${esc(w.tags||'etiket yok')} · ${sc(w).lapses||0} kez unutuldu · ${sc(w).reps||0} tekrar${conf().fsrs&&fsrsInfo(sc(w))?'<br>'+fsrsInfo(sc(w)):''}</small>`)}

// Anki dosyasından not türü, ayarlar ve zamanlama
function ankiMeta(db,l){const col=db.exec('select models,dconf,decks,crt from col')[0].values[0],v18=!col[0]||col[0]==='{}'||col[0]==='',vm=v18?v18Meta(db):null,models=v18?vm.models:JSON.parse(col[0]),dconf=v18?{}:JSON.parse(col[1]),decks=v18?vm.decks:JSON.parse(col[2]),crt=col[3]*1000;
 D.models=D.models||{};for(const[id,m]of Object.entries(models)){if(v18&&D.models[id]&&D.models[id].tmpls&&D.models[id].tmpls.length&&D.models[id].tmpls[0].qfmt)continue;D.models[id]={raw:v18?(D.models[id]&&D.models[id].raw||null):m,name:m.name,flds:m.flds.map(x=>x&&x.name),tmpls:m.tmpls.filter(Boolean).map(t=>({name:t.name,qfmt:t.qfmt,afmt:t.afmt})),css:m.css}}
 const rows=db.exec('select c.nid,c.did,c.ord,c.type,c.queue,c.due,c.ivl,c.factor,c.reps,c.lapses,c.left,n.mid,n.flds,n.tags,n.guid,c.id,c.flags,c.data from cards c join notes n on c.nid=n.id order by c.due')[0];
 const out={},firstConf=rows&&decks[rows.values[0][1]]&&dconf[decks[rows.values[0][1]].conf];
 if(firstConf&&!D.conf){const g=firstConf;D.conf={new:{delays:g.new.delays,ints:g.new.ints,initialFactor:g.new.initialFactor,perDay:g.new.perDay},rev:{perDay:g.rev.perDay,ease4:g.rev.ease4,hardFactor:g.rev.hardFactor||1.2,ivlFct:g.rev.ivlFct||1,maxIvl:g.rev.maxIvl||36500},lapse:{delays:g.lapse.delays,mult:g.lapse.mult,minInt:g.lapse.minInt,leechFails:g.lapse.leechFails||8,leechAction:g.lapse.leechAction!=null?g.lapse.leechAction:1},learnAhead:20,rollover:4}}
 let pos=Date.now();
 for(const[nid,did,ord,type,queue,due,ivl,factor,reps,lapses,left,mid,flds,tags,guid,cid,cflags,cdata]of(rows?rows.values:[])){if(out[nid])continue;
  const dl=type===3?conf().lapse.delays:conf().new.delays,dayDue=dayStart(crt+due*DAY+DAY/2),secDue=due*1000;
  const s=type===0?{t:0,due:0,ivl:0,fac:0,reps,lapses,step:0,pos:pos++}:type===2?{t:2,due:dayDue,ivl,fac:factor||2500,reps,lapses,step:0}:{t:type,due:queue===1?secDue:dayDue,ivl,fac:factor||2500,reps,lapses,step:Math.max(0,dl.length-left%1000)};
  let fs={};try{fs=JSON.parse(cdata||'{}')}catch(e){}if(fs.s&&s.t!==0){s.stab=fs.s;s.diff=fs.d;s.lr=s.t===2?s.due-ivl*DAY:Date.now()}
  out[nid]={flag:cflags&7,note:{mid:String(mid),f:flds.split('\x1f'),ord,guid,nid,cid},deck:decks[did]?decks[did].name:'Anki',tags:tags.trim(),sc:s,susp0:queue===-1}}
 return out}

// --- Yeni Anki biçimi (.apkg içinde collection.anki21b, zstd sıkıştırmalı; Anki 2.1.50+) ---
let zstdP=null;function needZstd(){return zstdP||(zstdP=new Promise((ok,no)=>{if(window.fzstd)return ok(window.fzstd);const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/fzstd@0.1.1/umd/index.js';sc.onload=()=>ok(window.fzstd);sc.onerror=()=>{zstdP=null;no(new Error('Açıcı yüklenemedi (internet gerekli)'))};document.head.appendChild(sc)}))}
const unz=async u8=>(await needZstd()).decompress(u8);
// Küçük protobuf okuyucu: alan no → [değerler]
function pbRead(b){const out={};let i=0;const vint=()=>{let x=0,m=1,c;do{c=b[i++];x+=(c&127)*m;m*=128}while(c&128);return x};
 while(i<b.length){const key=vint(),f=Math.floor(key/8),t=key&7;let v;if(t===0)v=vint();else if(t===2){const n=vint();v=b.subarray(i,i+n);i+=n}else if(t===5){i+=4;continue}else if(t===1){i+=8;continue}else break;(out[f]=out[f]||[]).push(v)}return out}
const pbStr=u=>u?new TextDecoder().decode(u):'';
async function apkgMedia(z){const mf=z.file('media');if(!mf)return{};const raw=await mf.async('uint8array');
 if(raw[0]===0x7b||raw[0]===0x20)try{return JSON.parse(new TextDecoder().decode(raw))}catch(e){}
 const pb=pbRead(await unz(raw)),map={};(pb[1]||[]).forEach((e,i)=>{const x=pbRead(e),nm=pbStr((x[1]||[])[0]),idx=(x[255]||[])[0];map[String(idx!=null?idx:i)]=nm});return map}
async function apkgFile(z,name,newFmt){const u=await z.file(name).async('uint8array');return newFmt?await unz(u):u}
// v18 veritabanı: unicase sıralamasını kaldır (sql.js bilmiyor), alan/şablon/deste bilgilerini col tablosu biçimine çevir
function v18Fix(SQL,db){db.exec("PRAGMA writable_schema=ON;UPDATE sqlite_master SET sql=replace(sql,' COLLATE unicase','') WHERE sql LIKE '%unicase%';PRAGMA writable_schema=OFF;");const d2=new SQL.Database(db.export());db.close();return d2}
function v18Meta(db){const models={},decks={};const nt=(db.exec('select id,name,config from notetypes')[0]||{values:[]}).values;
 for(const[id,name,cfg]of nt){const c=pbRead(cfg);models[id]={name,css:pbStr((c[3]||[])[0]),flds:[],tmpls:[]}}
 for(const[ntid,ord,name]of(db.exec('select ntid,ord,name from fields order by ntid,ord')[0]||{values:[]}).values)if(models[ntid])models[ntid].flds[ord]={name};
 for(const[ntid,ord,name,cfg]of(db.exec('select ntid,ord,name,config from templates order by ntid,ord')[0]||{values:[]}).values)if(models[ntid]){const c=pbRead(cfg);models[ntid].tmpls[ord]={name,qfmt:pbStr((c[1]||[])[0]),afmt:pbStr((c[2]||[])[0])}}
 for(const[id,name]of(db.exec('select id,name from decks')[0]||{values:[]}).values)decks[id]={name:String(name).split('\x1f').join('::'),conf:1};return{models,decks}}

// A read-only APKG scan. Do not call ankiMeta here: it installs models and settings.
function lxPhotoParts(raw){
 const t=document.createElement('template');t.innerHTML=raw||'';
 const root=t.content;
 const imgs=[...root.querySelectorAll('img')].map(e=>e.getAttribute('src')||'');
 const tr=[...root.querySelectorAll('.strz,.xtr,span[style*="display:none"],span[style*="display: none"]')].map(e=>e.textContent.trim().replace(/^\((.*)\)$/,'$1'));
 root.querySelectorAll('script,style,.strz,.xtr,span[onclick],span[style*="display:none"],span[style*="display: none"]').forEach(e=>e.remove());
 const lines=txt(root).split('\n').map(s=>s.replace(/^\s*\d+[.)]\s*/,'').replace(/🇹🇷/gu,'').trim()).filter(Boolean);
 return {lines,imgs,tr}
}
function lxPhotoSource(fields,names,l){
 const read=name=>fields[names.indexOf(name)]||'';
 const word=lxPhotoParts(read('Kelime')).lines[0]||'';
 const w=l==='de'?word.replace(/^(der|die|das)\s+/i,'').split(',')[0]:word;
 const cs=lxPhotoParts(read('Cümle'));
 return {key:wkey(l,w),w,imgs:lxPhotoParts(read('Resim')).imgs,means:lxPhotoParts(read('Türkçe')).lines,ex:cs.lines,tr:cs.tr}
}
const lxPhotoNorm=s=>String(s||'').normalize('NFC').replace(/<[^>]+>/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const lxPhotoEqual=(a,b)=>a.length===b.length&&a.every((s,i)=>lxPhotoNorm(s)&&lxPhotoNorm(s)===lxPhotoNorm(b[i]));
const lxPhotoOld=w=>w.imgs?.length?w.imgs:w.img?[w.img]:[];
function lxPhotoCompare(w,r,models){
 const fields=models?.[w.note?.mid]?.flds||[],i=fields.indexOf('Resim'),j=fields.indexOf('Cümle');
 const old=lxPhotoOld(w),means=senseList(w.tr),cs=w.note?lxPhotoParts(w.note.f?.[j]).lines:senseList(w.ex);
 const fail=why=>({why,old,cs,i,j});
 if(w.note&&(i<0||j<0||!Array.isArray(w.note.f)||fields.length!==w.note.f.length))return fail('Kart şablonu farklı');
 if(w.note){
  const raw=w.note.f[i]||'',refs=lxPhotoParts(raw).imgs;
  if(JSON.stringify(refs)!==JSON.stringify(old)||/\[sound:|<(audio|video)\b/i.test(raw))return fail('Resim alanı farklı');
  if(!lxPhotoEqual(lxPhotoParts(w.note.f[fields.indexOf('Türkçe')]).lines,means))return fail('Kart ve sözlük anlamları farklı')
 }
 if(!lxPhotoEqual(means,r.means)||means.some(s=>/^(x|anlam yok)$/i.test(s.trim()))||means.length!==r.imgs.length||!means.length||new Set(r.imgs).size!==r.imgs.length||old.length>r.imgs.length)return fail('Anlam sırası veya resim sayısı farklı');
 if(new Set(r.ex.map(lxPhotoNorm)).size!==r.ex.length)return fail('Örnek sırası belirsiz');
 if(!lxPhotoEqual(cs,r.ex)||cs.length!==means.length||r.ex.some(s=>/^(x|anlam yok)$/i.test(s)||/\s\/\s/.test(s)))return fail('Cümle eksik veya farklı');
 const ex=senseList(w.ex);
 if(ex.length&&!lxPhotoEqual(ex,cs.slice(0,ex.length))||w.aiSenses?.some((s,a)=>s?.ex&&lxPhotoNorm(s.ex)!==lxPhotoNorm(cs[a])))return fail('Kayıtlı örnekler farklı');
 return fail('')
}
async function lxPhotoRead(f,l,progress){
 const z=await JSZip.loadAsync(f),modern=!!z.file('collection.anki21b'),col=z.file('collection.anki21b')||z.file('collection.anki21')||z.file('collection.anki2');
 if(!col)throw Error('Anki koleksiyonu bulunamadı.');
 const SQL=await initSqlJs(),raw=await col.async('uint8array');
 let db=new SQL.Database(modern?await unz(raw):raw),models,rows;
 try{
  if(modern)db=v18Fix(SQL,db);
  const defs=db.exec('select models from col')[0]?.values[0][0];
  models=defs&&defs!=='{}'?JSON.parse(defs):v18Meta(db).models;
  rows=db.exec('select id,mid,flds from notes')[0]?.values||[]
 }finally{db.close()}
 const files=new Map();
 for(const [i,name] of Object.entries(await apkgMedia(z)))if(/^\d+$/.test(i)&&z.file(i))files.set(name,files.has(name)?null:i);
 const seen=new Map(),items=[];let skipped=0;
 for(let a=0;a<rows.length;a++){
  if(a%100===0){progress.textContent=a+' / '+rows.length;await new Promise(ok=>setTimeout(ok,0))}
  const [,mid,raw]=rows[a],names=models[mid]?.flds?.map(x=>x?.name)||[];
  const r=lxPhotoSource(raw.split('\x1f'),names,l),w=D.words[r.key];
  if(!r.w||!w||w.of||w.sn||!r.imgs.length||nk(w.w)!==nk(r.w)){skipped++;continue}
  const item={...r,...lxPhotoCompare(w,r,D.models),rev:lxRevision(w)};
  if(r.w.normalize('NFC').toLowerCase()!==w.w.normalize('NFC').toLowerCase())item.why='Kart başlığı farklı';
  if(r.imgs.some(n=>!files.get(n)||!(/\.(png|webp|gif|jpe?g)$/i.test(n))))item.why='Medya eksik veya desteklenmiyor';
  if(seen.has(r.key))item.why=seen.get(r.key).why='Aynı kelime birden fazla notta';
  seen.set(r.key,item);items.push(item)
 }
 return {items,skipped,async read(name){
  if(!files.get(name))throw Error('Resim dosyası bulunamadı.');
  const data=await apkgFile(z,files.get(name),modern);
  const blob=new Blob([data],{type:MIME[name.split('.').pop().toLowerCase()]});
  const bitmap=await createImageBitmap(blob);bitmap.close();
  return blob
 }}
}
async function lxPhotoHash(blob){
 const hash=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer());
 return Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('')
}
function lxPhotoPatch(w,names,idx){
 const next={...w,img:names[0],imgs:names,imgAt:Date.now()};
 if(w.note){
  const f=w.note.f.slice(),raw=f[idx]||'';let n=0;
  const replaced=raw.replace(/(<img\b[^>]*?\s+src\s*=\s*)(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,(_,prefix)=>prefix+'"'+names[n++]+'"');
  // v671: nottaki <img> sayısı sözlükteki resim sayısıyla aynı değilse (ör. notta emoji var, resim yalnız sözlükte) alan baştan kurulur; eskiden 'Resim alanı okunamadı' deyip kartı atlıyordu
  if(n!==lxPhotoOld(w).length){const rest=raw.replace(/<img\b[^>]*>/gi,''),keep=/[\p{L}\p{N}]/u.test(rest.replace(/<[^>]+>/g,''))?rest:'';f[idx]=keep+names.map(k=>'<img src="'+k+'">').join('')}
  else f[idx]=replaced+names.slice(n).map(k=>'<img src="'+k+'">').join('');
  if(JSON.stringify(lxPhotoParts(f[idx]).imgs)!==JSON.stringify(names))throw Error('Resim sırası doğrulanamadı.');
  next.note={...w.note,f}
 }
 return next
}
async function lxPhotoCommit(scan,items,progress){
 const changes=new Map(),children=new Map(),pending=new Map();
 for(const [k,w] of Object.entries(D.words))if(w.of&&w.sn){
  if(!children.has(w.of))children.set(w.of,[]);
  children.get(w.of).push([k,w])
 }
 let count=0,unchanged=0,skipped=0;
 for(const r of items){
  const w=D.words[r.key];
  if(r.why||!w||lxRevision(w)!==r.rev||lxPhotoCompare(w,r,D.models).why){skipped++;continue}
  const kids=children.get(r.key)||[];
  if(kids.some(([,x])=>x.note||!r.means[x.sn-1]||lxPhotoNorm(x.tr)!==lxPhotoNorm(r.means[x.sn-1])||x.ex&&lxPhotoNorm(x.ex)!==lxPhotoNorm(r.ex[x.sn-1])||lxPhotoOld(x).length>1||x.img&&x.img!==r.old[x.sn-1])){skipped++;continue}
  const names=[],digests=new Set(),staged=new Map();
  try{
   for(const [i,n] of r.imgs.entries()){
    const b=await scan.read(n),h=await lxPhotoHash(b),old=r.old[i]&&await getImg(r.old[i]);
    if(digests.has(h))throw Error('Tekrarlanan resim');digests.add(h);
    if(old&&await lxPhotoHash(old)===h){names.push(r.old[i]);continue}
    const name='lxpic_'+h+'.'+n.split('.').pop().toLowerCase();
    const existing=await getImg(name);
    if(existing&&await lxPhotoHash(existing)!==h)throw Error('Resim adı çakıştı.');
    if(!existing)staged.set(name,b);
    names.push(name)
   }
   if(new Set(names).size!==names.length)throw Error('Tekrarlanan resim');
   if(JSON.stringify(names)===JSON.stringify(r.old)){unchanged++;continue}
   changes.set(r.key,[w,lxPhotoPatch(w,names,r.i),r.rev]);
   for(const [name,b] of staged)pending.set(name,b);
   for(const [k,x] of kids)changes.set(k,[x,lxPhotoPatch(x,[names[x.sn-1]],-1),lxRevision(x)]);
   count++
  }catch(e){skipped++;continue}
  if(pending.size>=20){await putImgs([...pending]);pending.clear()}
  progress.textContent=count+' kart hazırlandı'
 }
 if(pending.size)await putImgs([...pending]);
 if(count){
  if(saving&&typeof lxSaveWait==='function')await lxSaveWait();if(noSave||saving||window.lexoraRestoreStale?.())throw Error('Kayıt meşgul. Tekrar dene.');
  const words={...D.words};
  for(const [k,[old,next,rev]] of changes){
   if(words[k]!==old||lxRevision(old)!==rev)throw Error('Kart değişti. Dosyayı tekrar seç.');
   words[k]={...old,img:next.img,imgs:next.imgs,imgAt:next.imgAt,...(old.note?{note:next.note}:{})}
  }
  clearTimeout(saveT);saving=true;
  try{await restoreKv(s=>s.put({...D,words},'D'));D.words=words}finally{saving=false;save()}
 }
 return count+' kartın resmi güncellendi. '+unchanged+' aynı kaldı. '+skipped+' atlandı.'
}
function lxPhotoDialog(title){
 const d=document.createElement('dialog');
 d.style.cssText='width:min(94vw,490px);max-height:90dvh;box-sizing:border-box;padding:16px;border:1px solid #81949365;border-radius:20px;background:var(--bg,#fff);color:inherit;overflow-wrap:anywhere';
 d.innerHTML='<h3 style="margin:0 0 10px">'+esc(title)+'</h3><div role="status"></div><section></section><footer style="display:flex;flex-wrap:wrap;gap:6px;margin-top:12px"></footer>';
 const button=(s,fn,primary=false)=>{
  const b=document.createElement('button');b.textContent=s;b.type='button';b.className='lx-btn '+(primary?'lx-btn-primary':'lx-btn-secondary');
  b.style.cssText='min-height:46px;flex:1 1 auto;white-space:normal';b.onclick=fn;d.querySelector('footer').append(b);return b
 };
 const out=d.querySelector('div'),body=d.querySelector('section'),urls=[];
 function clear(){body.replaceChildren();urls.splice(0).forEach(url=>URL.revokeObjectURL(url))}
 function show(label,text,blobs){
  const block=document.createElement('div');block.style.cssText='padding:10px 0;border-top:1px solid #82969955';
  const h=document.createElement('b');h.textContent=label;block.append(h);body.append(block);
  blobs.forEach((b,i)=>{
   const img=document.createElement('img');img.alt=(i+1)+'. resim';img.style.cssText='width:30%;max-height:110px;object-fit:contain;border-radius:8px;margin:4px';if(!i)block.append(document.createElement('br'));block.append(img);
   Promise.resolve(b).then(blob=>{if(blob&&img.isConnected){const u=URL.createObjectURL(blob);urls.push(u);img.src=u}}).catch(()=>{})
  });
  const p=document.createElement('div');p.style.whiteSpace='pre-line';p.textContent=text;block.append(p)
 }
 function lock(v){d.oncancel=v?e=>e.preventDefault():null;d.querySelectorAll('button').forEach(b=>b.disabled=v)}
 d.onclose=()=>{clear();d.remove()};document.body.append(d);d.showModal();
 return {d,button,show,body,out,clear,lock}
}
async function lxPhotoImport(file,l){
 const ui=lxPhotoDialog('Resimleri karşılaştır · '+l.toUpperCase()),{d,button,show,out,clear,lock}=ui;
 const close=button('Kapat',()=>d.close());
 try{
  out.textContent='Deste okunuyor…';const scan=await lxPhotoRead(file,l,out);if(!d.open)return;
  const safe=scan.items.filter(r=>!r.why),issues=scan.items.filter(r=>r.why);
  let list=issues.length?issues:safe,pos=0;
  const render=()=>{
   clear();out.textContent=safe.length+' eşleşme · '+issues.length+' inceleme · '+scan.skipped+' kapsam dışı';
   if(!list.length)return;
   const r=list[pos],w=D.words[r.key],fmt=a=>a.map((x,i)=>(i+1)+'. '+x).join('\n');
   show((pos+1)+' / '+list.length+' · '+r.w,r.why||'Anlam ve örnek sırası eşleşti.',[]);
   show('Lexora',[(w?.tr||''),fmt(r.cs)||'Kartta cümle yok',w?.ex&&lxPhotoNorm(w.ex)!==lxPhotoNorm(r.cs.join(' '))?'Kayıtlı örnek · '+w.ex:''].filter(Boolean).join('\n'),r.old.map(n=>getImg(n)));
   show('APKG',r.means.join(' / ')+'\n'+(fmt(r.ex)||'Örnek yok'),r.imgs.map(n=>scan.read(n)));
   d.scrollTop=0
  };
  if(scan.items.length){
   button('Önceki',()=>{pos=(pos+list.length-1)%list.length;render()});
   button('Sonraki',()=>{pos=(pos+1)%list.length;render()});
   if(safe.length&&issues.length)button('Eşleşenleri göster',e=>{list=list===issues?safe:issues;e.currentTarget.textContent=list===issues?'Eşleşenleri göster':'Farkları göster';pos=0;render()})
  }
  if(safe.length)button('Eşleşen resimleri güncelle',async()=>{
   if(!confirm(safe.length+' kartın eşleşen resimleri işlenecek. Cümleler ve ilerleme korunacak. Devam edilsin mi?'))return;
   lock(true);clear();out.textContent='Resimler doğrulanıyor…';
   try{
    const result=await window.lxRepairGuard(()=>lxPhotoCommit(scan,safe,out));
    out.textContent=result+' İncelemeye ayrılan '+issues.length+' kart korunuyor.';
    const status=document.getElementById('lxPhotoStatus');if(status)status.textContent=out.textContent
   }catch(e){out.textContent='Güncelleme durdu. '+e.message}
   finally{lock(false);d.querySelector('footer').replaceChildren(close)}
  },true);
  render()
 }catch(e){out.textContent='Dosya okunamadı. '+e.message}
}
// Independent manual recovery. No APKG field is ever used as a sentence.
function lxMissingCaption(w,models){
 const fields=models?.[w.note?.mid]?.flds,i=fields?.indexOf('Cümle')??-1;
 if(i<0||!w.note.f?.[i]||!w.ex||w.of||!lxPhotoOld(w).length||!lxPhotoNorm(w.ex)||/\s\/\s|\n/.test(w.ex))return null;
 const raw=w.note.f[i],marks=[...raw.matchAll(/<b\b[^>]*>\s*\d+[.)]\s*<\/b>/gi)];
 if(marks.some((m,i)=>Number(m[0].split('>')[1].match(/\d+/)?.[0])!==i+1))return null;
 if(marks.length&&(!/>\s*1[.)]/.test(marks[0][0])||lxText(raw.slice(0,marks[0].index))))return null;
 const first=marks.length?raw.slice(marks[0].index+marks[0][0].length,marks[1]?.index):raw;
 if(!/^(?:\(\s*\)|🇹🇷)?$/.test(lxText(first))||/<(?:img|audio|video)\b|\[sound:/i.test(first))return null;
 if(w.aiSenses?.[0]?.ex&&lxPhotoNorm(w.aiSenses[0].ex)!==lxPhotoNorm(w.ex))return null;
 const at=marks.length?marks[0].index+marks[0][0].length:0;
 return {i,raw,at,end:at+first.length}
}
function lxCaptionNext(w,slot,l){
 const {i,raw,at,end}=slot,f=w.note.f.slice(),ai=(w.aiSenses||[]).slice(),prev=ai[0]||{};
 const ex=lxRepairBold(lxText(w.ex),[w.w]),tr=esc(lxText(prev.tr||w.extr||''));
 const line=ex+(!tr?'':' <span '+TOG+'>🇹🇷</span><span style="display:none">'+tr+'</span>');
 const tail=raw.slice(end),separator=raw.slice(at,end).match(/<\/div>\s*<div\b[^>]*>\s*$/i)?.[0]||'<br>';
 f[i]=raw.slice(0,at)+' '+line+(tail?separator+tail:at&&/<div\b/i.test(raw.slice(0,at))?'</div>':'');
 ai[0]={...prev,ex:w.ex,tr:prev.tr||w.extr||''};
 return {...w,aiSenses:ai,note:{...w.note,f},amod:Date.now()}
}
function lxReviewCaptions(l){
 const {d,button,show,out,clear,lock}=lxPhotoDialog('Eksik ilk cümle · '+l.toUpperCase());
 const keys=Object.keys(D.words).filter(k=>k.startsWith(l+':')&&[1,2].includes(D.words[k].s)&&lxMissingCaption(D.words[k],D.models));
 let pos=0,rev;
 function drawOne(){
  clear();out.textContent=keys.length?'Kart '+(pos+1)+' / '+keys.length+' · Resmi ve anlamı kontrol et.':'Kayıtlı örneği olan başka boş ilk cümle bulunamadı.';
  if(!keys.length)return;
  const w=D.words[keys[pos]];rev=lxRevision(w);
  show(w.w,w.tr||'',lxPhotoOld(w).slice(0,1).map(n=>getImg(n)));
  show('Kayıtlı ilk örnek',[w.ex,w.aiSenses?.[0]?.tr||w.extr].filter(Boolean).join('\n'),[]);
  d.scrollTop=0
 }
 const close=button('Kapat',()=>d.close());
 if(keys.length){
  button('Atla',()=>{pos=(pos+1)%keys.length;drawOne()});
  button('İlk cümleyi geri getir',async()=>{
   if(!confirm('Bu kayıtlı örnek ilk resim ve anlamla uyumlu mu? Sadece bu kartın boş ilk cümlesi doldurulacak.'))return;
   lock(true);
   try{
    await window.lxRepairGuard(async()=>{
     const k=keys[pos],w=D.words[k],slot=w&&lxMissingCaption(w,D.models);
     if(!slot||lxRevision(w)!==rev||noSave||saving||window.lexoraRestoreStale?.())throw Error('Kartı yeniden açıp kontrol et.');
     const words={...D.words,[k]:lxCaptionNext(w,slot,l)};
     clearTimeout(saveT);saving=true;
     try{await restoreKv(s=>s.put({...D,words},'D'));D.words=words}finally{saving=false;save()}
    });
    keys.splice(pos,1);if(pos>=keys.length)pos=0;drawOne();
    if(!keys.length)d.querySelector('footer').replaceChildren(close)
   }catch(e){out.textContent=e.message}finally{lock(false)}
  },true)
 }
 drawOne()
}

function lxCoinChip(){try{const l=statsLang(),k=dkey(),f=coinsF(k,l),g=cgoal(),p=Math.min(100,Math.round(100*f/g));return`<span class="rcoin${f>=g?' done':''}" style="--p:${p}" title="Bugünkü coin hedefi">🪙 ${Math.floor(f)}</span>`}catch(e){return''}}

// v858: önceden 'bildim' denip sonra seviyesi düşürülen ama askıda kalan kelimeler bir kez geri alınır. Yalnız son tekrar kaydı 'bildim' olanlar; elle ya da Anki'den askıya alınanlara dokunulmaz
window.lxKnBackFix=function(){if(D.knb857)return 0;const L=new Map();for(const r of D.revlog||[])L.set(r.k,r);let n=0;for(const[k,r]of L){const w=D.words[k];if(r.kn&&w&&w.s===1&&w.susp){w.susp=false;n++}}D.knb857=1;if(n){DV++}save();return n};
setTimeout(function f(){if(!window.booted){setTimeout(f,3000);return}try{lxKnBackFix()}catch(e){}},9000);
