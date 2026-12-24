// LingQ tarzı kelime kartı: 1–5 seviye, ücretsiz sözlük ve çeviri, sözlük bağlantıları.
// Depoda olmayan çekimli biçim (talkers, meetings…) kökü depodaysa kökün rengini alır (noktalı alt çizgi = türev, kökten geliyor)
let infC=new Map(),infV=-1;const INF_NO=new Set('news means glasses goods customs manners arms works spirits savings species series physics politics economics mathematics thanks clothes premises quarters headquarters remains surroundings lodgings outskirts belongings riches odds'.split(' '));
function inferRoot(k){if(infV!==DV){infC=new Map();infV=DV}if(infC.has(k))return infC.get(k);let r=null;try{const l=k.slice(0,2),t=k.slice(3);if(t.length>=4&&!/\s/.test(t)){const lk=findLemma(l,t);const b=lk&&lk!==k&&D.words[lk];if(b&&!b.of&&(b.s==1||b.s==2)&&lk.slice(3).length>=4&&!INF_NO.has(t))r=b}}catch(e){}infC.set(k,r);return r}
function wcls(k){let w=D.words[k]||D.words[nkey(k)];if(!w){const r=inferRoot(k);return r?(r.s==2?'s2':'s1 l'+(r.lv||1))+' inf':'s0'}if(w.s!=3)w=lvW(w);return w.s==1?'s1 l'+(w.lv||1):'s'+w.s}
function pickVoice(lg){try{const vs=speechSynthesis.getVoices(),p=lg.toLowerCase().replace('_','-'),base=p.slice(0,2),key=base==='de'?'de':'en',chosen=typeof D!=='undefined'&&D.rvoice&&D.rvoice[key],norm=v=>(v.lang||'').toLowerCase().replace('_','-'),allowed=base==='en'?vs.filter(v=>['en-us','en-gb'].includes(norm(v))):base==='de'?vs.filter(v=>['de-de','de-at'].includes(norm(v))):vs.filter(v=>norm(v).startsWith(base)),exact=allowed.filter(v=>norm(v)===p),preferred=chosen&&vs.find(v=>v.voiceURI===chosen||v.name===chosen),preferredAllowed=preferred&&allowed.some(v=>v===preferred);return (preferredAllowed&&preferred)||exact.find(v=>/natural|neural|premium|enhanced/i.test(v.name))||exact.find(v=>!v.localService)||exact.find(v=>v.default)||exact[0]||allowed.find(v=>/natural|neural|premium|enhanced/i.test(v.name))||allowed.find(v=>!v.localService)||allowed.find(v=>v.default)||allowed[0]||null}catch(e){return null}}
try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices()}catch(e){}
// Android Chrome: cancel() hemen ardından speak() gelirse yeni okuma yutulabiliyor; bu yüzden kısa bekleme var.
function speak(t,l,rate,cb){if(typeof lxSpeakClean==='function')t=lxSpeakClean(t);if(!t)return;try{const ss=speechSynthesis,lg=!l?'en-US':lxLangIs(l)?lxLangTts(l):l,go=()=>{let tried=0;const say=useV=>{const u=new SpeechSynthesisUtterance(t);u.lang=lg;u.rate=rate||1;const v=useV?pickVoice(lg):null;if(v){u.voice=v;u.lang=v.lang||lg}
  u.onstart=()=>{if(cb)cb({ok:1,voice:v&&v.name||''})};
  u.onerror=e=>{const c=e&&e.error||'?';if(c==='interrupted'||c==='canceled')return;if(useV&&v&&!tried){tried=1;if(cb)cb({retry:1,err:c,voice:v.name});setTimeout(()=>{rate=1;say(false)},150);return}if(cb)cb({err:c});else toast('Telefon sesi çalınamadı ('+c+' · '+(u.lang||lg)+(v?' · '+v.name:'')+')')};
  ss.resume();ss.speak(u)};say(true)};
 if(ss.speaking||ss.pending){ss.cancel();setTimeout(go,350)}else go()}catch(e){toast('Bu cihazda sesli okuma yok')}}
