// v1116 (kılavuz O55, Pilot 28.12 11:54–11:59): DERS HAZIRLIĞI. Ders eklenince ya da açılınca iş kendiliğinden gider, ajan ("Ders hazırlama Lexora") hemen başlatılır, bitince dersin kapağına "Hazır" işareti gelir.
// Her bilginin TEK sahibi vardır: cümledeki anlam, ad/öbek kararı, cümle çevirisi düzeltmesi ve dersin gramer soruları bu ajanındır. Kelime kartı "Metin tamamlama", çekimli biçim "Biçim çevirileri", emoji "Emoji düzeltme", kök "Kök denetimi" görevinindir; bu dosya onlara dokunmaz.
// O56/O73: Drive agent, then scheduled Drive backup. Manual clipboard import remains available.


// TETİKLEYENLER (v1143, O76): yeni ders (metin, belge, YouTube; altyazısı sonradan gelen video da), ilk kez açılan ders, metni düzenlenen ders, okunan dersin ardındaki 2 ders. BAŞLATMAZ: uygulamayı açmak, hazır dersi yeniden açmak, kursu topluca eklemek, ders adını değiştirmek.
// Durum: '' (sırada değil) | 'wait' (hazırlanıyor) | 'ok' (anlam + çeviri + varsa gramer hazır). İş ve cevap anlamdepo.js ile gramerdepo.js yolundan gider.
(function(){
const SRV='https://lexora.askarhanifi.workers.dev/r/',COOL=6*6e4/* ajan çalışırken yeniden başlatma aralığı; işi bitmişse 1 dakika (busyA) */,DUR=4*6e4,STEP=[20*6e4,36e5,3*36e5,6*36e5]/* v1143 (O76): cevabı gelmeyen iş için yeniden başlatma aralıkları */,said=new Set(),last=new Map();let seen=null,trySend=0,tryGram=0,tryTake=0,run=false;
const C=()=>window.lxCumAnlam,gst=()=>typeof lxGuest==='function'&&lxGuest(),on=()=>typeof D!=='undefined'&&window.booted&&C(),
 /* v1148 (O83): yapay zekâ desteği. hzMode: 'auto' (kendiliğinden gider) | 'man' (yalnız kullanıcı gönderince) | 'off' (hiç gitmez, dersi Lexora hazırlar) */hzMode=()=>D.hzAi===false?'off':D.hzMan?'man':'auto',
 drive=()=>{const P=C().st();return!!window.lxDrvTx&&(!gst()||!!window.lxKonukDers&&lxKonukDers.on())&&!!localStorage.getItem('lexora-gclient')&&!(P.df&&Date.now()-P.df>5*6e4)};


// Bu ders yapay zekâya gidebilir mi? Otomatikte: seçenek açıldıktan sonra eklenen ya da açılan ders (açınca eski dersler topluca gitmez). Ellede: yalnız gönder düğmesine basılan ders.
function gate(x){const m=hzMode();if(m==='off'||!x)return false;const P=C().st();if((P.mq||{})[x.id])return true;return m==='auto'&&(!D.hzAt||Math.max(P.nw[x.id]||0,P.open[x.id]||0)>=D.hzAt)}
function setMode(m){const o=hzMode();if(m===o)return;D.hzAi=m!=='off';D.hzMan=m==='man';if(m==='auto'){D.hzAt=Date.now();const P=C().st(),x=['lesson','vlesson'].includes(tab)&&D.texts[cur];for(const k of Object.keys(P.nw))if(!(P.mq||{})[k])delete P.nw[k];if(x&&P.open[x.id])P.open[x.id]=Date.now()}save();paint();watch()}
function gram(x){try{if(!window.lxGramDepo||typeof GR==='undefined'||!GR[x.l])return true;const G=D.gramPrep||{},h=lxGramDepo.key(x);if((G.got||{})[h]!=null)return true;return lxGramDepo.sents(x).filter(s=>s.length<=300&&(s.match(/[\p{L}\p{M}]+/gu)||[]).length>=4).length<4}catch(e){return true}}
function state(x){try{if(!x||!x.id||!on())return'';const P=D.anPrep;if(!P||!P.pv)return'';const by=(P.by||{})[x.id];if((P.cl||{})[x.id])return'wait';if(C().ready(x,P))return'ok';/* v1128: hazır ders, başka bir pakette yeniden sorulsa da hazırdır (Hazır yazarken "hazır değil" uyarısı çıkıyordu). */ /* v1127: anlam, çeviri ve öbekler bitince ders hazırdır; gramer soruları arkadan gelir, işareti bekletmez */if(!drive()||!gate(x)&&!C().flying(P,x.id)||gst()&&lxKonukDers.full(x))return'';return P.wait&&C().flying(P,x.id)||P.nw&&P.nw[x.id]||P.pos&&P.pos[x.id]?'wait':''}catch(e){return''}}
/* v1150 (O83): gönderme düğmesi Drive bağlıysa hep görünür; son gönderim takılmış olsa da kullanıcı elle yeniden deneyebilir */const link=()=>{try{return!!window.lxDrvTx&&(!gst()||!!window.lxKonukDers&&lxKonukDers.on())&&!!localStorage.getItem('lexora-gclient')}catch(e){return false}};
const rank=()=>{const m=new Map();try{const g=C().group();g.next.forEach(x=>m.set(x,1));g.on.forEach(x=>m.set(x,2))}catch(e){}return m};
const inner=s=>s==='read'?lxIcon('sparkles','solo')+'<span>Okumaya hazır</span>':s==='ok'?lxIcon('sparkles','solo')+'<span>Hazır</span>':s==='wait'?lxIcon('clock','solo')+'<span>Hazırlanıyor</span>':s==='q'?lxIcon('clock','solo')+'<span>Sırada</span>':'';
/* v1128: henüz açılmamış, önden hazırlanacak ders "Sırada"dır; "Hazırlanıyor" yalnız ajanın şu an ilgilendiği (yeni eklenen / açılan) derstir */const show=x=>{const s=state(x);if(s==='ok'&&!gram(x))return 'read';if(s!=='wait')return s;const P=D.anPrep;return (P.cl||{})[x.id]||P.nw&&P.nw[x.id]||Object.entries(P.wait||{}).some(([b,w])=>/^on/.test(b)&&!w[4]&&w[2].includes(x.id))||P.open&&P.open[x.id]?'wait':'q'};
const WHO={ajan:'Drive üzerinden hazırlandı',ai:'Telefondaki yapay zekâ hazırladı',el:'Yapıştırdığın cevapla hazırlandı'};
function who(x){const P=D.anPrep||{},by=(P.by||{})[x.id]||'ajan',g=(P.log||{})[x.id],T=[];if(g){if(g.q)T.push(g.q+' anlam');if(g.u)T.push(g.u+' ad ve öbek');if(g.c)T.push(g.c+' çeviri');if(g.m)T.push(g.m+' satır temizliği')}const d=g&&new Date(g.at);return(gram(x)?'Anlam denetimi tamamlandı. ':'Okumaya hazır. Gramer denetimi henüz tamamlanmadı. ')+(WHO[by]||WHO.ajan)+(d?' ('+d.toLocaleDateString('tr',{day:'numeric',month:'long'})+' '+d.toLocaleTimeString('tr',{hour:'2-digit',minute:'2-digit'})+')':'')+(T.length?': '+T.join(', ')+'.':'.')}
window.lxHazB=t=>{const s=show(t);return`<i class="lx-hz${t.done?' lx-hz2':''}" data-hz="${esc(t.id||'')}" data-s="${s}"${s==='ok'?' title="Anlamlar, çeviri ve öbekler yapay zekâ ile denetlendi"':''}${s?'':' hidden'}>${inner(s)}</i>`};
function paint(){const R=document.querySelector('.vcoin .lx-hzr');if(R){const s=state(D.texts[cur])==='ok';R.toggleAttribute('hidden',!s);const b=R.closest('button');b.title=s?'Ders yapay zekâ ile hazırlandı · bugünkü ilerleme':'Bugünkü ilerleme'}document.querySelectorAll('.lx-hz[data-hz]').forEach(e=>{const x=D.texts.find(t=>t.id===e.dataset.hz),s=x?show(x):'';if(!x||e.dataset.s===s)return;e.dataset.s=s;e.hidden=!s;e.innerHTML=inner(s)})}
// Kalan süre: ajan anında başlatıldıysa önceki hazırlıkların ortalamasından; başlatılamadıysa süre yazılmaz
function eta(){const P=D.anPrep||{},now=Date.now(),d=P.du2||DUR;if(P.fr&&now-P.fr<27e5)return Math.max(2,Math.ceil((P.fr+d-now)/6e4));return 0/* ajan henüz başlamadı: süre bilinmez */}
const eTxt=()=>{const m=eta();return m?`yaklaşık ${m} dakika sonra hazır olur`:'yapay zekâ başlayınca hazırlanır'};
// Ajanı hemen başlat. Anahtar sunucudadır; sunucu isteği yapanın Drive'daki iş klasörünün sahibi olduğunu doğrular. Çalışan ajan bitirirken listeye yeniden baktığı için işi sürerken 6 dakikada, işi bitmişse 1 dakikada bir başlatılabilir.
const busyA=(P,now)=>!!P.fr&&now-P.fr<COOL&&Object.entries(P.wait||{}).some(([b,w])=>/^on/.test(b)&&w[0]<=P.fr+2e3);
async function fire(hard){const P=C().st(),now=Date.now();if(hzMode()==='off'||navigator.onLine===false)return false;if(!hard&&P.no&&now-P.no<864e5)return false;if(!hard&&+localStorage.getItem('lexora-rsrv-no2')>now)return false;if(P.fr&&now-P.fr<(hard?12e4:busyA(P,now)?COOL:6e4)){P.fq=1;return true}
 try{const token=await lxDrv.ftok(false),r=await fetch(SRV+'fire',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(gst()?{token,jobs:lxKonukDers.jobs()}:{token}),cache:'no-store'});if(r.status===403)P.no=now;/* Drive yanıtlarını almaya devam et, bir gün sonra yeniden denenir (geçici izin hatası ajanı kalıcı kapatmasın) */if(r.ok){delete P.no;P.fr=now;delete P.nf;delete P.fq;save();return true}P.nf=now+(r.status===429?18e5:36e5);localStorage.setItem('lexora-rsrv-no2',String(P.nf));return false}catch(e){localStorage.setItem('lexora-rsrv-no2',String(now+3e5));return false}}
const NO=/henüz tam hazır değil/,unTell=()=>document.querySelectorAll('.toast').forEach(e=>NO.test(e.textContent)&&e.remove());
/* v1163 (O91): kendiliğinden yapılan hazırlık okurken bildirilmez, anlam yerinde düzelir; yalnız dersi kendisi gönderen kullanıcıya haber verilir */const asked=id=>!!((D.anPrep||{}).mq||{})[id];
function tell(x){if(!x||!asked(x.id)||said.has(x.id)||state(x)!=='wait')return;said.add(x.id);const here=['lesson','vlesson'].includes(tab)&&D.texts[cur]===x;toast(here?`Bu ders henüz tam hazır değil, bazı anlamlar değişebilir. Okuyabilirsin; ${eTxt()}.`:`“${String(x.n||'Ders').slice(0,40)}” hazırlanıyor: ${eTxt()}.`,5200)}
// v1122 (Pilot 28.12 12:56: "manuel olarak yapay zekâya gönder"): "Dersi hazırla" penceresindeki düğme. Beklemeden gönderir ve ajanı başlatır; hazır dersi yeniden denetletir (kullanıcının seçtikleri kalır).
async function push(id){const x=D.texts.find(t=>t.id===id),b=document.getElementById('anlPush'),say=t=>{const e=document.getElementById('anlMsg');if(e)e.textContent=t};if(!x||!on()||hzMode()==='off')return;if(b)b.disabled=true;say('Gönderiliyor…');const P=C().st(),fly=C().flying(P,id);
 if(!fly){if(state(x)==='ok'){const L=[...(x.cues||[]).map(q=>String(q&&q.t||'').trim()),...(x.t?sentsOf(x).map(([a,c])=>x.t.slice(a,c).trim()):[])],S=D.ctxSense||{};for(const s of new Set(L))for(const w of new Set(s.match(/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*/gu)||[]))for(let n=0;n<6;n++){const r=S[ctxSenseKey(x.l,w,s,n)];if(r&&r.a&&!r.u&&!r.fx)r.a=2}}if(x.hz)x.hz.v=0;delete P.pv[id];delete P.pos[id];delete P.ns[id];P.nw[id]=Date.now()-6e5}(P.mq=P.mq||{})[id]=Date.now();/* elle gönderildi: otomatik kapalıyken de gider */
 for(let i=0;i<40&&run;i++)await new Promise(r=>setTimeout(r,250));if(!fly&&gst()&&lxKonukDers.full(x)){if(b)b.disabled=false;say('Bugünkü '+lxKonukDers.MAX+' ders hakkı doldu, yarın yeniden gönderebilirsin.');return}const n=fly?1:await C().send(true,1);if(n&&window.lxGramDepo)try{await lxGramDepo.send(false)}catch(e){}const f=n?await fire(true):false;if(b)b.disabled=false;said.add(id);say(!n?'Gönderilemedi. İnternetini ve Google Drive bağlantını denetle.':!f&&P.no?'Drive’a gönderildi. Ajan başlatılamadı. Yanıt bekleniyor, istersen aşağıdan elle hazırlayabilirsin.':f?`Gönderildi. ${eTxt()[0].toUpperCase()+eTxt().slice(1)}.`:`Gönderildi, sıraya girdi: ${eTxt()}.`);paint();watch()}
// Compatibility with cached clients. There is no provider SDK or phone-key fallback here.
async function local(x=D.texts[cur]){
 if(!x||!x.l||!on())return false;
 C().note(x);
 if(window.lxGramDepo)await lxGramDepo.warm(x);
 return true;
}
function need(){
 const x=['lesson','vlesson'].includes(tab)&&D.texts[cur],P=C().st();
 if(!x||!gate(x)||C().ready(x,P)||!C().group().on.includes(x))return null;
 return C().trReady(x)||Date.now()-(P.nw[x.id]||P.open[x.id]||0)>=9e4?x:null;
}
function hint(x){const P=C().st();if(said.has(x.id)||P.hint&&Date.now()-P.hint<864e5)return;said.add(x.id);P.hint=Date.now();toast('Bu dersin anlamları henüz denetlenmedi. ⋯ › Yapay zekâ ile çalış › “Dersi hazırla” ile ücretsiz hazırlayabilirsin.',5200)}
// Yeni ders: listede ilk kez içerikli görünen. Uygulama kapanmadan görülemeyen ders açılışta kayıtlı son dersin ardından bulunur.
function fresh(){const has=x=>x&&x.l&&x.l!=='tr'&&!x.keys&&x.src!=='hatalar'&&!x.ytPending&&(x.t||(x.cues||[]).length),P=C().st(),now=Date.now(),T=D.texts,add=[];
 if(!seen){seen=new Set();const i=P.tl?T.findIndex(x=>x&&x.id===P.tl):-1,pd=new Set(P.tp||[]);T.forEach((x,j)=>{if(!has(x))return;x.id=x.id||uid('t');if(i>=0&&j>i||pd.has(x.id))add.push(x);seen.add(x.id)})}
 else for(const x of T)if(has(x)&&!seen.has(x.id)){x.id=x.id||uid('t');seen.add(x.id);add.push(x)}
 /* v1143 (O76, Pilot 28.12 15:55): topluca eklenen kurs hazırlanmaz, dersi açılınca hazırlanır. Kütüphaneden birden çok ders: hiçbiri; kendi eklediği uzun metnin 3'ten çok parçası: yalnız ilki */
 const cn=new Map();add.forEach(x=>{const c=x.c||'',a=cn.get(c)||cn.set(c,[]).get(c);a.push(x)});for(const A of cn.values()){const lib=window.lxLesKind&&lxLesKind(A[0])==='lib';if(hzMode()==='auto')(A.length===1?A:lib?[]:A.length>3?A.slice(0,1):A).forEach(x=>{if(!C().ready(x,P))P.nw[x.id]=now})}const l=T.at(-1),tp=T.filter(x=>x&&x.ytPending&&x.id).map(x=>x.id).slice(-20);if(l&&(P.tl!==l.id||(P.tp||[]).join()!==tp.join())){P.tl=l.id;P.tp=tp;try{saveUi()}catch(e){}}}
// Ders temizliği (O57): okunan derste pencere açıkken, ses çalarken ya da video ekranında beklenir; başka zaman hemen
async function cardAll(){/* v1124 (L41) */const P=C().st(),T=P.tc=P.tc||{};if(!window.webCardOps)return;let t0=performance.now();for(const x of D.texts.slice()){if(T[x.id]||!x.id||!x.t)continue;/* v1209: çok ders varken ekranı kilitlemez */if(performance.now()-t0>8){await new Promise(r=>setTimeout(r,16));t0=performance.now()}const o=webCardOps(x);if(!o){T[x.id]=1;continue}const here=['lesson','vlesson'].includes(tab)&&D.texts[cur]===x;if(here&&(document.getElementById('sh2')||document.querySelector('#sh > *,#ankim')||[...document.querySelectorAll('audio')].some(a=>!a.paused)||window.speechSynthesis&&speechSynthesis.speaking))continue;
  const h=window.lxGramDepo?lxGramDepo.key(x):'',r=await lxLesClean(x,o);if(!r)continue;T[x.id]=1;if(r.del){if(window.lxGramDepo)try{await lxGramDepo.moved(h,x)}catch(e){}save();if(here){openL(cur);toast('Sayfadan gelen '+r.del+' gereksiz satır silindi.')}}return}}
async function tidyAll(){const P=C().st();for(const id of Object.keys(P.cl||{})){const x=D.texts.find(t=>t.id===id);if(!x){delete P.cl[id];continue}if(!C().ready(x,P))continue;const here=['lesson','vlesson'].includes(tab)&&D.texts[cur]===x;if(here&&(tab==='vlesson'||document.getElementById('sh2')||document.querySelector('#sh > *,#ankim')||[...document.querySelectorAll('audio')].some(a=>!a.paused)||window.speechSynthesis&&speechSynthesis.speaking))continue;
 let r=0;try{r=await C().tidy(x)}catch(e){console.error(e);delete P.cl[id]}if(r&&r.del+r.fix&&(here||P.open&&P.open[id]))toast(`Metin temizlendi: ${[r.del?r.del+' gereksiz satır silindi':'',r.fix?r.fix+' cümlede yazım düzeltildi':''].filter(Boolean).join(', ')}.`,4200)}}
// Sağ üstteki coin halkasının dışındaki yıldızlı çizgi: açık ders yapay zekâ ile hazırlanmışsa görünür
const STAR=(x,y,r)=>`<path d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z"/>`;
window.lxHazRing=()=>`<svg class="lx-hzr" viewBox="0 0 60 60" aria-hidden="true"${state(D.texts[cur])==='ok'?'':' hidden'}><defs><linearGradient id="lxHzG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6d5dfc"/><stop offset=".5" stop-color="#22b8cf"/><stop offset="1" stop-color="#f2b705"/></linearGradient></defs><circle cx="30" cy="30" r="26.5" fill="none" stroke="url(#lxHzG)" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="33.6 8.03" transform="rotate(-37.6 30 30)"/><g class="lx-hzs">${STAR(48.7,11.3,7.6)}${STAR(48.7,48.7,5)}${STAR(11.3,48.7,6.4)}${STAR(11.3,11.3,5)}</g></svg>`;
function watch(){const P=D.anPrep||{},ids=new Set([...Object.values(P.wait||{}).flatMap(w=>w[2]),...Object.keys(P.nw||{}),...last.keys()]);let ch=false;for(const id of ids){const x=D.texts.find(t=>t.id===id),s=state(x),o=last.get(id);if(s===o)continue;ch=true;last.set(id,s);if(s==='ok'&&o==='wait'){if(P.nw)delete P.nw[id];const here=['lesson','vlesson'].includes(tab)&&D.texts[cur]===x;if(here)unTell();if(asked(id)&&(here||P.open&&P.open[id]))toast(here?'Ders hazır: anlamlar, öbekler ve çeviri denetlendi.':`“${String(x.n||'Ders').slice(0,40)}” hazır.`,3600)}}
 if(ch)paint();const x=['lesson','vlesson'].includes(tab)&&D.texts[cur];/* süre, ajan başlatıldıktan sonra söylenir (yoksa saatlik çalışmaya göre uzun çıkıyordu) */if(x&&state(x)==='wait'&&!said.has(x.id)&&!(P.fq&&!(P.fr&&Date.now()-P.fr<6e4)&&!(+localStorage.getItem('lexora-rsrv-no2')>Date.now())&&drive()))tell(x)}
// v1143 (O76, Pilot 28.12 15:57: "kullanıcı tetikleyecekse zamanlayıcıya gerek var mı?"): zamanlayıcının yerini bu denetim tutar. Uygulama açıkken, gönderilmiş ama cevabı gelmemiş iş varsa ajan yeniden başlatılır: 20 dk, 1 sa, 3 sa, sonra 6 saatte bir. Bekleyen iş yoksa hiçbir şey yapılmaz.
function late(P,now){if(hzMode()==='off')return false;for(const[b,w]of Object.entries(P.wait||{})){if(!/^on/.test(b)||now-w[0]>3*864e5||now-w[0]<STEP[0])continue;if(w[2].some(id=>{const x=D.texts.find(t=>t.id===id);return x&&!C().ready(x,P)}))return true}
 const G=D.gramPrep||{};if(window.lxGramDepo&&G.sent)for(const x of rank().keys()){const h=lxGramDepo.key(x),t=G.sent[h];if(t&&(G.got||{})[h]==null&&now-t>STEP[0]&&now-t<3*864e5)return true}return false}
async function again(P,now){if(now-(P.fr||0)<STEP[Math.min(P.wd||0,3)]||+localStorage.getItem('lexora-rsrv-no2')>now||!late(P,now))return;if(await fire())P.wd=(P.wd||0)+1}
// Hazırlık dersin içinde saklanır (O77): hazır olan ve hazırlığı yenilenen ders, bir de az önce kapatılan ders (kullanıcının 📍 seçimleri)
let kLast=null,kErr=new Map();const kSg=(P,x)=>[((P.log||{})[x.id]||{}).at||0,C().hzHash(x),window.lxGramDepo?((D.gramPrep||{}).got||{})[lxGramDepo.key(x)]||0:0,P.ns[x.id]?1:0].join();
async function keepAll(P){const cx=['lesson','vlesson'].includes(tab)&&D.texts[cur]||null;if(cx&&cx!==kLast)C().unpack(cx);const L=[];if(kLast&&kLast!==cx&&D.texts.includes(kLast))L.push(kLast);kLast=cx;const G=D.gramPrep||{};
 for(const x of D.texts){if(L.length>=3)break;if(!x||!x.id||L.includes(x)||kErr.get(x.id)===kSg(P,x)||P.pv[x.id]!==C().PV||(P.cl||{})[x.id])continue;const z=C().hzOk(x)?x.hz:null;if(!z||z.s!==P.nsv&&P.ns[x.id]||((P.log||{})[x.id]||{}).at>z.at||!z.g&&window.lxGramDepo&&(G.got||{})[lxGramDepo.key(x)]>0)L.push(x)}
 for(const x of L){const g=kSg(P,x);try{await C().keep(x)}catch(e){console.error(e)}kErr.set(x.id,g)}}
async function tick(){if(!on()||run||document.visibilityState!=='visible')return;run=true;
 try{const P=C().st(),now=Date.now();fresh();await cardAll();
  if(['lesson','vlesson'].includes(tab)&&D.texts[cur])await local(D.texts[cur]);
  if(hzMode()!=='off'&&navigator.onLine!==false&&window.lxDrvTx&&(!gst()||!!window.lxKonukDers&&lxKonukDers.on())&&localStorage.getItem('lexora-gclient')){if(gst()&&['lesson','vlesson'].includes(tab)&&D.texts[cur]&&C().group().on.includes(D.texts[cur])&&!C().ready(D.texts[cur],P)&&lxKonukDers.full(D.texts[cur]))lxKonukDers.tell();if(P.df&&!C().pend())delete P.df;/* v1150: gönderilecek ders kalmadıysa eski gönderim hatası yolu kapalı tutmaz */if(now-trySend>9e3&&C().pend()){trySend=now;const W=C().group().on;if(await C().send(false,1)){delete P.df;if(window.lxGramDepo)await lxGramDepo.send(false);await fire();const x=['lesson','vlesson'].includes(tab)&&D.texts[cur];tell(x&&W.includes(x)?x:W.find(z=>P.nw[z.id]&&C().flying(P,z.id)))}else if(C().pend())P.df=P.df||now;else delete P.df}
   // A successful meaning upload can be followed by a failed grammar upload.
   // Retry independently using the same lesson and guest eligibility checks.
   if(hzMode()==='auto'&&window.lxGramDepo&&now-tryGram>60000&&group1(P)){
    tryGram=now;
    if(await lxGramDepo.send(false))await fire();
   }
   await again(P,now);
   if(P.fq&&now-(P.fr||0)>=(busyA(P,now)?COOL:6e4)){if(Object.keys(P.wait).some(b=>/^on/.test(b)&&P.wait[b][0]>(P.fr||0)))await fire();else delete P.fq}
   if(now-tryTake>(P.fr&&now-P.fr<12e5&&Object.keys(P.wait).some(b=>/^on/.test(b))?12e3:6e4)&&(Object.keys(P.wait).some(b=>/^on/.test(b))||group1(P))){tryTake=now;await C().take(false);if(window.lxGramDepo)await lxGramDepo.take(false);if(gst())await lxKonukDers.sweep()}}
  await tidyAll();await keepAll(P);watch();if(!drive()){const x=need();if(x&&['lesson','vlesson'].includes(tab)&&D.texts[cur]===x)hint(x)}}catch(e){console.error(e)}finally{run=false}}
const group1=P=>gst()?lxKonukDers.open().length>0:C().group().on.some(x=>C().ready(x,P)&&!gram(x));
window.lxHaz={link,mode:hzMode,gate,setMode,late,keepAll,skip:id=>{seen&&seen.add(id)},push,who,show,state,rank,eta,fire,tick,paint,local,need,drive,SRV};setInterval(tick,10000);window.addEventListener('online',()=>{trySend=0;setTimeout(tick,1500)});document.addEventListener('visibilitychange',()=>setTimeout(tick,1500));
})();

