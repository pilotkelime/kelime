// v1087 (kılavuz O49, ChatGPT 5. test: mice "fare avlamak", liegt "yalanlar", dem ",", se levanta "kaldırmak"):
// Hazır çeviri servisinin karşılığı cümleye uymuyorsa ne yazılacağı TEK yerden seçilir. Bütün okuma yüzeyleri, liste, balon, kart ve yeni kelimenin ilk anlamı bunu kullanır.
// Yeni dil = tabloya bir satır.
(function(){
const T=s=>{const o={};s.trim().split('\n').forEach(l=>{const i=l.indexOf(':');o[l.slice(0,i).trim()]=l.slice(i+1).trim()});return o};
/* ayrılan (de) ve dönüşlü (es) fiiller: sözlük biçimi → karşılıklar; birden çoksa çeviri seçer */
const VB={de:T(`anrufen:telefon etmek|aramak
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
wahrnehmen:algılamak|fark etmek`),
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
reírse:gülmek`)};
/* çeviride karşılığı görünmeyen küçük kelimeler: ne işe yaradığı yazılır. YALNIZ servisin karşılığı çeviriye uymuyorsa kullanılır (das → "bu" çeviride geçiyorsa "bu" kalır) */
const ART='belirli artikel',FW={
 en:T(`the:${ART}\na:bir\nan:bir\nof:-in, -ın\nat:-de, -da\nto:-e, -a\nfrom:-den, -dan\nin:içinde\non:üzerinde\nis:-dır (olmak)\nare:-dır (olmak)\nwas:idi (olmak)\nwere:idi (olmak)`),
 de:T(`der:${ART}\ndie:${ART}\ndas:${ART}\nden:${ART}\ndem:${ART}\ndes:${ART}\nein:bir\neine:bir\neinen:bir\neinem:bir\neiner:bir\neines:bir\nsich:kendi (dönüşlü)\nauf:üzerinde\nin:içinde\nim:içinde\nam:-de, -da\nan:-de, -da\num:-de (saatte)\nzu:-e, -a\nzum:-e, -a\nzur:-e, -a\nvon:-den, -dan\nvom:-den, -dan\naus:-den, -dan\nmit:ile\nbei:yanında\nist:-dır (olmak)\nsind:-dır (olmak)\nwar:idi (olmak)\nwaren:idi (olmak)\nliegt:durmak, bulunmak\nliegen:durmak, bulunmak\nlag:durmak, bulunmak\nlagen:durmak, bulunmak\nsteht:durmak, bulunmak`),
 es:T(`el:${ART}\nla:${ART}\nlos:${ART}\nlas:${ART}\nun:bir\nuna:bir\nse:dönüşlü zamir\nme:beni, bana\nte:seni, sana\nnos:bizi, bize\nos:sizi, size\nde:-in, -den\ndel:-in, -den\na:-e, -a\nal:-e, -a\nen:-de, -da\ncon:ile\nes:-dır (olmak)\nson:-dır (olmak)\nestá:-dır (olmak)\nestán:-dır (olmak)\nhay:var`)};
window.lxVbTr=(l,t)=>((VB[l]||{})[String(t||'').toLowerCase()])||'';
/* servisin çöp karşılıkları: yalnız işaret (",") ya da dil bilgisi terimi ("işaret zamiri tekil") */
window.lxGlJunk=c=>!/\p{L}/u.test(c)||/(^|\s)(zamiri?|tekil|çoğul|edatı?|tanımlık|artikeli?|belirteci|bağlacı|dişil|eril|nötr)(\s|$)/i.test(c)&&/\s/.test(c.trim());
/* tek kelimelik kökü olan parçalı fiil: "stehe … auf" → aufstehen, "se levanta" → levantarse */
const MEM=new Map();window.lxVbOf=(l,t,st)=>{if(!VB[l]||!st||!window.lxPhInSent||!(window.lxPhSugReady&&lxPhSugReady(l))||/\s/.test(String(t)))return null;const k=l+'|'+String(t).toLowerCase()+'|'+st;if(MEM.has(k))return MEM.get(k);const c=lxPhInSent(l,t,st),lt=String(t).toLowerCase();let r=null;
 if(c&&!/\s/.test(c)&&lxVbTr(l,c)){const part=l==='es'?/^(me|te|se|nos|os|he|has|ha|hemos|habéis|han)$/.test(lt):c.startsWith(lt)&&lt.length<=8&&!/(e|st|t|en)$/.test(lt)||/^(weiter|kennen|heraus|herunter|vorbei|zusammen|zurück|durch|dar)$/.test(lt);r={c,part}}
 if(MEM.size>600)MEM.clear();MEM.set(k,r);return r};
window.lxVbMean=(l,t,st,tt)=>{const v=lxVbOf(l,t,st);if(!v)return'';return v.part?v.c+' parçası':lxGlPickCand(lxVbTr(l,v.c),tt||'')};
/* çeviriye uyan karşılık yoksa: küçük kelime tablosu, sonra (Almanca çekimli fiilde) kökün ilk fiil karşılığı, o da yoksa servisin ilk karşılığı */
window.lxGlFall=(p,l,word,tt)=>{const w=String(word||'').toLowerCase(),f=(FW[l]||{})[w];if(!p)return f||'';if(!tt)return p;const K=lxGlTok(tt),raw=String(tt).toLocaleLowerCase('tr').match(/\p{L}+/gu)||[];
 const c=String(lxGlossGet(l,word)||p).split('|').filter(Boolean);if(lxGlHit(K,p)||raw.includes(p.toLocaleLowerCase('tr')))return p;if(c.some(x=>lxGlHit(K,x)))return p;/* kısa karşılık (bu, o, ve) çeviride aynen geçiyorsa odur */{const s=c.find(x=>raw.includes(x.toLocaleLowerCase('tr')));if(s)return s}if(f)return f;
 if(l==='de'&&String(word)===w){const R=String(window.lxGlossRoot?lxGlossRoot(l,word):'').split('|').filter(Boolean),v=R.find(x=>/m[ea]k$/.test(x));if(v)return v}return p};
/* v1065–v1086 arasında "fare avlamak" gibi komşu kelimeyi de içine alan ilk anlamla eklenmiş kelimeler bir kez düzeltilir; hazırlanmış ya da elle düzeltilmiş karta dokunulmaz */
window.lxFixWideMean=()=>{let n=0;for(const k in D.words){const w=D.words[k];if(!w||w.note||w.img||(w.imgs||[]).length||w.hint||w.ued||w.prep||!w.tr||/[,;\/]/.test(w.tr))continue;const p=w.tr.trim().split(/\s+/);if(p.length!==2||!/m[ea]k$/.test(p[1])||lxGlLight(p))continue;const L=String(lxGlossGet(k.slice(0,k.indexOf(':')),k.slice(k.indexOf(':')+1))||'').split('|'),h=p[0].toLocaleLowerCase('tr'),q=L.find(x=>!/\s/.test(x)&&x.toLocaleLowerCase('tr').startsWith(h)&&x.length<=h.length+3);if(q){w.tr=q;w.amod=Date.now();n++}}return n};
/* "satın almak", "kontrol etmek", "geri dönmek" tek kavramdır; "fare avlamak" değildir */
window.lxGlLight=p=>/^(etmek|olmak|yapmak|almak|vermek|kalmak|gelmek|gitmek|çıkmak|çekmek|tutmak|atmak|kılmak|bulmak|düşmek|geçmek|koymak)$/.test(p[p.length-1])||/^(geri|ileri|yukarı|aşağı|dışarı|içeri|ayağa|yerine|ortaya|göz|hayal|devam|birlikte|yeniden|tekrar)$/.test(p[0]);
})();
