// v1055 (Pilot 27.12: "drive üzerinden, API ihtiyacı olmadan; sistem Drive'a atsın, Gemini ya da Claude tamamlasın; öteki kullanıcılar da ücretsiz Gemini / Claude ile yapabilsin"; kılavuz K30).
// DERSTEKİ KELİMENİN O CÜMLEDEKİ ANLAMI, yapay zekâ anahtarı olmadan. Aynı liste iki yoldan gider, aynı kapıdan geçerek D.ctxSense'e yazılır:
//  1) Drive: telefon açılan dersin belirsiz kelimelerini "Metni Düzeltilecek"e koyar (anlam-is-<parti>.json); "Biçim çevirileri Lexora" görevi cevabı "Metni Tamamlananlar"a koyar (anlam-<parti>.json).
//  2) Elle: ders > Yapay zekâ ile çalış > "Kelime anlamlarını hazırla": metin kopyalanır, ücretsiz Gemini / Claude'a yapıştırılır, cevap geri yapıştırılır.
// Çeviriden ya da karttan kesin bulunan kelime listeye girmez. Kullanıcının 📍 seçimi ve var olan karar hiç değişmez.
(function(){
const HM=new WeakMap(),gst=()=>typeof lxGuest==='function'&&lxGuest(),KD=()=>window.lxKonukDers||{may:()=>false,on:()=>false,left:()=>0};
const FIS='lexora-anlam-is-v1',FMT='lexora-anlam-v1',MAXL=4,NEXT=2/* v1143 (O76): okunan dersin ardındaki 2 ders */,PV=3/* ders hazırlığının sürümü (O55); 3 = ajan cümleyi kendisi böler (O59) */,MAXI=400,MAN=80,AGAIN=3*864e5,KEEP=9000;
const SKIP=/^(that|this|with|from|have|they|were|been|will|would|there|their|what|when|your|about|which|them|then|than|into|also|some|more|only|over)$/i;
const st=()=>{const P=D.anPrep=D.anPrep||{};P.open=P.open||{};P.sent=P.sent||{};P.more=P.more||{};P.nw=P.nw||{};P.pos=P.pos||{};P.pv=P.pv||{};P.pe=P.pe||{};P.ns=P.ns||{};if(P.nsv!==7){if(P.nsv&&P.nsv<6)try{reAsk()}catch(e){console.error(e)}/* v1130: çevrilebilen adların (film, kitap) çevirisi ve bilgisi önceden hazırlanan derslerde de bir kez sorulur */P.ns={};P.nsv=7;P.rn=1;/* v1135: aynı kelimenin ikinci geçişi de sorulur */}P.wait=P.wait||{};P.nc=P.nc||{};P.cl=P.cl||{};return P}
const cmode=x=>{try{return st().nc[x.id]||hzOk(x)||x.src==='hatalar'||!window.lxLesCleanMode?0:lxLesCleanMode(x)}catch(e){return 0}};/* v1119 (O57): 2 metin temizlenir, 1 yalnız yazım, 0 dokunulmaz; ders bir kez temizlenir (geri alınırsa yeniden yapılmaz) */;
const okL=x=>x&&x.id&&x.l&&x.l!=='tr'&&!x.del&&(x.t||(x.cues||[]).length);
const clean=t=>typeof lxCleanSense==='function'?lxCleanSense(t):String(t||'').replace(/^\s*\d+[.)]\s*/,'').trim();
// v1140: önceki sürümde yanlış gelen kararlar bir kez düzeltilir. Öbek bilgisi kayıtlı ama işlenmemiş kararlar yeniden işlenir; edata yazılmış yabancı anlam ve kökün anlamları görülmeden verilmiş karar yeniden sorulur (rq); çekimli biçimin kartına kendiliğinden eklenmiş anlam (figures → "isim") geri alınır. Kullanıcının 📍 seçimine dokunulmaz.
function reAsk(){const S=D.ctxSense||{},lo=x=>String(x||'').toLocaleLowerCase('tr').trim();let n=0;for(const k in S){const r=S[k];if(!r||r.u||r.graded||r.m||!r.tr)continue;if(r.ph&&r.cq){delete r.cq;n++}const i=k.indexOf('|'),l=k.slice(0,k.indexOf(':')),wd=k.slice(k.indexOf(':')+1,i),w=D.words[k.slice(0,i)];if(r.ph)continue;if(lxSmall(l,wd)){if(!lxSmallOk(l,wd,r.tr)){r.rq=1;n++}continue}if(!w||!w.tr||w.of||!w.lem)continue;
  const T=senseList(w.tr),j=T.length-1;if(j>0&&lo(clean(T[j]))===lo(r.tr)&&senseList(w.en||'').length<=j&&senseList(w.ex||'').length<=j&&!D.words[k.slice(0,i)+'#'+(j+1)]){w.tr=T.slice(0,j).join(' / ');if(w.sl){delete w.sl[j];if(w.s==1){const v=Object.values(w.sl).map(Number).filter(z=>z<5);if(v.length)w.lv=Math.min(...v)}}if(w.note)try{setNoteField(w,'Türkçe',w.tr)}catch(e){}w.amod=Date.now();n++}
  if(r.a&&lxRootMore(w,senseList(w.tr).map(clean)).length){r.rq=1;n++}}return n}
// v1140 (O72, Pilot 28.12 15:26: figures → "isim"; kökte "şahsiyet, figür, şekil" duruyordu): kendi kartı olan çekimli biçimde (figures) kökün (figure) biçimde yazmayan anlamları da listeye girer
window.lxRootMore=(w,SL)=>{try{const b=D.words[w.lem];if(!b||b===w||!b.tr||b.of)return[];const lo=x=>String(x).toLocaleLowerCase('tr').replace(/\([^)]*\)/g,' '),has=lo(SL.join(' , ')).match(/\p{L}+/gu)||[],hit=p=>(lo(p).match(/\p{L}{3,}/gu)||[]).every(t=>has.some(h=>h.slice(0,Math.max(4,t.length-2))===t.slice(0,Math.max(4,t.length-2))));return senseList(b.tr).map(clean).filter(t=>{const P=t.replace(/\([^)]*\)/g,' ').split(/[,;]/).map(z=>z.trim()).filter(Boolean);return P.length&&!hit(P[0])}).slice(0,4)}catch(e){return[]}};
// saklanan kararlar: en eskiler düşer, kullanıcının seçtikleri düşmez
window.lxCtxTrim=function(){try{const S=D.ctxSense||{},ks=Object.keys(S);if(ks.length<=KEEP)return;ks.filter(k=>!S[k].u&&!S[k].graded).sort((a,b)=>(S[a].at||0)-(S[b].at||0)).slice(0,ks.length-KEEP+500).forEach(k=>delete S[k])}catch(e){}};
// all (v1116, O55): ders hazırlığı. Dersin bütün mavi ve sarı kelimeleri gider; şu an altında yazan karşılık (p) ve kesin sayılıp sayılmadığı (c) da yazılır, ajan yalnız yanlış olanı değiştirir. from: kaldığı cümle; out.end = sıradaki cümle.
function scan(x,max,all,from){const l=x.l,out=[],S=D.ctxSense||{},cu=(x.cues||[]).length?x.cues:null,kind=cu?'cues':'sentences',L=cu?cu.map(q=>String(q&&q.t||'').trim()):sentsOf(x).map(([a,b])=>x.t.slice(a,b).trim()),was=window.__pnX;window.__pnX=x;
 let i=from||0;try{for(;i<L.length&&out.length<max;i++){const s=L[i];if(s.length<4||s.length>600)continue;const tt=lessonTranslation(x,i,kind,'tr')||'',parts=fixHy(s,l).split(TOKRX),T=tt?lxGlTok(tt):null,cnt={};let used=null;
  try{if(lxForeign(parts,l))continue}catch(e){}
  for(let j=1;j<parts.length&&(all||out.length<max);j+=2){const p=parts[j],low=p.toLowerCase(),k=l+':'+low;if(p.length<2||!/\p{L}/u.test(p)||p===p.toUpperCase())continue;const oN=cnt[low]=(cnt[low]??-1)+1,key=ctxSenseKey(l,p,s,oN),rO=lxCtxRec(l,p,s,oN),wt=!rO&&lxCtxWait(l,p,s,oN);/* v1135 (O66): her geçiş ayrı sorulur */if(wt&&!oN&&S[key]){const z=[...lxPhCov(l,S[key].ph,s,lxOccs(l,p,s))][0];if(z){if(!S[key+'#'+z])S[key+'#'+z]=S[key];delete S[key]}}if(out.some(z=>z.k===key)||(oN?S[key]||rO&&rO.u:rO)&&(rO?.u||rO?.graded||!rO?.rq&&(!all||rO?.a===1&&all!==2/* 2 = gece düzeltmesi: hazır kararlar da listede (O92) */))||oN&&!all&&rO)continue;
   const c=String(wcls(k)||''),blue=/\bs0\b/.test(c),learn=/\bs1\b/.test(c);if(!blue&&!learn||blue&&(window.lxGlSkip?lxGlSkip(l,p):p.length<4||SKIP.test(p)))continue;
   if(lxPn(p,parts,j,l)||lxRoman(p,parts,j)||lxCodeInSent(p,s)||lxPhOf(l,p,s))continue;if(lxOccs(l,p,s).length>1){used=used||(lxPhrasesIn(l,s).used||new Set());if(used.has(j))continue}
   let wk=k,w=D.words[k];if(w&&w.of&&D.words[w.of]){wk=w.of;w=D.words[wk]}if(!w||!w.tr){const r=findLemma(l,p);if(r&&D.words[r]){wk=r;w=D.words[r]}}
   let SL=[],now='',ok=0,rx=[];if(w&&w.tr){const r=lxCtx(l,p,w,s,tt,oN);if(all){if(['phrase','code','list','user'].includes(r.src)&&!(all===2&&r.src==='phrase'&&rO&&rO.ph))continue;now=ctxClean(r.part||'',60);ok=r.sure&&now?1:0}else if(r.sure&&!wt&&!(rO&&rO.rq))continue;SL=(r.SL||[]).map(clean);if(!w.of&&w.lem)rx=lxRootMore(w,SL)}
   else if(T){const g=String(lxGlossGet(l,p)||'').split('|').filter(Boolean);ok=g.some(q=>lxGlHit(T,q))?1:0;if(ok&&!all)continue}
   if(all&&!now&&!(w&&w.tr))try{now=ctxClean(lxBlueMean(l,p,s,tt,0,oN)||'',60);if(!now)ok=0}catch(e){ok=0}
   if(wt)ok=0;const oc=lxOccTxt(l,p,s,oN);out.push({k:key,w:p,s,tr:tt,T:[...SL,...rx],...(rx.length?{on:SL.length}:{}),...(oc?{o:oc}:{}),wk:w&&w.tr?wk:'',...(all?{p:now,c:ok}:{})})}}}
 finally{window.__pnX=was}out.end=i;out.len=L.length;return out}