async function getJ(u,ms){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms||8000);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw new Error(r.status);return await r.json()}finally{clearTimeout(t)}}
const clean=s=>String(s||'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();
// v414: İngilizce KISALTMALAR (I'll, you're, they've, don't…): çeviri servisleri "I'll"u "ill" (hasta) sanıyordu. Anlam artık yardımcı fiil tablosundan gelir.
const CT_P={i:['ben','ben'],you:['sen/siz','sen/siz'],he:['o','o'],she:['o','o'],it:['o','o'],we:['biz','biz'],they:['onlar','onlar'],who:['kim','kim'],that:['bu/şu','o'],there:['orada','orada'],this:['bu','bu'],what:['ne','ne'],here:['burada','burada'],where:['nerede','nerede'],how:['nasıl','nasıl']};
const CT_LL={i:'-eceğim/-acağım',you:'-eceksin/-acaksın',we:'-eceğiz/-acağız',they:'-ecekler/-acaklar'};
const CT_RE={you:'-sin/-siniz',we:'-iz',they:'-ler/-lar'};
const CT_NT={do:['do not','-mam/-mıyorum/-maz','yapmaz'],does:['does not','-maz/-mez','yapmaz'],did:['did not','-medi/-madı','yapmadı'],is:['is not','değil','değil'],are:['are not','değil','değil'],was:['was not','değildi','değildi'],were:['were not','değildiler','değildi'],have:['have not','-memiş/-mamış','-memiş'],has:['has not','-memiş/-mamış','-memiş'],had:['had not','-memişti/-mamıştı','-memişti'],can:['cannot','-emez/-amaz','-emez'],will:['will not','-meyecek/-mayacak','-meyecek'],would:['would not','-mezdi/-mazdı','-mezdi'],could:['could not','-emezdi/-amazdı','-emezdi'],should:['should not','-memeli/-mamalı','-memeli'],must:['must not','-memeli/-mamalı','-memeli'],need:['need not','gerekmez','gerekmez'],might:['might not','-meyebilir','-meyebilir'],shall:['shall not','-meyeceğim','-meyecek'],ai:['is/are not','değil','değil']};
// v909 (Pilot: "IT burada kısaltma"): BÜYÜK HARFLİ KISALTMA. '!' = küçük harflisi başka bir kelimedir (IT/it, US/us) → sözlükte AYRI kart: "IT (information technology)".
// Yeni dil = yeni satır. Biçim: KISALTMA=Türkçe|açılım
const LX_ACR_SRC={
 en:"!IT=bilişim teknolojileri|information technology;!US=ABD, Amerika Birleşik Devletleri|United States;!WHO=Dünya Sağlık Örgütü|World Health Organization;!AIDS=AIDS hastalığı|acquired immune deficiency syndrome;!PIN=PIN kodu, şifre|personal identification number;!RAM=bellek, RAM|random access memory;!LED=LED ışık|light-emitting diode;!CAT=bilgisayarlı tomografi|computerized axial tomography;!PA=kişisel asistan|personal assistant;!MA=yüksek lisans derecesi|Master of Arts;!AM=öğleden önce|ante meridiem;!ID=kimlik|identification;!PE=beden eğitimi|physical education;!ER=acil servis|emergency room;USA=ABD, Amerika Birleşik Devletleri|United States of America;UK=Birleşik Krallık|United Kingdom;EU=Avrupa Birliği|European Union;UN=Birleşmiş Milletler|United Nations;NATO=NATO|North Atlantic Treaty Organization;AI=yapay zekâ|artificial intelligence;PC=bilgisayar|personal computer;TV=televizyon|television;CV=özgeçmiş|curriculum vitae;HR=insan kaynakları|human resources;PR=halkla ilişkiler|public relations;CEO=genel müdür|chief executive officer;PM=öğleden sonra|post meridiem;VIP=çok önemli kişi|very important person;DIY=kendin yap|do it yourself;FAQ=sık sorulan sorular|frequently asked questions;ATM=bankamatik|automated teller machine;GPS=küresel konumlama sistemi|Global Positioning System;UFO=uçan daire|unidentified flying object;ASAP=en kısa sürede|as soon as possible;ETA=tahmini varış zamanı|estimated time of arrival;FYI=bilgin olsun|for your information;GDP=gayrisafi yurt içi hasıla|gross domestic product;VAT=KDV|value-added tax;NGO=sivil toplum kuruluşu|non-governmental organization;GP=aile hekimi|general practitioner;ICU=yoğun bakım|intensive care unit;AC=klima|air conditioning;MP=milletvekili|Member of Parliament;DNA=DNA|deoxyribonucleic acid;BBC=BBC yayın kurumu|British Broadcasting Corporation;NASA=NASA|National Aeronautics and Space Administration;FBI=FBI|Federal Bureau of Investigation;CIA=CIA|Central Intelligence Agency;ATC=hava trafik kontrolü|air traffic control;IFR=aletli uçuş kuralları|instrument flight rules;VFR=görerek uçuş kuralları|visual flight rules",
 de:"IT=bilişim teknolojileri|Informationstechnik;EDV=elektronik bilgi işlem|elektronische Datenverarbeitung;EU=Avrupa Birliği|Europäische Union;USA=ABD|Vereinigte Staaten von Amerika;UNO=Birleşmiş Milletler|Vereinte Nationen;NATO=NATO|Nordatlantikpakt;KI=yapay zekâ|künstliche Intelligenz;LKW=kamyon|Lastkraftwagen;PKW=otomobil|Personenkraftwagen;WG=ortak ev|Wohngemeinschaft;AG=anonim şirket|Aktiengesellschaft;BRD=Federal Almanya|Bundesrepublik Deutschland;DDR=Doğu Almanya|Deutsche Demokratische Republik;ICE=hızlı tren|Intercity-Express;DB=Alman Demiryolları|Deutsche Bahn;PLZ=posta kodu|Postleitzahl;ZDF=ZDF kanalı|Zweites Deutsches Fernsehen;ARD=ARD kanalı|öffentlich-rechtlicher Sender;CDU=Hristiyan Demokrat Birlik|Christlich Demokratische Union;SPD=Sosyal Demokrat Parti|Sozialdemokratische Partei Deutschlands;TÜV=araç muayenesi|Technischer Überwachungsverein;BIP=gayrisafi yurt içi hasıla|Bruttoinlandsprodukt;PC=bilgisayar|Personal Computer;TV=televizyon|Fernsehen",
 ru:"США=ABD|Соединённые Штаты Америки;ЕС=Avrupa Birliği|Европейский союз;ООН=Birleşmiş Milletler|Организация Объединённых Наций;РФ=Rusya Federasyonu|Российская Федерация;СССР=Sovyetler Birliği|Союз Советских Социалистических Республик;НАТО=NATO|Североатлантический альянс;СМИ=basın yayın, medya|средства массовой информации;МИД=Dışişleri Bakanlığı|Министерство иностранных дел;МВД=İçişleri Bakanlığı|Министерство внутренних дел;ИИ=yapay zekâ|искусственный интеллект;НДС=KDV|налог на добавленную стоимость;ВВП=gayrisafi yurt içi hasıla|валовой внутренний продукт;МГУ=Moskova Devlet Üniversitesi|Московский государственный университет;ТВ=televizyon|телевидение;ИТ=bilişim teknolojileri|информационные технологии"};
const _acrM={},_acrW={};
function lxAcrMap(l){if(_acrM[l])return _acrM[l];const m=new Map(),q=_acrW[l]=new Map();for(const e of String(LX_ACR_SRC[l]||'').split(';')){const r=e.match(/^(!?)([^=]+)=([^|]+)\|(.+)$/);if(!r)continue;const o={t:r[2],tr:r[3],ex:r[4],w:r[1]?r[2]+' ('+r[4]+')':r[2],clash:!!r[1]};m.set(r[2],o);q.set(o.w.toLowerCase(),o)}return _acrM[l]=m}
// t metindeki yazım, st cümle: cümlenin tamamı büyük harfliyse (başlık, bağırma) kısaltma sayılmaz
window.lxAcr=function(l,t,st){t=String(t||'').trim();if(t.length<2||t.length>5||t!==t.toUpperCase())return null;const o=lxAcrMap(l).get(t);if(!o)return null;return st==null||/\p{Ll}/u.test(String(st))?o:null};
window.lxAcrOf=function(l,w){lxAcrMap(l);const o=_acrW[l].get(String(w||'').trim().toLowerCase());return o&&(o.clash||String(w).trim()===o.t)?o:null};
function lxContr(text){const t=String(text||'').trim().replace(/[’`]/g,"'");if(!/^[A-Za-z]+'[A-Za-z]{1,2}$/.test(t))return null;const lw=t.toLowerCase();
 let m=lw.match(/^([a-z]+)n't$/);if(m||lw==="can't"||lw==="won't"||lw==="shan't"||lw==="ain't"){const st=lw==="can't"?'can':lw==="won't"?'will':lw==="shan't"?'shall':lw==="ain't"?'ai':m[1];const e=CT_NT[st];if(!e)return null;return{en:e[0],tr:[e[1],'olumsuz: '+e[0]],gl:e[2]}}
 m=lw.match(/^([a-z]+)'(ll|re|ve|d|m|s)$/);if(!m)return null;const st=m[1],suf=m[2],P=CT_P[st],pr=P?P[0]:'';const cap=x=>t[0]===t[0].toUpperCase()&&/^[a-z]/.test(x)?x[0].toUpperCase()+x.slice(1):x;
 if(suf==='ll'){const sx=CT_LL[st]||'-ecek/-acak';return{en:cap(st+' will'),tr:[(pr?pr+' ':'')+sx,'gelecek zaman: '+cap(st+' will')],gl:sx.split('/')[0]}}
 if(suf==='re'){if(!P&&!/^(who|what|where|how|there|here|these|those|they|we|you)$/.test(st))return null;const sx=CT_RE[st]||'-dir/-lar';return{en:cap(st+' are'),tr:[(pr?pr+' ':'')+sx+' (… olmak)',st+' are'],gl:sx.split('/')[0]}}
 if(suf==='ve'){const md=/^(could|would|should|must|might|may)$/.test(st);if(!P&&!md&&!/^(who|what|where|how|there|these|those|they|we|you|i)$/.test(st))return null;if(md){const x={could:'-ebilirdi',would:'-erdi/-ardı',should:'-meliydi',must:'-mış olmalı',might:'-miş olabilir',may:'-miş olabilir'}[st];return{en:st+' have',tr:[x,st+' have'],gl:x.split('/')[0]}}return{en:cap(st+' have'),tr:[(pr?pr+' ':'')+'-miş/-mış (sahip olmak)',st+' have'],gl:'-miş/-mış'}}
 if(suf==='d'){if(!P&&!/^(who|what|where|how|there|these|those|they|we|you|i)$/.test(st))return null;return{en:cap(st+' would/had'),tr:[(pr?pr+' ':'')+'-erdi/-ardı (would)',(pr?pr+' ':'')+'-mıştı (had)'],gl:'-erdi'}}
 if(suf==='m'){if(st!=='i')return null;return{en:"I am",tr:['ben -im/-ım (… olmak)','I am'],gl:'-im'}}
 if(suf==='s'){if(st==='let')return{en:'let us',tr:['-elim/-alım','let us'],gl:'-elim'};if(!P||st==='i'||st==='you'||st==='we'||st==='they')return null;return{en:cap(st+' is/has'),tr:[(pr?pr+' ':'')+'-dir (… olmak)',(pr?pr+' ':'')+'-miş (has)'],gl:'-dir'}}
 return null}
window.lxContr=lxContr;
// Veride önceden yanlış çevrilmiş kısaltmalar (ör. I'll = "hasta, kötü"): eski değer trOld'a taşınır, silinmez
window.lxFixContractions=function(){let n=0;for(const k of Object.keys(D.words||{})){if(k.slice(0,3)!=='en:')continue;const w=D.words[k],c=w&&lxContr(k.slice(3));if(!c||!w||!w.tr||w.of)continue;const nt=c.tr.join(', ');if(w.tr===nt)continue;if(w.trOld==null)w.trOld=w.tr;w.tr=nt;if(!w.en)w.en=c.en;n++}return n};
// v334: ücretsiz çeviri: önce Google (sözlük anlamlarıyla birlikte), olmazsa MyMemory
// v816: çeviri servisi kelimeyi aynen geri veriyorsa ve sözlük karşılığı da yoksa (Rinaldi → Rinaldi) bu özel ad işaretidir. "film, hotel" gibi ortak kelimelerin sözlük karşılığı vardır, işaretlenmez.
let LX_ECHO=null;function lxEchoAll(){if(!LX_ECHO){try{LX_ECHO=JSON.parse(localStorage.getItem('lexora-echo')||'{}')||{}}catch(e){LX_ECHO={}}}return LX_ECHO}
const lxEchoKey=(l,t)=>l+':'+String(t).replace(/['’]s$/i,'').toLowerCase();
function lxEcho(l,t){return!!lxEchoAll()[lxEchoKey(l,t)]}
function lxEchoSet(l,t){const E=lxEchoAll(),k=lxEchoKey(l,t);if(E[k])return;E[k]=1;const ks=Object.keys(E);if(ks.length>4000)for(const x of ks.slice(0,1000))delete E[x];clearTimeout(window.__lxEt);window.__lxEt=setTimeout(()=>{try{localStorage.setItem('lexora-echo',JSON.stringify(E))}catch(e){}},600)}
const LX_TRL={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'j',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ç',ш:'ş',щ:'ş',ъ:'',ы:'ı',ь:'',э:'e',ю:'yu',я:'ya'};
function lxEchoIs(text,main,l){const a=String(text).trim(),b=String(main||'').trim();if(!a||!b||/\s/.test(a)||a.replace(/[^\p{L}]/gu,'').length<2)return false;if(a.toLowerCase()===b.toLowerCase())return true;
 if(l!=='ru'||!/^\p{Lu}/u.test(a)||!/^\p{Lu}/u.test(b)||/\s/.test(b))return false;const sk=s=>s.toLowerCase().replace(/[aeıioöuüyhw]/g,'').replace(/[cq]/g,'k').replace(/(.)\1+/g,'$1'),x=sk([...a.toLowerCase()].map(c=>LX_TRL[c]??c).join(''));return x.length>1&&x===sk(b)}
// Artikel ya da belirteçten sonra gelen Almanca kelime isimdir, ad değildir (der Podcast)
const LX_DEDET=new Set('der die das den dem des ein eine einen einem einer eines kein keine keinen keinem keiner mein meine meinen meinem meiner dein deine sein seine seinen seinem seiner ihr ihre ihren ihrem ihrer unser unsere unseren dieser diese dieses diesen diesem jeder jede jedes jeden jedem viele viel mehr zum zur im am beim vom ins ans welche welcher welches'.split(' '));
function lxEchoName(p,parts,i,l){if(!lxEcho(l,p)||lxCommonWord(p.toLowerCase(),l))return false;if(!parts._low){const lo=new Set();for(let j=1;j<parts.length;j+=2){const q=parts[j];if(/^\p{Ll}/u.test(q))lo.add(q.toLowerCase())}parts._low=lo}if(parts._low.has(p.toLowerCase()))return false;
 return!(l==='de'&&LX_DEDET.has(String(parts[i-2]||'').toLowerCase()))}
async function gtxTr(text,l){{const o=lxAcrOf(l,text);if(o)return[o.tr]}if(l==='en'){const c=lxContr(text);if(c)return c.tr}const ac=new AbortController(),t=setTimeout(()=>ac.abort(),8000);try{const r=await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&dt=bd&sl='+l+'&tl=tr&q='+encodeURIComponent(text),{signal:ac.signal});if(!r.ok)return[];const j=await r.json(),main=clean(((j[0]||[]).map(x=>x&&x[0]).filter(Boolean).join('')));
  const alt=((Array.isArray(j[1])?j[1]:[]).flatMap(p=>Array.isArray(p&&p[1])?p[1]:[])).map(clean);if(!alt.length&&lxEchoIs(text,main,l))lxEchoSet(l,text);return[...new Set([main,...alt].filter(s=>s&&s.toLowerCase()!==String(text).toLowerCase()).map(s=>s.replace(/[.!?]$/,'')))].slice(0,6)}catch(e){return[]}finally{clearTimeout(t)}}
function aiDownMark(e){if(/credit|quota|billing|prepay|429|exhaust|key|anahtar|permission/i.test((e&&e.message)||''))window._aiDown=Date.now()+600000}
async function toTr(text,l){const g=await gtxTr(text,l);if(g.length)return g;if(/^\p{Lu}/u.test(text)&&lxEcho(l,text))return[];return toTrMM(text,l)}
async function toTrMM(text,l){const j=await getJ('https://api.mymemory.translated.net/get?q='+encodeURIComponent(text)+'&langpair='+l+'|tr');
 const out=[j.responseData&&j.responseData.translatedText,...(j.matches||[]).filter(m=>+m.match>=0.7).map(m=>m.translation)].map(clean).filter(s=>s&&s.toLowerCase()!==text.toLowerCase()&&!/MYMEMORY|QUERY LENGTH/i.test(s));
 return[...new Set(out.map(s=>s.replace(/[.!?]$/,'')))].slice(0,4)}
async function wikt(word,l){for(const q of[...new Set([word,word.toLowerCase(),word[0].toUpperCase()+word.slice(1).toLowerCase()])]){
  try{const j=await getJ('https://en.wiktionary.org/api/rest_v1/page/definition/'+encodeURIComponent(q)),e=j[l];if(e&&e.length)return{q,e:e.slice(0,3).map(x=>({pos:x.partOfSpeech,defs:(x.definitions||[]).map(d=>clean(d.definition)).filter(Boolean).slice(0,3)}))}}catch(x){}}
 return null}
function lemmaOf(r){for(const x of r.e)for(const d of x.defs){const m=d.match(/\b(?:of|form of)\s+([\p{L}’'-]+(?:\s[\p{L}’'-]+)?)\s*$/u);if(m&&/(plural|past|participle|tense|person|singular|comparative|superlative|inflection|form)/i.test(d))return m[1]}return''}
const POS={Noun:'İsim',Verb:'Fiil',Adjective:'Sıfat',Adverb:'Zarf',Phrase:'Öbek',Preposition:'Edat',Pronoun:'Zamir',Conjunction:'Bağlaç',Interjection:'Ünlem'};
function sentenceOf(text,word){const re=new RegExp('(^|[^\\p{L}])'+word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}])','iu');const rx=/[^.!?\n]+[.!?]*/g;let m;while((m=rx.exec(text))!==null){if(re.test(m[0]))return m[0].trim()}return''}
function bold(s,word){const e=esc(s),q=esc(word).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),st=q.length>4?q.replace(/(ies|es|s|ed|ing|e|y)$/i,''):q;const r1=new RegExp('(^|[^\\p{L}])('+q+')(?![\\p{L}])','iu');if(r1.test(e))return e.replace(r1,'$1<b>$2</b>');return e.replace(new RegExp('(^|[^\\p{L}])('+st+'\\p{L}{0,4})(?![\\p{L}])','iu'),'$1<b>$2</b>')}
function dictLinks(word,sent,l){const W=encodeURIComponent(word),S=encodeURIComponent(sent||word);
 const gweb='https://translate.google.com/?sl='+l+'&tl=tr&op=translate&text='+W,G=['Google Çeviri',/Android/i.test(navigator.userAgent)?'intent://#Intent;action=android.intent.action.SEND;type=text/plain;package=com.google.android.apps.translate;S.android.intent.extra.TEXT='+W+';S.browser_fallback_url='+encodeURIComponent(gweb)+';end':gweb],DL=['DeepL','https://www.deepl.com/translator#'+l+'/tr/'+S];
 // v718: dile ve tek kelime / öbek oluşuna göre seçilir. Her satır [ad, adres, ne işe yarar]. Almanca-Türkçe'si olmayan Tureng Almancadan çıkarıldı;
 // tek kelime sözlükleri (Duden, DWDS, Cambridge, Wiktionary) öbekte gösterilmez, yerine örnek cümle / öbek kaynakları gelir.
 const ph=/\s/.test(String(word).trim()),G3=[...G,l.toUpperCase()+' → TR'],DL3=[...DL,'cümle çevirisi'],RN=lxLang(l).rv||'english',RV=['Reverso','https://context.reverso.net/translation/'+RN+'-turkish/'+W,'örnek cümleler'],GB=['Glosbe','https://glosbe.com/'+l+'/tr/'+W,l.toUpperCase()+' → TR'];
 const L=l=='de'?(ph?[G3,DL3,RV,['PONS','https://de.pons.com/%C3%BCbersetzung/deutsch-t%C3%BCrkisch/'+W,'DE → TR'],GB,['Linguee','https://www.linguee.com/german-english/search?query='+W,'DE → EN örnek']]
   :[G3,['PONS','https://de.pons.com/%C3%BCbersetzung/deutsch-t%C3%BCrkisch/'+W,'DE → TR sözlük'],RV,['Duden','https://www.duden.de/suchen/dudenonline/'+W,'Almanca tanım'],['DWDS','https://www.dwds.de/wb/'+W,'tanım + kullanım'],DL3])
  :l=='ru'?(ph?[G3,['Yandex','https://translate.yandex.com/?source_lang=ru&target_lang=tr&text='+W,'RU → TR'],RV,GB,DL3]
   :[G3,['Yandex','https://translate.yandex.com/?source_lang=ru&target_lang=tr&text='+W,'RU → TR'],RV,GB,['Wiktionary','https://ru.wiktionary.org/wiki/'+W,'çekim + tanım'],DL3])
  :l!='en'?[G3,...(lxLang(l).rv?[RV]:[]),GB,...(!ph&&lxLang(l).wk?[['Wiktionary','https://'+lxLang(l).wk+'.wiktionary.org/wiki/'+W,'çekim + tanım']]:[]),DL3]
  :(ph?[G3,['Tureng','https://tureng.com/tr/turkce-ingilizce/'+W,'EN → TR'],RV,GB,['Idioms','https://idioms.thefreedictionary.com/'+W,'deyim açıklaması'],DL3]
   :[G3,['Tureng','https://tureng.com/tr/turkce-ingilizce/'+W,'EN → TR sözlük'],['Cambridge','https://dictionary.cambridge.org/dictionary/english-turkish/'+W,'EN → TR + tanım'],RV,['Oxford','https://www.oxfordlearnersdictionaries.com/search/english/?q='+W,'tanım + örnek'],DL3]);
 return L.map(([n,u,d],i)=>`<a href="${u}" target="_blank" rel="noopener" data-c="${esc(n==='DeepL'?String(sent||word).slice(0,400):word)}"${i==0?' class="first"':''}><b>${n}</b>${d?`<small>${esc(d)}</small>`:''}</a>`).join('')}
function setNoteField(w,name,val){if(!w.note||!D.models||!D.models[w.note.mid])return;const i=D.models[w.note.mid].flds.indexOf(name);if(i>=0)w.note.f[i]=esc(val)}

// Karşılaşılan yer (LingQ gibi): kelimeyi işaretlediğin cümle + ders + video saniyesi; ders silinse de cümle kelimede kalır
function pickSent(text,word,cur){const re=new RegExp('(^|[^\\p{L}])'+word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}])','iu');const c0=cur.trim(),short=c0.slice(0,14),rx=/[^.!?\n]+[.!?]*/g;let m,first='',partial='';while((m=rx.exec(text))!==null){const x=m[0].trim();if(!re.test(x))continue;if(x.includes(c0)||c0.includes(x))return x;if(!first)first=x;if(!partial&&x.includes(short))partial=x}return partial||first}
function encCtx(sent,src,word){try{if(!['lesson','vlesson'].includes(tab)||!D.texts[cur]||!sent)return null;const L=D.texts[cur];L.id=L.id||uid('t');const c={id:L.id,n:L.n||'Ders',s:String(sent).slice(0,300),at:Date.now()};
 if(tab==='vlesson'){const cs=L.cues||[],q=cs.find(q=>q.t===src)||cs.find(q=>q.t.includes(sent)||sent.includes(q.t));if(q){const j=cs.indexOf(q),jn=[cs[j-1],q,cs[j+1]].filter(Boolean),full=word&&pickSent(jn.map(z=>z.t).join(' '),word,q.t);if(full&&full.length>c.s.length)c.s=full.slice(0,300);c.v=Math.max(0,((full&&jn.find(z=>full.includes(z.t.slice(0,12))))||q).a);const trs=jn.filter(z=>z.tr&&full&&full.includes(z.t.slice(0,12))).map(z=>z.tr);c.tr=trs.length?trs.join(' '):q.tr;if(!c.tr){try{c.tr=lessonTranslation(L,j,'cues','tr')||''}catch(_){}}}}else{c.pg=L.pg||0;try{const S=String(sent).trim(),ss=sentsOf(L),gi=ss.findIndex(([a,b])=>{const t=L.t.slice(a,b).trim();return t===S||(S.length>12&&(t.includes(S)||S.includes(t)))});if(gi>=0)c.tr=lessonTranslation(L,gi,'sentences','tr')||''}catch(_){}}return c}catch(e){return null}}
// Kısa gösterim: cümleyi kelimenin etrafında ~110 karakterlik bir pencereye indirir (veri tam kalır)
function seenSnip(s,word,max){s=String(s||'');max=max||110;if(s.length<=max)return s;const m=new RegExp('(^|[^\\p{L}])('+String(word||'').replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![\\p{L}])','iu').exec(s),i=m?m.index+m[1].length:0;let a=Math.max(0,i-45),b=Math.min(s.length,i+(word||'').length+55);if(a>0){const k=s.indexOf(' ',a);if(k>=0&&k<i)a=k+1}if(b<s.length){const k=s.lastIndexOf(' ',b);if(k>i)b=k}return(a>0?'…':'')+s.slice(a,b).trim()+(b<s.length?'…':'')}
// Başka derslerde geçen cümleler (kelimeye daha önce dokunmamış olsan da): en yeni dersten başlayarak taranır
function* seenOtherSteps(word,lg,have,max){const out=[],wl=String(word||'').toLowerCase();if(!wl||max<=0)return out;let re;try{re=new RegExp('(^|[^\\p{L}])'+wl.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}])','iu')}catch(e){return out}
 for(let i=D.texts.length-1;i>=0&&out.length<max;i--){yield;const t=D.texts[i];if(!t||t.l!==lg||!t.t||have.has(t.id))continue;if(t.t.toLowerCase().indexOf(wl)<0||!re.test(t.t))continue;const q=(t.cues||[]).find(c=>re.test(c.t)),src=q?q.t:t.t,sent=pickSent(src,word,'');if(!sent)continue;out.push({id:t.id,n:t.n||'Ders',s:sent.slice(0,300),v:q?q.a:null,tr:q&&q.tr||''});have.add(t.id)}return out}
function seenOthers(word,lg,have,max){const it=seenOtherSteps(word,lg,have,max);let step;do{step=it.next()}while(!step.done);return step.value}
async function seenOthersLater(word,lg,have,max,active){
 const it=seenOtherSteps(word,lg,have,max);let step,start=performance.now();
 while(active()){step=it.next();if(step.done)return step.value;if(performance.now()-start>=8){await new Promise(r=>setTimeout(r,0));start=performance.now()}}
 return null;
}
// The collapsed section must not scan the entire lesson archive during a word tap.
function seenPendingHtml(w,base){if(!D.texts.length&&!(w.seen||[]).length&&!((base&&base.seen)||[]).length)return'';
 return '<div class="seen" data-pending="1"><button type="button" class="seenhd" aria-expanded="false"><b>📍 Cümlelerim</b><i class="seenchev">⌄</i></button><div class="seenbody"></div></div>'}
function bindSeen(w,base,word,lg){
 const p=document.querySelector('#sh .seen[data-pending]');if(!p)return;const b=p.querySelector('.seenhd'),body=p.querySelector('.seenbody');let generation=0,loaded=false;
 b.onclick=async()=>{const open=p.classList.toggle('open'),id=++generation;b.setAttribute('aria-expanded',String(open));if(!open||loaded)return;
  body.textContent='Cümleler aranıyor…';const active=()=>p.isConnected&&generation===id&&p.classList.contains('open');
  // Give the expanded button/status a chance to paint before searching.
  await new Promise(r=>setTimeout(r,0));if(!active())return;
  try{const saved=[...(w.seen||[]),...((base&&base.seen)||[])],have=new Set(saved.map(e=>e.id));
   const found=await seenOthersLater(word,lg,have,Math.max(0,4-saved.length),active);if(!active()||found===null)return;
   const all=saved.concat(found),html=seenHtml(w,base,word,all,lg);
   if(!html){body.textContent='Bu kelime için cümle bulunamadı.';loaded=true;return}
   p.outerHTML=html;const ready=document.querySelector('#sh .seen');if(ready){ready.classList.add('open');ready.querySelector('.seenhd').setAttribute('aria-expanded','true')}
  }catch(e){if(active())body.textContent='Cümleler yüklenemedi. Kapatıp tekrar açabilirsin.'}
 };
}
function seenHtml(w,base,word,precomputed,language){const saved=[...(w.seen||[]),...((base&&base.seen)||[])],have=new Set(saved.map(e=>e.id)),lg=language||(D.texts[cur]&&D.texts[cur].l)||(typeof lang==='function'?lang():'en');let all=precomputed||saved;try{if(!precomputed)all=saved.concat(seenOthers(word,lg,have,Math.max(0,4-saved.length)))}catch(e){}if(!all.length)return'';const fm=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
 const ico={copy:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/></svg>',spk:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>'};
 return`<div class="seen"><button type="button" class="seenhd" aria-expanded="false" onclick="var p=this.parentNode;p.classList.toggle('open');this.setAttribute('aria-expanded',p.classList.contains('open'))"><b>📍 Cümlelerim</b><span class="seencnt">${Math.min(all.length,4)}</span><i class="seenchev">⌄</i></button><div class="seenbody">${all.slice(0,4).map((e,i)=>{const L=D.texts.find(t=>t.id===e.id),sn=seenSnip(e.s,word);return`<div class="seenr"><div class="seens">${bold(sn,word)}</div>${e.tr?`<div class="seentr">${esc(e.tr)}</div>`:''}
  <div class="seensrc">${e.si!=null?`<b>${e.si+1}. anlam</b> · `:''}${e.v!=null?'🎬':'📄'} ${esc(e.n)}${e.v!=null?' · '+fm(e.v):e.pg!=null?' · sayfa '+(e.pg+1):''}</div>
  <div class="seenm">${L?`<button class="seenplay" data-s="${esc(e.s)}" data-w="${esc(word||'')}" onclick="playFrom('${e.id}',${e.v!=null?e.v:'null'},${e.pg!=null?e.pg:'null'},this.dataset.s,this.dataset.w)">▷ Buradan oynat</button>`:'<small class="gone">ders silindi</small>'}<span class="seenic"><button type="button" aria-label="Kopyala" data-t="${esc(e.s)}" onclick="try{navigator.clipboard.writeText(this.dataset.t);toast('📋 Kopyalandı')}catch(_){}">${ico.copy}</button><button type="button" aria-label="Oku" data-t="${esc(e.s)}" data-l="${esc(lg)}" onclick="speak(this.dataset.t,this.dataset.l)">${ico.spk}</button></span></div></div>`}).join('')}</div></div>`}
function playFrom(id,v,pg,s,word){const i=D.texts.findIndex(t=>t.id===id);if(i<0)return;const L=D.texts[i];$('#sh').innerHTML='';
 if(v!=null){L.vt=Math.max(0,v-0.5);if(tab==='vlesson'&&cur===i&&typeof yp!=='undefined'&&yp&&yp.seekTo){try{yp.seekTo(L.vt,true);yp.playVideo()}catch(_){}return}save();openL(i)}else{const po=lxSentPos(L,s,word);if(po>=0){L.po=po;try{L.pg=pageOfPos(L,po);const si=sentsOf(L).findIndex(([a,b])=>po<b);if(si>=0)L.si=si}catch(_){}}else if(pg!=null)L.pg=pg;save();openL(i,true);if(po>=0)lxSentFlash(s,word);else if(s)toast('Bu cümle artık bu derste yok; ders kaldığın yerden açıldı.')}}
// v684: "Buradan oynat" — cümlenin ders metnindeki yeri (birebir → boşluk farkına dayanıklı → cümlenin başı → kelimenin kendisi)
function lxSentPos(L,s,word){const t=(L&&L.t)||'';s=String(s||'').replace(/…/g,' ').trim();if(!t)return -1;const q=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),find=x=>{x=x.trim();if(!x)return -1;const i=t.indexOf(x);if(i>=0)return i;try{const m=new RegExp(x.split(/\s+/).map(q).join('\\s+'),'u').exec(t);return m?m.index:-1}catch(_){return -1}};
 if(s){let i=find(s);if(i<0&&s.length>40)i=find(s.slice(0,40).replace(/\S*$/,''));if(i>=0)return i}
 if(word){try{const m=new RegExp('(^|[^\\p{L}])'+q(String(word))+'(?![\\p{L}])','iu').exec(t);if(m)return m.index+m[1].length}catch(_){}}
 return -1}
function lxSentFlash(s,word){const nz=x=>String(x||'').replace(/\s+/g,' ').trim(),key=nz(s).slice(0,30);let n=0;const go=()=>{const ss=[...document.querySelectorAll('#txt .ss')];let el=ss.find(e=>key&&nz(e.textContent).includes(key));if(!el&&key)el=ss.find(e=>nz(e.textContent)&&nz(s).includes(nz(e.textContent).slice(0,30)));if(!el){if(++n<12)setTimeout(go,150);return}
  el.classList.add('lx-seenhit');try{const r=el.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)el.scrollIntoView({block:'center'})}catch(_){}setTimeout(()=>el.classList.remove('lx-seenhit'),3500)};setTimeout(go,80)}
function lxCopy(t,quiet){t=String(t||'').trim();if(!t)return;try{navigator.clipboard.writeText(t).then(()=>{if(!quiet)toast('📋 Kopyalandı: '+(t.length>30?t.slice(0,28)+'…':t))}).catch(()=>{})}catch(_){}}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[data-c]');if(a)lxCopy(a.dataset.c)},true);
// v824: alt pencere (#sh) kapanınca kaydırma yeri saklanıyordu, sonraki kart ortasından açılıyordu. Boşken dolan pencere her zaman en üstten başlar.
(function(){const h=typeof document!=='undefined'&&document.getElementById&&document.getElementById('sh');if(!h||typeof MutationObserver==='undefined')return;let empty=!h.firstChild;new MutationObserver(()=>{if(!h.firstChild){empty=true;return}if(empty){empty=false;h.scrollTop=0}}).observe(h,{childList:true})})();
// v832: metin ve resim otomasyonu (Drive) kuruluysa kartı o hazırlar; kartta ayrıca "… ile hazırla" / "Gemini resim" düğmesi gösterilmez
function lxAutoLoop(){return!!(D.txtOut&&D.txtOut.inn)}
// v839: karttaki cümlede dokunulan kelime → küçük anlam balonu. Sözlükte varsa kendi (yoksa kökünün) anlamı, yoksa anlık çeviri. Hiçbir şey kaydetmez; "Kartı aç / Sözlüğe ekle" normal kartı açar.
function lxWordAt(x,y){let n=null,o=0;if(document.caretPositionFromPoint){const p=document.caretPositionFromPoint(x,y);if(p){n=p.offsetNode;o=p.offset}}else if(document.caretRangeFromPoint){const r=document.caretRangeFromPoint(x,y);if(r){n=r.startContainer;o=r.startOffset}}
 if(!n||n.nodeType!==3)return'';const t=n.textContent,L=/[\p{L}\p{M}'’-]/u;let a=o,b=o;if(a>=t.length||!L.test(t[a])){if(a>0&&L.test(t[a-1])){a--;b=a}else return''}while(a>0&&L.test(t[a-1]))a--;while(b<t.length&&L.test(t[b]))b++;
 // dokunuş gerçekten o kelimenin üstünde mi (satır sonu boşluğuna dokununca en yakın kelime seçilmesin)
 try{const r=document.createRange();r.setStart(n,a);r.setEnd(n,b);if(![...r.getClientRects()].some(c=>x>=c.left-6&&x<=c.right+6&&y>=c.top-6&&y<=c.bottom+6))return''}catch(_){}
 return t.slice(a,b).replace(/^['’-]+|['’-]+$/g,'')}
function lxTipClose(){const e=document.getElementById('lxwb');if(e)e.remove();document.removeEventListener('pointerdown',lxTipOut,true)}
function lxTipOut(e){if(!e.target.closest||!e.target.closest('#lxwb'))lxTipClose()}
function lxSentTap(e,el){if(e.target.closest('button,.str'))return;const word=lxWordAt(e.clientX,e.clientY);lxTipClose();if(!word||word.length<2&&!/^[aıoi]$/i.test(word))return;
 const l=el.dataset.l||lang(),c=el.cloneNode(true);c.querySelectorAll('.pfl,.lqn,.str').forEach(x=>x.remove());const sent=c.textContent.replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D]/gu,'').replace(/\s+/g,' ').trim();
 const k=wkey(l,word),w=D.words[k],lk=(()=>{try{return findLemma(l,word)}catch(_){return null}})(),base=lk&&lk!==k?D.words[lk]:null,src=w&&w.tr?w:base&&base.tr?base:null,inD=!!(w&&(w.s==1||w.s==2)||base&&(base.s==1||base.s==2));
 const mean=x=>senseList(x.tr).slice(0,3).map(s=>cleanM(s)).filter(Boolean).join(' / '),d=document.createElement('div');d.id='lxwb';d.className='lxwb';d.setAttribute('role','dialog');d.setAttribute('aria-label',word+' anlamı');
 d.innerHTML=`<div class="lxwb-w"><b>${esc(word)}</b>${base&&base.w&&base.w.toLowerCase()!==word.toLowerCase()?` <span>→ ${esc(base.w)}</span>`:''}</div><div class="lxwb-m" id="lxwbm">${src?esc(mean(src)):'Aranıyor…'}</div><div class="lxwb-b"><button type="button" class="chip" id="lxwbo">${inD?'Kartı aç':'Sözlüğe ekle'}</button><button type="button" class="chip" id="lxwbx">Kapat</button></div>`;
 document.body.append(d);const r=d.getBoundingClientRect(),top=e.clientY+22+r.height>innerHeight-8?Math.max(8,e.clientY-r.height-18):e.clientY+22;d.style.top=top+'px';
 d.querySelector('#lxwbx').onclick=lxTipClose;d.querySelector('#lxwbo').onclick=()=>{lxTipClose();card(word,sent,l)};setTimeout(()=>document.addEventListener('pointerdown',lxTipOut,true),0);
 if(!src)toTr(word,l).then(a=>{const m=document.getElementById('lxwbm');if(m&&d.isConnected)m.textContent=(a||[]).slice(0,3).join(' / ')||'Çeviri bulunamadı.'}).catch(()=>{const m=document.getElementById('lxwbm');if(m&&d.isConnected)m.textContent='Çeviri alınamadı (internet?).'})}
// v841: 🇹🇷 bayrağı her cümlede var. Kartta kayıtlı çeviri yoksa o anda çevrilir (kaydedilmez; kalıcı çeviriyi metin otomasyonu yazar)
function lxSentTr(b){const p=b.closest('.psent'),t=p&&p.querySelector('.str');if(!t)return;t.hidden=!t.hidden;b.classList.toggle('on',!t.hidden);b.textContent=t.hidden?'🇹🇷':(b.dataset.f||'🇹🇷');if(t.hidden||!t.dataset.need||t.dataset.need==='2')return;t.dataset.need='2';
 const c=p.cloneNode(true);c.querySelectorAll('.pfl,.lqn,.str').forEach(x=>x.remove());const sent=c.textContent.replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D]/gu,'').replace(/\s+/g,' ').trim(),l=p.dataset.l||lang();t.textContent='Çevriliyor…';
 (async()=>{let r='';try{r=await sentGtx(sent,l,'tr')}catch(_){}if(!r)try{r=await sentMyMemory(sent,l,'tr')}catch(_){}if(!t.isConnected)return;if(!r){t.textContent='Çeviri alınamadı (internet?). Yeniden dokun.';t.dataset.need='1';return}
  t.innerHTML=trBold(esc(r),t.dataset.trm||'',+t.dataset.i||0,+t.dataset.n||1)+' <span class="pfg"><button type="button" class="pfl psp" data-l="tr" onclick="event.stopPropagation();lxSheetSay(this)" aria-label="Çeviriyi sesli oku">'+lxIcon('speaker','solo')+'</button><button type="button" class="pfl ptr2" onclick="event.stopPropagation();lxSentTr(this.closest(\'.psent\').querySelector(\'.ptr\'))" aria-label="Çeviriyi kapat">🇹🇷</button></span><small class="strq">anlık çeviri</small>'})()}
function lxSheetSay(b){const g=b.dataset.l,p=b.closest(g==='tr'?'.str':'.psent');if(!p)return;const c=p.cloneNode(true);c.querySelectorAll('.pfl,.lqn,svg,.strq'+(g==='tr'?'':',.str')).forEach(e=>e.remove());const t=c.textContent.replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D]/gu,'').replace(/\s+/g,' ').trim();if(!t)return;try{speechSynthesis.cancel()}catch(_){}speak(t,g==='tr'?'tr-TR':g==='el'?'el-GR':g,.95);b.classList.add('on');setTimeout(()=>b.classList.remove('on'),900)}
function lxShOpen(){if(window._shPushed)return;try{history.pushState({...(history.state||{}),lexoraSheet:1},'',location.href);window._shPushed=1}catch(_){}}
function lxShDrop(){if(!window._shPushed)return;window._shPushed=0;window._shIgnore=1;try{history.back()}catch(_){window._shIgnore=0}setTimeout(()=>{window._shIgnore=0},600)}

// ====== v393: yazım hatası yakalama ve metinde düzeltme ("wasthe" -> "was the") ======
const TYPO_OK=new Set('a an the of to in on at is it as be by he we or if so do no up us my me i am are was were been being has have had not but for and you she they him her his its our out can may who why how all any one two too use get got say see yes yet from with that this then than them when what will would there their into onto over also just very more most some such like only each both here'.split(' '));
let _lexN=-1,_lex=null;function lxLex(l){const n=Object.keys(D.words).length;if(_lex&&_lexN===n&&_lex.l===l)return _lex.s;const st=new Set();for(const k in D.words){if(k.startsWith(l+':')){const w=k.slice(l.length+1);if(!/\s/.test(w))st.add(w)}}_lex={l,s:st};_lexN=n;return st}
// Bilinmeyen bir sözcük, iki geçerli sözcüğün bitişik yazılmışıysa (en az biri sık kullanılan kısa sözcük) öneri döner.
function lxTypoSuggest(word,l){if(l!=='en'||!word||word.length<4||/[^a-z]/i.test(word))return '';const w=word.toLowerCase(),has=t=>Object.prototype.hasOwnProperty.call(D.words,l+':'+t);if(has(w)||TYPO_OK.has(w))return '';try{if(findLemma(l,word))return ''}catch(_){}
 const okp=p=>p.length===1?(p==='a'||p==='i'):(TYPO_OK.has(p)||has(p));let best='';for(let i=1;i<w.length;i++){const a=w.slice(0,i),b=w.slice(i);if(!okp(a)||!okp(b))continue;if(!(TYPO_OK.has(a)||TYPO_OK.has(b)))continue;if(a.length+b.length<4)continue;best=a+' '+b;if(TYPO_OK.has(a)&&TYPO_OK.has(b))break}return best}
function lxTypoCtx(word,l){const x=D.texts[cur];return (tab==='lesson'||tab==='vlesson')&&x&&x.l===l&&String(x.t||'').toLowerCase().includes(String(word).toLowerCase())}
function typoHtml(word,l){if(!lxTypoCtx(word,l))return'';const sg=lxTypoSuggest(word,l);return`<div class="typo" id="typo">${sg?`<button type="button" class="typob" id="typob" data-fix="${esc(sg)}">✎ Yazım hatası olabilir · <b>${esc(sg)}</b> olarak düzelt</button>`:''}<button type="button" class="typol" id="typol">✎ Cümleyi düzenle</button></div>`}
function typoBind(word,l){const b=$('#typob'),o=$('#typol');if(b)b.onclick=()=>lxFixText(word,b.dataset.fix);if(o)o.onclick=()=>lxOpenEditor(word,l)}
// Dersin metninde (ve varsa sesli ders cümlelerinde) tüm geçişleri değiştirir; büyük/küçük harf korunur.
function lxFixText(from,to,quiet){const x=D.texts[cur];if(!x||!from||!to||from===to)return 0;const re=new RegExp('(^|[^\\p{L}\\p{M}])'+from.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}\\p{M}])','giu');let n=0;
 const fx=t=>String(t).replace(re,(m,p1)=>{n++;const o=m.slice(p1.length);return p1+(/^\p{Lu}/u.test(o)&&/^\p{Ll}/u.test(to)?to.charAt(0).toUpperCase()+to.slice(1):to)});
 x.t=fx(x.t);(x.cues||[]).forEach(q=>{if(q&&q.t)q.t=fx(q.t)});if(!n){if(!quiet)toast('Metinde bulunamadı');return 0}
 lxClearTextCaches(x);try{const ek=x.l+':'+String(from).toLowerCase(),e=D.words[ek];if(e&&(e.s||0)<=1&&!e.tr&&!e.en)delete D.words[ek]}catch(_){}
 if(quiet)return n;save();try{if(window._cardClose)window._cardClose()}catch(_){}lxRerender();toast('✎ '+n+' yerde düzeltildi: '+from+' → '+to);return n}
function lxClearTextCaches(x){try{for(const c of [pgCache,snCache])for(const k in c)if(k.startsWith(x.id+':'))delete c[k]}catch(_){}try{LAY=null}catch(_){}}
// Bir cümleyi (metinde ve varsa sesli ders cümlelerinde) yenisiyle değiştirir.
function lxEditSentence(old,nw){const x=D.texts[cur];if(!x||!old||old===nw)return 0;let n=0;
 if(x.t){let i=x.t.indexOf(old);if(i<0){const re=new RegExp(old.trim().split(/\s+/).map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('\\s+'));const m=re.exec(x.t);if(m){i=m.index;old=m[0]}}if(i>=0){x.t=x.t.slice(0,i)+nw+x.t.slice(i+old.length);n++}}
 (x.cues||[]).forEach(q=>{if(q&&q.t&&q.t.trim()===String(old).trim()){q.t=nw;n++}});return n}
// ====== v395: cümle düzenleme penceresi (kartın dışında, kendi başına; klavye açılınca kartı bozmaz) ======
function lxOpenEditor(word,l){const x=D.texts[cur];if(!x)return;const sh=window._sheet||{};let sent='';
 if(tab==='vlesson'&&(x.cues||[]).length){const sr=String(sh.src||'');const q=x.cues.find(c=>c&&c.t&&c.t.trim()===sr.trim())||x.cues.find(c=>c&&c.t&&c.t.toLowerCase().includes(String(word).toLowerCase()));sent=q?q.t.trim():''}
 if(!sent)sent=sentenceOf(sh.src||x.t,word)||sentenceOf(x.t,word)||word;
 try{if(window._cardClose)window._cardClose()}catch(_){}
 setTimeout(()=>{const old=document.getElementById('lxed');if(old)old.remove();const m=document.createElement('div');m.id='lxed';m.className='lxed';
  m.innerHTML='<div class="lxed-bg"></div><div class="lxed-box" role="dialog" aria-modal="true" aria-label="Cümleyi düzenle"><b>✎ Cümleyi düzenle</b><textarea id="lxedt" rows="5" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea><label class="lxed-all" id="lxedl" hidden><input type="checkbox" id="lxedg" checked><span id="lxedn"></span></label><div class="lxed-b"><button type="button" id="lxedx">Vazgeç</button><button type="button" id="lxeds" class="pri">Kaydet</button></div></div>';
  document.body.appendChild(m);const ta=m.querySelector('#lxedt');ta.value=sent;
  ['keydown','keyup','keypress','touchstart','touchmove','touchend','click','pointerdown'].forEach(ev=>m.addEventListener(ev,e=>e.stopPropagation()));
  const close=()=>{m.remove();removeEventListener('popstate',close)};addEventListener('popstate',close);
  const tok=a=>a.trim().split(/\s+/).filter(Boolean),P=/[.,;:!?"”’)]+$/;
  const diff=()=>{const A=tok(sent),B=tok(ta.value);let i=0;while(i<A.length&&i<B.length&&A[i]===B[i])i++;let j=0;while(j<A.length-i&&j<B.length-i&&A[A.length-1-j]===B[B.length-1-j])j++;const o=A.slice(i,A.length-j),n=B.slice(i,B.length-j);
   if(o.length===1&&n.length>=1){let a=o[0],b=n[n.length-1];const pa=(a.match(P)||[''])[0],pb=(b.match(P)||[''])[0];if(pa===pb&&pa){a=a.slice(0,-pa.length);n[n.length-1]=b.slice(0,-pb.length);return{o:a,n:n.join(' ')}}return{o:a,n:n.join(' ')}}return null};
  const count=w=>{const re=new RegExp('(^|[^\\p{L}\\p{M}])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}\\p{M}])','giu');return(String(x.t||'').match(re)||[]).length};
  const upd=()=>{const d=diff(),box=m.querySelector('#lxedl');if(d&&d.o&&d.n&&d.o.toLowerCase()!==d.n.toLowerCase()&&/\p{L}/u.test(d.o)){const c=count(d.o)-1;if(c>0){box.hidden=false;m.querySelector('#lxedn').textContent='Derste '+c+' yerde daha: '+d.o+' → '+d.n;return}}box.hidden=true};
  ta.addEventListener('input',upd);m.querySelector('#lxedx').onclick=close;m.querySelector('.lxed-bg').onclick=close;
  m.querySelector('#lxeds').onclick=()=>{const nv=ta.value.replace(/\s*\n\s*/g,' ').trim();if(!nv||nv===sent.trim()){close();return}
   const d=diff(),g=m.querySelector('#lxedg').checked&&!m.querySelector('#lxedl').hidden&&d;let n1=lxEditSentence(sent,nv),n2=0;if(g)n2=lxFixText(d.o,d.n,true)||0;
   if(!n1&&!n2){toast('Cümle metinde bulunamadı');return}lxClearTextCaches(x);save();close();lxRerender();toast('✎ Kaydedildi'+(n2?' · derste '+n2+' yer daha düzeltildi':''))};
  setTimeout(()=>{try{ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length)}catch(_){}},60)},280)}

// A split dictionary row has its own key even though the spelling is shared.
function dictSenseMedia(w){
 const parent=D.words[w.of],pi=parent&&(parent.imgs||(parent.img?[parent.img]:[]));
 const ci=w.imgs&&w.imgs.length?w.imgs:(w.img?[w.img]:[]);
 // Older cards may still contain the whole parent gallery. Never persist this view.
 const copied=ci.length>1&&pi&&ci.length===pi.length&&ci.every((id,i)=>id===pi[i]);
 const img=copied?ci[w.sn-1]:(w.img||ci[0]);
 return {...w,img:img||'',imgs:img?[img]:[]}
}
const lxOwnDiff=(a,b)=>{const n=x=>String(x||'').replace(/<[^>]*>/g,'').toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}]+/gu,' ').trim();return n(a)!==n(b)};
function card(word,src,lang,ext){window._lqFill=null;/* v838: kelime yalnız ders içinde dokununca kopyalanır (dış sözlüğe yapıştırmak için); sözlükte, tekrarda, kart içinde kopyalanmaz */if(['lesson','vlesson','vid'].includes(tab))lxCopy(word,1);const x=src?{l:lang,t:src}:D.texts[cur],l=x.l;
 const sk=ext&&ext.dictSenseKey,child=sk&&D.words[sk];
 if(sk&&(!child||!child.sn||!child.of||child.w!==word||!sk.startsWith(l+':')))return;
 const k=sk||wkey(l,word),sent=sk?'':sentenceOf(x.t,word),ctx=sk?null:encCtx(sent||src,src,word);
 const w={...(D.words[k]||{w:word,s:0,int:0})};if(!w.ex&&sent)w.ex=sent;
 const lk=!sk&&(!ext||!ext.one)&&!/\s/.test(word)?findLemma(l,word):null,base=lk&&lk!==k?D.words[lk]:null,vb=base||w;if(base&&!w.tr){w.tr=base.tr;w.en=base.en}
 if(ctx&&(w.s==1||w.s==2)){w.seen=[ctx,...(w.seen||[]).filter(e=>!(e.id===ctx.id&&e.s===ctx.s))].slice(0,6);if(D.words[k])D.words[k].seen=w.seen}
 /* v837: köke bağlı biçimde resim, cümle ve anlam seviyeleri kökündür; anlam listesi de kökten gelir (eskiden biçimin kendi anlamı yazılıyor, 3 resme 2 anlam düşüyor, seviye düğmeleri başka anlama gidiyordu) */const mv=base&&base.tr?{...w,tr:base.tr,en:base.en,alt:base.alt,def:base.def}:w,ok=base?lk:k,SL=senseList(mv.tr),ctxS=ctx?((src&&src!==word&&String(src).trim().length<=320?String(src).trim():'')||ctx.s||''):'',ctxI=ctx?(()=>{try{if(typeof lxCtx==='function'){const c=lxCtx(l,word,mv,ctxS,ctx.tr);if(c.sure)return c.i!=null&&SL.length>1?c.i:null}}catch(_){}try{if(SL.length>1&&typeof lxGlSense==='function'){const g=lxGlSense(mv,ctx.tr,word);if(g&&g.hit)return g.i}}catch(_){}return senseOfCtx(SL,ctx.tr,ctx.s,mv.alt)})():null;if(ctx&&ctxI!=null)ctx.si=ctxI;window._sn={k,ok,l,ctxI,word,ctxTr:ctx&&ctx.tr||'',ctxS};
 const lsrc=D.words[k]&&!D.words[k].of?D.words[k]:null;if(lsrc)syncLv(lsrc);const lvw=sk?w:base||(D.words[k]&&lvW(D.words[k])!==D.words[k]&&lvW(D.words[k]))||lsrc||w,lv=lvw.s==1?(lvw.lv||1):lvw.s==2?5:0;const same=!!($('#sh .lq')&&window._sheet&&window._sheet.word===word&&window._sheet.lang===lang);window._sheet={word,src,lang,ext};
 $('#sh').innerHTML=`<div class="lq"><div class="lqh"><b class="lqw">${(()=>{try{const ww=D.words[k]||w;if(LX_ART_RE[l]&&!/\s/.test(word)){if(!LX_ART[l])lxArtLoad(l);if(lxIsNoun(l,ww,'')){const a=lxArticle(l,{...ww,w:word});if(a)return a+' '+esc(word.charAt(0).toUpperCase()+word.slice(1))}}}catch(_){}return esc(word)})()}</b><button class="ic" id="sp" aria-label="Seslendir">${lxIcon('speaker','solo')}</button>${tab==='vlesson'&&window.lxCardPlay&&((D.texts[cur]||{}).cues||[]).length?'<button class="ic" id="spl" title="Bu cümleyi buradan oynat" aria-label="Bu cümleyi buradan oynat">'+lxIcon('play','solo')+'</button>':''}<span class="lqp" id="pos">${esc(String(vb.pos||'').slice(0,40))}</span><button class="ic" id="z" aria-label="Kapat">${lxIcon('close','solo')}</button></div>
 ${ext&&(ext.canL||ext.canR||ext.one)?`<div class="ext">${ext.canL?'<button id="xl">◀ +</button>':''}${ext.dl?'<button id="xdl">− ◀</button>':''}${ext.one?'<button id="x1">Tek kelime</button>':'<small>Öbek için kelime ekle →</small>'}${ext.dr?'<button id="xdr">▶ −</button>':''}${ext.canR?'<button id="xr">+ ▶</button>':''}</div>`:''}
 ${typoHtml(word,l)}
 ${base?`<button class="lemb" id="lemb">📖 Depoda: <b>${esc(base.w)}</b>${base.ar?' · '+esc(base.ar):''} <span>kartı aç ›</span></button>`:''}
 ${pairsHtml(w,sk?dictSenseMedia(w):vb,base,word)}

 ${vb.hint?`<div class="hintb">💡 ${hintFmt(vb.hint)}</div>`:''}${mv!==w&&D.words[k]&&D.words[k].tr&&lxOwnDiff(D.words[k].tr,base.tr)?`<div class="ownm"><b>${esc(senseList(D.words[k].tr).map(x=>cleanM(x)).join(' / '))}</b><small>${esc(word)} · bu biçimin çevirisi</small></div><div class="rootl">Kök kelime <b>${esc(base.w)}</b> · anlamları ve seviyesi</div>`:''}<div class="ankim" id="ankim">${senseHtml(mv.tr,mv.en,{sl:(D.words[ok]||{}).sl,ci:ctxI,rd:(D.words[ok]||{}).rd,cp:!!ctxS,def:mv.def||(D.words[ok]||{}).def})}</div>${seenPendingHtml(w,base)}
 ${lv==0&&w.s!=3?'<button type="button" class="lqadd" id="lqadd"><span aria-hidden="true">＋</span>Ekle<small>1. seviyeyle öğrenme listene</small></button>':''}
 <div class="lvl">${[1,2,3,4].map(n=>`<button data-l="${n}" class="${lv==n?'on':''}">${n}</button>`).join('')}<button data-l="5" class="${lv==5?'on':''}">✓</button><button data-l="0" class="ign ${w.s==3?'on':''}">Yok say</button></div>
 <div class="lqtools"><div class="lqgrid">${D.showAI&&!lxAutoLoop()?`<button type="button" class="tool ai" id="aib">✨ ${aiName()} ile hazırla</button>`:''}<button type="button" class="tool" id="dlu">🔎 Sözlüklerde ara</button>${D.showAI&&!lxAutoLoop()&&D.showGemImg&&aiCfg().key&&aiCfg().img?'<button type="button" class="tool" id="gib">🖼 Gemini resim</button>':''}${D.words[k]&&D.words[k].s==1?'<button type="button" class="tool" id="xed">✏️ Kartı düzenle</button>':''}${D.words[ok]?'<button type="button" class="tool" id="addm" onclick="addMeanOpen()">➕ Anlam ekle</button>':''}</div>${D.showAI&&!lxAutoLoop()&&!aiReady()?'<small class="lqnote">⚙️ Ayarlar\'dan anahtar ekleyince yapay zekâ çalışır</small>':''}
 <div class="sug" id="sug">${w.tr?'':'Anlam aranıyor…'}</div>
 <div class="dictl"><small>Dış sözlükler</small><div class="dict">${dictLinks(word,w.ex,l)}</div></div>
 <details class="medit"><summary>✏️ <span>${D.words[k]?'Düzenle ve sil':'Düzenle'}</span>${lxIcon('down','medchev')}</summary>${base?'':`<label>Kök biçim<input id="w" value="${esc(w.w||word)}"></label>`}${l=='de'&&!base?`<label>Artikel ve çoğul<input id="ar" value="${esc(w.ar)}" placeholder="der Flug, die Flüge"></label>`:''}<label>🇹🇷 Türkçe anlam<textarea id="tr" class="mean mtr" rows="1">${esc(w.tr)}</textarea></label>
 <label>🇬🇧 İngilizce anlam<textarea id="en" class="mean" rows="1">${esc(w.en)}</textarea></label>${D.words[k]?`<div class="lqdel"><button type="button" class="tool del" id="delw" data-k="${esc(k)}" onclick="lxCardDelete(this.dataset.k)">🗑 Kelimeyi sil</button></div>`:''}</details>
 ${base?`<div class="kokb">Kök biçim: <b>${esc(base.w)}</b>${base.ar?' · '+esc(base.ar):''}${D.words[k]&&(D.words[k].of||D.words[k].lem)?` <button class="link" style="width:auto" data-k="${esc(k)}" onclick="unlinkForm(this.dataset.k)">🔗 Yanlışsa ayır</button>`:''}</div>`:(w.w&&w.w.toLowerCase()!==word.toLowerCase()||w.ar)?`<div class="kokb">Kök biçim: <b>${esc(w.w||word)}</b>${w.ar?' · '+esc(w.ar):''}</div>`:''}</div></div>`;if(!same)$('#sh').scrollTop=0;fill();bindSeen(w,base,word,l);
 const close=()=>{DV++;lxShDrop();if(tab=='vlesson'){$('#sh').innerHTML='';vlRefresh();try{vlCardResume()}catch(_){}}else if(tab=='vid'){$('#sh').innerHTML='';cue=null;tick()}else if(tab=='dict'&&$('#dlist')){$('#sh').innerHTML='';dictRefreshRows()}else draw();try{lwBackOpen()}catch(_){}};
 window._cardClose=close;lxShOpen();
 const put=lvl=>{const o=D.words[k]||{},ov=(r=>r&&r.s==2?5:r&&r.s==1?(r.lv||1):0)(sk?o:base||lvW(o)),snap={[k]:D.words[k]?JSON.parse(JSON.stringify(D.words[k])):null};if(base&&lk)snap[lk]=JSON.parse(JSON.stringify(D.words[lk]));['w','ar','tr','en'].forEach(i=>{if($('#'+i))w[i]=$('#'+i).value.trim()});if(!w.w)w.w=word;
  if(w.note){if(w.tr!==o.tr)setNoteField(w,'Türkçe',w.tr);if(w.en!==o.en)setNoteField(w,'İngilizce',w.en)}
  if(base){if(w.note||w.lem||w.img||w.imgs?.length){w.lem=lk;delete w.of}else w.of=lk}if(lvl>=1&&lvl<=5){if(base){const bw=D.words[lk];setLevel(bw,lvl)}setLevel(w,lvl)}else w.s=3;w.due=w.due||Date.now();const ai=window._aiLast&&window._aiLast.k===k?window._aiLast.r:null;window._aiLast=null;if(!(o.s>=1&&o.s<=2)&&w.s==1)logAct('lq',1,k.split(':')[0]);if(o.s!=2&&w.s==2)logAct('kn',1,k.split(':')[0]);if(ctx&&lvl>=1){const sn=(w.seen||[]).filter(e=>!(e.id===ctx.id&&e.s===ctx.s));w.seen=[ctx,...sn].slice(0,6)}if(ov>=1&&lvl>ov&&lvl<5)logAct('up',lvl-ov);D.words[k]=w;if(ai&&w.s==1&&!w.of){const keep={tr:w.tr,en:w.en,w:w.w,ar:w.ar};aiApply(k,ai);Object.assign(D.words[k],keep)}if(lvl>=1&&lvl<=5&&SL.length>1){const own=D.words[ok]||w,prev=base?(snap[lk]||{}).sl:(o.sl);own.sl={...(prev||{})};const chI=window._slPend?window._slPend.i:ctxI;if(!prev&&ov>=1&&ov<=5)SL.forEach((_,i)=>own.sl[i]=ov);if(window._slPend){own.sl[window._slPend.i]=window._slPend.l;window._slPend=null}else if(ctxI!=null)own.sl[ctxI]=lvl;else SL.forEach((_,i)=>own.sl[i]=lvl);const m=Math.min(...Object.values(own.sl));if(m!==lvl){setLevel(own,m);if(own!==w&&D.words[k]&&!D.words[k].of)setLevel(D.words[k],m)}
   // v633: anlam alt kartları (#n) aynı seviyeye çekilir; böylece Anki tarafı eski seviyeyi geri yazamaz
   try{Object.entries(own.sl).forEach(([i,v])=>{if(chI!=null&&+i!==+chI)return;const c=D.words[ok+'#'+(+i+1)];if(c&&c.of===ok){const cv=c.s==2?5:(+c.lv||1);if(cv!==+v){const of=c.of;delete c.of;try{setLevel(c,+v)}finally{c.of=of}c.susp=+v>=5}}})}catch(_){}}
  save();close();try{lxDecorRefresh(word);if(w.w&&w.w!==word)lxDecorRefresh(w.w)}catch(_){}undoBar(lvl==0?`🚫 ${word} yok sayıldı`:lvl==5?`✓ ${word} biliniyor`:`${word} → seviye ${lvl}`,snap)};
 $('#sh').querySelectorAll('.lvl button').forEach(b=>b.onclick=()=>put(+b.dataset.l));{const ab=$('#sh #lqadd');if(ab)ab.onclick=()=>{try{ab.remove()}catch(_){}put(1);window._lqFill=k;/* öbek ve Ekle ile alınan kelime: depoda hazır kartı varsa hemen gelir */if(!base&&window.lxSozluk)lxSozluk.fill(k).then(ok=>{if(!ok)return;try{toast('📚 '+word+': hazır kart sözlük deposundan geldi')}catch(_){}try{const h=$('#sh');if(h&&h.innerHTML&&window._lqFill===k)card(word,src,lang,ext)}catch(_){}}).catch(()=>{})}}
 window._snPut=put;bindSl();
 typoBind(word,l);
 $('#z').onclick=()=>{if(D.words[k]){['tr','en','w','ar'].forEach(i=>{if($('#'+i))D.words[k][i]=$('#'+i).value.trim()});save()}close()};
 document.querySelectorAll('textarea.mean').forEach(t=>{const fit=()=>{if(window.CSS&&CSS.supports&&CSS.supports('field-sizing','content'))return;t.style.height='auto';t.style.height=t.scrollHeight+2+'px'};fit();t.oninput=()=>{fit();const am=$('#ankim');if(am){const tv=$('#tr').value.trim(),ev=$('#en').value.trim();am.innerHTML=senseHtml(tv,ev);bindSl()}};t.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();t.blur()}}});
 try{lxCtxSense({word,l,k,ok,w,ctx,ctxS,sent:(ctx&&ctx.s)||sent||String(src||'').slice(0,300),ctxI}).catch(e=>aiDownMark(e))}catch(_){}
 $('#sp').onclick=()=>speak(word,l);if($('#spl'))$('#spl').onclick=()=>{close();lxCardPlay()};if($('#lemb'))$('#lemb').onclick=()=>card(base.w,base.ex||base.w,l);
 if($('#gib'))$('#gib').onclick=async()=>{const b=$('#gib');b.disabled=true;b.textContent='🖼 Üretiliyor…';try{const tk=base?lk:k;if(!base){['w','ar','tr','en'].forEach(i=>{if($('#'+i))w[i]=$('#'+i).value.trim()});if(!w.s){w.s=1;w.lv=1}const ai=window._aiLast&&window._aiLast.k===k?window._aiLast.r:null;D.words[k]=w;if(ai)aiApply(k,ai);save()}await aiImage(tk);toast('Resim eklendi');card(word,src,lang,ext)}catch(e){toast(e.message);b.disabled=false;b.textContent='🖼 Gemini resim'}};
 if($('#aib'))$('#aib').onclick=()=>aiReady()?aiForSheet(word,x.t,l,k):(()=>{$('#sh').innerHTML='';tab='settings';draw()})();if($('#xed'))$('#xed').onclick=()=>{$('#sh').innerHTML='';openEditor(k,()=>draw())};
 if(ext)[['xl','L'],['xr','R'],['x1','one'],['xdl','dl'],['xdr','dr']].forEach(([id,f])=>{const b=$('#'+id);if(b&&ext[f])b.onclick=ext[f]});
 const pnTap=!!window._tapPn;window._tapPn=false;const autoN=!!window._tapAuto&&(pnTap||!(D.words[k]&&D.words[k].s==3)),ign=(w.s==3&&!pnTap)||window._tapAuto||pnTap||(!D.words[k]&&/^\p{Lu}/u.test(word)&&word!==word.toUpperCase()&&false);window._tapAuto=false;
 // LingQ gibi: mavi kelimeye dokununca otomatik sarı (seviye 1) olur ve "Claude ile hazırla" listesine girer
 const blue=!ign&&(!D.words[k]||!D.words[k].s)&&!/\s/.test(word)&&!(ext&&ext.one===false);
 if(blue){w.s=1;w.lv=1;w.w=w.w||word;w.l=l;w.prep=1;w.due=w.due||Date.now();w.addAt=Date.now();if(base&&!w.note)w.of=lk;if(ctx)w.seen=[ctx];if(base&&!w.tr){delete w.tr;delete w.en}D.words[k]=w;logAct('lq',1,k.split(':')[0]);save();window._autoLq=k;const am0=$('#ankim');if(am0&&!$('#sh .seen')){am0.insertAdjacentHTML('afterend',seenPendingHtml(w,base));bindSeen(w,base,word,l)}
  document.querySelectorAll('#sh .lvl button').forEach(b=>b.classList.toggle('on',b.dataset.l==='1'));toast(`🟡 ${word} → seviye 1 · Claude ile hazırla listesine eklendi`);try{setTimeout(()=>{try{lxAutoPrep()}catch(_){}},25000)}catch(_){}
  /* v878: sözlük deposunda hazır kartı varsa hemen gelir; pencere hâlâ bu kelimedeyse yenilenir */if(!base&&window.lxSozluk)lxSozluk.fill(k).then(ok=>{if(!ok)return;try{toast('📚 '+word+': hazır kart sözlük deposundan geldi')}catch(_){}if(window._autoLq===k&&$('#sh')&&$('#sh').innerHTML)try{card(word,src,lang,ext)}catch(_){}}).catch(()=>{})}
 const sg0=$('#dlu');if(sg0)sg0.onclick=()=>{$('#sug').textContent='Anlam aranıyor…';lookup(word,l,w)};if(vb.tr||vb.en||vb.note||base||ign){const sg=$('#sug');sg.innerHTML=(ign?(pnTap?'<small class="sub">👤 Özel isim: anlam gösterilmez, yeni kelime sayılmaz, Tekrar\'a girmez. </small>':'<small class="sub">🚫 Özel ad / yok sayılan kelime: otomatik anlam aranmadı. </small>')+(autoN?'<button class="link" id="unign" style="width:auto;display:block;margin:4px 0">'+(pnTap?'🔤 Özel isim değil · normal kelime yap':'🔵 Özel ad değil · normal (mavi) kelime yap')+'</button>':''):'');const ub=$('#unign');if(ub)ub.onclick=()=>{if(pnTap){lxPnSet(l,word,0);toast(`🔤 ${word} artık normal kelime`);close();return}D.words[k]={...(D.words[k]||{}),w:D.words[k]&&D.words[k].w||word,s:0,unign:1};save();toast(`🔵 ${word} artık normal kelime`);close()}}else lookup(word,l,w);lxPnBtn(word,l,pnTap,close);try{lxFlagRow(sk||k)}catch(_){}}

async function lookup(word,l,w){const sug=$('#sug'),str=$('#str');
 const tasks=[wikt(word,l).catch(()=>null),toTr(word,l).catch(()=>[]),w.ex&&!w.extr?toTr(w.ex,l).catch(()=>[]):Promise.resolve(null)];
 const[wk,trs,stx]=await Promise.all(tasks);if(!sug||!document.body.contains(sug))return;
 if(stx&&stx[0]&&str&&!str.textContent){w.extr=stx[0];str.textContent='🇹🇷 '+stx[0]}
 let h='';
 if(trs.length)h+=`<div class="chips">${trs.map(t=>`<button class="chip" data-t="tr">${esc(t)}</button>`).join('')}</div>`;
 if(wk){const lem=lemmaOf(wk);if(lem){const wi=$('#w');if(wi&&wi.value.toLowerCase()===word.toLowerCase()){wi.value=lem;wi.closest('details').open=true}h+=`<div class="lem">Kök: <b>${esc(lem)}</b></div>`}
  const p=wk.e[0]&&wk.e[0].pos;if(p&&!w.pos){w.pos=POS[p]||p;const pe=$('#pos');if(pe)pe.textContent=w.pos}
  h+=wk.e.map(x=>`<div class="defs"><small>${esc(POS[x.pos]||x.pos)}</small>${x.defs.map(d=>`<button class="chip en" data-t="en">${esc(d)}</button>`).join('')}</div>`).join('')}
 sug.innerHTML=h||'<small>Sözlükte bulunamadı. Aşağıdaki sözlüklerden bakabilirsin.</small>';
 const ti=$('#tr'),ei=$('#en'),prop=wk&&wk.e[0]&&/proper/i.test(wk.e[0].pos||'');if(!prop){if(ti&&!ti.value&&trs[0])ti.value=/\s/.test(word)?trs[0]:trs.slice(0,3).join(', ');/* v818: İngilizce kelimede sözlük tanımı eş anlamlı alanına değil açıklama alanına yazılır */const d0=wk&&wk.e[0]&&wk.e[0].defs[0];if(d0){if(l==='en'){if(!w.def&&!w.en)w.def=lxCPlain(d0).replace(/\s+\/\s+/g,', ')}else if(ei&&!ei.value)ei.value=d0}}
 const ak=window._autoLq;if(ak&&D.words[ak]===w&&w.prep){if(!w.tr&&ti&&ti.value)w.tr=ti.value;if(!w.en&&ei&&ei.value)w.en=ei.value;if(w.pos===undefined&&$('#pos'))w.pos=$('#pos').textContent||undefined;const am=$('#ankim');if(am&&(w.tr||w.en)){am.innerHTML=senseHtml(w.tr,w.en);bindSl()}save()}
 if(!prop&&ak&&D.words[ak]===w&&w.prep&&typeof aiReady==='function'&&aiReady()&&!(window._aiDown>Date.now())&&window._sheet&&window._sheet.word===word){sug.insertAdjacentHTML('afterbegin','<small class="sub" id="aiauto">✨ Yapay zekâ anlamları iyileştiriyor…</small>');
  aiForSheet(word,window._sheet.src||(D.texts[cur]||{}).t||'',l,wkey(l,word)).catch(()=>{})}
 sug.querySelectorAll('.chip[data-t=tr]').forEach(x=>x.classList.toggle('on',ti&&ti.value.split(',').map(s=>s.trim()).includes(x.textContent)));
 sug.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{const i=$('#'+c.dataset.t);if(!i)return;const v=c.textContent;
  if(c.dataset.t==='en'){i.value=v;sug.querySelectorAll('.chip.en').forEach(x=>x.classList.toggle('on',x===c));return}
  let parts=i.value.split(',').map(s=>s.trim()).filter(Boolean);if(!i.dataset.picked){parts=[];i.dataset.picked=1}
  parts=parts.includes(v)?parts.filter(x=>x!==v):[...parts,v];i.value=parts.join(', ');
  sug.querySelectorAll('.chip[data-t=tr]').forEach(x=>x.classList.toggle('on',parts.includes(x.textContent)))})}

// Quizlet tarzı deste çalışması
let studyDeck='';
function studyDeckOpen(d){try{lessonWordStudy=null}catch(_){}studyDeck=decodeURIComponent(d);rv=null;document.body.classList.remove('reviewing');tab='study';mode='fc';q=null;draw()}

// Öbekler (LingQ): kelime grubu seçme ve metinde altı çizili gösterme
const norm=s=>String(s).toLowerCase().replace(/’/g,"'");
const wordSpans=box=>[...box.querySelectorAll('.w')];
// v393: iki kelime arasındaki metin (kelimeler ayrı kaplayıcı içinde olsa da çalışır: sesli ders görünümü)
function gapText(a,b){try{const r=document.createRange();r.setStartAfter(a);r.setEndBefore(b);return r.toString()}catch(e){return null}}
function gapOk(a,b){const t=gapText(a,b);return t!==null&&t.length<4&&!/[.!?;:\n]/.test(t)}
function markPhrases(box,l){if(!box)return;const sp=wordSpans(box),idx={};
 // v394: önce eski işaretleri temizle (yeniden çağrılabilir olsun)
 sp.forEach(t=>{if(t.dataset.ph==null)return;if(t.classList.contains('ph-w')&&t.dataset.ow!==undefined){t.classList.remove('s0','s1','s2','l1','l2','l3','l4','l5');t.dataset.ow.split(' ').filter(Boolean).forEach(c=>t.classList.add(c))}t.classList.remove('ph','ph-k','ph-l','ph-b','ph-x','ph-y','ph-w');t.classList.remove('gl-ph');t.style.removeProperty('--gl-dx');t._phG=null;delete t.dataset.ph;delete t.dataset.pi;delete t.dataset.pln});
 for(const k in D.words){if(!k.startsWith(l+':'))continue;const ph=k.slice(l.length+1),e=D.words[k];if(!/\s/.test(ph)||!e.s||e.s==2||e.s==3)continue;const parts=norm(ph).split(/\s+/);(idx[parts[0]]=idx[parts[0]]||[]).push([parts,k]);
  /* v860: kayıtlı öbeğin çekimli biçimleri de eşleşir (worry about → worried about) */try{if(typeof lxPhVar==='function')for(const tk of lxPhVar(l,ph))for(const f of(typeof tk[0]==='string'?[tk[0]]:tk[0]))if(f!==parts[0]||tk.length!==parts.length||tk.some((x,j)=>x!==parts[j]))(idx[f]=idx[f]||[]).push([[f,...tk.slice(1)],k])}catch(_){}}
 if(!Object.keys(idx).length){try{lxPhSug(box,l)}catch(_){}return}
 // v394: eşleşmeleri topla; uzun öbek önce, aynı uzunlukta metinde önce gelen; çakışan öbek ASLA kısmen çizilmez
 const M=[];sp.forEach((s,i)=>{for(const[parts,k]of idx[norm(s.textContent)]||[]){let ok=true;for(let j=1;j<parts.length&&ok;j++){const t=sp[i+j];ok=!!t&&(typeof parts[j]==='string'?norm(t.textContent)===parts[j]:parts[j].has(norm(t.textContent)))&&gapOk(sp[i+j-1],t)}if(ok)M.push({i,n:parts.length,k})}});
 M.sort((a,b)=>b.n-a.n||a.i-b.i);const used=new Set();
 for(const m of M){let free=true;for(let j=0;j<m.n;j++)if(used.has(m.i+j)){free=false;break}if(!free)continue;for(let j=0;j<m.n;j++)used.add(m.i+j);
  const w=D.words[m.k];let cl=w.s==2?'ph-k':'ph-l',pv=w.s==1?((typeof lvW==='function'?lvW(w).lv:w.lv)||1):0;
  // v853 (Pilot: "up to" bu cümledeki anlamı biliniyor ama sarı boyalı): öbeğin rengi de CÜMLEDEKİ anlamının seviyesidir; o anlam biliniyorsa öbek boyanmaz, altına anlam yazılmaz
  if(pv){try{const cx=typeof lxSpanCtx==='function'?lxSpanCtx(sp[m.i]):null;if(cx&&cx.s){const c={l,word:m.k.slice(l.length+1),s:cx.s};if(ctxKnown(w,cx.tr,c))continue;/* bilinen öbek gibi: hiç işaretlenmez */else pv=Math.max(1,Math.min(4,ctxLv(w,cx.tr,c)))}}catch(_){}}
  for(let j=0;j<m.n;j++){const t=sp[m.i+j];
   t.dataset.ow=[...t.classList].filter(c=>/^(s[0-3]|l[1-5])$/.test(c)).join(' ');
   t.classList.add('ph',cl);if(j<m.n-1)t.classList.add('ph-x');if(j>0)t.classList.add('ph-y');t.dataset.ph=m.k;t.dataset.pi=m.i;t.dataset.pln=m.n;
   if(pv&&!t.classList.contains('sa')&&!t.classList.contains('s3')){const ow=t.dataset.ow,own=/\bs1\b/.test(ow)?(+((ow.match(/\bl(\d)\b/)||[])[1])||1):99;
    if(own>=pv){t.classList.remove('s0','s1','s2','l1','l2','l3','l4','l5');t.classList.add('s1','l'+pv,'ph-w')}}}}
 try{lxPhSug(box,l)}catch(_){}lxPhUnify(box)}
function lxPhUnify(box){if(!box)return;try{lxPhSugUnify(box)}catch(_){} const grp={};box.querySelectorAll('.w.ph').forEach(x=>{if(x.dataset.ph==null)return;const g=x.dataset.ph+'@'+x.dataset.pi;(grp[g]=grp[g]||[]).push(x)});
 Object.values(grp).forEach(a=>{if(a.some(x=>x.classList.contains('hasgl')))a.forEach(x=>{if(!x.classList.contains('hasgl')){x.dataset.gl='';x.classList.add('hasgl')}})})}
function selText(sp,a,b){a=Math.max(0,Math.min(a,sp.length-1));b=Math.max(a,Math.min(b,sp.length-1));let t=sp[a].textContent;for(let i=a+1;i<=b;i++){const g=gapText(sp[i-1],sp[i])||' ';t+=(g.trim()?g:' ')+sp[i].textContent}return t}
function cardAt(span,box,src,lang){if(span&&span.dataset&&span.dataset.acr&&span.dataset.acr!==span.textContent.trim()){window._tapAuto=false;window._tapPn=false;card(span.dataset.acr,src,lang);return}window._tapAuto=!!(span&&span.classList&&(span.classList.contains('sa')||span.classList.contains('s3')));window._tapPn=!!(span&&span.classList&&span.classList.contains('pn'));const sp=wordSpans(box),t=sp.indexOf(span);let a=t,b=t;
 // v355 (LingQ gibi): öbeğin içindeki kelimeye ilk dokunuş o kelimenin kendi anlamını açar; aynı kelimeye ikinci dokunuş öbeği açar
 if(span.dataset.ph){const same=window._phTap&&window._phTap.span===span&&Date.now()-window._phTap.t<45000;if(same){window._phTap=null;
  // v641: öbeğin sınırları komşu kelimelerden bulunur (pi başka bir kutuya göre sayılmış olabilir → eskiden hata veriyordu)
  const g=x=>x&&x.dataset&&x.dataset.ph===span.dataset.ph&&x.dataset.pi===span.dataset.pi;while(a>0&&g(sp[a-1]))a--;while(b<sp.length-1&&g(sp[b+1]))b++}else window._phTap={span,t:Date.now()}}openSel(sp,a,b,t,src,lang)}
function openSel(sp,a,b,t,src,lang){const ext={canL:a>0&&gapOk(sp[a-1],sp[a]),canR:b<sp.length-1&&gapOk(sp[b],sp[b+1]),
  L:()=>openSel(sp,a-1,b,t,src,lang),R:()=>openSel(sp,a,b+1,t,src,lang),one:a!==b?()=>openSel(sp,t,t,t,src,lang):null,
  dl:a<t?()=>openSel(sp,a+1,b,t,src,lang):null,dr:b>t?()=>openSel(sp,a,b-1,t,src,lang):null};
 card(selText(sp,a,b),src,lang,ext)}

// Kelimenin tüm örnek cümleleri (Anki notunun Cümle alanından ya da " / " ile ayrılmış LingQ cümlesinden)
function sentsOfW(w){try{if(w.note&&w.note.f){const names=(D.models[String(w.note.mid)]||{}).flds||[],i=names.indexOf('Cümle');if(i>=0&&w.note.f[i]){const cs=doc(w.note.f[i]),trs=[...cs.querySelectorAll('span[style*="display:none"],.strz')].map(e=>keepB(e.innerHTML).replace(/^\s*\(|\)\s*$/g,'').trim());cs.querySelectorAll('span,.strz').forEach(e=>e.remove());
  const ss=txt(cs).split('\n').map(x=>x.replace(/^\s*\d+[.)]\s*/,'').trim()).filter(Boolean);if(ss.length)return ss.map((x,j)=>({s:x,t:trs[j]||'',h:1}))}}}catch(e){}
 let ex=String(w.ex||'');if(!ex)return[];if(ex.length>260&&!/\s\/\s/.test(ex))ex=sentenceOf(ex,w.w||'')||ex.slice(0,260);const ps=ex.split(/\s+\/\s+/).filter(Boolean),ts=String(w.extr||'').split(/\s+\/\s+/);return ps.map((x,j)=>({s:x,t:ps.length==ts.length?ts[j]:(j?'':w.extr||'')}))}

// Her resmin altında kendi örnek cümlesi (Anki kartındaki gibi). Fazla resim/cümle sırayla eklenir.
// v786: cümlenin çevirisi kartın Cümle alanında yoksa (yalnız anlam listesinde ya da sözlük kaydında duruyorsa) oradan tamamlanır; kayıt değişmez
function lxSentTrFill(w,ss){try{if(!w||!ss||!ss.length||ss.every(x=>x.t))return ss;const pl=h=>String(h||'').replace(/<[^>]*>/g,'').replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu,'').replace(/\s+/g,' ').trim().toLocaleLowerCase('tr');let info=[];try{info=typeof lxSlotInfo==='function'?lxSlotInfo(w):[]}catch(e){}const ts=String(w.extr||'').split(/\s+\/\s+/).filter(Boolean);return ss.map((x,j)=>{if(x.t)return x;const p=pl(x.s),hit=info.find(s=>s.extr&&pl(s.ex)===p)||(info.length===ss.length&&info[j]&&info[j].extr?info[j]:null),t=hit?hit.extr:(ts.length===ss.length?ts[j]:'');return t?{...x,t,h:0}:x})}catch(e){return ss}}
function pairsHtml(w,vb,base,word){const own=lxSentTrFill(w,sentsOfW(w)),bs=base?lxSentTrFill(base,sentsOfW(base)):[],ss=own.length&&(w.note||w.img||w.imgs?.length)?own:bs.length&&(base.note||!own.some(x=>x.t))?bs:own,im0=vb.imgs&&vb.imgs.length?vb.imgs:(vb.img?[vb.img]:[]),imw=w.imgs&&w.imgs.length?w.imgs:(w.img?[w.img]:[]),im=base&&imw.length?imw:(im0.length?im0:imw);if(!ss.length&&!im.length)return'<div id="str" hidden></div>';
 // v833: her cümlenin sonunda dilin bayrağı, çevirinin sonunda 🇹🇷: bayrağa dokununca o satır sesli okunur (cümleye dokunmak çeviriyi açar/kapatır)
 const SL=(window._sn&&window._sn.l)||w.l||lang(),FLG=lxLangMap('f',{tr:'🇹🇷'}),FL=g=>`<button type="button" class="pfl" data-l="${g}" onclick="event.stopPropagation();lxSheetSay(this)" aria-label="${g==='tr'?'Çeviriyi':'Cümleyi'} sesli oku">${FLG[g]||'🔊'}</button>`;
 const bw=ss===bs&&base?base.w:word,/* v839: cümledeki KELİMEYE dokununca o kelimenin anlamı küçük balonda açılır (kart değişmez); çeviri 🇹🇷 bayrağıyla açılır/kapanır; dil bayrağı cümleyi, çevirideki hoparlör çeviriyi okur *//* v843 (Pilot): cümlenin yanında HOPARLÖR (cümleyi okur) + 🇹🇷 (çeviriyi açar). Çeviri açılınca üstteki bayrak dersin diline döner, altta çeviri + hoparlör + 🇹🇷 */TRB=`<button type="button" class="pfl ptr" data-f="${FLG[SL]||'🔤'}" onclick="event.stopPropagation();lxSentTr(this)" aria-label="Türkçe çeviriyi aç ya da kapat">🇹🇷</button>`,SSP=`<button type="button" class="pfl psp" data-l="${SL}" onclick="event.stopPropagation();lxSheetSay(this)" aria-label="Cümleyi sesli oku">${lxIcon('speaker','solo')}</button>`,TRF=`<button type="button" class="pfl ptr2" onclick="event.stopPropagation();lxSentTr(this.closest('.psent').querySelector('.ptr'))" aria-label="Çeviriyi kapat">🇹🇷</button>`,SPK=`<button type="button" class="pfl psp" data-l="tr" onclick="event.stopPropagation();lxSheetSay(this)" aria-label="Çeviriyi sesli oku">${lxIcon('speaker','solo')}</button>`,
 cap=(x,i,num)=>`<div class="psent" data-l="${SL}" onclick="lxSentTap(event,this)">${num?`<b class="lqn mt${i%5}">${i+1}.</b> `:''}${bold(x.s,bw)} <span class="pfg">${SSP}${TRB}</span>${x.t?`<div class="str" hidden>${lxTrHl(x.t,x.h,w,i,ss.length,vb.tr||w.tr,base)} <span class="pfg">${SPK}${TRF}</span></div>`:`<div class="str" hidden data-need="1" data-trm="${esc(String(vb.tr||w.tr||(base&&base.tr)||''))}" data-i="${i}" data-n="${ss.length}"></div>`}</div>`;
 const tile=(src,i)=>`<div class="pimg">${im.length>1?`<span class="pnum mc${i%5}">${i+1}.</span>`:''}<img class="pic" data-img="${esc(src)}" alt=""></div>`;
 // Anki kartındaki kural: resim sayısı = cümle sayısı ise her cümle kendi resminin altında; değilse resimler ızgarada, cümleler altta sırayla
 if(im.length>1&&ss.length>1){const m=Math.min(im.length,ss.length),rest=ss.slice(m);return`<div class="pairs pgrid${im.length%2?' podd':''}">${im.map((src,i)=>`<div class="pair">${tile(src,i)}${i<m?cap(ss[i],i,false):''}</div>`).join('')}</div>${rest.length?`<div class="pcaps">${rest.map((x,j)=>cap(x,m+j,true)).join('')}</div>`:''}<div id="str" hidden></div>`}
 let h='';if(im.length===1)h+=`<div class="pairs"><div class="pair">${tile(im[0],0)}</div></div>`;else if(im.length>1)h+=`<div class="pairs pgrid${im.length%2?' podd':''}">${im.map((src,i)=>`<div class="pair">${tile(src,i)}</div>`).join('')}</div>`;
 if(ss.length)h+=`<div class="pcaps${ss.length==2&&im.length!=1?' ptwo':''}">${ss.map((x,i)=>cap(x,i,ss.length>2||(ss.length>1&&im.length<2))).join('')}</div>`;
 return h+'<div id="str" hidden></div>'}

// Türkçe çeviride yalnız <b> kalsın
function keepB(h){const d=document.createElement('div');d.innerHTML=h;d.querySelectorAll('br').forEach(b=>b.replaceWith(' '));const walk=n=>[...n.childNodes].map(c=>c.nodeType==3?esc(c.textContent):/^(B|STRONG)$/.test(c.nodeName)?`<b>${walk(c)}</b>`:walk(c)).join('');return walk(d).replace(/\s+/g,' ')}
// Anki kartındaki gibi: çeviride kalın yoksa anlam kelimelerini kalın yap
// v869 (Pilot): çevirideki karşılık HER yüzeyde kalın. Türkçe ek/ses olayları tanınır: yumuşama (kitap→kitabı, git→gidiyor, et→eder),
// ünlü daralması (bekle→bekliyor, de→diyor), ünlü düşmesi (burun→burnu), yardımcı fiil (terk etti). Seçili anlamla bulunamazsa diğer anlamlar denenir.
const LX_TR_STOP=new Set('bir şey şeyi şeye şeyler birini birine birisi biri birşey ve veya ya da de ki ile için gibi olarak kadar çok daha en bu şu o ne mi mı vb vs bkz'.split(' ')),LX_TR_AUX=new Set(['et','ol','yap','ver','al','gel','git','dur','kal','çık','gir','koy','tut','at','bul','geç','düş','çek','vur','de','ye']),LX_TR_VSUF=/^(?:$|m[ae]|d[ıiuü]|t[ıiuü]|[ae]r|[ıiuü]r|[ıiuü]yor|yor|[ae]c[ae]|y[ae]c[ae]|m[ıiuü]ş|s[ae]|[ae]n|y[ae]n|[ıiuü]p|y[ıiuü]p|[ae]r[ae]k|y[ae]r[ae]k|[ıiuü]l|[ıiuü]n|[dt][ıiuü]r|meli|malı|[ae]l[ıi]m|y[ae]l[ıi]m|[ıiuü]nc[ae]|y[ıiuü]nc[ae]|[ae]bil|y[ae]bil|[ae]m[ae]|y[ae]m[ae]|s[ıiuü]n|[ae]yim|y[ae]y[ıi]m|[ae]l[ıi]|y[ae]l[ıi])/;
function lxTrStems(term){const low=x=>String(x).toLocaleLowerCase('tr'),cl=x=>low(x).replace(/[^a-zçğıöşüâîû]/g,''),SOFT={p:'b',ç:'c',t:'d',k:'ğ'},ws=String(term||'').split(/\s+/).map(cl).filter(Boolean),out=[];
 let cj=0;ws.forEach(w=>{if(LX_TR_STOP.has(w)&&ws.length>1)return;const j=cj++;let verb=false,b=w;if(w.length>=5&&/m[ae]k$/.test(w)){b=w.slice(0,-3);verb=true}
  const v=new Set([b]),last=b.slice(-1);
  if(verb){if(SOFT[last]&&b.length<=4)v.add(b.slice(0,-1)+SOFT[last]);if(last==='t')v.add(b.slice(0,-1)+'d');if(/[aeıioöuü]$/.test(b)){if(b.length>=4)v.add(b.slice(0,-1));if(b==='de')v.add('di');if(b==='ye')v.add('yi')}}
  else{if(b.length>=6)v.add(b.slice(0,-1));if(b.length>=3&&SOFT[last]){v.add(b.slice(0,-1)+SOFT[last]);if(/nk$/.test(b))v.add(b.slice(0,-1)+'g')}if(b.length>=5&&/[^aeıioöuü][ıiuü][^aeıioöuü]$/.test(b))v.add(b.slice(0,-2)+last)}
  out.push({v:[...v].filter(x=>x.length>=2),verb,aux:verb&&ws.length>1&&j>0&&LX_TR_AUX.has(b),short:b.length<=2})});
 return out}
function lxTrHit(sm,S){return S.v.some(x=>{if(!sm.startsWith(x))return false;const rest=sm.slice(x.length);if(S.verb&&x.length<=2)return LX_TR_VSUF.test(rest);if(!S.verb&&x.length<=3)return rest.length<=5&&!LX_TR_STOP.has(sm);return true})}
function lxTrBoldBy(h,terms){const low=x=>String(x).toLocaleLowerCase('tr'),S=terms.flatMap(lxTrStems);if(!S.length)return h;let prev=false,hit=0;
 const r=h.replace(/(&[a-z#0-9]+;)|([\p{L}]+)/giu,(m,ent,wd)=>{if(ent)return m;const sm=low(wd),ok=S.some(x=>(!x.aux||prev)&&lxTrHit(sm,x));prev=ok;if(ok){hit++;return`<b>${wd}</b>`}return wd});
 return hit?r.replace(/<\/b>(\s+)<b>/g,'$1'):h}
function trBold(h,tr,i,n){if(/<b>/.test(h))return h;const senses=String(tr||'').replace(/<[^>]*>/g,'').split(/\s+\/\s+|\n/).map(x=>x.replace(/\([^)]*\)/g,'').replace(/^\s*\d+[.)]\s*/,'').split(/[,;]/).map(y=>y.trim()).filter(Boolean)).filter(x=>x.length);if(!senses.length)return h;
 const own=senses.length===n&&senses[i]?senses[i]:senses.flat(),r=lxTrBoldBy(h,own);if(r!==h||own.length===senses.flat().length)return r;return lxTrBoldBy(h,senses.flat())}
// v869: tek giriş noktası. 1) çeviride kalın varsa aynen kalır; 2) aynı çevirinin kalınlı hâli kelimenin kendi kartında ya da bağlı olduğu kök/ana kartta
// duruyorsa (anlam kartı ve biçimlerde düz metne inmiş olabiliyor) o kullanılır; 3) yoksa anlamdan bulunur. Kayıt değişmez, yalnız gösterim.
function lxTrPlain(h){return String(h||'').replace(/<[^>]*>/g,'').replace(/&nbsp;|&#160;/gi,' ').replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D]/gu,'').replace(/^\s*\(|\)\s*$/g,'').replace(/\s+/g,' ').trim().toLocaleLowerCase('tr')}
function lxTrBolds(x){const r=[];try{if(x&&x.note&&Array.isArray(x.note.f))for(const f of x.note.f){if(!f||!/<(?:b|strong)\b/i.test(f)||!/display\s*:\s*none|strz|xtr/i.test(f))continue;doc(f).querySelectorAll('span[style*="display:none"],span[style*="display: none"],div[style*="display:none"],.strz,.xtr,.lxtr').forEach(e=>{if(e.querySelector('b,strong'))r.push(keepB(e.innerHTML).replace(/^\s*\(|\)\s*$/g,'').trim())})}
 if(x&&Array.isArray(x.aiSenses))x.aiSenses.forEach(s=>{if(s&&/<(?:b|strong)\b/i.test(s.tr||''))r.push(keepB(String(s.tr)).trim())})}catch(e){}return r}
// v881 (Pilot, Kirche → "Kilise <b>teşkilatı</b>"): kalın yalnız karşılığın bir parçasındaysa ve anlam çok kelimeliyse ("kilise teşkilatı") kalın bütün karşılığa genişler.
// Yalnız gösterim; karşılık çeviride bitişik ve aynı sırada geçmiyorsa ya da zaten kalın olan bölüme değmiyorsa dokunulmaz.
function lxTrGrow(h,trs){if(!/<b>/.test(h)||/<(?!\/?b>)/.test(h))return h;const R=[];let t='',o=-1;h.split(/(<\/?b>)/).forEach(x=>{if(x==='<b>')o=t.length;else if(x==='</b>'){if(o>=0&&t.length>o)R.push([o,t.length]);o=-1}else t+=x});if(!R.length)return h;
 const W=[];t.replace(/(&[a-z#0-9]+;)|([\p{L}]+)/giu,(m,e,w,at)=>{if(w)W.push([at,at+w.length,w.toLocaleLowerCase('tr')]);return m});const add=[];
 for(const term of new Set(trs.flatMap(x=>String(x||'').replace(/<[^>]*>/g,' ').replace(/\([^)]*\)/g,' ').split(/[\/\n,;]/).map(y=>y.replace(/^\s*\d+[.)]\s*/,'').trim())))){const S=lxTrStems(term);if(S.length<2)continue;
  for(let i=0;i+S.length<=W.length;i++){const g=W.slice(i,i+S.length);if(!g.every((x,j)=>lxTrHit(x[2],S[j])&&(!j||/^\s+$/.test(t.slice(g[j-1][1],x[0])))))continue;const a=g[0][0],z=g[g.length-1][1];if(R.some(r=>r[0]<z&&r[1]>a))add.push([a,z])}}
 if(!add.length)return h;const M=[];R.concat(add).sort((a,b)=>a[0]-b[0]).forEach(r=>{const l=M[M.length-1];if(l&&r[0]<=l[1])l[1]=Math.max(l[1],r[1]);else M.push([...r])});
 let out='',at=0;for(const[a,z]of M){out+=t.slice(at,a)+'<b>'+t.slice(a,z)+'</b>';at=z}return out+t.slice(at)}
function lxTrHl(t,isHtml,w,i,n,tr,base){let h=String(t==null?'':t);try{h=isHtml||/<\/?(?:b|strong)\b/i.test(h)?keepB(h):esc(h);  const fam=[],put=x=>{if(x&&!fam.includes(x))fam.push(x)};put(w);put(base);try{[w,base].forEach(x=>{let p=x&&x.of&&D.words[x.of];put(p);if(p&&p.of)put(D.words[p.of])})}catch(e){}
  const G=x=>lxTrGrow(x,[tr,...fam.map(x=>x&&x.tr)]);if(/<b>/.test(h))return G(h);
  const key=lxTrPlain(h);if(key)for(const x of fam)for(const c of lxTrBolds(x))if(lxTrPlain(c)===key)return G(c);
  const src=tr||(w&&w.tr)||(base&&base.tr)||'';let r=trBold(h,src,i||0,n||1);if(r===h)for(const x of fam){if(!x||!x.tr||x.tr===src)continue;r=trBold(h,x.tr,-1,0);if(r!==h)break}return r}catch(e){return h}}

// Geri al çubuğu: son seviye değişikliğini 6 sn içinde geri alır
let undoT=null;
function undoBar(msg,snap){let b=document.getElementById('undob');if(b)b.remove();b=document.createElement('div');b.id='undob';b.className='undob';b.innerHTML=`<span>${esc(msg)}</span><button>↩ Geri al</button>`;document.body.append(b);
 /* v730: geri al çubuğu küçük ve kısa süreli (3,5 sn) */clearTimeout(undoT);undoT=setTimeout(()=>b.remove(),2000);
 b.querySelector('button').onclick=()=>{for(const[kk,v]of Object.entries(snap)){const cur=D.words[kk];if(v&&cur){for(const x of Object.keys(cur))delete cur[x];Object.assign(cur,v)}else if(v)D.words[kk]=v;else delete D.words[kk]}save();b.remove();clearTimeout(undoT);toast('Geri alındı');
  if(tab=='dict'&&$('#dlist')){const host=dhost(),y=scrollY,g=window.dGone||{};let back=0;for(const kk of Object.keys(snap)){const e=g[kk];if(e&&host._res&&!host._res.some(x=>x[0]===kk)){const i=Math.min(e[0],host._res.length);host._res.splice(i,0,e[1]);delete g[kk];back++;
   if(i>=host._a&&i<=host._n){const list=$('#dlist'),ref=list.children[i-host._a]||null,tmp=document.createElement('div');tmp.innerHTML=rowHtml(kk,D.words[kk]);const row=tmp.firstChild;list.insertBefore(row,ref);host._n++;dictBind([row])}else if(i<host._a){host._a++;host._n++}}}
  if(back){dictFoot();const c=$('#dcount');if(c)c.textContent=c.textContent.replace(/^[\d.]+ sonuç/,host._res.length.toLocaleString('tr')+' sonuç')}else dictRefreshRows()}else draw()}}

// Anlamlar: her anlam ayrı renkte (gece modunda karanlıkta okunur tonlar). Türkçe ile İngilizce aynı sırada eşleşir.
// Anlam bazlı seviye: her numaralı anlamın kendi seviyesi (w.sl), kelimenin seviyesi en zayıf anlamdan gelir
const senseList=tr=>String(tr||'').split(/\s+\/\s+|\n/).map(y=>y.trim()).filter(Boolean);
function senseOfCtx(T,tr,s,alt){if(!tr||!T||T.length<2)return null;const toks=[...mtoks(tr)];let best=null,bs=0,tie=false;
 T.forEach((t,i)=>{let sc=0;const hid=new Set(mtoks((alt&&alt[i])||''));for(const a of [...mtoks(t.replace(/^\s*\d+[.)]\s*/,'')),...hid])for(const b of toks){const w=hid.has(a)?1:3;if(a.length>=4){if(b.startsWith(a.slice(0,Math.max(4,a.length-3)))){sc+=w;continue}}else if(b===a||(b.startsWith(a)&&b.length<=a.length+3)){sc+=w;continue}const va=trVerb(a);if(va&&va===trVerb(b))sc+=w}
  if(sc>bs){bs=sc;best=i;tie=false}else if(sc&&sc===bs)tie=true});return bs&&!tie?best:null}
// Gizli karşılık listesi (w.alt = {anlamSırası: "karşılık, karşılık"}): kartta/sözlükte/dışa aktarımda görünmez, yalnız cümleye göre anlam seçmede kullanılır. Şişmesin diye sınırlı.
const ALT_MAX=10,ALT_LEN=26;
function altAdd(w,i,list){if(!w||!(i>=0))return 0;const vis=new Set(senseList(w.tr).flatMap(t=>t.replace(/^\s*\d+[.)]\s*/,'').split(/\s*[,;]\s*/)).map(x=>x.toLocaleLowerCase('tr'))),cur=String((w.alt||{})[i]||'').split(/\s*,\s*/).filter(Boolean),have=new Set([...cur.map(x=>x.toLocaleLowerCase('tr')),...vis]);let n=0;for(let x of list){x=String(x||'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').replace(/[\/;]/g,',').trim().toLocaleLowerCase('tr');if(!x||x.length>ALT_LEN||/,/.test(x)||have.has(x)||cur.length>=ALT_MAX)continue;cur.push(x);have.add(x);n++}if(n){w.alt=w.alt||{};w.alt[i]=cur.join(', ');w.amod=Date.now()}return n}
// ➕ Anlam ekle: cümledeki çeviriden ya da elle bir Türkçe karşılığı kelimeye ekler (mevcut anlamın yanına ya da yeni anlam olarak)
function addMeanOpen(){const n=window._sn;if(!n)return;let b=document.getElementById('addmb');if(b){b.remove();return}const own=D.words[n.ok];if(!own)return;
 const T=senseList(own.tr),toks=[...new Set((String(n.ctxTr||'').match(/[\p{L}]+/gu)||[]).filter(x=>x.length>=4))].slice(0,14);
 b=document.createElement('div');b.id='addmb';b.className='addmb';
 b.innerHTML=`<small>Türkçe karşılık: cümle çevirisinden dokun ya da yaz</small>${toks.length?`<div class="addmc">${toks.map(t=>`<button type="button" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>`:''}<input id="addmi" autocomplete="off" placeholder="örn. pekâlâ">${T.length>1?`<label class="addml">Hangi anlamın yanına?<select id="addms">${T.map((t,i)=>`<option value="${i}" ${i===(n.ctxI!=null?n.ctxI:0)?'selected':''}>${i+1}. ${esc(cleanM(t))}</option>`).join('')}</select></label>`:''}<div class="addmr"><button type="button" onclick="addMeanDo('merge')">Anlamın yanına ekle</button><button type="button" onclick="addMeanDo('new')">Yeni anlam olarak ekle</button><button type="button" onclick="addMeanDo('alt')" title="Kartta görünmez; yalnızca cümleye göre anlam seçmede kullanılır">Gizli karşılık</button></div>`;
 const am=document.getElementById('ankim');(am||document.getElementById('sh')).after(b);b.querySelectorAll('.addmc button').forEach(x=>x.onclick=()=>{const i=document.getElementById('addmi'),t=x.dataset.t,ws=i.value.split(/\s+/).filter(Boolean),at=ws.indexOf(t);if(at>=0)ws.splice(at,1);else ws.push(t);i.value=ws.join(' ');x.classList.toggle('on',at<0)});setTimeout(()=>{const i=document.getElementById('addmi');if(i)i.focus()},50)}
function addMeanDo(mode){const n=window._sn,inp=document.getElementById('addmi');if(!n||!inp)return;const own=D.words[n.ok];if(!own)return;const val=inp.value.trim().replace(/\s*\/\s*/g,', ');if(!val){toast('Önce bir karşılık yaz ya da seç');return}
 const T=senseList(own.tr).map(x=>x.replace(/^\s*\d+[.)]\s*/,'')),low=val.toLocaleLowerCase('tr'),has=t=>t.split(/\s*[,;]\s*/).some(p=>p.toLocaleLowerCase('tr')===low);
 if(mode==='alt'){const s=document.getElementById('addms'),ix=s?+s.value:(n.ctxI!=null?n.ctxI:0);if(altAdd(own,ix,[val])){save();const b0=document.getElementById('addmb');if(b0)b0.remove();toast('✓ Gizli karşılık eklendi: kartta görünmez, anlam seçmede kullanılır')}else toast('Bu karşılık zaten var');return}
 if(T.some(has)){toast('Bu karşılık kartta zaten var');return}
 let idx;if(mode==='merge'&&T.length){const s=document.getElementById('addms');idx=s?+s.value:0;T[idx]=T[idx]+', '+val;const ch=D.words[n.ok+'#'+(idx+1)];if(ch&&ch.sn===idx+1)ch.tr=T[idx]}
 else{idx=T.length;T.push(val);if(T.length>1){if(!own.sl){own.sl={};for(let j=0;j<T.length-1;j++)own.sl[j]=own.s==2?5:(own.lv||1)}own.sl[idx]=1;try{setLevel(own,Math.min(...Object.values(own.sl)))}catch(e){}}}
 own.tr=T.join(' / ');own.amod=Date.now();try{setNoteField(own,'Türkçe',own.tr)}catch(e){}
 const te=document.getElementById('tr');if(te)te.value=own.tr;const am=document.getElementById('ankim');if(am){am.innerHTML=senseHtml(own.tr,own.en,{sl:own.sl,ci:idx,rd:own.rd,cp:!!(n&&n.ctxS),def:own.def});try{bindSl()}catch(e){}}
 if(own.alt){const lv=val.toLocaleLowerCase('tr');for(const k of Object.keys(own.alt)){own.alt[k]=String(own.alt[k]).split(/\s*,\s*/).filter(x=>x&&x.toLocaleLowerCase('tr')!==lv).join(', ');if(!own.alt[k])delete own.alt[k]}}
 if(mode==='new'){delete own.sgk;delete own.altk}
 n.ctxI=idx;save();try{DV++;senseSync()}catch(e){}bgRefresh();const b=document.getElementById('addmb');if(b)b.remove();toast(mode==='merge'?'✓ Karşılık eklendi':'✓ Yeni anlam eklendi'+(own.note?' · cümlesi Eksik cümle kontrolünde görünür':''))}
// Cümle çevirisine göre bu cümlede geçen anlamı seçer (yoksa ilk anlam)
function ctxMean(w,tr,cx){if(cx&&cx.s&&typeof lxCtx==='function'){try{const r=lxCtx(cx.l,cx.word,w,cx.s,tr);if(r.sure){if(r.i==null&&r.part)return r.part;if(r.i!=null){const m=cleanM(r.SL[r.i]||''),ps=m.split(/\s*,\s*/).filter(Boolean),h=r.part?ps.findIndex(p=>p.toLocaleLowerCase('tr')===String(r.part).toLocaleLowerCase('tr')):-1;return h>0?[ps[h],...ps.filter((_,j)=>j!==h)].join(', '):m}}}catch(_){}}const SL=senseList(w&&w.tr);let i=0;if(SL.length>1&&tr){try{const c=senseOfCtx(SL,tr,'',w.alt);if(c!=null)i=c}catch(_){}}const m=cleanM(SL[i]||SL[0]||'');if(!tr)return m;const parts=m.split(/\s*,\s*/).filter(Boolean);if(parts.length<2)return m;const T=[...mtoks(tr)],hit=parts.findIndex(p=>[...mtoks(p)].some(a=>a.length>=3&&T.some(b=>b.startsWith(a.slice(0,Math.max(3,a.length-2))))));if(hit<=0)return m;return [parts[hit],...parts.filter((_,j)=>j!==hit)].join(', ')}
// Bu cümledeki anlam zaten bilinen (✓) bir anlamsa kelime cümle altındaki öğrenme listesinde gösterilmez
// Cümle satırındaki seviye dairesi: kelimenin bu cümledeki anlamının seviyesi (anlam bulunamazsa kelime seviyesi).
function ctxLv(w,tr,cx){const b=w&&w.of&&D.words[w.of]?D.words[w.of]:w;if(!b)return 1;let L=b.lv||1;if(cx&&cx.s&&typeof lxCtx==='function'){try{const r=lxCtx(cx.l,cx.word,b,cx.s,tr);/* v854: yazılan anlam ile seviye hep AYNI anlamın (eskiden kesin olmayan anlamın yanına kartın genel seviyesi yazılıyordu) */if(r.i!=null&&r.SL.length>1){const v=lxSenseLv(b,r.i);if(v>=1&&v<=5)return v}if(r.sure)return L}catch(_){}}try{const SL=senseList(b.tr);if(tr&&SL.length>1){const c=senseOfCtx(SL,tr,'',b.alt);if(c!=null){const v=lxSenseLv(b,c);if(v>=1&&v<=5)L=v}}}catch(e){}return L}
function ctxKnown(w,tr,cx){const b=w&&w.of&&D.words[w.of]?D.words[w.of]:w;if(b&&cx&&cx.s&&typeof lxCtx==='function'){try{const r=lxCtx(cx.l,cx.word,b,cx.s,tr);/* v854: anlam çeviriden kesinleşmese de gösterilecek anlam biliniyorsa kelime öğreniliyor sayılmaz (metin rengiyle aynı) */if(r.i!=null&&r.SL.length>1&&lxSenseLv(b,r.i)>=5)return true;if(r.sure)return false}catch(_){}}if(!b||!tr)return false;const SL=senseList(b.tr);if(SL.length<2)return false;let c=null;try{c=senseOfCtx(SL,tr,'',b.alt)}catch(e){}return c!=null&&lxSenseLv(b,c)>=5}
// v909 (Pilot: "sadece ikinci anlama bayrak eklemek istiyorum"): bayrak ANLAM bazında da konur. Kök kartta w.fr (resim hatası) / w.fy (metin hatası) = anlam sıraları (0'dan).
// Kartın tamamının bayrağı (w.flag) ayrıdır. Anlam kartında (kök#n) kalmış eski bayrak da açık görünür, kapatınca o da kalkar.
window.lxSfl=(w,f)=>{const a=w&&!w.of&&!w.sn&&(f===1?w.fr:w.fy);return Array.isArray(a)?a:[]};
function lxSenseFlag(i,f){const n=window._sn,w=n&&D.words[n.ok],c=n&&D.words[n.ok+'#'+(i+1)];return!!w&&(lxSfl(w,f).includes(i)||!!(c&&c.of===n.ok&&c.flag===f))}
window.lxSenseFlagSet=function(k,i,f){const w=D.words[k],c=D.words[k+'#'+(i+1)],F=f===1?'fr':'fy';if(!w)return false;const s=new Set(lxSfl(w,f)),old=!!(c&&c.of===k&&c.flag===f),on=!(s.has(i)||old);if(on)s.add(i);else{s.delete(i);if(old){c.flag=0;c.amod=Date.now()}}
 if(s.size)w[F]=[...s].sort((a,b)=>a-b);else delete w[F];if(f===1&&!on&&w.rd){w.rd=w.rd.filter(j=>j!==i);if(!w.rd.length)delete w.rd}w.amod=Date.now();save();try{DV++}catch(_){}try{lxDictRowRefresh&&lxDictRowRefresh([k])}catch(_){}
 const g=localStorage.getItem('lexora-gclient');toast(on?`${i+1}. anlam: ${f===1?'resim':'metin'} hatası işaretlendi`+(g?f===1?' · yalnız bu resim yeniden çizilecek':' · otomatik düzeltilecek':''):`${i+1}. anlamın bayrağı kaldırıldı`);return on};
function slPills(i,sl,ci,rd,cp){const v=sl&&sl[i];return`<div class="slv">${ci===i?'<span class="ctxl"><span class="ctxb">bu cümlede</span></span>':cp?`<button type="button" class="ctxp" data-ci="${i}" title="Bu cümlede bu anlamda" aria-label="Bu cümlede ${i+1}. anlamda"><svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path d="M3 5h26v17H14l-6 6v-6H3Z" fill="#3b82f61f" stroke="#3b82f6" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 11h5M20 11h4M8 16.5h16" stroke="#8a94a3" stroke-width="2" stroke-linecap="round"/><path d="M15 11h3" stroke="#3b82f6" stroke-width="3.4" stroke-linecap="round"/></svg></button>`:''}${[[1,'Resim hatası'],[2,'Metin hatası']].map(([f,n])=>{const on=lxSenseFlag(i,f);return`<button type="button" class="sfb f${f}${on?' on':''}" data-i="${i}" data-sf="${f}" aria-pressed="${on}" title="${i+1}. anlam: ${n}" aria-label="${i+1}. anlam: ${n}">${lxFlagShape(f,on)}</button>`}).join('')}${[1,2,3,4,5].map(n=>`<button data-i="${i}" data-l="${n}" class="${v==n?'on l'+n:''}">${n==5?'✓':n}</button>`).join('')}</div>`}
// Kelime penceresi açıkken (anlam seviyesi/yeni anlam) arkadaki cümle/video kelime listesini hemen yeniler; pencereyi kapatmaz.
function bgRefresh(){try{DV++;if(typeof tab!=='undefined'&&tab=='vlesson'){vlRefresh()}else{const x=D.texts&&D.texts[cur];if(x&&document.querySelector('#p .vswr'))sentMode(x)}}catch(_){}}
function bindSl(){document.querySelectorAll('#sh .slv .ctxp').forEach(b=>b.onclick=e=>{e.stopPropagation();const n=window._sn;if(!n||!n.ctxS)return;const i=+b.dataset.ci,te=document.getElementById('tr'),ee=document.getElementById('en'),own=D.words[n.ok]||{},tr=te?te.value:(own.tr||''),en=ee?ee.value:(own.en||''),T=senseList(tr);if(!T[i])return;
  D.ctxSense=D.ctxSense||{};D.ctxSense[ctxSenseKey(n.l,n.word,n.ctxS)]={m:i+1,tr:'',st:String(T[i]).replace(/^\s*\d+[.)]\s*/,'').trim(),u:1,at:Date.now()};n.ctxI=i;const sv=D.words[n.k];if(sv&&sv.seen&&sv.seen[0])sv.seen[0].si=i;save();
  const am=document.getElementById('ankim');if(am){am.innerHTML=senseHtml(tr,en,{sl:own.sl,ci:i,rd:own.rd,cp:true,def:own.def});bindSl()}try{lxDecorRefresh(n.word)}catch(_){}toast(`📍 Bu cümlede ${i+1}. anlam olarak işaretlendi`)});
 document.querySelectorAll('#sh .slv .sfb').forEach(b=>b.onclick=e=>{e.stopPropagation();const n=window._sn;if(!n||!D.words[n.ok])return;const i=+b.dataset.i,f=+b.dataset.sf,on=lxSenseFlagSet(n.ok,i,f);b.classList.toggle('on',on);b.innerHTML=lxFlagShape(f,on);b.setAttribute('aria-pressed',on)});
 document.querySelectorAll('#sh .slv button[data-l]').forEach(b=>b.onclick=e=>{e.stopPropagation();const n=window._sn;if(!n)return;const i=+b.dataset.i,lv=+b.dataset.l,own=D.words[n.ok];
 if(!own||!(own.s==1||own.s==2)){window._slPend={i,l:lv};window._snPut&&window._snPut(lv);return}
 const ov=own.s==2?5:(own.lv||1);if(!own.sl){own.sl={};senseList(own.tr).forEach((_,j)=>own.sl[j]=ov)}own.sl[i]=lv;try{const c=D.words[n.ok+'#'+(i+1)];if(c&&c.of===n.ok){const of=c.of;delete c.of;try{setLevel(c,lv)}finally{c.of=of}c.susp=lv>=5}}catch(_){}const m=Math.min(...Object.values(own.sl));setLevel(own,m);if(n.k!==n.ok&&D.words[n.k]&&!D.words[n.k].of&&D.words[n.k].note)setLevel(D.words[n.k],m);if(m>ov&&m<5)logAct('up',m-ov,n.l);if(ov<5&&m===5)logAct('kn',1,n.l);save();
 /* v924: yalnız seviye düğmeleri; bayrakların sınıfı silinmez */document.querySelectorAll(`#sh .slv button[data-i="${i}"][data-l]`).forEach(x=>x.className=+x.dataset.l===lv?'on l'+lv:'');document.querySelectorAll('#sh .lvl button').forEach(x=>x.classList.toggle('on',+x.dataset.l===m));
 toast(`${i+1}. anlam → ${lv==5?'biliniyor':'seviye '+lv} · kelime: ${m==5?'biliniyor':'seviye '+m}`);bgRefresh();try{lxDecorRefresh(own.w||String(n.ok||'').slice(3));if(n.k&&n.k!==n.ok)lxDecorRefresh(String(n.k).slice(3))}catch(_){}})}
function senseHtml(tr,en,o){o=o||{};const T=senseList(tr),E=senseList(en);if(!T.length&&!E.length)return'';const L=o.l||(window._sn&&window._sn.l)||(typeof lang==='function'?lang():'en'),ord=typeof lxMeanOrder==='function'?lxMeanOrder('dc'):['tr','en','syn'],multi=T.length>1,pl=i=>multi?slPills(i,o.sl,o.ci,o.rd,o.cp):'',cc=i=>multi&&o.ci===i?' ctxs':'';
 // v817: İngilizce açıklama (Görünüm → Sözlük → "İngilizce açıklama"), yalnız anlam sayısı tutuyorsa
 const F=o.def&&typeof lxDictShow==='function'&&lxDictShow('Def')?lxDefList(o.def):[],df=i=>F.length===Math.max(1,T.length)&&F[i]?`<div class="aen adef">${esc(F[i])}</div>`:'';
 // v794: anlam satırları Sözlük penceresi ayarındaki sırayla (Türkçe / İngilizce / dersin dilinde eş anlamlı); ilk satır numarayı taşır
 const rows=(t,e,n)=>{const[a,b]=ord.includes('syn')&&ord.indexOf('syn')===ord.indexOf('en')+1?[e,'']:lxEnSplit(e||'',L),x={tr:t,en:a,syn:b};let ks=ord.filter(k=>x[k]);if(!ks.length)ks=[t?'tr':'en'];return ks.map((k,j)=>`<div class="${k==='tr'?'atr':'aen'}${k==='syn'?' asy':''}${(j===0)!==(k==='tr')?(j?' mn2':' mn1'):''}">${n&&!j?`<b class="snum">${n}.</b> `:''}${esc(x[k]||'')}</div>`).join('')};
 if(T.length<=1&&E.length<=1)return rows(T[0],E[0])+df(0);
 if(T.length===E.length||(E.length&&E.length===T.length-1))return T.map((t,i)=>`<div class="sense mt${i%5}${cc(i)}">${rows(t,E[i],i+1)}${df(i)}${pl(i)}</div>`).join('');
 const tb=T.map((t,i)=>`<div class="sense${cc(i)}"><div class="atr mt${i%5}"><b class="snum">${i+1}.</b> ${esc(t)}</div>${pl(i)}</div>`).join(''),eb=E.length&&ord.includes('en')?`<div class="aen">${E.map((e,i)=>`<span class="mt${i%5}">${esc(e)}</span>`).join(' / ')}</div>`:'';return ord.indexOf('en')===0?eb+tb:tb+eb}

// Metni dokunulabilir kelimelere böler. Harf içermeyen parçalar kelime sayılmaz (tire, sayı).
// Depoda olmayan özel adlar (cümle ortasında büyük harfle başlayan: Neil, London) ve kısaltmalar (NTSB, NATO) otomatik yok sayılır: mavi görünmez.
// v362: büyük harfle başlayan ama sıradan bir kelimenin (ör. başlıkta "Costed") özel ad sanılmaması için: küçük harfli hali (ya da yalın kökü) kelime deposunda var mı?
function lxCommonWord(lw,l){const h=x=>!!D.words[l+':'+x];if(h(lw))return true;for(const[suf,add]of[['ed',''],['ed','e'],['d',''],['ing',''],['ing','e'],['s',''],['es',''],['ies','y'],['ly',''],['er',''],['est',''],['ness',''],['ment','']])if(lw.length-suf.length>=3&&lw.endsWith(suf)&&h(lw.slice(0,lw.length-suf.length)+add))return true;return false}
function autoIgn(p,parts,i,l){const caps=x=>!!x&&/\p{Lu}/u.test(x)&&x===x.toUpperCase()&&x.length>1;if(caps(p)){if(/['’]/.test(p))return false;const nb=[parts[i-2],parts[i+2],parts[i-4],parts[i+4]].filter(x=>x&&/\p{L}/u.test(x));return!nb.some(x=>x===x.toUpperCase())}if(!/^\p{Lu}/u.test(p)||p==='I'||/^I['’]/.test(p))return false;if(l==='de')return false;if(/-/.test(p)&&p.split('-').some(q=>/^\p{Ll}/u.test(q)))return false;if(l&&lxCommonWord(p.toLowerCase(),l))return false;
 if(!parts._low){const lo=new Set();for(let j=1;j<parts.length;j+=2){const q=parts[j];if(/^\p{Ll}/u.test(q))lo.add(q.toLowerCase())}parts._low=lo}if(parts._low.has(p.toLowerCase()))return false;
 let prev='';for(let j=i-1;j>=0;j--){prev=parts[j]+prev;if(/\S/.test(prev))break}return!(i===1&&!/\S/.test(parts[0]))&&!/[.!?:;"“”«»(\[—–‘'’-]\s*$|\n\s*$/.test(prev)&&/\S/.test(prev)}
// Metin hatası düzeltme: "occur-even", "on-that" gibi yanlışlıkla tireyle birleşmiş kelimeler (aslında — tire) ayrı kelime gösterilir
const HYS=new Set('even that which who whom whose and but or then this these those there it its they we you he she is was are were the an if when because although though while yet not also'.split(' ')),HYA=new Set(['that','and','but','which','who','because','although']);
function fixHy(t,l){return String(t||'').replace(/(?<![\p{L}'’-])(\p{L}{2,})-(\p{L}{2,})(?![\p{L}'’-])/gu,(m,a,b)=>(!D.words[l+':'+m.toLowerCase()]&&(HYS.has(b.toLowerCase())||HYA.has(a.toLowerCase())))?a+'\u2009—\u2009'+b:m)}
// v412: ÖZEL İSİM (Rob). Büyük/küçük harf duyarlı: "Rob" ad olur, küçük harfli "rob" fiil olarak kalır.
// Kesin kurallar (kelime listende olsa bile geçerli): dersteki konuşmacı etiketleri ("Rob: ...", en az 2 kez), "I'm Rob / my name is Rob / called Rob" ipuçları, elle işaret (D.pn).
const PN_LABEL=new Set('note notes example examples question questions answer answers tip tips warning hint exercise summary vocabulary quiz task step part chapter lesson title dialogue dialog conversation text transcript translation listen read speaker narrator q a frage antwort beispiel hinweis tipp übung aufgabe notiz lektion kapitel zusammenfassung vokabeln lösung all both everyone everybody together man woman boy girl men women host guest presenter interviewer waiter customer teacher student doctor patient mother father alle beide zusammen mann frau junge mädchen moderator lehrer schüler kunde kellner arzt mutter vater все оба вместе мужчина женщина мальчик девочка ведущий гость учитель ученик врач мама папа вопрос ответ пример примечание совет упражнение диалог текст'.split(' '));
const PN_CUE={en:/(?:\b(?:i['’]m|i am|my name is|name['’]s|called|named|this is|mr|mrs|ms|miss|dr)\b\.?,?\s+)$/i,de:/(?:\b(?:ich hei(?:ß|ss)e|mein name ist|herr|frau)\s+)$/i,ru:/(?:(?:меня зовут|зовут)\s+)$/i};
const _spkC=new WeakMap();
function lxSpeakers(x){if(!x)return new Set();const src=(x.cues&&x.cues.length)?x.cues.map(c=>c&&c.t||'').join('\n'):(x.t||''),key=src.length+'|'+x.l,c=_spkC.get(x);if(c&&c.key===key)return c.set;
 const cnt=new Map(),re=/(?:^|\n|[.!?]["”']?[ \t]+)[ \t]*(\p{Lu}[\p{L}\p{M}'’-]{1,19}):(?=\s)/gu;let m;while((m=re.exec(src))){const n=m[1].toLowerCase();cnt.set(n,(cnt.get(n)||0)+1)}
 const set=new Set();cnt.forEach((v,n)=>{if(v>=2&&!PN_LABEL.has(n))set.add(n)});_spkC.set(x,{key,set});return set}
function lxPn(p,parts,i,l){if(!p||!/^\p{Lu}/u.test(p)||p==='I'||/^I['’]/.test(p))return null;const o=D.pn&&D.pn[l+':'+p];if(o===1)return true;if(o===0)return false;
 if(p===p.toUpperCase()&&p.length>1)return null;
 const X=window.__pnX||(typeof cur!=='undefined'&&D.texts[cur]);if(X&&X.l===l&&lxSpeakers(X).has(p.toLowerCase()))return true;
 const cue=PN_CUE[l];if(cue){const prev=parts.slice(Math.max(0,i-8),i).join('');if(cue.test(prev)){if(!parts._low){const lo=new Set();for(let j=1;j<parts.length;j+=2){const q=parts[j];if(/^\p{Ll}/u.test(q))lo.add(q.toLowerCase())}parts._low=lo}if(!parts._low.has(p.toLowerCase()))return true}}
 if(lxEchoName(p,parts,i,l))return true;
 return null}
// v651: kelime penceresinde (okurken ve sözlükte) hata bayrakları: 🟥 resim hatası, 🟨 metin hatası (dokununca açılır/kapanır)
window.lxFlagSet=function(k,f){const w=D.words[k];if(!w)return;w.flag=w.flag===f?0:f;w.amod=Date.now();save();try{DV++}catch(_){}try{lxDictRowRefresh&&lxDictRowRefresh([k])}catch(_){}toast(w.flag===1?'Resim hatası işaretlendi'+(localStorage.getItem('lexora-gclient')?' · yeniden çizilecekler arasına girdi':''):w.flag===2?'Metin hatası işaretlendi'+(localStorage.getItem('lexora-gclient')&&[1,2].includes(+w.s)?' · otomatik düzeltilecek':''):w.flag===3?'Kontrol edildi':'Bayrak kaldırıldı')};
function lxFlagRow(k){const w=D.words[k],lv=document.querySelector('#sh .lvl');if(!w||!(w.s>=1&&w.s<=2)||!lv||document.getElementById('lxflags'))return;const at=document.getElementById('pnb')||lv;const f=w.flag||0;at.insertAdjacentHTML('afterend',`<div class="lx-flagrow" id="lxflags"><button type="button" class="${f===1?'on r':'r'}" data-f="1">${lxIcon('flagRed','lx-fl')}<span>Resim hatası</span></button><button type="button" class="${f===2?'on y':'y'}" data-f="2">${lxIcon('flagYellow','lx-fl')}<span>Metin hatası</span></button></div>`);document.querySelectorAll('#lxflags button').forEach(b=>b.onclick=()=>{lxFlagSet(k,+b.dataset.f);const n=D.words[k].flag||0;document.querySelectorAll('#lxflags button').forEach(x=>x.classList.toggle('on',+x.dataset.f===n))})}
function lxPnBtn(word,l,isPn,closeFn){if(isPn||!/^\p{Lu}/u.test(word)||/\s/.test(word)||(word===word.toUpperCase()&&word.length>1))return;const lv=document.querySelector('#sh .lvl');if(!lv||document.getElementById('pnb'))return;lv.insertAdjacentHTML('afterend','<button class="link" id="pnb" style="width:auto;display:block;margin:6px 0">👤 Özel isim olarak işaretle</button>');document.getElementById('pnb').onclick=()=>{lxPnSet(l,word,1);try{toast(`👤 ${word} özel isim`)}catch(e){}if(closeFn)closeFn()}}
window.lxPnSet=function(l,w,v){D.pn=D.pn&&typeof D.pn==='object'?D.pn:{};if(v==null)delete D.pn[l+':'+w];else D.pn[l+':'+w]=v;save();try{lxRerender()}catch(e){}};
const TOKRX=/([\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*)/u;
// Roma rakamı (CHAPTER I, Act IV, tek başına "II.") kelime değildir; "I" (ben) ise cümle içinde kelime olarak kalır
const RN_CUE=new Set('chapter part book act scene section volume vol canto no number kapitel teil buch akt abschnitt глава часть книга том акт'.split(' '));
function lxRoman(p,ap,ai){if(!/^[IVXLCDM]+$/.test(p))return false;if(p.length>1&&!/^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/.test(p))return false;
 if(ap.filter((x,j)=>j%2===1&&/\p{L}/u.test(x)).length===1)return true;
 const sep=ap[ai-1]||'',pw=ap[ai-2];return!!pw&&/^[\s.,:–—-]*$/.test(sep)&&RN_CUE.has(String(pw).toLowerCase())}
function tokHtml(t,l,ctx){const parts=fixHy(t,l).split(TOKRX),cx=ctx&&ctx.parts&&ctx.parts[ctx.pi]===String(t)&&parts.length===3?ctx:null;return parts.map((p,i)=>{if(i%2===0||!/\p{L}/u.test(p))return esc(p);const ap=cx?cx.parts:parts,ai=cx?cx.pi:i;if(lxRoman(p,ap,ai))return`<span class="rn">${esc(p)}</span>`;let c=wcls(l+':'+p.toLowerCase()),a='';const dw=D.words[l+':'+p.toLowerCase()],pn=lxPn(p,ap,ai,l);if(pn===true){c=dw&&dw.s===3?'s3':'s3 sa pn';a=' data-a="1" data-pn="1"'}else if(pn!==false&&c==='s0'&&!(dw&&dw.unign)&&autoIgn(p,ap,ai,l)){c='s3 sa';a=' data-a="1"'}return`<span class="w ${c}"${a}>${esc(p)}</span>`}).join('')}

// Open the existing editor at its level controls; retain per-sense grading handlers.
function wordLevelCard(word,src,l){card(word,src||word,l);const sheet=document.querySelector('#sh .lq'),head=sheet&&sheet.querySelector('.lqh'),levels=sheet&&sheet.querySelector('.lvl'),senses=sheet&&sheet.querySelector('#ankim');if(!head||!levels)return;sheet.scrollTop=0;const host=document.querySelector('#sh');if(host)host.scrollTop=0;levels.querySelector('button.on,button')?.focus({preventScroll:true})}


// v332: Cümleye göre anlam. Kelimenin bu cümledeki anlamını yapay zekâya seçtirir; listede yoksa anlam listesine ekler.
// Sonuç (kelime+cümle) başına bir kez sorulur ve D.ctxSense içinde saklanır.
function ctxSenseKey(l,word,s){let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return l+':'+String(word).toLowerCase()+'|'+(h>>>0).toString(36)}
function ctxSensePrompt(word,sent,T,l){const L=lxLangEn(l);return`You are a ${L}-Turkish linguist. Target word: "${word}". It appears in this sentence: "${String(sent).slice(0,300)}".
Known Turkish senses of the word (numbered): ${T.map((t,i)=>(i+1)+') '+t).join(' ; ')}.
Decide which meaning the word has in THIS sentence.
Return ONLY a JSON object: {"match": <number of the known sense that fits, or 0 if none fits>, "tr": "short Turkish meaning in this sentence, 1-3 words, synonyms comma separated", "en": "short English synonym(s) for this sense, comma separated"}`}
const ctxClean=(s,n)=>String(s||'').replace(/<[^>]*>/g,'').replace(/[.。]+$/,'').replace(/\s+/g,' ').trim().slice(0,n||60);
async function lxCtxSense(o){
 const sent=String(o.sent||'').trim();if(window._aiDown>Date.now())return;
 if(window._aiFresh&&(window._aiFresh===o.k||window._aiFresh===o.ok)){window._aiFresh=null;return}
 if(!sent||o.ctxI!=null||!o.ctx||!aiReady()||(typeof navigator!=='undefined'&&navigator.onLine===false))return;
 const T0=senseList(o.w.tr);if(!T0.length)return;
 const key=ctxSenseKey(o.l,o.word,sent),key2=o.ctxS&&o.ctxS!==sent?ctxSenseKey(o.l,o.word,o.ctxS):null;D.ctxSense=D.ctxSense||{};let r=(key2&&D.ctxSense[key2])||D.ctxSense[key];
 if(!r){const j=await aiJson(ctxSensePrompt(o.word,sent,T0,o.l));if(!j)return;
  r={m:Math.max(0,Math.min(T0.length,Math.round(+j.match)||0)),tr:ctxClean(j.tr),en:ctxClean(j.en),at:Date.now()};if(!r.m&&!r.tr)return;if(r.m)r.st=String(T0[r.m-1]||'').replace(/^\s*\d+[.)]\s*/,'').trim();
  D.ctxSense[key]=r;if(key2)D.ctxSense[key2]=r;const ks=Object.keys(D.ctxSense);if(ks.length>3000)ks.sort((a,b)=>D.ctxSense[a].at-D.ctxSense[b].at).slice(0,ks.length-2500).forEach(x=>delete D.ctxSense[x]);save();try{lxDecorRefresh(o.word)}catch(_){}}
 const am=document.getElementById('ankim'),n=window._sn;if(!am||!n||n.k!==o.k)return;
 const trEl=document.getElementById('tr'),enEl=document.getElementById('en'),own=D.words[o.ok];
 let tr=trEl?trEl.value:(o.w.tr||''),en=enEl?enEl.value:(o.w.en||'');const T=senseList(tr),E=senseList(en);let idx=-1,added=false;
 if(r.st){idx=T.findIndex(t=>String(t).replace(/^\s*\d+[.)]\s*/,'').trim()===r.st)}else if(r.m>=1&&r.m<=T.length)idx=r.m-1;
 if(idx<0&&r.tr){const low=r.tr.toLocaleLowerCase('tr');idx=T.findIndex(t=>t.toLocaleLowerCase('tr')===low);
  if(idx<0){idx=T.length;added=true;const aligned=E.length===T.length;tr=(tr.trim()?tr.trim()+' / ':'')+r.tr;if(aligned&&r.en)en=(en.trim()?en.trim()+' / ':'')+r.en;
   if(trEl){trEl.value=tr;trEl.dispatchEvent(new Event('input'))}if(enEl){enEl.value=en;enEl.dispatchEvent(new Event('input'))}
   o.w.tr=tr;o.w.en=en;o.w.amod=Date.now();if(own){own.tr=tr;own.en=en;if(own.note){setNoteField(own,'Türkçe',tr);setNoteField(own,'İngilizce',en)}}}}
 if(idx<0)return;
 n.ctxI=idx;o.ctx.si=idx;const sv=D.words[o.k];if(sv&&sv.seen)sv.seen.forEach(e=>{if(e.id===o.ctx.id&&e.s===o.ctx.s)e.si=idx});
 am.innerHTML=senseHtml(tr,en,{sl:(own||{}).sl,ci:idx,rd:(own||{}).rd,cp:!!(n&&n.ctxS),def:(own||{}).def});bindSl();save();
 if(added)toast('📍 Bu cümledeki anlam eklendi: '+r.tr)}

// v343: eski kayıtlarda örnek cümle yerine dersin tüm metni saklanmıştı (ders kelimeleri panelindeki hızlı seviye butonu). Bir kez onarılır.
function lxFixLongEx(){let n=0;try{for(const k in D.words){const w=D.words[k];if(!w||typeof w.ex!=='string'||w.ex.length<=260||/\s\/\s/.test(w.ex)||w.note)continue;const one=sentenceOf(w.ex,w.w||k.slice(3));w.ex=(one&&one.length<=300?one:w.ex.slice(0,200).replace(/\s+\S*$/,'')+'…');n++}if(n)save()}catch(e){}return n}
window.lxFixLongEx=lxFixLongEx;
// v349: kesme işareti/tire ile başlayan-biten sahte kelimeleri ('social → social) temizle; varsa mevcut kelimeyle birleştir
function lxFixEdgeWords(){let n=0;try{const ks=Object.keys(D.words);for(const k of ks){const i=k.indexOf(':'),l=k.slice(0,i),w=k.slice(i+1);if(!/^['’-]|['’-]$/.test(w))continue;const c=w.replace(/^['’-]+|['’-]+$/g,'');if(!c||!/\p{L}/u.test(c)){continue}const nk=l+':'+c,o=D.words[k];if(!D.words[nk]){if(o&&typeof o.tr==='string')o.tr=o.tr.replace(/^['’]+/,'');D.words[nk]=o}delete D.words[k];n++}}catch(e){}if(n){try{DV++;save()}catch(e){}}return n}
window.lxFixEdgeWords=lxFixEdgeWords;
setTimeout(()=>{if(typeof D!=='undefined')lxFixEdgeWords()},2600);
setTimeout(()=>{if(typeof D!=='undefined')lxFixLongEx()},2500);

// ====== v394: uzun bas + sürükle ile 2-3 kelimeyi doğrudan öbek olarak seç (tüm okuma yüzeyleri) ======
// Kısa dokunuş eskisi gibi kelime kartını açar; kelimeye ~0.35 sn basılı tutup parmağı komşu kelimelere kaydırınca aralık seçilir, bırakınca öbek kartı açılır.
(function(){const SEL='#txt .w,#vls .w,#vpage .w,#vsent .w';let st=null;
 const spanAt=(x,y)=>{const e=document.elementFromPoint(x,y);return e&&e.closest?e.closest('.w'):null};
 const ctxOf=span=>{const x=D.texts[cur];if(!x)return null;const row=span.closest('.vs,.vps');let src=x.t,ri=-1;
  if(x.cues&&x.cues.length&&(row||span.closest('#vsent'))){ri=row?+row.dataset.i:Math.max(0,typeof vlIdx==='number'?vlIdx:0);src=(x.cues[ri]||{}).t||x.t}
  return{x,src,ri,box:span.closest('.vt')||span.closest('#txt')}};
 const clear=()=>document.querySelectorAll('.w.lx-drag').forEach(e=>e.classList.remove('lx-drag'));
 const range=(sp,a0,c)=>{let lo=a0,hi=a0;if(c>a0){while(hi<c&&hi+1<sp.length&&gapOk(sp[hi],sp[hi+1]))hi++}else if(c<a0){while(lo>c&&lo-1>=0&&gapOk(sp[lo-1],sp[lo]))lo--}return[lo,hi]};
 const paint=()=>{clear();for(let i=st.lo;i<=st.hi;i++)st.sp[i].classList.add('lx-drag')};
 /* v860: yarım kalan seçim (ikinci parmak, ekran görüntüsü hareketi) çerçeveyi ekranda bırakmasın */const drop=()=>{if(st)clearTimeout(st.timer);st=null;clear()};
 document.addEventListener('touchstart',e=>{if(e.touches.length!==1){drop();return}const w=e.target.closest&&e.target.closest(SEL);if(!w){drop();return}if(st)clearTimeout(st.timer);clear();
  const c=ctxOf(w);if(!c||!c.box){st=null;return}const sp=wordSpans(c.box),a0=sp.indexOf(w);if(a0<0){st=null;return}
  const t=e.touches[0];st={x:t.clientX,y:t.clientY,c,sp,a0,lo:a0,hi:a0,on:false,w,timer:setTimeout(()=>{if(!st)return;st.on=true;window._lxSwAt=Date.now();try{navigator.vibrate&&navigator.vibrate(12)}catch(_){}paint()},350)}},{passive:true,capture:true});
 document.addEventListener('touchmove',e=>{if(!st)return;const t=e.touches[0];if(!st.on){if(Math.hypot(t.clientX-st.x,t.clientY-st.y)>12){clearTimeout(st.timer);st=null}return}
  e.preventDefault();e.stopPropagation();/* v860: seçim sürerken sayfa çevirme kaydırması sayılmaz */window._lxSwAt=Date.now();const w=spanAt(t.clientX,t.clientY);if(!w)return;const c=st.sp.indexOf(w);if(c<0)return;const[lo,hi]=range(st.sp,st.a0,c);if(lo!==st.lo||hi!==st.hi){st.lo=lo;st.hi=hi;paint()}},{passive:false,capture:true});
 const end=e=>{if(!st)return;clearTimeout(st.timer);const s=st;st=null;if(!s.on){clear();return}try{e.preventDefault();e.stopPropagation()}catch(_){}clear();window._lxSwAt=Date.now();
  try{if(tab==='vlesson'){if(s.c.ri>=0)vlTapIdx=s.c.ri;vlCardPause()}else rdStop()}catch(_){}
  window._lxNoClick=Date.now();openSel(s.sp,s.lo,s.hi,s.a0,s.c.src,s.c.x.l)};
 document.addEventListener('touchend',end,{passive:false,capture:true});
 /* v860: tarayıcı dokunuşu yarıda keserse (Android uzun basış) 2+ kelimelik seçim kaybolmaz, öbek kartı yine açılır */
 document.addEventListener('touchcancel',e=>{if(st&&st.on&&st.hi>st.lo)end(e);else drop()},{capture:true});
 document.addEventListener('click',e=>{if(window._lxNoClick&&Date.now()-window._lxNoClick<600){e.stopPropagation();e.preventDefault();window._lxNoClick=0}},true);
 document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest(SEL))e.preventDefault()},true);
})();
// v798: 3:4'e yakın (±%15) kart resmi standart çerçeveyi doldurur
document.addEventListener('load',e=>{const t=e.target;if(t&&t.matches&&t.matches('.pgrid .pimg img.pic')&&t.naturalWidth){const r=t.naturalWidth/t.naturalHeight/.75;t.classList.toggle('fit34',r>.85&&r<1.18)}},true);
// v880 (Pilot): çok anlamlı kartta küçük resme kısa süre BASILI TUTUNCA resim ekranda büyür; v883: parmak kalkınca AÇIK KALIR, yeniden dokununca (ya da geri hareketiyle) kapanır. Tek dokunuş ve kaydırma büyütmez. Bütün diller aynı.
(function(){const SEL='#sh .pgrid .pimg img.pic',HOLD=350;let st=null;
 const zoomed=()=>document.getElementById('lxPicZoom'),off=()=>{if(!st)return;clearTimeout(st.tm);if(st.el)window._lxNoClick=Date.now();st=null};let shut=null;
 const open=()=>{const im=st&&st.im;if(!im||!im.isConnected||!im.naturalWidth){st=null;return}const r=im.naturalWidth/im.naturalHeight,w=Math.min(innerWidth*.94,innerHeight*.86*r),d=lxPicFly(im,null,w,w/r);if(!d){st=null;return}st.el=d;try{navigator.vibrate&&navigator.vibrate(12)}catch(_){}};
 // büyük resim açıkken dokunuş yalnız onu kapatır; alttaki karta geçmez (tıklama olayına kadar örtü durur)
 document.addEventListener('pointerdown',e=>{const z=zoomed();if(z){if(!st&&e.isPrimary)shut=z;e.stopPropagation();return}shut=null;off();const im=e.isPrimary&&!e.button&&e.target.closest&&e.target.closest(SEL);if(!im)return;st={im,id:e.pointerId,x:e.clientX,y:e.clientY,el:null,tm:setTimeout(open,HOLD)}},true);
 document.addEventListener('pointermove',e=>{if(st&&!st.el&&e.pointerId===st.id&&Math.hypot(e.clientX-st.x,e.clientY-st.y)>12)off()},true);
 for(const ev of['pointerup','pointercancel'])document.addEventListener(ev,e=>{if(st&&e.pointerId===st.id){off();return}if(shut&&e.isPrimary){const z=shut;shut=null;window._lxNoClick=Date.now();z.remove()}},true);
 addEventListener('blur',off);document.addEventListener('visibilitychange',off);
 document.addEventListener('touchmove',e=>{if(zoomed()&&e.cancelable){e.preventDefault();e.stopPropagation()}},{passive:false,capture:true});
 for(const ev of['contextmenu','dragstart'])document.addEventListener(ev,e=>{if(e.target.closest&&e.target.closest(SEL))e.preventDefault()},true);
})();
