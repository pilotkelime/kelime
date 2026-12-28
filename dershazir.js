// v1116 (kılavuz O55, Pilot 28.12 11:54–11:59): DERS HAZIRLIĞI. Ders eklenince ya da açılınca iş kendiliğinden gider, ajan ("Ders hazırlama Lexora") hemen başlatılır, bitince dersin kapağına "Hazır" işareti gelir.
// Her bilginin TEK sahibi vardır: cümledeki anlam, ad/öbek kararı, cümle çevirisi düzeltmesi ve dersin gramer soruları bu ajanındır. Kelime kartı "Metin tamamlama", çekimli biçim "Biçim çevirileri", emoji "Emoji düzeltme", kök "Kök denetimi" görevinindir; bu dosya onlara dokunmaz.
// YOLLAR (v1117, Pilot 28.12 12:15: "o olmazsa o", "tüm kullanıcılar için de çalışsın"). Sırayla; hepsi aynı listeyi (lxCumAnlam.part) ve aynı kapıyı (put, putNames, putTr) kullanır:
//  1) Drive + "Ders hazırlama Lexora" ajanı, sunucudan hemen başlatılır  2) aynı ajanın saatlik çalışması  3) Cevap 90 dakikada gelmezse ya da kullanıcının Drive/ajan yolu yoksa: telefondaki Gemini / Claude anahtarı (iki bağımsız okuma, ayrılana üçüncü okuma)
//  4) Anahtar da yoksa: "Dersi hazırla" ile ücretsiz Gemini / Claude / ChatGPT (kopyala-yapıştır)  5) Hiçbiri olmazsa uygulamanın kendi tahmini. Sonra gelen ajan kararı telefondakinin yerine geçer.
// TETİKLEYENLER: yeni ders (metin, belge, YouTube; altyazısı sonradan gelen video da), açılan ders, düzenlenen ders, okunan kursun sıradaki dersleri, internetin geri gelmesi, uygulamaya dönüş.
// Durum: '' (sırada değil) | 'wait' (hazırlanıyor) | 'ok' (anlam + çeviri + varsa gramer hazır). İş ve cevap anlamdepo.js ile gramerdepo.js yolundan gider.
(function(){
const SRV='https://lexora.askarhanifi.workers.dev/r/',COOL=12*6e4,DUR=15*6e4,CRON=37/* saat başı çalışmanın dakikası, 07–23 */,LATE=90*6e4,CALLS=60/* günde en çok yapay zekâ çağrısı */,said=new Set(),last=new Map();let seen=null,ai=null,trySend=0,tryTake=0,run=false;
const C=()=>window.lxCumAnlam,on=()=>typeof D!=='undefined'&&window.booted&&C(),
 drive=()=>{const P=C().st();return!!window.lxDrvTx&&!(typeof lxGuest==='function'&&lxGuest())&&!!localStorage.getItem('lexora-gclient')&&!(P.no&&Date.now()-P.no<864e5)&&!(P.df&&Date.now()-P.df>5*6e4)},/* ajan yolu açık mı: Drive bağlı, iş klasörü sahibinin (P.no = değil), son gönderim başarısız değil */
 used=()=>{try{const j=JSON.parse(localStorage.getItem('lexora-hz-ai')||'{}');return j.d===new Date().toISOString().slice(0,10)?+j.n||0:0}catch(e){return 0}},bump=()=>localStorage.setItem('lexora-hz-ai',JSON.stringify({d:new Date().toISOString().slice(0,10),n:used()+1})),
 aiOn=()=>{try{return readerPrefs().glossAi!==false&&aiReady()&&!(window._aiDown>Date.now())&&navigator.onLine!==false&&used()<CALLS}catch(e){return false}};
function gram(x){try{if(!window.lxGramDepo||typeof GR==='undefined'||!GR[x.l])return true;const G=D.gramPrep||{},h=lxGramDepo.key(x);if((G.got||{})[h]!=null)return true;return lxGramDepo.sents(x).filter(s=>s.length<=300&&(s.match(/[\p{L}\p{M}]+/gu)||[]).length>=4).length<4}catch(e){return true}}
function state(x){try{if(!x||!x.id||!on())return'';const P=D.anPrep;if(!P||!P.pv)return'';const by=(P.by||{})[x.id];if((P.cl||{})[x.id])return'wait';if(C().ready(x,P)&&(by==='ai'||by==='el'||!C().flying(P,x.id)))return by==='ai'||by==='el'||gram(x)?'ok':'wait';if(ai===x.id)return'wait';if(!drive())return'';return P.wait&&C().flying(P,x.id)||P.nw&&P.nw[x.id]||P.pos&&P.pos[x.id]?'wait':''}catch(e){return''}}
const rank=()=>{const m=new Map();try{const g=C().group();g.next.forEach(x=>m.set(x,1));g.on.forEach(x=>m.set(x,2))}catch(e){}return m};
const inner=s=>s==='ok'?lxIcon('sparkles','solo')+'<span>Hazır</span>':s==='wait'?lxIcon('clock','solo')+'<span>Hazırlanıyor</span>':'';
window.lxHazB=t=>{const s=state(t);return`<i class="lx-hz${t.done?' lx-hz2':''}" data-hz="${esc(t.id||'')}" data-s="${s}"${s==='ok'?' title="Anlamlar, çeviri ve gramer yapay zekâ ile denetlendi"':''}${s?'':' hidden'}>${inner(s)}</i>`};
function paint(){const R=document.querySelector('.vcoin .lx-hzr');if(R){const s=state(D.texts[cur])==='ok';R.toggleAttribute('hidden',!s);const b=R.closest('button');b.title=s?'Ders yapay zekâ ile hazırlandı · bugünkü ilerleme':'Bugünkü ilerleme'}document.querySelectorAll('.lx-hz[data-hz]').forEach(e=>{const x=D.texts.find(t=>t.id===e.dataset.hz),s=state(x);if(!x||e.dataset.s===s)return;e.dataset.s=s;e.hidden=!s;e.innerHTML=inner(s)})}
// Kalan süre: ajan anında başlatıldıysa önceki hazırlıkların ortalamasından; başlatılamadıysa sıradaki saatlik çalışmadan hesaplanır
function eta(){if(ai)return Math.max(1,aiMin);const P=D.anPrep||{},now=Date.now(),d=P.dur||DUR;if(P.fr&&now-P.fr<36e5)return Math.max(2,Math.ceil((P.fr+d-now)/6e4));const t=new Date();t.setSeconds(0,0);if(t.getMinutes()>=CRON)t.setHours(t.getHours()+1);t.setMinutes(CRON);while(t.getHours()<7)t.setHours(t.getHours()+1);return Math.ceil((t-now+DUR)/6e4)}
const eTxt=()=>{const m=eta();return m<60?`yaklaşık ${m} dakika`:`yaklaşık ${Math.round(m/60)} saat`};
// Ajanı hemen başlat. Anahtar sunucudadır; sunucu isteği yapanın Drive'daki iş klasörünün sahibi olduğunu doğrular. Çalışan ajan bitirirken listeye yeniden baktığı için 12 dakikada bir kez yeter.
async function fire(){const P=C().st(),now=Date.now();if(+localStorage.getItem('lexora-rsrv-no2')>now)return false;if(P.fr&&now-P.fr<COOL){P.fq=1;return true}
 try{const token=await lxDrv.ftok(false),r=await fetch(SRV+'fire',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token}),cache:'no-store'});if(r.status===403)P.no=now;/* bu kullanıcının ajanı yok: telefondaki yol; bir gün sonra yeniden denenir (geçici izin hatası ajanı kalıcı kapatmasın) */if(r.ok){P.fr=now;delete P.fq;save();return true}localStorage.setItem('lexora-rsrv-no2',String(now+(r.status===429?18e5:36e5)));return false}catch(e){localStorage.setItem('lexora-rsrv-no2',String(now+3e5));return false}}
