// v1184 (kılavuz G17 ek; Pilot 29.12: "hata yaptıysam o hatalı yaptığım kelimenin doğru çekimlerini göstersin; hatalı değilsem de kuralı gör dediğimde
// o kelimenin veya o soruyla ilgili kısmı anlatsın; genel ifadelerde genel konular" ve "kuralı alt alta, daha görsel, akılda kalıcı, renklendirilmiş anlat").
// "Kuralı öğren" kartının SORUYA ÖZEL kısmı. Bütün dillerde ve bütün gramer sorularında (depo, ders kalıbı, dersten hazırlanan) aynı:
//  1) Bu soruda: cümle (cevap renkli) + Türkçesi; yanlış seçildiyse "Senin cevabın" ve neden olmadığı, doğrusunun ne olduğu.
//  2) Kelimenin kendi tablosu: fiilse o fiilin çekimi (sprechen: spreche, sprichst, spricht …), artikel / zamir / sıfatsa o kelimenin çekim tablosu;
//     doğru biçim yeşil, seçilen yanlış biçim kırmızı işaretli. Tablo ancak sorunun cevabını içeriyorsa gösterilir; yoksa yalnız genel kart kalır.
//  3) lxGrFormula: "so + sıfat, such + (sıfat) + isim" gibi kuralı alt alta, renkli kalıp parçalarıyla gösterir; sorunun kalıbı vurgulu ve cümlesi örnek.
// Yeni dil: fiil / artikel tablosu yoksa 1) ve 3) yine çalışır; tablo için buraya o dilin çekim kuralı eklenir.
(function(){
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const low=s=>String(s||'').toLowerCase().trim();
const words=s=>(String(s||'').match(/[\p{L}’']+/gu)||[]);
// ---------------- Almanca fiil ----------------
const P6=['ich','du','er · sie · es','wir','ihr','sie · Sie'];
const pt=s=>[s,s+'st',s,s+'n',s+'t',s+'n'];/* konnte, hätte, würde gibi -e ile biten geçmiş / dilek kökleri */
const TNS=['Präsens','Präteritum','Konjunktiv II'],TNT=['şimdiki / geniş zaman','hikâye geçmiş: -di','dilek-şart kipi: -se, -ardı'];
const AUX={sein:[['bin','bist','ist','sind','seid','sind'],['war','warst','war','waren','wart','waren'],['wäre','wärst','wäre','wären','wärt','wären']],
 haben:[['habe','hast','hat','haben','habt','haben'],pt('hatte'),pt('hätte')],werden:[['werde','wirst','wird','werden','werdet','werden'],pt('wurde'),pt('würde')],
 können:[['kann','kannst','kann','können','könnt','können'],pt('konnte'),pt('könnte')],müssen:[['muss','musst','muss','müssen','müsst','müssen'],pt('musste'),pt('müsste')],
 dürfen:[['darf','darfst','darf','dürfen','dürft','dürfen'],pt('durfte'),pt('dürfte')],sollen:[['soll','sollst','soll','sollen','sollt','sollen'],pt('sollte'),pt('sollte')],
 wollen:[['will','willst','will','wollen','wollt','wollen'],pt('wollte'),pt('wollte')],mögen:[['mag','magst','mag','mögen','mögt','mögen'],pt('mochte'),pt('möchte')],
 möchten:[pt('möchte')],wissen:[['weiß','weißt','weiß','wissen','wisst','wissen'],pt('wusste'),pt('wüsste')],tun:[['tue','tust','tut','tun','tut','tun'],['tat','tatst','tat','taten','tatet','taten']]};
const AUXF=new Set();const STOPV=new Set(['morgen','unten','oben','hinten','vorgestern','übermorgen','einen','keinen','denen','allen','diesen','jenen','welchen','einigen','vielen','anderen','beiden','eigenen','nebenan','zusammen','trotzdem','übrigen','wegen','gegen','zwischen','neben','entlang','ihnen','unseren','euren','ihren','deinen','seinen','meinen','sondern','oder','aber','denn','wegen','trotzdem']);
const MODAL=new Set(['können','müssen','dürfen','sollen','wollen','mögen','wissen']);
// Kökü değişen fiiller: du ve er / sie / es biçimi (öteki dört biçim düzenli).
for(const v in AUX)AUX[v].forEach(t=>t.forEach(f=>{if(f!==v)AUXF.add(f)}));
const STR={};'sprechen sprichst spricht|geben gibst gibt|nehmen nimmst nimmt|essen isst isst|helfen hilfst hilft|sehen siehst sieht|lesen liest liest|fahren fährst fährt|schlafen schläfst schläft|tragen trägst trägt|laufen läufst läuft|fallen fällst fällt|halten hältst hält|lassen lässt lässt|vergessen vergisst vergisst|treffen triffst trifft|werfen wirfst wirft|sterben stirbst stirbt|empfehlen empfiehlst empfiehlt|stehlen stiehlst stiehlt|befehlen befiehlst befiehlt|brechen brichst bricht|waschen wäschst wäscht|wachsen wächst wächst|fangen fängst fängt|schlagen schlägst schlägt|laden lädst lädt|raten rätst rät|treten trittst tritt|messen misst misst|geschehen geschiehst geschieht|stoßen stößt stößt|blasen bläst bläst|graben gräbst gräbt|gelten giltst gilt|verderben verdirbst verdirbt|erschrecken erschrickst erschrickt|backen bäckst bäckt|schelten schiltst schilt|fressen frisst frisst|gebären gebierst gebiert|lügen lügst lügt'.split('|').forEach(r=>{const[a,b,c]=r.split(' ');STR[a]=[b,c]});
const SEP=['zusammen','zurück','weiter','spazieren','kennen','statt','teil','fern','fest','fort','heim','hoch','her','hin','los','weg','vor','nach','mit','ein','bei','aus','auf','an','ab','zu','um','durch'].sort((a,b)=>b.length-a.length);
const INS=['miss','emp','ent','zer','ver','be','ge','er'];
function stemOf(inf){if(/[^aeiouäöü](el|er)n$/.test(inf)||/^(ändern|feiern|wandern|klingeln|sammeln|lächeln|ärgern|erinnern|verbessern|bedauern)$/.test(inf))return inf.slice(0,-1);return/en$/.test(inf)?inf.slice(0,-2):null}
function eIns(s){return/[td]$/.test(s)||/[^lrhmn][mn]$/.test(s)&&!/(mm|nn)$/.test(s)}
function regular(inf){const s=stemOf(inf);if(!s||s.length<2)return null;const eln=/eln$/.test(inf),ern=/ern$/.test(inf),E=eIns(s)&&!eln&&!ern,sib=/(s|ß|x|z)$/.test(s);
 const ich=eln?s.slice(0,-2)+'le':s+'e',du=s+(E?'est':sib?'t':'st'),er=s+(E?'et':'t'),wir=inf;return[ich,du,er,wir,er,wir]}
// dePres: {f: 6 biçim (yalnız fiil parçası), sep: ayrılan ön ek, ch: kök değişimi açıklaması, kind: 'aux'|'str'|'reg'}
function dePres(inf,depth){inf=low(inf);if(!inf||depth>2)return null;
 if(AUX[inf])return{f:AUX[inf][0],kind:'aux'};
 if(STR[inf]){const r=regular(inf);if(!r)return null;const f=[r[0],STR[inf][0],STR[inf][1],r[3],r[4],r[5]];return{f,kind:'str',ch:chg(r[0],STR[inf][0])}}
 for(const p of INS)if(inf.startsWith(p)&&inf.length>p.length+3&&STR[inf.slice(p.length)]){const b=STR[inf.slice(p.length)],r=regular(inf);if(!r)return null;return{f:[r[0],p+b[0],p+b[1],r[3],r[4],r[5]],kind:'str',ch:chg(r[0],p+b[0])}}
 for(const p of SEP)if(inf.startsWith(p)&&inf.length>p.length+3){const rest=inf.slice(p.length);if(!/(en|ern|eln)$/.test(rest)&&!AUX[rest])continue;const b=dePres(rest,(depth||0)+1);if(b&&!b.sep)return{...b,sep:p,base:rest}}
 const r=regular(inf);return r?{f:r,kind:'reg'}:null}
// kök değişimi: ich kökü ↔ du kökü (spreche/sprichst → e → i)
function chg(ich,du){const a=ich.replace(/e$/,''),b=du.replace(/s?t$/,'');let i=0;while(i<a.length&&a[i]===b[i])i++;let j=0;while(j<a.length-i&&j<b.length-i&&a[a.length-1-j]===b[b.length-1-j])j++;const x=a.slice(i,a.length-j),y=b.slice(i,b.length-j);return/^(e→i|e→ie|a→ä|au→äu|o→ö|ü→ü)$/.test(x+'→'+y)?x+' → '+y:'kök değişir'}
const ENDS=s=>s.map(f=>{const m=/(est|st|et|t|en|n|e)$/.exec(f);return m?'-'+m[1]:'—'});
// özne zamiri → satır
function subjRows(x){const ws=words((x.pre||'')+' '+(x.ans||'')+' '+(x.post||'')).map(low),R=new Set();const M={ich:0,du:1,er:2,es:2,man:2,wir:3,ihr:4};for(const w of ws)if(w in M)R.add(M[w]);if(ws.includes('sie'))[2,5].forEach(i=>R.add(i));return R}
function rowsOf(f,w){const out=[];f.forEach((v,i)=>{if(low(v)===low(w))out.push(i)});return out}
function deVerb(x,pick){const ans=String(x.ans||''),aw=words(ans),opts=(x.opts||[]).filter(o=>o!==ans),OW=new Set(opts.flatMap(o=>words(o).map(low))),ex=String(x.ex||'');
 const cands=new Map();const add=(inf,t,src)=>{inf=low(inf);if(!AUX[inf]&&(AUXF.has(inf)||STOPV.has(inf)))return;const k=inf+'|'+t;if(!cands.has(k))cands.set(k,{inf,t,src:0});cands.get(k).src+=src};
 for(const w of words(ex))if(/^[a-zäöüß]+$/.test(w)&&(AUX[w]||/(en|ern|eln)$/.test(w))&&w.length>3)add(w,0,2);
 for(const o of [ans,...opts])for(const w of words(o))if(/^[a-zäöüß]+$/.test(w)&&(AUX[low(w)]||/(en|ern|eln)$/.test(low(w))))add(w,0,1);
 const NOTV=new Set(['sie','die','ich','er','es','wir','ihr','du','der','das','den','dem','des','man','sich','nicht','kein','keine','mich','dich','uns','euch','ihn','ihm','ihnen']);
 for(const w of aw.map(low).filter(w=>!NOTV.has(w))){for(const v in AUX)AUX[v].forEach((tb,t)=>{if(tb.includes(w))add(v,t,0)});for(const v in STR)if(STR[v].includes(w))add(v,0,0);
  for(const e of['est','st','et','t','e','en','n']){if(w.endsWith(e)&&w.length-e.length>=3){const s=w.slice(0,-e.length);add(s+'en',0,0);add(s+'n',0,0)}}}
 let best=null;for(const c of cands.values()){let tb=null,sep='',kind='aux',ch='';if(c.t){tb=AUX[c.inf]&&AUX[c.inf][c.t];}else{const p=dePres(c.inf);if(p){tb=p.f;sep=p.sep||'';kind=p.kind;ch=p.ch||''}}if(!tb)continue;
  const has=w=>tb.some(v=>low(v)===low(w))||sep&&low(w)===sep,ok=aw.find(has);if(!ok)continue;const sc=[...OW].filter(has).length+c.src+(c.t===0?0.3:0);
  if(c.src===0&&sc<1)continue;/* yalnız cevaptan türetilen kök başka bir seçeneği de çekmeli (yanlış kök kurulmasın) */
  if(!best||sc>best.sc)best={...c,tb,sep,kind,ch,sc,aw:ok}}
 if(!best)return null;
 // Partizip II ve mastar (gemacht, erfunden, bezahlt werden): çekim tablosu yanlış satırı gösterirdi; genel kart kalır.
 const tp=String(x.tp||'').replace(/^L-/,''),end=/^\s*([.,!?;:…]|$)/.test(String(x.post||'')),S0=subjRows(x);
 if(best.src===0&&/^ge/.test(best.inf)&&!AUX[best.inf])return null;
 if(/^(perf|dpass|konj2v|dperf)$/.test(tp)&&best.kind!=='aux')return null;
 const cl=words(String(x.pre||'').split(/[,;:]/).pop()).map(low);
 if(low(best.aw)===best.inf&&!best.t&&(end&&!S0.has(3)&&!S0.has(5)||cl.some(w=>AUXF.has(w))))return null;
 // ayrılan ön ek cümlenin sonunda (Er ruft seine Mutter an) → anrufen
 if(!best.sep&&best.kind!=='aux'){const after=String(x.ans||'')+' '+String(x.post||'').split(/[.,!?;:]/)[0],lw=low(words(after).pop()||'');if(SEP.includes(lw)&&!/^(spazieren|kennen|zusammen)$/.test(lw)&&lw!==low(best.aw)&&dePres(lw+best.inf)){best.sep=lw;best.inf=lw+best.inf}}
 const f=best.tb,disp=best.sep?f.map(v=>v+' … '+best.sep):f;
 // cevabın satırı
 let vw=low(best.aw);if(best.sep&&vw===best.sep){const sw=words((x.pre||'')+' '+(x.post||'')).find(w=>f.some(v=>low(v)===low(w)));vw=sw?low(sw):''}
 let hl=vw?rowsOf(f,vw):[];if(hl.length>1){const S=subjRows(x),k=hl.filter(i=>S.has(i));/* özne zamir değilse (Der Zug, Die Briefe) ich / du / wir / ihr satırları düşer */const k3=hl.filter(i=>i===2||i===5);hl=k.length?k:k3.length?k3:hl}
 if(!hl.length)return null;
 const same=pick&&words(pick).map(low).sort().join(' ')===words(ans).map(low).sort().join(' ');/* kelime sırası sorusu: aynı kelimeler, başka sıra */
 let pk=[];if(pick&&pick!==ans&&!same){const pw=words(pick).map(low).find(w=>f.some(v=>low(v)===w));if(pw)pk=rowsOf(f,pw).filter(i=>!hl.includes(i))}
 const lab=best.inf+(best.t||best.kind==='aux'?' · '+TNS[best.t]:'');
 const tb=best.kind==='aux'?{h:['özne',lab],rows:P6.map((p,i)=>[p,disp[i]])}:{h:['özne','ek',lab],rows:P6.map((p,i)=>[p,ENDS(f)[i],disp[i]])};
 tb.hr=hl;tb.pr=pk;tb.cap=TNS[best.t]+' ('+TNT[best.t]+')';
 let nt='';if(best.kind==='str')nt=`${best.inf} düzensizdir: du ve er / sie / es biçiminde ${best.ch} (${f[1]}, ${f[2]}); ekler aynıdır.`;
 else if(best.kind==='aux'&&best.t===0&&MODAL.has(best.inf))nt=`${best.inf}: ich ve er / sie / es biçimi aynıdır (${f[0]}) ve -t almaz.`;
 else if(best.kind==='aux')nt=`${best.inf} düzensizdir; bu biçimleri ezberle.`;
 else nt=`Düzenli fiil: kök ${stemOf(best.inf)}- + ek.`;
 if(best.sep)nt+=` Ön ek ${best.sep} ana cümlede en sona gider.`;
 const who=i=>P6[i];return{tb,nt,word:best.inf,ok:hl.length?`${disp[hl[0]]}: ${hl.map(who).join(' / ')} biçimi`:'',bad:pk.length?`${disp[pk[0]]}: ${pk.map(who).join(' / ')} biçimi`:''}}
// ---------------- Almanca artikel, zamir, sıfat ----------------
const CS=['Nominativ','Akkusativ','Dativ','Genitiv'],GN=['eril','dişil','nötr','çoğul'];
const DEF=[['der','die','das','die'],['den','die','das','die'],['dem','der','dem','den'],['des','der','des','der']];
const REL=[['der','die','das','die'],['den','die','das','die'],['dem','der','dem','denen'],['dessen','deren','dessen','deren']];
const derW=s=>[[s+'er',s+'e',s+'es',s+'e'],[s+'en',s+'e',s+'es',s+'e'],[s+'em',s+'er',s+'em',s+'en'],[s+'es',s+'er',s+'es',s+'er']];
const einW=(b,s,pl)=>[[b,s+'e',b,pl?s+'e':'—'],[s+'en',s+'e',b,pl?s+'e':'—'],[s+'em',s+'er',s+'em',pl?s+'en':'—'],[s+'es',s+'er',s+'es',pl?s+'er':'—']];
function detTable(w,tp){w=low(w);let m;
 if(/^(der|die|das|den|dem|des)$/.test(w))return{name:'der · die · das',t:DEF};
 if(/^(dessen|deren|denen)$/.test(w)||tp==='rels'&&/^(der|die|das|den|dem)$/.test(w))return{name:'Relativpronomen',t:REL};
 if(m=/^(dies|jed|welch|jen|manch|solch|all)(e[nmrs]?)$/.exec(w)){const t=derW(m[1]);if(m[1]==='jed')t.forEach(r=>r[3]='—');return{name:m[1]+'-er',t}}
 if(m=/^(k?ein|mein|dein|sein|ihr|unser)(e[nmrs]?)?$/.exec(w))return{name:m[1],t:einW(m[1],m[1],m[1]!=='ein')};
 if(/^(euer|eure[nmrs]?)$/.test(w))return{name:'euer',t:einW('euer','eur',true)};return null}
const PRON={h:['','Nominativ','Akkusativ','Dativ'],rows:[['ich','ich','mich','mir'],['du','du','dich','dir'],['er','er','ihn','ihm'],['sie','sie','sie','ihr'],['es','es','es','ihm'],['wir','wir','uns','uns'],['ihr','ihr','euch','euch'],['sie · Sie','sie · Sie','sie · Sie','ihnen · Ihnen']]};
const ADJ={weak:[['e','e','e','en'],['en','e','e','en'],['en','en','en','en'],['en','en','en','en']],mixed:[['er','e','es','en'],['en','e','es','en'],['en','en','en','en'],['en','en','en','en']],strong:[['er','e','es','e'],['en','e','es','e'],['em','er','em','en'],['en','er','en','er']]};
const ADJN={weak:'der / die / das’tan sonra',mixed:'ein / kein / mein’den sonra',strong:'artikel yoksa'};
function cellsOf(t,w){const o=[];t.forEach((r,i)=>r.forEach((c,j)=>{if(c.split(' · ').some(v=>low(v)===low(w)))o.push([i,j])}));return o}
function where(cs,rowN,colN){const by={};for(const[i,j]of cs)(by[rowN[i]]=by[rowN[i]]||[]).push(colN[j]);return Object.entries(by).map(([r,g])=>r+' '+g.join(' · ')).join('; ')}
function deDecl(x,pick){const ans=String(x.ans||''),aw=low(words(ans)[0]||''),tp=String(x.tp||''),ex=String(x.ex||'');if(!aw)return null;
 const C=['Nominativ','Akkusativ','Dativ','Genitiv'].filter(c=>new RegExp('(^|[^\\p{L}])'+c,'u').test(ex));let cr=C.length===1?CS.indexOf(C[0]):-1;const gx=GN.map((g,j)=>new RegExp(g,'i').test(ex)?j:-1).filter(j=>j>=0);
 /* cümle başındaki artikel özne: Nominativ */const start=!String(x.pre||'').trim();
 const mk=(name,t,cap)=>{let ok=cellsOf(t,aw),r0=cr;if(r0<0&&start&&ok.some(c=>c[0]===0))r0=0;if(r0>=0&&ok.some(c=>c[0]===r0))ok=ok.filter(c=>c[0]===r0);if(gx.length===1&&ok.some(c=>c[1]===gx[0]))ok=ok.filter(c=>c[1]===gx[0]);const pw=pick&&pick!==ans?low(words(pick)[0]||''):'';const bad=pw?cellsOf(t,pw):[];
  return{tb:{h:['',...GN],rows:t.map((r,i)=>[CS[i],...r]),oc:ok.map(([i,j])=>[i,j+1]),pc:bad.map(([i,j])=>[i,j+1]),hr:r0>=0?[r0]:[],cap},word:name,ok:ok.length?`${ans}: ${where(ok,CS,GN)}`:'',bad:bad.length?`${pick}: ${where(bad,CS,GN)}`:''}};
 if(/,\s*$/.test(String(x.pre||''))&&/^(der|die|das|den|dem|dessen|deren|denen)$/.test(aw)){const r=mk('Relativpronomen',REL,'ilgi zamiri: cinsi öndeki isimden, hâli yan cümledeki görevden');if(r.ok)return r}
 if(tp==='pron'||/(^|-)pron/.test(tp)){const ok=cellsOf(PRON.rows.map(r=>r.slice(1)),aw);if(ok.length){const pw=pick&&pick!==ans?low(words(pick)[0]||''):'',bad=pw?cellsOf(PRON.rows.map(r=>r.slice(1)),pw):[],H=PRON.h.slice(1),RN=PRON.rows.map(r=>r[0]);
  const ws=(c)=>c.map(([i,j])=>RN[i]+' · '+H[j]).join('; ');return{tb:{h:PRON.h,rows:PRON.rows,oc:ok.map(([i,j])=>[i,j+1]),pc:bad.map(([i,j])=>[i,j+1]),hr:[]},word:'Personalpronomen',ok:`${ans}: ${ws(ok)}`,bad:bad.length?`${pick}: ${ws(bad)}`:''}}}
 if(tp==='adj'||tp==='nadjp'){const m=/^([a-zäöüß]+?)(e[nmrs]?)$/.exec(aw);if(m){const prev=low(words(x.pre).slice(-1)[0]||''),d=detTable(prev),k=!prev||!d?'strong':/^(der|die|das|den|dem|des|dies|jed|welch|jen|all)/.test(prev)?'weak':'mixed';
  const t=ADJ[k].map(r=>r.map(e=>m[1]+e)),r=mk(m[1]+'-',t,ADJN[k]);if(r.ok)return r}}
 const d=detTable(aw,tp);if(d){const r=mk(d.name,d.t);if(r.ok)return r}return null}
// ---------------- İngilizce fiil ----------------
const EIRR={};'arise arose arisen|be was been|bear bore borne|beat beat beaten|become became become|begin began begun|bend bent bent|bet bet bet|bite bit bitten|bleed bled bled|blow blew blown|break broke broken|bring brought brought|build built built|burn burnt burnt|buy bought bought|catch caught caught|choose chose chosen|come came come|cost cost cost|cut cut cut|deal dealt dealt|dig dug dug|do did done|draw drew drawn|dream dreamt dreamt|drink drank drunk|drive drove driven|eat ate eaten|fall fell fallen|feed fed fed|feel felt felt|fight fought fought|find found found|flee fled fled|fly flew flown|forbid forbade forbidden|forget forgot forgotten|forgive forgave forgiven|freeze froze frozen|get got got|give gave given|go went gone|grow grew grown|hang hung hung|have had had|hear heard heard|hide hid hidden|hit hit hit|hold held held|hurt hurt hurt|keep kept kept|kneel knelt knelt|know knew known|lay laid laid|lead led led|leave left left|lend lent lent|let let let|lie lay lain|light lit lit|lose lost lost|make made made|mean meant meant|meet met met|overcome overcame overcome|pay paid paid|put put put|quit quit quit|read read read|ride rode ridden|ring rang rung|rise rose risen|run ran run|say said said|see saw seen|seek sought sought|sell sold sold|send sent sent|set set set|shake shook shaken|shine shone shone|shoot shot shot|show showed shown|shut shut shut|sing sang sung|sink sank sunk|sit sat sat|sleep slept slept|slide slid slid|speak spoke spoken|spend spent spent|spin spun spun|split split split|spread spread spread|stand stood stood|steal stole stolen|stick stuck stuck|sting stung stung|strike struck struck|swear swore sworn|sweep swept swept|swim swam swum|swing swung swung|take took taken|teach taught taught|tear tore torn|tell told told|think thought thought|throw threw thrown|understand understood understood|undertake undertook undertaken|wake woke woken|wear wore worn|weep wept wept|win won won|wind wound wound|withdraw withdrew withdrawn|write wrote written'.split('|').forEach(r=>{const[a,b,c]=r.split(' ');EIRR[a]=[b,c]});
const vg=s=>(s.match(/[aeiouy]+/g)||[]).length;
const cvc=v=>vg(v)===1&&/[^aeiou][aeiou][^aeiouwxy]$/.test(v)||/^(prefer|refer|admit|permit|occur|control|regret|commit|forget|begin|upset|equip)$/.test(v);
const s3=v=>v==='have'?'has':v==='be'?'is':/(s|sh|ch|x|z|o)$/.test(v)?v+'es':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':v+'s';
const ed=v=>/e$/.test(v)?v+'d':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ied':cvc(v)?v+v.slice(-1)+'ed':v+'ed';
const ing=v=>v==='be'?'being':/ie$/.test(v)?v.slice(0,-2)+'ying':/(ee|ye|oe)$/.test(v)?v+'ing':/[^e]e$/.test(v)&&v.length>2?v.slice(0,-1)+'ing':cvc(v)?v+v.slice(-1)+'ing':v+'ing';
function enForms(v){const i=EIRR[v];return[v,s3(v),i?i[0]:ed(v),i?i[1]:ed(v),ing(v)]}
const EROW=['yalın (V1)','he · she · it','geçmiş (V2)','3. hâl (V3)','-ing'];
const EAUX=new Set(['having','am','is','are','was','were','be','been','being','have','has','had','do','does','did','will','would','shall','should','can','could','may','might','must','not','to',"don't","doesn't","didn't","isn't","aren't","wasn't","weren't","haven't","hasn't","won't","can't"]);
const BE={h:['özne','şimdi','geçmiş'],rows:[['I','am','was'],['he · she · it','is','was'],['you · we · they','are','were'],['3. hâl (V3)','been',''],['-ing','being','']]};
const HV={h:['özne','şimdi','geçmiş'],rows:[['I · you · we · they','have','had'],['he · she · it','has','had'],['3. hâl (V3)','had',''],['-ing','having','']]};
const DO={h:['özne','şimdi','geçmiş'],rows:[['I · you · we · they','do','did'],['he · she · it','does','did'],['3. hâl (V3)','done',''],['-ing','doing','']]};
function lemmas(w){w=low(w).replace(/’/g,"'");const o=new Set([w]);for(const v in EIRR)if(EIRR[v].includes(w))o.add(v);
 if(/ing$/.test(w)){const s=w.slice(0,-3);o.add(s);o.add(s+'e');if(/(.)\1$/.test(s))o.add(s.slice(0,-1));if(/y$/.test(s))o.add(s.slice(0,-1)+'ie')}
 if(/ed$/.test(w)){const s=w.slice(0,-2);o.add(s);o.add(w.slice(0,-1));if(/(.)\1$/.test(s))o.add(s.slice(0,-1));if(/i$/.test(s))o.add(s.slice(0,-1)+'y')}
 if(/s$/.test(w)){o.add(w.slice(0,-1));if(/es$/.test(w))o.add(w.slice(0,-2));if(/ies$/.test(w))o.add(w.slice(0,-3)+'y')}return[...o].filter(v=>/^[a-z]{2,}$/.test(v))}
function enVerb(x,pick){const ans=String(x.ans||''),aw=words(ans).map(w=>low(w).replace(/’/g,"'"));if(!aw.length)return null;
 const PRN=new Set(['i','you','he','she','it','we','they','me','him','her','us','them','my','your','his','its','our','their','there','not','never','ever','just','already','still','also','really','able','better','rather','ought']);let main=aw.find(w=>!EAUX.has(w)&&!PRN.has(w));const opts=(x.opts||[]).filter(o=>o!==ans),OW=new Set(opts.flatMap(o=>words(o).map(low)));
 const pw=pick&&pick!==ans?words(pick).map(low):[];
 if(!main){if(aw.filter(w=>!PRN.has(w)).length>1)return null;const a=aw.filter(w=>!PRN.has(w)).pop()||'';const T=/^(am|is|are|was|were|be|been|being|isn't|aren't|wasn't|weren't)$/.test(a)?BE:/^(have|has|had|having|haven't|hasn't)$/.test(a)?HV:/^(do|does|did|done|doing|don't|doesn't|didn't)$/.test(a)?DO:null;if(!T)return null;
  const b=a.replace(/n't$/,''),ok0=0,ok=cellsOf(T.rows.map(r=>r.slice(1)),b),bad=pw.length?cellsOf(T.rows.map(r=>r.slice(1)),pw[pw.length-1].replace(/n't$/,'')):[],RN=T.rows.map(r=>r[0]),H=T.h.slice(1);
  const ws=c=>c.map(([i,j])=>RN[i]+(T.rows[i][2]?' · '+H[j]:'')).join('; ');const nt=b==='were'&&/^(cond|would)$/.test(String(x.tp||''))?'If I were …: dilek-şart cümlesinde I / he / she / it ile de were kullanılır.':'';return{tb:{h:T.h,rows:T.rows,oc:ok.map(([i,j])=>[i,j+1]),pc:bad.map(([i,j])=>[i,j+1]),hr:[]},word:T===BE?'be':T===HV?'have':'do',ok:ok.length?`${a}: ${ws(ok)}`:'',bad:bad.length?`${pick}: ${ws(bad)}`:'',st:struct(aw,null),nt}}
 let best=null;for(const c of lemmas(main)){const F=enForms(c);if(!F.includes(main))continue;const sc=[...OW].filter(w=>F.includes(w)).length+(OW.has(c)&&c!==main?1:0)+(EIRR[c]?1:0)+(new RegExp('\\b'+c+'\\b').test(low(x.ex))?1:0);if(!best||sc>best.sc)best={c,F,sc}}
 if(!best||best.sc<1)return null;const F=best.F;let hl=rowsOf(F,main);
 /* v1195 (G17): aynı yazılan biçimlerde (cost · cost · cost) satırı cümle seçer: does / did / will / can / to … → yalın (V1); have / has / had / be … → 3. hâl (V3) */
 if(hl.length>1){const B=[...aw.slice(0,aw.indexOf(main)).reverse(),...words(x.pre||'').map(w=>low(w).replace(/’/g,"'")).reverse()].filter(w=>!PRN.has(w));const a=B[0]||'';
  if(hl.includes(0)&&/^(do|does|did|don't|doesn't|didn't|will|won't|would|shall|should|can|can't|could|may|might|must|to|let|make|makes|made|help|why|please)$/.test(a))hl=[0];
  else if(hl.includes(3)&&/^(have|has|had|having|haven't|hasn't|been|be|is|am|are|was|were|being|get|got|isn't|aren't|wasn't|weren't)$/.test(a))hl=[3]}
 if(hl.length>1&&hl.includes(2)&&hl.includes(3)){const prev=aw[aw.indexOf(main)-1]||'';hl=/^(part|pas)$/.test(String(x.tp||'').replace(/^L-/,''))?[3]:/^(have|has|had|having|is|am|are|was|were|be|been|being|get|got)$/.test(prev)?[3]:[2]}
 if(hl.length>1&&hl.includes(0)&&hl.includes(3))hl=/^(have|has|had|been|is|are|was|were|be)$/.test(aw[aw.indexOf(main)-1]||'')?[3]:[0];
 let pk=[];const pm=pw.find(w=>F.includes(w)&&w!==main);if(pm){pk=rowsOf(F,pm).filter(i=>!hl.includes(i));if(pk.length>1&&pw[pw.indexOf(pm)-1]==='to')pk=[0]}
 return{tb:{h:['biçim',best.c],rows:EROW.map((r,i)=>[r,F[i]]),hr:hl,pr:pk},word:best.c,ok:hl.length?`${main}: ${hl.map(i=>EROW[i]).join(' / ')}`:'',bad:pm&&pk.length?`${pm}: ${pk.map(i=>EROW[i]).join(' / ')}`:'',nt:EIRR[best.c]?`${best.c} düzensizdir: ${F[2]} · ${F[3]}; ezberle.`:`Düzenli fiil: geçmiş ve 3. hâl -ed ile (${F[2]}).`,st:struct(aw,{main,F})}}
// İngilizce yapı: "was built = was (be, geçmiş) + built (build · 3. hâl)"
const AL={am:'be · şimdi',is:'be · şimdi',are:'be · şimdi',was:'be · geçmiş',were:'be · geçmiş',been:'be · 3. hâl',being:'be · -ing',be:'be · yalın',have:'yardımcı fiil',has:'yardımcı fiil',had:'yardımcı fiil · geçmiş',will:'gelecek',would:'koşul',do:'yardımcı fiil',does:'yardımcı fiil',did:'yardımcı fiil · geçmiş',to:'mastar'};
function struct(aw,m){if(aw.length<2)return'';const parts=aw.map(w=>{if(m&&w===m.main){const i=m.F.indexOf(w);return[w,i>=0?EROW[[3,2,0,1,4].includes(i)?i:0].replace(/ \(.*\)/,''):'']}if(/n't$/.test(w))return[w,'olumsuz'];return[w,AL[w]||'']});return parts.filter(p=>p[1]).length?parts:''}
// İngilizce zamir ve sıfat
const EPRON={h:['','özne','nesne','sıfat','zamir','-self'],rows:[['I','I','me','my','mine','myself'],['you','you','you','your','yours','yourself'],['he','he','him','his','his','himself'],['she','she','her','her','hers','herself'],['it','it','it','its','—','itself'],['we','we','us','our','ours','ourselves'],['they','they','them','their','theirs','themselves']]};
function enPron(x,pick){const aw=low(words(x.ans)[0]||'');if(!aw)return null;const T=EPRON.rows.map(r=>r.slice(1)),ok=cellsOf(T,aw);if(!ok.length)return null;const pw=pick&&pick!==x.ans?low(words(pick)[0]||''):'',bad=pw?cellsOf(T,pw):[],H=EPRON.h.slice(1),RN=EPRON.rows.map(r=>r[0]);
 const ws=c=>[...new Set(c.map(([i,j])=>H[j]))].join(' / ');return{tb:{h:EPRON.h,rows:EPRON.rows,oc:ok.map(([i,j])=>[i,j+1]),pc:bad.map(([i,j])=>[i,j+1]),hr:[]},word:'pronouns',ok:`${x.ans}: ${ws(ok)}`,bad:bad.length?`${pick}: ${ws(bad)}`:''}}
const CIRR={good:['better','best'],bad:['worse','worst'],far:['further','furthest'],little:['less','least'],many:['more','most'],much:['more','most'],well:['better','best']};
function cmp(a){if(CIRR[a])return[a,CIRR[a][0],'the '+CIRR[a][1]];const n=vg(a);if(n===1){const s=/e$/.test(a)?a:/[^aeiou][aeiou][^aeiouwxy]$/.test(a)?a+a.slice(-1):a;return[a,s+(/e$/.test(a)?'r':'er'),'the '+s+(/e$/.test(a)?'st':'est')]}
 if(n===2&&/[^aeiou]y$/.test(a))return[a,a.slice(0,-1)+'ier','the '+a.slice(0,-1)+'iest'];return[a,'more '+a,'the most '+a]}
function enComp(x,pick){const A=[x.ans,...(x.opts||[])].map(low),ans=low(x.ans).replace(/^the /,'');let best=null;
 for(const o of A)for(const w of words(o).map(low)){if(/^(more|most|the|as|than|less)$/.test(w))continue;const F=cmp(w),FF=F.map(f=>f.replace(/^the /,''));if(!FF.includes(ans))continue;const sc=A.filter(a=>FF.includes(a.replace(/^the /,''))).length;if(!best||sc>best.sc)best={w,F,FF,sc}}
 if(!best||best.sc<2)return null;const R=['sıfat','-den daha (comparative)','en … (superlative)'],hl=rowsOf(best.FF,ans),pm=pick&&pick!==x.ans?low(pick).replace(/^the /,''):'',pk=pm?rowsOf(best.FF,pm):[];
 return{tb:{h:['biçim',best.w],rows:R.map((r,i)=>[r,best.F[i]]),hr:hl,pr:pk},word:best.w,ok:hl.length?`${x.ans}: ${R[hl[0]]}`:'',bad:pk.length?`${pick}: ${R[pk[0]]}`:'',nt:CIRR[best.w]?`${best.w} düzensizdir.`:''}}
// ---------------- seçim ----------------
const DV=new Set(['konj','modalv','trenn','perf','dpass','konj2','konj2v','wo','dagr','dperf']),DD=new Set(['art','poss','kasus','gen','adj','neg','pron','indef','dart','dkas','rels','nadjp','dakk','temp','vprep','ndekl','wechsel','lokal']);
const EV=new Set(['pres','tense','pass','part','rep','cond','agr','quest','ger','would','pas','ing','inf','mod','modal']);
function focus(x,l,pick,tp){try{if(!x||!x.ans)return null;tp=tp||String(x.tp||'').replace(/^L-/,'');let f=null;
 if(l==='de'){if(DV.has(tp))f=deVerb(x,pick);else if(DD.has(tp))f=deDecl(x,pick);else f=deDecl(x,pick)}
 else if(l==='en'){if(tp==='pron')f=enPron(x,pick);else if(tp==='comp')f=enComp(x,pick);else if(EV.has(tp)&&!/^(modal|mod)$/.test(tp))f=enVerb(x,pick)}
 return f}catch(_){return null}}
// ---------------- renkli kalıp (formül) ----------------
// "so + sıfat, such + (sıfat) + isim; too + sıfat" → her kalıp ayrı satır. Yazıdaki "+" zinciri renkli baloncuk olur (kalıp kelimesi vurgu renginde,
// Türkçe dilbilgisi parçası turuncu, parantezli kısım kesikli); çevresindeki açıklama düz yazı kalır, hiçbir kelime düşmez. Sorunun kalıbı yeşil, yanında cümlesi.
const PART=/^(sıfat|sıfatı|isim|ismi|fiil|fiili|mastar|özne|nesne|cümle|zamir|hâl|hâlle|hâli|yalın|çekimli|kişi|yer|zaman|zamandır|edat|zarf|saat|gün|ay|tekil|çoğul|sayı|geçmiş|şimdiki|Partizip|II|I|Akk\.?|Dat\.?|Dativ|Akkusativ|Genitiv|Nominativ|-ing|-er|-ste|-sten|V[123]|[123]\.|yan|kök|ek|soru|olumsuz|present|past|infinitive|gerund|…|\.\.\.)$/i;
const TRW=/[çğış]/i,TRSTOP=new Set(['ile','ve','ya','da','de','olan','o','bu','için','gibi','iş','işi','olay','ister','gelir','alır','sonra','önce','ya da','ki','en','çok','her','hem','ama','veya','yani','kalıp','kalıbı','biçim','olur','demek']);
const strip=w=>w.replace(/^[(“"']+|[)”"',.;:]+$/g,'');
function isG(w){if(/^[123]\.$/.test(w))return true;const c=strip(w);if(!c)return false;if(c==='/'||PART.test(c))return true;if(TRSTOP.has(c.toLowerCase())||TRW.test(c)&&!PART.test(c)||/^(fiil|isim|sıfat|özne|nesne|cümle|mastar|zamir|kip)\p{L}+$/iu.test(c))return false;return/^[\p{L}'’\-]+$/u.test(c)&&c.length<=12}
function takeR(t){const w=t.split(' ');let i=w.length,n=0;while(i>0){const x=w[i-1];if(!x){i--;continue}if(/[:,.;]$/.test(x)&&!/^[123]\.$/.test(x))break;if(/^\(/.test(x)&&!/\)/.test(x))break;if(x==='da'&&w[i-2]==='ya'&&n>0&&w[i-3]&&isG(w[i-3])){i-=2;continue}if(/\)$/.test(x)){let j=i-1;while(j>0&&!/^\(/.test(w[j]))j--;if(/^\(/.test(w[j])){i=j;n++;continue}}if((!isG(x)&&n>0)||n>=3)break;if(x!=='/')n++;i--}return[w.slice(0,i).join(' '),w.slice(i).join(' ')]}
function takeL(t){const w=t.split(' ');let i=0,n=0;while(i<w.length){const x=w[i];if(/^\(/.test(x)&&n>0)break;if(/^\(/.test(x)){let j=i;while(j<w.length-1&&!/\)[,.;:]?$/.test(w[j]))j++;if(n===0||/\)$/.test(w[j])){i=j+1;n++;if(/[,.;:]$/.test(w[j]))break;continue}}if(!isG(x)||n>=3)break;if(x!=='/')n++;i++;if(/[,.;:]$/.test(x)&&!/^[123]\.$/.test(x))break}return[w.slice(0,i).join(' '),w.slice(i).join(' ')]}
function chip(t,A){const p=t.match(/^(.*?)([,.;:]*)$/),core=p[1],tail=p[2],opt=/^\(.*\)$/.test(core),c=opt?core.slice(1,-1):core,ws=c.split(/\s+/),cls=ws.every(w=>w==='/'||PART.test(w)||PART.test(strip(w)))?'pt':'kw';
 const on=!!A&&c.toLowerCase().split(/\s*\/\s*|\s+/).some(w=>w===A);return{h:`<span class="grl-${cls}${opt?' opt':''}${on?' on':''}">${esc(c)}</span>${esc(tail)}`,on}}
function line(seg,A){const P=seg.split(/\s\+\s/);if(P.length<2)return{h:`<span class="grl-fd">${esc(seg)}</span>`,on:false,fx:false};
 let out='',on=false,chain=[];const flush=()=>{if(!chain.length)return;const cs=chain.map(t=>chip(t,A));on=on||cs.some(c=>c.on);out+=`<span class="grl-fx">${cs.map(c=>c.h).join('<i>+</i>')}</span>`;chain=[]};
 const [pre0,first]=takeR(P[0]);if(pre0)out+=`<span class="grl-fd">${esc(pre0)} </span>`;chain.push(first||P[0]);
 for(let k=1;k<P.length;k++){const last=k===P.length-1,[l,r]=takeL(P[k]);if(!l){flush();out+=`<span class="grl-fd"> + ${esc(P[k])}</span>`;continue}
  if(!r){chain.push(l);continue}
  if(last){chain.push(l);flush();out+=`<span class="grl-fd"> ${esc(r)}</span>`;continue}
  chain.push(l);flush();const [mid,nx]=takeR(r);out+=mid?`<span class="grl-fd"> ${esc(mid)} </span>`:' ';chain.push(nx||r)}
 flush();return{h:out,on,fx:true}}
function split0(s,re){const o=[];let d=0,st=0;for(let i=0;i<s.length;i++){const ch=s[i];if(ch==='(')d++;else if(ch===')')d=Math.max(0,d-1);else if(!d){re.lastIndex=i;const m=re.exec(s);if(m&&m.index===i){o.push(s.slice(st,i));st=i+m[0].length;i=st-1}}}o.push(s.slice(st));return o.filter(Boolean)}
function formula(text,l,ans,sent){let s=String(text||'').trim().replace(/\([^()]*\)/g,m=>m.replace(/\s\+\s/g,' \uFF0B '));if(!/\s\+\s/.test(s))return'';const A=low(words(ans).length===1?ans:'');
 const segs=split0(s,/;\s+/y).flatMap(p=>{const cs=split0(p,/,\s+/y);return cs.length>1&&cs.every(c=>/\s\+\s/.test(c))?cs:[p]});
 const L=segs.map(g=>line(g,A));const k=L.findIndex(z=>z.on);
 return`<div class="grl-fm">${L.map((z,i)=>`<div class="grl-fl${i===k?' on':''}">${z.h}${i===k&&sent?`<span class="grl-fe">${sent}</span>`:''}</div>`).join('')}</div>`.replace(/\uFF0B/g,'+')}
// soru cümlesi (cevap renkli); uzunsa cevabın çevresinden kısaltılır
function sentence(x,cut){const pre=String(x.pre||''),post=String(x.post||''),A=`<b class="grl-a">${esc(x.ans)}</b>`;if(!cut)return esc(pre)+A+esc(post);
 const pw=pre.split(/\s+/).filter(Boolean),qw=post.split(/\s+/).filter(Boolean),L=pw.length>6?'… '+pw.slice(-6).join(' '):pre.trim(),R=qw.length>7?qw.slice(0,7).join(' ')+' …':post.trim();return esc(L)+(L?' ':'')+A+(R&&!/^[.,!?;:]/.test(R)?' ':'')+esc(R)}
window.lxGrFocus=focus;window.lxGrFormula=formula;window.lxGrSentence=sentence;window.lxDeConj=dePres;window.lxEnForms=enForms;
})();
