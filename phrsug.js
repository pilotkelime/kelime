// v860: ÖBEK ÖNERİLERİ — sık kullanılan öbekler (worry about, in spite of, zum Beispiel, потому что…) metinde SOLUK MAVİ ZEMİNLE görünür (altı çizilmez; çizgi yalnız kayıtlı öbeğindir).
// Öneridir: sözlüğe eklenmez, kelimelerin kendi rengine/anlamına dokunmaz. Kelimeye dokununca açılan pencerede "Öbek önerisi" satırı öbek kartını açar.
// Kurallar (agent-notes/okuma-kurallari.md): yalnız markPhrases içinden çağrılır → bütün okuma yüzeyleri ve bütün diller aynı; textContent değişmez; sınıflar phs / phs-x.
// Liste dosyası: phr-<dil>.txt (yeni dil = yeni dosya, kod değişmez). Satır: "öbek" ya da "kök<TAB>kalıp"; *fiil = çekimlenir; a|b = seçenek.
// v948 ARAYA KELİME GİREN ÖBEK (Pilot: "blow it up"): ~ = araya zamir girebilir (blow it up; zamir öbeğin parçası gibi boyanır) ya da İngilizcede kısa nesne girebilir
// (blow the building up; nesne kendi anlamını korur, yalnız iki parça işaretlenir). ~~ = ayrılan fiil (de: rufe … an → anrufen): ön ek cümleciğin sonunda durur.
// Eşleştirme TEK işlevdedir: fit(). Metin, ders listesi, cümle listesi ve kayıtlı öbek (markPhrases, lxPhrasesIn) hepsi bunu kullanır.
(function(){
 const nrm=s=>String(s).toLowerCase().replace(/’/g,"'"),L={};
 const IRR={be:'am is are was were been being',have:'has had having',do:'does did done doing',go:'goes went gone going',get:'gets got gotten getting',take:'takes took taken taking',make:'makes made making',come:'comes came coming',give:'gives gave given giving',put:'puts putting',run:'runs ran running',keep:'keeps kept keeping',bring:'brings brought bringing',set:'sets setting',find:'finds found finding',break:'breaks broke broken breaking',fall:'falls fell fallen falling',hold:'holds held holding',pay:'pays paid paying',tell:'tells told telling',think:'thinks thought thinking',deal:'deals dealt dealing',feel:'feels felt feeling',stand:'stands stood standing',grow:'grows grew grown growing',throw:'throws threw thrown throwing',cut:'cuts cutting',let:'lets letting',catch:'catches caught catching',hang:'hangs hung hanging',leave:'leaves left leaving',lose:'loses lost losing',show:'shows showed shown showing',speak:'speaks spoke spoken speaking',write:'writes wrote written writing',wake:'wakes woke woken waking',wear:'wears wore worn wearing',sell:'sells sold selling',stick:'sticks stuck sticking',draw:'draws drew drawn drawing',lay:'lays laid laying',lie:'lies lay lain lying',meet:'meets met meeting',see:'sees saw seen seeing',shut:'shuts shutting',sit:'sits sat sitting',blow:'blows blew blown blowing',hear:'hears heard hearing',lead:'leads led leading',build:'builds built building',bear:'bears bore borne bearing',tend:'tends tended tending',mean:'means meant meaning',rise:'rises rose risen rising',win:'wins won winning',begin:'begins began begun beginning',sum:'sums summed summing',stem:'stems stemmed stemming',drop:'drops dropped dropping',plan:'plans planned planning',refer:'refers referred referring',commit:'commits committed committing',opt:'opts opted opting',tear:'tears tore torn tearing',eat:'eats ate eaten eating',beat:'beats beat beaten beating',send:'sends sent sending',tie:'ties tied tying',speed:'speeds sped speeded speeding'};
 const INF={
  en(v){if(IRR[v])return[v,...IRR[v].split(' ')];const o=[v],e=/e$/.test(v),y=/[^aeiou]y$/.test(v),b=v.slice(0,-1);
   o.push(y?b+'ies':/(s|x|z|ch|sh|o)$/.test(v)?v+'es':v+'s',y?b+'ied':e?v+'d':v+'ed',e&&!/(ee|ye|oe)$/.test(v)?b+'ing':v+'ing');
   if(/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(v))o.push(v+v.slice(-1)+'ed',v+v.slice(-1)+'ing');return o},
  de(v){const s=/(el|er)n$/.test(v)?v.slice(0,-1):v.replace(/en$/,''),o=[v,s+'e',s+'st',s+'t',s+'te',s+'test',s+'ten',s+'tet',s+'t','ge'+s+'t',s+'est',s+'et',s+'ete',s+'etest',s+'eten','ge'+s+'et'];
   if(/el$/.test(s))o.push(s.slice(0,-2)+'le');return o}};
 function parse(l,txt){const idx=new Map(),canon=new Map();
  for(let ln of String(txt).split(/\r?\n/)){ln=ln.trim();if(!ln||ln[0]==='#')continue;const tb=ln.indexOf('\t'),pat=(tb<0?ln:ln.slice(tb+1)).trim();
   let gp=0,gk=0;const raw=pat.split(/\s+/).filter((t,i)=>{if(t==='~'||t==='~~'){gp=i;gk=t.length;return false}return true});
   const toks=raw.map(t=>{if(t[0]==='*'){const v=nrm(t.slice(1)),f=INF[l]?INF[l](v):[v];return new Set(f)}const a=nrm(t).split('|').filter(Boolean);return a.length>1?new Set(a):a[0]});
   if(toks.length<2||toks.some(t=>!t))continue;
   const cn=(tb<0?raw.map(t=>t.replace(/^\*/,'').split('|')[0]).join(' '):ln.slice(0,tb).trim()),e={toks,n:toks.length,c:cn,gp,gk};
   (canon.get(nrm(cn))||canon.set(nrm(cn),[]).get(nrm(cn))).push(e);
   for(const f of(typeof toks[0]==='string'?[toks[0]]:toks[0]))(idx.get(f)||idx.set(f,[]).get(f)).push(e)}
  return{idx,canon}}
 window.lxPhReload=l=>{delete L[l];return load(l).then(()=>window.lxRerender?.())};
 function load(l){const e=L[l]=L[l]||{};if(e.p)return e.p;
  return e.p=fetch('phr-'+l+'.txt').then(r=>{if(!r.ok||/\b(?:text\/html|application\/xhtml\+xml)\b/i.test((r.headers&&r.headers.get('content-type'))||''))throw 0;return r.text()}).then(t=>{e.d=parse(l,t)}).catch(()=>{/* v1080: öbek listesi olmayan dilde de (es, el) addan gelen öneriler (Casa Blanca) çalışır */e.d=(typeof lxNmVoc==='function'&&typeof LX_NAMES==='object'&&LX_NAMES[l])||Object.keys(PX()).some(k=>k.startsWith(l+':'))?parse(l,''):null;e.miss=1}).then(()=>{try{xInject(l)}catch(_){}})}
 // v1112 (kılavuz O53, Pilot 28.12 11:07: prime'ın altında "başbakan" yazıyordu; "kelimeyi doğru işaretlemek gerek, prime minister gibi"):
 // ANLAM KİMİNSE İŞARET ONUNDUR. Bir kelime için bulunan anlam aslında yanındaki kelimeyle birlikte kurduğu bileşiğin anlamıysa (prime minister → başbakan), o anlam tek kelimenin altına yazılmaz:
 // bileşik öbek önerisi olur (soluk zemin, anlam ikisinin altında ortada) ve bundan sonra her derste tanınır. Öğrenilen bileşikler D.phX['dil:bileşik']=anlam içinde durur; liste dosyasındakilerle aynı kurallara uyar.
 const PX=()=>{const o=D.phX;return o&&typeof o==='object'&&!Array.isArray(o)?o:(D.phX={})},TOK=/([\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*|\d+)/u,low=x=>String(x||'').trim().toLocaleLowerCase('tr');
 /* v1144 (O78, Pilot 28.12 16:12 "was set to"): was / is / were set to tek öbektir, sözlük biçimiyle durur: be set to */const BE=/^(?:am|is|are|was|were|been|being)(?= \S+)/,cBe=(l,c)=>l==='en'?c.replace(BE,'be'):c;
 function xInject(l){const e=L[l];if(!e||!e.d)return;const P=PX();if(l==='en')for(const k of Object.keys(P)){const c=k.slice(3),b=k.startsWith('en:')?cBe('en',c):c;if(b!==c){if(!P['en:'+b])P['en:'+b]=P[k];delete P[k]}}for(const k in P){if(!k.startsWith(l+':'))continue;const c=k.slice(l.length+1);if(e.d.canon.has(c))continue;const toks=c.split(' ');if(toks.length<2||toks.length>4)continue;if(l==='en'&&toks[0]==='be')toks[0]=new Set(INF.en('be'));const en={toks,n:toks.length,c,gp:0,gk:0,x:1};e.d.canon.set(c,[en]);for(const f of typeof toks[0]==='string'?[toks[0]]:toks[0])(e.d.idx.get(f)||e.d.idx.set(f,[]).get(f)).push(en)}}
 window.lxPhCanon=(l,t)=>cBe(l,nrm(t).trim().replace(/\s+/g,' '));window.lxPhXTr=(l,t)=>{try{const o=D.phX;return o&&o[l+':'+nrm(t)]||''}catch(_){return''}};
 // çok sık kelime (the, of, is; der, und; el, de; и, в) bileşik kurmaz: sıklık listesinin ilk 150'si. Liste henüz inmediyse karar verilmez.
 const fn=(l,w)=>{try{if(typeof fqReady==='function'&&!fqReady(l)){fqLoad(l);return null}const r=fqRank(l,{w});return r>0&&r<=150}catch(_){return null}};
 // ph cümlede yan yana duruyor ve hedef kelimeyi içeriyorsa küçük harfli hâlini verir
 function xSpan(l,word,sent,ph){const pp=String(sent).split(TOK),P=nrm(ph).trim().split(/\s+/).filter(Boolean),w=nrm(word);if(P.length<2||P.length>4||!P.includes(w))return'';
  for(let i=1;i<pp.length;i+=2){if(nrm(pp[i])!==P[0])continue;let ok=true;for(let j=1;j<P.length&&ok;j++)ok=nrm(pp[i+2*j]||'')===P[j]&&/^[ \u00a0]$/.test(pp[i+2*j-1]||'');if(ok)return P.join(' ')}return''}
 let rr=0;window.lxPhXAdd=function(l,ph,tr){try{const c=cBe(l,nrm(ph).trim().replace(/\s+/g,' ')),t=String(tr||'').split(/[|;]/)[0].trim().slice(0,40);if(!/^\S+( \S+){1,3}$/.test(c)||!t||low(t)===c)return false;const P=PX(),k=l+':'+c;if(P[k]===t)return true;const e=L[l];/* v1148: öbek listede olsa da anlamı saklanır; listede yalnız öbek vardır, karşılığı yoktu */
   P[k]=t;const ks=Object.keys(P);if(ks.length>3000)delete P[ks[0]];if(e&&e.d===null)e.d=parse(l,'');xInject(l);try{save()}catch(_){}clearTimeout(rr);rr=setTimeout(()=>{try{if(['lesson','vlesson'].includes(tab))lxRerender()}catch(_){}},120);return true}catch(_){return false}};
 // Kelimeye bu cümlede verilen anlam (g) yandaki kelimeyle kurduğu bileşiğin anlamı mı? Evetse bileşiği kaydeder ve döndürür; hayırsa '', bakılamadıysa null.
 const busyX=new Set();
 window.lxCompound=async function(l,word,sent,g,ph){try{const G=String(g||'').split(/[,;|]/).map(low).filter(Boolean),w=nrm(word);if(!G.length||!sent||/\s/.test(w)||w.length<3&&!ph)return'';
   if(!(L[l]&&L[l].d!==undefined))try{await load(l)}catch(_){}
   try{if(lxPhOf(l,word,sent))return'x';if(lxPhInSent(l,word,sent)){/* v1148: öbek listede var ama yapay zekânın bu cümle için verdiği anlam saklanır, öneri onu gösterir */const c=ph&&xSpan(l,word,sent,ph);if(c&&!/^-/.test(G[0]))lxPhXAdd(l,c,G[0]);return'x'}/* zaten bir öbeğin içinde: kelimeye yazılan anlam yine silinir */}catch(_){}
   if(ph){const c=xSpan(l,word,sent,ph);/* v1140 (O71): yapay zekânın bildirdiği öbek, hedef kelime kısa (in, on, at, as) ya da parçaların hepsi sık kelime (as well as) olsa da öbektir; eskiden 3 harften kısa kelimede öbek hiç kaydedilmiyor, anlamı edatın altında kalıyordu (in → "sohbet ederken"). "did not → -medi" gibi yalnız ek karşılığı olan sık kelime dizisi öbek değildir */if(c&&(c.split(' ').some(t=>fn(l,t)===false)||!/^-/.test(G[0])))return lxPhXAdd(l,c,G[0])?c:'';if(w.length<3)return''}
   if(fn(l,w)!==false)return fn(l,w)==null?null:'';const pp=String(sent).split(TOK),own=x=>{const o=[];try{const r=lxMeanRec(D.words[l+':'+x]);if(r&&r.tr)for(const s of senseList(r.tr))o.push(...lxCleanSense(s).replace(/\([^)]*\)/g,' ').split(/[,;]/).map(low))}catch(_){}try{o.push(...String(lxGlossGet(l,x)||'').split('|').slice(0,2).map(low))}catch(_){}return o.filter(Boolean)};
   for(let i=1;i<pp.length;i+=2){if(nrm(pp[i])!==w)continue;for(const d of[2,-2]){const n=pp[i+d],gap=pp[d>0?i+1:i-1];if(!n||!/^[ \u00a0]$/.test(gap||'')||!/^\p{L}[\p{L}\p{M}'’-]{2,}$/u.test(n))continue;const N=nrm(n),f=fn(l,N);if(f==null)return null;if(f)continue;
     try{if(lxPn(n,pp,i+d,l)===true||lxPn(pp[i],pp,i,l)===true)continue}catch(_){}
     const c=d>0?w+' '+N:N+' '+w;if(PX()[l+':'+c])return c;if(busyX.has(l+':'+c))return null;busyX.add(l+':'+c);let x='';try{x=await lxGlossAsk(l,c)}catch(_){busyX.delete(l+':'+c);return null}busyX.delete(l+':'+c);
     const C=String(x||'').split('|').map(low).filter(Boolean),hit=G.find(p=>C.includes(p));if(!hit)continue;/* yandaki kelimenin kendi anlamıysa bileşik değildir */if(own(N).includes(hit))continue;
     if(lxPhXAdd(l,c,hit))return c}}
   return''}catch(_){return null}};

 const on=()=>{try{return readerPrefs().phSug!==false}catch(_){return true}};
 let TXM=null,TXN=-1;const txById=id=>{try{if(!TXM||TXN!==D.texts.length||TXM.src!==D.texts){TXM=new Map();TXM.src=D.texts;TXN=D.texts.length;for(const x of D.texts)if(x&&x.id!=null)TXM.set(String(x.id),x)}return TXM.get(String(id))||null}catch(_){return null}};
 const eq=(p,x)=>typeof p==='string'?p===x:p.has(x);
 // --- v948: araya kelime giren öbek ---
 const S=x=>new Set(x.split(' ')),PRON={en:S("me you him her it us them this that these those one everything everyone everybody something someone somebody anything anyone nothing myself yourself himself herself itself ourselves yourselves themselves"),
  de:S('ich du er sie es wir ihr mich dich sich ihn uns euch mir dir ihm ihnen'),ru:S('меня тебя его её ее нас вас их мне тебе ему ей нам вам им это себя всех')};
 const DET=S('the a an my your his her its our their this that these those some any all both every each another two three'),
  STOP=S("i he she we they me you him us them it who which what that's it's and or but if when while because so than then as of in on at to for from with by about into onto over under through up down out off away back around along not n't is are was were be been being am do does did don't doesn't didn't have has had will would can could should may might must there here right straight just only even very too well now again never always ever all yes no upside far"),
  // edat da olabilen parça (on, in, over, off, through, around): ardından yeni bir isim geliyorsa edattır ("put it on the table") → yalnız cümlecik biterse ya da bu kelimelerden biri gelirse öbektir
  PREP=S('on in over off through around about by'),AFT=S('and or but when while before after if to for with again now then so because at as right immediately quickly until till from yourself myself himself herself themselves yet already please tomorrow today tonight'),
  WAY=/^(?:stairs?|staircase|steps?|hills?|mountains?|streets?|roads?|ladder|path|river|escalator|elevator)$/,NOUNX=/^(?:time|day|days|week|weeks|month|months|year|years|step|steps|way|look|seat|walk|stairs|road|route|train|bus|flight|trip)$/,
  VING=/^(?!(?:.*(?:thing|building|morning|evening|meeting|painting|clothing|ceiling|wedding|feeling|drawing|string|spring|wing|ring|king)s?)$).+ing$/,DEND=S('und oder aber als wie sondern denn zu um mit wenn weil dass ob bis');
 // v1032 (kılavuz O30, Pilot: "Several months later, on November 30" → "later on" değildir): öbeğin yan yana iki parçası arasında virgül, tire (–), parantez, üç nokta varsa öbek DEĞİLDİR.
 // Tek istisna: yazım kuralı gereği öbeğin İÇİNE virgül giren bağlaçlar (потому, что / для того, чтобы / перед тем, как; ohne, dass). "так, как / так, что" başka anlamdadır, istisna değildir. Yeni dil = bir satır.
 const COMQ={de:/^dass$/,ru:/^(?:что|чтобы|как|если)$/};
 const okG=g=>g!=null&&g.length<4&&!/[.!?;:\n,…()«»–—]/.test(g),okS=g=>g!=null&&g.length<9&&!/[.,!?;:\n…()«»„“”"–—]/.test(g);
 // tx: küçük harfli kelimeler; gt(i): i-1 ile i arasındaki metin. Dönen: öbeğin parçalarının sıra numaraları (araya giren zamir dahil, nesne hariç) ya da null
 function fit(l,e,tx,i,gt){const n=e.toks.length,ix=[i],okB=q=>{const g=gt(q);return okG(g)||!!(COMQ[l]&&g!=null&&/^\s*,\s*$/.test(g)&&COMQ[l].test(tx[q])&&tx[q-1]!=='так')};if(!eq(e.toks[0],tx[i]))return null;
  /* "blew the old building up": buradaki building isimdir, "build up" değil */if(l==='en'&&typeof e.toks[0]!=='string'&&/ing$/.test(tx[i])&&i&&(DET.has(tx[i-1])||(i>1&&DET.has(tx[i-2])&&!STOP.has(tx[i-1]))))return null;
  const run=(a,j0)=>{for(let j=j0;j<n;j++){const q=a+j-j0;if(q>=tx.length||!eq(e.toks[j],tx[q])||(j>j0&&!okB(q)))return false}return true};
  const gp=e.gk?e.gp:n;for(let j=1;j<gp;j++){if(i+j>=tx.length||!eq(e.toks[j],tx[i+j])||!okB(i+j))return null;ix.push(i+j)}if(gp>=n)return ix;
  const at=i+gp,tail=a=>{for(let j=gp;j<n;j++)ix.push(a+j-gp);return ix};if(at>=tx.length)return null;
  const closed=e2=>{const g=e2<tx.length?gt(e2):null;return g==null||!okS(g)};
  if(e.gk===2){for(let a=at;a<tx.length&&a-at<=8;a++){if(!okS(gt(a)))return null;if(run(a,gp)){const z=a+n-gp;if(closed(z)||DEND.has(tx[z]))return tail(a)}}return null}
  if(okG(gt(at))&&run(at,gp))return tail(at);
  const P=PRON[l],last=a=>a+n-gp;if(!P||!okS(gt(at)))return null;
  const part=(a,np)=>{if(l!=='en')return true;const z=last(a),pt=tx[z-1];if(closed(z))return true;if(PREP.has(pt))return AFT.has(tx[z]);if((pt==='up'||pt==='down')&&[tx[z],tx[z+1],tx[z+2]].some(x=>x&&WAY.test(x)))return false;return true};
  if(P.has(tx[at])&&at+1<tx.length&&okS(gt(at+1))&&run(at+1,gp)&&part(at+1)){ix.push(at);return tail(at+1)}
  if(l!=='en')return null;const det=DET.has(tx[at]);
  for(let a=at+1;a<tx.length&&a-at<=(det?4:1);a++){if(!okS(gt(a)))return null;const w=tx[a-1];if(a-1>at||!det){if(STOP.has(w)||P.has(w)||/ly$/.test(w)||VING.test(w)||(!det&&/ed$/.test(w))||/^\d/.test(w))return null}/* let the color drain out: araya fiil girebilir → tek isim */if(det&&a-at>2&&/^let/.test(tx[i]))return null;
   if(!run(a,gp)||(det&&a-at<2))continue;if(NOUNX.test(w)||!part(a))return null;if(!det&&!closed(last(a))&&!AFT.has(tx[last(a)]))return null;return tail(a)}
  return null}
 // Kayıtlı öbeğin eşleşme biçimleri: listedeki kalıplar; listede olmayan "fiil + parça" (tear down) kendiliğinden aynı kuralı alır → Pilot'un eklediği her phrasal verb'de çalışır
 const PART=/^[a-z]+ (?:up|down|out|off|on|in|over|away|back|apart|together|around|through)$/,NOSEP=/^(?:be|go|come|get|look|stand|sit|lie|fall|run|grow|depend|rely|live|believe|result|succeed|stay|wait|act|log|sign|step|walk|move|hold|carry|keep|insist|focus|agree|happen|rise|hurry)\s/,AUTO=new Map();
 function ents(l,ph){const c=nrm(ph),e=L[l],a=e&&e.d&&e.d.canon.get(c);if(a)return a;{const ne=typeof lxNmEnt==='function'&&lxNmEnt(l,c);if(ne)return[ne]}if(l==='en'&&/^be \S+/.test(c)){const t=c.split(' ');return[{toks:[new Set(INF.en('be')),...t.slice(1)],n:t.length,c,gp:0,gk:0}]}if(l!=='en'||!PART.test(c)||NOSEP.test(c))return[];
  let r=AUTO.get(c);if(!r){const[v,p]=c.split(' ');AUTO.set(c,r=[{toks:[new Set(INF.en(v)),p],n:2,c,gp:1,gk:1}])}return r}
 // Tek kelimelik sözlük karşılığı olan ayrılan fiiller (anrufen): markPhrases ve lxPhrasesIn boşluksuz anahtarı da öbek sayar
 const solo=l=>{const e=L[l];if(!e||!e.d)return[];return e.d.solo||(e.d.solo=[...e.d.canon.keys()].filter(k=>k.indexOf(' ')<0))};
 window.lxPhFit=fit;window.lxPhEnts=ents;window.lxPhSolo=solo;
 // dizin: ilk kelime → [{e, k}]; keys = kayıtlı öbek anahtarları
 window.lxPhIndex=function(l,want){const m=new Map(),add=(e,k)=>{const f=e.toks[0];for(const x of(typeof f==='string'?[f]:f))(m.get(x)||m.set(x,[]).get(x)).push({e,k})},one=(ph,k)=>{if(/\s/.test(ph)){const p=nrm(ph).trim().split(/\s+/);add({toks:p,n:p.length,gk:0},k)}for(const e of ents(l,ph))add(e,k)};
  for(const k in D.words){if(!k.startsWith(l+':'))continue;const ph=k.slice(l.length+1);if(/\s/.test(ph)&&want(D.words[k]))one(ph,k)}for(const c of solo(l)){const w=D.words[l+':'+c];if(w&&want(w))one(c,l+':'+c)}return m};
 window.lxPhFind=function(l,idx,tx,gt){const M=[];for(let i=0;i<tx.length;i++)for(const{e,k}of idx.get(tx[i])||[]){const ix=fit(l,e,tx,i,gt);if(ix&&!notPh(l,tx,ix,gt))M.push({i,n:ix.length,ix,k,sp:ix[ix.length-1]-i})}return pick(M)};
 // uzun öbek önce; aynı uzunlukta arası dar olan, sonra metinde önce gelen; çakışan öbek ASLA kısmen çizilmez
 const pick=M=>{M.sort((a,b)=>b.n-a.n||a.sp-b.sp||a.i-b.i);const used=new Set(),out=[];for(const m of M){if(m.ix.some(x=>used.has(x)))continue;m.ix.forEach(x=>used.add(x));out.push(m)}return out};
 function clean(box){box.querySelectorAll('.w.phs,.w[data-phs],.w[data-phq]').forEach(t=>{t.classList.remove('phs','phs-x','phs-y');delete t.dataset.phs;delete t.dataset.phq;delete t.dataset.phk;delete t.dataset.psi;delete t.dataset.pgx})}
 // "rich in three years": buradaki "in" öbeğin değil sürenin parçasıdır → "in/im/in" ile biten öbeğin ardından SAYI + ZAMAN geliyorsa öneri yapılmaz
 const TIMEQ={en:[/^in$/,/^(?:\d+|an?|one|two|three|four|five|six|seven|eight|nine|ten|twelve|twenty|thirty|the|a|few|next|couple|of|several|about)$/,/^(?:second|minute|hour|day|week|month|year|decade|centur(?:y|ie))s?$/],de:[/^in$/,/^(?:\d+|einem|einer|ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|zwölf|zwanzig|den|der|nächsten|paar|wenigen|einigen)$/,/^(?:sekunden?|minuten?|stunden?|tag(?:en?)?|wochen?|monat(?:en?)?|jahr(?:en?)?)$/],ru:[/^в$/,/^(?:\d+|один|одну|два|две|три|четыре|пять|шесть|семь|восемь|девять|десять|ближайшие|течение)$/,/^(?:секунд[уы]?|минут[уы]?|час(?:а|ов)?|дн(?:я|ей)|день|недел[юиь]|месяц(?:а|ев)?|год(?:а|у)?|лет)$/]};
 const timeAfter=(l,tx,e)=>{const T=TIMEQ[l];if(!T||!T[0].test(tx[e-1]))return false;let j=e;while(j<tx.length&&j-e<4&&T[1].test(tx[j]))j++;return j>e&&j<tx.length&&T[2].test(tx[j])};
 // v946 (kılavuz O6, Pilot'un ekranı: "any plane you would take / on vacation"): öbeğin son edatı aslında SONRAKİ kelimenindir ("on vacation", "in summer", "im Urlaub", "в понедельник").
 // Kayıtlı öbek, öneri ve anlam bulucu aynı kuralı kullanır (lxPhNot). Yalnız hareket/taşıma fiillerinde bakılır: "depend on time" gerçek öbektir. Yeni dil = bir satır.
 const DAYS_EN='mondays?|tuesdays?|wednesdays?|thursdays?|fridays?|saturdays?|sundays?|weekends?|weekdays?',MON_EN='january|february|march|april|may|june|july|august|september|october|november|december|spring|summer|autumn|fall|winter';
 const NEXTQ={en:{v:/^(?:take|takes|took|taken|taking|bring|brings|brought|bringing|go|goes|went|gone|going|come|comes|came|coming|carry|carries|carried|carrying|put|puts|putting|get|gets|got|getting|have|has|had|having|see|saw|seen|meet|met|leave|left|send|sent|wear|wore|worn|call|called|turn|turned|move|moved|fly|flew)$/,
   on:new RegExp('^(?:vacations?|holidays?|honeymoon|sabbatical|duty|foot|tv|television|horseback|time|sale|'+DAYS_EN+')$'),in:new RegExp('^(?:'+MON_EN+')$'),d:/^(?:a|an|the|my|your|his|her|our|their|this|that|summer|winter|family|school|business)$/,don:/^(?:vacations?|holidays?|honeymoon|trip|journey|cruise|date|tour|weekends?)$/,din:/^(?:mornings?|afternoons?|evenings?|summer|winter|spring|autumn|meantime)$/},
  de:{v:/^(?:geh\w*|ging\w*|gegangen|fahr\w*|fährt|fuhr\w*|gefahren|nehm\w*|nimmt|nahm\w*|mitnehm\w*|mitgenommen|komm\w*|kam\w*|bring\w*|brachte\w*|flieg\w*|flog\w*)$/,in:/^(?:urlaub|ferien|rente|elternzeit)$/,auf:/^(?:reisen|geschäftsreise|urlaub|klassenfahrt)$/},
  ru:{v:null,'в':/^(?:понедельник|вторник|среду|четверг|пятницу|субботу|воскресенье|январе|феврале|марте|апреле|мае|июне|июле|августе|сентябре|октябре|ноябре|декабре|отпуск|отпуске)$/,'на':/^(?:каникулы|каникулах)$/}};
 const nextOwns=(l,tx,i,e)=>{const Q=NEXTQ[l],p=tx[e-1],R=Q&&Object.hasOwn(Q,p)&&p!=='v'?Q[p]:null;if(!(R instanceof RegExp)||e>=tx.length||Q.v&&!tx.slice(i,e-1).some(t=>Q.v.test(t)))return false;if(R.test(tx[e]))return true;
  const D2=l==='en'&&Q['d'+p];if(!D2)return false;let j=e;while(j<tx.length&&j-e<3&&Q.d.test(tx[j])&&!(D2.test(tx[j])&&!(j+1<tx.length&&D2.test(tx[j+1]))))j++;return j>e&&j<tx.length&&D2.test(tx[j])};
 window.lxPhNot=(l,tx,i,n)=>{try{return timeAfter(l,tx,i+n)||nextOwns(l,tx,i,i+n)}catch(_){return false}};
 // v948: ikisi tek yerden sorulur; kuyruk cümlecik sınırında kesilir
 const notPh=(l,tx,ix,gt)=>{const i=ix[0];let z=ix[ix.length-1]+1,t=z;while(t<tx.length&&t<z+5&&okG(gt(t)))t++;return window.lxPhNot(l,tx.slice(i,t),0,z-i)};
 /* v1124 (O59): ders ajanı bu cümlede öbek değil dediyse öneri çizilmez. D.phNo['dil:öbek']=['önceki iki kelime|sonraki iki kelime'] */
 const noPh=(l,c,tx,i,z)=>{const A=D.phNo&&D.phNo[l+':'+c];return Array.isArray(A)&&A.some(k=>{const[a,b]=k.split('|').map(t=>t?t.split(' '):[]);return a.every((t,j)=>tx[i-a.length+j]===t)&&b.every((t,j)=>tx[z+j]===t)})};
 // Metin boyama ile ders listesi AYNI eşleştiriciyi kullanır. free(i): kelime öneriye açık mı; gt(i): i-1 ile i arasındaki metin
 function match(l,tx,free,gt){const d=L[l].d,M=[];for(let i=0;i<tx.length;i++){const c=d.idx.get(tx[i]);if(!c)continue;
   for(const e of c){const ix=fit(l,e,tx,i,gt);if(!ix||!ix.every(free))continue;const z=ix[ix.length-1]+1;if(notPh(l,tx,ix,gt)||noPh(l,nrm(e.c),tx,i,z))continue;
    const a=D.words[l+':'+nrm(e.c)],b=D.words[l+':'+tx.slice(i,z).join(' ')];M.push({i,n:ix.length,ix,z,sp:z-1-i,c:e.c,q:!!((a&&a.s)||(b&&b.s)),kn:!!(a&&a.s==2||b&&b.s==2)})}}
  /* v1080 (O48): sıradan kelimelerden kurulu adlar (Civil War, United States) öbek önerisidir. Karar adlar.js'te (lxNmVoc); büyük harf orada aranır, bu yüzden kelimelerin asıl yazılışı (tx.raw) gerekir */
  if(tx.raw&&typeof lxNmVoc==='function')try{const p=[''];for(let i=0;i<tx.length;i++){if(i){const g=gt(i);p[p.length-1]=g==null?'\n':g}p.push(tx.raw[i],'')}
   for(const r of lxNmVoc(l,p)){const i=(r.a-1)/2,n=(r.b-r.a)/2+1,ix=[];for(let j=0;j<n;j++)ix.push(i+j);if(!ix.every(free))continue;const a=D.words[l+':'+nrm(r.c)],b=D.words[l+':'+nrm(r.t)];M.push({i,n,ix,z:i+n,sp:n-1,c:r.c,q:!!((a&&a.s)||(b&&b.s)),kn:!!(a&&a.s==2||b&&b.s==2)})}}catch(_){}
  return pick(M)}
 // Ders kelimeleri penceresindeki "Öbek önerisi" listesi: {t:kök öbek, st:cümle, sf:metindeki biçim, key, phr:true}; mavi/bilinen sayılarına girmez
 window.lxPhSugRows=function(x){if(!x||!on())return[];const l=x.l,e=L[l];if(!e||!e.d)return[];const out=[],by=new Map(),seen=D.phSeen||{},S=x.cues&&x.cues.length?x.cues.map(c=>String(c.t||'')):sentsOf(x).map(([a,b])=>x.t.slice(a,b).trim());
  window.__pnX=x;try{for(const[j,st]of S.entries()){const pp=st.split(/([\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*|\d+)/u),ws=[];for(let i=1;i<pp.length;i+=2)ws.push(i);const tx=ws.map(i=>nrm(pp[i]));tx.raw=ws.map(i=>pp[i]);
   for(const m of match(l,tx,i=>{const t=pp[ws[i]];if(lxPn(t,pp,ws[i],l)===true)return false;try{return!lxPhOf(l,t,st)}catch(_){return true}},i=>pp[ws[i]-1])){if(m.q)continue;
    const key=l+':'+nrm(m.c);const sf=st.slice(pp.slice(0,ws[m.i]).join('').length,pp.slice(0,ws[m.z-1]+1).join('').length),had=by.get(key);if(had){had.occ.push({j,w:sf});continue}const sv=seen[key],o=sv!=null&&txById(sv);if(o&&o.done)continue;const row={t:m.c,key,st,sf,phr:true,occ:[{j,w:sf}]};by.set(key,row);out.push(row)}}}finally{window.__pnX=null}return out};
 /* v1124: uygulamanın bu cümledeki öbek tahminleri: [{c: öbek, sf: metindeki yazılış, no: ret anahtarı}] */
 window.lxPhGuess=function(l,st){try{const e=L[l];if(!e||!e.d)return[];const pp=String(st).split(/([\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*|\d+)/u),ws=[];for(let i=1;i<pp.length;i+=2)ws.push(i);const tx=ws.map(i=>nrm(pp[i]));tx.raw=ws.map(i=>pp[i]);return match(l,tx,i=>lxPn(pp[ws[i]],pp,ws[i],l)!==true,i=>pp[ws[i]-1]).map(m=>({c:m.c,sf:pp.slice(ws[m.i],ws[m.z-1]+1).join(''),q:m.q,kn:m.kn,no:tx.slice(Math.max(0,m.i-2),m.i).join(' ')+'|'+tx.slice(m.z,m.z+2).join(' ')}))}catch(_){return[]}};
 // v1145 (O79, Pilot 28.12 15:47: "wrapped sarı ama altında anlam yok, niye bu çakışmalar var"): kelime bu cümlede YALNIZ bilinen bir öbeğin (✓) içinde geçiyorsa bilinir. Metin rengi, cümle listesi ve ders kelimeleri aynı işlevi sorar.
 let KN=null;window.lxPhKn=function(l,word,st){try{if(!st||/\s/.test(word)||!L[l]||!L[l].d)return false;if(!KN||KN.dv!==DV||KN.m.size>800)KN={dv:DV,m:new Map()};const k=l+'|'+st;let r=KN.m.get(k);if(!r){const c=new Map(),A=lxPhGuess(l,st),u=new Map();for(const t of String(st).match(/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*/gu)||[])c.set(nrm(t),(c.get(nrm(t))||0)+1);for(const m of A)if(m.kn)for(const t of nrm(m.sf).match(/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*/gu)||[])u.set(t,(u.get(t)||0)+1);r=new Set([...u].filter(([t,n])=>n>=c.get(t)).map(z=>z[0]));KN.m.set(k,r)}return r.has(nrm(word))}catch(_){return false}};
 // Kelime bu cümlede sık bir öbeğin içindeyse öbeği verir (ders kelimeleri listesi: "front" satırında "in front of · önünde")
 window.lxPhInSent=function(l,t,st){try{const e=L[l];if(!e||!e.d)return'';const pp=String(st).split(/([\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*|\d+)/u),ws=[];for(let i=1;i<pp.length;i+=2)ws.push(i);const tx=ws.map(i=>nrm(pp[i]));tx.raw=ws.map(i=>pp[i]);const M=match(l,tx,()=>true,i=>pp[ws[i]-1]),w=nrm(t);
  let c='';for(let i=0;i<tx.length;i++){if(tx[i]!==w)continue;const m=M.find(m=>m.ix.includes(i));if(!m)return'';c=m.c}return c}catch(_){return''}};
 /* v1147 (O81, Pilot 28.12 16:25 "make a determination"): kelime bu cümlede yalnız METİNDE GÖRÜNEN bir öbek önerisinin içinde mi */window.lxPhSugIn=function(l,t,st){try{if(!on())return'';const M=lxPhGuess(l,st).filter(m=>!m.q),w=nrm(t),O=lxOccs(l,t,st);if(!O.length)return(M.find(m=>nrm(m.sf).split(/\s+/).includes(w))||{c:''}).c;let c='';const S=new Set();for(const m of M){const v=lxPhCov(l,m.sf,st,O);if(v.size){c=c||m.c;v.forEach(i=>S.add(i))}}return S.size===O.length?c:''}catch(_){return''}};
 window.lxPhSugOn=on;window.lxPhSugReady=l=>!!(L[l]&&L[l].d!==undefined);
 // markPhrases'in sonunda çağrılır: kayıtlı öbeklerin (data-ph) üstüne ASLA yazmaz
 /* v1249 (O102, Pilot 01.01.2027 Voice of Vietnam: "pembe çizgiler boşluklu; bir öbek gibi bütün, komple pembe olması gerekmez mi"): çok kelimeli ad, öbek gibi TEK parça pembedir; kelimeler arasındaki boşluk da boyanır. Yalnız aynı adın yan yana (arada yalnız boşluk) kelimeleri birleşir */
 function nmJoin(box){box.querySelectorAll('.w.nm-x,.w.nm-y').forEach(t=>t.classList.remove('nm-x','nm-y'));for(const a of box.querySelectorAll('.w[data-nm]')){const g=a.nextSibling,b=g&&g.nodeType===3&&/^[ \u00a0]+$/.test(g.nodeValue)?g.nextSibling:null;if(b&&b.nodeType===1&&b.dataset&&b.dataset.nm===a.dataset.nm&&b.dataset.ns!=='1'&&a.dataset.ph==null&&b.dataset.ph==null){a.classList.add('nm-x');b.classList.add('nm-y')}}}
 window.lxNmJoin=nmJoin;
 window.lxPhSug=function(box,l){if(!box||!box.querySelectorAll)return;clean(box);try{nmJoin(box)}catch(_){}const vis=on(),e=L[l];
  if(!e||e.d===undefined){load(l).then(()=>{if(L[l].d&&box.isConnected)try{window.lxPhSug(box,l);/* kelime altı anlamlar listeden önce çizildiyse öbek kuralıyla yenilensin */if((readerPrefs().gloss||'off')!=='off'){clearTimeout(window.__phRr);window.__phRr=setTimeout(()=>{try{lxGlossRefresh()}catch(_){}},60)}}catch(_){}});return}
  if(!e.d)return;const sp=wordSpans(box),tx=sp.map(s=>nrm(s.textContent));tx.raw=sp.map(s=>s.textContent);const M=match(l,tx,i=>!sp[i].dataset.acr&&sp[i].dataset.ph==null&&!sp[i].classList.contains('pn'),i=>gapText(sp[i-1],sp[i]));
  // v869 (Pilot: "gördüğüm öneriyi eklemediysem tekrar sormasın"): öbek, ilk görüldüğü derste önerilir; o ders BİTİNCE bir daha hiçbir derste önerilmez.
  // Ders bitmeden öneri durur (yarıda bırakılan derste kaybolmaz). D.phSeen[dil:öbek]=ilk görüldüğü dersin kimliği; ders silinmişse öbek yeniden önerilebilir.
  let lid=null,nw=0;try{const x=(tab==='lesson'||tab==='vlesson')&&D.texts[cur];if(x&&x.id!=null&&x.l===l&&!x.done)lid=String(x.id)}catch(_){}const seen=D.phSeen=D.phSeen||{};
  // v906: ÖBEK KELİMEDEN ÖNCE GELİR. Boyanmayan öbek de (ayar kapalı / önceki derste görüldü / biliniyor) işaretlenir (data-phq; bilinen: data-phk): kelimenin tek başına anlamı öbeğin içinde yazılmaz
  const gx=(m,j,t)=>{if(j&&m.ix[j]!==m.ix[j-1]+1)t.dataset.pgx='1'},joined=(m,j)=>j<m.n-1&&m.ix[j+1]===m.ix[j]+1,quiet=(m,k)=>{for(let j=0;j<m.n;j++){const t=sp[m.ix[j]];gx(m,j,t);t.dataset.phq=m.c;t.dataset.psi=m.i;if(k)t.dataset.phk='1'}};
  for(const m of M){if(m.q){/* v1145 (O79): bilinen öbeğin (wrap up ✓) kelimesi bu cümlede bilinir; YOK SAYILAN öbek ise öneri olmaz ama sarı kelimenin altı boş kalmaz, öbeğin anlamı yazar */quiet(m,m.kn);continue}if(!vis){quiet(m);continue}
   {const sk=l+':'+nrm(m.c),sv=seen[sk];if(sv!=null){const tx0=txById(sv);if(tx0&&tx0.done){quiet(m);continue}if(!tx0&&lid){seen[sk]=lid;nw++}}else if(lid){seen[sk]=lid;nw++}}
   for(let j=0;j<m.n;j++){const t=sp[m.ix[j]];gx(m,j,t);t.classList.add('phs');if(joined(m,j))t.classList.add('phs-x');if(j&&joined(m,j-1))t.classList.add('phs-y');t.dataset.phs=m.c;t.dataset.psi=m.i}}
  if(nw)try{saveUi()}catch(_){}};
 // Öneri zemini tek hizada kalsın: öbeğin bir kelimesinin altında anlam varsa ötekiler de aynı yüksekliği alır (kayıtlı öbekteki lxPhUnify ile aynı kural)
 window.lxPhSugUnify=function(box){if(!box||!box.querySelectorAll)return;const grp={};box.querySelectorAll('.w.phs').forEach(x=>{const g=x.dataset.phs+'@'+x.dataset.psi;(grp[g]=grp[g]||[]).push(x)});
  Object.values(grp).forEach(a=>{if(a.some(x=>x.classList.contains('hasgl')))a.forEach(x=>{if(!x.classList.contains('hasgl')){x.dataset.gl='';x.classList.add('hasgl')}})})};
 window.lxPhSugRange=function(span,box){const sp=wordSpans(box),i=sp.indexOf(span),g=x=>x&&x.dataset&&x.dataset.phs===span.dataset.phs&&x.dataset.psi===span.dataset.psi;let a=i,b=i;while(a>0&&g(sp[a-1]))a--;while(b<sp.length-1&&g(sp[b+1]))b++;return{sp,a,b,i}};
 // Öneriye dokununca: öbek kartı KÖK biçimiyle açılır (worried about → worry about); karttaki oklarla daraltıp genişletmek eskisi gibi
 window.lxPhSugOpen=function(span,box,src,lang){const c=span.dataset.phs;if(!c)return;const{sp,a,b,i}=window.lxPhSugRange(span,box);
  const ext={canL:a>0&&gapOk(sp[a-1],sp[a]),canR:b<sp.length-1&&gapOk(sp[b],sp[b+1]),L:()=>openSel(sp,a-1,b,i,src,lang),R:()=>openSel(sp,a,b+1,i,src,lang),one:a!==b?()=>openSel(sp,i,i,i,src,lang):null,dl:a<i?()=>openSel(sp,a+1,b,i,src,lang):null,dr:b>i?()=>openSel(sp,a,b-1,i,src,lang):null};
  card(c,src,lang,ext)};
 window.lxPhSugLoad=load;
 // Liste, ders açılmadan hazır olsun (ilk çizimde gecikme olmasın)
 try{const go=()=>{try{if(window.D&&D.lang)load(D.lang)}catch(_){}};if(window.booted)go();else addEventListener('load',()=>setTimeout(go,1500))}catch(_){}
})();
