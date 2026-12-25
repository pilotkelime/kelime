// v860: ÖBEK ÖNERİLERİ — sık kullanılan öbekler (worry about, in spite of, zum Beispiel, потому что…) metinde SOLUK MAVİ ZEMİNLE görünür (altı çizilmez; çizgi yalnız kayıtlı öbeğindir).
// Öneridir: sözlüğe eklenmez, kelimelerin kendi rengine/anlamına dokunmaz. Kelimeye dokununca açılan pencerede "Öbek önerisi" satırı öbek kartını açar.
// Kurallar (agent-notes/okuma-kurallari.md): yalnız markPhrases içinden çağrılır → bütün okuma yüzeyleri ve bütün diller aynı; textContent değişmez; sınıflar phs / phs-x.
// Liste dosyası: phr-<dil>.txt (yeni dil = yeni dosya, kod değişmez). Satır: "öbek" ya da "kök<TAB>kalıp"; *fiil = çekimlenir; a|b = seçenek.
(function(){
 const nrm=s=>String(s).toLowerCase().replace(/’/g,"'"),L={};
 const IRR={be:'am is are was were been being',have:'has had having',do:'does did done doing',go:'goes went gone going',get:'gets got gotten getting',take:'takes took taken taking',make:'makes made making',come:'comes came coming',give:'gives gave given giving',put:'puts putting',run:'runs ran running',keep:'keeps kept keeping',bring:'brings brought bringing',set:'sets setting',find:'finds found finding',break:'breaks broke broken breaking',fall:'falls fell fallen falling',hold:'holds held holding',pay:'pays paid paying',tell:'tells told telling',think:'thinks thought thinking',deal:'deals dealt dealing',feel:'feels felt feeling',stand:'stands stood standing',grow:'grows grew grown growing',throw:'throws threw thrown throwing',cut:'cuts cutting',let:'lets letting',catch:'catches caught catching',hang:'hangs hung hanging',leave:'leaves left leaving',lose:'loses lost losing',show:'shows showed shown showing',speak:'speaks spoke spoken speaking',write:'writes wrote written writing',wake:'wakes woke woken waking',wear:'wears wore worn wearing',sell:'sells sold selling',stick:'sticks stuck sticking',draw:'draws drew drawn drawing',lay:'lays laid laying',lie:'lies lay lain lying',meet:'meets met meeting',see:'sees saw seen seeing',shut:'shuts shutting',sit:'sits sat sitting',blow:'blows blew blown blowing',hear:'hears heard hearing',lead:'leads led leading',build:'builds built building',bear:'bears bore borne bearing',tend:'tends tended tending',mean:'means meant meaning',rise:'rises rose risen rising',win:'wins won winning',begin:'begins began begun beginning',sum:'sums summed summing',stem:'stems stemmed stemming',drop:'drops dropped dropping',plan:'plans planned planning',refer:'refers referred referring',commit:'commits committed committing',opt:'opts opted opting'};
 const INF={
  en(v){if(IRR[v])return[v,...IRR[v].split(' ')];const o=[v],e=/e$/.test(v),y=/[^aeiou]y$/.test(v),b=v.slice(0,-1);
   o.push(y?b+'ies':/(s|x|z|ch|sh|o)$/.test(v)?v+'es':v+'s',y?b+'ied':e?v+'d':v+'ed',e&&!/(ee|ye|oe)$/.test(v)?b+'ing':v+'ing');
   if(/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(v))o.push(v+v.slice(-1)+'ed',v+v.slice(-1)+'ing');return o},
  de(v){const s=/(el|er)n$/.test(v)?v.slice(0,-1):v.replace(/en$/,''),o=[v,s+'e',s+'st',s+'t',s+'te',s+'test',s+'ten',s+'tet',s+'t','ge'+s+'t',s+'est',s+'et',s+'ete',s+'etest',s+'eten','ge'+s+'et'];
   if(/el$/.test(s))o.push(s.slice(0,-2)+'le');return o}};
 function parse(l,txt){const idx=new Map(),canon=new Map();
  for(let ln of String(txt).split(/\r?\n/)){ln=ln.trim();if(!ln||ln[0]==='#')continue;const tb=ln.indexOf('\t'),pat=(tb<0?ln:ln.slice(tb+1)).trim();
   const toks=pat.split(/\s+/).map(t=>{if(t[0]==='*'){const v=nrm(t.slice(1)),f=INF[l]?INF[l](v):[v];return new Set(f)}const a=nrm(t).split('|').filter(Boolean);return a.length>1?new Set(a):a[0]});
   if(toks.length<2||toks.some(t=>!t))continue;
   const cn=(tb<0?pat.split(/\s+/).map(t=>t.replace(/^\*/,'').split('|')[0]).join(' '):ln.slice(0,tb).trim()),e={toks,n:toks.length,c:cn};
   (canon.get(nrm(cn))||canon.set(nrm(cn),[]).get(nrm(cn))).push(e);
   for(const f of(typeof toks[0]==='string'?[toks[0]]:toks[0]))(idx.get(f)||idx.set(f,[]).get(f)).push(e)}
  return{idx,canon}}
 function load(l){const e=L[l]=L[l]||{};if(e.p)return e.p;
  return e.p=fetch('phr-'+l+'.txt').then(r=>{if(!r.ok||/\b(?:text\/html|application\/xhtml\+xml)\b/i.test((r.headers&&r.headers.get('content-type'))||''))throw 0;return r.text()}).then(t=>{e.d=parse(l,t)}).catch(()=>{e.d=null;e.miss=1})}
 const on=()=>{try{return readerPrefs().phSug!==false}catch(_){return true}};
 let TXM=null,TXN=-1;const txById=id=>{try{if(!TXM||TXN!==D.texts.length||TXM.src!==D.texts){TXM=new Map();TXM.src=D.texts;TXN=D.texts.length;for(const x of D.texts)if(x&&x.id!=null)TXM.set(String(x.id),x)}return TXM.get(String(id))||null}catch(_){return null}};
 const eq=(p,x)=>typeof p==='string'?p===x:p.has(x);
 function clean(box){box.querySelectorAll('.w.phs,.w[data-phq]').forEach(t=>{t.classList.remove('phs','phs-x','phs-y');delete t.dataset.phs;delete t.dataset.phq;delete t.dataset.phk;delete t.dataset.psi})}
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
 // Metin boyama ile ders listesi AYNI eşleştiriciyi kullanır. free(i): kelime öneriye açık mı; gap(i): i-1 ile i aynı öbekte olabilir mi
 function match(l,tx,free,gap){const d=L[l].d,M=[];for(let i=0;i<tx.length;i++){const c=d.idx.get(tx[i]);if(!c)continue;
   for(const m of c){let ok=i+m.n<=tx.length;for(let j=0;j<m.n&&ok;j++)ok=eq(m.toks[j],tx[i+j])&&free(i+j)&&(j===0||gap(i+j));
    if(!ok||lxPhNot(l,tx,i,m.n))continue;const a=D.words[l+':'+nrm(m.c)],b=D.words[l+':'+tx.slice(i,i+m.n).join(' ')];M.push({i,n:m.n,c:m.c,q:!!((a&&a.s)||(b&&b.s))})}}
  M.sort((a,b)=>b.n-a.n||a.i-b.i);const used=new Set(),out=[];for(const m of M){let ok=true;for(let j=0;j<m.n;j++)if(used.has(m.i+j)){ok=false;break}if(!ok)continue;for(let j=0;j<m.n;j++)used.add(m.i+j);out.push(m)}return out}
 // Ders kelimeleri penceresindeki "Öbek önerisi" listesi: {t:kök öbek, st:cümle, sf:metindeki biçim, key, phr:true}; mavi/bilinen sayılarına girmez
 window.lxPhSugRows=function(x){if(!x||!on())return[];const l=x.l,e=L[l];if(!e||!e.d)return[];const out=[],by=new Set(),seen=D.phSeen||{},S=x.cues&&x.cues.length?x.cues.map(c=>String(c.t||'')):sentsOf(x).map(([a,b])=>x.t.slice(a,b).trim());
  window.__pnX=x;try{for(const st of S){const pp=st.split(/([\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*|\d+)/u),ws=[];for(let i=1;i<pp.length;i+=2)ws.push(i);const tx=ws.map(i=>nrm(pp[i]));
   for(const m of match(l,tx,i=>{const t=pp[ws[i]];if(lxPn(t,pp,ws[i],l)===true)return false;try{return!lxPhOf(l,t,st)}catch(_){return true}},i=>{const g=pp[ws[i]-1];return g.length<4&&!/[.!?;:\n]/.test(g)})){if(m.q)continue;
    const key=l+':'+nrm(m.c);if(by.has(key))continue;const sv=seen[key],o=sv!=null&&txById(sv);if(o&&o.done)continue;by.add(key);out.push({t:m.c,key,st,sf:st.slice(pp.slice(0,ws[m.i]).join('').length,pp.slice(0,ws[m.i+m.n-1]+1).join('').length),phr:true})}}}finally{window.__pnX=null}return out};
 // Kelime bu cümlede sık bir öbeğin içindeyse öbeği verir (ders kelimeleri listesi: "front" satırında "in front of · önünde")
 window.lxPhInSent=function(l,t,st){try{const e=L[l];if(!e||!e.d)return'';const pp=String(st).split(/([\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*|\d+)/u),ws=[];for(let i=1;i<pp.length;i+=2)ws.push(i);const tx=ws.map(i=>nrm(pp[i])),M=match(l,tx,()=>true,i=>{const g=pp[ws[i]-1];return g.length<4&&!/[.!?;:\n]/.test(g)}),w=nrm(t);
  let c='';for(let i=0;i<tx.length;i++){if(tx[i]!==w)continue;const m=M.find(m=>i>=m.i&&i<m.i+m.n);if(!m)return'';c=m.c}return c}catch(_){return''}};
 window.lxPhSugOn=on;window.lxPhSugReady=l=>!!(L[l]&&L[l].d!==undefined);
 // markPhrases'in sonunda çağrılır: kayıtlı öbeklerin (data-ph) üstüne ASLA yazmaz
 window.lxPhSug=function(box,l){if(!box||!box.querySelectorAll)return;clean(box);const vis=on(),e=L[l];
  if(!e||e.d===undefined){load(l).then(()=>{if(L[l].d&&box.isConnected)try{window.lxPhSug(box,l);/* kelime altı anlamlar listeden önce çizildiyse öbek kuralıyla yenilensin */if((readerPrefs().gloss||'off')!=='off'){clearTimeout(window.__phRr);window.__phRr=setTimeout(()=>{try{lxGlossRefresh()}catch(_){}},60)}}catch(_){}});return}
  if(!e.d)return;const sp=wordSpans(box),tx=sp.map(s=>nrm(s.textContent)),M=match(l,tx,i=>!sp[i].dataset.acr&&sp[i].dataset.ph==null&&!sp[i].classList.contains('pn'),i=>gapOk(sp[i-1],sp[i]));
  // v869 (Pilot: "gördüğüm öneriyi eklemediysem tekrar sormasın"): öbek, ilk görüldüğü derste önerilir; o ders BİTİNCE bir daha hiçbir derste önerilmez.
  // Ders bitmeden öneri durur (yarıda bırakılan derste kaybolmaz). D.phSeen[dil:öbek]=ilk görüldüğü dersin kimliği; ders silinmişse öbek yeniden önerilebilir.
  let lid=null,nw=0;try{const x=(tab==='lesson'||tab==='vlesson')&&D.texts[cur];if(x&&x.id!=null&&x.l===l&&!x.done)lid=String(x.id)}catch(_){}const seen=D.phSeen=D.phSeen||{};
  // v906: ÖBEK KELİMEDEN ÖNCE GELİR. Boyanmayan öbek de (ayar kapalı / önceki derste görüldü / biliniyor) işaretlenir (data-phq; bilinen: data-phk): kelimenin tek başına anlamı öbeğin içinde yazılmaz
  const quiet=(m,k)=>{for(let j=0;j<m.n;j++){const t=sp[m.i+j];t.dataset.phq=m.c;t.dataset.psi=m.i;if(k)t.dataset.phk='1'}};
  for(const m of M){if(m.q){quiet(m,1);continue}if(!vis){quiet(m);continue}
   {const sk=l+':'+nrm(m.c),sv=seen[sk];if(sv!=null){const tx0=txById(sv);if(tx0&&tx0.done){quiet(m);continue}if(!tx0&&lid){seen[sk]=lid;nw++}}else if(lid){seen[sk]=lid;nw++}}
   for(let j=0;j<m.n;j++){const t=sp[m.i+j];t.classList.add('phs');if(j<m.n-1)t.classList.add('phs-x');if(j)t.classList.add('phs-y');t.dataset.phs=m.c;t.dataset.psi=m.i}}
  if(nw)try{save()}catch(_){}};
 // Kayıtlı bir öbeğin çekimli biçimleri ("worry about" kayıtlıysa metindeki "worried about" da çizilsin): markPhrases dizini bunu kullanır
 // Öneri zemini tek hizada kalsın: öbeğin bir kelimesinin altında anlam varsa ötekiler de aynı yüksekliği alır (kayıtlı öbekteki lxPhUnify ile aynı kural)
 window.lxPhSugUnify=function(box){if(!box||!box.querySelectorAll)return;const grp={};box.querySelectorAll('.w.phs').forEach(x=>{const g=x.dataset.phs+'@'+x.dataset.psi;(grp[g]=grp[g]||[]).push(x)});
  Object.values(grp).forEach(a=>{if(a.some(x=>x.classList.contains('hasgl')))a.forEach(x=>{if(!x.classList.contains('hasgl')){x.dataset.gl='';x.classList.add('hasgl')}})})};
 window.lxPhVar=function(l,ph){const e=L[l];if(!e||!e.d)return[];return(e.d.canon.get(nrm(ph))||[]).map(x=>x.toks)};
 window.lxPhSugRange=function(span,box){const sp=wordSpans(box),i=sp.indexOf(span),g=x=>x&&x.dataset&&x.dataset.phs===span.dataset.phs&&x.dataset.psi===span.dataset.psi;let a=i,b=i;while(a>0&&g(sp[a-1]))a--;while(b<sp.length-1&&g(sp[b+1]))b++;return{sp,a,b,i}};
 // Öneriye dokununca: öbek kartı KÖK biçimiyle açılır (worried about → worry about); karttaki oklarla daraltıp genişletmek eskisi gibi
 window.lxPhSugOpen=function(span,box,src,lang){const c=span.dataset.phs;if(!c)return;const{sp,a,b,i}=window.lxPhSugRange(span,box);
  const ext={canL:a>0&&gapOk(sp[a-1],sp[a]),canR:b<sp.length-1&&gapOk(sp[b],sp[b+1]),L:()=>openSel(sp,a-1,b,i,src,lang),R:()=>openSel(sp,a,b+1,i,src,lang),one:a!==b?()=>openSel(sp,i,i,i,src,lang):null,dl:a<i?()=>openSel(sp,a+1,b,i,src,lang):null,dr:b>i?()=>openSel(sp,a,b-1,i,src,lang):null};
  card(c,src,lang,ext)};
 window.lxPhSugLoad=load;
 // Liste, ders açılmadan hazır olsun (ilk çizimde gecikme olmasın)
 try{const go=()=>{try{if(window.D&&D.lang)load(D.lang)}catch(_){}};if(window.booted)go();else addEventListener('load',()=>setTimeout(go,1500))}catch(_){}
})();
