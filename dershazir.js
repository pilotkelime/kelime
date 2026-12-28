// v1116 (kılavuz O55, Pilot 28.12 11:54–11:59): DERS HAZIRLIĞI. Ders eklenince ya da açılınca iş kendiliğinden gider, ajan ("Ders hazırlama Lexora") hemen başlatılır, bitince dersin kapağına "Hazır" işareti gelir.
// Her bilginin TEK sahibi vardır: cümledeki anlam, ad/öbek kararı, cümle çevirisi düzeltmesi ve dersin gramer soruları bu ajanındır. Kelime kartı "Metin tamamlama", çekimli biçim "Biçim çevirileri", emoji "Emoji düzeltme", kök "Kök denetimi" görevinindir; bu dosya onlara dokunmaz.
// Durum: '' (sırada değil) | 'wait' (hazırlanıyor) | 'ok' (anlam + çeviri + varsa gramer hazır). İş ve cevap anlamdepo.js ile gramerdepo.js yolundan gider.
(function(){
const SRV='https://lexora.askarhanifi.workers.dev/r/',COOL=12*6e4,DUR=15*6e4,CRON=37/* saat başı çalışmanın dakikası, 07–23 */,said=new Set(),last=new Map();let known=-1,trySend=0,tryTake=0,run=false;
const C=()=>window.lxCumAnlam,on=()=>typeof D!=='undefined'&&window.booted&&C()&&window.lxDrvTx&&!(typeof lxGuest==='function'&&lxGuest());
function gram(x){try{if(!window.lxGramDepo||typeof GR==='undefined'||!GR[x.l])return true;const G=D.gramPrep||{},h=lxGramDepo.key(x);if((G.got||{})[h]!=null)return true;return lxGramDepo.sents(x).filter(s=>s.length<=300&&(s.match(/[\p{L}\p{M}]+/gu)||[]).length>=4).length<4}catch(e){return true}}
function state(x){try{if(!x||!x.id||!on())return'';const P=D.anPrep;if(!P||!P.pv)return'';if(C().ready(x,P)&&!C().flying(P,x.id))return gram(x)?'ok':'wait';return P.wait&&C().flying(P,x.id)||P.nw&&P.nw[x.id]||P.pos&&P.pos[x.id]?'wait':''}catch(e){return''}}
const rank=()=>{const m=new Map();try{const g=C().group();g.next.forEach(x=>m.set(x,1));g.on.forEach(x=>m.set(x,2))}catch(e){}return m};
const inner=s=>s==='ok'?lxIcon('sparkles','solo')+'<span>Hazır</span>':s==='wait'?lxIcon('clock','solo')+'<span>Hazırlanıyor</span>':'';
window.lxHazB=t=>{const s=state(t);return`<i class="lx-hz${t.done?' lx-hz2':''}" data-hz="${esc(t.id||'')}" data-s="${s}"${s==='ok'?' title="Anlamlar, çeviri ve gramer yapay zekâ ile denetlendi"':''}${s?'':' hidden'}>${inner(s)}</i>`};
function paint(){document.querySelectorAll('.lx-hz[data-hz]').forEach(e=>{const x=D.texts.find(t=>t.id===e.dataset.hz),s=state(x);if(!x||e.dataset.s===s)return;e.dataset.s=s;e.hidden=!s;e.innerHTML=inner(s)})}
// Kalan süre: ajan anında başlatıldıysa önceki hazırlıkların ortalamasından; başlatılamadıysa sıradaki saatlik çalışmadan hesaplanır
function eta(){const P=D.anPrep||{},now=Date.now(),d=P.dur||DUR;if(P.fr&&now-P.fr<36e5)return Math.max(2,Math.ceil((P.fr+d-now)/6e4));const t=new Date();t.setSeconds(0,0);if(t.getMinutes()>=CRON)t.setHours(t.getHours()+1);t.setMinutes(CRON);while(t.getHours()<7)t.setHours(t.getHours()+1);return Math.ceil((t-now+DUR)/6e4)}
const eTxt=()=>{const m=eta();return m<60?`yaklaşık ${m} dakika`:`yaklaşık ${Math.round(m/60)} saat`};
// Ajanı hemen başlat. Anahtar sunucudadır; sunucu isteği yapanın Drive'daki iş klasörünün sahibi olduğunu doğrular. Çalışan ajan bitirirken listeye yeniden baktığı için 12 dakikada bir kez yeter.
async function fire(){const P=C().st(),now=Date.now();if(+localStorage.getItem('lexora-rsrv-no')>now)return false;if(P.fr&&now-P.fr<COOL){P.fq=1;return true}
 try{const token=await lxDrv.ftok(false),r=await fetch(SRV+'fire',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token}),cache:'no-store'});if(r.ok){P.fr=now;delete P.fq;save();return true}localStorage.setItem('lexora-rsrv-no',String(now+(r.status===429?18e5:36e5)));return false}catch(e){localStorage.setItem('lexora-rsrv-no',String(now+3e5));return false}}
