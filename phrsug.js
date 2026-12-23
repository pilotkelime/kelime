// v860: ÖBEK ÖNERİLERİ — sık kullanılan öbekler (worry about, in spite of, zum Beispiel, потому что…) metinde SOLUK MAVİ görünür.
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
 function clean(box){box.querySelectorAll('.w.phs').forEach(t=>{t.classList.remove('phs','phs-x');delete t.dataset.phs;delete t.dataset.psi})}
 // markPhrases'in sonunda çağrılır: kayıtlı öbeklerin (data-ph) üstüne ASLA yazmaz
 window.lxPhSug=function(box,l){if(!box||!box.querySelectorAll)return;clean(box);if(!on())return;const e=L[l];
  if(!e||e.d===undefined){load(l).then(()=>{if(L[l].d&&box.isConnected&&on())try{window.lxPhSug(box,l)}catch(_){}});return}
  if(!e.d)return;const sp=wordSpans(box),tx=sp.map(s=>nrm(s.textContent)),M=[];
  for(let i=0;i<sp.length;i++){const c=e.d.idx.get(tx[i]);if(!c)continue;
   for(const m of c){let ok=i+m.n<=sp.length;for(let j=0;j<m.n&&ok;j++){const t=sp[i+j];ok=t.dataset.ph==null&&!t.classList.contains('pn')&&eq(m.toks[j],tx[i+j])&&(j===0||gapOk(sp[i+j-1],t))}
    if(!ok)continue;const a=D.words[l+':'+nrm(m.c)],b=D.words[l+':'+tx.slice(i,i+m.n).join(' ')];if((a&&a.s)||(b&&b.s))continue;M.push({i,n:m.n,c:m.c})}}
  M.sort((a,b)=>b.n-a.n||a.i-b.i);const used=new Set();
  // v869 (Pilot: "gördüğüm öneriyi eklemediysem tekrar sormasın"): öbek, ilk görüldüğü derste önerilir; o ders BİTİNCE bir daha hiçbir derste önerilmez.
  // Ders bitmeden öneri durur (yarıda bırakılan derste kaybolmaz). D.phSeen[dil:öbek]=ilk görüldüğü dersin kimliği; ders silinmişse öbek yeniden önerilebilir.
  let lid=null,nw=0;try{const x=(tab==='lesson'||tab==='vlesson')&&D.texts[cur];if(x&&x.id!=null&&x.l===l&&!x.done)lid=String(x.id)}catch(_){}const seen=D.phSeen=D.phSeen||{};
  for(const m of M){let free=true;for(let j=0;j<m.n;j++)if(used.has(m.i+j)){free=false;break}if(!free)continue;
   {const sk=l+':'+nrm(m.c),sv=seen[sk];if(sv!=null){const tx0=txById(sv);if(tx0&&tx0.done){for(let j=0;j<m.n;j++)used.add(m.i+j);continue}if(!tx0&&lid){seen[sk]=lid;nw++}}else if(lid){seen[sk]=lid;nw++}}
   for(let j=0;j<m.n;j++){used.add(m.i+j);const t=sp[m.i+j];t.classList.add('phs');if(j<m.n-1)t.classList.add('phs-x');t.dataset.phs=m.c;t.dataset.psi=m.i}}
  if(nw)try{save()}catch(_){}};
 // Kayıtlı bir öbeğin çekimli biçimleri ("worry about" kayıtlıysa metindeki "worried about" da çizilsin): markPhrases dizini bunu kullanır
 // Öneri çizgisi tek hizada kalsın: öbeğin bir kelimesinin altında anlam varsa ötekiler de aynı yüksekliği alır (kayıtlı öbekteki lxPhUnify ile aynı kural)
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
