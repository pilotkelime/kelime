// v1055 (Pilot 27.12: "drive üzerinden, API ihtiyacı olmadan; sistem Drive'a atsın, Gemini ya da Claude tamamlasın; öteki kullanıcılar da ücretsiz Gemini / Claude ile yapabilsin"; kılavuz K30).
// DERSTEKİ KELİMENİN O CÜMLEDEKİ ANLAMI, yapay zekâ anahtarı olmadan. Aynı liste iki yoldan gider, aynı kapıdan geçerek D.ctxSense'e yazılır:
//  1) Drive: telefon açılan dersin belirsiz kelimelerini "Metni Düzeltilecek"e koyar (anlam-is-<parti>.json); "Biçim çevirileri Lexora" görevi cevabı "Metni Tamamlananlar"a koyar (anlam-<parti>.json).
//  2) Elle: ders > Yapay zekâ ile çalış > "Kelime anlamlarını hazırla": metin kopyalanır, ücretsiz Gemini / Claude'a yapıştırılır, cevap geri yapıştırılır.
// Çeviriden ya da karttan kesin bulunan kelime listeye girmez. Kullanıcının 📍 seçimi ve var olan karar hiç değişmez.
(function(){
const FIS='lexora-anlam-is-v1',FMT='lexora-anlam-v1',MAXL=4,MAXI=250,MAN=80,AGAIN=3*864e5,KEEP=9000;
const SKIP=/^(that|this|with|from|have|they|were|been|will|would|there|their|what|when|your|about|which|them|then|than|into|also|some|more|only|over)$/i;
const st=()=>{const P=D.anPrep=D.anPrep||{};P.open=P.open||{};P.sent=P.sent||{};P.more=P.more||{};return P};
const okL=x=>x&&x.id&&x.l&&x.l!=='tr'&&!x.del&&(x.t||(x.cues||[]).length);
const clean=t=>typeof lxCleanSense==='function'?lxCleanSense(t):String(t||'').replace(/^\s*\d+[.)]\s*/,'').trim();
// saklanan kararlar: en eskiler düşer, kullanıcının seçtikleri düşmez
window.lxCtxTrim=function(){try{const S=D.ctxSense||{},ks=Object.keys(S);if(ks.length<=KEEP)return;ks.filter(k=>!S[k].u).sort((a,b)=>(S[a].at||0)-(S[b].at||0)).slice(0,ks.length-KEEP+500).forEach(k=>delete S[k])}catch(e){}};
function scan(x,max){const l=x.l,out=[],seen=new Set(),S=D.ctxSense||{},cu=(x.cues||[]).length?x.cues:null,kind=cu?'cues':'sentences',L=cu?cu.map(q=>String(q&&q.t||'').trim()):sentsOf(x).map(([a,b])=>x.t.slice(a,b).trim()),was=window.__pnX;window.__pnX=x;
 try{for(let i=0;i<L.length&&out.length<max;i++){const s=L[i];if(s.length<4||s.length>600)continue;const tt=lessonTranslation(x,i,kind,'tr')||'',parts=fixHy(s,l).split(TOKRX),T=tt?lxGlTok(tt):null;
  try{if(lxForeign(parts,l))continue}catch(e){}
  for(let j=1;j<parts.length&&out.length<max;j+=2){const p=parts[j],low=p.toLowerCase(),k=l+':'+low;if(p.length<2||!/\p{L}/u.test(p)||p===p.toUpperCase())continue;const key=ctxSenseKey(l,p,s);if(seen.has(key)||S[key])continue;
   const c=String(wcls(k)||''),blue=/\bs0\b/.test(c),learn=/\bs1\b/.test(c);if(!blue&&!learn||blue&&(p.length<4||SKIP.test(p)))continue;
   if(lxPn(p,parts,j,l)||lxRoman(p,parts,j)||lxCodeInSent(p,s)||lxPhOf(l,p,s))continue;seen.add(key);
   let wk=k,w=D.words[k];if(w&&w.of&&D.words[w.of]){wk=w.of;w=D.words[wk]}if(!w||!w.tr){const r=findLemma(l,p);if(r&&D.words[r]){wk=r;w=D.words[r]}}
   let SL=[];if(w&&w.tr){const r=lxCtx(l,p,w,s,tt);if(r.sure)continue;SL=(r.SL||[]).map(clean)}
   else if(T){const g=String(lxGlossGet(l,p)||'').split('|').filter(Boolean);if(g.some(q=>lxGlHit(T,q)))continue}
   out.push({k:key,w:p,s,tr:tt,T:SL,wk:w&&w.tr?wk:''})}}}
 finally{window.__pnX=was}return out}
// v1115 (O54): dersteki, kararı bilinmeyen büyük harfli diziler (Downing Street): ad mı, öbek mi, ne demek? [{k,t,s,tr}]
function names(x){const l=x.l,out=[],seen=new Set();if(!window.lxNmCand)return out;const cu=(x.cues||[]).length?x.cues:null,kind=cu?'cues':'sentences',L=cu?cu.map(q=>String(q&&q.t||'').trim()):sentsOf(x).map(([a,b])=>x.t.slice(a,b).trim()),was=window.__pnX;window.__pnX=x;
 try{for(let i=0;i<L.length&&out.length<40;i++){const s=L[i];if(s.length<4||s.length>600)continue;for(const t of lxNmCand(l,fixHy(s,l).split(TOKRX))){const k=l+':'+t;if(seen.has(k))continue;seen.add(k);out.push({k,t,s,tr:lessonTranslation(x,i,kind,'tr')||''})}}}finally{window.__pnX=was}return out}
function putNames(rows,ask){let n=0;for(const a of Array.isArray(rows)?rows:[]){const k=String(a&&a.k||'');if(!ask.has(k)||(D.nmX||{})[k])continue;if(lxNmPut(k.slice(0,k.indexOf(':')),k.slice(k.indexOf(':')+1),a))n++}if(n){try{DV++}catch(e){}save();if(['lesson','vlesson'].includes(tab))try{lxRerender()}catch(e){}}return n}
// TEK KAPI: yalnız istenen kelimeler, geçerli Türkçe karşılık; var olan karar değişmez. rows: [{k|n,m,tr,st}], ask: Map(k → {w,T,tr,wk})
function put(rows,ask){const S=D.ctxSense=D.ctxSense||{},W=new Set();let n=0,bad=0;for(const a of Array.isArray(rows)?rows:[]){const it=a&&ask.get(String(a.k||''));if(!it){bad++;continue}if(S[a.k])continue;
  let m=Math.round(+a.m)||0;if(m<0||m>it.T.length)m=0;if(a.st&&m&&clean(a.st)!==it.T[m-1])m=it.T.indexOf(clean(a.st))+1;
  let tr=ctxClean(a.tr,40).toLocaleLowerCase('tr');if(!/^[\p{L}\p{M}][\p{L}\p{M}\p{N} ,'’()-]*$/u.test(tr)||tr===it.w.toLowerCase()&&!it.tr.toLocaleLowerCase('tr').includes(tr))tr='';
  if(!m&&!tr){bad++;continue}const r=S[a.k]={m,tr,at:Date.now()};if(m)r.st=it.T[m-1];else if(a.ph){const ph=ctxClean(a.ph,60);if(ph&&ph.toLowerCase()!==it.w.toLowerCase())r.ph=ph}/* v1115 (O53): anlam bir öbeğinse öbeğin kendisi */n++;W.add(it.w);
  try{if(m&&tr&&it.tr&&it.wk&&D.words[it.wk]&&lxGlIn(lxGlTok(it.tr),tr))altAdd(D.words[it.wk],m-1,[tr])}catch(e){}}
 if(n){lxCtxTrim();save();if(['lesson','vlesson'].includes(tab))W.forEach(w=>{try{lxDecorRefresh(w)}catch(e){}})}return{n,bad}}
const mapOf=A=>new Map(A.map(x=>[x.k,x]));
// ---- 1) Drive ----
function note(x){if(!okL(x))return;const P=st(),now=Date.now();if(!P.open[x.id]||now-P.open[x.id]>36e5)try{saveUi()}catch(e){}P.open[x.id]=now;const ks=Object.keys(P.open);if(ks.length>200)for(const k of ks.sort((a,b)=>P.open[a]-P.open[b]).slice(0,60)){delete P.open[k];delete P.sent[k];delete P.more[k];if(P.ns)delete P.ns[k]}}
const trReady=x=>{try{return!lessonTranslationMissing(x,'tr')}catch(e){return true}};
function want(){const P=st(),now=Date.now(),by=new Map((D.texts||[]).map(x=>[x.id,x])),out=[];for(const id of Object.keys(P.open).sort((a,b)=>P.open[b]-P.open[a])){if(out.length>=MAXL)break;const x=by.get(id);if(!okL(x))continue;const NM=(P.ns=P.ns||{})[id]?[]:names(x);if(!NM.length&&P.sent[id]&&!P.more[id]&&(now-P.sent[id]<AGAIN||P.open[id]<P.sent[id]))continue;
  if(!trReady(x)&&now-(x.at||0)<36e5)continue;/* yeni dersin çevirisi gelsin; bir saatte gelmezse çevirisiz gider */const it=scan(x,MAXI);if(!it.length&&!NM.length){P.sent[id]=now;delete P.more[id];continue}out.push({x,it,nm:NM})}return out}
const pack=(W,b)=>{const q=[],s=[],n=[],nk=new Set();for(const{x,it,nm}of W){const at=new Map(),row=a=>{const sk=x.l+'\n'+a.s;if(!at.has(sk)){at.set(sk,s.length);s.push({l:x.l,s:a.s,...(a.tr?{tr:a.tr}:{})})}return at.get(sk)};for(const a of nm||[])if(!nk.has(a.k)){nk.add(a.k);n.push({k:a.k,t:a.t,i:row(a)})}for(const a of it){const sk=x.l+'\n'+a.s;row(a);q.push({k:a.k,w:a.w,i:at.get(sk),...(a.T.length?{T:a.T}:{})})}}return{format:FIS,batch:b,at:new Date().toISOString().slice(0,10),s,q,...(n.length?{n}:{})}};
let busy=false;
async function send(inter){if(typeof lxGuest==='function'&&lxGuest())return 0;if(busy||typeof D==='undefined'||!window.booted||!window.lxDrvTx)return 0;busy=true;
 try{const W=want();if(!W.length)return 0;const t=await lxDrv.ftok(!!inter),dir=await lxDrvTx.dirs(t),P=st(),b=Date.now().toString(36);
  await lxDrvTx.outPut(t,dir.out,'an'+b,'anlam-is-'+b+'.json',new Blob([JSON.stringify(pack(W,b))],{type:'application/json'}),'application/json');const now=Date.now();
  for(const{x,it,nm}of W){P.sent[x.id]=now;if(nm&&nm.length)P.ns[x.id]=now;delete P.more[x.id];if(it.length>=MAXI)(P.cap=P.cap||{})[x.id]=b}(P.wait=P.wait||{})[b]=[now,W.reduce((a,w)=>a+w.it.length,0),W.map(w=>w.x.id)];for(const k of Object.keys(P.wait))if(now-P.wait[k][0]>14*864e5)delete P.wait[k];
  P.inn=dir.inn;(D.txtOut=D.txtOut||{}).inn=D.txtOut.inn||dir.inn;save();return W.length}
 catch(e){return 0}finally{busy=false}}
async function apply(j){if(!j||j.format!==FMT||!Array.isArray(j.q))throw new Error('Anlam paketi değil');const P=st(),w=(P.wait||{})[j.batch],ids=w?new Set(w[2]):new Set(Object.keys(P.open)),ask=new Map();for(const x of D.texts||[])if(ids.has(x.id)&&okL(x))for(const a of scan(x,5000))ask.set(a.k,a);
 const NA=new Set();if(Array.isArray(j.n)&&j.n.length)for(const x of D.texts||[])if(ids.has(x.id)&&okL(x))for(const a of names(x))NA.add(a.k);const r=put(j.q,ask);r.n+=putNames(j.n,NA);if(w)delete P.wait[j.batch];for(const id of Object.keys(P.cap||{}))if(P.cap[id]===j.batch){P.more[id]=1;delete P.cap[id]}if(w){const T=D.txtOut=D.txtOut||{};(T.done=T.done||[]).push('an'+j.batch)}save();return r}
async function take(inter){if(busy||typeof D==='undefined'||!window.booted||!window.lxDrvTx)return 0;const P=st(),inn=P.inn||(D.txtOut||{}).inn;if(!inn||!Object.keys(P.wait||{}).length&&!Object.keys(P.open).length)return 0;busy=true;let n=0;
 try{const t=await lxDriveRoTok(!!inter),seen=P.seen=P.seen||{},L=(await lxDrvTx.api('files?q='+encodeURIComponent("'"+inn+"' in parents and trashed=false and name contains 'anlam-'")+'&fields=files(id,name,size,modifiedTime,md5Checksum)&pageSize=100&orderBy='+encodeURIComponent('modifiedTime desc'),t)).files||[],ids=new Set(L.map(f=>f.id));for(const k of Object.keys(seen))if(!ids.has(k))delete seen[k];
  for(const f of L.reverse()){if(!/^anlam-(?!is-)[a-z0-9]+\.json$/i.test(f.name))continue;const sg=f.md5Checksum||(f.modifiedTime+':'+f.size);if(seen[f.id]===sg)continue;
   let tx;tx=await(await lxDrvTx.api('files/'+f.id+'?alt=media',t,true)).text();/* indirme hatası dışarıdaki catch'e gider, dosya "görüldü" sayılmaz */try{n+=(await apply(JSON.parse(tx.replace(/^\uFEFF/,'')))).n}catch(e){console.error(e)}seen[f.id]=sg;saveUi()}
  return n}catch(e){return n}finally{busy=false}}
// ---- 2) Elle: ücretsiz Gemini / Claude ----
function manText(x,it){const s=[],at=new Map();for(const a of it)if(!at.has(a.s)){at.set(a.s,s.length+1);s.push(a)}const L=lxLangEn(x.l),q=v=>String(v||'').replace(/[|\r\n]+/g,' ').replace(/\s+/g,' ').trim();
 return`You are a ${L}-Turkish linguist. A Turkish learner is reading the ${L} sentences below. For each numbered word, decide what it means in ITS OWN sentence, not its most common meaning.

SENTENCES
${s.map((a,i)=>`S${i+1}: ${q(a.s)}${a.tr?` = ${q(a.tr)}`:''}`).join('\n')}

WORDS (number | word | sentence | known Turkish senses)
${it.map((a,i)=>`${i+1} | ${q(a.w)} | S${at.get(a.s)} | ${a.T.length?a.T.map((t,j)=>(j+1)+') '+q(t)).join('; '):'-'}`).join('\n')}

ANSWER FORMAT: one line per word, all ${it.length} lines, nothing else, in one code block:
number | number of the fitting known sense, or 0 | Turkish meaning in this sentence
- Turkish meaning: 1-3 words, lowercase, dictionary form (verbs end in -mek/-mak). If a Turkish translation is given after "=", prefer the word it uses.
- In a phrasal verb or idiom, give the meaning the word has inside it.
Example: 1 | 0 | ödemek`}
const parse=t=>{const o=[];for(const l of String(t||'').split(/\r?\n/)){const m=l.match(/^[\s|*`]*(\d{1,3})\s*\|\s*(\d{1,2})\s*\|\s*([^|]*)/);if(m)o.push({n:+m[1],m:+m[2],tr:m[3].replace(/[`*]/g,'').trim()})}return o};
function manApply(t){const M=st().man,R=parse(t);if(!M||!M.it)return{err:'Önce listeyi kopyala.'};if(!R.length)return{err:'Cevap okunamadı. Yapay zekânın verdiği listenin tamamını kopyalayıp yeniden dene.'};
 const r=put(R.filter(a=>M.it[a.n-1]).map(a=>({k:M.it[a.n-1].k,m:a.m,tr:a.tr})),mapOf(M.it));if(!r.n)return{err:'Bu cevap son kopyalanan listeye uymuyor ya da daha önce alınmış.'};delete st().man;save();return r}
const lesson=()=>{const id=(document.getElementById('sh2')||{dataset:{}}).dataset.lid;return(D.texts||[]).find(x=>x.id===id)||D.texts[cur]};
function open(){const x=D.texts[cur];if(!okL(x))return;document.getElementById('sh2')?.remove();const all=scan(x,5000).length,m=document.createElement('div');m.id='sh2';m.dataset.lid=x.id;const I=n=>typeof lxIcon==='function'?lxIcon(n,'solo'):'',has=st().man&&st().man.id===x.id;
 m.innerHTML=`<div class="mbg" onclick="this.parentNode.remove()"></div><div class="msh clm anl" role="dialog" aria-label="Kelime anlamlarını hazırla"><b>Kelime anlamlarını hazırla</b><small>${all?`Bu derste cümleye göre anlamı kesin olmayan ${all} kelime var.${all>MAN?` Bir seferde ${MAN} kelime hazırlanır.`:''} Ücretsiz Gemini ya da Claude yeter; anahtar gerekmez.`:'Bu derste anlamı belirsiz kelime yok.'}</small>
 ${all?`<p class="anl-st"><b>1.</b> Birine dokun: liste kopyalanır, uygulama açılır. Oraya yapıştırıp gönder.</p><div class="anl-row"><button type="button" class="lx-btn lx-btn-primary" onclick="lxCumAnlam.go('https://gemini.google.com/app','Gemini')">Gemini</button><button type="button" class="lx-btn lx-btn-primary" onclick="lxCumAnlam.go('https://claude.ai/new','Claude')">Claude</button></div>
 <details class="anl-ls" ontoggle="if(this.open)lxCumAnlam.show()"><summary>Listeyi göster</summary><textarea id="anlLs" rows="6" readonly aria-label="Yapay zekâya verilecek liste" onfocus="this.select()"></textarea></details>
 <p class="anl-st"><b>2.</b> Gelen listeyi kopyala, buraya dön ve yapıştır.</p><textarea id="anlTx" rows="4" aria-label="Yapay zekânın cevabı" placeholder="Cevabı buraya yapıştır" oninput="lxCumAnlam.typed()"></textarea><button type="button" id="anlGo" class="lx-btn lx-btn-primary" onclick="lxCumAnlam.paste()">Cevabı yapıştır</button>`:''}<small id="anlMsg" class="bph" role="status">${has?'Kopyalanan liste cevabını bekliyor.':''}</small><button type="button" class="lx-btn lx-btn-secondary" onclick="this.closest('#sh2').remove()">Kapat</button></div>`;document.body.append(m)}
const say=t=>{const e=document.getElementById('anlMsg');if(e)e.textContent=t};
function go(u,nm){const x=lesson(),it=scan(x,MAN);if(!it.length)return say('Hazırlanacak kelime kalmadı.');st().man={id:x.id,at:Date.now(),it};save();lxCopyNow(manText(x,it));const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener noreferrer';document.body.append(a);a.click();a.remove();say(it.length+' kelime kopyalandı. '+nm+'’a yapıştır, cevabı kopyalayıp dön.'.replace('Gemini’a','Gemini’ye'))}
/* kopyalama çalışmazsa liste elle seçilir */function show(){const x=lesson(),M=st().man,e=document.getElementById('anlLs');if(!e)return;const it=M&&M.id===x.id?M.it:scan(x,MAN);if(!(M&&M.id===x.id)){st().man={id:x.id,at:Date.now(),it};save()}e.value=manText(x,it)}
function typed(){const b=document.getElementById('anlGo'),v=(document.getElementById('anlTx')||{}).value;if(b)b.textContent=v&&v.trim()?'Anlamları yerleştir':'Cevabı yapıştır'}
async function paste(){const T=document.getElementById('anlTx');let v=T.value.trim();if(!v){try{v=await navigator.clipboard.readText()}catch(e){T.focus();return say('Pano okunamadı. Kutuya uzun basıp yapıştır.')}}
 const r=manApply(v);if(r.err)return say(r.err);const x=lesson(),left=scan(x,5000).length;open();say(r.n+' kelimenin anlamı yerleşti. '+(left?'Kalan: '+left+' kelime.':'Kalan kelime yok.'))}
window.lxCumAnlam={scan,want,pack,put,apply,send,take,note,open,go,show,typed,paste,manText,manApply,parse,FIS,FMT,waiting:()=>Object.values(st().wait||{}).reduce((a,b)=>a+b[1],0)};
setInterval(()=>{try{if(typeof D==='undefined'||!window.booted||document.visibilityState!=='visible')return;if((tab==='lesson'||tab==='vlesson')&&D.texts&&D.texts[cur])note(D.texts[cur])}catch(e){}},20000);
})();
