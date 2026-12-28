// v1167 (kılavuz G16; Pilot 28.12 23:04: "sağ yukarıda der Schlüssel gibi bir baloncuk içinde yazılırsa artikel daha kalıcı olur"):
// Gramer cevabından sonra sorunun kilit kelimesi sağ üstte küçük balonda durur.
//  isim (Almanca): der Schlüssel · çoğulda das Kind → die Kinder      fiil: schreiben · schrieb · hat geschrieben / write · wrote · written
// Kural: emin olunamayan yerde balon HİÇ çıkmaz (artikel tablosu ile cümledeki belirleyici çelişirse, isim bulunamazsa, fiil listede yoksa).
(()=>{
const NT=new Set('art kasus adj gen neg poss L-dkas L-dart wechsel ndekl indef lokal'.split(' ')),
 VT={de:new Set('perf dpass konj2v trenn konj L-dperf L-dagr praet plusq perfge passmod'.split(' ')),en:new Set('tense pass rep cond modal part L-pas L-mod L-agr'.split(' '))};
/* tabloda iki cinsi yazan ya da hiç olmayan yaygın isimler */
const FIX={Tag:'der',Bus:'der',Tee:'der',Kaffee:'der',Geschwister:'die*',Ferien:'die*',Eltern:'die*',Leute:'die*','E-Mail':'die',Urlaub:'der',Käse:'der',Joghurt:'der',Moment:'der',Teil:'der',Hut:'der',Band:'',Wetter:'das'};
const DET=/^(?:(d)(?:er|ie|as|en|em|es)|(?:k?ein|mein|dein|sein|ihr|unser|euer|eur|dies|jed|jen|welch)(?:e|en|em|er|es)?)$/;
const map=()=>typeof LX_ART!=='undefined'&&LX_ART.de&&LX_ART.de.m||null;
const get=n=>{if(n in FIX)return FIX[n];const m=map();return m&&m.get(n)||''};
/* belirleyicinin izin verdiği cins ve sayı; p = çoğul olabilir, g = Genitiv (isim -s almış olabilir) */
function allow(d){if(!d)return null;d=d.toLowerCase();if(!DET.test(d))return null;
 if(d==='der')return{s:['der','die'],p:1};if(d==='die')return{s:['die'],p:1};if(d==='das')return{s:['das']};if(d==='den')return{s:['der'],p:1};if(d==='dem')return{s:['der','das']};if(d==='des')return{s:['der','das'],g:1};
 if(/em$/.test(d))return{s:['der','das']};if(/es$/.test(d))return{s:['der','das'],g:1};if(/en$/.test(d))return{s:['der'],p:!/^ein/.test(d)};
 if(/^(?:dies|jed|jen|welch)er$/.test(d))return{s:['der','die'],p:1};if(/(?:ein|ihr|unser|eur)er$/.test(d))return{s:['die'],p:!/^einer/.test(d)};if(/e$/.test(d))return{s:['die'],p:!/^eine$/.test(d)};return{s:['der','das']}}
const AU=s=>{const i=Math.max(s.lastIndexOf('ä'),s.lastIndexOf('ö'),s.lastIndexOf('ü'),s.lastIndexOf('Ä'),s.lastIndexOf('Ö'),s.lastIndexOf('Ü'));return i<0?s:s.slice(0,i)+({ä:'a',ö:'o',ü:'u',Ä:'A',Ö:'O',Ü:'U'})[s[i]]+s.slice(i+1)};
/* çoğul biçimin tekili: tabloda tek cinsi olan TEK aday varsa */
function sing(pl){if(['Eltern','Ferien','Leute','Geschwister'].includes(pl))return null;const c=new Set();for(const e of['nen','en','er','e','n','s'])if(pl.endsWith(e)&&pl.length-e.length>1){const b=pl.slice(0,-e.length);for(const x of[b,AU(b)]){const a=get(x);if(/^(der|die|das)$/.test(a))c.add(a+' '+x)}}
 return c.size===1?[...c][0]:null}
function noun(x){const a=String(x.ans||'').trim();let N='',det='',gn=false;if(/,\s*$/.test(x.pre||''))return null;/* virgülden sonra der/die/das ilgi zamiri olabilir */
 if(/^[A-ZÄÖÜ][\wäöüß-]+$/.test(a)&&x.tp==='gen'&&x.pre.trim()){N=a;det=(/(\S+)\s*$/.exec(x.pre)||[])[1]||'';if(!DET.test(det.toLowerCase()))return null;gn=/^(?:des|\w+es)$/.test(det)}
 else{const m=/^((?:\s+[a-zäöüß]+(?:e|en|er|es|em)){0,3})\s+([A-ZÄÖÜ][a-zäöüß]+(?:-[A-ZÄÖÜ][a-zäöüß]+)?)(?![\wäöüß-])/.exec(x.post||'');if(!m)return null;N=m[2];
  const la=a.toLowerCase();if(DET.test(la))det=la;else if(x.tp==='adj'&&/^[a-zäöüß]+(?:e|en|er|es|em)$/.test(la)){const p=(/(\S+)\s*$/.exec(x.pre)||[])[1]||'';det=DET.test(p.toLowerCase())?p.toLowerCase():''}else return null}
 if(/^(Sie|Ihnen|Ihr)$/.test(N))return null;
 const A=allow(det),ex=String(x.ex||''),say=s=>({eril:'der',dişil:'die',nötr:'das'})[(new RegExp('(?:'+s+'\\S*|^\\S+)\\s(eril|dişil|nötr)').exec(ex)||[])[1]]||'';
 const one=(n,t)=>{let g=(get(n)||'');if(!g||/\*/.test(g)&&!/^(der|die|das)$/.test(g))return null;let o=g.split('/');if(A)o=o.filter(z=>A.s.includes(z));const y=say(n);if(y&&o.includes(y))o=[y];return o.length===1?{a:o[0],n,t}:null};
 /* Genitiv: des Autos → das Auto */if(A&&A.g||gn){for(const e of['es','s','en','n','']){if(e&&!N.endsWith(e))continue;const n=e?N.slice(0,-e.length):N;if(n.length<2)continue;const r=one(n);if(r)return r}if(!A||!A.g)return null;return null}
 const plural=/çoğul/i.test(ex),pl=n=>get(n)==='die*'?n:'';
 if(!plural){const r=one(N);if(r)return r}
 if(!A||A.p){const P=pl(N)||(/n$/.test(N)&&(plural||/n$/.test(det))?pl(N.slice(0,-1)):'');if(P){const s=sing(P);return{a:'die',n:P,s,p:1}}
  if(plural&&/^(der|die|das)$/.test(get(N)))return{a:'die',n:N,s:get(N)+' '+N,p:1}}
 return null}
/* Almanca güçlü fiiller: mastar geçmiş 3. hâl (s = sein alır) */
const V={de:`gehen ging gegangen s|kommen kam gekommen s|fahren fuhr gefahren s|laufen lief gelaufen s|fliegen flog geflogen s|bleiben blieb geblieben s|sterben starb gestorben s|fallen fiel gefallen s|wachsen wuchs gewachsen s|springen sprang gesprungen s|schwimmen schwamm geschwommen s|steigen stieg gestiegen s|einschlafen schlief… ein eingeschlafen s|aufstehen stand… auf aufgestanden s|umziehen zog… um umgezogen s|geschehen geschah geschehen s|sehen sah gesehen|lesen las gelesen|geben gab gegeben|nehmen nahm genommen|essen aß gegessen|trinken trank getrunken|sprechen sprach gesprochen|schreiben schrieb geschrieben|finden fand gefunden|helfen half geholfen|treffen traf getroffen|schlafen schlief geschlafen|stehen stand gestanden|sitzen saß gesessen|liegen lag gelegen|denken dachte gedacht|bringen brachte gebracht|kennen kannte gekannt|nennen nannte genannt|wissen wusste gewusst|rufen rief gerufen|halten hielt gehalten|lassen ließ gelassen|fangen fing gefangen|tragen trug getragen|waschen wusch gewaschen|schneiden schnitt geschnitten|schließen schloss geschlossen|werfen warf geworfen|ziehen zog gezogen|bieten bot geboten|singen sang gesungen|brechen brach gebrochen|bitten bat gebeten|laden lud geladen|beginnen begann begonnen|gewinnen gewann gewonnen|verlieren verlor verloren|vergessen vergaß vergessen|verstehen verstand verstanden|bekommen bekam bekommen|gefallen gefiel gefallen|empfehlen empfahl empfohlen|entscheiden entschied entschieden|erfinden erfand erfunden|unterschreiben unterschrieb unterschrieben|verschwinden verschwand verschwunden s|stehlen stahl gestohlen|tun tat getan`,
 en:`go went gone|see saw seen|come came come|become became become|run ran run|take took taken|know knew known|give gave given|find found found|think thought thought|tell told told|leave left left|feel felt felt|bring brought brought|begin began begun|keep kept kept|hold held held|write wrote written|stand stood stood|hear heard heard|mean meant meant|meet met met|pay paid paid|sit sat sat|speak spoke spoken|lead led led|grow grew grown|lose lost lost|fall fell fallen|send sent sent|build built built|understand understood understood|draw drew drawn|break broke broken|spend spent spent|rise rose risen|drive drove driven|buy bought bought|wear wore worn|choose chose chosen|throw threw thrown|catch caught caught|win won won|forget forgot forgotten|sell sold sold|fight fought fought|eat ate eaten|teach taught taught|hide hid hidden|ride rode ridden|bite bit bitten|fly flew flown|drink drank drunk|swim swam swum|sing sang sung|ring rang rung|steal stole stolen|freeze froze frozen|wake woke woken|tear tore torn|make made made|say said said|get got got|shoot shot shot|sleep slept slept|shake shook shaken|show showed shown|hang hung hung|deal dealt dealt`};
const _v={};const verbs=l=>{if(_v[l])return _v[l];const F={};for(const r of V[l].split('|')){let p=r.split(' '),s=0;if(p[p.length-1]==='s'&&l==='de'){s=1;p.pop()}const pp=p.pop(),b=p.shift(),o={b,past:p.join(' ').replace('…',' …'),pp,s};(F[pp]=F[pp]||[]).push(o);if(l==='en')(F[o.past]=F[o.past]||[]).push(o)}return _v[l]=F};
const PRE='zurück weiter vorbei zusammen heraus herein statt teil auf aus ein mit vor weg her hin los nach fern fest an ab um zu bei'.split(' ');
function verb(x,l){const S=(x.pre+' '+x.ans+' '+x.post).toLowerCase().replace(/[.,;:!?…“”"]/g,' ').split(/\s+/).filter(Boolean),F=verbs(l),A=x.ans.toLowerCase().split(/\s+/);
 if(l==='en'){for(const t of A.slice().reverse()){const L=F[t];if(L&&L.length&&new Set(L.map(o=>o.b)).size===1){const o=L[0];return{v:[o.b,o.past,o.pp],b:o.b}}}return null}
 const aux=S.some(t=>/^(ist|bin|bist|sind|seid|war|waren|warst|wäre|wären|wärst|wärest)$/.test(t)),hab=S.some(t=>/^(hat|habe|hast|haben|habt|hatte|hatten|hattest|hätte|hätten|hättest)$/.test(t));
 const own=A.some(t=>F[t]||PRE.some(p=>t.startsWith(p)&&F[t.slice(p.length)]));/* cevap fiilin kendisi değilse (hätte, wurde) cümlede tek fiil olmalı */if(!own&&(aux&&hab||S.some(t=>/^(?:\p{L}*ge\p{L}{2,}t|\p{L}+iert)$/u.test(t)&&!F[t])))return null;
 for(const t of own?A:S.slice().reverse()){let o=(F[t]||[])[0],pr='';if(!o)for(const p of PRE)if(t.startsWith(p)&&F[t.slice(p.length)]){o=F[t.slice(p.length)][0];pr=p;break}
  if(!o)continue;/* gefallen: hem fallen hem gefallen */if(t==='gefallen'&&!pr)o=aux&&!hab?o:F.gefallen.find(z=>z.b==='gefallen');
  /* yardımcı fiil yalnız kesinse yazılır (edilgende yazılmaz) */const only=aux!==hab,w=o.s?(only&&hab?'':'ist '):only&&hab?'hat ':only&&aux&&pr&&!/^(?:werden|worden|wurde\w*|wird)$/m.test(S.join('\n'))?'ist ':'';return{v:[pr+o.b,o.past+(pr?' … '+pr:''),w+pr+o.pp].map(z=>z.replace('… …','…')),b:pr+o.b}}
 return null}
window.lxGrKey=(x,l)=>{try{const tp=String(x.tp||'');if(l==='de'&&NT.has(tp))return noun(x);if(VT[l]&&VT[l].has(tp))return verb(x,l)}catch(_){}return null};
window.lxGrKeyHtml=k=>!k?'':k.v?`<span class="gk-v">${k.v.map(t=>`<b>${esc(t)}</b>`).join('<i>·</i>')}</span>`:`${k.s?`<small class="gk-s"><em class="g-${k.s.slice(0,3)}">${k.s.slice(0,3)}</em> ${esc(k.s.slice(4))} <i>→</i></small> `:''}<span class="gk-n"><em class="g-${k.p?'pl':k.a}">${k.a}</em> <b>${esc(k.n)}</b></span>${k.p&&!k.s?'<small>(çoğul)</small>':''}`;
/* cevap verilince: yer varsa sağ üstte; cümleye değecekse hiç gösterilmez. Hiçbir şeyi kaydırmaz (yüzer) */
window.lxGrBalon=(x,l)=>{const put=()=>{try{const sm=document.querySelector('#p .sm');if(!sm||!q||q.cur!==x||!q.done||sm.querySelector('.gr-key'))return;const h=lxGrKeyHtml(lxGrKey(x,l));if(!h)return;const b=document.createElement('div');b.className='gr-key';b.setAttribute('role','note');b.innerHTML=h;const bd=sm.querySelector('.sm-body');if(!bd)return;sm.appendChild(b);
  const s=sm.getBoundingClientRect(),y=bd.getBoundingClientRect(),z=sm.querySelector('.sm-sent').getBoundingClientRect(),h2=b.offsetHeight+10/* kuyruk */;const room=z.top-y.top;if(room<h2+8){b.remove();return}b.style.top=Math.round(y.top-s.top+Math.min(14,(room-h2)/2))+'px'}catch(_){}};
 if(l==='de'&&typeof lxArtLoad==='function'&&!map())lxArtLoad('de').then(put);else put()};
})();
