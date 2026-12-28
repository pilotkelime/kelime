// v1055 (Pilot 27.12: "drive üzerinden, API ihtiyacı olmadan; sistem Drive'a atsın, Gemini ya da Claude tamamlasın; öteki kullanıcılar da ücretsiz Gemini / Claude ile yapabilsin"; kılavuz K30).
// DERSTEKİ KELİMENİN O CÜMLEDEKİ ANLAMI, yapay zekâ anahtarı olmadan. Aynı liste iki yoldan gider, aynı kapıdan geçerek D.ctxSense'e yazılır:
//  1) Drive: telefon açılan dersin belirsiz kelimelerini "Metni Düzeltilecek"e koyar (anlam-is-<parti>.json); "Biçim çevirileri Lexora" görevi cevabı "Metni Tamamlananlar"a koyar (anlam-<parti>.json).
//  2) Elle: ders > Yapay zekâ ile çalış > "Kelime anlamlarını hazırla": metin kopyalanır, ücretsiz Gemini / Claude'a yapıştırılır, cevap geri yapıştırılır.
// Çeviriden ya da karttan kesin bulunan kelime listeye girmez. Kullanıcının 📍 seçimi ve var olan karar hiç değişmez.
(function(){
const FIS='lexora-anlam-is-v1',FMT='lexora-anlam-v1',MAXL=4,NEXT=5,PV=2/* ders hazırlığının sürümü (O55) */,MAXI=400,MAN=80,AGAIN=3*864e5,KEEP=9000;
const SKIP=/^(that|this|with|from|have|they|were|been|will|would|there|their|what|when|your|about|which|them|then|than|into|also|some|more|only|over)$/i;
const st=()=>{const P=D.anPrep=D.anPrep||{};P.open=P.open||{};P.sent=P.sent||{};P.more=P.more||{};P.nw=P.nw||{};P.pos=P.pos||{};P.pv=P.pv||{};P.pe=P.pe||{};P.ns=P.ns||{};P.wait=P.wait||{};P.nc=P.nc||{};P.cl=P.cl||{};return P}
const cmode=x=>{try{return st().nc[x.id]||x.src==='hatalar'||!window.lxLesCleanMode?0:lxLesCleanMode(x)}catch(e){return 0}};/* v1119 (O57): 2 metin temizlenir, 1 yalnız yazım, 0 dokunulmaz; ders bir kez temizlenir (geri alınırsa yeniden yapılmaz) */;
const okL=x=>x&&x.id&&x.l&&x.l!=='tr'&&!x.del&&(x.t||(x.cues||[]).length);
const clean=t=>typeof lxCleanSense==='function'?lxCleanSense(t):String(t||'').replace(/^\s*\d+[.)]\s*/,'').trim();
// saklanan kararlar: en eskiler düşer, kullanıcının seçtikleri düşmez
window.lxCtxTrim=function(){try{const S=D.ctxSense||{},ks=Object.keys(S);if(ks.length<=KEEP)return;ks.filter(k=>!S[k].u).sort((a,b)=>(S[a].at||0)-(S[b].at||0)).slice(0,ks.length-KEEP+500).forEach(k=>delete S[k])}catch(e){}};
// all (v1116, O55): ders hazırlığı. Dersin bütün mavi ve sarı kelimeleri gider; şu an altında yazan karşılık (p) ve kesin sayılıp sayılmadığı (c) da yazılır, ajan yalnız yanlış olanı değiştirir. from: kaldığı cümle; out.end = sıradaki cümle.
function scan(x,max,all,from){const l=x.l,out=[],seen=new Set(),S=D.ctxSense||{},cu=(x.cues||[]).length?x.cues:null,kind=cu?'cues':'sentences',L=cu?cu.map(q=>String(q&&q.t||'').trim()):sentsOf(x).map(([a,b])=>x.t.slice(a,b).trim()),was=window.__pnX;window.__pnX=x;
 let i=from||0;try{for(;i<L.length&&out.length<max;i++){const s=L[i];if(s.length<4||s.length>600)continue;const tt=lessonTranslation(x,i,kind,'tr')||'',parts=fixHy(s,l).split(TOKRX),T=tt?lxGlTok(tt):null;
  try{if(lxForeign(parts,l))continue}catch(e){}
  for(let j=1;j<parts.length&&(all||out.length<max);j+=2){const p=parts[j],low=p.toLowerCase(),k=l+':'+low;if(p.length<2||!/\p{L}/u.test(p)||p===p.toUpperCase())continue;const key=ctxSenseKey(l,p,s);if(seen.has(key)||S[key]&&(!all||S[key].u||S[key].a===1))continue;
   const c=String(wcls(k)||''),blue=/\bs0\b/.test(c),learn=/\bs1\b/.test(c);if(!blue&&!learn||blue&&(p.length<4||SKIP.test(p)))continue;
   if(lxPn(p,parts,j,l)||lxRoman(p,parts,j)||lxCodeInSent(p,s)||lxPhOf(l,p,s))continue;seen.add(key);
   let wk=k,w=D.words[k];if(w&&w.of&&D.words[w.of]){wk=w.of;w=D.words[wk]}if(!w||!w.tr){const r=findLemma(l,p);if(r&&D.words[r]){wk=r;w=D.words[r]}}
   let SL=[],now='',ok=0;if(w&&w.tr){const r=lxCtx(l,p,w,s,tt);if(all){if(['phrase','code','list','user'].includes(r.src))continue;now=ctxClean(r.part||'',60);ok=r.sure&&now?1:0}else if(r.sure)continue;SL=(r.SL||[]).map(clean)}
   else if(T){const g=String(lxGlossGet(l,p)||'').split('|').filter(Boolean);ok=g.some(q=>lxGlHit(T,q))?1:0;if(ok&&!all)continue}
   if(all&&!now&&!(w&&w.tr))try{now=ctxClean(lxBlueMean(l,p,s,tt)||'',60);if(!now)ok=0}catch(e){ok=0}
   out.push({k:key,w:p,s,tr:tt,T:SL,wk:w&&w.tr?wk:'',...(all?{p:now,c:ok}:{})})}}}
 finally{window.__pnX=was}out.end=i;out.len=L.length;return out}
// v1115 (O54): dersteki, kararı bilinmeyen büyük harfli diziler (Downing Street): ad mı, öbek mi, ne demek? [{k,t,s,tr}]
function names(x){const l=x.l,out=[],seen=new Set();if(!window.lxNmCand)return out;const cu=(x.cues||[]).length?x.cues:null,kind=cu?'cues':'sentences',L=cu?cu.map(q=>String(q&&q.t||'').trim()):sentsOf(x).map(([a,b])=>x.t.slice(a,b).trim()),was=window.__pnX;window.__pnX=x;
 try{for(let i=0;i<L.length&&out.length<40;i++){const s=L[i];if(s.length<4||s.length>600)continue;for(const t of lxNmCand(l,fixHy(s,l).split(TOKRX))){const k=l+':'+t;if(seen.has(k))continue;seen.add(k);out.push({k,t,s,tr:lessonTranslation(x,i,kind,'tr')||''})}}}finally{window.__pnX=was}return out}
function putNames(rows,ask){let n=0;for(const a of Array.isArray(rows)?rows:[]){const k=String(a&&a.k||'');if(!ask.has(k)||(D.nmX||{})[k])continue;if(lxNmPut(k.slice(0,k.indexOf(':')),k.slice(k.indexOf(':')+1),a))n++}if(n){try{DV++}catch(e){}save();if(['lesson','vlesson'].includes(tab))try{lxRerender()}catch(e){}}return n}
// TEK KAPI: yalnız istenen kelimeler, geçerli Türkçe karşılık; var olan karar değişmez. rows: [{k|n,m,tr,st}], ask: Map(k → {w,T,tr,wk})
function put(rows,ask,ag){const S=D.ctxSense=D.ctxSense||{},W=new Set();let n=0,bad=0;for(const a of Array.isArray(rows)?rows:[]){const it=a&&ask.get(String(a.k||''));if(!it){bad++;continue}const old=S[a.k];if(old&&(!ag||old.u||old.a&&(ag!==1||old.a===1)))continue;/* öncelik: kullanıcının 📍 seçimi (u) > ders hazırlığı ajanı (a:1) > telefondaki ya da elle hazırlık (a:2) > uygulamanın kendi tahmini */
  let m=Math.round(+a.m)||0;if(m<0||m>it.T.length)m=0;if(a.st&&m&&clean(a.st)!==it.T[m-1])m=it.T.indexOf(clean(a.st))+1;
  let tr=unLbl(ctxClean(a.tr,40).toLocaleLowerCase('tr'));if(!/^-?[\p{L}\p{M}][\p{L}\p{M}\p{N} ,'’()-]*$/u.test(tr)||tr===it.w.toLowerCase()&&!it.tr.toLocaleLowerCase('tr').includes(tr))tr='';
  if(!m&&!tr){bad++;continue}const r=S[a.k]={m,tr,at:Date.now(),...(ag?{a:ag}:{})};if(m)r.st=it.T[m-1];else if(a.ph){const ph=ctxClean(a.ph,60);if(ph&&ph.toLowerCase()!==it.w.toLowerCase())r.ph=ph}/* v1115 (O53): anlam bir öbeğinse öbeğin kendisi */n++;W.add(it.w);
  try{if(m&&tr&&it.tr&&it.wk&&D.words[it.wk]&&lxGlIn(lxGlTok(it.tr),tr))altAdd(D.words[it.wk],m-1,[tr])}catch(e){}}
 if(n){lxCtxTrim();save();if(['lesson','vlesson'].includes(tab))W.forEach(w=>{try{lxDecorRefresh(w)}catch(e){}})}return{n,bad}}
// v1120: anlam yerine gramer etiketi yazılmaz: "mastar eki (-mek)" → "-mek", "özel ad" → karar yok
const LBL=/^(?:(?:mastar|yönelme|bulunma|ayrılma|belirtme|tamlayan|iyelik|çoğul|zaman|kip|hâl|hal) eki|(?:gelecek|geçmiş|geniş|şimdiki) zaman(?= \()|özel (?:ad|isim)|yardımcı fiil|(?:belirli |belirsiz )?artikel)\s*(?:\((-[^)]+)\))?$/,unLbl=t=>{const m=String(t||'').match(LBL);return m?m[1]||'':t};
setTimeout(function fixLbl(){try{if(!window.booted||typeof D==='undefined')return setTimeout(fixLbl,1500);const P=st();if(P.lb)return;P.lb=1;const S=D.ctxSense||{};for(const k in S){const r=S[k];if(!r||!r.a||!r.tr)continue;const t=unLbl(r.tr);if(t===r.tr)continue;if(t||r.m)r.tr=t;else delete S[k]}save()}catch(e){}},5200);
const mapOf=A=>new Map(A.map(x=>[x.k,x]));
// ---- 1) Drive ----
function note(x){if(!okL(x))return;const P=st(),now=Date.now();if(!P.open[x.id]||now-P.open[x.id]>36e5)try{saveUi()}catch(e){}P.open[x.id]=now;const ks=Object.keys(P.open);if(ks.length>200)for(const k of ks.sort((a,b)=>P.open[a]-P.open[b]).slice(0,60)){delete P.open[k];delete P.sent[k];delete P.more[k];delete P.ns[k];delete P.pos[k]}}
const trReady=x=>{try{if((x.cues||[]).length)return x.cues.every((q,i)=>!q||!q.t||!/\p{L}{2}/u.test(q.t)||lessonTranslation(x,i,'cues','tr'));/* videolu derste okunan altyazının çevirisi yeter */return!lessonTranslationMissing(x,'tr')}catch(e){return true}};
const flying=(P,id)=>Object.values(P.wait).some(w=>w[2].includes(id)&&Date.now()-w[0]<AGAIN),
 ready=(x,P)=>{P=P||st();return P.pv[x.id]===PV&&(P.pe[x.id]||0)===(x.ed||0)&&cmode(x)!==2};
// v1116 (O55): hazırlanacak dersler. on = yeni eklenen ve son açılan dersler; next = okunan kursların sıradaki bitmemiş dersleri (en son okunan kurstan 5, önceki iki kurstan 2'şer).
function group(){const P=st(),now=Date.now(),by=new Map((D.texts||[]).map(x=>[x.id,x])),on=[],next=[],cs=[],add=(A,x)=>{if(okL(x)&&!x.keys&&!on.includes(x)&&!next.includes(x))A.push(x)};
 for(const id of Object.keys(P.nw).sort((a,b)=>P.nw[b]-P.nw[a])){const x=by.get(id);if(!x||now-P.nw[id]>14*864e5){delete P.nw[id];continue}add(on,x)}
 for(const id of Object.keys(P.open).filter(id=>now-P.open[id]<7*864e5).sort((a,b)=>P.open[b]-P.open[a])){const x=by.get(id);if(!x)continue;if(now-P.open[id]<AGAIN)add(on,x);if(x.c&&!cs.some(c=>c[0]===x.c)&&cs.length<3)cs.push([x.c,x])}
 cs.forEach(([c,x],i)=>{try{const ls=lessonsOf(c).map(z=>z[0]),p=ls.indexOf(x);ls.slice(p+1).filter(t=>!t.done).slice(0,i?2:NEXT).forEach(t=>add(next,t))}catch(e){}});return{on,next}}
function due(x,P,now){if(flying(P,x.id))return 0;if(!ready(x,P)){if(!trReady(x)&&now-(P.nw[x.id]||x.at||0)<6e5)return 0;/* yeni dersin çevirisi gelsin; 10 dakikada gelmezse çevirisiz gider, çeviriyi de ajan yazar */return 1}
 return P.open[x.id]&&P.sent[x.id]&&now-P.sent[x.id]>=AGAIN&&P.open[x.id]>P.sent[x.id]||!P.ns[x.id]?2:0}
const done=(P,x,by,cl)=>{if(cl)P.nc[x.id]=1;(P.by=P.by||{})[x.id]=by||'ajan';P.pv[x.id]=PV;P.pe[x.id]=x.ed||0;delete P.pos[x.id];delete P.more[x.id]};
function want(k){const P=st(),now=Date.now(),G=group(),A=k==='on'?G.on:k==='next'?G.next:[...G.on,...G.next],out=[];let tot=0;for(const x of A){if(out.length>=(k==='next'?NEXT:MAXL)||tot>=600)break;/* paket küçük kalsın: ajan her satırı okuyabilsin */const w=due(x,P,now);if(!w)continue;const nm=P.ns[x.id]?[]:names(x),it=w===1?scan(x,MAXI,1,P.pos[x.id]):scan(x,MAXI),tr=w===1?trs(x,P.pos[x.id]||0,it.end):[];
  if(!it.length&&!nm.length&&!tr.length){P.ns[x.id]=P.sent[x.id]=now;if(w===1&&it.end>=it.len)done(P,x,'',cmode(x));continue}tot+=it.length;out.push({x,it,nm,tr,full:w===1})}return out}
const pend=()=>{const P=st(),now=Date.now();return group().on.some(x=>due(x,P,now)===1)};
// Çevirisi denetlenecek cümleler (O55). Kullanıcının elle yazdığı çeviri (trM) ve My Mistakes gitmez.
function trs(x,a,b){const o=[];if(x.src==='hatalar')return o;const cu=(x.cues||[]).length?x.cues:null,L=cu?cu.map(q=>String(q&&q.t||'').trim()):sentsOf(x).map(([p,q])=>x.t.slice(p,q).trim());const e=cmode(x);for(let i=a;i<Math.min(b,L.length);i++){if(!L[i]||e!==2&&(L[i].length<4||L[i].length>600||!/\p{L}{2}/u.test(L[i])||cu&&cu[i].trM))continue;o.push({...(e?{e}:{}),x:x.id,k:cu?'c':'s',i,s:L[i],tr:lessonTranslation(x,i,cu?'cues':'sentences','tr')||''})}return o}
const pack=(W,b)=>{const q=[],s=[],n=[],c=[],nk=new Set();for(const{x,it,nm,tr}of W){const at=new Map(),row=a=>{const sk=x.l+'\n'+a.s;if(!at.has(sk)){at.set(sk,s.length);s.push({l:x.l,s:a.s,...(a.tr?{tr:a.tr}:{})})}return at.get(sk)};for(const a of tr||[])c.push({x:a.x,k:a.k,i:a.i,r:row(a),...(a.e?{e:a.e}:{})});for(const a of nm||[])if(!nk.has(a.k)){nk.add(a.k);n.push({k:a.k,t:a.t,i:row(a)})}for(const a of it)q.push({k:a.k,w:a.w,i:row(a),...(a.T.length?{T:a.T}:{}),...(a.p?{p:a.p}:{}),...(a.c?{c:1}:{})})}return{format:FIS,batch:b,at:new Date().toISOString().slice(0,10),s,q,...(n.length?{n}:{}),...(c.length?{c}:{})}};
let busy=false;
// Yeni eklenen ve açılan dersler ayrı pakette ve önce gider (adı "on" ile başlar); sıradaki dersler onlar bitince gider.
async function send(inter,only){if(typeof lxGuest==='function'&&lxGuest())return 0;if(busy||typeof D==='undefined'||!window.booted||!window.lxDrvTx)return 0;busy=true;
 try{let on=true,W=want('on');if(!W.length&&!only){on=false;W=want('next')}if(!W.length)return 0;const t=await lxDrv.ftok(!!inter),dir=await lxDrvTx.dirs(t),P=st(),b=(on?'on':'')+Date.now().toString(36);
  await lxDrvTx.outPut(t,dir.out,'an'+b,'anlam-is-'+b+'.json',new Blob([JSON.stringify(pack(W,b))],{type:'application/json'}),'application/json');const now=Date.now(),mt={};
  for(const{x,it,nm,full}of W){P.sent[x.id]=now;if(nm.length)P.ns[x.id]=now;else P.ns[x.id]=P.ns[x.id]||now;mt[x.id]=full?[it.end,it.end>=it.len?1:0,x.ed||0,cmode(x)?1:0]:0}P.wait[b]=[now,W.reduce((a,w)=>a+w.it.length,0),W.map(w=>w.x.id),mt];for(const k of Object.keys(P.wait))if(now-P.wait[k][0]>14*864e5)delete P.wait[k];
  if(on)P.fq=1;/* dershazir.js ajanı başlatır */P.inn=dir.inn;(D.txtOut=D.txtOut||{}).inn=D.txtOut.inn||dir.inn;save();return W.length}
 catch(e){return 0}finally{busy=false}}
// Çeviri düzeltmesi: yalnız cümle ve çeviri gönderildiği hâlindeyse yazılır; arada değişen, kullanıcının yazdığı çeviri kalır. Eski hâli D.trFix'te durur.
function putTr(rows,ids){let n=0;const by=new Map((D.texts||[]).map(x=>[x.id,x])),H=new Set();for(const a of Array.isArray(rows)?rows:[]){const x=a&&ids.has(a.x)&&by.get(a.x),cu=a&&a.k==='c',i=+(a&&a.i),v=String(a&&a.tr||'').replace(/\s+/g,' ').trim();if(!x||!Number.isInteger(i)||x.src==='hatalar'||v.length<1||v.length>900||/[<>]/.test(v)||!/\p{L}|\d/u.test(v))continue;
  const q=cu?(x.cues||[])[i]:sentsOf(x)[i];if(!q||cu&&q.trM)continue;const s=cu?String(q.t||'').trim():x.t.slice(q[0],q[1]).trim(),o=lessonTranslation(x,i,cu?'cues':'sentences','tr')||'';if(s!==a.s||o!==String(a.o||'')||o===v)continue;
  if(cu)q.tr=v;else{x.trs=x.trs&&typeof x.trs==='object'?x.trs:{};x.trs[i]=v}try{lxTrStamp(x,cu?'cues':'sentences',i,'tr')}catch(e){}(D.trFix=D.trFix||[]).push({x:x.id,k:a.k,i,o,at:Date.now()});H.add(x);n++}
 if(n){if(D.trFix.length>600)D.trFix.splice(0,D.trFix.length-600);H.forEach(x=>{x.mt=Date.now();x.trV=1});try{DV++;const x=D.texts[cur];if(['lesson','vlesson'].includes(tab)&&H.has(x)&&typeof syncLessonTrDom==='function')syncLessonTrDom(x)}catch(e){}}return n}
// Drive dışındaki yollar (telefondaki anahtar, elle kopyala/yapıştır) aynı listeyi ve aynı kapıyı kullanır
function part(x,max){const P=st(),a=P.pos[x.id]||0,it=scan(x,max,1,a),nm=P.ns[x.id]&&a?[]:names(x);return{it,nm,tr:trs(x,a,it.end),end:it.end,len:it.len}}
function putClean(rows,X){const P=st();for(const a of Array.isArray(rows)?rows:[]){const x=a&&X.find(z=>z.id===a.x);if(!x||!cmode(x)||!Number.isInteger(+a.i)||typeof a.v!=='string')continue;const L=P.cl[x.id]=P.cl[x.id]||[];if(!L.some(o=>o.i===+a.i))L.push({i:+a.i,k:a.k,s:String(a.s||''),v:a.v.trim()})}}
// Temizlik ders bütünüyle hazır olunca bir kez uygulanır. Döner: null = şimdi olmaz (düzenleme penceresi açık)
async function tidy(x){const P=st(),o=P.cl[x.id];if(!o||!ready(x,P))return 0;const h=window.lxGramDepo?lxGramDepo.key(x):'',r=await lxLesClean(x,o);if(!r)return null;delete P.cl[x.id];P.pe[x.id]=x.ed||0;if(r.del+r.fix&&window.lxGramDepo)await lxGramDepo.moved(h,x);save();return r}
function partApply(x,p,r,by){const cm=cmode(x);putClean(r.m,[x]);const nt=putTr(r.c,new Set([x.id])),w=put(r.q,mapOf(p.it),2),nn=putNames(r.n,new Set(p.nm.map(a=>a.k))),P=st();P.ns[x.id]=P.ns[x.id]||Date.now();P.sent[x.id]=Date.now();if(p.end>=p.len)done(P,x,by,cm);else P.pos[x.id]=p.end;save();return w.n+nn+nt}
async function apply(j){if(!j||j.format!==FMT||!Array.isArray(j.q))throw new Error('Anlam paketi değil');const P=st(),w=P.wait[j.batch],ids=w?new Set(w[2]):new Set(Object.keys(P.open)),ask=new Map(),NA=new Set(),X=(D.texts||[]).filter(x=>ids.has(x.id)&&okL(x));for(const x of X){for(const a of scan(x,1e5,1))ask.set(a.k,a);if(Array.isArray(j.n)&&j.n.length)for(const a of names(x))NA.add(a.k)}
 putClean(j.m,X);const nt=putTr(j.c,ids),r=put(j.q,ask,1);r.n+=putNames(j.n,NA);r.tr=nt;
 if(w){delete P.wait[j.batch];for(const x of X){const m=w[3]&&w[3][x.id];if(m&&m[2]===(x.ed||0)){if(m[1])done(P,x,'',m[3]);else P.pos[x.id]=m[0]}}if(/^on/.test(j.batch)){const d=Date.now()-w[0];if(d<3*36e5)P.dur=P.dur?Math.round((P.dur*2+d)/3):d}const T=D.txtOut=D.txtOut||{};(T.done=T.done||[]).push('an'+j.batch)}save();return r}
async function take(inter){if(busy||typeof D==='undefined'||!window.booted||!window.lxDrvTx)return 0;const P=st(),inn=P.inn||(D.txtOut||{}).inn;if(!inn||!Object.keys(P.wait||{}).length&&!Object.keys(P.open).length)return 0;busy=true;let n=0;
 try{const t=await lxDriveRoTok(!!inter),seen=P.seen=P.seen||{},L=(await lxDrvTx.api('files?q='+encodeURIComponent("'"+inn+"' in parents and trashed=false and name contains 'anlam-'")+'&fields=files(id,name,size,modifiedTime,md5Checksum)&pageSize=100&orderBy='+encodeURIComponent('modifiedTime desc'),t)).files||[],ids=new Set(L.map(f=>f.id));for(const k of Object.keys(seen))if(!ids.has(k))delete seen[k];
  for(const f of L.reverse()){if(!/^anlam-(?!is-)[a-z0-9]+\.json$/i.test(f.name))continue;const sg=f.md5Checksum||(f.modifiedTime+':'+f.size);if(seen[f.id]===sg)continue;
   let tx;tx=await(await lxDrvTx.api('files/'+f.id+'?alt=media',t,true)).text();/* indirme hatası dışarıdaki catch'e gider, dosya "görüldü" sayılmaz */try{n+=(await apply(JSON.parse(tx.replace(/^\uFEFF/,'')))).n}catch(e){console.error(e)}seen[f.id]=sg;saveUi()}
  return n}catch(e){return n}finally{busy=false}}
// ---- 2) Elle: ücretsiz Gemini / Claude ----
function manText(x,it,nm,tr){nm=nm||[];tr=tr||[];const s=[],at=new Map();for(const a of [...tr,...nm,...it])if(!at.has(a.s)){at.set(a.s,s.length+1);s.push(a)}const L=lxLangEn(x.l),q=v=>String(v||'').replace(/[|\r\n]+/g,' ').replace(/\s+/g,' ').trim();
 return`You are a ${L}-Turkish linguist. A Turkish learner is reading the ${L} sentences below. For each numbered word, decide what it means in ITS OWN sentence, not its most common meaning.

SENTENCES
${s.map((a,i)=>`S${i+1}: ${q(a.s)}${a.tr?` = ${q(a.tr)}`:''}`).join('\n')}
${nm.length?`\nNAMES (number | capitalised words | sentence)\n${nm.map((a,i)=>`N${i+1} | ${q(a.t)} | S${at.get(a.s)}`).join('\n')}\n`:''}
WORDS (number | word | sentence | known Turkish senses)
${it.map((a,i)=>`${i+1} | ${q(a.w)} | S${at.get(a.s)} | ${a.T.length?a.T.map((t,j)=>(j+1)+') '+q(t)).join('; '):'-'}`).join('\n')}

ANSWER FORMAT: one line per word, all ${it.length} lines, nothing else, in one code block:
number | number of the fitting known sense, or 0 | Turkish meaning in this sentence
- Turkish meaning: 1-3 words, lowercase, dictionary form (verbs end in -mek/-mak). If a Turkish translation is given after "=", prefer the word it uses.
- In a phrasal verb or idiom, give the meaning the word has inside it.
- If the meaning belongs to a fixed expression and not to the word alone (prime minister), add the expression as a 4th column: 7 | 0 | başbakan | prime minister
Example: 1 | 0 | ödemek${nm.length?`
Then one line per NAME: N1 | ad | short explanation or "-"
- "ad" = proper name that stays untranslated (person, street, company); add a short Turkish explanation only if the reader needs it (Downing Street → İngiliz hükümeti). "obek" = has an established Turkish equivalent, write it (Supreme Court → Yüksek Mahkeme). "yok" = ordinary words, write "-".`:''}${tr.length?`
Then, ONLY for sentences whose Turkish translation is wrong, incomplete or missing: S3 | correct natural Turkish translation`:''}${tr.some(a=>a.e)?`
Then, ONLY for sentences that need cleaning: ${tr.some(a=>a.e===2)?'M3 | sil (advertisement, menu or button text, cookie notice, share / subscribe line, stray code: not part of the text) or ':''}M3 | the same sentence with spelling and typing errors corrected${tr.some(a=>a.e===1)?', with exactly the same number of words (there is a sound recording)':''}. Never rephrase or shorten a correct sentence.`:''}`}
const parse=t=>{const o=[];o.nm=[];o.tr=[];o.cl=[];for(const l of String(t||'').split(/\r?\n/)){const z=l.match(/^[\s|*`]*([NSM])(\d{1,3})\s*\|\s*(.+)$/);if(z){const c=z[3].replace(/[`*]/g,'').split('|').map(v=>v.trim());if(z[1]==='S')o.tr.push({n:+z[2],tr:c[0]});else if(z[1]==='M')o.cl.push({n:+z[2],v:/^(sil|delete)$/i.test(c[0])?'':c[0]});else o.nm.push({n:+z[2],t:c[0].toLowerCase().replace('öbek','obek'),tr:(c[1]||'').replace(/^-$/,'')});continue}const m=l.match(/^[\s|*`]*(\d{1,3})\s*\|\s*(\d{1,2})\s*\|\s*([^|]*)(?:\|\s*([^|]*))?/);if(m)o.push({n:+m[1],m:+m[2],tr:m[3].replace(/[`*]/g,'').trim(),...(m[4]&&m[4].trim()?{ph:m[4].replace(/[`*]/g,'').trim()}:{})})}return o};
function manApply(t){const M=st().man,R=parse(t);if(!M||!M.it)return{err:'Önce listeyi kopyala.'};if(!R.length)return{err:'Cevap okunamadı. Yapay zekânın verdiği listenin tamamını kopyalayıp yeniden dene.'};
 const x=(D.texts||[]).find(t=>t.id===M.id),ss=[...new Set([...(M.tr||[]),...(M.nm||[]),...M.it].map(a=>a.s))],by=new Map((M.tr||[]).map(a=>[a.s,a]));if(!x||R.filter(a=>M.it[a.n-1]).length<Math.min(M.it.length,Math.ceil(M.it.length*.6)))return{err:'Cevapta kelimelerin çoğu eksik. Listenin tamamını kopyalayıp yeniden yapıştır.'};
 const n=partApply(x,M,{q:R.filter(a=>M.it[a.n-1]).map(a=>({k:M.it[a.n-1].k,m:a.m,tr:a.tr,ph:a.ph})),n:R.nm.filter(a=>(M.nm||[])[a.n-1]).map(a=>({k:M.nm[a.n-1].k,t:a.t,tr:a.tr})),c:R.tr.map(a=>[by.get(ss[a.n-1]),a]).filter(z=>z[0]).map(([c,a])=>({x:c.x,k:c.k,i:c.i,s:c.s,o:c.tr,tr:a.tr})),m:R.cl.flatMap(a=>(M.tr||[]).filter(c=>c.e&&c.s===ss[a.n-1]).map(c=>({x:c.x,k:c.k,i:c.i,s:c.s,v:a.v})))},'el');if(!n)return{err:'Bu cevap son kopyalanan listeye uymuyor ya da daha önce alınmış.'};delete st().man;save();return{n}}
const lesson=()=>{const id=(document.getElementById('sh2')||{dataset:{}}).dataset.lid;return(D.texts||[]).find(x=>x.id===id)||D.texts[cur]};
const left=x=>ready(x)?0:scan(x,5000,1,st().pos[x.id]||0).length;
function open(){const x=D.texts[cur];if(!okL(x))return;document.getElementById('sh2')?.remove();const all=left(x),m=document.createElement('div');m.id='sh2';m.dataset.lid=x.id;const I=n=>typeof lxIcon==='function'?lxIcon(n,'solo'):'',has=st().man&&st().man.id===x.id;
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh clm anl" role="dialog" aria-label="Dersi hazırla"><b>Dersi hazırla</b><small>${all?`Bu derste denetlenecek ${all} kelime var; çeviriler ve özel adlar da birlikte denetlenir.${all>MAN?` Bir seferde yaklaşık ${MAN} kelime hazırlanır.`:''} Ücretsiz Gemini, Claude ya da ChatGPT yeter; anahtar gerekmez.`:'Bu ders hazır, denetlenecek kelime yok.'}</small>
 ${all?`<p class="anl-st"><b>1.</b> Birine dokun: liste kopyalanır, uygulama açılır. Oraya yapıştırıp gönder.</p><div class="anl-row"><button type="button" class="lx-btn lx-btn-primary" onclick="lxCumAnlam.go('https://gemini.google.com/app','Gemini')">Gemini</button><button type="button" class="lx-btn lx-btn-primary" onclick="lxCumAnlam.go('https://claude.ai/new','Claude')">Claude</button><button type="button" class="lx-btn lx-btn-primary" onclick="lxCumAnlam.go('https://chatgpt.com/','ChatGPT')">ChatGPT</button></div>
 <details class="anl-ls" ontoggle="if(this.open)lxCumAnlam.show()"><summary>Listeyi göster</summary><textarea id="anlLs" rows="6" readonly aria-label="Yapay zekâya verilecek liste" onfocus="this.select()"></textarea></details>
 <p class="anl-st"><b>2.</b> Gelen listeyi kopyala, buraya dön ve yapıştır.</p><textarea id="anlTx" rows="4" aria-label="Yapay zekânın cevabı" placeholder="Cevabı buraya yapıştır" oninput="lxCumAnlam.typed()"></textarea><button type="button" id="anlGo" class="lx-btn lx-btn-primary" onclick="lxCumAnlam.paste()">Cevabı yapıştır</button>`:''}<small id="anlMsg" class="bph" role="status">${has?'Kopyalanan liste cevabını bekliyor.':''}</small><button type="button" class="lx-btn lx-btn-secondary" onclick="this.closest('#sh2').remove()">Kapat</button></div>`;document.body.append(m)}
const say=t=>{const e=document.getElementById('anlMsg');if(e)e.textContent=t};
const mk=x=>{const p=part(x,MAN);return st().man={id:x.id,at:Date.now(),it:[...p.it],nm:p.nm,tr:p.tr,end:p.end,len:p.len}};
function go(u,nm){const x=lesson();if(!left(x))return say('Hazırlanacak kelime kalmadı.');const M=mk(x),it=M.it;save();lxCopyNow(manText(x,it,M.nm,M.tr));const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener noreferrer';document.body.append(a);a.click();a.remove();say(it.length+' kelime kopyalandı. '+nm+'’a yapıştır, cevabı kopyalayıp dön.'.replace('Gemini’a','Gemini’ye').replace('ChatGPT’a','ChatGPT’ye'))}
/* kopyalama çalışmazsa liste elle seçilir */function show(){const x=lesson(),M=st().man,e=document.getElementById('anlLs');if(!e)return;const m=M&&M.id===x.id&&M.len?M:mk(x);save();e.value=manText(x,m.it,m.nm,m.tr)}
function typed(){const b=document.getElementById('anlGo'),v=(document.getElementById('anlTx')||{}).value;if(b)b.textContent=v&&v.trim()?'Anlamları yerleştir':'Cevabı yapıştır'}
async function paste(){const T=document.getElementById('anlTx');let v=T.value.trim();if(!v){try{v=await navigator.clipboard.readText()}catch(e){T.focus();return say('Pano okunamadı. Kutuya uzun basıp yapıştır.')}}
 const r=manApply(v);if(r.err)return say(r.err);const x=lesson(),k=left(x);open();say('Cevap yerleşti. '+(k?'Kalan: '+k+' kelime.':'Ders hazır.'));try{lxHaz.paint()}catch(e){}}
window.lxCumAnlam={tidy,cmode,PV,trReady,st,part,partApply,left,ready,flying,group,pend,names,scan,want,pack,put,apply,send,take,note,open,go,show,typed,paste,manText,manApply,parse,FIS,FMT,waiting:()=>Object.values(st().wait||{}).reduce((a,b)=>a+b[1],0)};
setInterval(()=>{try{if(typeof D==='undefined'||!window.booted||document.visibilityState!=='visible')return;if((tab==='lesson'||tab==='vlesson')&&D.texts&&D.texts[cur])note(D.texts[cur])}catch(e){}},20000);
})();