// v1148 (kılavuz O83–O85, Pilot 28.12 16:38: "Lexora hazırlamasıyla yapay zekâ sonrası arasındaki farkı tam görmek istiyorum"; "yapay zekâ desteği açık / kapalı, altında otomatik ve manuel")
(function(){
const H=window.lxHaz,C=()=>window.lxCumAnlam,P=()=>C().st(),low=t=>String(t||'').toLocaleLowerCase('tr').replace(/\([^)]*\)/g,' ').replace(/\s+/g,' ').replace(/^[\s,]+|[\s,]+$/g,'');
H.modeHtml=()=>{const m=H.mode(),D2=H.link();return`<label class="lx-crow lx-setrow lx-setswitch hz-sw"><span class="lx-crow-tx"><b>Yapay zekâ desteği</b><small>${m==='off'?'Kapalı: dersler yapay zekâya gitmez.':'Açık: anlam, çeviri, öbek ve adlar denetlenir.'}</small></span><input type="checkbox" role="switch" id="hzAi" ${m==='off'?'':'checked'} onchange="lxHaz.setMode(this.checked?(D.hzMan?'man':'auto'):'off');lxCumAnlam.open()"></label>${m!=='off'&&D2?`<div class="lx-seg hz-seg" role="group" aria-label="Gönderme biçimi">${[['auto','Otomatik'],['man','Elle']].map(([k,n])=>`<button type="button" data-hz-m="${k}" class="${m===k?'on':''}" aria-pressed="${m===k}" onclick="lxHaz.setMode('${k}');lxCumAnlam.open()">${n}</button>`).join('')}</div><small class="hz-tx">${m==='auto'?'Eklediğin ve açtığın ders kendiliğinden gider.':'Ders yalnız sen “Yapay zekâya gönder”e basınca gider.'}</small>`:''}`};
H.menuTx=()=>({auto:'Yapay zekâ desteği açık, otomatik',man:'Yapay zekâ desteği açık, sen gönderince',off:'Yapay zekâ desteği kapalı'})[H.mode()];
H.hasCmp=x=>{try{return!!(P().by||{})[x.id]&&C().ready(x)}catch(e){return false}};
// Lexora'nın tek başına ne yazacağı ŞU ANKİ kurallarla yeniden hesaplanır (ajanın kararları o an görülmez); saklanan eski bir kopya değildir, Lexora geliştikçe fark azalır.
// O78: one occurrence of a phrase, never a dictionary entry for its members.
H.units=function(l,s){
 const map=new Map(),S=D.ctxSense||{};if(!s||s.length>600||typeof ctxSenseKey!=='function')return map;
 const count=new Map(),tokens=[...s.matchAll(/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*/gu)].map(m=>{
  const w=m[0].toLowerCase(),n=count.get(w)||0;count.set(w,n+1);
  return {w,k:ctxSenseKey(l,w,s,n),i:m.index,end:m.index+m[0].length}
 });
 const candidates=[];
 if(l==='de'&&/^\s*[–—„“"]?\s*guten\s+tag\s*(?:[,!.?:;]|$)/i.test(s)&&tokens.length>=2){
  const members=tokens.slice(0,2),name=s.slice(members[0].i,members[1].end);
  candidates.push({name,members,k:members[0].k,greeting:true,tr:S[ctxSenseKey(l,name,s)]?.tr||'iyi günler',rank:-1})
 }
 tokens.forEach(({k},i)=>{
  const src=S[k];if(!src||src.rq||src.u||src.graded)return;
  const r=src.ph?src:src.choice?.r,ph=r?.ph;if(!ph||!r.tr)return;
  const words=ph.toLowerCase().trim().split(/\s+/);if(words.length<2)return;
  for(let a=Math.max(0,i-words.length+1);a<=i;a++){
   if(!words.every((w,j)=>tokens[a+j]?.w===w&&(!j||/^\s+$/.test(s.slice(tokens[a+j-1].end,tokens[a+j].i)))))continue;
   const members=tokens.slice(a,a+words.length),name=s.slice(members[0].i,members.at(-1).end);
   const exact=S[ctxSenseKey(l,name,s,tokens.slice(0,a).filter((_,b)=>words.every((w,j)=>tokens[b+j]?.w===w)).length)];
   const greeting=l==='de'&&/^guten\s+tag$/i.test(name)&&!a&&/^\s*([,!.?:;]|$)/.test(s.slice(members.at(-1).end));
   candidates.push({name,members,k,src,greeting,tr:exact?.u&&exact.tr||src.fx&&src.ph&&src.tr||exact?.tr||r.tr,
    rank:src.fx&&src.ph?2:src.ph?1:0});break
  }
 });
 candidates.sort((a,b)=>b.members.length-a.members.length||b.rank-a.rank).forEach(q=>{
  if(!q.members.some(t=>map.has(t.k)))q.members.forEach(t=>map.set(t.k,q))
 });
 return map
};
function cmp(x){const S=D.ctxSense||{},only={};for(const k in S)if(S[k]&&S[k].u)only[k]=S[k];const ham=window.__lxHam;let raw=[];D.ctxSense=only;window.__lxHam=1;try{raw=C().scan(x,1e5,1)}finally{D.ctxSense=S;window.__lxHam=ham}
 const groups=new Map(),W=[],F=P().fb||[];let n=0;for(const a of raw){const src=S[a.k];if(!src||src.u||src.graded||src.rq)continue;
 const f=src.fx&&(src.choice||F.find(z=>z.k===a.k)),r=f?f.r:src;if(!r||!r.a||r.rq||src.fx&&!f)continue;
 n++;let ai=r.tr||'';if(!ai&&r.st)ai=String(r.st).split(/[,;]/)[0];if(!ai)continue;
 if(!groups.has(a.s))groups.set(a.s,H.units(x.l,a.s));
 const q=groups.get(a.s).get(a.k);
 if(q&&(q.k!==a.k||!r.ph||src.fx&&!src.ph))continue;
 const ph=q?.name||r.ph||'',both=!!ph;
 let lx=a.p||'';
 if(ph){
  // Compare like with like. A literal member meaning is never the alternative.
  lx=q?.greeting?'iyi günler':'';
  if(!lx)try{lx=String(lxGlossGet(x.l,ph.toLowerCase())||'').split('|')[0].trim()}catch(_){}
  if(f&&src.ph)lx=f.lx;
  if(!lx||q?.greeting&&[ai,lx].every(t=>/^(iyi günler|merhaba)[.!]?$/u.test(low(t))))continue;
 }else if(f)lx=f.lx;
 if(low(ai)===low(lx))continue;
 W.push({k:a.k,w:a.w,s:a.s,lx,ai,ph,both,src,sel:f&&(!ph||src.ph)?'lx':'ai'})}
 const T=(D.trFix||[]).filter(t=>t.x===x.id&&t.o).map(t=>({o:t.o,n:lessonTranslation(x,t.i,t.k==='c'?'cues':'sentences','tr')||''})).filter(t=>t.n&&t.n!==t.o);return{W,T,n,all:raw.length}}
// Kullanıcı hangisini doğru bulursa o yazılır. Lexora'nınki seçilirse karar ajana örnek olarak da gider (anlamdepo.js pack → fb) ve yeniden denetlemede ezilmez.
function pick(k,v,lx,w,s,expected,both){
 const p=P(),S=D.ctxSense||{},r=S[k],F=Array.isArray(p.fb)?p.fb:[];
 if(!r||expected&&r!==expected||!r.a||r.u||r.graded||r.rq)return false;
 const rest=F.filter(z=>z.k!==k),at=Date.now(),rev=p.lrv;
 if(v==='lx'){
  if(r.fx||!lx||!lx.trim())return false;
  const choice={lx,r};
  rest.push({k,l:k.slice(0,k.indexOf(':')),w,s:String(s).slice(0,200),lx,ai:r.tr||r.st||'',r,at});
  S[k]={m:0,tr:lx.trim(),a:1,fx:1,choice,at,...(both&&r.ph?{ph:r.ph}:{})};
 }else{
  const f=r.choice||F.find(z=>z.k===k);
  if(v!=='ai'||!r.fx||!f?.r)return false;
  S[k]=f.r;
 }
 p.fb=rest.slice(-200);p.lrv=(rev||0)+1;
 try{save()}catch(e){S[k]=r;p.fb=F;p.lrv=rev;return false}
 const ph=r.ph||S[k].ph;try{lxDecorRefresh(ph?[ph,...ph.split(/\s+/)]:w)}catch(e){}return true
}
function hl(a){
 const tokens=[...a.s.matchAll(/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*/gu)];
 const m=tokens.filter(z=>z[0].toLowerCase()===a.w.toLowerCase())[+(a.k.split('#')[1]||0)];
 if(!m)return esc(a.s);
 let i=m.index,j=i+m[0].length;
 if(a.ph){const ph=a.ph.toLowerCase(),s=a.s.toLowerCase(),t=s.lastIndexOf(ph,i);
 if(t>=0&&t+ph.length>=j){i=t;j=t+ph.length}}
 const b=Math.max(0,i-32),e=Math.min(a.s.length,j+36);
 return(b?'…':'')+esc(a.s.slice(b,i))+'<b>'+esc(a.s.slice(i,j))+'</b>'+esc(a.s.slice(j,e))+(e<a.s.length?'…':'')
}
H.fark=id=>{const x=D.texts.find(t=>t.id===id);if(!x)return;let R;try{R=cmp(x)}catch(e){console.error(e);return}document.getElementById('sh2')?.remove();const m=document.createElement('div');m.id='sh2';m.dataset.lid=id;
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh clm anl hzf" role="dialog" aria-label="Lexora ile yapay zekâ farkı"><b>Lexora ile yapay zekâ farkı</b><small>${R.all} kelimenin ${R.W.length} tanesinde ayrılıyorlar${R.T.length?`; ${R.T.length} cümlenin çevirisi değişti`:''}. ✓ işaretli anlam metinde kullanılır. Değiştirmek için diğer karta dokun.</small><div class="hzf-l">${R.W.map((a,i)=>`<div class="hzf-r" data-i="${i}"><p>${hl(a)}</p><div class="hzf-c"><button type="button" data-v="lx" aria-pressed="${a.sel==='lx'}"${a.lx?'':' disabled'}><small>Lexora</small>${esc(a.lx||'Öneri yok')}${a.ph&&a.lx?'<i>'+esc(a.both?a.ph:a.w)+'</i>':''}</button><button type="button" data-v="ai" aria-pressed="${a.sel==='ai'}"><small>Yapay zekâ</small>${esc(a.ai)}${a.ph?`<i>${esc(a.ph)}</i>`:''}</button></div><div class="hzf-msg" role="status"></div></div>`).join('')||'<p class="anl-st">Kelime anlamlarında fark yok.</p>'}${R.T.length?`<h4>Çeviriler</h4>${R.T.map(t=>`<div class="hzf-t"><p><small>Önce</small>${esc(t.o)}</p><p><small>Yapay zekâ</small>${esc(t.n)}</p></div>`).join('')}`:''}</div><button type="button" class="lx-btn lx-btn-secondary" onclick="lxCumAnlam.open()">Geri</button></div>`;
 m.querySelector('.hzf-l').addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(!b||b.disabled)return;const row=b.closest('.hzf-r'),a=R.W[+row.dataset.i],v=b.dataset.v,msg=row.querySelector('.hzf-msg');
 if(a.sel===v)return;
 if(!pick(a.k,v,a.lx,a.w,a.s,a.src,a.both)){msg.textContent='Seçim uygulanamadı. Ekranı yeniden açıp tekrar dene.';return}
 a.sel=v;a.src=D.ctxSense[a.k];
 b.parentNode.querySelectorAll('button').forEach(z=>z.setAttribute('aria-pressed',String(z===b)));
 msg.textContent='Metne uygulandı · '+a[v]
 });document.body.append(m)};
H.cmp=cmp;H.pick=pick;
})();