function tell(x){if(!x||said.has(x.id))return;said.add(x.id);const here=['lesson','vlesson'].includes(tab)&&D.texts[cur]===x;toast(here?`Bu ders henüz tam hazır değil, bazı anlamlar değişebilir. Okuyabilirsin; ${eTxt()} sonra hazır olur.`:`“${String(x.n||'Ders').slice(0,40)}” hazırlanıyor: ${eTxt()} sonra hazır olur.`,5200)}
function watch(){const P=D.anPrep||{},ids=new Set([...Object.values(P.wait||{}).flatMap(w=>w[2]),...Object.keys(P.nw||{}),...last.keys()]);let ch=false;for(const id of ids){const x=D.texts.find(t=>t.id===id),s=state(x),o=last.get(id);if(s===o)continue;ch=true;last.set(id,s);if(s==='ok'&&o==='wait'){if(P.nw)delete P.nw[id];const here=['lesson','vlesson'].includes(tab)&&D.texts[cur]===x;if(here||P.open&&P.open[id])toast(here?'Ders hazır: anlamlar, çeviri ve gramer denetlendi.':`“${String(x.n||'Ders').slice(0,40)}” hazır.`,3600)}}
 if(ch)paint();const x=['lesson','vlesson'].includes(tab)&&D.texts[cur];if(x&&state(x)==='wait'&&!said.has(x.id))tell(x)}
async function tick(){if(!on()||run||document.visibilityState!=='visible')return;run=true;
 try{const P=C().st(),n=D.texts.length,now=Date.now();if(known>=0&&n>known&&n-known<=20)for(const x of D.texts.slice(known))if(x&&x.l&&x.l!=='tr'&&!x.keys&&x.src!=='hatalar'&&!x.ytPending){x.id=x.id||uid('t');P.nw[x.id]=now}known=n;
  if(['lesson','vlesson'].includes(tab)&&D.texts[cur])C().note(D.texts[cur]);
  if(navigator.onLine!==false){if(now-trySend>45e3&&C().pend()){trySend=now;const W=C().group().on;if(await C().send(false,1)){if(window.lxGramDepo)await lxGramDepo.send(false);await fire();const x=['lesson','vlesson'].includes(tab)&&D.texts[cur];tell(x&&W.includes(x)?x:W.find(z=>P.nw[z.id]&&C().flying(P,z.id)))}}
   if(P.fq&&now-(P.fr||0)>=COOL){if(Object.keys(P.wait).some(b=>/^on/.test(b)&&P.wait[b][0]>(P.fr||0)))await fire();else delete P.fq}
   if(now-tryTake>6e4&&(Object.keys(P.wait).some(b=>/^on/.test(b))||group1(P))){tryTake=now;await C().take(false);if(window.lxGramDepo)await lxGramDepo.take(false)}}
  watch()}catch(e){console.error(e)}finally{run=false}}
const group1=P=>C().group().on.some(x=>C().ready(x,P)&&!gram(x));
window.lxHaz={state,rank,eta,fire,tick,paint,SRV};setInterval(tick,10000);
})();
