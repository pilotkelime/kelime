// v1087 (kılavuz O49, ChatGPT 5. test: mice "fare avlamak", liegt "yalanlar", dem ",", se levanta "kaldırmak"):
// Hazır çeviri servisinin karşılığı cümleye uymuyorsa ne yazılacağı TEK yerden seçilir. Bütün okuma yüzeyleri, liste, balon, kart ve yeni kelimenin ilk anlamı bunu kullanır.
// Yeni dil = tabloya bir satır.
(function(){
const T=s=>{const o={};s.trim().split('\n').forEach(l=>{const i=l.indexOf(':');o[l.slice(0,i).trim()]=l.slice(i+1).trim()});return o};
/* ayrılan (de) ve dönüşlü (es) fiiller: sözlük biçimi → karşılıklar; birden çoksa çeviri seçer */
const VB={en:T(`can't bear:dayanamamak|katlanamamak
can't stand:dayanamamak|katlanamamak|tahammül edememek`),de:T(`anrufen:telefon etmek|aramak
anfangen:başlamak
ankommen:varmak|gelmek
annehmen:kabul etmek|varsaymak
angeben:belirtmek|övünmek
ansehen:bakmak|izlemek
anziehen:giymek|giyinmek|çekmek
anbieten:sunmak|teklif etmek
anmachen:açmak|yakmak
anschauen:bakmak|izlemek
anmelden:kaydolmak|kaydetmek|bildirmek
anhalten:durmak|durdurmak|sürmek
anpassen:uyarlamak|uymak
anfassen:dokunmak|ellemek
ankündigen:duyurmak|haber vermek
anzünden:yakmak|tutuşturmak
anstellen:işe almak|çalıştırmak|sıraya girmek
aufstehen:kalkmak|ayağa kalkmak
aufhören:bırakmak|durmak|bitmek
aufgeben:vazgeçmek|pes etmek|bırakmak
aufpassen:dikkat etmek|göz kulak olmak
aufwachen:uyanmak
aufmachen:açmak
aufräumen:toplamak|düzenlemek
auffallen:göze çarpmak|dikkat çekmek
auftreten:ortaya çıkmak|sahneye çıkmak
aufnehmen:kaydetmek|kabul etmek|almak
aufschreiben:not etmek|yazmak
aufhalten:durdurmak|alıkoymak|kalmak
aufwachsen:büyümek
auftauchen:ortaya çıkmak|belirmek
aufbauen:kurmak|inşa etmek
ausgehen:dışarı çıkmak|sönmek|bitmek
aussehen:görünmek
aussteigen:inmek
ausmachen:kapatmak|kararlaştırmak
ausgeben:harcamak
ausfallen:iptal olmak|dökülmek
ausschalten:kapatmak
ausprobieren:denemek
ausziehen:çıkarmak|soyunmak|taşınmak
ausdrücken:ifade etmek|sıkmak
ausfüllen:doldurmak
aussuchen:seçmek
ausführen:uygulamak|yürütmek
auswählen:seçmek
austauschen:değiştirmek|paylaşmak
ausreichen:yetmek|yeterli olmak
auslösen:tetiklemek|yol açmak
aussprechen:telaffuz etmek|dile getirmek
ausruhen:dinlenmek
einladen:davet etmek|yüklemek
einkaufen:alışveriş yapmak
einschlafen:uykuya dalmak|uyuyakalmak
einsteigen:binmek
einziehen:taşınmak|içeri çekmek
einstellen:ayarlamak|işe almak|durdurmak
einführen:tanıtmak|uygulamaya koymak|ithal etmek
einfallen:akla gelmek
einrichten:kurmak|döşemek|düzenlemek
einschalten:açmak|çalıştırmak
einsetzen:kullanmak|yerleştirmek|başlamak
eintreten:içeri girmek|gerçekleşmek|katılmak
einpacken:paketlemek|bavula koymak
abholen:gidip almak|almak
abfahren:hareket etmek|kalkmak
abnehmen:kilo vermek|azalmak|çıkarmak
abgeben:teslim etmek|vermek
abhängen:bağlı olmak|takılmak
ablehnen:reddetmek
abschließen:kilitlemek|bitirmek|tamamlamak
absagen:iptal etmek
abschalten:kapatmak|kafa dinlemek
abschneiden:kesmek
ablegen:çıkarmak|bırakmak|sınavı vermek
abbrechen:yarıda kesmek|kırılmak
mitnehmen:yanına almak|götürmek
mitbringen:yanında getirmek|getirmek
mitmachen:katılmak
mitkommen:birlikte gelmek
mitteilen:bildirmek
mitspielen:oyuna katılmak
vorstellen:tanıtmak|tanıştırmak|hayal etmek
vorbereiten:hazırlamak|hazırlanmak
vorschlagen:önermek
vorkommen:olmak|bulunmak|gibi gelmek
vorlesen:sesli okumak|okumak
vorziehen:tercih etmek
vorwerfen:suçlamak
zuhören:dinlemek
zumachen:kapatmak
zunehmen:artmak|kilo almak
zustimmen:katılmak|onaylamak
zusehen:seyretmek|izlemek
zugeben:itiraf etmek|kabul etmek
zuschauen:seyretmek|izlemek
zurückkommen:geri gelmek|dönmek
zurückgehen:geri gitmek|azalmak
zurückgeben:geri vermek|iade etmek
zurückkehren:geri dönmek|dönmek
zurückbringen:geri getirmek
zurückrufen:geri aramak
weggehen:gitmek|ayrılmak
wegnehmen:elinden almak
wegwerfen:atmak
weglaufen:kaçmak
losgehen:başlamak|yola çıkmak
losfahren:yola çıkmak
loslassen:bırakmak
feststellen:tespit etmek|fark etmek
festlegen:belirlemek
festhalten:sıkı tutmak|tutmak
stattfinden:yapılmak|gerçekleşmek
teilnehmen:katılmak
nachdenken:düşünmek
nachschauen:bakmak|kontrol etmek
nachholen:telafi etmek
herstellen:üretmek
hinweisen:dikkat çekmek|belirtmek
hinlegen:yatırmak|uzanmak|koymak
beibringen:öğretmek
beitragen:katkıda bulunmak
beitreten:üye olmak|katılmak
umziehen:taşınmak|üstünü değiştirmek
umsteigen:aktarma yapmak
umsetzen:uygulamak|hayata geçirmek
umdrehen:döndürmek|dönmek
umtauschen:değiştirmek
zusammenarbeiten:birlikte çalışmak
zusammenfassen:özetlemek
zusammenhängen:bağlantılı olmak
zusammenbrechen:çökmek|yıkılmak
weitermachen:devam etmek
weitergehen:devam etmek|ilerlemek
kennenlernen:tanışmak|tanımak
vorbeikommen:uğramak
vorbeigehen:geçip gitmek|geçmek
herunterladen:indirmek
herausfinden:bulmak|öğrenmek
durchführen:gerçekleştirmek|yapmak
durchsetzen:kabul ettirmek
durchlesen:baştan sona okumak
darstellen:göstermek|oluşturmak
wahrnehmen:algılamak|fark etmek
sich setzen:oturmak
sich fühlen:hissetmek
sich treffen:buluşmak
sich waschen:yıkanmak
sich beeilen:acele etmek
sich ärgern:kızmak|sinirlenmek
sich entscheiden:karar vermek
sich entschuldigen:özür dilemek
sich bewegen:hareket etmek|kıpırdamak
sich befinden:bulunmak
sich ändern:değişmek
sich verändern:değişmek
sich verlieben:âşık olmak
sich verabschieden:vedalaşmak
sich unterhalten:sohbet etmek|konuşmak
sich beschweren:şikâyet etmek
sich konzentrieren:odaklanmak
sich erholen:dinlenmek|iyileşmek
sich irren:yanılmak
sich lohnen:değmek
sich langweilen:sıkılmak
sich duschen:duş almak
sich verstecken:saklanmak
sich wundern:şaşırmak
sich legen:uzanmak|yatmak
sich interessieren:ilgilenmek
sich freuen:sevinmek
sich erinnern:hatırlamak
sich gewöhnen:alışmak
sich kümmern:ilgilenmek`),
es:T(`levantarse:kalkmak|ayağa kalkmak
acostarse:yatmak
despertarse:uyanmak
llamarse:adı olmak
ducharse:duş almak
bañarse:yıkanmak|yüzmek
lavarse:yıkanmak|yıkamak
vestirse:giyinmek
sentarse:oturmak
quedarse:kalmak
irse:gitmek|ayrılmak
sentirse:hissetmek
ponerse:giymek|takmak
divertirse:eğlenmek
dormirse:uykuya dalmak|uyuyakalmak
casarse:evlenmek
enamorarse:âşık olmak
olvidarse:unutmak
acordarse:hatırlamak
quejarse:şikâyet etmek
preocuparse:endişelenmek|merak etmek
relajarse:rahatlamak|dinlenmek
aburrirse:sıkılmak
enfadarse:kızmak|sinirlenmek
enojarse:kızmak|sinirlenmek
cansarse:yorulmak
despedirse:vedalaşmak
mudarse:taşınmak
peinarse:saçını taramak
afeitarse:tıraş olmak
maquillarse:makyaj yapmak
cepillarse:fırçalamak
quitarse:çıkarmak
equivocarse:yanılmak
arrepentirse:pişman olmak
atreverse:cesaret etmek
burlarse:alay etmek
caerse:düşmek
convertirse:dönüşmek
dedicarse:uğraşmak|yapmak
parecerse:benzemek
prepararse:hazırlanmak
alegrarse:sevinmek
callarse:susmak
reunirse:buluşmak|toplanmak
reírse:gülmek
tener hambre:aç olmak|acıkmak
tener sed:susamak
tener frío:üşümek
tener calor:sıcaklamak
tener sueño:uykusu gelmek
tener miedo:korkmak
tener razón:haklı olmak
tener prisa:acelesi olmak
tener suerte:şanslı olmak
tener cuidado:dikkat etmek
tener que:-mek zorunda olmak
hacer frío:hava soğuk olmak
hacer calor:hava sıcak olmak
hacer sol:hava güneşli olmak
hacer viento:rüzgârlı olmak
hacer buen tiempo:hava güzel olmak
hacer mal tiempo:hava kötü olmak`)};
/* çeviride karşılığı görünmeyen küçük kelimeler: ne işe yaradığı yazılır. YALNIZ servisin karşılığı çeviriye uymuyorsa kullanılır (das → "bu" çeviride geçiyorsa "bu" kalır) */
const ART='belirli artikel',FW={
 en:T(`the:${ART}\na:bir\nan:bir\nof:-in, -ın\nat:-de, -da\nto:-e, -a\nfrom:-den, -dan\nin:içinde\non:üzerinde\nis:-dır (olmak)\nare:-dır (olmak)\nwas:idi (olmak)\nwere:idi (olmak)`),
 de:T(`der:${ART}\ndie:${ART}\ndas:${ART}\nden:${ART}\ndem:${ART}\ndes:${ART}\nein:bir\neine:bir\neinen:bir\neinem:bir\neiner:bir\neines:bir\nsich:kendi (dönüşlü)\nmein:benim\nmeine:benim\nmeinen:benim\nmeinem:benim\nmeiner:benim\ndein:senin\ndeine:senin\ndeinen:senin\ndeinem:senin\ndeiner:senin\nsein:onun\nseine:onun\nseinen:onun\nseinem:onun\nseiner:onun\nseines:onun\nihr:onun, onların\nihre:onun, onların\nihren:onun, onların\nihrem:onun, onların\nihrer:onun, onların\nunser:bizim\nunsere:bizim\nunseren:bizim\nunserem:bizim\neuer:sizin\neure:sizin\nmir:bana\nmich:beni\ndir:sana\ndich:seni\nihm:ona\nihn:onu\nihnen:onlara\nuns:bizi, bize\nkein:hiç\nkeine:hiç\nkeinen:hiç\nkeinem:hiç\nkeiner:hiç\neuch:sizi, size\nauf:üzerinde\nin:içinde\nim:içinde\nam:-de, -da\nan:-de, -da\num:-de (saatte)\nzu:-e, -a\nzum:-e, -a\nzur:-e, -a\nvon:-den, -dan\nvom:-den, -dan\naus:-den, -dan\nmit:ile\nbei:yanında\nist:-dır (olmak)\nsind:-dır (olmak)\nwar:idi (olmak)\nwaren:idi (olmak)\nliegt:durmak, bulunmak\nliegen:durmak, bulunmak\nlag:durmak, bulunmak\nlagen:durmak, bulunmak\nsteht:durmak, bulunmak`),
 es:T(`el:${ART}\nla:${ART}\nlos:${ART}\nlas:${ART}\nun:bir\nuna:bir\nse:dönüşlü zamir\nme:beni, bana\nte:seni, sana\nnos:bizi, bize\nos:sizi, size\nde:-in, -den\ndel:-in, -den\na:-e, -a\nal:-e, -a\nen:-de, -da\ncon:ile\nes:-dır (olmak)\nson:-dır (olmak)\nestá:-dır (olmak)\nestán:-dır (olmak)\nhay:var\nmi:benim\nmis:benim\ntu:senin\ntus:senin\nsu:onun\nsus:onun\nle:ona\nles:onlara\nlo:onu\nduele:ağrımak\nduelen:ağrımak`)};
/* düzensiz biçim → kök (yalnız karşılık aramak için; kart bağlamaz). İngilizce tablosu lemma.js'tedir */
const IR={de:{},es:{}};const ir=(l,s)=>s.trim().split('\n').forEach(x=>{const[r,f]=x.split(':');f.trim().split(' ').forEach(y=>IR[l][y]=r.trim())});
ir('de',`gefallen:gefällt gefallen gefiel gefielen
fallen:fällt fiel fielen
lassen:lässt ließ ließen
fahren:fährt fuhr fuhren
schlafen:schläft schlief
tragen:trägt trug trugen
laufen:läuft lief liefen
halten:hält hielt hielten
essen:isst aß aßen gegessen
geben:gibt gab gaben
nehmen:nimmt nahm nahmen genommen
sprechen:spricht sprach sprachen gesprochen
lesen:liest las lasen
sehen:sieht sah sahen
treffen:trifft traf trafen getroffen
helfen:hilft half halfen geholfen
werden:wird wurde wurden geworden
wissen:weiß wusste wussten gewusst
gehen:ging gingen gegangen
kommen:kam kamen
stehen:stand standen gestanden
finden:fand fanden gefunden
bleiben:blieb blieben geblieben
schreiben:schrieb schrieben geschrieben
trinken:trank tranken getrunken
beginnen:begann begannen begonnen
gewinnen:gewann gewannen gewonnen
verlieren:verlor verloren
ziehen:zog zogen gezogen
fliegen:flog flogen geflogen
bringen:brachte brachten gebracht
denken:dachte dachten gedacht
kennen:kannte kannten gekannt
rufen:rief riefen
sitzen:saß saßen gesessen
tun:tut tat taten getan
heißen:heißt hieß hießen
können:kann konnte konnten
müssen:muss musste mussten
wollen:will wollte wollten
sollen:soll sollte sollten
dürfen:darf durfte durften
mögen:mag mochte mochten
sterben:stirbt starb gestorben
vergessen:vergisst vergaß
verstehen:verstand verstanden
bekommen:bekam bekamen`);
ir('es',`ir:voy vas va vamos vais van fui fue fueron iba
poder:puedo puedes puede pueden pudo
querer:quiero quieres quiere quieren quiso
tener:tengo tienes tiene tienen tuvo tuve
venir:vengo vienes viene vienen vino
decir:digo dices dice dicen dijo dije
hacer:hago haces hace hacen hizo hice
poner:pongo pones pone ponen puso
salir:salgo sales sale salen salió
saber:sé sabes sabe saben supo
sentir:siento sientes siente sienten sintió
pensar:pienso piensas piensa piensan
volver:vuelvo vuelves vuelve vuelven volvió
jugar:juego juegas juega juegan
dormir:duermo duermes duerme duermen durmió
encontrar:encuentro encuentras encuentra encuentran
pedir:pido pides pide piden pidió
seguir:sigo sigues sigue siguen siguió
doler:duele duelen dolió
ver:veo ves ve ven vio
dar:doy das da dan dio
conocer:conozco conoces conoce conocen
vivir:vivo vives vive viven vivimos
comer:como comes come comen comemos
empezar:empiezo empiezas empieza empiezan`);
/* v1086 öncesinde yanlış köke kaydedilen kelime: vives → vivar değil vivir */
window.lxFixRoots=()=>{let n=0;for(const[a,b,re]of[['es:vivar','es:vivir',/(^|[^\p{L}])viv(o|es|e|ís|en)(?!\p{L})/iu]]){const w=D.words[a];if(!w||w.ued||w.note||w.hint||w.img||!re.test(String(w.ex||'')))continue;if(!D.words[b])D.words[b]={...w,w:b.slice(3),en:/vivar/.test(w.en||'')?'':w.en,amod:Date.now()};delete D.words[a];for(const k in D.words){const x=D.words[k];if(x&&x.of===a)x.of=b;if(x&&x.lem===a)x.lem=b;if(x&&/subjunctive of vivar/.test(x.en||''))x.en=''}n++}if(n)try{lemmaIdx=null}catch(_){}return n};
window.lxIrr=(l,w)=>l==='en'?(typeof IRR_EN!=='undefined'&&IRR_EN[w]||''):((IR[l]||{})[w]||'');
/* v1105: kartı henüz hazırlanmamış kelimede ilk anlam geçicidir (saw → testere, runs → koşar): cümlenin çevirisine uyan karşılık varsa o yazar. Elle düzeltilen, seçilen ya da hazırlanmış karta karışmaz */
const PQ=new Set();window.lxProvMean=(l,word,w,sent,tt,SL)=>{try{if(!w||!sent||!tt||!w.prep||w.trU||w.ued||w.note||w.hint||w.img||w.of||SL.length!==1||/\s/.test(String(word))||String(w.w||'').toLowerCase()!==String(word).toLowerCase())return'';const g=lxGlossGet(l,word),k=l+':'+word;
 if(!lxGlossWide(l,word)&&!lxVbTr(l,word)&&!PQ.has(k)){PQ.add(k);const g0=lxGlossGet(l,word);lxGlossAsk(l,word,1).then(()=>{try{/* v1152: karşılık değişmediyse metin yeniden boyanmaz */if(lxGlossGet(l,word)!==g0)lxSurfSoon()}catch(_){}}).catch(()=>{})}
 if(!g)return'';const p=lxVerbUp(lxGlPickCand(g,tt),l,word,sent,tt),low=x=>String(x).toLocaleLowerCase('tr').trim(),f=(FW[l]||{})[String(word).toLowerCase()];if(!p||low(p)===low(SL[0].replace(/^\s*\d+[.)]\s*/,'')))return'';const K=lxGlTok(tt);return lxGlHit(K,p.replace(/ etmek$/,''))||lxGlHit(K,p)||p===f||/^(bu|ait olmak|özel ad|yardımcı fiil)$/.test(p)?p:''}catch(_){return''}};
window.lxVbTr=(l,t)=>((VB[l]||{})[String(t||'').toLowerCase()])||'';
/* servisin çöp karşılıkları: yalnız işaret (",") ya da dil bilgisi terimi ("işaret zamiri tekil") */
window.lxGlJunk=c=>!/\p{L}/u.test(c)||/(^|\s)(zamiri?|tekil|çoğul|edatı?|tanımlık|artikeli?|belirteci|bağlacı|dişil|eril|nötr)(\s|$)/i.test(c)&&/\s/.test(c.trim());
/* tek kelimelik kökü olan parçalı fiil: "stehe … auf" → aufstehen, "se levanta" → levantarse */
const MEM=new Map();window.lxVbOf=(l,t,st)=>{if(!VB[l]||!st||!window.lxPhInSent||!(window.lxPhSugReady&&lxPhSugReady(l))||/\s/.test(String(t)))return null;const k=l+'|'+String(t).toLowerCase()+'|'+st;if(MEM.has(k))return MEM.get(k);const c=lxPhInSent(l,t,st),lt=String(t).toLowerCase();let r=null;
 if(c&&(!/\s/.test(c)||/^sich \S+$/.test(c)||l==='en'&&/^can't /.test(c))&&lxVbTr(l,c)){const part=l==='en'?!c.endsWith(' '+lt):/^sich /.test(c)?/^(mich|mir|dich|dir|sich|uns|euch)$/.test(lt):l==='es'?/^(me|te|se|nos|os|he|has|ha|hemos|habéis|han)$/.test(lt):c.startsWith(lt)&&lt.length<=8&&!/(e|st|t|en)$/.test(lt)||/^(weiter|kennen|heraus|herunter|vorbei|zusammen|zurück|durch|dar)$/.test(lt);r={c,part}}
 if(MEM.size>600)MEM.clear();MEM.set(k,r);return r};
window.lxVbMean=(l,t,st,tt)=>{const v=lxVbOf(l,t,st);if(!v)return'';return v.part?v.c+' parçası':lxGlPickCand(lxVbTr(l,v.c),tt||'')};
/* çeviriye uyan karşılık yoksa: küçük kelime tablosu, sonra (Almanca çekimli fiilde) kökün ilk fiil karşılığı, o da yoksa servisin ilk karşılığı */
/* yetişmek ~ yetiştirdiler: çeviri ettirgense karşılık da öyle yazılır (grew tomatoes → yetiştirmek) */
const CAUS=(p,tt)=>{const m=/^(\p{L}{3,})(m[ea]k)$/u.exec(String(p).toLocaleLowerCase('tr'));if(!m||!tt)return p;const R=String(tt).toLocaleLowerCase('tr').match(/\p{L}+/gu)||[],r=new RegExp('^'+m[1]+'([td][ıiuü]r)(?=[dmiıuüeast])','u');if(R.some(b=>b.startsWith(m[1])&&!r.test(b)))return p;for(const b of R){const x=r.exec(b);if(x)return m[1]+x[1]+m[2]}return p};
window.lxGlFall=(p,l,word,tt,st)=>CAUS(lxGlFall0(p,l,word,tt,st),tt);
const lxGlFall0=(p,l,word,tt,st)=>{const w=String(word||'').toLowerCase();let f=(FW[l]||{})[w];/* Das ist …, die hat …: artikel değil, gösterme zamiri */if(l==='de'&&/^(der|die|das)$/.test(w)&&st&&new RegExp('(^|[^\\p{L}])'+w+'\\s+(ist|sind|war|waren|hat|haben|heißt|kann|muss|wird|macht|geht|gefällt|gehört|stimmt|klingt|bedeutet|kostet|reicht|passt|funktioniert|freut|tut|sieht|scheint|kommt|bleibt|hilft|schmeckt)(?!\\p{L})','iu').test(st))f='bu';if(l==='de'&&w==='sein'&&!/sein\s+\p{Lu}/u.test(st||''))f='olmak';
 /* yardımcı fiil: hat … verloren, ha comido, has broken */if(st&&(l==='de'&&/^(habe|hast|hat|haben|habt|hatte|hattest|hatten|hattet)$/.test(w)&&/(^|\s)(\p{L}*ge\p{L}+(t|en)|(ver|be|er|ent|zer|miss)\p{Ll}+(t|en)|\p{Ll}+iert)\s*[.!?…]?["”“]?\s*$/u.test(st)||l==='es'&&/^(he|has|ha|hemos|habéis|han|había|habían)$/.test(w)&&/(ado|ido|ído|hecho|dicho|visto|puesto|escrito|vuelto|abierto|roto|muerto)(?!\p{L})/u.test(st)))f='yardımcı fiil';
 if(l==='de'&&/^gehör(t|te|ten|en)$/.test(w)&&!/(^|\s)(hab\p{L}*|hat|hast|hatte\p{L}*)\s/iu.test(st||''))return'ait olmak';if(!p)return f||'';
 /* mir → "ben" değil "bana"; keine → "hayır" değil "hiç" */if(f&&(/^(ben|sen|o|biz|siz|onlar)$/i.test(p)&&/^(bana|beni|sana|seni|ona|onu|onlara|bize|bizi|size|sizi)/.test(f)||/^hayır$/i.test(p)))return f;
 /* çeviride aynen duran ad (Pedro) çevrilmez (Peter) */{const da=x=>x.normalize('NFD').replace(/\p{M}/gu,'');if(tt&&l!=='de'&&/^\p{Lu}\p{Ll}+$/u.test(String(word))&&/^\p{Lu}/u.test(p)&&(String(tt).match(/\p{L}+/gu)||[]).some(x=>da(x)===da(String(word))))return'özel ad'}if(!tt)return p;const K=lxGlTok(tt),raw=String(tt).toLocaleLowerCase('tr').match(/\p{L}+/gu)||[];
 const c=String(lxGlossGet(l,word)||p).split('|').filter(Boolean);if(lxGlHit(K,p)||raw.includes(p.toLocaleLowerCase('tr')))return p;if(c.some(x=>lxGlHit(K,x)))return p;/* kapatmak ~ kapanıyor: çeviride dönüşlü biçimi geçiyorsa o yazar (closes → kapanmak) */for(const x of c){const m=/^(\p{L}{3,})t(m[ea]k)$/u.exec(x.toLocaleLowerCase('tr'));if(m&&raw.some(b=>b.startsWith(m[1]+'n')&&b.length<=m[1].length+8))return m[1]+'n'+m[2]}/* kısa karşılık (bu, o, ve) çeviride aynen geçiyorsa odur */{const s=c.find(x=>raw.includes(x.toLocaleLowerCase('tr')));if(s)return s}if(f)return f;
 if(l==='de'&&String(word)===w){const R=String(window.lxGlossRoot?lxGlossRoot(l,word):'').split('|').filter(Boolean),v=R.find(x=>/m[ea]k$/.test(x));if(v)return v}return p};
/* v1065–v1086 arasında "fare avlamak" gibi komşu kelimeyi de içine alan ilk anlamla eklenmiş kelimeler bir kez düzeltilir; hazırlanmış ya da elle düzeltilmiş karta dokunulmaz */
// v1155 (O71, Pilot 28.12 19:11, 19:40: "in" kartında 5. anlam "sohbet ederken" silinmedi): edat ve bağlaç kartına kendiliğinden eklenmiş yabancı anlam silinir (in → sohbet ederken, on → acımak).
// Yalnız sondaki; eş anlamı, seviyesi ya da örneği eksik (kart hazırlanırken değil sonradan eklenmiş), etiketsiz ve edat karşılığı olmayan anlam. Lexi modunun o anlam için açtığı boş kart (in#5) da gider: v1153 ve v1154 bu kart yüzünden duruyordu. Her açılışta bakılır, eşitlemeyle geri gelirse yine silinir. Eskisi w.smOld'da durur.
window.lxFixSmallSense=()=>{let n=0;const W=D.words;for(const l in lxSmallSet)for(const t of lxSmallSet[l]){const k=l+':'+t,w=W[k];if(!w||w.of||!w.tr)continue;const T=senseList(w.tr),E=senseList(w.en||''),A=(w.aiSenses||[]).length,n0=T.length,N0=E.length,sl=w.sl&&Object.keys(w.sl).length,gone=[];
 while(T.length>1){const j=T.length-1,c=W[k+'#'+(j+1)],kid=c&&c.of===k?c:null;if(!(N0&&N0<=j||sl&&w.sl[j]==null||A&&A<=j)||/\(/.test(T[j])||lxSmallOk(l,t,T[j].replace(/^\s*\d+[.)]\s*/,''))||kid&&(kid.ex||kid.en)||w.imgs&&w.imgs[j]||(w.aiSenses||[])[j]?.ex)break;if(kid)gone.push(k+'#'+(j+1));T.pop()}
 if(T.length===n0)continue;w.smOld=w.tr;w.tr=T.join(' / ');if(N0>T.length)w.en=E.slice(0,T.length).join(' / ');for(const q of gone)delete W[q];if(w.spl)w.spl=T.length;for(const f of['sl','alt'])if(w[f])for(let j=T.length;j<n0;j++)delete w[f][j];
 if(w.s==1&&w.sl){const v=T.map((_,j)=>+(w.sl[j]??w.lv??1)),m=Math.min(...v);if(m>=5)setLevel(w,5);else w.lv=m}if(w.note)try{setNoteField(w,'Türkçe',w.tr);if(N0>T.length)setNoteField(w,'İngilizce',w.en)}catch(_){}
 const S=D.ctxSense||{};for(const q in S)if(q.startsWith(k+'|')&&S[q].m>T.length)delete S[q];w.amod=Date.now();n++}if(n)try{DV++}catch(_){}return n};
window.lxFixWideMean=()=>{let n=0;for(const k in D.words){const w=D.words[k];if(!w||w.note||w.img||(w.imgs||[]).length||w.hint||w.ued||w.trU||!w.tr||/[,;\/]/.test(w.tr))continue;const p=w.tr.trim().split(/\s+/);if(p.length!==2||!/m[ea]k$/.test(p[1])||lxGlLight(p))continue;const L=String(lxGlossGet(k.slice(0,k.indexOf(':')),k.slice(k.indexOf(':')+1))||'').split('|'),h=p[0].toLocaleLowerCase('tr'),q=L.find(x=>!/\s/.test(x)&&x.toLocaleLowerCase('tr').startsWith(h)&&x.length<=h.length+3);if(q){w.tr=q;w.amod=Date.now();n++}}return n};
/* "satın almak", "kontrol etmek", "geri dönmek" tek kavramdır; "fare avlamak" değildir */
window.lxGlLight=p=>/^(etmek|olmak|yapmak|almak|vermek|kalmak|gelmek|gitmek|çıkmak|çekmek|tutmak|atmak|kılmak|bulmak|düşmek|geçmek|koymak)$/.test(p[p.length-1])||/^(geri|ileri|yukarı|aşağı|dışarı|içeri|ayağa|yerine|ortaya|göz|hayal|devam|birlikte|yeniden|tekrar)$/.test(p[0]);
})();
// O51 (Pilot 27.12: "RNA activity in human cells" altında "sonra" yazıyordu; çeviride "viral sonrası" geçiyordu): EDATIN anlamı çevirideki benzer kelimeden seçilmez.
// Türkçede edat çoğu kez ek olur ("hücrelerinde"), bu yüzden çeviride aranan karşılık başka bir kelimeye ait çıkabilir. İki denetim:
//  1) zaman, durum gibi dar anlam (in → sonra, on → açık, by → kadar) yalnız İNGİLİZCE / ALMANCA cümlede kendi kalıbı varsa geçerlidir (in three days, turn on, by Monday);
//  2) "sonra, önce, açık, kapalı" çeviride aynen durmalıdır ("sonrası" sayılmaz).
// Uymuyorsa çeviride gerçekten geçen başka anlam, o da yoksa edatın temel anlamı yazılır. İğneyle seçilen anlama dokunulmaz. Yeni dil = tabloya bir satır.
(function(){
const N='(?:about |around |just |only |exactly |less than |more than |the next |the past |the last |another |under |over )*(?:\\d[\\d.,]*|an?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|thirty|forty|fifty|sixty|hundred|few|a few|several|many|a couple of|couple of|half an?)',U='(?:second|minute|min|hour|day|night|week|fortnight|month|year|decade|centur(?:y|ie)|moment|while)s?',
 DN='(?:etwa |rund |nur |knapp |ungefähr )*(?:\\d[\\d.,]*|einem|einer|einen|ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|zwölf|zwanzig|dreißig|wenigen|einigen|ein paar|den nächsten|der nächsten)',DU='(?:sekunden?|minuten?|stunden?|tag(?:en?)?|wochen?|monat(?:en?)?|jahr(?:en?|zehnten?)?|augenblick|moment)',
 R=s=>new RegExp(s,'iu'),DUR=R('^\\s+'+N+'[\\s-]+(?:\\p{L}+\\s+)?'+U+'(?!\\p{L})'),DDUR=R('^\\s+'+DN+'\\s+'+DU+'(?!\\p{L})'),END=/^\s*(?:$|[.,!?;:)"”’…]|(?:and|or|but|when|while|all|again|now|already|for|during|before|after|until|und|oder|aber|wenn)(?!\p{L}))/iu,
 SW=/(?:^|[^\p{L}])(?:turn|turns|turned|turning|switch|switched|switching|power|powered)\s+(?:\p{L}+\s+){0,2}$/iu,NUM=/^\s+(?:\d|an? (?:hundred|thousand|million|dozen|half|quarter|third)|half|one|two|three|four|five|six|seven|eight|nine|ten|twenty|thirty|forty|fifty|a dozen)/iu,
 TIME=/^\s+(?:\d|the (?:end|time|start|beginning|middle)|then|now|tomorrow|tonight|noon|midnight|next|mid|early|late|(?:mon|tues|wednes|thurs|fri|satur|sun)day|january|february|march|april|may|june|july|august|september|october|november|december|spring|summer|autumn|winter)/iu;
/* edat: [temel anlam, [dar anlam, (önce, sonra) → geçerli mi], …] */
const P={en:{in:[/içinde|içerisinde|(^|\s)-?d[ae](\s|$|n)/,[/sonra/,(b,a)=>DUR.test(a)]],
  on:[/üzerinde|üstünde|(^|\s)-?d[ae](\s|$)/,[/açık|çalış|yanı(yor|k)|devrede/,(b,a)=>END.test(a)||SW.test(b)],[/devam|sürekli/,(b,a)=>END.test(a)||/(?:go|goes|went|gone|going|carry|carried|keep|kept|move|moved|read|later|from \p{L}+)\s+$/iu.test(b)]],
  at:[/(^|\s)-?d[ae](\s|$)|yanında/],by:[/tarafından|yanında|ile/,[/kadar/,(b,a)=>TIME.test(a)]],for:[/için/,[/süre|boyunca|-?d[ıiuü]r(\s|$)|beri/,(b,a)=>DUR.test(a)||/^\s+(?:long|ages|years|decades|centuries|months|weeks|days|hours|minutes|ever|good|life|now|a while|some time)/iu.test(a)]],
  over:[/üzerinde|üstünde/,[/bit(ti|miş|ik)|sona er/,(b,a)=>END.test(a)]],off:[/-?d[ae]n(\s|$)/,[/kapalı/,(b,a)=>END.test(a)||SW.test(b)]],about:[/hakkında|ilgili/,[/yaklaşık|aşağı yukarı|civarı/,(b,a)=>NUM.test(a)]],around:[/etrafında|çevresinde/,[/yaklaşık|civarı|sular/,(b,a)=>NUM.test(a)]],
  to:[/(^|\s)-?y?[ae](\s|$)|doğru/],from:[/-?d[ae]n(\s|$)/],with:[/ile|birlikte/],of:[/-?n?[ıiuü]n(\s|$)/],through:[/içinden|arasından/],under:[/altında/],into:[/içine/]},
 de:{in:[/içinde|(^|\s)-?d[ae](\s|$)/,[/sonra/,(b,a)=>DDUR.test(a)]],auf:[/üzerinde|üstünde/,[/açık/,(b,a)=>END.test(a)]],an:[/(^|\s)-?d[ae](\s|$)|kenarında|yanında/,[/açık|çalış/,(b,a)=>END.test(a)]],zu:[/(^|\s)-?y?[ae](\s|$)|doğru/,[/kapalı/,(b,a)=>END.test(a)]],bei:[/yanında|(^|\s)-?d[ae](\s|$)/],mit:[/ile/],von:[/-?d[ae]n(\s|$)/],für:[/için/],um:[/etrafında|çevresinde/]},
 es:{en:[/içinde|(^|\s)-?d[ae](\s|$)|üzerinde/],a:[/(^|\s)-?y?[ae](\s|$)/],de:[/-?n?[ıiuü]n(\s|$)|-?d[ae]n(\s|$)/],con:[/ile/],por:[/için|tarafından/],para:[/için/],sobre:[/üzerinde|hakkında/]},
 ru:{'в':[/içinde|(^|\s)-?d[ae](\s|$)/],'на':[/üzerinde|üstünde|(^|\s)-?d[ae](\s|$)/],'с':[/ile/],'о':[/hakkında/],'у':[/yanında/],'к':[/(^|\s)-?y?[ae](\s|$)|doğru/]}};
const HARD=new Set(['sonra','önce','son','açık','kapalı','kadar','üst','alt','iç','dış','arka','ön','yan']),low=x=>String(x||'').toLocaleLowerCase('tr');
window.lxPrepOf=(l,w)=>{const T=P[l];w=String(w||'').toLowerCase();return T&&Object.hasOwn(T,w)?T[w]:null};
// v1140 (O71, Pilot 28.12 15:25: "in" altında "sohbet ederken"; "in, on, at, bu edat bağlaçlarda ayrı hassasiyet göster"): EDAT VE BAĞLACIN altına yalnız edat / bağlaç karşılığı yazılır (-de, için, ile, üzerinde, çünkü).
// Fiil, isim ya da öbeğin tamamının anlamı (acımak, bizzat, sohbet ederken) o kelimenin değildir: kim yazmış olursa olsun (yapay zekâ dahil) kabul edilmez. Aynı kelime ve karşılık listeleri tools/anlam/anlam.py içindedir (EDAT, KARS).
const SM={en:'in on at to of for by with from as into onto upon over under about around through between among against during without within before after behind below above across along toward towards near until till since than per via off and or but so if because although though while whereas unless nor yet despite beyond beneath underneath throughout amid whether',
 de:'in im ins an am ans auf aus bei beim mit nach seit von vom zu zum zur für um über unter vor hinter neben zwischen durch gegen ohne bis während wegen trotz und oder aber denn weil dass ob wenn als wie sondern obwohl damit nachdem bevor seitdem falls sobald solange außer statt entlang innerhalb außerhalb gegenüber sowie',
 es:'en a al de del con por para sin sobre entre hasta desde hacia contra según durante y e o u pero porque que si como aunque cuando mientras sino ante bajo tras mediante excepto pues',
 ru:'в во на с со к ко у о об от до из за под над при про без для по через между перед и а но или что если когда чтобы как потому среди вокруг около против после пока хотя либо',
 el:'σε στο στη στην στον από για με προς χωρίς μέχρι και ή αλλά ότι αν όταν γιατί κατά μετά πριν ενώ όπως ώστε πάνω κάτω'};
for(const k in SM)SM[k]=new Set(SM[k].split(' '));
const KARS=/^(?:için|ile|birlikte|beraber|olarak|gibi|kadar|sonra|sonrası|sonrasında|önce|öncesinde|beri|göre|doğru|karşı|karşın|rağmen|dolayı|ötürü|dair|üzere|boyunca|sırasında|süresince|süre|süresi|esnasında|itibaren|itibarıyla|tarafından|tarafında|yoluyla|aracılığıyla|vasıtasıyla|sayesinde|nedeniyle|sebebiyle|yüzünden|kapsamında|çerçevesinde|uyarınca|gereğince|gereği|uygun|bakımından|açısından|hakkında|konusunda|konulu|üstüne|üzerine|ilgili|ilişkin|yönelik|yönünde|yönüne|yaklaşık|civarında|civarı|aşağı|yukarı|dışında|dışına|dışından|içeri|dışarı|içinde|içindeki|içerisinde|içinden|içine|arasında|arasındaki|arasından|arasına|üzerinde|üzerindeki|üzerinden|üstünde|üstünden|altında|altındaki|altından|altına|yanında|yanındaki|yanına|yanından|önünde|önündeki|önüne|önünden|arkasında|arkasına|ardında|ardından|etrafında|çevresinde|kenarında|başında|başına|sonunda|ortasında|karşısında|karşısına|boyu|yakınında|yakın|uzak|uzağında|geçerek|aracılığı|adına|yerine|bağlı|dolu|sahip|olan|iken|halde|hâlde|hâlinde|halinde|olmadan|olmaksızın|amacıyla|diye|ki|ve|veya|ya|yahut|da|de|dahi|hem|ama|fakat|ancak|lakin|yalnız|oysa|hâlbuki|halbuki|ne|çünkü|zira|eğer|ise|şayet|madem|mademki|bu|yüzden|nedenle|böylece|öyle|öyleyse|o|zaman|sürece|kere|başına|her|açık|kapalı|devam|yanı|sıra|aynı|anda|esasen|derken|sırada|süredir|dek|değin|şekilde|biçimde|oranla|kıyasla|bile|olsa|rağmen|hariç|haricinde|ötesinde|ötesine|öte|dışarısında|içerde|genelinde|baştan|müddetçe|ayrıca|yoksa|hatta|böylelikle|böylelikle|önceden|öncesi|sonraki|önceki|ta|taa|çevresine|etrafına|vasıtası|eliyle|olup|olmadığı|olduğu|aleyhine|lehine|itibarla|saat|daha|çok|fazla|-?\p{L}{0,2}n?[dt][ae](?:n|ki|yken)?|-\p{L}+)$/u;
/* v1156 (O90): EDAT VE BAĞLAÇ KURALI, tek kapı. Dışarıdan gelen kart metninde (otomasyon, depo) bu kelimelere yalnız kendi görevi olan anlam girer (-de, için, sonra, çünkü); öbeğin anlamı (sohbet ederken; "(take pity on) -e acımak") girmez, eski anlamlar yerinde kalır. claudefix.js lxClaudeCheck çağırır. */
window.lxSmallCard=(k,c,w)=>{try{const l=k.slice(0,k.indexOf(':')),t=k.slice(k.indexOf(':')+1).toLowerCase();if(!c||!Array.isArray(c.senses)||!lxSmall(l,t))return c;const R=new RegExp('(^|[^\\p{L}])'+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?!\\p{L})','iu'),ph=s=>(String(s.tr||'').match(/\(([^)]*)\)/g)||[]).some(p=>{const q=p.slice(1,-1).split(/[:=]/)[0].trim();return/\p{L}\s+\p{L}/u.test(q)&&R.test(q)&&!/^-/.test(q)}),S=c.senses.filter(s=>!s||+s.from>0||!ph(s)&&lxSmallOk(l,t,String(s.tr||'')));return S.length&&S.length<c.senses.length?{...c,senses:S}:c}catch(_){return c}};
window.lxSmallSet=SM;window.lxSmall=(l,w)=>!!(SM[l]&&SM[l].has(String(w||'').toLowerCase()));
/* karşılık bir edat / bağlaç karşılığı mı: ek (-de) ya da sözlerinden en az biri listede ve hiçbiri fiil mastarı değil */
window.lxSmallOk=(l,w,tr)=>{const q=low(tr).replace(/\([^)]*\)/g,' ').trim();if(!q)return false;if(/^-/.test(q))return true;const T=q.split(/[\s,;\/]+/).filter(Boolean);return!T.some(t=>/^\p{L}{2,}m[ea]k$/u.test(t))&&T.some(t=>KARS.test(t))&&(T.length<3||T.filter(t=>KARS.test(t)).length*2>=T.length)};
window.lxPrepFix=function(l,word,sent,tt,r){const D0=lxPrepOf(l,word);if(!D0||!r||!r.SL||!r.SL.length||!sent||r.code||r.ag&&(r.i!=null||lxSmallOk(l,word,r.part))||['user','phrase','list'].includes(r.src))return r;
 const [base,...rule]=D0,s=String(sent),w=String(word).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),at=[...s.matchAll(new RegExp('(?<![\\p{L}\\p{M}\'’-])'+w+'(?![\\p{L}\\p{M}\'’-])','giu'))];if(!at.length)return r;
 const ok=p=>{p=low(p);return rule.every(([re,fn])=>!re.test(p)||at.some(m=>fn(s.slice(0,m.index),s.slice(m.index+m[0].length))))},raw=low(tt).match(/\p{L}+/gu)||[],
  hit=p=>{const q=low(p).replace(/\([^)]*\)/g,' ').replace(/(^|\s)-\S+/g,' ').match(/\p{L}+/gu)||[];return q.length>0&&q.every(t=>t.length>1&&raw.some(x=>x===t||x===t+'ki'||!HARD.has(t)&&t.length>2&&lxTrFit(t,x)))};
 if(r.part&&ok(r.part)&&(r.src!=='tr'||hit(r.part)))return r;
 const L=[];r.SL.forEach((t,j)=>lxCleanSense(t).split(/[,;](?![^(]*\))/).map(x=>x.trim()).filter(Boolean).forEach(p=>L.push([j,p])));const G=L.filter(x=>ok(x[1]));if(!G.length)return r;
 const h=G.find(x=>hit(x[1])),b=h||G.find(x=>base.test(low(x[1])))||G[0];return{SL:r.SL,i:b[0],part:b[1],src:h?'tr':'prep',sure:!!h||r.src==='ai'}};
})();
// v1148 (kılavuz O82, Pilot 28.12 16:38: "Lexora yapay zekânın hazırladığından ders çıkarıp kendisini geliştirsin"): 9 gerçek derste (2362 kelime) ajanın kararı Lexora'nınkiyle karşılaştırıldı; yanlışların çoğu aynı birkaç kalıptı.
// O kalıplar burada KURAL oldu: cümlenin yapısından kesin anlaşılan görev, yapay zekâ olmadan, herkeste. Yeni kural = tabloya bir işlev. Ölçü: tools/anlam/kiyas.py. Kullanıcının ve ajanın kararına dokunmaz.
(function(){
const low=x=>String(x||'').toLocaleLowerCase('tr'),S=x=>new Set(x.split(' ')),TK=/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*|\d+/gu;
const VB=S('accept accuse achieve act add address admit adopt advertise advise agree allow announce answer appear apply argue arrange arrive ask assume attack attend avoid be bear beat become begin believe blame borrow break bring build burn buy call care carry catch cause change charge check choose claim clean climb close collect come compete complain complete consider contain continue control convince cook cope copy count cover create cross cry cut dance deal decide declare defend deliver demand deny describe deserve destroy determine develop die disappear discover discuss do draw dream dress drink drive drop earn eat enable encourage end enjoy ensure enter escape establish examine exist expand expect explain explore express face fail fall fight figure fill find finish fit fix fly focus follow force forget forgive gain gather generate get give go grow guess handle happen hate have hear help hide hit hold hope hurt identify ignore imagine improve include increase inform intimidate introduce invent invest invite join jump keep kill know laugh lay lead learn leave lend let lie lift limit listen live look lose love maintain make manage mean meet mention mind miss move need notice obtain offer open operate order organise organize overcome own pass pay perform persuade pick plan play prepare present press pretend prevent produce promise promote protect prove provide publish pull push put raise reach react read realise realize receive recognise recognize recommend record recover reduce refer refuse regain reject relax release rely remain remember remind remove repair repeat replace reply report represent request require rescue resist resolve respond rest restore return reveal reverse ride rise run save say search see seek seem sell send serve set settle share shoot show shut sign sing sit sleep slow smile solve sound speak spend spread stand start stay steal step stop strengthen struggle study submit succeed suffer suggest supply support suppose survive swim take talk teach tell test thank think threaten throw tie touch train travel treat trust try turn understand untie use visit vote wait wake walk want warn wash waste watch wear win wish wonder work worry write avenge massacre sue stall impeach define accommodate enact direct interpret nationalise nationalize analyse analyze review rebuild reprise rape abuse marry account safeguard broker boost curb tackle host launch secure ease halt impose negotiate withdraw invade seize detain arrest release condemn praise criticise criticize appoint elect resign spell investigate stream hire score explore strengthen repair confirm contact borrow bury chase cheer collapse combine compare conduct connect convert criticize delay donate edit emerge estimate evaluate evolve exceed exchange expose extend flee forgive freeze fund greet guarantee guide hang hunt inspect inspire install integrate invade kick kiss knock lock lower manipulate melt mix monitor murder obey observe occur oppose pack paint participate persist possess postpone pour pray predict preserve pursue quit rank rebuild recall recruit regulate remark rent resume retire retrieve revive reward rush sail satisfy seal select shake shift shout sink smell smoke specify split spot spy steer strike surround surrender swap sweep switch tackle target taste tour trace trade transform translate trap trigger unite update upgrade urge vanish verify violate voice volunteer wipe withstand witness wrap yell compete'),
 PREV=S('access according due close next thanks prior similar listen listened listening belong belongs belonged compared contrary equal access relation regard addition key'),MON=/^(?:january|february|march|april|may|june|july|august|september|october|november|december|spring|summer|autumn|fall|winter|januar|februar|märz|mai|juni|juli|oktober|dezember)$/,DAY=/^(?:mon|tues|wednes|thurs|fri|satur|sun)days?$/,
 DET=S('the a an his her its their my our your this these those no any every each some another'),PRP=S('of for with from by about without against under during into'),MOD=S("will would can could should may might must don't doesn't didn't cannot can't couldn't won't wouldn't i you we they he she who"),ADJ=/(?:ing|al|ive|ous|ful|ic|ary|ent|ant|less|ish|able|ible|new|big|great|main|real|first|last|own|major|final)$/,
 PART=/^(?:(?!gegen|genau|gern|gerade|gestern|gesund|gemeinsam)\p{L}*ge\p{L}{2,}(?:t|en)|(?:ver|be|er|ent|zer|miss)\p{L}{3,}(?:t|en)|\p{L}{3,}iert)$/u,WTH=/^(?:kalt|kälter|kältesten|warm|wärmer|heiß|heißer|kühl|spät|früh|dunkel|hell|schlimm|zu spät|besser|sonnig|windig)$/;
// c: {b: önceki kelimeler (yakından uzağa), a: sonraki kelimeler, st: cümle/söz başı mı, w: metindeki yazılış, tt: çeviri (küçük harf), f(re): kartta uyan karşılık}
/* listede olmayan fiil: kelimenin kartında ya da ilk karşılığında -mek/-mak varsa */const kv=x=>{if(!x)return false;if(VB.has(x))return true;try{const w=D.words['en:'+x],t=w&&w.tr?lxCleanSense(senseList(w.tr)[0]||''):String(lxGlossGet('en',x)||'').split('|')[0];return/m[ea]k$/.test(t.split(/[,;]/)[0].trim())}catch(e){return false}};
const vb=c=>{const x=c.a[0];return!!x&&!PREV.has(c.b[0])&&(kv(x)||/^(?:not|also|really|just|even|fully|further|publicly|better)$/.test(x)&&VB.has(c.a[1]))},has=(c,re)=>re.test(c.tt);
const WANT=/^(?:want|need|try|tri|like|love|hate|begin|began|begun|start|continu|plan|refus|decid|hop|agree|fail|manag|promis|threaten|offer|learn|forg[eo]t|remember|expect|appear|seem|tend|struggl|intend|attempt|prefer|afford|happen|have|has|had|going|able|unable|willing|ready|likely|unlikely|due|set|right|chance|opportunity|ability|decision|desire|effort|way|easy|hard|difficult|possible|impossible|important|allow|ask|urg|told|tell|forc|encourag|help|enabl|caus|persuad|invit|warn|requir|order)(?:e?s|e?d|ing|ning|nned|ing)?$/,WHQ=/^(?:what|where|when|why|how|who|which)$/;
const EN={
 going:c=>c.a[0]==='to'&&VB.has(c.a[1])?['-ecek']:null,
 can:c=>DET.has(c.b[0])&&!/^(?:this|that|these|those|some|any|each|every)$/.test(c.b[0])||PRP.has(c.b[0])?null:/^(?:be|not|also|only|have)$/.test(c.a[0]||'')||VB.has(c.a[0])?['-ebilmek',/[ea]bil/]:null,
 to:c=>vb(c)||/^(?:want|need|tr[yi]|decid|hop|agree|fail|manag|plann?|refus|unlikely|likely|able|unable|willing|seem|tend|intend|attempt)(?:e?s|e?d|ing|ning|nned|ing)?$/.test(c.b[0]||'')&&/^\p{Ll}{2,}$/u.test(c.a[0]||'')&&!DET.has(c.a[0])&&!/^(?:it|him|them|me|us|you|date|be|which|whom)$/.test(c.a[0])&&!/ing$/.test(c.a[0])?(!WANT.test(c.b[0]||'')&&has(c,/\p{L}m[ea]k (?:için|üzere)/u)?['-mek için',/^-m[ea]k için/]:['-mek',/^-m[ea]k$/]):null,
 in:c=>/^\s+(?:\d{4}|the \d{2,4}s|the (?:morning|afternoon|evening))/.test(c.aS)||MON.test(c.a[0]||'')||MON.test(c.a[1]||'')&&/^(?:early|late|mid|the)$/.test(c.a[0])?['-de',/^-d[ae]$/]:c.dur?null:!has(c,/(^|[^\p{L}])(?:içinde|içine|içerisinde|içindeki)/u)?['-de',/^-d[ae]$/]:null,
 on:c=>DAY.test(c.a[0]||'')||MON.test(c.a[0]||'')?['-de',/günü/,/^-d[ae]$/]:/* karar, duyuru, hüküm + on → hakkında (tarih, yer değilse) */c.a[0]&&/^(?:decision|determination|verdict|announcement)s?$/.test(c.b[0]||'')&&!/^\s+(?:the )?\d/.test(c.aS)&&!/^(?:appeal|behalf|stage|air|tv|television|radio|social|time|page|twitter|facebook|instagram|youtube|late|early|merit|grounds)$/.test(c.a[0])&&!has(c,/ konusunda| üzerinde/)?['hakkında',/hakkında/]:c.end||!c.tt?null:has(c,/(^|[^\p{L}])(?:üzerinde|üstünde)/u)?null:has(c,/ konusunda| konusundaki/)?['konusunda',/konusunda/]:has(c,/ hakkında/)?['hakkında',/hakkında/]:['-de',/^-d[ae]$/],
 as:c=>/^(?:an?|the)$/.test(c.a[0]||'')&&/(?:^|[^\p{L}])(?:describ|intend|regard|portray|appoint|defin|identif|dismiss)\p{L}*(?:\s+[\p{L}'’-]+){0,4}\s*$/iu.test(c.bS)?['olarak',/olarak/]:/^(?:an?|the|his|her|their|its|my|our)$/.test(c.a[0]||'')&&c.b.slice(0,2).some(x=>/^(?:serv|act|work|function|nam|known|regard|describ|appoint|elect|hir|start|begin|began|treat|us)(?:e|es|ed|s|ing)?$/.test(x||''))?['olarak',/olarak/]:/^(?:i|you|he|she|it|we|they|the|his|her|their|its|this)$/.test(c.a[0]||'')&&!/^(?:as|such|same|known|regarded|seen|described|well)$/.test(c.b[0]||'')?has(c,/d[ıiuü]ğ[ıiuü]\p{L}* için|çünkü/u)?['-dığı için',/için|çünkü/]:has(c,/d[ıi]kça|dikçe|gibi/)?null:!c.tt||has(c,/\p{L}ken(?!\p{L})|sırada|iken/u)?['-ken',/-?ken/]:null:null,
 by:c=>/^\p{L}{3,}ing$/u.test(c.a[0]||'')&&!/^(?:morning|evening|king|spring|string|building|nothing|anything|everything|something|being)$/.test(c.a[0])?['-erek',/^-[ae]r[ea]k/]:null,
 so:c=>/* söz başında So + özne → yani (o kadar değil) */c.st&&/^(?:(?:i|he|she|it|we|they|you|there|here|that)'\p{L}+|i|he|she|it|we|they|you|there|here|the|this|if|yeah)$/u.test(c.a[0]||'')?(has(c,/o kadar|öyle/)?null:has(c,/bu yüzden|bu nedenle/)?['bu yüzden',/bu yüzden|bu nedenle/]:has(c,/peki(?!\p{L})/u)?['peki',/^peki/]:['yani',/^yani/]):/^(?:the|i|he|she|it|we|they|you|there)$/.test(c.a[0]||'')&&/,\s*$/.test(c.bS)&&!has(c,/o kadar|öyle/)?['bu yüzden',/bu yüzden|bu nedenle|böylece/]:null,
 would:c=>/^(?:like|rather|love)$/.test(c.a[0]||'')?null:has(c,/(?:[ea]ce[kğ]|[ea]ca[kğ])\p{L}*t[ıi]/u)||has(c,/[ea]c[ea]ğ[ıi]/)?['-ecekti',/ec[ea]kti/]:has(c,/[ıiuüae]r[dt][ıiuü]|m[ea]zd[ıi]/)?null:has(c,/[ea]c[ea][kğ]/)?['-ecekti',/ec[ea]kti/]:null,
 did:c=>c.a[0]==='not'?['-medi']:WHQ.test(c.b[0]||'')?['-di']:c.q?['mi']:null,do:c=>/^(?:i|you|we|they)$/.test(c.a[0]||'')&&!WHQ.test(c.b[0]||'')&&!/^(?:i|you|we|they|to|will|would|can|could|should|must|may|might|not|and|or)$/.test(c.b[0]||'')&&/^[^.!]*\?/.test(c.aS)?['mi',/^m[iıuü](?:\s|$)/]:c.a[0]==='not'?['-mez']:WHQ.test(c.b[0]||'')?['-er']:c.q?['mi',/^m[iıuü](?:\s|$)/]:null,does:c=>c.a[0]==='not'?['-mez']:WHQ.test(c.b[0]||'')?['-er']:c.q?['mi',/^m[iıuü](?:\s|$)/]:null,
 next:c=>/^(?:day|morning|night)$/.test(c.a[0]||'')&&c.b[0]==='the'?['ertesi',/ertesi/]:null,
 whose:c=>!c.st&&!c.q?['-si olan',/ilgi|olan/]:null
},hab=c=>{let E=c.cl;const z=E.findIndex((x,i)=>i&&/^(?:und|oder|aber|als|wie|weil|dass)$/.test(x));/* gekauft und …: ulaç bağlaçtan önce biter */if(z>1&&PART.test(E[z-1]))E=E.slice(0,z);return E.length>1&&PART.test(E[E.length-1])&&!/^(?:sahip)$/.test(E[0])?['-di',/^-d|yardımcı/]:null},wd=c=>{const e=c.cl[c.cl.length-1]||'';return c.cl.length>1&&/(?:en|ern|eln|sein|tun)$/.test(e)&&!PART.test(e)?['-ecek',/^-[ea]c[ea]k/]:null},siz=c=>/^S/.test(c.w)&&(!c.st||/s[ıi]n[ıi]z|[ıiuü]n[ıiuü]z|(^|\s)siz/.test(c.tt))?['siz',/^siz/]:null,ihr=c=>/* eski saygı biçimi: Ihr habt, dass Ihr es … → siz (sizin değil) */c.w==='Ihr'&&(/^(?:habt|seid|müsst|könnt|wollt|sollt|dürft|werdet|wart|hattet|wisst|braucht)$/.test(c.a[0]||'')||!c.st&&/^(?:mir|mich|es|ihn|uns|dazu|hier|selbst|auch|nicht|bei)$/.test(c.a[0]||''))?['siz',/^siz$/]:/^I/.test(c.w)&&(!c.st||/n[ıiuü]z/.test(c.tt))?['sizin',/^sizin/]:null,
 dem=c=>(c.st||c.lw==='das'&&/,\s*$/.test(c.bS)&&/^(ist|sind|war|waren)$/.test(c.a[0]))&&/^(?:ist|sind|war|waren|hat|haben|heißt|kann|können|muss|wird|macht|mache|machen|geht|gefällt|gehört|stimmt|klingt|bedeutet|kostet|reicht|passt|funktioniert|freut|tut|sieht|sehen|scheint|kommt|kommen|bleibt|hilft|schmeckt|leben|wohnen|weiß|glaube)$/.test(c.a[0]||'')?['bu',/^bu$/]:null;
const DE={frau:c=>/(?:^|\s)(?:mein|dein|sein|ihr|unser|eur)e[rn]?\s+$/iu.test(c.bS)&&!/^\s+\p{Lu}/u.test(c.aS)?['eş',/^eş$/]:null,
 sie:siz,ihre:ihr,ihr:ihr,ihren:ihr,ihrem:ihr,ihrer:ihr,hab:hab,habe:hab,hast:hab,hat:hab,haben:hab,habt:hab,werde:wd,wirst:wd,wird:wd,werden:wd,werdet:wd,das:dem,die:dem,der:dem,
 nach:c=>c.tt&&/^\s+(?:\p{Lu}\p{L}+|hause|oben|unten|links|rechts|vorne|draußen)(?!\p{L})/u.test(c.aS)&&!/^\s+(?:\d|Mitternacht|Mittag|Feierabend|Weihnachten|Ostern|Schulschluss)/.test(c.aS)&&!has(c,/sonra|göre|geçe|ardından|hakkında|[dt][ae]n(?!\p{L})/u)?['-e',/^-y?[ea]$/]:null,
 mehr:c=>/^(?:nicht|nichts|kein|keine|keinen|nie|niemand)$/.test(c.b[0]||'')?['artık (değil)',/artık/]:null,'früher':c=>/^(?:nicht|etwas|viel|noch)$/.test(c.b[0]||'')||c.a[0]==='als'?['daha erken',/erken/]:null,
 es:c=>/^(?:ist|war|wird|wurde)$/.test(c.b[0]||'')&&[...c.a.slice(0,3)].some(x=>WTH.test(x))||/^(?:ist|war|wird)$/.test(c.a[0]||'')&&c.a.slice(1,4).some(x=>WTH.test(x))?['çevrilmez',/^çevrilmez/]:null,
 in:c=>/* yönelme (in die Stadt) mi, bulunma (in den Zellen) mı: çevirideki ek söyler */c.tt&&/^(?:die|den|das)$/.test(c.a[0]||'')&&!has(c,/[\p{L}\d]['’]?[dt][ae](?:ki\p{L}*)?(?!\p{L})/u)&&!has(c,/(^|[^\p{L}])(?:içinde|içine)/u)?['-e',/^-y?[ea]$/]:c.tt&&!(/^(?:\d|ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|wenigen|einigen|kurzer|den)/.test(c.a[0]||'')&&has(c,/sonra/)&&/^\s+(?:\p{L}+\s+){0,2}(?:sekunde|minute|stunde|tag|woche|monat|jahr)|^\s+\d/iu.test(c.aS))&&!has(c,/(^|[^\p{L}])(?:içinde|içine)/u)?['-de',/^-d[ae]$/]:null,
 im:c=>c.tt&&!has(c,/(^|[^\p{L}])(?:içinde|içine)/u)?['-de',/^-d[ae]$/]:null};
const ES={en:c=>c.tt&&!has(c,/(^|[^\p{L}])(?:içinde|içine|üzerinde|üstünde)/u)?['-de',/^-d[ae]$/]:null},TB={en:EN,de:DE,es:ES};
const VM=x=>/m[ea]k$/.test(String(x||''))&&!/(?:^|\s)(?:ekmek|yemek|parmak|ırmak|basamak|kaymak|çakmak|tokmak|yamak|damak|emek|demek)$/.test(x);/* mastar mı (ekmek, parmak isimdir) */
const sade=p=>/değil\)$/.test(p)?p:p.replace(/^\([^)]*\)\s*|\s*\([^)]*\)$/g,'').trim()||p;
const parts=SL=>{const o=[];(SL||[]).forEach((t,j)=>{const c=lxCleanSense(t);/* "koşul eki (-erdi)" → ayraçtaki ek de aranır */c.split(/[,;](?![^(]*\))/).map(x=>x.trim()).filter(Boolean).forEach(p=>{o.push([j,p]);const m=/\((-\p{L}+)\)/u.exec(p);if(m)o.push([j,m[1]])})});return o};
// İSİM MI FİİL Mİ (İngilizce): "the cause of" → neden, "neden olmak" değil; "will cause" → fiil. Yalnız kartta ikisi de varsa ve komşu kelime açıkça gösteriyorsa.
function pos(c,P){const v=P.filter(p=>VM(p[1])),n=P.filter(p=>!VM(p[1])&&!/^-|^…|^\(?zarf|m[ea]k\)|[dt][ıiuü]$/.test(p[1]));if(!v.length||!n.length||/^(?:go|make|take|get|do|have|set|let|put|run|like|well|just)$/.test(c.lw)||/(?:ed|ing)$/.test(c.lw))return null;const b=c.b[0]||'',a=c.a[0]||'',tight=!/[,;:.!?–—]\s*$/.test(c.bS);if(!tight)return null;
 if(DET.has(b)||PRP.has(b)||DET.has(c.b[1])&&ADJ.test(b)&&(a==='of'||a==='at'||a==='in'||a==='to'||c.end)||/^(?:end|due)$/.test(c.b[1]||'')&&b==='to'&&/s$/.test(c.lw))return n;if(MOD.has(b)&&!DET.has(c.b[1]))return v;return null}
/* aynı kelime birden çok geçiyor ve hangisi olduğu bilinmiyorsa kural yalnız hepsinde aynı sonucu veriyorsa geçer */window.lxRule=function(l,word,sent,tt,SL,nx){if(nx!=null)return one(l,word,sent,tt,SL,nx);const a=one(l,word,sent,tt,SL,0);if(!a)return null;for(let k=1;k<8;k++){const b=one(l,word,sent,tt,SL,k);if(b===undefined)return a;if(!b||b.part!==a.part)return null}return a};
function one(l,word,sent,tt,SL,nx){try{const lw=String(word||'').toLowerCase().replace(/’/g,"'"),F=(TB[l]||{})[lw];if(!sent||!TB[l]||!F&&l!=='en')return null;const s=String(sent),M=[...s.matchAll(TK)],A=M.map((m,i)=>i).filter(i=>M[i][0].toLowerCase().replace(/’/g,"'")===lw);const i=A[nx];if(i==null)return undefined;
 const m=M[i],bS=s.slice(0,m.index),aS=s.slice(m.index+m[0].length),t=j=>M[j]?M[j][0].toLowerCase().replace(/’/g,"'"):'',cl=[];for(let j=i+1;j<M.length;j++){const e0=M[j-1].index+M[j-1][0].length;if(/[,;:.!?–—()]/.test(s.slice(e0-1,M[j].index+1).replace(/\d[.,:]\d/g,'').replace(/^[\p{L}]|[\p{L}]$/gu,'')))break;cl.push(t(j))}
 const c={w:m[0],lw,b:[t(i-1),t(i-2),t(i-3)],a:cl.slice(0,4),cl,bS,aS,tt:low(tt),st:/(^|[.!?…:;–—-]|\.\.\.)\s*["“„'’(]*\s*$/.test(bS),end:/^\s*(?:$|[.,!?;:)"”’…])/.test(aS),q:/(^|[.!?…,:–—-])\s*["“„'’]*\s*$/.test(bS)&&/^[^.!]*\?/.test(aS)||/^[^.!]*\?/.test(aS)&&/^(?:what|where|when|why|how|who|which)$/.test(t(i-1)),dur:l==='en'?/^\s+(?:about |around |just |only |less than |more than |the next |the last |the past )*(?:\d+|an?|one|two|three|four|five|six|seven|eight|nine|ten|few|a few|several|many|half an?)[\s-]+(?:\p{L}+\s+)?(?:second|minute|hour|day|night|week|month|year|decade|centur)/iu.test(aS):false};
 const P=parts(SL);if(!F){if(P.length<2)return null;const N=pos(c,P);if(!N)return null;let h=null;try{const K=tt?lxGlTok(tt):null;h=K&&N.find(p=>lxGlHit(K,p[1]))}catch(e){}h=h||N[0];return{i:h[0],part:sade(h[1]),soft:1}}
 const r=F(c);if(!r)return null;const g=r[1]&&P.find(p=>r[1].test(p[1]))||r[2]&&P.find(p=>r[2].test(p[1]));/* kartta yoksa görev yine yazılır */return{i:g?g[0]:null,part:g&&!/yardımcı/.test(g[1])?sade(g[1]):r[0]}}catch(e){return null}}
const P0=window.lxPrepFix;window.lxPrepFix=function(l,word,sent,tt,r,n){if(r&&sent&&!r.code&&!r.ag&&!['user','phrase','list','marker','ai','code'].includes(r.src)){const q=lxRule(l,word,sent,tt,r.SL,n);if(q&&(!q.soft||r.part!==q.part)){/* yumuşak kural (isim / fiil) yalnız ters türden bir karşılığı değiştirir *//* -de gibi genel görev, çeviride karşılığı gerçekten görünen dar anlamı (in accordance with → uygun olarak) ezmez */if(!q.soft&&/^-d[ae]$/.test(q.part)){if(tt&&!/[\p{L}\d]['’]?[dt][ae](?:ki\p{L}*)?(?!\p{L})/u.test(low(tt)))return P0(l,word,sent,tt,r);const z=P0(l,word,sent,tt,r);if(z.src==='tr'&&!/^-/.test(z.part||''))return z}if(!q.soft||VM(r.part)!==VM(q.part))return{SL:r.SL,i:q.i,part:q.part,src:'kural',sure:!q.soft||r.sure}}}return P0(l,word,sent,tt,r)};
const G0=window.lxGlFall;window.lxGlFall=(p,l,word,tt,st)=>{const q=st&&(TB[l]||{})[String(word||'').toLowerCase()]?lxRule(l,word,st,tt,[]):null;return q?q.part:G0(p,l,word,tt,st)};
})();