function tell(x){if(!x||said.has(x.id))return;said.add(x.id);const here=['lesson','vlesson'].includes(tab)&&D.texts[cur]===x;toast(here?`Bu ders henüz tam hazır değil, bazı anlamlar değişebilir. Okuyabilirsin; ${eTxt()} sonra hazır olur.`:`“${String(x.n||'Ders').slice(0,40)}” hazırlanıyor: ${eTxt()} sonra hazır olur.`,5200)}
// ---- 3. yol: telefondaki anahtar ----
let aiMin=2;
const Q=v=>String(v||'').replace(/["\r\n]+/g,' ').replace(/\s+/g,' ').trim();
function prompt(x,g){const L=lxLangEn(x.l);return`You are a ${L}-Turkish linguist preparing a lesson for a Turkish learner. Read all sentences together as one text. Accuracy matters more than anything: decide every meaning from ITS OWN sentence, never from the word's most common meaning.
SENTENCES (sentence = current Turkish translation)
${g.s.map((a,i)=>`S${i+1}: ${Q(a.s)} = ${Q(a.tr)||'(missing)'}`).join('\n')}
WORDS (number | word | sentence | known senses | meaning shown now)
${g.it.map((a,i)=>`${i+1} | ${Q(a.w)} | S${g.at.get(a.s)} | ${a.T.length?a.T.map((t,j)=>(j+1)+') '+Q(t)).join('; '):'-'} | ${Q(a.p)||'-'}`).join('\n')||'-'}
CAPITALISED PHRASES (number | phrase | sentence)
${g.nm.map((a,i)=>`${i+1} | ${Q(a.t)} | S${g.at.get(a.s)}`).join('\n')||'-'}
Return ONLY JSON: {"w":[{"n":1,"m":0,"tr":"","ph":""}],"n":[{"n":1,"t":"ad","tr":""}],"s":[{"n":1,"tr":""}]${g.tr.some(a=>a.e)?',"x":[{"n":1,"v":""}]':''}}
- "w": one object for EVERY word. "m" = number of the known sense that fits this sentence, or 0. "tr" = Turkish meaning in this sentence, 1-3 words, lowercase, dictionary form (verbs -mek/-mak); prefer the word used in the correct Turkish translation. "ph" = only if the meaning belongs to a fixed expression and not to the word alone (prime minister): the 2-4 word expression exactly as in the sentence; else "".
- "n": one object for every capitalised phrase. "t": "ad" = proper name that stays untranslated (tr: short Turkish explanation only if the reader needs it, else ""), "obek" = has an established Turkish equivalent (tr = it), "yok" = ordinary words.
- "s": ONLY sentences whose Turkish is wrong, incomplete or missing, with the correct natural Turkish. Never list a correct one.${g.tr.some(a=>a.e)?`
- "x": cleaning, ONLY sentences that need it. ${g.tr.some(a=>a.e===2)?'"v":"" deletes a line that is not part of the text (advertisement, menu or button text, cookie notice, share / subscribe line, stray code). ':''}Otherwise "v" = the same sentence with only spelling and typing errors corrected${g.tr.some(a=>a.e===1)?', with exactly the same number of words (there is a sound recording)':''}. Never rephrase, shorten or modernise a correct sentence; British and American spellings are both correct.`:''}`}
const provs=()=>{const c=aiCfg(),p=aiProv(),o=p==='claude'?'gemini':'claude';return[p,(o==='claude'?cOn(c):!!c.key)?o:p]};
const askAi=async(t,p)=>{if(!aiOn())throw new Error('SINIR');bump();return aiJsonOne(t,p)};
const stem=t=>String(t||'').toLocaleLowerCase('tr').replace(/[^\p{L}\p{N} ]/gu,'').replace(/m[ae]k$/,'').trim();
const same=(a,b)=>a&&b&&((+a.m||0)===(+b.m||0)&&(+a.m>0||stem(a.tr)===stem(b.tr))||!!stem(a.tr)&&stem(a.tr)===stem(b.tr));
const mapN=A=>new Map((Array.isArray(A)?A:[]).map(a=>[Math.round(+a.n),a]));
async function chunk(x,g){const[p1,p2]=provs(),t=prompt(x,g),a=await askAi(t,p1),b=await askAi(t,p2),A=mapN(a.w),B=mapN(b.w),q=[],left=[];if(A.size<g.it.length*.6||B.size<g.it.length*.6)throw new Error('Eksik cevap');
 g.it.forEach((z,i)=>{const u=A.get(i+1),v=B.get(i+1);if(same(u,v))q.push({k:z.k,m:u.m,tr:u.tr,ph:u.ph});else left.push([z,u,v])});
 if(left.length)try{const h={...g,it:left.map(l=>l[0]),nm:[]},T=mapN((await askAi(prompt(x,h),p1)).w);left.forEach(([z,u,v],i)=>{const w=T.get(i+1),k=same(w,v)?v:same(w,u)&&p1!==p2?u:null;if(k)q.push({k:z.k,m:k.m,tr:k.tr,ph:k.ph})})}catch(e){if(e.message==='SINIR')throw e}/* üç okumada da ayrılan kelimeye karar yazılmaz */
 const NA=mapN(a.n),NB=mapN(b.n),n=g.nm.flatMap((z,i)=>{const u=NA.get(i+1),v=NB.get(i+1);return u&&v&&u.t===v.t?[{k:z.k,t:u.t,tr:u.tr}]:[]}),SA=mapN(a.s),SB=mapN(b.s),c=g.tr.flatMap(z=>{const j=g.at.get(z.s),u=SA.get(j);return u&&(SB.get(j)||!z.tr)?[{x:z.x,k:z.k,i:z.i,s:z.s,o:z.tr,tr:u.tr}]:[]}),XA=mapN(a.x),XB=mapN(b.x),m=g.tr.flatMap(z=>{const j=g.at.get(z.s),u=XA.get(j),v=XB.get(j);return z.e&&u&&v&&typeof u.v==='string'&&u.v.trim()===String(v.v).trim()?[{x:z.x,k:z.k,i:z.i,s:z.s,v:u.v}]:[]});return{q,n,c,m}}
async function gramAi(x){const G=window.lxGramDepo;if(!G||typeof GR==='undefined'||!GR[x.l]||gram(x))return;const S=G.sents(x),T=(typeof grTopicsAll==='function'?grTopicsAll:grTopics)(x.l),[p1,p2]=provs(),L=S.map((s,i)=>[i,s]).filter(z=>z[1].length<=200&&z[1].split(' ').length>=5&&!/[\[\]|]/.test(z[1])).slice(0,40);
 const a=await askAi(`You write grammar questions for a Turkish learner of ${lxLangEn(x.l)} from the sentences of one lesson.
TOPICS (id = name)
${T.map(t=>t.id+' = '+t.name).join('\n')}
SENTENCES (number: sentence)
${L.map(z=>z[0]+': '+z[1]).join('\n')}
Return ONLY JSON: {"q":[{"si":0,"tp":"id","ans":"","opts":["","",""],"w":["","",""],"ex":""}]} with at most 6 questions, each from a different sentence, covering different topics.
- "ans": 1-4 consecutive words copied exactly from the sentence (it must occur only once in it); it tests the topic's rule. No names, numbers or vocabulary questions.
- "opts": 3 wrong options; put into the sentence each must give a sentence that is clearly UNGRAMMATICAL, not just a different meaning. If unsure, skip the question.
- "w": for each option one short Turkish sentence (8-120 characters, ends with a period) saying why it is wrong. "ex": the rule in one Turkish sentence (12-150 characters, ends with a period).`,p1);
 let q=(a.q||[]).flatMap(z=>{const s=S[z.si]||'',i=s.indexOf(z.ans);if(i<0||s.indexOf(z.ans,i+1)>=0)return[];const v=G.valid(x.l,S,{...z,pre:s.slice(0,i),post:s.slice(i+String(z.ans).length)});return v?[v]:[]});
 if(q.length){const c=await askAi(`You are a strict ${lxLangEn(x.l)} grammar examiner. For each item the first sentence is claimed correct and the others are claimed UNGRAMMATICAL. List the numbers of items where any "wrong" sentence is acceptable in any reading or in everyday use, or where the rule is not true.
${q.map((z,i)=>`${i+1}. OK: ${S[z.si]} | WRONG: ${z.opts.map(o=>z.pre+o+z.post).join(' | ')} | RULE: ${z.ex}`).join('\n')}
Return ONLY JSON: {"bad":[1]}`,p2);if(!Array.isArray(c.bad))return;q=q.filter((z,i)=>!c.bad.map(Number).includes(i+1))}
 if(!gram(x))await G.apply({format:'lexora-gramer-depo-v1',batch:'tel',lessons:[{h:G.key(x),l:x.l,q}]})}
async function local(x){if(ai||!aiOn())return false;ai=x.id;let ok=false;try{const P=C().st();aiMin=Math.ceil(Math.max(1,C().left(x)/22)*.4)+1;paint();tell(x);
  for(let z=0;z<60&&!C().ready(x,P);z++){const p=C().part(x,22),g={it:p.it,nm:p.nm,tr:p.tr,s:[],at:new Map()};for(const a of[...p.tr,...p.nm,...p.it])if(!g.at.has(a.s)){g.at.set(a.s,g.s.length+1);g.s.push(a)}
   const r=g.s.length?await chunk(x,g):{q:[],n:[],c:[]};C().partApply(x,p,r,'ai')}
  ok=C().ready(x,P);if(ok)try{await gramAi(x)}catch(e){}}catch(e){const P=C().st();(P.ax=P.ax||{})[x.id]=Date.now();try{aiDownMark(e)}catch(_){}}finally{ai=null;try{save()}catch(e){}}return ok}
// Hangi ders telefonda hazırlanmalı: ajan yolu yoksa hemen; varsa cevap 90 dakikada gelmediyse
function need(){const P=C().st(),now=Date.now(),g=C().group(),cx=['lesson','vlesson'].includes(tab)&&D.texts[cur],A=drive()?g.on:[...g.on,...g.next.slice(0,1)];A.sort((a,b)=>(b===cx)-(a===cx));
 return A.find(x=>{if(C().ready(x,P)||P.ax&&now-P.ax[x.id]<18e5||!C().trReady(x)&&now-(P.nw[x.id]||P.open[x.id]||0)<9e4)return false;if(!drive())return true;const w=Object.values(P.wait).find(w=>w[2].includes(x.id));return w&&now-w[0]>LATE})}
function hint(x){const P=C().st();if(said.has(x.id)||P.hint&&Date.now()-P.hint<864e5)return;said.add(x.id);P.hint=Date.now();toast('Bu dersin anlamları henüz denetlenmedi. ⋯ › Yapay zekâ ile çalış › “Dersi hazırla” ile ücretsiz hazırlayabilirsin.',5200)}
// Yeni ders: listede ilk kez içerikli görünen. Uygulama kapanmadan görülemeyen ders açılışta kayıtlı son dersin ardından bulunur.
function fresh(){const has=x=>x&&x.l&&x.l!=='tr'&&!x.keys&&x.src!=='hatalar'&&!x.ytPending&&(x.t||(x.cues||[]).length),P=C().st(),now=Date.now(),T=D.texts,add=[];
 if(!seen){seen=new Set();const i=P.tl?T.findIndex(x=>x&&x.id===P.tl):-1,pd=new Set(P.tp||[]);T.forEach((x,j)=>{if(!has(x))return;x.id=x.id||uid('t');if(i>=0&&j>i||pd.has(x.id))add.push(x);seen.add(x.id)})}
 else for(const x of T)if(has(x)&&!seen.has(x.id)){x.id=x.id||uid('t');seen.add(x.id);add.push(x)}
 if(add.length<=20)add.forEach(x=>{if(!C().ready(x,P))P.nw[x.id]=now});const l=T.at(-1),tp=T.filter(x=>x&&x.ytPending&&x.id).map(x=>x.id).slice(-20);if(l&&(P.tl!==l.id||(P.tp||[]).join()!==tp.join())){P.tl=l.id;P.tp=tp;try{saveUi()}catch(e){}}}
// Ders temizliği (O57): okunan derste pencere açıkken, ses çalarken ya da video ekranında beklenir; başka zaman hemen
async function tidyAll(){const P=C().st();for(const id of Object.keys(P.cl||{})){const x=D.texts.find(t=>t.id===id);if(!x){delete P.cl[id];continue}if(!C().ready(x,P))continue;const here=['lesson','vlesson'].includes(tab)&&D.texts[cur]===x;if(here&&(tab==='vlesson'||document.getElementById('sh2')||document.querySelector('#sh > *,#ankim')||[...document.querySelectorAll('audio')].some(a=>!a.paused)||window.speechSynthesis&&speechSynthesis.speaking))continue;
 let r=0;try{r=await C().tidy(x)}catch(e){console.error(e);delete P.cl[id]}if(r&&r.del+r.fix&&(here||P.open&&P.open[id]))toast(`Metin temizlendi: ${[r.del?r.del+' gereksiz satır silindi':'',r.fix?r.fix+' cümlede yazım düzeltildi':''].filter(Boolean).join(', ')}.`,4200)}}
// Sağ üstteki coin halkasının dışındaki yıldızlı çizgi: açık ders yapay zekâ ile hazırlanmışsa görünür
const STAR=(x,y,r)=>`<path d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z"/>`;
window.lxHazRing=()=>`<svg class="lx-hzr" viewBox="0 0 60 60" aria-hidden="true"${state(D.texts[cur])==='ok'?'':' hidden'}><defs><linearGradient id="lxHzG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6d5dfc"/><stop offset=".5" stop-color="#22b8cf"/><stop offset="1" stop-color="#f2b705"/></linearGradient></defs><circle cx="30" cy="30" r="26.5" fill="none" stroke="url(#lxHzG)" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="33.6 8.03" transform="rotate(-37.6 30 30)"/><g class="lx-hzs">${STAR(48.7,11.3,7.6)}${STAR(48.7,48.7,5)}${STAR(11.3,48.7,6.4)}${STAR(11.3,11.3,5)}</g></svg>`;
function watch(){const P=D.anPrep||{},ids=new Set([...Object.values(P.wait||{}).flatMap(w=>w[2]),...Object.keys(P.nw||{}),...last.keys()]);let ch=false;for(const id of ids){const x=D.texts.find(t=>t.id===id),s=state(x),o=last.get(id);if(s===o)continue;ch=true;last.set(id,s);if(s==='ok'&&o==='wait'){if(P.nw)delete P.nw[id];const here=['lesson','vlesson'].includes(tab)&&D.texts[cur]===x;if(here||P.open&&P.open[id])toast(here?'Ders hazır: anlamlar, çeviri ve gramer denetlendi.':`“${String(x.n||'Ders').slice(0,40)}” hazır.`,3600)}}
 if(ch)paint();const x=['lesson','vlesson'].includes(tab)&&D.texts[cur];if(x&&state(x)==='wait'&&!said.has(x.id))tell(x)}
async function tick(){if(!on()||run||document.visibilityState!=='visible')return;run=true;
 try{const P=C().st(),now=Date.now();fresh();
  if(['lesson','vlesson'].includes(tab)&&D.texts[cur])C().note(D.texts[cur]);
  if(navigator.onLine!==false&&window.lxDrvTx&&!(P.no&&now-P.no<864e5)&&!(typeof lxGuest==='function'&&lxGuest())&&localStorage.getItem('lexora-gclient')){if(now-trySend>45e3&&C().pend()){trySend=now;const W=C().group().on;if(await C().send(false,1)){delete P.df;if(window.lxGramDepo)await lxGramDepo.send(false);await fire();const x=['lesson','vlesson'].includes(tab)&&D.texts[cur];tell(x&&W.includes(x)?x:W.find(z=>P.nw[z.id]&&C().flying(P,z.id)))}else if(C().pend())P.df=P.df||now;else delete P.df}
   if(P.fq&&now-(P.fr||0)>=COOL){if(Object.keys(P.wait).some(b=>/^on/.test(b)&&P.wait[b][0]>(P.fr||0)))await fire();else delete P.fq}
   if(now-tryTake>6e4&&(Object.keys(P.wait).some(b=>/^on/.test(b))||group1(P))){tryTake=now;await C().take(false);if(window.lxGramDepo)await lxGramDepo.take(false)}}
  await tidyAll();watch();const x=need();if(x){if(aiOn())local(x).then(()=>watch());else if(!drive()&&['lesson','vlesson'].includes(tab)&&D.texts[cur]===x&&!aiReady())hint(x)}}catch(e){console.error(e)}finally{run=false}}
const group1=P=>C().group().on.some(x=>C().ready(x,P)&&!gram(x));
window.lxHaz={state,rank,eta,fire,tick,paint,local,need,drive,SRV};setInterval(tick,10000);window.addEventListener('online',()=>{trySend=0;setTimeout(tick,1500)});document.addEventListener('visibilitychange',()=>setTimeout(tick,1500));
})();