// v1115 (O54): dersteki, kararı bilinmeyen büyük harfli diziler (Downing Street): ad mı, öbek mi, ne demek? [{k,t,s,tr}]
/* v1137 (O67): tek kelimelik adın ne olduğu soruldu mu (v:2)? */const nk1=(l,p)=>[p,p.replace(/['’]s?$/u,'')].some(t=>{const v=(D.nmX||{})[l+':'+t];return v&&(v.t!=='ad'||v.v===2)});
function names(x){const l=x.l,out=[],seen=new Set();if(!window.lxNmCand)return out;const cu=(x.cues||[]).length?x.cues:null,kind=cu?'cues':'sentences',L=cu?cu.map(q=>String(q&&q.t||'').trim()):sentsOf(x).map(([a,b])=>x.t.slice(a,b).trim()),was=window.__pnX;window.__pnX=x;
 try{for(let i=0;i<L.length&&out.length<60;i++){const s=L[i];if(s.length<4||s.length>600)continue;const pt=fixHy(s,l).split(TOKRX),one=[],pinkA=(p,j)=>!(D.words[l+':'+p.toLowerCase()]||{}).s&&!(D.words[l+':'+p.toLowerCase()]||{}).unign&&autoIgn(p,pt,j,l);
  /* v1122: tek kelimelik pembe adlar da sorulur (Mis-Adventures ad değildir); kullanıcının kararı ve daha önce sorulan sorulmaz */for(let j=1;j<pt.length;j+=2){const p=pt[j],k=l+':'+p;if(p.length>2&&/^\p{Lu}/u.test(p)&&p!==p.toUpperCase()&&!(D.pn&&D.pn[k]===0)&&!nk1(l,p)&&!(window.lxNm&&lxNm(l,pt,j))&&(lxPn(p,pt,j,l)||pinkA(p,j)/* v1137: kendiliğinden pembe olan ad (Detroit) da sorulur; eskiden hiç sorulmuyordu */))one.push(p)}
  /* v1130 (O63): çevirisi ayrı sorulmamış, içinde sıradan kelime olan ad (Once Upon a Time in Hollywood) */const old=lxNmAll(l,pt).filter(r=>{const v=(D.nmX||{})[l+':'+r.t];return!r.voc&&v&&v.t==='ad'&&v.v!==2&&/\s/.test(r.t)&&r.t.split(/\s+/).some(z=>z.length>2&&lxCommonWord(z.toLowerCase(),l))}).map(r=>r.t);
  for(const t of [...lxNmCand(l,pt),...old,...one]){const k=l+':'+t;if(seen.has(k))continue;seen.add(k);out.push({k,t,s,tr:lessonTranslation(x,i,kind,'tr')||''})}}}finally{window.__pnX=was}return out}
const putAd=(l,w,a,ag)=>{const ok=lxNmPut(l,w,{t:a.t,tr:a.tr,i:a.i,p:a.p,v:ag?2:0});if(ok&&Array.isArray(a.p))for(const z of a.p)if(z&&z.w&&z.tr)try{lxPhXAdd(l,z.w,String(z.tr).toLocaleLowerCase('tr'))}catch(e){}return ok};
function putNames(rows,ask,ag){let n=0;for(const a of Array.isArray(rows)?rows:[]){const k=String(a&&a.k||'');if(!ask.has(k))continue;{const o=(D.nmX||{})[k];if(o&&!(ag&&o.t==='ad'&&o.v!==2&&a.t==='ad'))continue}if(!/\s/.test(k)){/* tek kelime: ad → pembe kalır; değilse sıradan kelime olur, karşılığı o cümleye yazılır */if(!['ad','obek','yok'].includes(a.t))continue;(D.nmX=D.nmX&&typeof D.nmX==='object'?D.nmX:{})[k]={t:a.t,tr:a.t==='ad'?ctxClean(a.tr,40):'',at:Date.now(),...(a.t==='ad'&&a.i?{i:ctxClean(a.i,50)}:{}),...(ag?{v:2}:{})};n++;if(a.t!=='ad'){D.pn=D.pn||{};if(D.pn[k]==null)D.pn[k]=0;const c=ask instanceof Map&&ask.get(k),tr=unLbl(ctxClean(a.tr,40).toLocaleLowerCase('tr'));if(c&&tr){const S=D.ctxSense=D.ctxSense||{},q=ctxSenseKey(k.slice(0,k.indexOf(':')),c.t,c.s);if(!S[q])S[q]={m:0,tr,at:Date.now(),a:1}}}continue}if(putAd(k.slice(0,k.indexOf(':')),k.slice(k.indexOf(':')+1),a,ag))n++}if(n){try{DV++}catch(e){}save();if(['lesson','vlesson'].includes(tab))try{lxRerender()}catch(e){}}return n}
// v1124 (O59, Pilot 28.12 13:13 "Infrastructure Minister öbeğini getirecek"): uygulama metni kendi kurallarıyla böler (ad, öbek, yabancı); ajan aynı cümleyi okuyup doğru sınırlarıyla yeniden işaretler ve ajanınki geçerlidir.
function guess(l,s){const o=[],pt=fixHy(s,l).split(TOKRX),in_=new Set();try{for(const r of lxNmAll(l,pt)){o.push({t:r.voc?'öbek':'ad',w:r.t,tr:r.tr===r.t?'':r.tr});r.t.split(/\s+/).forEach(z=>in_.add(z))}}catch(e){}
 try{for(let j=1;j<pt.length;j+=2)if(!in_.has(pt[j])&&pt[j]&&lxPn(pt[j],pt,j,l)===true&&!o.some(a=>a.w===pt[j]))o.push({t:'ad',w:pt[j],tr:''})}catch(e){}
 try{for(const m of lxPhGuess(l,s))if(!m.q&&!o.some(a=>a.w===m.sf))o.push({t:'öbek',w:m.sf,tr:String(lxPhXTr(l,m.c)||lxGlossGet(l,m.c)||'').split('|')[0].slice(0,40)})}catch(e){}return o}
const rxE=t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),at=(s,w)=>{const m=new RegExp('(?<![\\p{L}\\p{M}\\d])'+rxE(w)+'(?![\\p{L}\\p{M}\\d])','u').exec(s);return m?[m.index,m.index+w.length]:null};
// rows: [{l,s,t:'ad'|'obek'|'yabanci'|'yok',w,tr,c}]. Yalnız dersin kendi cümlesindeki, harfi harfine duran parça alınır. Kullanıcının eklediği kelime ve öbek değişmez.
function putUnits(rows,X,ag){if(!Array.isArray(rows)||!rows.length)return 0;const by=new Map(),was=window.__pnX;let n=0;for(const x of X)for(const s of sentL(x))if(!by.has(x.l+'\n'+s))by.set(x.l+'\n'+s,x);const G=new Map();for(const a of rows){const k=a&&a.l+'\n'+a.s;if(!by.has(k)||typeof a.w!=='string')continue;const w=a.w.trim(),p=at(a.s,w);if(!p||w.length>70)continue;(G.get(k)||G.set(k,[]).get(k)).push({...a,w,p})}
 const mine=(l,w)=>{const o=D.words[l+':'+w.toLowerCase()];return!!o&&(+o.s===1||+o.s===2)};
 for(const[k,U]of G){const x=by.get(k),l=x.l,s=U[0].s;window.__pnX=x;try{const pos=U.filter(u=>u.t!=='yok'),multi=w=>/\s/.test(w),NX=D.nmX&&typeof D.nmX==='object'?D.nmX:D.nmX={},pt=fixHy(s,l).split(TOKRX);
  // Ajanın birimiyle çakışan ya da "yok" dediği eski sınırlar (Minister Roberto Luque) kalkar; birimin içinde kalan kısa ad başka yerde doğru olabilir, kalır
  let P=[];try{P=lxPhGuess(l,s)}catch(e){}const old=new Set([...lxNmAll(l,pt).map(r=>r.t),...Object.keys(NX).filter(z=>z.startsWith(l+':')&&NX[z].t!=='yok').map(z=>z.slice(l.length+1))]);
  for(const o of old){if(!multi(o))continue;const q=at(s,o);if(!q)continue;const no=U.some(u=>u.t==='yok'&&u.w===o),hit=pos.some(u=>u.w!==o&&u.p[0]<q[1]&&q[0]<u.p[1]&&!u.w.includes(o));if(no||hit&&!pos.some(u=>u.w===o)){if(lxNmPut(l,o,{t:'yok'}))n++}}
  for(const m of P){const q=at(s,m.sf),no=U.some(u=>u.t==='yok'&&u.w===m.sf),hit=q&&pos.some(u=>u.w!==m.sf&&u.p[0]<q[1]&&q[0]<u.p[1]);if(m.q||!no&&!hit||pos.some(u=>u.w===m.sf))continue;const N=D.phNo=D.phNo&&typeof D.phNo==='object'?D.phNo:{},A=N[l+':'+m.c.toLowerCase().replace(/’/g,"'")]=N[l+':'+m.c.toLowerCase().replace(/’/g,"'")]||[];if(!A.includes(m.no)){A.push(m.no);if(A.length>20)A.shift();n++}const ks=Object.keys(N);if(ks.length>3000)delete N[ks[0]]}
  for(const u of U){const w=u.w,K=l+':'+w,tr=unLbl(ctxClean(u.tr,40)),caps=w.split(/\s+/).every(z=>/^\p{Lu}/u.test(z));if(mine(l,w)){/* v1142 (O75): öğrendiği kelimeyle aynı yazılan ad (Times) */if(u.t==='ad'&&!multi(w)&&/^\p{Lu}\p{Ll}/u.test(w)&&!nk1(l,w)){NX[K]={t:'ad',tr:unLbl(ctxClean(u.tr,40)),...(u.i?{i:ctxClean(u.i,50)}:{}),v:ag?2:0,at:Date.now()};n++}continue}D.pn=D.pn&&typeof D.pn==='object'?D.pn:{};
   if(u.t==='ad'){if(!/^\p{Lu}/u.test(w))continue;if(multi(w)){if(putAd(l,w,{t:'ad',tr:unLbl(ctxClean(u.tr,60)),i:ctxClean(u.i,70),p:u.p},ag))n++}else{if(D.pn[K]==null&&!lxCommonWord(w.toLowerCase(),l)){D.pn[K]=1;n++}if(D.pn[K]!==0&&(u.tr||u.i)&&!nk1(l,w)){NX[K]={t:'ad',tr:unLbl(ctxClean(u.tr,40)),...(u.i?{i:ctxClean(u.i,50)}:{}),v:ag?2:0,at:Date.now()};n++}}}
   else if(u.t==='yok'){if(!multi(w)&&/^\p{Lu}/u.test(w)&&D.pn[K]!==1){D.pn[K]=0;n++}}
   else if(u.t==='obek'&&multi(w)&&tr){const low=tr.toLocaleLowerCase('tr');for(const z of w.split(/\s+/))if(D.pn[l+':'+z]==null&&/^\p{Lu}/u.test(z)&&lxPn(z,pt,pt.indexOf(z),l)===true&&lxCommonWord(z.toLowerCase(),l))D.pn[l+':'+z]=0;if(caps&&lxNmPut(l,w,{t:'obek',tr}))n++;if((ag||!lxPhXTr(l,w))&&lxPhXAdd(l,w,caps?tr:low))n++}
   else if(u.t==='yabanci'&&!multi(w)&&!(D.words[l+':'+w.toLowerCase()]||{}).s){const c=String(u.c||'x').toLowerCase().slice(0,2);if(c!==l){lxFwSet(l+':'+w.toLowerCase(),c||'x',true);if(tr){const S=D.ctxSense=D.ctxSense||{},q=ctxSenseKey(l,w,s);if(!S[q])S[q]={m:0,tr:tr.toLocaleLowerCase('tr'),at:Date.now(),a:ag?1:2}}n++}}}
 }catch(e){console.error(e)}finally{window.__pnX=was}}
 if(n){try{lxNmReset();DV++}catch(e){}save();if(['lesson','vlesson'].includes(tab))try{lxRerender()}catch(e){}}return n}
const sentL=x=>(x.cues||[]).length?x.cues.map(q=>String(q&&q.t||'').trim()):sentsOf(x).map(([a,b])=>x.t.slice(a,b).trim());
// TEK KAPI: yalnız istenen kelimeler, geçerli Türkçe karşılık; var olan karar değişmez. rows: [{k|n,m,tr,st}], ask: Map(k → {w,T,tr,wk})
/* v1124 (O58): ajanın derste bulduğu, kartta olmayan anlam. Karta doğrudan yazılmaz: kart metin otomasyonuna gider, görev sözlükle doğrularsa anlam karta ve ortak depoya eklenir. Aynı anlam bir kez sorulur. */
function newSense(it,tr){const w=it.wk&&D.words[it.wk];if(window.lxSmall&&lxSmall(String(it.k||'').split(':')[0],it.w))return;if(!w||!w.tr||w.of||w.sn||![1,2].includes(+w.s)||!it.T.length||tr[0]==='-'||it.w.length<3||tr===it.w.toLowerCase())return;const lo=s=>String(s).toLocaleLowerCase('tr');if(it.T.some(t=>lo(t).split(/[,;/]/).some(q=>q.trim()===tr)))return;const A=w.lmd=Array.isArray(w.lmd)?w.lmd:[];if(A.includes(tr)||A.length>=12)return;A.push(tr);const L=w.lmiss=Array.isArray(w.lmiss)?w.lmiss:[];if(L.length<3)L.push({t:tr,s:String(it.s).slice(0,240),at:Date.now()})}
function put(rows,ask,ag){const S=D.ctxSense=D.ctxSense||{},W=new Set();let n=0,bad=0;for(const a of Array.isArray(rows)?rows:[]){const it=a&&ask.get(String(a.k||''));if(!it){bad++;continue}let old=S[a.k];if(old?.u||old?.graded)continue;if(old&&!/#/.test(a.k)&&lxCtxWait(it.k.slice(0,it.k.indexOf(':')),it.w,it.s,0))old=null;/* v1164 (O92): gece düzeltmesi (fx) hazır dersteki kararı ancak o karar gecenin gördüğüyle AYNIYSA değiştirir; kullanıcının seçimine dokunmaz */const gx=ag===1&&a.fx===1;if(gx&&old&&(old.u||old.fx||String(old.tr||'').toLocaleLowerCase('tr')!==String(a.o||'').toLocaleLowerCase('tr')&&(old.a===1||!!a.o)))continue;if(!gx&&old&&(!ag||old.u||old.graded||old.fx||old.a&&!old.rq&&(ag!==1||old.a===1)))continue;const o0=gx&&old?{...old}:null;/* öncelik: kullanıcının 📍 seçimi (u) > ders hazırlığı ajanı (a:1) > telefondaki ya da elle hazırlık (a:2) > uygulamanın kendi tahmini */
  let m=Math.round(+a.m)||0;if(m<0||m>it.T.length)m=0;if(a.st&&m&&clean(a.st)!==it.T[m-1])m=it.T.indexOf(clean(a.st))+1;
  let tr=unLbl(ctxClean(a.tr,40).toLocaleLowerCase('tr'));if(!/^-?[\p{L}\p{M}][\p{L}\p{M}\p{N} ,'’()-]*$/u.test(tr)||tr===it.w.toLowerCase()&&!it.tr.toLocaleLowerCase('tr').includes(tr))tr='';
  /* v1142 (O75): karşılık kelimenin kendisiyse ajan "bu bir ad" demiştir (Times → times yazılmaz); ne olduğu ayrıca sorulur */if(!m&&!a.ph&&/^\p{Lu}\p{Ll}/u.test(it.w)&&String(a.tr||'').trim().toLowerCase()===it.w.toLowerCase()&&a.k.slice(0,3)!=='de:'){const K=a.k.slice(0,a.k.indexOf(':')+1)+it.w,NX=D.nmX=D.nmX&&typeof D.nmX==='object'?D.nmX:{};if(!NX[K]){NX[K]={t:'ad',tr:'',at:Date.now(),v:0};const P=st();for(const x of D.texts||[])if(P.ns[x.id]&&sentL(x).includes(it.s))delete P.ns[x.id];P.rn=1;try{DV++}catch(e){}n++}W.add(it.w);continue}
  /* v1140 (O71, O72) */const smL=a.k.slice(0,a.k.indexOf(':'));if(!m&&tr&&!a.ph&&window.lxSmall&&lxSmall(smL,it.w)&&!lxSmallOk(smL,it.w,tr)){bad++;if(old&&old.rq)delete S[a.k];continue}if(m&&it.on!=null&&m>it.on){const P=it.T[m-1].replace(/\([^)]*\)/g,' ').split(/[,;]/).map(z=>z.trim()).filter(Boolean);if(!P.some(z=>z.toLocaleLowerCase('tr')===tr))tr=(P[0]||tr).toLocaleLowerCase('tr')}if(!m&&!tr){bad++;continue}const r=S[a.k]={m,tr,at:Date.now(),...(ag?{a:ag}:{})};if(gx){const G=st().gf=Array.isArray(st().gf)?st().gf:[];G.push({k:a.k,o:o0,n:tr,at:r.at});if(G.length>300)G.splice(0,G.length-300)}if(m)r.st=it.T[m-1];else if(a.ph){const ph=ctxClean(a.ph,60);if(ph&&ph.toLowerCase()!==it.w.toLowerCase())r.ph=ph}/* v1115 (O53): anlam bir öbeğinse öbeğin kendisi */if(ag&&r.ph&&!/^-/.test(tr)&&window.lxPhXAdd)try{lxPhXAdd(smL,r.ph,tr)}catch(e){}/* v1147 (O81): öbek önerisi hemen doğar, kelimenin çizilmesini beklemez */
  /* v1135 (O66): öbek bu geçişi kapsamıyorsa karar öteki geçişindir, oraya taşınır */if(r.ph){const l=a.k.slice(0,a.k.indexOf(':')),O=lxOccs(l,it.w,it.s),nx=+(a.k.split('#')[1]||0),C=O.length>1?lxPhCov(l,r.ph,it.s,O):null;if(C&&C.size&&!C.has(nx)){if(old)S[a.k]=old;else delete S[a.k];const k2=ctxSenseKey(l,it.w,it.s,[...C][0]);if(!S[k2])S[k2]=r}}n++;W.add(it.w);if(ag===1&&!m&&tr&&!a.ph)newSense(it,tr);
  try{if(m&&!(it.on!=null&&m>it.on)&&tr&&it.tr&&it.wk&&D.words[it.wk]&&lxGlIn(lxGlTok(it.tr),tr))altAdd(D.words[it.wk],m-1,[tr])}catch(e){}}
 if(n){lxCtxTrim();save();if(['lesson','vlesson'].includes(tab))try{lxDecorRefresh([...W])}catch(e){}}return{n,bad}}
// v1120: anlam yerine gramer etiketi yazılmaz: "mastar eki (-mek)" → "-mek", "özel ad" → karar yok
const LBL=/^(?:(?:mastar|yönelme|bulunma|ayrılma|belirtme|tamlayan|iyelik|çoğul|zaman|kip|hâl|hal) eki|(?:gelecek|geçmiş|geniş|şimdiki) zaman(?= \()|özel (?:ad|isim)|yardımcı fiil|(?:belirli |belirsiz )?artikel)\s*(?:\((-[^)]+)\))?$/,unLbl=t=>{const m=String(t||'').match(LBL);return m?m[1]||'':t};
setTimeout(function fixLbl(){try{if(!window.booted||typeof D==='undefined')return setTimeout(fixLbl,1500);const P=st();if(P.lb)return;P.lb=1;const S=D.ctxSense||{};for(const k in S){const r=S[k];if(!r||!r.a||!r.tr)continue;const t=unLbl(r.tr);if(t===r.tr)continue;if(t||r.m)r.tr=t;else delete S[k]}save()}catch(e){}},5200);
const mapOf=A=>new Map(A.map(x=>[x.k,x]));
// ---- 1) Drive ----
function note(x){if(!okL(x))return;if(memory?.last!==x)learn().last=x;const P=st(),now=Date.now();if(!P.open[x.id]||now-P.open[x.id]>36e5)try{saveUi()}catch(e){}P.open[x.id]=now;const ks=Object.keys(P.open);if(ks.length>200)for(const k of ks.sort((a,b)=>P.open[a]-P.open[b]).slice(0,60)){delete P.open[k];delete P.sent[k];delete P.more[k];delete P.ns[k];delete P.pos[k]}}
const trReady=x=>{try{if((x.cues||[]).length)return x.cues.every((q,i)=>!q||!q.t||!/\p{L}{2}/u.test(q.t)||lessonTranslation(x,i,'cues','tr'));/* videolu derste okunan altyazının çevirisi yeter */return!lessonTranslationMissing(x,'tr')}catch(e){return true}};
const flying=(P,id,on)=>Object.entries(P.wait).some(([b,w])=>w[2].includes(id)&&Date.now()-w[0]<AGAIN&&(!on||/^on/.test(b))),
 ready=(x,P)=>{P=P||st();return hzOk(x)||P.pv[x.id]===PV&&(P.pe[x.id]||0)===(x.ed||0)&&cmode(x)!==2};
// ---- v1143 (O77, Pilot 28.12 15:55: "hazırlanan dersler yalnız kullanıcıya ait saklansın; başka cihazda hesabını açınca düzeltmelerle gelsin") ----
// DERSİN HAZIRLIĞI DERSİN İÇİNDE DURUR: x.hz={v:PV,h:metnin özeti,at,by,k:{kelime|cümle:[m,tr,a,st,ph,u,cq]},n:adlar,p:öbekler,i:ad kararları,g:gramer soruları}. Ders her kullanıcının kendi gizli Drive alanına tek dosya olarak eşitlendiği için (sync.js L-<id>)
// hazırlık da onunla gider; ortak depoya gitmez (gemdrive.js ekLesson yalnız ad, metin, çeviri, ses alır). Çeviri düzeltmesi ve temizlenen metin zaten dersin kendisindedir. D.ctxSense dolup eskiler düşse de ders açılınca buradan geri gelir.
function hzHash(x){const c=x.cues||[],sg=(x.t||'').length+'|'+c.length+'|'+(x.ed||0)+'|'+(x.mt||0),o=HM.get(x);if(o&&o[0]===sg)return o[1];const s=c.length&&!x.cueEst?c.map(q=>q&&q.t||'').join('\n'):x.t||'';let a=5381,b=52711;for(let i=0;i<s.length;i++){const z=s.charCodeAt(i);a=(a*33^z)>>>0;b=(b*31+z)>>>0}const h=x.l+a.toString(36)+b.toString(36);HM.set(x,[sg,h]);return h}
function hzOk(x){const z=x&&x.hz;return!!z&&z.v===PV&&z.h===hzHash(x)}
const hzPart=(o,l,low)=>{const r={};for(const k in o||{}){if(!k.startsWith(l+':'))continue;const w=k.slice(l.length+1);if(low.includes(w.toLowerCase()))r[w]=o[k]}return r};
// Hazır dersin kararlarını dersin içine yazar. Değişiklik yoksa dokunmaz (boşuna eşitleme olmasın).
async function keep(x){const P=st();if(!okL(x)||x.src==='hatalar'||!ready(x,P)||(P.cl||{})[x.id])return false;const S=D.ctxSense||{},k={},l=x.l,L=sentL(x),low=L.join('\n').toLowerCase().replace(/’/g,"'"),old=hzOk(x)?x.hz:null;
 for(const s of L){const cn={};for(const w of fixHy(s,l).split(TOKRX).filter((_,j)=>j%2)){const lw=w.toLowerCase(),n=cn[lw]=(cn[lw]??-1)+1;for(const q of n?[n]:[0]){const key=ctxSenseKey(l,w,s,q),r=S[key],kk=key.slice(l.length+1);if(r&&!r.rq&&(r.a||r.u||r.graded))k[kk]=[r.m||0,r.tr||'',r.a||0,r.st||'',r.ph||'',r.u?1:0,r.cq?1:0,...(r.graded?[1]:[])];else if(!r&&old&&old.k[kk])k[kk]=old.k[kk]/* listeden düşmüş karar kaybolmaz */}}}
 let g=old&&old.g||null;if(window.lxGramDepo)try{const Q=await lxGramDepo.warm(x);if(Q)g=Q}catch(e){}
 const z={v:PV,h:hzHash(x),by:(P.by||{})[x.id]||old&&old.by||'ajan',s:P.ns[x.id]?P.nsv:old&&old.s||0/* adları hangi sürümle soruldu */,k,n:hzPart(D.nmX,l,low),p:hzPart(D.phX,l,low),i:hzPart(D.pn,l,low),...(g?{g}:{})},same=x.hz&&JSON.stringify({...x.hz,at:0})===JSON.stringify({...z,at:0});if(same)return false;
 x.hz={...z,at:Date.now()};save();return true}
// Dersin içindeki hazırlığı bu cihaza açar: kullanıcının seçimi ve var olan ajan kararı değişmez, yalnız eksik olan gelir.
function open_(x){if(!hzOk(x))return 0;const P=st(),z=x.hz,l=x.l,S=D.ctxSense=D.ctxSense||{},now=Date.now();let n=0;for(const kk in z.k||{}){const a=z.k[kk],k=l+':'+kk,o=S[k];if(!Array.isArray(a)||o&&(o.u||o.graded||!a[5]&&o.a&&(o.a===1||a[2]!==1)))continue;S[k]={m:a[0],tr:a[1],at:now,...(a[2]?{a:a[2]}:{}),...(a[3]?{st:a[3]}:{}),...(a[4]?{ph:a[4]}:{}),...(a[5]?{u:1}:{}),...(a[6]?{cq:1}:{}),...(a[7]?{graded:1}:{})};n++}
 for(const[f,d]of[['nmX',z.n],['phX',z.p],['pn',z.i]])for(const w in d||{}){const T=D[f]=D[f]&&typeof D[f]==='object'?D[f]:{};if(T[l+':'+w]===undefined){T[l+':'+w]=d[w];n++}}
 if(P.pv[x.id]!==PV||(P.pe[x.id]||0)!==(x.ed||0)){P.pv[x.id]=PV;P.pe[x.id]=x.ed||0;(P.by=P.by||{})[x.id]=z.by||'ajan';P.nc[x.id]=1;if(z.s===P.nsv)P.ns[x.id]=P.ns[x.id]||now;delete P.pos[x.id];n++}
 if(n){try{lxNmReset();DV++}catch(e){}save()}return n}
// İki cihazda birden değişen hazırlık kayıtları eşitlemede BİRLEŞİR (sync.js); eskiden bir cihazınki ötekini siliyordu.
const obj=v=>!!v&&typeof v==='object'&&!Array.isArray(v),rk=r=>r.u?4:r.graded?3:r.a===1?2:r.a?1:0;
window.lxHazKeys=new Set(['ctxSense','nmX','phX','phNo','pn','anPrep','gramPrep']);
window.lxHazMerge=function(k,l,r){if(!obj(l)||!obj(r))return l===undefined?r:l;const o={...r};
 if(k==='ctxSense'||k==='nmX'){for(const q in l){const a=l[q],b=r[q];o[q]=!obj(b)||!obj(a)||rk(a)>rk(b)||rk(a)===rk(b)&&(a.at||0)>=(b.at||0)?a:b}return o}
 if(k==='phNo'){for(const q in l)o[q]=Array.isArray(r[q])&&Array.isArray(l[q])?[...new Set([...r[q],...l[q]])].slice(-20):l[q];return o}
 if(k==='anPrep'||k==='gramPrep'){for(const q in l){const a=l[q],b=r[q];if(obj(a)&&obj(b)){const m=o[q]={...b};for(const i in a){const u=a[i],v=b[i];m[i]=typeof u==='number'&&typeof v==='number'?Math.max(u,v):obj(u)&&obj(v)&&(v.at||0)>(u.at||0)?v:u}}else o[q]=typeof a==='number'&&typeof b==='number'?Math.max(a,b):a}
  for(const b in o.dn||{})if(o.wait)delete o.wait[b];return o}
 return{...r,...l}};
// v1116 (O55): hazırlanacak dersler. on = yeni eklenen ve son açılan dersler; next = okunan kursların sıradaki bitmemiş dersleri (en son okunan kurstan 5, önceki iki kurstan 2'şer).
function group(){const P=st(),now=Date.now(),by=new Map((D.texts||[]).map(x=>[x.id,x])),on=[],next=[],add=(A,x)=>{if(okL(x)&&!x.keys&&(!window.lxHaz||!lxHaz.gate||(A===next?lxHaz.mode()==='auto':lxHaz.gate(x)))&&!on.includes(x)&&!next.includes(x))A.push(x)};
 for(const id of Object.keys(P.nw).sort((a,b)=>P.nw[b]-P.nw[a])){const x=by.get(id);if(!x||now-P.nw[id]>14*864e5){delete P.nw[id];continue}add(on,x)}
 for(const id of Object.keys(P.open).filter(id=>now-P.open[id]<7*864e5).sort((a,b)=>P.open[b]-P.open[a])){const x=by.get(id);if(x&&now-P.open[id]<AGAIN)add(on,x)}
 /* v1143 (O76): yalnız şu an okunan dersin kursu; hemen ardındaki ders hazırsa beklenir, değilse sıradaki 2 ders birlikte gider (ajan daha seyrek başlar) */for(const id of Object.keys(P.mq||{})){const x=by.get(id);if(!x||now-P.mq[id]>AGAIN){delete P.mq[id];continue}add(on,x)}const cx=['lesson','vlesson'].includes(tab)&&D.texts[cur];if(cx&&cx.c&&!gst()/* konukta yalnız eklenen / açılan ders */)try{const ls=lessonsOf(cx.c).map(z=>z[0]),A=ls.slice(ls.indexOf(cx)+1).filter(t=>!t.done&&okL(t)&&!t.keys).slice(0,NEXT);if(ls.includes(cx)&&A.length&&!ready(A[0],P))A.forEach(t=>add(next,t))}catch(e){}return{on,next}}
function due(x,P,now,on){/* v1124: sırada bekleyen ders açılınca öne alınır, saatlik sırayı beklemez */if(flying(P,x.id,on))return 0;if(!ready(x,P)){if(!trReady(x)&&now-(P.nw[x.id]||x.at||0)<4e4)return 0;/* v1127: yeni dersin çevirisi en çok 40 sn beklenir; gelmezse çeviriyi de ajan yazar */return 1}
 /* v1143 (O76): hazır dersi yeniden açmak iş başlatmaz (eskiden 3 günde bir yeniden soruluyordu) */return!P.ns[x.id]&&!(hzOk(x)&&x.hz.s===P.nsv)?2:0}
const done=(P,x,by,cl)=>{if(cl)P.nc[x.id]=1;(P.by=P.by||{})[x.id]=by||'ajan';P.pv[x.id]=PV;P.pe[x.id]=x.ed||0;delete P.pos[x.id];delete P.more[x.id]};
function want(k){const P=st(),now=Date.now(),G=group(),cx=['lesson','vlesson'].includes(tab)&&D.texts[cur];G.on.sort((a,b)=>(b===cx)-(a===cx));const A=k==='on'?G.on:k==='next'?G.next:[...G.on,...G.next],out=[];let tot=0;for(const x of A){if(out.length>=(k==='next'?NEXT:MAXL)||tot>=600)break;/* paket küçük kalsın: ajan her satırı okuyabilsin */const w=due(x,P,now,true);if(!w)continue;const nm=P.ns[x.id]?[]:names(x),it=w===1?scan(x,MAXI,1,P.pos[x.id]):scan(x,MAXI),tr=w===1?trs(x,P.pos[x.id]||0,it.end):[];
  if(!it.length&&!nm.length&&!tr.length){P.ns[x.id]=P.sent[x.id]=now;if(w===1&&it.end>=it.len)done(P,x,'',cmode(x));continue}tot+=it.length;out.push({x,it,nm,tr,full:w===1})}return out}
const pend=()=>{const P=st(),now=Date.now(),G=group();const w=[...G.on.filter(x=>!gst()||KD().may(x)),...G.next].map(x=>due(x,P,now,true));if(gst())return w.includes(1);if(P.rn&&!w.includes(2))delete P.rn;return w.includes(1)||!!P.rn};
// Çevirisi denetlenecek cümleler (O55). Kullanıcının elle yazdığı çeviri (trM) ve My Mistakes gitmez.
function trs(x,a,b){const o=[];if(x.src==='hatalar')return o;const cu=(x.cues||[]).length?x.cues:null,L=cu?cu.map(q=>String(q&&q.t||'').trim()):sentsOf(x).map(([p,q])=>x.t.slice(p,q).trim());const e=cmode(x);for(let i=a;i<Math.min(b,L.length);i++){if(!L[i]||e!==2&&(L[i].length<4||L[i].length>600||!/\p{L}{2}/u.test(L[i])||cu&&cu[i].trM))continue;o.push({...(e?{e}:{}),x:x.id,k:cu?'c':'s',i,s:L[i],tr:lessonTranslation(x,i,cu?'cues':'sentences','tr')||''})}return o}
const pack=(W,b)=>{const q=[],s=[],n=[],c=[],nk=new Set();for(const{x,it,nm,tr}of W){const at=new Map(),row=a=>{const sk=x.l+'\n'+a.s;if(!at.has(sk)){at.set(sk,s.length);s.push({l:x.l,s:a.s,...(a.tr?{tr:a.tr}:{})})}return at.get(sk)};for(const a of tr||[]){const g=guess(x.l,a.s);c.push({x:a.x,k:a.k,i:a.i,r:row(a),...(a.e?{e:a.e}:{}),...(g.length?{g}:{})})};for(const a of nm||[])if(!nk.has(a.k)){nk.add(a.k);n.push({k:a.k,t:a.t,i:row(a)})}for(const a of it)q.push({k:a.k,w:a.w,i:row(a),...(a.o?{o:a.o}:{}),...(a.T.length?{T:a.T}:{}),...(a.p?{p:a.p}:{}),...(a.c?{c:1}:{})})}const fb=(st().fb||[]).filter(f=>W.some(w=>w.x.l===f.l)).slice(-15).map(f=>({w:f.w,s:f.s,x:f.ai,v:f.lx}));/* v1148 (O85): Pilot'un beğenmediği kararlar ajana örnek olarak gider */return{format:FIS,batch:b,at:new Date().toISOString().slice(0,10),...(fb.length?{fb}:{}),s,q,...(n.length?{n}:{}),...(c.length?{c,u:1}:{})}};
let busy=false;
// Yeni eklenen ve açılan dersler ayrı pakette ve önce gider (adı "on" ile başlar); sıradaki dersler onlar bitince gider.
async function send(inter,only){if(window.lxHaz?.mode()==='off'||navigator.onLine===false)return 0;const g=gst();if(g&&!(window.lxKonukDers&&KD().on()))return 0;if(busy||typeof D==='undefined'||!window.booted||!window.lxDrvTx)return 0;busy=true;
 try{const on=true,W=want('on').filter(w=>!g||w.full),nx=g?[]:want('next');W.push(...nx);if(g){let k=KD().left();for(let i=0;i<W.length;i++)if(!st().pos[W[i].x.id]&&k--<=0)W.splice(i--,1)}if(!W.length)return 0;const t=await lxDrv.ftok(!!inter),dir=await(g?KD():lxDrvTx).dirs(t),P=st(),t0=Date.now(),ALL=W;/* v1127: bekleyen her ders AYRI pakettir, cevabı ötekileri beklemeden gelir. Ekrandaki ders önce yüklenir ve en yeni adı alır (ajan en yeniden başlar) */const PK=on&&window.lxCumAnlam.each!==0/* test: 0 = tek paket */?ALL.map(w=>[w]):[ALL];let uploaded=0;for(let z=0;z<PK.length;z++){const W=PK[z],b=(on?'on':'')+(t0+PK.length-z).toString(36);
  if(window.lxHaz?.mode()==='off'||navigator.onLine===false)break;
  const up=await lxDrvTx.outPut(t,dir.out,'an'+b,'anlam-is-'+b+'.json',new Blob([JSON.stringify(pack(W,b))],{type:'application/json'}),'application/json');uploaded+=W.length;
  if(!g)for(const row of W)try{window.lxCoach?.queue(row.x,b)}catch(e){console.warn(e)}
  if(g){KD().rec(b,up.id,'a');KD().count(W[0].x)}const now=Date.now(),mt={};
  for(const{x,it,nm,full}of W){P.sent[x.id]=now;if(nm.length)P.ns[x.id]=now;else P.ns[x.id]=P.ns[x.id]||now;mt[x.id]=full?[it.end,it.end>=it.len?1:0,x.ed||0,cmode(x)?1:0]:0}P.wait[b]=[now,W.reduce((a,w)=>a+w.it.length,0),W.map(w=>w.x.id),mt,...(nx.includes(W[0])?[1]:[])];/* 5. alan: önden hazırlanan ders */for(const k of Object.keys(P.wait))if(now-P.wait[k][0]>14*864e5)delete P.wait[k]}
  if(!uploaded)return 0;if(on)P.fq=1;/* dershazir.js ajanı başlatır */P.inn=dir.inn;if(!g)(D.txtOut=D.txtOut||{}).inn=D.txtOut.inn||dir.inn;save();return uploaded}
 catch(e){return 0}finally{busy=false}}
// Çeviri düzeltmesi: yalnız cümle ve çeviri gönderildiği hâlindeyse yazılır; arada değişen, kullanıcının yazdığı çeviri kalır. Eski hâli D.trFix'te durur.
// v1149 (O86): çeviri hafızası. Yalnız ajanın düzelttiği, 5 ve daha çok kelimelik cümle (kısa cümlenin anlamı yerine göre değişir: "– Doch."). P.tm = {dil|cümle: [çeviri, zaman]}
const tmK=(l,s)=>l+'|'+String(s||'').replace(/\s+/g,' ').trim(),tmOk=s=>{const n=(String(s).match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)||[]).length;return n>=5&&String(s).length<=400};
function tmAdd(l,s,v){if(!tmOk(s))return;const P=st(),M=P.tm=P.tm&&typeof P.tm==='object'?P.tm:{};M[tmK(l,s)]=[v,Date.now()];const ks=Object.keys(M);if(ks.length>1200)ks.sort((a,b)=>M[a][1]-M[b][1]).slice(0,200).forEach(k=>delete M[k])}
window.lxTrMem=(l,s)=>{try{const M=(D.anPrep||{}).tm,r=M&&tmOk(s)&&M[tmK(l,s)];return r?r[0]:''}catch(e){return''}};
function putTr(rows,ids,ag){let n=0;const by=new Map((D.texts||[]).map(x=>[x.id,x])),H=new Set();for(const a of Array.isArray(rows)?rows:[]){const x=a&&ids.has(a.x)&&by.get(a.x),cu=a&&a.k==='c',i=+(a&&a.i),v=String(a&&a.tr||'').replace(/\s+/g,' ').trim();if(!x||!Number.isInteger(i)||x.src==='hatalar'||v.length<1||v.length>900||/[<>]/.test(v)||!/\p{L}|\d/u.test(v))continue;
  const q=cu?(x.cues||[])[i]:sentsOf(x)[i];if(!q||cu&&q.trM)continue;const s=cu?String(q.t||'').trim():x.t.slice(q[0],q[1]).trim(),o=lessonTranslation(x,i,cu?'cues':'sentences','tr')||'';if(s!==a.s||o===v||o!==String(a.o||'')&&!(!a.o&&!cu)&&!(!a.o&&cu&&!q.trM))continue;/* v1127: gönderilirken çevirisi olmayan cümleye arada gelen makine çevirisi ajanınkini engellemez */
  if(cu)q.tr=v;else{x.trs=x.trs&&typeof x.trs==='object'?x.trs:{};x.trs[i]=v}try{lxTrStamp(x,cu?'cues':'sentences',i,'tr')}catch(e){}if(ag===1)tmAdd(x.l,s,v);(D.trFix=D.trFix||[]).push({x:x.id,k:a.k,i,o,at:Date.now()});H.add(x);n++}
 if(n){if(D.trFix.length>600)D.trFix.splice(0,D.trFix.length-600);H.forEach(x=>{x.mt=Date.now();x.trV=1});try{DV++;const x=D.texts[cur];if(['lesson','vlesson'].includes(tab)&&H.has(x)&&typeof syncLessonTrDom==='function')syncLessonTrDom(x)}catch(e){}}return n}
// Drive dışındaki yollar (telefondaki anahtar, elle kopyala/yapıştır) aynı listeyi ve aynı kapıyı kullanır
function part(x,max){const P=st(),a=P.pos[x.id]||0,it=scan(x,max,1,a),nm=P.ns[x.id]&&a?[]:names(x);return{it,nm,tr:trs(x,a,it.end),end:it.end,len:it.len}}
function putClean(rows,X){const P=st();for(const a of Array.isArray(rows)?rows:[]){const x=a&&X.find(z=>z.id===a.x);if(!x||!cmode(x)||!Number.isInteger(+a.i)||typeof a.v!=='string')continue;const L=P.cl[x.id]=P.cl[x.id]||[];if(!L.some(o=>o.i===+a.i))L.push({i:+a.i,k:a.k,s:String(a.s||''),v:a.v.trim()})}}
// Temizlik ders bütünüyle hazır olunca bir kez uygulanır. Döner: null = şimdi olmaz (düzenleme penceresi açık)
// v1139 (O70, Pilot 28.12 15:11: "yapay zekâdan öğrendikleriyle Lexora kendini geliştirsin"): ajanın kararları sonraki derslerde Lexora'nın kendi ön denetimine girer; son sözü yine ajan söyler (tahmin "kesin" sayılmaz, yine sorulur).
// 1) Ajanın sildiği sayfa artığı satır ("6 hours ago") bir sonraki haberde eklenirken gelmez: yalnız satırın TAMAMI aynıysa.
const jkN=s=>String(s).toLowerCase().replace(/^[#*\s]+|[*\s]+$/g,'').replace(/\d+/g,'#').replace(/\s+/g,' ').trim(),jkAdd=(P,s)=>{const k=jkN(s);if(k.length<3||k.split(' ').length>14)return;const J=P.jk=P.jk&&typeof P.jk==='object'?P.jk:{};J[k]=(J[k]||0)+1;const ks=Object.keys(J);if(ks.length>800)for(const q of ks.slice(0,100))delete J[q]};
window.lxJunkLine=s=>{try{const k=jkN(s),J=(D.anPrep||{}).jk;/* cümle gibi duran satır tek kanıtla atılmaz */return!!(J&&k&&J[k]>=(k.split(' ').length>5||/[.!?]$/.test(k)?2:1))}catch(e){return false}};
// Rebuild from live decisions. Never train on a prediction or on a study grade.
const FN=/^(the|and|for|with|from|that|this|was|were|are|has|have|had|his|her|its|their|our|your|not|but|der|die|das|den|dem|des|ein|eine|einen|einem|einer|und|mit|von|ist|sind|war|hat|nicht|los|las|una|del|con|por|que|para|что|это|для|как|был|она|они|его|или|при|без)$/;
let memory;
const hintWord=v=>v&&v.length>2&&!FN.test(v);
function* decisions(data,map){
 const S=data.ctxSense||{},seen=new Set(),wanted=new Set();
 for(const k in S){
  const q=S[k];if(q&&!q.ph&&!q.rq&&(q.u&&!q.graded||q.a===1)&&(q.st||q.tr))wanted.add(k.split('|')[0]);
 }
 if(!wanted.size)return;
 for(const x of data.texts||[]){
  if(!okL(x)||x.keys)continue;
  yield;
  const agent=data.anPrep?.by?.[x.id]==='ajan';
  for(const s of sentL(x)){
   yield;
   if(!s||s.length>600)continue;
   const parts=fixHy(s,x.l).split(TOKRX),counts=Object.create(null);
   for(let j=1;j<parts.length;j+=2){
    const w=parts[j].toLowerCase(),k=x.l+':'+w;
    if(!wanted.has(k))continue;
    const n=counts[w]=(counts[w]??-1)+1,key=ctxSenseKey(x.l,w,s,n),q=S[key];
    if(!q||seen.has(key)||q.ph||q.rq||q.graded||!q.st&&!q.tr||lxSmallNo(x.l,w,q))continue;
    if(!q.u&&!q.fx&&!(agent&&q.a===1))continue;
    seen.add(key);
    if(!map.has(k))map.set(k,[]);
    map.get(k).push({key,q,left:(parts[j-2]||'').toLowerCase(),right:(parts[j+2]||'').toLowerCase()});
   }
  }
 }
}
function learn(){
 const rev=D.anPrep?.lrv||0;
 if(memory&&memory.data===D&&memory.source===D.ctxSense&&memory.rev===rev)return memory;
 const job=memory={data:D,source:D.ctxSense,rev,map:new Map(),done:false},it=decisions(D,job.map);
 function step(){
  if(job!==memory||job.data!==D||job.source!==D.ctxSense)return;
  try{
   const start=performance.now();
   do{if(it.next().done){job.done=true;return}}while(performance.now()-start<5);
   setTimeout(step,16);
  }catch(e){job.map.clear();job.done=true;console.warn('Lexora',e)}
 }
 step();return job;
}
window.lxLrn=function(l,word,s,n){
 if(window.__lxHam||!s)return null;
 const job=learn(),w=String(word).toLowerCase(),A=job.map.get(l+':'+w);
 if(!job.done||!A)return null;
 const pt=fixHy(s,l).split(TOKRX),ix=[];
 for(let j=1;j<pt.length;j+=2)if(pt[j].toLowerCase()===w)ix.push(j);
 if(n==null&&ix.length!==1)return null;
 const j=ix[n??0];if(!j)return null;
 const a=(pt[j-2]||'').toLowerCase(),b=(pt[j+2]||'').toLowerCase(),same=ctxSenseKey(l,w,s,n);
 const valid=A.filter(z=>z.key!==same&&job.source[z.key]===z.q&&!z.q.rq);
 const hits=valid.filter(z=>
   (hintWord(a)&&z.left===a||hintWord(b)&&z.right===b));
 // A weak shared preposition alone requires three unanimous agent examples.
 if(!hits.length&&valid.length>=3&&valid.every(z=>z.q.a===1&&!z.q.fx&&!z.q.u)&&
    valid.some(z=>/^(in|at|on|an|im|am|на|в)$/.test(b)&&b===z.right))hits.push(...valid);
 const own=hits.filter(z=>z.q.u||z.q.fx),pool=own.length?own:hits;
 if(!pool.length||new Set(pool.map(z=>z.q.st||z.q.tr)).size!==1)return null;
 const q=pool[0].q;return{st:q.st||'',tr:q.tr||''};
};

async function tidy(x){const P=st(),o=P.cl[x.id];if(!o||!ready(x,P))return 0;const h=window.lxGramDepo?lxGramDepo.key(x):'',r=await lxLesClean(x,o);if(!r)return null;if(r.del)for(const a of o)if(!a.v&&a.s)jkAdd(P,a.s);delete P.cl[x.id];P.pe[x.id]=x.ed||0;if(r.del+r.fix&&window.lxGramDepo)await lxGramDepo.moved(h,x);save();return r}
function partApply(x,p,r,by){const finish=journal(x,p.it,r,by),cm=cmode(x);putClean(r.m,[x]);const nt=putTr(r.c,new Set([x.id])),w=put(r.q,mapOf(p.it),2),nn=putNames(r.n,mapOf(p.nm))+putUnits(r.u,[x],0),P=st();P.ns[x.id]=P.ns[x.id]||Date.now();P.sent[x.id]=Date.now();if(p.end>=p.len)done(P,x,by,cm);else P.pos[x.id]=p.end;finish();logP(x,by||'ai',{q:w.n,u:(r.u||[]).length,c:nt,m:(r.m||[]).length});save();return w.n+nn+nt}
// v1128 (O62, Pilot 28.12 14:06: "Ders gerçekten hazırlandı mı? Kim hazırladı?"): dersi kimin, ne zaman hazırladığı ve kaç şeyi düzelttiği
function logP(x,by,n){const P=st(),L=P.log=P.log||{},o=L[x.id]&&L[x.id].by===by&&Date.now()-L[x.id].at<36e5?L[x.id]:{q:0,u:0,c:0,m:0};L[x.id]={by,at:Date.now(),q:o.q+n.q,u:o.u+n.u,c:o.c+n.c,m:o.m+n.m};const ks=Object.keys(L);if(ks.length>300)ks.sort((a,b)=>L[a].at-L[b].at).slice(0,50).forEach(k=>delete L[k])}
// Store deltas only. No card, progress, media, or scheduling data in this journal.
const sameVal=(a,b)=>JSON.stringify(a??null)===JSON.stringify(b??null);
function journal(x,items,r,source){
 const P=st(),before=[],lines=new Set(sentL(x)),keys=new Set();
 for(const a of items)if(lines.has(a.s))keys.add(a.k);
 for(const a of Array.isArray(r.u)?r.u:[])if(a?.l===x.l&&lines.has(a.s)&&a.w)keys.add(ctxSenseKey(x.l,a.w,a.s));
 const capture=(f,k,v)=>before.push([f,k,v??null]);
 for(const k of keys)capture('ctxSense',k,D.ctxSense?.[k]);
 for(const a of Array.isArray(r.c)?r.c:[])if(a?.x===x.id&&lines.has(a.s)&&Number.isInteger(+a.i)){
  const cu=a.k==='c',i=+a.i;
  capture(cu?'cue':'trs',[i,a.s],cu?x.cues?.[i]?.tr:x.trs?.[i]);
  const k=tmK(x.l,a.s);capture('tm',k,P.tm?.[k]);
 }
 // On normal Drive and manual requests there is one lesson per packet.
 const groups=['phX','nmX','pn','phNo'],prefix=x.l+':',maps={};
 if(r.u?.length||r.n?.length||r.q?.some(a=>a?.ph))for(const f of groups){
  maps[f]=new Map();
  for(const k in D[f]||{})if(k.startsWith(prefix))maps[f].set(k,f==='phNo'&&Array.isArray(D[f][k])?[...D[f][k]]:D[f][k]);
 }
 return ()=>{
  const changes=[];
  for(const f in maps)for(const k in D[f]||{})if(k.startsWith(prefix)&&!sameVal(maps[f].get(k),D[f][k]))capture(f,k,maps[f].get(k));
  for(const [f,k,v] of before){
   const now=f==='cue'?x.cues?.[k[0]]?.tr:f==='trs'?x.trs?.[k[0]]:f==='tm'?P.tm?.[k]:D[f]?.[k];
   if(now!=null&&!sameVal(v,now))changes.push([f,k,v,now]);
  }
  if(!changes.length)return;
  const list=P.history=P.history||[];
  list.unshift({id:x.id,at:Date.now(),source,changes:JSON.parse(JSON.stringify(changes))});
  list.splice(10);
 };
}
function historyHtml(x){
 const h=st().history?.find(o=>o.id===x.id);
 if(!h)return'';
 return `<details class="anl-ls"><summary style="min-height:44px;font-weight:600">Hazırlama geçmişi ve geri alma</summary>
 <small>${new Date(h.at).toLocaleString('tr-TR')} · ${h.source==='el'?'Elle':'Drive'}<br>Son paketin anlam, çeviri, ad ve öbek düzeltmeleri geri alınır. Sonraki düzenlemelerin, seviyelerin, metin temizliği ve gramer soruları korunur.</small>
 <button type="button" class="lx-btn lx-btn-secondary" onclick="lxCumAnlam.undo(${Number(h.at)})">Son düzeltmeleri geri al</button></details>`;
}
async function undo(at){
 const x=lesson(),P=st(),list=P.history||[],h=list.find(o=>o.id===x?.id);
 if(!h||h.at!==at||!confirm('Son paketin anlam, çeviri, ad ve öbek düzeltmeleri geri alınsın mı? Ortak öbek ve anlamlar diğer derslerde de değişebilir.'))return;
 let count=0,phrase=false;
 for(const [f,k,v,after] of h.changes){
  let obj,key=k;
  if(f==='cue'||f==='trs'){
   const [i,s]=k,cu=f==='cue',a=cu?x.cues?.[i]:sentsOf(x)[i];
   if(!a||(cu?a.trM||String(a.t||'').trim()!==s:x.t.slice(a[0],a[1]).trim()!==s))continue;
   obj=cu?a:x.trs;key=cu?'tr':i;
  }else if(f==='tm')obj=P.tm;
  else if(['ctxSense','nmX','pn','phX','phNo'].includes(f)&&typeof k==='string'&&k.startsWith(x.l+':'))obj=D[f];
  if(!obj||!sameVal(obj[key],after))continue;
  if(v==null)delete obj[key];else obj[key]=v;
  if(f==='phX')phrase=true;
  if(f==='cue'||f==='trs')try{lxTrStamp(x,f==='cue'?'cues':'sentences',k[0],'tr')}catch(_){}
  count++;
 }
 list.splice(list.indexOf(h),1);
 if(count){
  if(phrase)window.lxPhReload?.(x.l);
  if(x.hz)x.hz.v=0;
  x.mt=Date.now();P.lrv=(P.lrv||0)+1;
  try{DV++;syncLessonTrDom(x);lxRerender()}catch(_){}
 }
 save();document.getElementById('sh2')?.remove();
 toast(count?'Geri alınan kayıt sayısı '+count:'Kayıtlar değişmiş, üzerine yazılmadı.');
 if(count)await keep(x);
}
async function apply(j){if(!j||j.format!==FMT||!Array.isArray(j.q))throw new Error('Anlam paketi değil');const P=st(),gc=j.gece===1,w=gc?null:P.wait[j.batch];
 if(!gc&&P.dn?.[j.batch])return{n:0,bad:0,tr:0};
 const ids=w?new Set(w[2]):gc?new Set(Array.isArray(j.x)?j.x.map(String):[]):new Set(Object.keys(P.open)),ask=new Map(),NA=new Map(),X=(D.texts||[]).filter(x=>ids.has(x.id)&&okL(x));if(!gc)for(const x of X){
  // Another device may have sent the batch. Preserve that import unless a newer local action supersedes it.
  const meta=w?.[3]?.[x.id],sent=w?.[0]||parseInt(String(j.batch).replace(/^on/,''),36)||0;
  if((meta&&meta[2]!== (x.ed||0))||P.manualAt?.[x.id]>=sent||(!w&&Math.max(P.sent[x.id]||0,x.ed||0)>sent))ids.delete(x.id);
 }
 for(let i=X.length-1;i>=0;i--)if(!ids.has(X[i].id))X.splice(i,1);
 for(const x of X){for(const a of scan(x,1e5,gc?2:1)){ask.set(a.k,a);if(/^\p{Lu}\p{Ll}{2,}/u.test(a.w))NA.set(x.l+':'+a.w,{k:x.l+':'+a.w,t:a.w,s:a.s})}if(Array.isArray(j.n)&&j.n.length)for(const a of names(x))NA.set(a.k,a)}
 const finish=X.map(x=>journal(x,ask.values(),j,"drive"));
 putClean(j.m,X);const nt=putTr(j.c,ids,1),r=put(j.q,ask,1);r.n+=putNames(j.n,NA,1)+putUnits(j.u,X,1);r.tr=nt;finish.forEach(f=>f());if(!gc)for(const x of X){const S=new Set(sentL(x)),K=new Set();for(const[k,a]of ask)if(S.has(a.s))K.add(k);logP(x,'ajan',{q:j.q.filter(a=>K.has(a.k)).length,u:(j.u||[]).filter(a=>a.l===x.l&&a.t!=='yok'&&S.has(a.s)).length,c:(j.c||[]).filter(a=>a.x===x.id).length,m:(j.m||[]).filter(a=>a.x===x.id).length})}
 P.lrv=(P.lrv||0)%9999+1;if(gc){if(r.n+nt)for(const x of X)try{await keep(x)}catch(e){}save();return r}P.wd=0;const dn=P.dn=P.dn||{};dn[j.batch]=Date.now();{const q=Object.keys(dn);if(q.length>120)q.sort((a,b)=>dn[a]-dn[b]).slice(0,40).forEach(b=>delete dn[b])}if(w){delete P.wait[j.batch];for(const x of X){const m=w[3]&&w[3][x.id];if(m&&m[2]===(x.ed||0)){if(m[1])done(P,x,'',m[3]);else P.pos[x.id]=m[0]}}if(/^on/.test(j.batch)){const d=Date.now()-Math.max(w[0],P.fr||0);/* v1122: yalnız anında başlatılan işin süresi ölçülür; saatlik görevi bekleme süresi ortalamaya girmez */if(P.fr&&P.fr>w[0]-72e4&&d<45*6e4)P.du2=P.du2?Math.round((P.du2*2+d)/3):d}if(!gst()){const T=D.txtOut=D.txtOut||{};(T.done=T.done||[]).push('an'+j.batch)}}save();return r}
async function take(inter){if(busy||typeof D==='undefined'||!window.booted||!window.lxDrvTx)return 0;const P=st(),inn=P.inn||(D.txtOut||{}).inn;if(!inn||!Object.keys(P.wait||{}).length&&!Object.keys(P.open).length&&!Object.keys(P.pv||{}).length)return 0;busy=true;let n=0;
 try{const t=await lxDriveRoTok(!!inter),seen=P.seen=P.seen||{},L=(await lxDrvTx.api('files?q='+encodeURIComponent("'"+inn+"' in parents and trashed=false and name contains 'anlam-'")+'&fields=files(id,name,size,modifiedTime,md5Checksum)&pageSize=100&orderBy='+encodeURIComponent('modifiedTime desc'),t)).files||[],ids=new Set(L.map(f=>f.id));for(const k of Object.keys(seen))if(!ids.has(k))delete seen[k];
  for(const f of L.reverse()){if(!/^anlam-(?!is-)[a-z0-9]+\.json$/i.test(f.name))continue;const sg=f.md5Checksum||(f.modifiedTime+':'+f.size);if(seen[f.id]===sg)continue;
   let tx;tx=await(await lxDrvTx.api('files/'+f.id+'?alt=media',t,true)).text();/* indirme hatası dışarıdaki catch'e gider, dosya "görüldü" sayılmaz */try{n+=(await apply(JSON.parse(tx.replace(/^\uFEFF/,'')))).n}catch(e){console.error(e)}seen[f.id]=sg;saveUi()}
  return n}catch(e){return n}finally{busy=false}}
// ---- 2) Elle: ücretsiz Gemini / Claude ----
function manText(x,it,nm,tr){nm=nm||[];tr=tr||[];const s=[],at=new Map();for(const a of [...tr,...nm,...it])if(!at.has(a.s)){at.set(a.s,s.length+1);s.push(a)}const L=lxLangEn(x.l),q=v=>String(v||'').replace(/[|\r\n]+/g,' ').replace(/\s+/g,' ').trim();/* v1245 (O98): soluk zeminli öbek önerilerinden Türkçesi olmayanlar yapay zekâya tek tek sorulur */const PG=[];if(tr.length)for(const a of s){try{for(const g of guess(x.l,a.s))if(g.t==='öbek'&&!g.tr&&/\s/.test(g.w)&&!/^\p{Lu}/u.test(g.w))PG.push([at.get(a.s),g.w])}catch(e){}}
 return`You are a ${L}-Turkish linguist. A Turkish learner is reading the ${L} sentences below. For each numbered word, decide what it means in ITS OWN sentence, not its most common meaning.

SENTENCES
${s.map((a,i)=>`S${i+1}: ${q(a.s)}${a.tr?` = ${q(a.tr)}`:''}`).join('\n')}
${nm.length?`\nNAMES (number | capitalised words | sentence)\n${nm.map((a,i)=>`N${i+1} | ${q(a.t)} | S${at.get(a.s)}`).join('\n')}\n`:''}
WORDS (number | word | sentence | known Turkish senses)
${it.map((a,i)=>`${i+1} | ${q(a.w)}${a.o?` (the one in "${q(a.o)}")`:''} | S${at.get(a.s)} | ${a.T.length?a.T.map((t,j)=>(j+1)+') '+q(t)).join('; '):'-'}`).join('\n')}

ANSWER FORMAT: one line per word, all ${it.length} lines, nothing else, in one code block:
number | number of the fitting known sense, or 0 | Turkish meaning in this sentence
- Turkish meaning: 1-3 words, lowercase, dictionary form (verbs end in -mek/-mak). If a Turkish translation is given after "=", prefer the word it uses.
- In a phrasal verb or idiom, give the meaning the word has inside it.
- If a known sense fits, use its number, even if the translation chose a looser word (figure = şahsiyet, although the translation says isim).
- Prepositions and conjunctions (in, on, at, by, for, as, so ...): only the word's own function, a suffix or postposition (-de, -e, -den, için, ile, üzerinde, çünkü). If the meaning belongs to a whole expression (in conversation with → sohbet ederken), add that expression as the 4th column.
- If the meaning belongs to a fixed expression and not to the word alone (prime minister), add the expression as a 4th column: 7 | 0 | başbakan | prime minister
- If a numbered word is not an ordinary ${L} word but a proper name (person, place, sports club, company, brand), do NOT invent a meaning. Write instead: number | ad | Turkish form or - | what it is in 2-4 Turkish words or -     (12 | ad | - | Avustralya futbol kulübü). A word derived from a name is an ordinary word and gets its meaning (Beninese → Beninli, Victorian → Viktorya dönemi). Never leave a word without a line.
Example: 1 | 0 | ödemek${nm.length?`
Then one line per NAME: N1 | ad | short explanation or "-"
- "ad" = proper name that stays untranslated (person, street, company); add a short Turkish explanation only if the reader needs it (Downing Street → İngiliz hükümeti). "obek" = has an established Turkish equivalent, write it (Supreme Court → Yüksek Mahkeme). "yok" = ordinary words, write "-". For a single word: "ad" = really a name (place, institution, brand or known person: always say in 2-4 Turkish words what it is: Detroit → Amerika'da bir şehir; a story character: "-"); "obek" = an ordinary word, write its Turkish meaning in this sentence.`:''}${tr.length?`
Then, ONLY for sentences whose Turkish translation is wrong, incomplete or missing: S3 | correct natural Turkish translation`:''}${tr.some(a=>a.e)?`
Then, ONLY for sentences that need cleaning: ${tr.some(a=>a.e===2)?'M3 | sil (advertisement, menu or button text, cookie notice, share / subscribe line, stray code: not part of the text) or ':''}M3 | the same sentence with spelling and typing errors corrected${tr.some(a=>a.e===1)?', with exactly the same number of words (there is a sound recording)':''}. Never rephrase or shorten a correct sentence.`:''}${tr.length?`
Then mark the units of each sentence that are more than single words, one line each, copied exactly from the sentence: A3 | ad | Roberto Luque | -   or   A3 | öbek | Infrastructure Minister | altyapı bakanı
- "ad" = proper name (person, place, company) without its title; "öbek" = a fixed expression or title worth learning (2-4 words, Turkish meaning required), not a free combination; "yabancı:fr" = a single word that is not ${L} (give its language code).${PG.length?`
- The reader already sees these expressions highlighted, but they have NO Turkish meaning yet. Write a line for EACH of them: "öbek" with its Turkish meaning if it is a real fixed expression or term (country of citizenship → vatandaşı olunan ülke; if applicable → varsa; noted for → ile tanınan), or "yok" if it is only a free combination (A3 | yok | the big house):
${PG.map(g=>'  S'+g[0]+': '+q(g[1])).join('\n')}`:''}`:''}`}
const parse=t=>{const o=[];o.nm=[];o.tr=[];o.cl=[];o.un=[];o.ad=[];for(const l of String(t||'').split(/\r?\n/)){{const d=l.match(/^[\s|*`]*(\d{1,3})\s*\|\s*ad\s*\|\s*([^|]*)\|\s*([^|`*]*)/i);if(d){(o.ad=o.ad||[]).push({n:+d[1],tr:d[2].replace(/[`*]/g,'').trim().replace(/^-$/,''),i:d[3].trim().replace(/^-$/,'')});continue}}const z=l.match(/^[\s|*`]*([NSMA])(\d{1,3})\s*\|\s*(.+)$/);if(z){const c=z[3].replace(/[`*]/g,'').split('|').map(v=>v.trim());if(z[1]==='S')o.tr.push({n:+z[2],tr:c[0]});else if(z[1]==='A'){const f=/^(ad|öbek|obek|yok|yabanc[ıi])(?::([a-z]{2}))?$/i.exec(c[0]);if(f&&c[1])o.un.push({n:+z[2],t:f[1].toLowerCase().replace('öbek','obek').replace('yabancı','yabanci'),c:f[2]||'',w:c[1],tr:(c[2]||'').replace(/^-$/,''),...(c[3]&&c[3]!=='-'?{i:c[3]}:{})})}else if(z[1]==='M')o.cl.push({n:+z[2],v:/^(sil|delete)$/i.test(c[0])?'':c[0]});else o.nm.push({n:+z[2],t:c[0].toLowerCase().replace('öbek','obek'),tr:(c[1]||'').replace(/^-$/,'')});continue}const m=l.match(/^[\s|*`]*(\d{1,3})\s*\|\s*(\d{1,2})\s*\|\s*([^|]*)(?:\|\s*([^|]*))?/);if(m)o.push({n:+m[1],m:+m[2],tr:m[3].replace(/[`*]/g,'').trim(),...(m[4]&&m[4].trim()?{ph:m[4].replace(/[`*]/g,'').trim()}:{})})}return o};
function manApply(t){const M=st().man,R=parse(t);if(!M||!M.it)return{err:'Önce listeyi kopyala.'};if(!R.length&&!R.ad.length)return{err:'Cevap okunamadı. Yapay zekânın verdiği listenin tamamını kopyalayıp yeniden dene.'};
 const x=(D.texts||[]).find(t=>t.id===M.id),ss=[...new Set([...(M.tr||[]),...(M.nm||[]),...M.it].map(a=>a.s))],by=new Map((M.tr||[]).map(a=>[a.s,a]));const AD=R.ad.filter(a=>M.it[a.n-1]&&/^\p{Lu}/u.test(M.it[a.n-1].w));if(!x||R.filter(a=>M.it[a.n-1]).length+AD.length<Math.min(M.it.length,Math.ceil(M.it.length*.6)))return{err:'Cevapta kelimelerin çoğu eksik. Listenin tamamını kopyalayıp yeniden yapıştır.'};
 if(M.hash&&(M.hash!==hzHash(x)||M.ed!==(x.ed||0)))return{err:'Ders değişti. Güncel listeyi yeniden kopyala.'};
 const n=partApply(x,M,{q:R.filter(a=>M.it[a.n-1]).map(a=>({k:M.it[a.n-1].k,m:a.m,tr:a.tr,ph:a.ph})),n:R.nm.filter(a=>(M.nm||[])[a.n-1]).map(a=>({k:M.nm[a.n-1].k,t:a.t,tr:a.tr})),c:R.tr.map(a=>[by.get(ss[a.n-1]),a]).filter(z=>z[0]).map(([c,a])=>({x:c.x,k:c.k,i:c.i,s:c.s,o:c.tr,tr:a.tr})),m:R.cl.flatMap(a=>(M.tr||[]).filter(c=>c.e&&c.s===ss[a.n-1]).map(c=>({x:c.x,k:c.k,i:c.i,s:c.s,v:a.v}))),u:[...R.un.filter(a=>ss[a.n-1]).map(a=>({l:x.l,s:ss[a.n-1],t:a.t,w:a.w,tr:a.tr,c:a.c,...(a.i?{i:a.i}:{})})),.../* O99: kelime satırında "ad" denen tek kelime (Carlton) pembe olur, altında ne olduğu yazar */AD.map(a=>({l:x.l,s:M.it[a.n-1].s,t:'ad',w:M.it[a.n-1].w,tr:a.tr.slice(0,40),...(a.i?{i:a.i.slice(0,30)}:{})}))]},'el');if(!n)return{err:'Bu cevap son kopyalanan listeye uymuyor ya da daha önce alınmış.'};(st().manualAt=st().manualAt||{})[x.id]=Date.now();delete st().man;save();return{n}}
const lesson=()=>{const id=(document.getElementById('sh2')||{dataset:{}}).dataset.lid;return(D.texts||[]).find(x=>x.id===id)||D.texts[cur]};
const left=x=>ready(x)?0:scan(x,5000,1,st().pos[x.id]||0).length;
// Local review is independent of Drive readiness. No predictions are saved automatically.
async function review(x,m){
 const box=m.querySelector('#lxLocal');if(!box)return;
 const S=sentL(x),rows=[],seen=new Set(),l=x.l,kind=x.cues?.length?'cues':'sentences';
 const alive=()=>m.isConnected&&D.texts[cur]===x;
 let count=0,start=performance.now();
 const wait=()=>new Promise(resolve=>setTimeout(resolve,16));
 if(memory?.done)memory=null;
 const job=learn();job.last=x;
 while(alive()&&job===memory&&!job.done)await wait();
 for(let si=0;si<S.length&&alive();si++){
  if(performance.now()-start>6){box.textContent='Cümleler taranıyor · '+si+' / '+S.length;await wait();start=performance.now()}
  const s=S[si];if(!s||s.length>600||x.keys)continue;
  const pt=fixHy(s,l).split(TOKRX),tt=lessonTranslation(x,si,kind,'tr')||'';
  for(let j=1;j<pt.length;j+=2){
   const word=pt[j],k=l+':'+word.toLowerCase(),card=D.words[k],w=card?.of?D.words[card.of]:card;
   if(!w?.tr||w.s===3||card.s===3||seen.has(k)||lxOccs(l,word,s).length>1)continue;
   const opts=senseList(w.tr).map(clean);
   if(opts.length<2||opts.length>8||opts.some(t=>!t)||new Set(opts).size!==opts.length)continue;
   const key=ctxSenseKey(l,word,s,0),r=D.ctxSense?.[key];
   if(r?.ph||r?.rq||lxPhOf(l,word,s)||lxPn(word,pt,j,l)||lxCodeInSent(word,s))continue;
   const c=lxCtx(l,word,w,s,tt,0);
   if(['phrase','list','code'].includes(c.src))continue;
   const known=r&&c.sure&&c.i!=null&&['user','ai'].includes(c.src)&&!r?.graded;
   if(known)count++;
   else if(r||c.sure)continue;
   seen.add(k);rows.push({word,k,key,s,si,opts,record:r,known,i:c.i,src:c.src,tr:w.tr});
  }
 }
 if(!alive())return;
 const gm=window.lxGramDepo,h=gm?.key(x),g=D.gramPrep?.got?.[h];
 const label=g>0?g+' gramer sorusu hazır':g===0?'Uygun gramer sorusu bulunmadı':D.gramPrep?.sent?.[h]?'Gramer yanıtı bekleniyor':'Gramer için yerel kurallar kullanılabilir';
 const btn=(t,fn)=>{const b=document.createElement('button');b.type='button';b.className='lx-btn lx-btn-secondary';b.textContent=t;b.onclick=fn;box.append(b);return b};
 const line=t=>{const p=document.createElement('p');p.style.cssText='margin:6px 0;overflow-wrap:anywhere';p.textContent=t;box.append(p)};
 // Ask for the exact source form. Other forms may be valid in a different context.
 async function grammar(){
  box.replaceChildren();line('Dersin gramer soruları hazırlanıyor…');
  await gm.warm(x);
  const seen=new Set(),questions=[];
  function collect(items){
   for(const q of items){
    const s=q.pre+q.ans+q.post;
    if(window.lxCoach?.allowed(x,q)===false||!q.ex||seen.has(s)||!q.opts?.length||S[q.si]?.replace(/\s+/g,' ').trim()!==s)continue;
    if(new Set([q.ans,...q.opts].map(t=>t.trim().normalize().toLowerCase())).size!==q.opts.length+1)continue;
    questions.push(q);seen.add(s);if(questions.length>=10)break;
   }
  }
  collect(grLessonPrep(x));
  for(let i=0;i<S.length&&questions.length<10&&alive();i+=24){
   await wait();
   const part={l,n:x.n,cues:S.slice(i,i+24).map(t=>({t}))};
   collect(grLessonBank(part).map(q=>({...q,si:q.si+i})));
  }
  if(!alive())return;
  let pos=0,score=0;
  function ask(){
   box.replaceChildren();
   if(pos===questions.length){
    line(pos?'Metinle eşleşen cevap · '+score+' / '+pos:'Bu ders için uygun gramer sorusu bulunamadı.');
    btn('Özete dön',home);return;
   }
   const q=questions[pos++];line(pos+' / '+questions.length+' · '+q.name);
   line('Metinde hangi biçim kullanılmış?');line(q.pre+' ____ '+q.post);
   const options=mix([q.ans,...q.opts]).map(t=>btn(t==='—'?'Artikelsiz':t,()=>{
    options.forEach(b=>b.disabled=true);
    if(t===q.ans)score++;
    window.lxCoach?.mark(l+':gram:'+q.tp,t===q.ans);
    line(q.pre+q.ans+q.post);line(q.ex);
    const reason=q.w?.[q.opts.indexOf(t)];if(reason)line(reason);
    line(q.dp?'Hazırlanmış soru':'Cihazdaki gramer kuralı');
    btn('Devam',ask);
   }));
   btn('Özete dön',home);
  }
  ask();
 }
 function home(){
  box.replaceChildren();line('Cihazda inceleme · '+S.length+' cümle');line(label);
  if(window.lxCoach)btn('Ders koçu · Hatalarım, okuma ve konuşma',()=>lxCoach.open(x));
  if(gm&&typeof grLessonBank==='function'&&!x.keys)btn('Gramer çalış',()=>grammar().catch(e=>{console.error(e);home();line('Gramer çalışması açılamadı.')}));
  if(count)btn('Anlam çalış · '+count,()=>run(true));
  if(rows.length>count)btn('Anlam seç · '+(rows.length-count),()=>run(false));
  if(!rows.length)line('Bu derste çalışmaya uygun çok anlamlı kart bulunamadı.');
 }
 function run(practice){
  const list=rows.filter(r=>!!r.known===practice);let pos=0,score=0;
  function next(){
   box.replaceChildren();
   if(pos>=list.length){line(practice?'Doğru cevap · '+score+' / '+list.length:'İnceleme tamamlandı.');btn('Özete dön',()=>lxCumAnlam.open());return}
   const a=list[pos++];line(pos+' / '+list.length+' · '+a.word);line(a.s);
   line(practice?'Bu cümlede hangi anlam kullanılmış?':'Seçtiğin anlam bu cümleye kaydedilir.');
   if(!practice&&a.src==='lrn'&&a.i!=null)line('Önceki örneklerden öneri · '+a.opts[a.i]);
   const choices=[];
   a.opts.forEach((t,i)=>choices.push(btn(t,()=>{
    if(!alive())return;
    const card=D.words[a.k],w=card?.of?D.words[card.of]:card;
    if(sentL(x)[a.si]!==a.s||w?.tr!==a.tr||D.ctxSense?.[a.key]!==a.record){lxCumAnlam.open();return}
    choices.forEach(b=>b.disabled=true);
    if(practice){
     if(i===a.i)score++;
     window.lxCoach?.mark(a.k,i===a.i);
     line((i===a.i?'Doğru · ':'Kayıtlı karşılık · ')+a.opts[a.i]);
     line(a.src==='user'?'Senin seçimin':'Yapay zekâ kararı');
    }else{
     D.ctxSense=D.ctxSense||{};
     D.ctxSense[a.key]={m:i+1,st:t,tr:'',u:1,at:Date.now()};
     memory=null;save();lxDecorRefresh(a.word);line('Kaydedildi · '+t);
     btn('Geri al',()=>{if(D.ctxSense[a.key]===rec){delete D.ctxSense[a.key];memory=null;save();lxDecorRefresh(a.word)}lxCumAnlam.open()});
     const rec=D.ctxSense[a.key];
    }
    skip.textContent='Devam';
   })));
   const skip=btn('Geç',next);btn('Özete dön',()=>lxCumAnlam.open());
  }
  next();
 }
 home();
}

function open(){const x=D.texts[cur];if(!okL(x))return;document.getElementById('sh2')?.remove();const all=window.lxHaz?.mode()==='off'?0:left(x),m=document.createElement('div');m.id='sh2';m.dataset.lid=x.id;const I=n=>typeof lxIcon==='function'?lxIcon(n,'solo'):'',has=st().man&&st().man.id===x.id;
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh clm anl" role="dialog" aria-label="Dersi hazırla"><b>Dersi hazırla</b><small>${window.lxHaz&&lxHaz.mode()==='off'?'Dersi Lexora kendi kurallarıyla hazırlıyor.':all?`Bu derste denetlenecek ${all} kelime var; çeviriler ve özel adlar da birlikte denetlenir.${all>MAN?` Bir seferde yaklaşık ${MAN} kelime hazırlanır.`:''} Ücretsiz Gemini, Claude ya da ChatGPT yeter; anahtar gerekmez.`:'İnceleme bekleyen kelime yok.'}</small>
 ${window.lxHaz?lxHaz.modeHtml():''}<section id="lxLocal" style="border:1px solid var(--line);padding:12px;border-radius:14px;display:grid;gap:6px;overflow-wrap:anywhere">Cihazdaki anlamlar inceleniyor…</section>${(()=>{const h=window.lxHaz&&lxHaz.link()&&lxHaz.mode()!=='off'?lxHaz.state(x):null;return h==null?'':`<p class="anl-st">${h==='ok'?esc(lxHaz.who(x)):h==='wait'?'Ders gönderildi, hazırlanıyor.':lxHaz.mode()==='man'?'Bu ders gönderilmedi. Lexora’nın hazırladığı hâli görüyorsun.':'Dersler açılınca kendiliğinden gönderilir. Beklemek istemezsen şimdi gönder.'}</p><button type="button" id="anlPush" class="lx-btn lx-btn-primary" onclick="lxHaz.push('${x.id}')">${h==='ok'?'Yapay zekâya yeniden gönder':h==='wait'?'Yeniden dene':'Yapay zekâya gönder'}</button>${all?'<details class="anl-ls"><summary>Kendim kopyalayıp yapıştırayım</summary>':''}`})()}${window.lxHaz&&lxHaz.hasCmp(x)?`<button type="button" id="anlFark" class="lx-btn lx-btn-secondary" onclick="lxHaz.fark('${x.id}')">Lexora ile yapay zekâ farkını gör</button>`:''}${all&&(!window.lxHaz||lxHaz.mode()!=='off')?`<p class="anl-st"><b>1.</b> Birine dokun: liste kopyalanır, uygulama açılır. Oraya yapıştırıp gönder.</p><div class="anl-row"><button type="button" class="lx-btn lx-btn-primary" onclick="lxCumAnlam.go('https://gemini.google.com/app','Gemini')">Gemini</button><button type="button" class="lx-btn lx-btn-primary" onclick="lxCumAnlam.go('https://claude.ai/new','Claude')">Claude</button><button type="button" class="lx-btn lx-btn-primary" onclick="lxCumAnlam.go('https://chatgpt.com/','ChatGPT')">ChatGPT</button></div>
 <details class="anl-ls" ontoggle="if(this.open)lxCumAnlam.show()"><summary>Listeyi göster</summary><textarea id="anlLs" rows="6" readonly aria-label="Yapay zekâya verilecek liste" onfocus="this.select()"></textarea></details>
 <p class="anl-st"><b>2.</b> Gelen listeyi kopyala, buraya dön ve yapıştır.</p><textarea id="anlTx" rows="4" aria-label="Yapay zekânın cevabı" placeholder="Cevabı buraya yapıştır" oninput="lxCumAnlam.typed()"></textarea><button type="button" id="anlGo" class="lx-btn lx-btn-primary" onclick="lxCumAnlam.paste()">Cevabı yapıştır</button>${window.lxHaz&&lxHaz.drive()?'</details>':''}`:''}${historyHtml(x)}<small id="anlMsg" class="bph" role="status">${has?'Kopyalanan liste cevabını bekliyor.':''}</small><button type="button" class="lx-btn lx-btn-secondary" onclick="this.closest('#sh2').remove()">Kapat</button></div>`;document.body.append(m);
 setTimeout(()=>{if(m.isConnected)review(x,m).catch(e=>{console.error(e);m.querySelector('#lxLocal').textContent='Cihazdaki inceleme tamamlanamadı.'})},0)}
const say=t=>{const e=document.getElementById('anlMsg');if(e)e.textContent=t};
const mk=x=>{const p=part(x,MAN);return st().man={id:x.id,ed:x.ed||0,hash:hzHash(x),at:Date.now(),it:[...p.it],nm:p.nm,tr:p.tr,end:p.end,len:p.len}};
function go(u,nm){const x=lesson();if(!left(x))return say('Hazırlanacak kelime kalmadı.');const M=mk(x),it=M.it;save();lxCopyNow(manText(x,it,M.nm,M.tr));const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener noreferrer';document.body.append(a);a.click();a.remove();say(it.length+' kelime kopyalandı. '+nm+'’a yapıştır, cevabı kopyalayıp dön.'.replace('Gemini’a','Gemini’ye').replace('ChatGPT’a','ChatGPT’ye'))}
/* kopyalama çalışmazsa liste elle seçilir */function show(){const x=lesson(),M=st().man,e=document.getElementById('anlLs');if(!e)return;const m=M&&M.id===x.id&&M.len?M:mk(x);save();e.value=manText(x,m.it,m.nm,m.tr)}
function typed(){const b=document.getElementById('anlGo'),v=(document.getElementById('anlTx')||{}).value;if(b)b.textContent=v&&v.trim()?'Anlamları yerleştir':'Cevabı yapıştır'}
async function paste(){const T=document.getElementById('anlTx');let v=T.value.trim();if(!v){try{v=await navigator.clipboard.readText()}catch(e){T.focus();return say('Pano okunamadı. Kutuya uzun basıp yapıştır.')}}
 const r=manApply(v);if(r.err)return say(r.err);const x=lesson(),k=left(x);open();say('Cevap yerleşti. '+(k?'Kalan: '+k+' kelime.':'Ders hazır.'));try{lxHaz.paint()}catch(e){}}
window.lxCumAnlam={undo,keep,open:open,unpack:open_,hzOk,hzHash,reAsk,tidy,cmode,PV,trReady,st,part,partApply,left,ready,flying,group,pend,names,scan,want,pack,put,apply,send,take,note,go,show,typed,paste,manText,manApply,parse,FIS,FMT,waiting:()=>Object.values(st().wait||{}).reduce((a,b)=>a+b[1],0)};
setInterval(()=>{try{if(typeof D==='undefined'||!window.booted||document.visibilityState!=='visible')return;if((tab==='lesson'||tab==='vlesson')&&D.texts&&D.texts[cur])note(D.texts[cur])}catch(e){}},20000);
})();
