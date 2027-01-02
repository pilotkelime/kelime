// v965 (kılavuz G1–G4): GRAMER MODU. Kelimeyi değil YAPIYI sorar; Boşluk modunun ekranını kullanır (smShell). Sorular önceden yazılmış ve denetlenmiştir, telefonda üretilmez.
// Satır: cümle, cevap [köşeli] | yanlış seçenekler (virgülle) | tek cümlelik Türkçe kural | cümlenin Türkçesi.  "—" = artikel yok.
// Yeni konu = GR[dil].push([kimlik, ad, satırlar]). Yeni dil = GR'ye yeni anahtar. Denetim: tests/gramer-v965.cjs (her satır tek cevaplı, seçenekler ayrı, açıklama dolu).
// İlerleme kişiseldir: D.gram[dil]={t:{konu:{lv:1–4,c:seri}},q:{soru:üst üste doğru sayısı},off:{konu:1}}. Lexi modunun günlük kartlarına karışmaz.
const GR={de:[['art','der · die · das',`[Der] Tisch ist neu.|Die,Das,Den|Tisch erildir: der Tisch.|Masa yeni.
[Die] Lampe ist kaputt.|Der,Das,Den|-e ile biten isimlerin çoğu dişildir: die Lampe.|Lamba bozuk.
[Das] Mädchen spielt im Garten.|Der,Die,Den|-chen ile biten isimler her zaman das alır.|Kız bahçede oynuyor.
[Die] Zeitung liegt auf dem Tisch.|Der,Das,Den|-ung ekiyle türeyen isimler dişildir: die Zeitung, die Wohnung.|Gazete masanın üstünde duruyor.
[Der] Montag ist mein freier Tag.|Die,Das,Den|Günler, aylar ve mevsimler erildir.|Pazartesi benim boş günüm.
[Das] Auto steht vor dem Haus.|Der,Die,Den|Auto nötrdür: das Auto.|Araba evin önünde duruyor.
[Die] Freiheit ist wichtig.|Der,Das,Den|-heit ile biten isimler dişildir.|Özgürlük önemlidir.
[Der] Lehrer kommt aus Berlin.|Die,Das,Den|-er ile biten erkek meslek adları erildir.|Öğretmen Berlinli.
[Die] Lehrerin ist sehr nett.|Der,Das,Den|-in ile biten kadın meslek adları dişildir.|Öğretmen çok nazik.
[Das] Brötchen schmeckt gut.|Der,Die,Den|-chen ile biten isimler her zaman das alır.|Küçük ekmek lezzetli.
[Die] Wohnung ist zu klein.|Der,Das,Den|-ung ekiyle türeyen isimler dişildir: die Zeitung, die Wohnung.|Daire fazla küçük.
[Der] Sommer war sehr heiß.|Die,Das,Den|Mevsimler erildir: der Sommer.|Yaz çok sıcaktı.
[Das] Kind schläft schon.|Der,Die,Den|Kind nötrdür: das Kind.|Çocuk çoktan uyuyor.
[Die] Möglichkeit ist gering.|Der,Das,Den|-keit ile biten isimler dişildir.|İhtimal düşük.
[Der] Kaffee ist noch heiß.|Die,Das,Den|Kaffee erildir: der Kaffee.|Kahve hâlâ sıcak.
[Das] Wasser ist kalt.|Der,Die,Den|Wasser nötrdür: das Wasser.|Su soğuk.
[Die] Information ist falsch.|Der,Das,Den|-ion ile biten isimler dişildir.|Bilgi yanlış.
[Die] Universität ist sehr alt.|Der,Das,Den|-tät ile biten isimler dişildir.|Üniversite çok eski.
[Der] Zug kommt pünktlich an.|Die,Das,Den|Zug erildir: der Zug.|Tren vaktinde geliyor.
[Das] Buch gehört mir.|Der,Die,Den|Buch nötrdür: das Buch.|Kitap bana ait.
[Die] Freundschaft dauert schon lange.|Der,Das,Den|-schaft ile biten isimler dişildir.|Dostluk uzun zamandır sürüyor.
[Das] Zentrum ist nicht weit.|Der,Die,Den|-um ile biten isimlerin çoğu nötrdür.|Merkez uzak değil.
[Der] Frühling beginnt im März.|Die,Das,Den|Mevsimler erildir; -ling eki de eril yapar.|İlkbahar martta başlar.
[Die] Musik ist zu laut.|Der,Das,Den|-ik ile biten isimler dişildir.|Müzik fazla yüksek.
[Das] Essen ist fertig.|Der,Die,Den|Fiilden yapılan isimler nötrdür: essen → das Essen.|Yemek hazır.
[Der] Januar ist kalt.|Die,Das,Den|Aylar erildir: der Januar.|Ocak soğuktur.
[Die] Bäckerei öffnet um sechs.|Der,Das,Den|-ei ile biten isimler dişildir.|Fırın altıda açılır.
[Das] Dokument ist wichtig.|Der,Die,Den|Yabancı kökenli -ment'li isimler genelde nötrdür (das Dokument; der Moment gibi ayrıklar var).|Belge önemli.
[Der] Honig ist süß.|Die,Das,Den|-ig ile biten isimler erildir: der Honig, der König.|Bal tatlıdır.
[Die] Sonne scheint heute.|Der,Das,Den|Sonne dişildir: die Sonne (ama der Mond).|Bugün güneş parlıyor.`],
['kasus','Dativ / Akkusativ',`Ich fahre mit [dem] Zug.|der,den,das|mit'ten sonra her zaman Dativ gelir: der Zug → dem Zug.|Trenle gidiyorum.
Das Geschenk ist für [den] Lehrer.|dem,der,das|für'den sonra her zaman Akkusativ gelir: der Lehrer → den Lehrer.|Hediye öğretmen için.
Wir gehen durch [den] Park.|dem,der,das|durch'tan sonra her zaman Akkusativ gelir.|Parkın içinden geçiyoruz.
Sie kommt aus [der] Schule.|die,den,dem|aus'tan sonra her zaman Dativ gelir: die Schule → der Schule.|Okuldan geliyor.
Nach [dem] Essen trinke ich Kaffee.|das,den,der|nach'tan sonra her zaman Dativ gelir: das Essen → dem Essen.|Yemekten sonra kahve içerim.
Ich wohne bei [meiner] Tante.|meine,meinen,meinem|bei'dan sonra her zaman Dativ gelir: meine Tante → meiner Tante.|Teyzemin yanında oturuyorum.
Er geht ohne [seinen] Bruder.|seinem,sein,seine|ohne'den sonra her zaman Akkusativ gelir: sein Bruder → seinen Bruder.|Kardeşi olmadan gidiyor.
Das Buch liegt auf [dem] Tisch.|den,der,das|Nerede? (durma) → Dativ: auf dem Tisch.|Kitap masanın üstünde duruyor.
Ich lege das Buch auf [den] Tisch.|dem,der,das|Nereye? (hareket) → Akkusativ: auf den Tisch.|Kitabı masanın üstüne koyuyorum.
Die Kinder spielen in [dem] Garten.|den,der,das|Nerede? → Dativ: in dem Garten (kısası: im Garten).|Çocuklar bahçede oynuyor.
Wir gehen in [den] Garten.|dem,der,das|Nereye? → Akkusativ: in den Garten.|Bahçeye gidiyoruz.
Das Bild hängt an [der] Wand.|die,den,dem|Nerede? → Dativ: die Wand → der Wand.|Resim duvarda asılı.
Ich hänge das Bild an [die] Wand.|der,dem,das|Nereye? → Akkusativ: an die Wand.|Resmi duvara asıyorum.
Seit [einem] Jahr lerne ich Deutsch.|ein,einen,einer|seit'tan sonra her zaman Dativ gelir: ein Jahr → einem Jahr.|Bir yıldır Almanca öğreniyorum.
Ich gehe zu [dem] Arzt.|den,der,das|zu'dan sonra her zaman Dativ gelir: zu dem Arzt (kısası: zum Arzt).|Doktora gidiyorum.
Er kommt von [der] Arbeit.|die,den,dem|von'dan sonra her zaman Dativ gelir.|İşten geliyor.
Wir laufen um [den] See.|dem,der,das|um'dan sonra her zaman Akkusativ gelir: der See → den See.|Gölün çevresinde koşuyoruz.
Sie ist gegen [den] Plan.|dem,der,das|gegen'den sonra her zaman Akkusativ gelir.|O, plana karşı.
Die Katze sitzt unter [dem] Stuhl.|den,der,das|Nerede? → Dativ: unter dem Stuhl.|Kedi sandalyenin altında oturuyor.
Die Katze läuft unter [den] Stuhl.|dem,der,das|Nereye? → Akkusativ: unter den Stuhl.|Kedi sandalyenin altına koşuyor.
Ich helfe [dem] Mann.|den,der,das|helfen fiili Dativ ister: der Mann → dem Mann.|Adama yardım ediyorum.
Ich sehe [den] Mann.|dem,der,das|sehen fiili Akkusativ ister: der Mann → den Mann.|Adamı görüyorum.
Ich danke [der] Frau.|die,den,dem|danken fiili Dativ ister: die Frau → der Frau.|Kadına teşekkür ediyorum.
Er gibt [dem] Kind einen Apfel.|das,den,der|Kime? → Dativ: das Kind → dem Kind.|Çocuğa bir elma veriyor.
Ich kaufe [einen] Apfel.|ein,einem,eine|kaufen fiili Akkusativ ister: ein Apfel → einen Apfel.|Bir elma alıyorum.
Das Auto gehört [meinem] Vater.|meinen,mein,meine|gehören fiili Dativ ister: mein Vater → meinem Vater.|Araba babama ait.
Ich warte auf [den] Bus.|dem,der,das|warten auf kalıbı Akkusativ ister.|Otobüsü bekliyorum.
Wir sprechen mit [der] Lehrerin.|die,den,dem|mit'ten sonra her zaman Dativ gelir: die Lehrerin → der Lehrerin.|Öğretmenle konuşuyoruz.
Der Zug fährt durch [die] Stadt.|der,dem,das|durch'tan sonra Akkusativ gelir; dişilde die değişmez.|Tren şehrin içinden geçiyor.
Ich stelle die Flasche neben [das] Glas.|dem,den,der|Nereye? → Akkusativ; nötrde das değişmez.|Şişeyi bardağın yanına koyuyorum.`],
['konj','Fiil çekimi',`Ich [bin] heute sehr müde.|bist,ist,sind|sein fiili: ich bin, du bist, er ist.|Bugün çok yorgunum.
Du [bist] mein bester Freund.|bin,seid,ist|sein fiili: du bist.|Sen benim en iyi arkadaşımsın.
Wir [sind] seit zwei Stunden hier.|seid,ist,bin|sein fiili: wir sind, ihr seid.|İki saattir buradayız.
Ihr [seid] zu spät.|sind,bist,ist|sein fiili: ihr seid.|Geç kaldınız.
Er [hat] keine Zeit.|habe,hast,habt|haben fiili: er hat.|Onun vakti yok.
Du [hast] recht.|hat,habe,habt|haben fiili: du hast.|Haklısın.
Ich [habe] zwei Kinder.|hat,hast,haben|haben fiili: ich habe.|İki çocuğum var.
Sie [fährt] jeden Tag mit dem Bus.|fahrt,fahre,fährst|fahren düzensizdir: du fährst, er/sie fährt (a → ä).|Her gün otobüsle gider.
Du [sprichst] sehr gut Deutsch.|sprechst,spricht,spreche|sprechen düzensizdir: du sprichst (e → i).|Çok iyi Almanca konuşuyorsun.
Er [liest] ein Buch.|lest,lese,lesen|lesen düzensizdir: er liest (e → ie).|O bir kitap okuyor.
Das Kind [schläft] noch.|schlaft,schlafe,schlafen|schlafen düzensizdir: er schläft (a → ä).|Çocuk hâlâ uyuyor.
Was [isst] du zum Frühstück?|esst,esse,essen|essen düzensizdir: du isst, er isst (e → i).|Kahvaltıda ne yersin?
Er [nimmt] den Bus.|nehmt,nehme,nimmst|nehmen düzensizdir: du nimmst, er nimmt.|Otobüse biniyor.
Sie [sieht] den Film zum ersten Mal.|seht,sehe,siehst|sehen düzensizdir: sie sieht (e → ie).|Filmi ilk kez izliyor.
Ich [arbeite] bei einer Bank.|arbeitet,arbeitest,arbeiten|ich ile fiil -e alır: ich arbeite.|Bir bankada çalışıyorum.
Er [arbeitet] am Wochenende.|arbeite,arbeiten,arbeitest|Kökü -t ile biten fiilde araya e girer: er arbeitet.|Hafta sonu çalışıyor.
Wir [lernen] zusammen Deutsch.|lernt,lerne,lernst|wir ile fiil mastar gibidir: wir lernen.|Birlikte Almanca öğreniyoruz.
Ihr [kommt] aus der Türkei.|kommen,kommst,komme|ihr ile fiil -t alır: ihr kommt.|Siz Türkiye'den geliyorsunuz.
Du [wohnst] in Berlin.|wohnt,wohne,wohnen|du ile fiil -st alır: du wohnst.|Berlin'de oturuyorsun.
Die Kinder [spielen] im Garten.|spielt,spielst,spiele|Çoğul özne ile fiil -en alır: sie spielen.|Çocuklar bahçede oynuyor.
Mein Bruder [heißt] Ali.|heiße,heißen,geheißen|er/sie/es ile fiil -t alır: er heißt.|Erkek kardeşimin adı Ali.
Ich [weiß] es nicht.|weißt,wisse,wissen|wissen düzensizdir: ich weiß, du weißt, er weiß.|Bilmiyorum.
Er [wird] Arzt.|werdet,werde,werden|werden düzensizdir: du wirst, er wird.|O doktor olacak.
Du [gibst] mir das Buch.|gebst,gibt,gebe|geben düzensizdir: du gibst (e → i).|Kitabı bana veriyorsun.
Sie [trägt] eine rote Jacke.|tragt,trage,trägst|tragen düzensizdir: sie trägt (a → ä).|Kırmızı bir ceket giyiyor.
Der Zug [hält] hier nicht.|haltet,halte,halten|halten düzensizdir: er hält (a → ä).|Tren burada durmuyor.
Wann [kommst] du nach Hause?|kommt,komme,kommen|du ile fiil -st alır: du kommst.|Eve ne zaman geliyorsun?
Meine Eltern [wohnen] in Ankara.|wohnt,wohne,wohnst|Çoğul özne ile fiil -en alır.|Annemle babam Ankara'da oturuyor.
Er [läuft] jeden Morgen im Park.|lauft,laufe,läufst|laufen düzensizdir: er läuft (au → äu).|Her sabah parkta koşar.
Ihr [habt] viel Glück.|haben,hast,hat|haben fiili: ihr habt.|Çok şanslısınız.`],
['perf','Perfekt',`Ich [habe] gestern Fußball gespielt.|bin,hat,haben|Çoğu fiil Perfekt'i haben ile kurar: ich habe gespielt.|Dün futbol oynadım.
Er [ist] nach Berlin gefahren.|hat,sind,haben|Yer değiştirme bildiren fiiller sein alır: er ist gefahren.|Berlin'e gitti.
Wir [sind] ins Kino gegangen.|haben,seid,hat|gehen yer değiştirme bildirir, sein alır.|Sinemaya gittik.
Meine Schwester [hat] ein Buch gelesen.|ist,haben,sind|lesen nesne alır, Perfekt'i haben ile kurulur.|Bir kitap okudu.
Ich [bin] um sieben aufgestanden.|habe,ist,sind|aufstehen durum değişimi bildirir, sein alır.|Yedide kalktım.
Das Kind [ist] schnell eingeschlafen.|hat,sind,haben|einschlafen durum değişimi bildirir, sein alır.|Çocuk çabucak uykuya daldı.
Wir [haben] lange geschlafen.|sind,habt,hat|schlafen bir durumdur, yer değiştirme değildir: haben alır.|Uzun süre uyuduk.
Er [ist] zu Hause geblieben.|hat,sind,haben|bleiben istisnadır, sein alır: er ist geblieben.|Evde kaldı.
Was [ist] passiert?|hat,sind,haben|passieren her zaman sein alır.|Ne oldu?
Ich [habe] dich nicht gesehen.|bin,hat,haben|sehen nesne alır, haben ile kurulur.|Seni görmedim.
Sie [sind] gestern angekommen.|haben,seid,hat|ankommen yer değiştirme bildirir, sein alır.|Dün vardılar.
Ich habe das Fenster [geöffnet].|geöffnen,öffnet,öffnen|Düzenli fiil: ge- + kök + -t; kök -n ile bitince -et: geöffnet.|Pencereyi açtım.
Er hat viel [gearbeitet].|gearbeiten,arbeitet,arbeiten|Düzenli fiil: ge- + kök + -(e)t: gearbeitet.|Çok çalıştı.
Wir haben Pizza [gegessen].|geesst,gegesst,essen|essen düzensizdir: gegessen.|Pizza yedik.
Ich habe ein Bier [getrunken].|getrinkt,getrinken,trinken|trinken düzensizdir: getrunken.|Bir bira içtim.
Hast du den Brief [geschrieben]?|geschreibt,geschreiben,schreiben|schreiben düzensizdir: geschrieben.|Mektubu yazdın mı?
Sie hat mich [angerufen].|geanruft,angeruft,anrufen|Ayrılabilen fiilde ge araya girer: an-ge-rufen.|Beni aradı.
Ich habe im Supermarkt [eingekauft].|geeinkauft,einkauft,einkaufen|Ayrılabilen fiilde ge araya girer: ein-ge-kauft.|Markette alışveriş yaptım.
Er hat das Auto [verkauft].|geverkauft,vergekauft,verkaufen|ver- ile başlayan fiiller ge- almaz: verkauft.|Arabayı sattı.
Ich habe ihn nicht [verstanden].|geverstanden,verstandet,verstehen|ver- ile başlayan fiiller ge- almaz: verstanden.|Onu anlamadım.
Wir haben den Lehrer [besucht].|gebesucht,besuchen,besuchte|be- ile başlayan fiiller ge- almaz: besucht.|Öğretmeni ziyaret ettik.
Sie hat in Köln [studiert].|gestudiert,studieren,studierte|-ieren ile biten fiiller ge- almaz: studiert.|Köln'de üniversite okudu.
Ich habe lange mit ihm [telefoniert].|getelefoniert,telefonieren,telefonierte|-ieren ile biten fiiller ge- almaz: telefoniert.|Onunla uzun uzun telefonda konuştum.
Er hat mir [geholfen].|gehelft,gehelfen,helfen|helfen düzensizdir: geholfen.|Bana yardım etti.
Ich habe den Schlüssel [gefunden].|gefindet,gefinden,finden|finden düzensizdir: gefunden.|Anahtarı buldum.
Hast du gut [geschlafen]?|geschlaft,geschliefen,schlafen|schlafen düzensizdir: geschlafen.|İyi uyudun mu?
Wir haben viel [gelernt].|gelernen,lernt,lernen|Düzenli fiil: ge- + kök + -t: gelernt.|Çok şey öğrendik.
Ich habe das nicht [gewusst].|gewisst,gewissen,wissen|wissen düzensizdir: gewusst.|Bunu bilmiyordum.
Er ist nach Hause [gekommen].|gekommt,kommen,kam|kommen düzensizdir: gekommen.|Eve geldi.
Der Film hat um acht [begonnen].|gebeginnt,begonnt,beginnen|beginnen ge- almaz ve düzensizdir: begonnen.|Film sekizde başladı.`],
['konn','Bağlaçlar',`Ich bleibe zu Hause, [weil] ich krank bin.|denn,deshalb,trotzdem|Fiil sonda olduğuna göre yan cümle; sebep bağlacı weil'dir.|Hasta olduğum için evde kalıyorum.
Ich bleibe zu Hause, [denn] ich bin krank.|weil,dass,ob|Fiil ikinci sırada kaldıysa denn kullanılır; weil fiili sona atar.|Evde kalıyorum, çünkü hastayım.
Ich bin krank, [deshalb] bleibe ich zu Hause.|weil,denn,dass|Sonuç bildirir ve hemen ardından fiil gelir: deshalb bleibe ich.|Hastayım, bu yüzden evde kalıyorum.
Ich glaube, [dass] er recht hat.|ob,weil,als|Düşünce ve söz aktarırken dass kullanılır.|Bence o haklı.
Ich weiß nicht, [ob] er heute kommt.|weil,wenn,als|Evet/hayır sorusu aktarılırken ob kullanılır.|Bugün gelip gelmeyeceğini bilmiyorum.
[Wenn] ich Zeit habe, rufe ich dich an.|Als,Ob,Dass|Şimdi ve gelecekteki koşul için wenn kullanılır.|Vaktim olursa seni ararım.
[Als] ich ein Kind war, wohnten wir in Izmir.|Wenn,Ob,Dass|Geçmişte bir kez olan durum için als kullanılır.|Çocukken İzmir'de oturuyorduk.
Er geht ohne Jacke raus, [obwohl] es sehr kalt ist.|dass,ob,als|Beklenenin tersini bildirir: obwohl.|Çok soğuk olmasına rağmen ceketsiz çıkıyor.
Ich lerne Deutsch, [um] in Deutschland zu arbeiten.|damit,weil,dass|Özne aynıysa amaç um … zu ile söylenir.|Almanya'da çalışmak için Almanca öğreniyorum.
Ich spreche langsam, [damit] du mich verstehst.|um,ob,als|Özneler farklıysa amaç damit ile söylenir.|Beni anlayasın diye yavaş konuşuyorum.
Er ist müde, [aber] er arbeitet weiter.|weil,dass,ob|Zıtlık bildirir ve kelime sırasını değiştirmez: aber.|Yorgun ama çalışmaya devam ediyor.
Möchtest du Tee [oder] Kaffee?|aber,denn,weil|Seçenek sunarken oder kullanılır.|Çay mı istersin, kahve mi?
Ich komme nicht heute, [sondern] morgen.|oder,denn,dass|Olumsuzdan sonra düzeltme yaparken sondern kullanılır.|Bugün değil, yarın geliyorum.
[Bevor] ich schlafe, lese ich ein Buch.|Ob,Dass,Als|Bir işten önce yapılanı anlatır: bevor.|Uyumadan önce kitap okurum.
[Nachdem] er gegessen hatte, ging er spazieren.|Ob,Damit,Dass|Bir iş bittikten sonrasını anlatır: nachdem.|Yemek yedikten sonra yürüyüşe çıktı.
Warte hier, [bis] ich zurückkomme.|seit,als,ob|Bir ana kadar sürmeyi anlatır: bis.|Ben dönene kadar burada bekle.
[Seit] ich hier wohne, bin ich glücklich.|Bis,Ob,Dass|Bir andan beri süren durumu anlatır: seit.|Burada oturduğumdan beri mutluyum.
[Während] ich koche, hört sie Musik.|Ob,Dass,Als|Aynı anda olan iki işi anlatır: während.|Ben yemek yaparken o müzik dinliyor.
Sag mir bitte, [wann] der Zug abfährt.|wenn,als,denn|Zaman sorusu aktarılırken wann kullanılır, wenn değil.|Lütfen bana trenin ne zaman kalktığını söyle.
Das ist der Mann, [der] nebenan wohnt.|den,dem,die|İlgi zamiri yan cümlede öznedir: der Mann, der …|Bu, yan dairede oturan adam.
Das ist der Film, [den] ich gestern gesehen habe.|der,dem,die|İlgi zamiri yan cümlede nesnedir (Akkusativ): den.|Bu, dün izlediğim film.
Das ist die Frau, [der] ich geholfen habe.|die,den,dem|helfen Dativ ister; dişil Dativ ilgi zamiri der'dir.|Bu, yardım ettiğim kadın.
Ich weiß, [dass] du viel arbeitest.|denn,deshalb,trotzdem|Bilinen bir gerçeği aktarırken dass kullanılır.|Çok çalıştığını biliyorum.
Er fragt, [ob] wir morgen Zeit haben.|dass,weil,als|Soru aktarılırken ob kullanılır.|Yarın vaktimiz olup olmadığını soruyor.
[Wenn] es morgen regnet, bleiben wir zu Hause.|Als,Wann,Ob|Koşul bildirirken wenn kullanılır.|Yarın yağmur yağarsa evde kalırız.
[Obwohl] er krank ist, geht er zur Arbeit.|Damit,Ob,Dass|Beklenenin tersini bildirir: obwohl.|Hasta olmasına rağmen işe gidiyor.
Es regnet, [trotzdem] gehen wir spazieren.|obwohl,weil,dass|Hemen ardından fiil geliyorsa trotzdem kullanılır; obwohl fiili sona atar.|Yağmur yağıyor, yine de yürüyüşe çıkıyoruz.
Ich habe keine Zeit, [weil] ich arbeiten muss.|denn,deshalb,trotzdem|Fiil sonda olduğuna göre bağlaç weil'dir.|Çalışmak zorunda olduğum için vaktim yok.
Sie ist nicht nur klug, [sondern] auch fleißig.|oder,denn,dass|nicht nur … sondern auch kalıbı kullanılır.|O yalnız zeki değil, aynı zamanda çalışkan.
Je mehr ich lerne, [desto] besser verstehe ich.|als,dann,wie|je … desto kalıbı: ne kadar … o kadar.|Ne kadar çok öğrenirsem o kadar iyi anlıyorum.`],
['adj','Sıfat ekleri',`Das ist ein [guter] Film.|gute,guten,gutes|ein + eril yalın hâl: sıfat -er alır (der Film).|Bu iyi bir film.
Das ist eine [gute] Idee.|guter,guten,gutes|eine + dişil: sıfat -e alır.|Bu iyi bir fikir.
Das ist ein [kleines] Haus.|kleiner,kleine,kleinen|ein + nötr: sıfat -es alır (das Haus).|Bu küçük bir ev.
Der [neue] Lehrer ist nett.|neuer,neuen,neues|der/die/das + yalın hâl tekil: sıfat -e alır.|Yeni öğretmen nazik.
Die [alte] Frau wohnt hier.|alten,alter,altes|der/die/das + yalın hâl tekil: sıfat -e alır.|Yaşlı kadın burada oturuyor.
Das [kleine] Kind weint.|kleines,kleinen,kleiner|Belirli artikelden sonra yalın hâlde sıfat -e alır.|Küçük çocuk ağlıyor.
Ich kaufe einen [neuen] Computer.|neue,neuer,neues|Eril Akkusativ: einen neuen.|Yeni bir bilgisayar alıyorum.
Ich sehe den [alten] Mann.|alte,alter,altes|Eril Akkusativ: den alten.|Yaşlı adamı görüyorum.
Ich fahre mit dem [neuen] Auto.|neue,neues,neuem|Dativ'de sıfat her zaman -en alır.|Yeni arabayla gidiyorum.
Sie wohnt in einer [großen] Stadt.|große,großer,großes|Dativ'de sıfat her zaman -en alır.|Büyük bir şehirde oturuyor.
Die [neuen] Schuhe sind teuer.|neue,neuer,neues|Çoğulda artikelden sonra sıfat -en alır.|Yeni ayakkabılar pahalı.
Ich habe keine [guten] Ideen.|gute,guter,gutes|keine + çoğul: sıfat -en alır.|İyi fikirlerim yok.
Meine [kleinen] Kinder schlafen schon.|kleine,kleiner,kleines|İyelik sözcüğü + çoğul: sıfat -en alır.|Küçük çocuklarım çoktan uyuyor.
Ich trinke gern [kalten] Tee.|kalte,kaltes,kalter|Artikelsiz eril Akkusativ: sıfat artikelin ekini taşır (den → -en).|Soğuk çayı severim.
[Frisches] Brot schmeckt gut.|Frischer,Frische,Frischen|Artikelsiz nötr: sıfat das'ın ekini taşır (-es).|Taze ekmek lezzetlidir.
[Kalte] Milch mag ich nicht.|Kalter,Kaltes,Kalten|Artikelsiz dişil: sıfat die'nin ekini taşır (-e).|Soğuk sütü sevmem.
Er ist ein [alter] Freund von mir.|alte,alten,altes|ein + eril yalın hâl: sıfat -er alır.|O benim eski bir arkadaşım.
Wir haben ein [schönes] Zimmer.|schöne,schöner,schönen|ein + nötr Akkusativ: sıfat -es alır.|Güzel bir odamız var.
Sie trägt eine [rote] Jacke.|roten,roter,rotes|eine + dişil Akkusativ: sıfat -e alır.|Kırmızı bir ceket giyiyor.
Ich helfe der [alten] Frau.|alte,alter,altes|Dativ'de sıfat her zaman -en alır.|Yaşlı kadına yardım ediyorum.
Das ist mein [bester] Freund.|beste,besten,bestes|mein + eril yalın hâl: ein gibi davranır, sıfat -er alır.|Bu benim en iyi arkadaşım.
Kennst du die [neue] Kollegin?|neuen,neuer,neues|Dişil Akkusativ yalın hâl gibidir: die neue.|Yeni iş arkadaşını tanıyor musun?
Er wohnt in einem [kleinen] Dorf.|kleines,kleine,kleiner|Dativ'de sıfat her zaman -en alır.|Küçük bir köyde oturuyor.
Ich mag [deutsche] Filme.|deutschen,deutscher,deutsches|Artikelsiz çoğul yalın hâl ve Akkusativ: sıfat -e alır.|Alman filmlerini severim.
Trotz des [schlechten] Wetters gehen wir raus.|schlechte,schlechtes,schlechter|Genitiv'de artikelden sonra sıfat -en alır.|Kötü havaya rağmen dışarı çıkıyoruz.
Das Auto meines [älteren] Bruders ist kaputt.|ältere,älterer,älteres|Genitiv'de artikelden sonra sıfat -en alır.|Ağabeyimin arabası bozuk.
Guten Morgen, [lieber] Thomas!|liebe,lieben,liebes|Artikelsiz eril hitap: sıfat -er alır.|Günaydın sevgili Thomas!
Ich wünsche dir einen [schönen] Tag.|schöne,schöner,schönes|Eril Akkusativ: einen schönen Tag.|Sana güzel bir gün dilerim.
Mit [freundlichen] Grüßen.|freundliche,freundlicher,freundliches|Artikelsiz çoğul Dativ: sıfat -en alır.|Saygılarımla.
Das ist das [beste] Restaurant der Stadt.|bestes,besten,bester|das + nötr yalın hâl: sıfat -e alır.|Bu, şehrin en iyi restoranı.`],
['konj2','Konjunktiv II',`Wenn ich Zeit [hätte], würde ich dich besuchen.|habe,hatte,hättest|Gerçek olmayan koşul: haben → hätte.|Vaktim olsaydı seni ziyaret ederdim.
Wenn ich reich [wäre], würde ich ein Haus kaufen.|bin,war,wärst|Gerçek olmayan koşul: sein → wäre.|Zengin olsaydım bir ev alırdım.
Wenn ich Geld hätte, [würde] ich nach Japan reisen.|werde,wurde,würdest|Gerçek olmayan sonuç: würde + mastar.|Param olsaydı Japonya'ya giderdim.
An deiner Stelle [würde] ich zum Arzt gehen.|werde,wurde,würdest|An deiner Stelle (senin yerinde olsam) → würde + mastar.|Senin yerinde olsam doktora giderdim.
Wenn ich du [wäre], würde ich das nicht tun.|bin,war,wärst|Gerçek olmayan durum: sein → wäre.|Senin yerinde olsam bunu yapmazdım.
Wenn er mehr Zeit [hätte], käme er öfter.|hat,hatte,hättest|Gerçek olmayan koşul: haben → hätte.|Daha çok vakti olsaydı daha sık gelirdi.
Wenn ich doch nur mehr Geld [hätte]!|habe,hatte,hättest|Dilek cümlesi (keşke): Konjunktiv II kullanılır.|Keşke daha çok param olsaydı!
Wenn sie doch hier [wäre]!|ist,war,wärst|Dilek cümlesi (keşke): sein → wäre.|Keşke o burada olsaydı!
Wenn ich das nur [wüsste]!|weiß,wusste,wüsstest|Dilek cümlesi (keşke): wissen → wüsste.|Keşke bunu bilseydim!
Wenn ich das gewusst [hätte], wäre ich gekommen.|habe,hatte,hättest|Geçmişte gerçekleşmemiş koşul: hätte + Partizip.|Bunu bilseydim gelirdim.
Wenn er früher gekommen [wäre], hätte er sie gesehen.|ist,war,wärst|Geçmişte gerçekleşmemiş koşul: sein alan fiilde wäre + Partizip.|Daha erken gelseydi onu görürdü.
Ich [hätte] dich angerufen, wenn ich deine Nummer gehabt hätte.|habe,hatte,hättest|Geçmişte gerçekleşmemiş sonuç: hätte + Partizip.|Numaran bende olsaydı seni arardım.
Wir [wären] gern länger geblieben, aber wir hatten keine Zeit.|sind,waren,wäre|Gerçekleşmemiş istek: wären + Partizip.|Daha uzun kalmak isterdik ama vaktimiz yoktu.
Wenn ich fliegen [könnte], wäre ich schon bei dir.|kann,konnte,könntest|Gerçek olmayan koşul: können → könnte.|Uçabilseydim çoktan yanında olurdum.
Wenn du früher aufstehen [würdest], hättest du mehr Zeit.|wirst,wurdest,würde|Gerçek olmayan koşul: würdest + mastar.|Daha erken kalksan daha çok vaktin olurdu.
Wenn wir ein Auto [hätten], müssten wir nicht mit dem Bus fahren.|haben,hatten,hätte|Gerçek olmayan koşul: haben → hätten.|Arabamız olsaydı otobüsle gitmek zorunda kalmazdık.
Wenn ihr hier [wärt], könnten wir zusammen essen.|seid,wart,wäre|Gerçek olmayan koşul: ihr seid → ihr wärt.|Burada olsaydınız birlikte yemek yiyebilirdik.
Wenn es nicht so teuer [wäre], würde ich es kaufen.|ist,war,wärst|Gerçek olmayan koşul: sein → wäre.|Bu kadar pahalı olmasaydı alırdım.
Wenn ich besser Deutsch sprechen [könnte], würde ich in Berlin arbeiten.|kann,konnte,könntest|Gerçek olmayan koşul: können → könnte.|Daha iyi Almanca konuşabilseydim Berlin'de çalışırdım.
Wenn ich nicht arbeiten [müsste], würde ich mehr reisen.|muss,musste,müsstest|Gerçek olmayan koşul: müssen → müsste.|Çalışmak zorunda olmasaydım daha çok gezerdim.
Wenn du mich gefragt [hättest], hätte ich dir geholfen.|hast,hattest,hätte|Geçmişte gerçekleşmemiş koşul: hättest + Partizip.|Bana sorsaydın sana yardım ederdim.
Wenn sie den Bus nicht verpasst [hätte], wäre sie pünktlich gewesen.|hat,hatte,hättest|Geçmişte gerçekleşmemiş koşul: hätte + Partizip.|Otobüsü kaçırmasaydı vaktinde gelmiş olurdu.
Wenn ich an deiner Stelle [wäre], würde ich kündigen.|bin,war,wärst|Gerçek olmayan durum: sein → wäre.|Senin yerinde olsam istifa ederdim.
Wenn das Wetter besser [wäre], könnten wir schwimmen gehen.|ist,war,wärst|Gerçek olmayan koşul: sein → wäre.|Hava daha iyi olsaydı yüzmeye gidebilirdik.
Was [würdest] du tun, wenn du im Lotto gewinnen würdest?|wirst,wurdest,würde|Hayalî durum sorulurken würdest + mastar.|Piyangoyu kazansan ne yapardın?
Wenn ich mehr Geld hätte, [könnte] ich mir ein Auto kaufen.|kann,konnte,könntest|Gerçek olmayan sonuç: können → könnte.|Daha çok param olsaydı kendime bir araba alabilirdim.
Wenn er hier wäre, [wüsste] er, was zu tun ist.|weiß,wusste,wüsstest|Gerçek olmayan sonuç: wissen → wüsste.|Burada olsaydı ne yapılacağını bilirdi.
Wenn ich Zeit hätte, [käme] ich gern mit.|komme,kam,kämst|Gerçek olmayan sonuç: kommen → käme.|Vaktim olsaydı seve seve gelirdim.
Wenn wir gestern Zeit gehabt hätten, [wären] wir gekommen.|sind,waren,wäre|Geçmişte gerçekleşmemiş sonuç: wären + Partizip.|Dün vaktimiz olsaydı gelirdik.
Wenn du mir geholfen hättest, [hätte] ich es geschafft.|habe,hatte,hättest|Geçmişte gerçekleşmemiş sonuç: hätte + Partizip.|Bana yardım etseydin başarırdım.`],
['dpass','Passiv (edilgen)',`Das Haus [wird] gerade gebaut.|hat,werden,wirst|Passiv: werden + Partizip; tekil özne ile wird.|Ev şu anda yapılıyor.
Die Briefe [werden] jeden Tag gebracht.|wird,haben,werdet|Passiv: çoğul özne ile werden.|Mektuplar her gün getirilir.
Das Auto [wurde] gestern repariert.|wurden,hat,worden|Passiv geçmiş zaman: wurde + Partizip.|Araba dün tamir edildi.
Die Fenster [wurden] letzte Woche geputzt.|wurde,haben,worden|Passiv geçmiş zaman, çoğul: wurden.|Pencereler geçen hafta silindi.
Hier [wird] Deutsch gesprochen.|werden,hat,worden|Passiv: wird + Partizip.|Burada Almanca konuşulur.
Das Buch ist von einem Türken geschrieben [worden].|geworden,werden,wurde|Passiv Perfekt: ist + Partizip + worden (geworden değil).|Kitap bir Türk tarafından yazılmış.
Der Dieb ist gestern verhaftet [worden].|geworden,werden,wurde|Passiv Perfekt: ist … worden.|Hırsız dün tutuklandı.
Die Rechnung muss heute bezahlt [werden].|worden,wird,geworden|Modal fiil + Partizip + werden.|Fatura bugün ödenmeli.
Das Zimmer muss noch aufgeräumt [werden].|worden,geworden,wird|Modal fiil + Partizip + werden.|Odanın daha toplanması gerekiyor.
Der Brief wurde [von] meiner Mutter geschrieben.|bei,aus,für|İşi yapan kişi von + Dativ ile verilir.|Mektup annem tarafından yazıldı.
Das Haus wurde [durch] ein Feuer zerstört.|bei,aus,mit|Sebep ya da araç durch + Akkusativ ile verilir.|Ev bir yangın yüzünden yıkıldı.
In Deutschland [wird] viel Brot gegessen.|werden,hat,werdet|Passiv: wird + Partizip.|Almanya'da çok ekmek yenir.
Die Tür wird um acht Uhr [geöffnet].|öffnen,öffnet,geöffnen|Passiv'de fiil Partizip II olur: geöffnet.|Kapı saat sekizde açılır.
Das Essen wird gerade [gekocht].|kochen,kocht,gekochen|Passiv'de fiil Partizip II olur: gekocht.|Yemek şu anda pişiriliyor.
Wann wurde das Telefon [erfunden]?|erfinden,erfindet,geerfunden|Passiv'de fiil Partizip II olur: erfunden.|Telefon ne zaman icat edildi?
Die Kinder werden von der Mutter [abgeholt].|abholen,abgeholen,geabholt|Passiv'de fiil Partizip II olur: abgeholt.|Çocuklar anneleri tarafından alınıyor.
Der Patient [wird] morgen operiert.|werden,hat,wirst|Passiv: wird + Partizip.|Hasta yarın ameliyat edilecek.
Die Prüfung ist schon korrigiert [worden].|geworden,werden,wurde|Passiv Perfekt: ist … worden.|Sınav çoktan okundu.
Das kann nicht [gemacht] werden.|machen,macht,gemachen|Modal fiil + Partizip + werden.|Bu yapılamaz.
Die Straße [wird] seit Monaten repariert.|werden,hat,worden|Passiv: wird + Partizip.|Yol aylardır onarılıyor.
Der Film [wurde] in Istanbul gedreht.|wurden,hat,worden|Passiv geçmiş zaman: wurde + Partizip.|Film İstanbul'da çekildi.
Die Gäste [wurden] herzlich begrüßt.|wurde,haben,worden|Passiv geçmiş zaman, çoğul: wurden.|Konuklar içtenlikle karşılandı.
Das Paket ist gestern geliefert [worden].|geworden,werden,wurde|Passiv Perfekt: ist … worden.|Paket dün teslim edildi.
Die Hausaufgaben müssen bis morgen gemacht [werden].|worden,wird,geworden|Modal fiil + Partizip + werden.|Ödevler yarına kadar yapılmalı.
Das Museum [wird] um zehn Uhr geöffnet.|werden,hat,werdet|Passiv: wird + Partizip.|Müze saat onda açılır.
Ich [wurde] in Ankara geboren.|wurden,habe,wurdest|Passiv geçmiş zaman: ich wurde geboren.|Ankara'da doğdum.
Der Vertrag soll morgen unterschrieben [werden].|worden,geworden,wird|Modal fiil + Partizip + werden.|Sözleşmenin yarın imzalanması gerekiyor.
Es [wird] hier nicht geraucht.|werden,hat,werdet|Öznesiz Passiv: es wird + Partizip.|Burada sigara içilmez.
Die Stadt [wurde] im Krieg zerstört.|wurden,hat,worden|Passiv geçmiş zaman: wurde + Partizip.|Şehir savaşta yıkıldı.
Das Problem konnte schnell gelöst [werden].|worden,geworden,wird|Modal fiil + Partizip + werden.|Sorun çabucak çözülebildi.`],
['gen','Genitiv',`Das ist das Auto [meines] Vaters.|meinem,meinen,meiner|Genitiv eril: meines + isim -s.|Bu babamın arabası.
Das ist die Tasche [meiner] Mutter.|meine,meinen,meines|Genitiv dişil: meiner.|Bu annemin çantası.
Die Farbe [des] Autos gefällt mir.|dem,den,das|Genitiv nötr: des + isim -s.|Arabanın rengi hoşuma gidiyor.
Das Ende [des] Films war traurig.|dem,der,den|Genitiv eril: des + isim -s.|Filmin sonu hüzünlüydü.
Die Tür [des] Hauses ist offen.|dem,das,der|Genitiv nötr: des + isim -es.|Evin kapısı açık.
Der Name [der] Straße ist lang.|die,des,dem|Genitiv dişil: der.|Sokağın adı uzun.
Die Kinder [der] Nachbarn sind laut.|den,die,das|Genitiv çoğul: der.|Komşuların çocukları gürültücü.
Trotz [des] Regens gehen wir spazieren.|den,das,die|trotz Genitiv ister: des Regens.|Yağmura rağmen yürüyüşe çıkıyoruz.
Während [des] Unterrichts darf man nicht telefonieren.|den,das,die|während Genitiv ister: des Unterrichts.|Ders sırasında telefonla konuşulmaz.
Wegen [des] schlechten Wetters bleiben wir zu Hause.|den,das,der|wegen Genitiv ister: des Wetters.|Kötü hava yüzünden evde kalıyoruz.
Während [der] Ferien fahren wir ans Meer.|die,des,das|Genitiv çoğul: der Ferien.|Tatil boyunca denize gidiyoruz.
Wegen [der] Krankheit konnte er nicht kommen.|die,des,das|Genitiv dişil: der Krankheit.|Hastalık yüzünden gelemedi.
Statt [eines] Autos kaufte er ein Fahrrad.|einen,ein,einer|statt Genitiv ister: eines Autos.|Araba yerine bisiklet aldı.
Innerhalb [einer] Woche bekommen Sie eine Antwort.|eine,einen,eines|innerhalb Genitiv ister: einer Woche.|Bir hafta içinde yanıt alırsınız.
Außerhalb [der] Stadt ist es ruhig.|die,des,das|außerhalb Genitiv ister: der Stadt.|Şehrin dışı sakindir.
Das ist das Büro [des] Chefs.|dem,den,das|Genitiv eril: des Chefs.|Bu patronun ofisi.
Der Hund [des] Nachbarn bellt oft.|dem,das,die|Genitiv eril: des Nachbarn (n-çekimi).|Komşunun köpeği sık sık havlar.
Das Auto meines [Bruders] ist neu.|Bruder,Brüder,Brüdern|Eril ve nötr isimler Genitiv'de -s ya da -es alır.|Erkek kardeşimin arabası yeni.
Die Meinung des [Arztes] ist wichtig.|Arzt,Arzten,Ärzte|Tek heceli eril isimler Genitiv'de çoğunlukla -es alır.|Doktorun görüşü önemli.
Am Ende des [Jahres] feiern wir.|Jahr,Jahren,Jahre|Nötr isimler Genitiv'de -s ya da -es alır.|Yılın sonunda kutlama yaparız.
Das Dach des [Hauses] ist rot.|Haus,Häuser,Häusern|-s sesiyle biten isimler Genitiv'de -es alır.|Evin çatısı kırmızı.
[Wessen] Tasche ist das?|Wem,Wen,Wer|Kimin? sorusu Genitiv'dir: wessen.|Bu kimin çantası?
Das ist [Annas] Buch.|Anna,Annaes|Özel adlarda Genitiv -s ile yapılır, kesme işareti konmaz.|Bu Anna'nın kitabı.
Die Wohnung [meiner] Eltern ist groß.|meinen,meine,meines|Genitiv çoğul: meiner.|Annemle babamın dairesi büyük.
Der Titel [dieses] Buches ist interessant.|diesem,diesen,dieser|Genitiv nötr: dieses + isim -es.|Bu kitabın adı ilginç.
Die Qualität [dieser] Schuhe ist sehr gut.|diese,diesen,dieses|Genitiv çoğul: dieser.|Bu ayakkabıların kalitesi çok iyi.
Der Geburtstag [meines] Sohnes ist im Mai.|meinem,meinen,meiner|Genitiv eril: meines + isim -es.|Oğlumun doğum günü mayısta.
Die Hauptstadt [der] Türkei ist Ankara.|die,des,dem|Genitiv dişil: der Türkei.|Türkiye'nin başkenti Ankara'dır.
Aufgrund [des] Streiks fahren keine Züge.|den,das,die|aufgrund Genitiv ister: des Streiks.|Grev nedeniyle tren seferi yok.
Das Leben [eines] Piloten ist spannend.|einen,einem,einer|Genitiv eril: eines Piloten (n-çekimi).|Bir pilotun hayatı heyecan vericidir.`],
['wo','Kelime sırası',`Heute [gehe ich] ins Kino.|ich gehe,ich gehen,gehen ich|Cümle başka bir öğeyle başlarsa fiil yine ikinci sıradadır; özne arkadan gelir.|Bugün sinemaya gidiyorum.
Morgen [kommt er] nach Hause.|er kommt,er kommen,kommen er|Fiil ikinci sırada kalır: Morgen kommt er.|Yarın eve geliyor.
Am Wochenende [besuchen wir] unsere Eltern.|wir besuchen,wir besucht,besucht wir|Fiil ikinci sırada kalır; özne arkadan gelir.|Hafta sonu annemle babamı ziyaret ediyoruz.
Ich weiß, dass [er morgen kommt].|er kommt morgen,kommt er morgen,er morgen kommen|dass yan cümlesinde çekimli fiil sona gider.|Yarın geleceğini biliyorum.
Ich bleibe zu Hause, weil [ich krank bin].|ich bin krank,bin ich krank,ich krank ist|weil yan cümlesinde çekimli fiil sona gider.|Hasta olduğum için evde kalıyorum.
Wenn ich Zeit habe, [rufe ich] dich an.|ich rufe,rufen ich,ich rufen|Yan cümle başta ise ana cümle fiille başlar.|Vaktim olursa seni ararım.
Ich [stehe um sechs auf].|aufstehe um sechs,um sechs aufstehe,auf stehe um sechs|Ayrılabilen fiilde ön ek cümlenin sonuna gider.|Altıda kalkarım.
Er [ruft seine Mutter an].|anruft seine Mutter,seine Mutter anruft,an ruft seine Mutter|Ayrılabilen fiilde ön ek cümlenin sonuna gider.|Annesini arıyor.
Ich [muss heute arbeiten].|muss arbeiten heute,heute arbeiten muss,arbeiten muss heute|Modal fiil ikinci sırada, mastar sonda durur.|Bugün çalışmam gerek.
Wir [wollen ins Kino gehen].|wollen gehen ins Kino,ins Kino gehen wollen,gehen wollen ins Kino|Modal fiil ikinci sırada, mastar sonda durur.|Sinemaya gitmek istiyoruz.
Ich [habe ihn gesehen].|habe gesehen ihn,ihn gesehen habe,gesehen habe ihn|Perfekt'te yardımcı fiil ikinci sırada, Partizip sonda durur.|Onu gördüm.
Er sagt, dass [er keine Zeit hat].|er hat keine Zeit,hat er keine Zeit,er keine Zeit haben|dass yan cümlesinde çekimli fiil sona gider.|Vakti olmadığını söylüyor.
Ich weiß nicht, ob [sie heute kommt].|sie kommt heute,kommt sie heute,kommt heute sie|ob yan cümlesinde çekimli fiil sona gider.|Bugün gelip gelmeyeceğini bilmiyorum.
Obwohl es regnet, [gehen wir] spazieren.|wir gehen,wir geht,geht wir|Yan cümle başta ise ana cümle fiille başlar.|Yağmur yağmasına rağmen yürüyüşe çıkıyoruz.
Ich komme nicht, denn [ich bin krank].|ich krank bin,bin ich krank,krank ich bin|denn kelime sırasını değiştirmez: özne + fiil.|Gelmiyorum, çünkü hastayım.
Er ist müde, aber [er arbeitet] weiter.|arbeitet er,er arbeiten,arbeiten er|aber kelime sırasını değiştirmez: özne + fiil.|Yorgun ama çalışmaya devam ediyor.
Ich bin krank, deshalb [bleibe ich] zu Hause.|ich bleibe,ich bleiben,bleiben ich|deshalb birinci sırayı tutar; ardından hemen fiil gelir.|Hastayım, bu yüzden evde kalıyorum.
Wann [kommst du] nach Hause?|du kommst,du kommen,kommen du|Soru kelimesinden sonra fiil, sonra özne gelir.|Eve ne zaman geliyorsun?
Wo [wohnt deine Schwester] jetzt?|deine Schwester wohnt,deine Schwester wohnen,wohnen deine Schwester|Soru kelimesinden sonra fiil, sonra özne gelir.|Kız kardeşin şimdi nerede oturuyor?
Ich gebe [es ihm].|ihm es,ihn es,es ihn|İki zamir varsa önce Akkusativ, sonra Dativ gelir: es ihm.|Onu ona veriyorum.
Kannst du mir sagen, wo [der Bahnhof ist]?|ist der Bahnhof,der ist Bahnhof,ist Bahnhof der|Aktarılan soruda çekimli fiil sona gider.|Garın nerede olduğunu söyleyebilir misin?
Das ist der Mann, den [ich gesehen habe].|ich habe gesehen,habe ich gesehen,gesehen ich habe|İlgi cümlesinde çekimli fiil sona gider.|Bu, gördüğüm adam.
Nachdem er gegessen hatte, [ging er] spazieren.|er ging,er gehen,gehen er|Yan cümle başta ise ana cümle fiille başlar.|Yemek yedikten sonra yürüyüşe çıktı.
Ich lerne Deutsch, um in Deutschland [zu arbeiten].|arbeiten zu,arbeiten,zu gearbeitet|um … zu: zu mastardan hemen önce gelir.|Almanya'da çalışmak için Almanca öğreniyorum.
Er hat vergessen, die Tür [abzuschließen].|zu abschließen,abschließen zu,abschließen|Ayrılabilen fiilde zu araya girer: ab-zu-schließen.|Kapıyı kilitlemeyi unuttu.
Ich habe keine Lust, heute [auszugehen].|zu ausgehen,ausgehen zu,ausgehen|Ayrılabilen fiilde zu araya girer: aus-zu-gehen.|Bugün dışarı çıkmak içimden gelmiyor.
Ich [kaufe heute nicht ein].|einkaufe heute nicht,nicht einkaufe heute,ein kaufe heute nicht|Ayrılabilen fiilde ön ek cümlenin sonuna gider.|Bugün alışveriş yapmıyorum.
Gestern [hat es] den ganzen Tag geregnet.|es hat,es haben,haben es|Cümle zaman ifadesiyle başlarsa fiil ikinci sırada kalır.|Dün bütün gün yağmur yağdı.
Sie fragt, wann [der Zug abfährt].|fährt der Zug ab,der Zug fährt ab,abfährt der Zug|Aktarılan soruda fiil sona gider ve ön ek ayrılmaz.|Trenin ne zaman kalktığını soruyor.
Ich glaube, dass [er es gelesen hat].|er hat es gelesen,hat er es gelesen,er es gelesen haben|dass yan cümlesinde çekimli fiil en sona gider.|Sanırım onu okudu.`],
['modalv','Modalverben',`Ich [kann] gut schwimmen.|kannst,können,könnt|können: ich kann, du kannst, er kann.|İyi yüzebilirim.
Du [musst] jetzt gehen.|muss,müssen,müsst|müssen: ich muss, du musst, er muss.|Şimdi gitmelisin.
Er [will] Arzt werden.|willst,wollen,wollt|wollen: ich will, du willst, er will (-t almaz).|Doktor olmak istiyor.
Wir [dürfen] hier nicht rauchen.|darf,darfst,dürft|dürfen: wir dürfen, ihr dürft.|Burada sigara içemeyiz.
[Kannst] du mir helfen?|Kann,Können,Könnt|können: du kannst.|Bana yardım edebilir misin?
Ihr [sollt] leise sein.|soll,sollst,sollen|sollen: ihr sollt.|Sessiz olmalısınız.
Meine Mutter [möchte] einen Kaffee trinken.|möchtest,möchten,möchtet|möchten: ich möchte, er / sie möchte.|Annem bir kahve içmek istiyor.
Ich [muss] morgen früh aufstehen.|musst,müssen,müsst|müssen: ich muss (ek almaz).|Yarın erken kalkmam gerek.
Hier [darf] man nicht parken.|darfst,dürfen,dürft|man ile fiil er / sie / es gibi çekilir: man darf.|Buraya park edilmez.
Das Kind [kann] schon lesen.|kannst,können,könnt|können: er / sie / es kann (-t almaz).|Çocuk artık okuyabiliyor.
Heute kann ich leider nicht [kommen].|komme,kommt,gekommen|Modalverb çekilir, asıl fiil mastar hâlde sonda durur.|Bugün maalesef gelemem.
Er muss viel [arbeiten].|arbeitet,gearbeitet,arbeite|Modalverb çekilir, asıl fiil mastar hâlde sonda durur.|Çok çalışması gerek.
Wir wollen ins Kino [gehen].|geht,gegangen,gehe|Modalverb çekilir, asıl fiil mastar hâlde sonda durur.|Sinemaya gitmek istiyoruz.
Ich [will] nach Hause.|willst,wollen,wollt|wollen: ich will (ek almaz).|Eve gitmek istiyorum.
Du [darfst] das nicht machen.|darf,dürfen,dürft|dürfen: du darfst.|Bunu yapamazsın.
Kinder [müssen] in die Schule gehen.|muss,musst,müsst|Çoğul özne: sie müssen.|Çocuklar okula gitmek zorunda.
[Möchtest] du etwas trinken?|Möchte,Möchten,Möchtet|möchten: du möchtest.|Bir şey içmek ister misin?
Was [soll] ich machen?|sollst,sollen,sollt|sollen: ich soll (ek almaz).|Ne yapmalıyım?
Die Kinder [wollen] draußen spielen.|will,willst,wollt|Çoğul özne: sie wollen.|Çocuklar dışarıda oynamak istiyor.
Als Kind [konnte] ich nicht schwimmen.|konntest,konnten,konntet|Präteritum: ich konnte, du konntest.|Çocukken yüzemezdim.
Gestern [musste] ich lange arbeiten.|musstest,mussten,musstet|Präteritum: ich musste, du musstest.|Dün uzun süre çalışmak zorunda kaldım.
Wir [wollten] dich nicht stören.|wollte,wolltest,wolltet|Präteritum: wir wollten.|Seni rahatsız etmek istemedik.
Du [sollst] mehr Wasser trinken.|soll,sollen,sollt|sollen: du sollst.|Daha çok su içmelisin.
Ich [darf] heute länger aufbleiben.|darfst,dürfen,dürft|dürfen: ich darf (ek almaz).|Bugün daha geç yatabilirim.
[Können] wir morgen darüber sprechen?|Kann,Kannst,Könnt|können: wir können.|Bunu yarın konuşabilir miyiz?
Sie müssen das Formular [ausfüllen].|füllen aus,ausgefüllt,ausfüllt|Modalverb ile ayrılabilen fiil bitişik mastar olarak sonda durur.|Formu doldurmanız gerek.
Er kann sehr gut Deutsch [sprechen].|spricht,gesprochen,sprecht|Modalverb çekilir, asıl fiil mastar hâlde sonda durur.|Çok iyi Almanca konuşabiliyor.
Ihr [könnt] gern hier bleiben.|kann,kannst,können|können: ihr könnt.|İsterseniz burada kalabilirsiniz.
Mein Bruder [mag] keinen Fisch.|magst,mögen,mögt|mögen: ich mag, du magst, er mag.|Erkek kardeşim balık sevmez.
[Darf] ich hier sitzen?|Darfst,Dürfen,Dürft|dürfen: ich darf.|Buraya oturabilir miyim?`],
['trenn','Trennbare Verben',`Ich [stehe] jeden Tag um sieben Uhr auf.|aufstehe,aufstehen,stehst|aufstehen ayrılır: ich stehe … auf.|Her gün saat yedide kalkarım.
Der Zug kommt um acht Uhr [an].|ankommt,ankommen,angekommen|ankommen ayrılır: ön ek cümlenin sonuna gider.|Tren saat sekizde varıyor.
Wann [fängt] der Film an?|anfängt,anfangen,fängst|anfangen ayrılır: der Film fängt … an.|Film ne zaman başlıyor?
Ich rufe dich morgen [an].|anrufe,anrufen,angerufen|anrufen ayrılır: ön ek cümlenin sonuna gider.|Seni yarın ararım.
Wir kaufen am Samstag zusammen [ein].|einkaufen,einkauft,eingekauft|einkaufen ayrılır: ön ek cümlenin sonuna gider.|Cumartesi günü birlikte alışveriş yaparız.
Mach bitte die Tür [zu]!|zumachen,zugemacht,zumachst|zumachen ayrılır: emirde de ön ek sonda durur.|Lütfen kapıyı kapat!
Er [sieht] jeden Abend fern.|fernsieht,fernsehen,siehst|fernsehen ayrılır: er sieht … fern.|Her akşam televizyon izler.
Ich muss morgen früh [aufstehen].|stehe auf,aufstehe,aufgestanden|Modalverb ile ayrılabilen fiil bitişik mastar olarak sonda durur.|Yarın erken kalkmam gerek.
Kannst du mich später [anrufen]?|rufst an,anrufst,angerufen|Modalverb ile ayrılabilen fiil bitişik mastar olarak sonda durur.|Beni sonra arayabilir misin?
Ich habe dich gestern [angerufen].|geanruft,angeruft,anrufen|Ayrılabilen fiilin Partizip'i: ön ek + ge + kök (an-ge-rufen).|Seni dün aradım.
Wir sind um sechs Uhr [aufgestanden].|geaufstanden,aufgesteht,aufstehen|Ayrılabilen fiilin Partizip'i: auf-ge-standen.|Saat altıda kalktık.
Hast du schon [eingekauft]?|geeinkauft,einkaufen,eingekaufen|Ayrılabilen fiilin Partizip'i: ein-ge-kauft.|Alışveriş yaptın mı?
Der Film hat schon [angefangen].|geanfangen,angefangt,anfangen|Ayrılabilen fiilin Partizip'i: an-ge-fangen.|Film başladı bile.
Ich weiß, dass der Zug um acht Uhr [ankommt].|kommt an,ankommen,angekommen|Yan cümlede ayrılabilen fiil ayrılmaz, bitişik ve sonda durur.|Trenin saat sekizde vardığını biliyorum.
Er sagt, dass er morgen [mitkommt].|kommt mit,mitkommen,mitgekommen|Yan cümlede ayrılabilen fiil ayrılmaz, bitişik ve sonda durur.|Yarın bizimle geleceğini söylüyor.
Ich habe keine Lust, heute [aufzuräumen].|zu aufräumen,aufräumen zu,aufräumen|Ayrılabilen fiilde zu araya girer: auf-zu-räumen.|Bugün ortalığı toplamak içimden gelmiyor.
Vergiss nicht, mich [anzurufen]!|zu anrufen,anrufen zu,anrufen|Ayrılabilen fiilde zu araya girer: an-zu-rufen.|Beni aramayı unutma!
[Komm] doch heute Abend mit!|Mitkomm,Mitkommen,Kommst|Emirde fiil başta, ön ek sonda: Komm … mit!|Bu akşam sen de gel!
Ich [verstehe] die Frage nicht.|stehe ver,verstehen,verstehst|ver- ayrılmayan ön ektir: ich verstehe.|Soruyu anlamıyorum.
Er [besucht] am Sonntag seine Großmutter.|sucht be,besuchen,besuchst|be- ayrılmayan ön ektir: er besucht.|Pazar günü büyükannesini ziyaret ediyor.
Ich habe meine Großmutter [besucht].|gebesucht,begesucht,besuchen|Ayrılmayan fiilin Partizip'i ge- almaz: besucht.|Büyükannemi ziyaret ettim.
Wann [kommst] du heute Abend zurück?|zurückkommst,zurückkommen,kommt|zurückkommen ayrılır: du kommst … zurück.|Bu akşam ne zaman dönüyorsun?
Meine Schwester zieht nächste Woche nach Berlin [um].|umzieht,umziehen,umgezogen|umziehen ayrılır: ön ek cümlenin sonuna gider.|Kız kardeşim haftaya Berlin'e taşınıyor.
Bitte [füllen] Sie das Formular aus.|ausfüllen,ausfüllt,füllt|ausfüllen ayrılır: füllen Sie … aus.|Lütfen formu doldurun.
Ich [lade] dich zu meiner Party ein.|einlade,einladen,lädst|einladen ayrılır: ich lade … ein.|Seni partime davet ediyorum.
Der Bus fährt in fünf Minuten [ab].|abfährt,abfahren,abgefahren|abfahren ayrılır: ön ek cümlenin sonuna gider.|Otobüs beş dakika sonra kalkıyor.
Wir haben das Fenster [aufgemacht].|geaufmacht,aufgemachen,aufmachen|Ayrılabilen fiilin Partizip'i: auf-ge-macht.|Pencereyi açtık.
Er hat das Buch [zurückgegeben].|gezurückgeben,zurückgegebt,zurückgeben|Ayrılabilen fiilin Partizip'i: zurück-ge-geben.|Kitabı geri verdi.
Kommst du [mit] ins Kino?|mitkommen,mitkommst,mitgekommen|mitkommen ayrılır: Kommst du mit?|Sinemaya geliyor musun?
Ich möchte heute Abend [ausgehen].|gehe aus,ausgehe,ausgegangen|Modalverb ile ayrılabilen fiil bitişik mastar olarak sonda durur.|Bu akşam dışarı çıkmak istiyorum.`],
['neg','nicht · kein',`Ich habe [kein] Auto.|nicht,keine,keinen|ein Auto → kein Auto (nötr).|Arabam yok.
Das ist [nicht] mein Buch.|kein,keine,nichts|mein / der gibi belirleyicili isim nicht ile olumsuzlanır.|Bu benim kitabım değil.
Er hat [keine] Zeit.|kein,keinen,nichts|die Zeit → keine Zeit (dişil).|Vakti yok.
Ich komme heute [nicht].|kein,keine,nichts|Fiil nicht ile olumsuzlanır.|Bugün gelmiyorum.
Wir haben [keinen] Hund.|nicht,kein,keine|einen Hund → keinen Hund (eril Akkusativ).|Köpeğimiz yok.
Das Wetter ist [nicht] schön.|kein,keine,nichts|Sıfat nicht ile olumsuzlanır.|Hava güzel değil.
Sie trinkt [keinen] Kaffee.|kein,keine,nichts|der Kaffee → keinen Kaffee (eril Akkusativ).|Kahve içmez.
Ich habe [keine] Geschwister.|kein,keinen,keinem|Çoğul isim: keine Geschwister.|Kardeşim yok.
Das ist [kein] Problem.|nicht,keine,keinen|ein Problem → kein Problem (nötr).|Bu sorun değil.
Ich verstehe das [nicht].|kein,keine,keinen|Fiil nicht ile olumsuzlanır; nicht sonda durur.|Bunu anlamıyorum.
Hier gibt es [keinen] Supermarkt.|kein,keine,nicht|es gibt + Akkusativ: einen → keinen Supermarkt.|Burada süpermarket yok.
Wir wohnen [nicht] in Berlin.|kein,keine,keinen|Yer bildiren öbek nicht ile olumsuzlanır.|Berlin'de oturmuyoruz.
Sie spricht [kein] Deutsch.|keine,keinen,nichts|Artikelsiz isim kein ile olumsuzlanır: kein Deutsch.|Almanca konuşmuyor.
Das Kind hat [keine] Angst.|kein,keinen,nichts|die Angst → keine Angst (dişil).|Çocuk korkmuyor.
Ich kann [nicht] schwimmen.|kein,keine,keinen|Fiil nicht ile olumsuzlanır.|Yüzemem.
Er ist [nicht] zu Hause.|kein,keine,keinen|Yer bildiren öbek nicht ile olumsuzlanır.|Evde değil.
Ich habe [keine] Ahnung.|kein,keinen,nichts|die Ahnung → keine Ahnung (dişil).|Hiçbir fikrim yok.
Wir haben heute [keinen] Unterricht.|kein,keine,nichts|der Unterricht → keinen Unterricht (eril Akkusativ).|Bugün dersimiz yok.
Das Auto ist [nicht] teuer.|kein,keine,nichts|Sıfat nicht ile olumsuzlanır.|Araba pahalı değil.
Ich möchte [kein] Fleisch essen.|keine,keinen,nichts|das Fleisch → kein Fleisch (nötr).|Et yemek istemiyorum.
Er hat [kein] Geld.|keine,keinen,nichts|das Geld → kein Geld (nötr).|Parası yok.
Ich mag diesen Film [nicht].|kein,keine,keinen|Belirli nesnesi olan cümlede nicht sonda durur.|Bu filmi sevmiyorum.
Heute habe ich [keine] Lust.|kein,keinen,nichts|die Lust → keine Lust (dişil).|Bugün hiç hevesim yok.
Das stimmt [nicht].|kein,keine,keinen|Fiil nicht ile olumsuzlanır.|Bu doğru değil.
In diesem Zimmer gibt es [kein] Bett.|keine,keinen,nicht|es gibt + Akkusativ: ein Bett → kein Bett (nötr).|Bu odada yatak yok.
Sie hat [keinen] Bruder.|kein,keine,nicht|einen Bruder → keinen Bruder (eril Akkusativ).|Erkek kardeşi yok.
Ich bin [nicht] müde.|kein,keine,nichts|Sıfat nicht ile olumsuzlanır.|Yorgun değilim.
Wir fahren morgen [nicht] nach Hamburg.|kein,keine,keinen|Yön bildiren öbek nicht ile olumsuzlanır.|Yarın Hamburg'a gitmiyoruz.
Ich habe [keinen] Hunger.|kein,keine,nichts|der Hunger → keinen Hunger (eril Akkusativ).|Aç değilim.
Das ist [keine] gute Idee.|kein,keinen,nicht|eine Idee → keine gute Idee (dişil).|Bu iyi bir fikir değil.`],
['pron','Personalpronomen (mich · mir)',`Kannst du [mir] bitte helfen?|mich,ich,mein|helfen Dativ ister: mir, dir, ihm.|Bana yardım edebilir misin lütfen?
Ich besuche [dich] am Wochenende.|dir,du,dein|besuchen Akkusativ ister: mich, dich, ihn.|Hafta sonu seni ziyaret edeceğim.
Das Buch gehört [ihm].|ihn,er,sein|gehören Dativ ister.|Kitap ona ait.
Ich sehe [ihn] jeden Tag im Bus.|ihm,er,sein|sehen Akkusativ ister.|Onu her gün otobüste görüyorum.
Wie geht es [dir] heute?|dich,du,dein|Wie geht es …? kalıbı Dativ ister.|Bugün nasılsın?
Mein Chef braucht [mich] heute im Büro.|mir,ich,mein|brauchen Akkusativ ister.|Patronumun bugün ofiste bana ihtiyacı var.
Ich danke [dir] für das Geschenk.|dich,du,dein|danken Dativ ister.|Hediye için sana teşekkür ederim.
Kommst du mit [mir] ins Kino?|mich,ich,mein|mit her zaman Dativ ister.|Benimle sinemaya gelir misin?
Das Geschenk ist für [dich].|dir,du,dein|für her zaman Akkusativ ister.|Hediye senin için.
Ich gehe ohne [ihn] nach Hause.|ihm,er,sein|ohne her zaman Akkusativ ister.|Onsuz eve gidiyorum.
Wir fahren zu [ihm] nach Berlin.|ihn,er,sein|zu her zaman Dativ ister.|Berlin’e, onun yanına gidiyoruz.
Die Jacke passt [mir] nicht.|mich,ich,mein|passen Dativ ister.|Ceket bana olmuyor.
Der Film gefällt [ihr] sehr gut.|sie,ihn,ihre|gefallen Dativ ister; sie → ihr.|Film onun (kadının) çok hoşuna gidiyor.
Ich kenne [sie] seit zehn Jahren.|ihr,ihnen,ihm|kennen Akkusativ ister.|Onu on yıldır tanıyorum.
Kannst du [uns] das Salz geben?|wir,unser,ich|geben fiilinde kime sorusu Dativ ister; wir → uns.|Bize tuzu verebilir misin?
Ich habe [euch] gestern im Park gesehen.|ihr,euer,du|sehen Akkusativ ister; ihr → euch.|Sizi dün parkta gördüm.
Ich schreibe [ihnen] eine E-Mail.|sie,ihn,es|schreiben fiilinde kime sorusu Dativ ister; sie (çoğul) → ihnen.|Onlara bir e-posta yazıyorum.
Der Lehrer fragt [mich] nach meinem Namen.|mir,ich,mein|fragen Akkusativ ister.|Öğretmen bana adımı soruyor.
Schmeckt [dir] die Suppe?|dich,du,dein|schmecken Dativ ister.|Çorba hoşuna gitti mi?
Das Kind ist krank. Die Mutter bringt [es] zum Arzt.|ihm,er,sein|bringen Akkusativ nesne ister; das Kind → es.|Çocuk hasta. Annesi onu doktora götürüyor.
Bitte antworte [mir] schnell!|mich,ich,mein|antworten Dativ ister.|Lütfen bana çabuk cevap ver!
Wir warten auf [dich].|dir,du,dein|warten auf Akkusativ ister.|Seni bekliyoruz.
Ich wohne bei [ihr].|sie,ihn,es|bei her zaman Dativ ister.|Onun (kadının) yanında oturuyorum.
Hast du [ihn] schon eingeladen?|ihm,er,sein|einladen Akkusativ ister.|Onu davet ettin mi bile?
Ich gebe [ihm] das Buch morgen zurück.|ihn,er,sein|zurückgeben fiilinde kime sorusu Dativ ister.|Kitabı ona yarın geri veririm.
Meine Eltern lieben [mich] sehr.|mir,ich,mein|lieben Akkusativ ister.|Annemle babam beni çok seviyor.
Das Auto gehört [uns] nicht.|wir,unser,ich|gehören Dativ ister; wir → uns.|Araba bize ait değil.
Ich verstehe [dich] nicht.|dir,du,dein|verstehen Akkusativ ister.|Seni anlamıyorum.
Er ist nett. Ich mag [ihn] sehr.|ihm,er,sein|mögen Akkusativ ister.|O iyi biri. Onu çok seviyorum.
Es tut [mir] leid.|mich,ich,mein|Es tut … leid kalıbı Dativ ister.|Üzgünüm.`],
['poss','Possessivartikel (mein · dein · sein · ihr)',`[Mein] Vater arbeitet in Berlin.|Meine,Meinen,Meinem|İyelik artikeli isme uyar; Vater eril ve özne: Mein.|Babam Berlin’de çalışıyor.
[Meine] Mutter ist Lehrerin.|Mein,Meinen,Meinem|İyelik artikeli isme uyar; Mutter dişil ve özne: Meine.|Annem öğretmen.
Wo ist [dein] Auto?|deine,deinen,deinem|İyelik artikeli isme uyar; Auto nötr ve özne: dein.|Araban nerede?
[Seine] Schwester heißt Anna.|Sein,Seinen,Seinem|İyelik artikeli isme uyar; Schwester dişil ve özne: Seine.|Kız kardeşinin adı Anna.
Das sind [meine] Kinder.|mein,meinem,meiner|İyelik artikeli isme uyar; Kinder çoğul ve Nominativ: meine.|Bunlar benim çocuklarım.
Ich suche [meinen] Schlüssel.|mein,meinem,meiner|İyelik artikeli isme uyar; Schlüssel eril ve Akkusativ: meinen.|Anahtarımı arıyorum.
Ich besuche [meine] Oma.|mein,meinen,meinem|İyelik artikeli isme uyar; Oma dişil ve Akkusativ: meine.|Büyükannemi ziyaret ediyorum.
Wie ist [deine] Telefonnummer?|dein,deinen,deinem|İyelik artikeli isme uyar; Telefonnummer dişil ve özne: deine.|Telefon numaran ne?
Wir lieben [unseren] Hund.|unser,unsere,unserem|İyelik artikeli isme uyar; Hund eril ve Akkusativ: unseren.|Köpeğimizi seviyoruz.
[Unsere] Wohnung ist klein.|Unser,Unseren,Unserem|İyelik artikeli isme uyar; Wohnung dişil ve özne: Unsere.|Dairemiz küçük.
Ich fahre mit [meinem] Bruder nach Hamburg.|mein,meinen,meine|İyelik artikeli isme uyar; mit Dativ ister, Bruder eril: meinem.|Erkek kardeşimle Hamburg’a gidiyorum.
Sie spricht mit [ihrer] Mutter.|ihre,ihren,ihrem|İyelik artikeli isme uyar; mit Dativ ister, Mutter dişil: ihrer.|Annesiyle konuşuyor.
Kennst du [meinen] Mann?|mein,meine,meinem|İyelik artikeli isme uyar; Mann eril ve Akkusativ: meinen.|Kocamı tanıyor musun?
Ist das [euer] Haus?|eure,euren,eurem|İyelik artikeli isme uyar; Haus nötr ve Nominativ: euer.|Bu sizin eviniz mi?
Wo sind [eure] Eltern?|euer,euren,eurem|İyelik artikeli isme uyar; Eltern çoğul ve özne: eure.|Anneniz babanız nerede?
Er hat [seine] Tasche vergessen.|sein,seinen,seinem|İyelik artikeli isme uyar; Tasche dişil ve Akkusativ: seine.|Çantasını unuttu.
Das Kind spielt mit [seinem] Ball.|sein,seinen,seine|İyelik artikeli isme uyar; mit Dativ ister, Ball eril: seinem.|Çocuk topuyla oynuyor.
Anna liebt [ihren] Beruf.|ihr,ihre,ihrem|İyelik artikeli isme uyar; Beruf eril ve Akkusativ: ihren.|Anna mesleğini seviyor.
Das ist das Auto [meines] Vaters.|mein,meinem,meinen|İyelik artikeli isme uyar; Vaters eril ve Genitiv: meines.|Bu babamın arabası.
Ich schreibe [meiner] Freundin eine E-Mail.|meine,meinen,meinem|İyelik artikeli isme uyar; kime sorusu Dativ ister, Freundin dişil: meiner.|Kız arkadaşıma bir e-posta yazıyorum.
[Deine] Schuhe stehen im Flur.|Dein,Deinen,Deinem|İyelik artikeli isme uyar; Schuhe çoğul ve özne: Deine.|Ayakkabıların koridorda duruyor.
Wir wohnen bei [unseren] Eltern.|unsere,unser,unserem|İyelik artikeli isme uyar; bei Dativ ister, Eltern çoğul: unseren.|Annemizle babamızın yanında oturuyoruz.
Gefällt dir [mein] Kleid?|meine,meinen,meinem|İyelik artikeli isme uyar; Kleid nötr ve özne: mein.|Elbisemi beğeniyor musun?
Der Lehrer und [seine] Frau kommen heute.|sein,seinen,seinem|İyelik artikeli isme uyar; Frau dişil ve özne: seine.|Öğretmen ve karısı bugün geliyor.
Kannst du mir [dein] Buch geben?|deine,deinen,deinem|İyelik artikeli isme uyar; Buch nötr ve Akkusativ: dein.|Bana kitabını verebilir misin?
Ich danke [meinem] Lehrer.|mein,meinen,meine|İyelik artikeli isme uyar; danken Dativ ister, Lehrer eril: meinem.|Öğretmenime teşekkür ediyorum.
Das Geschenk ist für [meinen] Sohn.|mein,meinem,meine|İyelik artikeli isme uyar; für Akkusativ ister, Sohn eril: meinen.|Hediye oğlum için.
Das ist ein Foto von [meiner] Familie.|meine,meinem,meinen|İyelik artikeli isme uyar; von Dativ ister, Familie dişil: meiner.|Bu, ailemin bir fotoğrafı.
Wie geht es [deinem] Vater?|dein,deinen,deine|İyelik artikeli isme uyar; Wie geht es …? Dativ ister, Vater eril: deinem.|Baban nasıl?
[Ihr] Mann arbeitet bei der Bank.|Ihre,Ihren,Ihrem|İyelik artikeli isme uyar; Mann eril ve özne: Ihr.|Onun kocası bankada çalışıyor.`],
['konj2v','Konjunktiv II (hätte · wäre + Partizip II)',`Ich [hätte] dich gern angerufen, aber mein Handy war kaputt.|wäre,hätten,würde|Gerçekleşmemiş geçmiş hätte / wäre + Partizip II ile anlatılır; anrufen haben alır.|Seni aramak isterdim ama telefonum bozuktu.
Wir [wären] gern länger geblieben, aber der letzte Bus fuhr um elf.|hätten,wäre,würden|Gerçekleşmemiş geçmiş hätte / wäre + Partizip II ile anlatılır; bleiben sein alır.|Daha uzun kalmak isterdik ama son otobüs on birde kalkıyordu.
An deiner Stelle [hätte] ich das Auto nicht gekauft.|wäre,hättest,würde|Gerçekleşmemiş geçmiş hätte / wäre + Partizip II ile anlatılır; kaufen haben alır.|Senin yerinde olsaydım o arabayı almazdım.
Wenn ich Zeit gehabt [hätte], hätte ich dir geholfen.|wäre,hätten,würde|wenn cümlesinde çekimli fiil sonda durur; haben fiilinin geçmişi de haben ile kurulur: gehabt hätte.|Vaktim olsaydı sana yardım ederdim.
Wenn du früher gekommen [wärst], hättest du Anna noch getroffen.|hättest,wäre,würdest|Gerçekleşmemiş geçmiş hätte / wäre + Partizip II ile anlatılır; kommen sein alır, du için wärst.|Daha erken gelseydin Anna’ya yetişirdin.
Er [wäre] fast zu spät gekommen.|hätte,wären,würde|fast / beinahe ile Konjunktiv II geçmişi az kalsın olacak işi anlatır; kommen sein alır.|Az kalsın geç kalıyordu.
Das hätte ich an deiner Stelle auch [gemacht].|machen,machte,mache|hätte ile kurulan geçmişte cümlenin sonunda Partizip II durur: gemacht.|Senin yerinde olsaydım ben de öyle yapardım.
Wenn ich das gewusst hätte, wäre ich nicht [gekommen].|kommen,kam,kommt|wäre ile kurulan geçmişte cümlenin sonunda Partizip II durur: gekommen.|Bunu bilseydim gelmezdim.
Ihr [hättet] uns ruhig fragen können.|wärt,hätten,hättest|Modal fiille geçmiş: hätte + mastar + modal fiilin mastarı; ihr için hättet.|Bize rahatça sorabilirdiniz.
Du hättest mir das früher sagen [sollen].|gesollt,solltest,sollst|Önünde başka bir mastar varken modal fiil Partizip olmaz, mastar kalır: hättest sagen sollen.|Bunu bana daha önce söylemeliydin.
Wir hätten den Zug noch erreichen [können], wenn wir gerannt wären.|gekonnt,konnten,könnten|Önünde başka bir mastar varken modal fiil Partizip olmaz, mastar kalır: hätten erreichen können.|Koşsaydık trene yetişebilirdik.
[Hätte] ich doch nur auf meine Mutter gehört!|Wäre,Hätten,Würde|Gerçekleşmemiş dilek fiille başlar ve doch / nur alır; hören haben alır.|Keşke annemi dinleseydim!
[Wäre] ich doch bloß zu Hause geblieben!|Hätte,Wären,Würde|Gerçekleşmemiş dilek fiille başlar ve doch / bloß alır; bleiben sein alır.|Keşke evde kalsaydım!
Ohne deine Hilfe [hätten] wir die Prüfung nicht bestanden.|wären,hätte,würden|ohne + isim koşul cümlesinin yerini tutar; bestehen haben alır, wir için hätten.|Senin yardımın olmasaydı sınavı geçemezdik.
Beinahe [hätte] ich meinen Schlüssel vergessen.|hättet,hätten,hättest|fast / beinahe ile Konjunktiv II geçmişi az kalsın olacak işi anlatır; vergessen haben alır.|Az kalsın anahtarımı unutuyordum.
Wenn er nicht so spät aufgestanden [wäre], hätte er den Bus nicht verpasst.|hätte,wären,würde|Gerçekleşmemiş geçmiş hätte / wäre + Partizip II ile anlatılır; aufstehen sein alır.|O kadar geç kalkmasaydı otobüsü kaçırmazdı.
Was hättest du an meiner Stelle [getan]?|tun,tat,tust|hätte ile kurulan geçmişte cümlenin sonunda Partizip II durur: getan.|Benim yerimde olsaydın ne yapardın?
Der Unfall [wäre] nicht passiert, wenn alle langsamer gefahren wären.|hätte,wären,wärst|Gerçekleşmemiş geçmiş hätte / wäre + Partizip II ile anlatılır; passieren sein alır.|Herkes daha yavaş sürseydi kaza olmazdı.
Hättest du mich gefragt, [hätte] ich dir die Wahrheit gesagt.|wäre,hättest,würde|wenn atılınca koşul cümlesi fiille başlar; ana cümle de çekimli fiille başlar: hätte ich.|Bana sorsaydın sana gerçeği söylerdim.
Wenn wir das Hotel früher gebucht hätten, [wäre] es billiger gewesen.|hätte,wären,würde|sein fiilinin geçmişi sein ile kurulur: wäre … gewesen.|Oteli daha erken ayırtsaydık daha ucuz olurdu.
Er hätte nicht so viel arbeiten [müssen], aber er wollte das Projekt beenden.|gemusst,musste,müsste|Önünde başka bir mastar varken modal fiil Partizip olmaz, mastar kalır: hätte arbeiten müssen.|O kadar çok çalışmak zorunda değildi ama projeyi bitirmek istiyordu.
Das hättest du nicht [tun dürfen].|getan dürfen,tun gedurft,tun durftest|Modal fiille geçmişte iki mastar sonda durur: hättest tun dürfen.|Bunu yapmaman gerekirdi.
Ich wäre gestern gern ins Kino [gegangen], aber ich musste lernen.|gehen,ging,geht|wäre ile kurulan geçmişte Partizip II sonda durur: gegangen.|Dün sinemaya gitmek isterdim ama ders çalışmam gerekiyordu.
Wenn mein Bruder mehr gelernt hätte, [hätte] er die Prüfung bestanden.|wäre,hätten,würde|Gerçekleşmemiş geçmiş hätte / wäre + Partizip II ile anlatılır; bestehen haben alır.|Erkek kardeşim daha çok çalışsaydı sınavı geçerdi.
Das Paket [wäre] pünktlich angekommen, wenn die Adresse gestimmt hätte.|hätte,wären,würde|Gerçekleşmemiş geçmiş hätte / wäre + Partizip II ile anlatılır; ankommen sein alır.|Adres doğru olsaydı paket zamanında ulaşırdı.
Die Brücke wäre fast zerstört [worden].|geworden,werden,wurde|Edilgenin Konjunktiv II geçmişi: wäre + Partizip II + worden.|Köprü az kalsın yıkılıyordu.
Das Problem [hätte] viel früher gelöst werden müssen.|wäre,hätten,hättest|Modal fiilli edilgenin geçmişi de haben ile kurulur: hätte gelöst werden müssen.|Sorunun çok daha önce çözülmesi gerekirdi.
Ich weiß, dass ich früher [hätte] anfangen sollen.|wäre,hätten,hättest|Yan cümlede iki mastar varsa hätte sona gitmez, mastarların önünde durur.|Daha erken başlamam gerektiğini biliyorum.
Ohne das Navi [hätten] wir uns in der Stadt verfahren.|wären,hätte,hättet|Akkusativ dönüşlü zamirli fiiller (sich verfahren) haben alır; wir için hätten.|Navigasyon olmasaydı şehirde yolumuzu kaybederdik.
Hätte man uns rechtzeitig informiert, [wären] wir nicht umsonst zum Flughafen gefahren.|hätten,wäre,wärt|Yön bildiren fahren sein alır; wir için wären.|Bize zamanında haber verilseydi boşuna havaalanına gitmezdik.`],
['konsek','Folge · Gegensatz (sodass · trotz)',`[Obwohl] es regnet, gehen wir spazieren.|Trotz,Dennoch,Deshalb|obwohl yan cümle kurar ve beklenenin tersini bildirir; çekimli fiil sona gider.|Yağmur yağmasına rağmen yürüyüşe çıkıyoruz.
Er ist krank, [trotzdem] geht er zur Arbeit.|obwohl,trotz,sodass|trotzdem zarftır; ana cümlede ilk yeri tutar, fiil hemen arkasından gelir.|Hasta, yine de işe gidiyor.
[Trotz] des Regens spielen die Kinder draußen.|Obwohl,Trotzdem,Dennoch|trotz edattır ve Genitiv ile isim alır: trotz des Regens.|Yağmura rağmen çocuklar dışarıda oynuyor.
Es schneite stark, [sodass] der Flug ausfiel.|deshalb,denn,daher|sodass sonucu bildiren yan cümle kurar; çekimli fiil sona gider.|Çok kar yağdı, bu yüzden uçuş iptal oldu.
Der Film war [so] langweilig, dass wir eingeschlafen sind.|sehr,ganz,viel|so + sıfat …, dass: derecenin doğurduğu sonuç anlatılır.|Film o kadar sıkıcıydı ki uyuyakaldık.
Der Koffer war so schwer, [dass] ich ihn nicht tragen konnte.|deshalb,denn,trotz|Önceki cümlede so + sıfat varsa sonuç cümlesi dass ile başlar.|Bavul o kadar ağırdı ki taşıyamadım.
Das Hotel war teuer, trotzdem [haben wir] es gebucht.|wir haben,haben,wir hatten|trotzdem ilk yeri tutar; ikinci yerde fiil, ardından özne gelir.|Otel pahalıydı, yine de rezervasyon yaptık.
Trotz [der] Kälte badeten sie im See.|die,das,den|trotz Genitiv ister; dişil isimde artikel der olur: trotz der Kälte.|Soğuğa rağmen gölde yüzdüler.
Obwohl er wenig Zeit hat, [hilft er] uns oft.|er hilft,hilft,er helfen|Yan cümle başta ilk yeri tutar; ana cümle hemen çekimli fiille başlar.|Az vakti olmasına rağmen bize sık sık yardım ediyor.
Der Akku war leer, sodass ich niemanden [anrufen konnte].|anrufen können,anrufen gekonnt,rief an|sodass cümlesinde çekimli fiil en sondadır; mastar onun önünde durur.|Pil bitmişti, bu yüzden kimseyi arayamadım.
Trotz [des] Lärms schlief das Baby weiter.|dem,den,der|trotz Genitiv ister; eril isim -s, artikel des alır: des Lärms.|Gürültüye rağmen bebek uyumaya devam etti.
Sie ist [zwar] müde, aber sie arbeitet weiter.|obwohl,trotz,sodass|zwar …, aber …: önce bir durum kabul edilir, sonra karşıtı söylenir.|Yorgun olmasına yorgun ama çalışmaya devam ediyor.
Das Auto ist zwar alt, [aber] es fährt noch gut.|sodass,trotz,dass|zwar’ın ikinci parçası aber olur; aber kelime sırasını değiştirmez.|Araba eski ama hâlâ iyi gidiyor.
Sie hatte [solche] Angst, dass sie nicht schlafen konnte.|solcher,solchen,solches|solch- + isim …, dass sonuç bildirir ve der gibi çekilir; Angst dişil Akkusativ: solche.|O kadar korkuyordu ki uyuyamadı.
Obwohl ich den Text zweimal [gelesen habe], verstehe ich ihn nicht.|gelesen haben,lesen habe,gelesen bin|obwohl cümlesinde Partizip II önce, çekimli yardımcı fiil en sonda durur.|Metni iki kez okumama rağmen anlamıyorum.
Ich komme mit, [auch wenn] ich müde bin.|auch,trotz,dennoch|auch wenn yan cümle kurar: -se bile; çekimli fiil sona gider.|Yorgun olsam da geliyorum.
Das Team spielte schlecht, [dennoch] gewann es das Spiel.|obwohl,sodass,trotz|dennoch, trotzdem gibi zarftır; fiil hemen arkasından gelir.|Takım kötü oynadı, yine de maçı kazandı.
Trotz [ihrer] Krankheit hat sie die Prüfung bestanden.|ihre,ihren,ihrem|trotz Genitiv ister; dişil isimde iyelik artikeli -er alır: ihrer.|Hastalığına rağmen sınavı geçti.
Er sprach so leise, dass ihn niemand [verstehen konnte].|verstehen konnten,verstehen können,verstanden konnte|so + zarf …, dass kalıbında yan cümlenin çekimli fiili en sonda durur.|O kadar alçak sesle konuştu ki kimse onu anlayamadı.
[Infolge] des Sturms fielen viele Züge aus.|Folglich,Sodass,Deshalb|infolge edattır, sebep olan olayı Genitiv ile verir: infolge des Sturms.|Fırtına sonucunda birçok tren seferi iptal oldu.
Er hatte keinen Ausweis dabei, folglich [durfte er] nicht einreisen.|er durfte,er dürfen,dürfen er|folglich sonuç bildiren zarftır; fiil hemen arkasından, özne ondan sonra gelir.|Yanında kimliği yoktu, dolayısıyla ülkeye giremedi.
[Selbst wenn] es morgen regnet, findet das Konzert statt.|Trotz,Dennoch,Sogar|selbst wenn yan cümle kurar: -se bile; koşul sonucu değiştirmez.|Yarın yağmur yağsa bile konser yapılacak.
Trotz [starker] Schmerzen spielte er bis zum Ende weiter.|starke,starkes,starkem|Artikelsiz çoğulda Genitiv ekini sıfat taşır: trotz starker Schmerzen.|Şiddetli ağrılarına rağmen sonuna kadar oynamaya devam etti.
Es war so kalt, dass der See über Nacht [zufror].|fror zu,zufrieren,zu frieren|dass cümlesinde ayrılabilen fiil bitişik yazılır ve sonda çekimli durur: zufror.|O kadar soğuktu ki göl bir gecede dondu.
Trotz [des schlechten Wetters] war das Fest gut besucht.|das schlechte Wetter,des schlechten Wetter,des schlechtes Wetters|Genitivde artikel des, sıfat -en, nötr isim -s alır: des schlechten Wetters.|Kötü havaya rağmen şenlik kalabalıktı.
Es war ein [solcher] Lärm, dass wir kein Wort verstanden.|solche,solches,solchen|ein solch- + isim …, dass: ein’den sonra eril Nominativ -er alır: ein solcher Lärm.|Öyle bir gürültü vardı ki tek kelime anlamadık.
Er war [derart] aufgeregt, dass er seinen Namen vergaß.|sehr,viel,ziemlich|derart + sıfat …, dass, so … dass kalıbının daha güçlü ve resmî biçimidir.|O denli heyecanlıydı ki adını unuttu.
Ungeachtet [der] Warnungen ging er allein in die Berge.|die,das,dem|ungeachtet, trotz’un resmî karşılığıdır ve Genitiv ister; çoğulda artikel der olur.|Uyarılara aldırmadan dağa tek başına gitti.
Die Suppe ist zu heiß, [als dass] man sie sofort essen könnte.|um,denn,deshalb|zu + sıfat …, als dass + Konjunktiv II: derece fazla olduğu için sonuç gerçekleşmez.|Çorba hemen içilemeyecek kadar sıcak.
Obwohl der Vertrag schon unterschrieben [worden war], stieg die Firma aus.|worden waren,geworden war,werden war|obwohl cümlesinde edilgen Plusquamperfekt: Partizip II + worden + war, çekimli fiil en sonda.|Sözleşme çoktan imzalanmış olmasına rağmen firma vazgeçti.`],
['relwas','Relativsätze mit was · wo · Präposition',`Alles, [was] du sagst, ist richtig.|dass,der,wen|alles sözünden sonra ilgi zamiri was olur.|Söylediğin her şey doğru.
Das ist das Haus, in [dem] ich wohne.|der,den,die|Haus nötrdür; wohnen in Dativ ister: in dem ich wohne.|Bu, içinde oturduğum ev.
Die Stadt, [wo] ich geboren bin, ist sehr klein.|die,wohin,woher|Yer bildiren isimden sonra ilgi sözü wo olabilir: die Stadt, wo … (= in der).|Doğduğum şehir çok küçük.
Der Freund, mit [dem] ich reise, heißt Jonas.|der,den,die|mit Dativ ister; Freund erildir: mit dem.|Birlikte seyahat ettiğim arkadaşın adı Jonas.
Die Kollegin, mit [der] ich arbeite, kommt aus Wien.|die,dem,den|mit Dativ ister; Kollegin dişildir: mit der.|Birlikte çalıştığım (kadın) iş arkadaşım Viyanalı.
Ich habe nichts gefunden, [was] mir gefällt.|dass,der,wen|nichts sözünden sonra ilgi zamiri was olur.|Hoşuma giden hiçbir şey bulamadım.
Die Firma, für [die] er arbeitet, baut Brücken.|der,dem,den|für Akkusativ ister; Firma dişildir: für die.|Çalıştığı şirket köprü inşa ediyor.
Gibt es etwas, [was] du nicht verstehst?|dass,den,wen|etwas sözünden sonra ilgi zamiri was olur.|Anlamadığın bir şey var mı?
Das Land, aus [dem] sie kommt, liegt in Afrika.|der,den,das|aus Dativ ister; Land nötrdür: aus dem.|Geldiği ülke Afrika’da.
Der Zug, auf [den] wir warten, hat Verspätung.|die,das,der|warten auf Akkusativ ister; Zug erildir: auf den.|Beklediğimiz tren rötarlı.
Das Dorf, [wo] wir Urlaub machen, liegt am Meer.|das,wohin,woher|Yer bildiren isimden sonra ilgi sözü wo olabilir: das Dorf, wo … (= in dem).|Tatil yaptığımız köy deniz kıyısında.
Das ist das Beste, [was] ich je gegessen habe.|dass,der,den|İsimleşmiş en üstünlük sözünden (das Beste) sonra ilgi zamiri was olur.|Bu, şimdiye kadar yediğim en iyi şey.
Das Thema, über [das] wir sprechen, ist schwierig.|den,die,der|sprechen über Akkusativ ister; Thema nötrdür: über das.|Üzerinde konuştuğumuz konu zor.
Die Leute, bei [denen] wir wohnen, sind sehr nett.|den,die,deren|bei Dativ ister; çoğul ilgi zamirinin Dativ biçimi denen olur.|Yanlarında kaldığımız insanlar çok cana yakın.
Ich fahre dorthin, [wo] es warm ist.|wohin,woher,was|dorthin gidilen yeri, wo ise orada ne olduğunu anlatır: wo es warm ist.|Sıcak olan bir yere gidiyorum.
Meine Schwester hat die Prüfung bestanden, [was] alle überrascht hat.|das,dass,den|Bütün bir cümleye gönderme yapan ilgi zamiri was olur.|Kız kardeşim sınavı geçti, bu da herkesi şaşırttı.
Der Arzt, zu [dem] ich gehe, spricht Türkisch.|der,den,das|zu Dativ ister; Arzt erildir: zu dem.|Gittiğim doktor Türkçe konuşuyor.
Die Reise, auf [die] ich mich freue, beginnt im Mai.|das,den,dem|sich freuen auf Akkusativ ister; Reise dişildir: auf die.|Sabırsızlıkla beklediğim yolculuk mayısta başlıyor.
[Wer] zu spät kommt, muss draußen warten.|Wen,Wem,Wessen|Belirsiz kişi için ilgi zamiri wer olur: “kim … -ırsa”; öznedir, Nominativ gerekir.|Geç kalan dışarıda beklemek zorunda.
Die Freunde, ohne [die] ich nie reise, wohnen in Köln.|denen,der,den|ohne Akkusativ ister; çoğul ilgi zamirinin Akkusativ biçimi die olur.|Onlarsız hiç seyahat etmediğim arkadaşlarım Köln’de yaşıyor.
Es gibt vieles, [worüber] wir reden müssen.|darüber,woran,dass|vieles, alles, nichts sözlerinden sonra edat was ile birleşir: über + was → worüber.|Konuşmamız gereken çok şey var.
Das ist alles, [woran] ich mich erinnere.|daran,worauf,wofür|sich erinnern an: alles’ten sonra edat was ile birleşir, woran olur.|Hatırladığım her şey bu.
Der Stuhl, auf [dem] du sitzt, gehört mir.|der,das,die|sitzen yer bildirir, auf burada Dativ ister; Stuhl erildir: auf dem.|Üzerinde oturduğun sandalye benim.
Das Erste, [was] er am Morgen trinkt, ist ein Glas Wasser.|dass,den,wen|İsimleşmiş sıra sayısından (das Erste) sonra ilgi zamiri was olur.|Sabah içtiği ilk şey bir bardak sudur.
Er kommt nie pünktlich, [worüber] sich alle ärgern.|darüber,woran,worum|Bütün cümleye edatla gönderme yapılırsa wo(r)- + edat kullanılır: sich ärgern über → worüber.|Hiç vaktinde gelmez, herkes buna sinirlenir.
Der Grund, aus [dem] er gekündigt hat, ist unbekannt.|den,der,das|aus Dativ ister; Grund erildir: der Grund, aus dem.|İstifa etmesinin nedeni bilinmiyor.
Überall, [wohin] ich schaue, sehe ich Blumen.|woran,dass,wer|Yer zarfından sonra yön anlatılıyorsa ilgi sözü wohin olur: wohin ich schaue.|Nereye baksam çiçek görüyorum.
Sie hat mir geholfen, [wofür] ich ihr sehr dankbar bin.|dafür,worauf,woran|dankbar für: bütün cümleye gönderme yapıldığı için für + was → wofür olur.|Bana yardım etti, bunun için ona çok minnettarım.
Der Unfall, wegen [dessen] die Straße gesperrt war, passierte nachts.|deren,denen,den|wegen Genitiv ister; eril ilgi zamirinin Genitiv biçimi dessen olur.|Yolun kapanmasına neden olan kaza gece oldu.
Das Einzige, [wovor] sie Angst hat, sind Spinnen.|davor,worauf,worüber|Angst vor: das Einzige’den sonra edat was ile birleşir, wovor olur.|Korktuğu tek şey örümcekler.`]],
en:[['art','a · an · the',`She is [a] teacher.|an,the,—|Meslek söylerken a/an kullanılır.|O bir öğretmen.
He ate [an] apple.|a,—|Sesli harfle başlayan kelimeden önce an gelir.|Bir elma yedi.
I think [the] sun is very strong today.|a,an,—|Tek olan şeyler the alır: the sun, the moon.|Bence bugün güneş çok kuvvetli.
I love [—] music.|a,an|Genel anlamda konuşurken a / an / the kullanılmaz.|Müziği severim.
Can you close [the] door, please?|an,—|İkimizin de bildiği belirli şey the alır.|Kapıyı kapatır mısın lütfen?
I go to [—] work by car.|the,a,an|go to work kalıbında a / an / the yoktur.|İşe arabayla giderim.
She plays [the] piano.|a,an,—|Çalgı adlarından önce the gelir.|O piyano çalar.
We had [—] dinner at eight.|the,a,an|Öğün adlarından önce a / an / the kullanılmaz.|Akşam yemeğini sekizde yedik.
He is [an] honest man.|a,—|honest'ta h okunmaz, kelime sesli sesle başlar: an honest.|O dürüst bir adam.
I saw a dog. [The] dog was black.|A,An|İkinci kez söz edilen şey the alır.|Bir köpek gördüm. Köpek siyahtı.
She goes to [—] school every day.|a,an|Öğrenci olarak okula gitmek: go to school, a / an / the almaz.|Her gün okula gider.
It takes [an] hour.|a,the,—|hour'da h okunmaz: an hour.|Bir saat sürer.
It was [a] useful book.|an,—|useful "yu" sesiyle başlar, sessiz sayılır: a useful.|Faydalı bir kitaptı.
I think [—] dogs are loyal animals.|a,an|Bir türün geneli için çoğulda a / an / the kullanılmaz.|Bence köpekler sadık hayvanlardır.
What [a] beautiful day!|an,the,—|What + a/an + sıfat + tekil isim.|Ne güzel bir gün!
He is [the] best pilot in the unit.|a,an,—|En üstünlük derecesinden önce the gelir.|O birlikteki en iyi pilot.
I have [—] breakfast at seven.|the,a,an|Öğün adlarından önce a / an / the kullanılmaz.|Kahvaltıyı yedide yaparım.
She lives in [—] Germany.|the,a,an|Ülke adlarının çoğu a / an / the almaz.|O Almanya'da yaşıyor.
He lives in [the] United States.|a,an,—|States, Kingdom, Republic içeren ülke adları the alır.|O Amerika Birleşik Devletleri'nde yaşıyor.
We go there once [a] week.|the,an,—|Sıklık bildirirken a/an: once a week.|Oraya haftada bir gideriz.
Can I have [a] glass of water?|an,—|Tekil sayılabilir isim tek başına kalamaz; sessizle başlıyorsa a alır.|Bir bardak su alabilir miyim?
We swam in [the] Black Sea.|a,an,—|Deniz, okyanus ve nehir adları the alır.|Karadeniz'de yüzdük.
I need [—] information about the course.|an,a|information sayılamaz; a/an almaz.|Kurs hakkında bilgiye ihtiyacım var.
He gave me [—] good advice.|a,an|advice sayılamaz; a/an almaz.|Bana iyi bir tavsiye verdi.
I play [—] football on Sundays.|the,a,an|Spor adlarından önce a / an / the kullanılmaz.|Pazarları futbol oynarım.
This is [the] first time I have flown.|a,an,—|Sıra sayılarından önce the gelir.|Bu ilk uçuşum.
He came by [—] bus.|the,a,an|by + taşıt kalıbında a / an / the yoktur.|Otobüsle geldi.
I have [an] idea.|a,—|Sesli harfle başlayan kelimeden önce an gelir.|Bir fikrim var.
You should take [—] advantage of the traffic jam.|the,a,an|take advantage of a / an / the almayan bir kalıptır.|Trafik sıkışıklığından faydalanmalısın.
He is [a] European citizen.|an,—|European "yu" sesiyle başlar: a European.|O bir Avrupa vatandaşı.`],
['would','will · would',`If it rains tomorrow, we [will] stay home.|would,would have,will have|Gerçek olasılık (if + geniş zaman) → will.|Yarın yağmur yağarsa evde kalırız.
If I had more time, I [would] learn Russian.|will,would have,will have|Hayalî durum (if + geçmiş zaman) → would.|Daha çok vaktim olsaydı Rusça öğrenirdim.
I think it [will] rain tonight.|would,would have,will have|Gelecek tahmini → will.|Sanırım bu gece yağmur yağacak.
It [would] only take five minutes if the road were empty.|will,would have,will have|Hayalî durum → would.|Yol boş olsaydı yalnızca beş dakika sürerdi.
She said she [would] call me.|will,would have,will have|Aktarılan sözde will, would olur.|Beni arayacağını söyledi.
I promise I [will] be on time.|would,would have,will have|Söz verirken will kullanılır.|Söz veriyorum, vaktinde orada olacağım.
If I were you, I [would] take the job.|will,would have,will have|If I were you → would.|Yerinde olsam işi kabul ederdim.
[Would] you like some tea?|Will,Could,Are|Kibar teklif: Would you like…?|Biraz çay ister misiniz?
When I was a child, we [would] play outside all day.|will,would have,will have|Geçmişte tekrarlanan alışkanlık → would.|Çocukken bütün gün dışarıda oynardık.
Don't worry, I [will] help you.|would,would have,will have|O anda verilen karar ve teklif → will.|Merak etme, sana yardım edeceğim.
If she studied harder, she [would] pass the exam.|will,would have,will have|Hayalî durum (if + geçmiş zaman) → would.|Daha çok çalışsa sınavı geçerdi.
If you call him now, he [will] answer.|would,would have,will have|Gerçek olasılık (if + geniş zaman) → will.|Onu şimdi ararsan açar.
I [would] love to visit Japan one day.|will,would have,will have|İstek bildirirken would love / would like.|Bir gün Japonya'yı görmeyi çok isterim.
He knew it [would] be difficult.|will,would have,will have|Geçmişten bakılan gelecek → would.|Zor olacağını biliyordu.
If we had left earlier, we [would have] caught the train.|would,will,will have|Geçmişte gerçekleşmemiş durum (if + had + 3. hâl) → would have + 3. hâl.|Daha erken çıksaydık trene yetişirdik.
The meeting [will] start at nine tomorrow.|would,would have,will have|Kesin gelecek → will.|Toplantı yarın dokuzda başlayacak.
I [would] rather stay home tonight.|will,would have,will have|would rather: tercih bildiren kalıp.|Bu gece evde kalmayı tercih ederim.
If I won the lottery, I [would] buy a house.|will,would have,will have|Hayalî durum (if + geçmiş zaman) → would.|Piyangoyu kazansam bir ev alırdım.
I'm sure you [will] like the film.|would,would have,will have|Gelecek tahmini → will.|Filmi beğeneceğinden eminim.
What [would] you do if you lost your phone?|will,would have,will have|Hayalî durum (if + geçmiş zaman) → would.|Telefonunu kaybetsen ne yapardın?
If the weather is good, we [will] fly tomorrow.|would,would have,will have|Gerçek olasılık (if + geniş zaman) → will.|Hava iyi olursa yarın uçacağız.
If the weather were better, we [would] fly today.|will,would have,will have|Hayalî durum (if + were) → would.|Hava daha iyi olsaydı bugün uçardık.
He promised he [would] come.|will,would have,will have|Aktarılan sözde will, would olur.|Geleceğine söz verdi.
[Would] you mind opening the window?|Will,Could,Are|Would you mind + -ing: kibar rica.|Pencereyi açar mısınız?
If I had known, I [would have] told you.|would,will,will have|Geçmişte gerçekleşmemiş durum (if + had + 3. hâl) → would have + 3. hâl.|Bilseydim sana söylerdim.
I hope she [will] call soon.|would,would have,will have|hope'tan sonra gelecek için will.|Umarım yakında arar.
I wish he [would] stop talking.|will,would have,will have|wish + would: birinin bir şeyi yapmasını istemek.|Keşke konuşmayı kesse.
As soon as he arrives, we [will] begin.|would,would have,will have|as soon as + geniş zaman, ana cümlede will.|O gelir gelmez başlayacağız.
She thought the trip [would] take two hours.|will,would have,will have|Geçmişten bakılan gelecek → would.|Yolculuğun iki saat süreceğini sanıyordu.
If I didn't have to work, I [would] travel more.|will,would have,will have|Hayalî durum (if + geçmiş zaman) → would.|Çalışmak zorunda olmasam daha çok gezerdim.`],
['tense','Perfect · past',`I [have lived] here since 2015.|lived,am living,live|since ile şimdiye uzanan süre → present perfect.|2015'ten beri burada yaşıyorum.
We [moved] to Izmir in 2010.|have moved,move,are moving|Belirli geçmiş zaman (in 2010) → past simple.|2010'da İzmir'e taşındık.
I [saw] that film last week.|have seen,see,am seeing|last week belirli geçmiş zamandır → past simple.|O filmi geçen hafta izledim.
[Have] you ever been to Japan?|Did,Are,Do|ever ile hayat boyu deneyim sorulur → present perfect.|Hiç Japonya'da bulundun mu?
She [has worked] here for ten years, and she still loves it.|worked,works,is working|Hâlâ süren durum + for → present perfect.|On yıldır burada çalışıyor ve hâlâ çok seviyor.
He [worked] there for ten years before he retired.|has worked,works,is working|Bitmiş bir dönem anlatılıyor → past simple.|Emekli olmadan önce on yıl orada çalıştı.
I [haven't finished] the report yet.|don't finish,wasn't finishing,not finished|yet ile henüz bitmemiş iş → present perfect.|Raporu henüz bitirmedim.
When [did] you arrive?|have,are,were|When ile belirli zaman sorulur → past simple.|Ne zaman vardın?
I [have never flown] in a helicopter.|am never flying,have never fly,have never flew|never ile hayat boyu deneyim → present perfect.|Hiç helikopterle uçmadım.
He [has been] ill since Monday.|was,is,has being|since → present perfect.|Pazartesiden beri hasta.
They [got] married two years ago.|have got,get,are getting|ago belirli geçmiş zamandır → past simple.|İki yıl önce evlendiler.
This is the best book I [have ever read].|am ever reading,ever reads,have ever reading|En üstünlük derecesi + ever → present perfect.|Bu, okuduğum en iyi kitap.
I [have known] him for years.|know,am knowing,have know|Süren durum + for → present perfect; know sürekli hâlde kullanılmaz.|Onu yıllardır tanıyorum.
Yesterday I [went] to bed early.|have gone,go,am going|yesterday → past simple.|Dün erken yattım.
How long [have] you had this car?|did,do,are|How long + hâlâ süren durum → present perfect.|Bu araba ne zamandır sende?
She isn't hungry because she [has already eaten].|already eats,is already eating,has already ate|already ile az önce tamamlanan iş → present perfect.|Aç değil çünkü çoktan yemek yedi.
I [lost] my keys yesterday, but I found them this morning.|have lost,lose,am losing|yesterday ve bitmiş olay → past simple.|Dün anahtarlarımı kaybettim ama bu sabah buldum.
I [have lost] my keys, so I can't get into the house.|lose,am losing,have lose|Geçmişteki olayın şimdiki sonucu → present perfect.|Anahtarlarımı kaybettim, eve giremiyorum.
He [has gone] to the shop; he'll be back soon.|has been,goes,has went|has gone: gitti ve hâlâ orada; has been: gidip döndü.|Markete gitti; birazdan döner.
I [have been] to Paris twice.|have gone,am going,have go|been: gidip dönmek; deneyim anlatırken have been kullanılır.|İki kez Paris'te bulundum.
Shakespeare [wrote] many plays.|has written,writes,is writing|Hayatta olmayan kişi, bitmiş dönem → past simple.|Shakespeare birçok oyun yazdı.
It [hasn't rained] for weeks.|doesn't rain,isn't raining,hasn't rain|Şimdiye kadar süren durum + for → present perfect.|Haftalardır yağmur yağmadı.
We [have been waiting] for an hour.|are waiting,wait,have been wait|Şimdiye kadar süren eylem + for → present perfect continuous.|Bir saattir bekliyoruz.
How long [have you been learning] German?|are you learning,do you learn,have you been learn|How long + süren eylem → present perfect continuous.|Ne zamandır Almanca öğreniyorsun?
I [was watching] TV when the phone rang.|am watching,have watched,was watch|Geçmişte süren eylemi başka bir olay böldü → past continuous.|Telefon çaldığında televizyon izliyordum.
When I arrived, they [had already left].|have already left,already leave,had already leave|Geçmişteki bir andan önce biten iş → past perfect.|Ben vardığımda çoktan gitmişlerdi.
By the time we got there, the film [had started].|has started,starts,had start|By the time + geçmiş zaman → ana cümlede past perfect.|Biz oraya vardığımızda film başlamıştı.
I [didn't see] him at the meeting yesterday.|haven't seen,don't see,didn't saw|yesterday → past simple.|Dün toplantıda onu görmedim.
I [haven't seen] him since last summer.|didn't see,don't see,haven't saw|since → present perfect.|Geçen yazdan beri onu görmedim.
She [has lived] in three different countries so far.|lived,lives,has live|so far (şimdiye kadar) → present perfect.|Şimdiye kadar üç farklı ülkede yaşadı.`],
['pass','Passive',`The bridge [was built] in 1973.|built,was building,was build|Edilgen geçmiş: was/were + 3. hâl.|Köprü 1973'te yapıldı.
English [is spoken] all over the world.|speaks,is speaking,is speak|Edilgen geniş zaman: am/is/are + 3. hâl.|İngilizce dünyanın her yerinde konuşulur.
The letter [was written] by my grandfather.|wrote,was writing,was wrote|İşi yapan by ile verilir; fiil was + 3. hâl olur.|Mektup dedem tarafından yazıldı.
The room [is being cleaned] right now.|is cleaning,cleans,is being clean|Şu anda yapılan iş: is being + 3. hâl.|Oda şu anda temizleniyor.
The report [has been finished].|has finished,is finishing,has been finish|Edilgen present perfect: has been + 3. hâl.|Rapor bitirildi.
The meeting [will be held] tomorrow.|will hold,will be holding,will be hold|Edilgen gelecek zaman: will be + 3. hâl.|Toplantı yarın yapılacak.
The window [was broken] by the wind.|broke,was breaking,was broke|by ile yapan belirtilmiş: was + 3. hâl.|Pencere rüzgâr yüzünden kırıldı.
My car [is being repaired] at the moment.|is repairing,repairs,is being repair|Şu anda yapılan iş: is being + 3. hâl.|Arabam şu anda tamir ediliyor.
The thief [was arrested] last night.|arrested,was arresting,was arrest|Hırsız işi yapan değil, işten etkilenendir: was arrested.|Hırsız dün gece tutuklandı.
This book [was translated] into twenty languages.|translated,was translating,was translate|Kitap kendini çevirmez: was translated.|Bu kitap yirmi dile çevrildi.
The work must [be done] by Friday.|do,be doing,be do|Yardımcı fiil + be + 3. hâl.|İş cumaya kadar yapılmalı.
He [was given] a medal by the president.|gave,was giving,was gave|Madalyayı o vermedi, ona verildi: was given.|Ona cumhurbaşkanı tarafından madalya verildi.
The flight [has been cancelled] because of fog.|has cancelled,is cancelling,has been cancel|Edilgen present perfect: has been + 3. hâl.|Uçuş sis yüzünden iptal edildi.
Coffee [is produced] in Brazil.|produces,is producing,is produce|Edilgen geniş zaman: is + 3. hâl.|Kahve Brezilya'da üretilir.
The results [will be announced] next week.|will announce,will be announcing,will be announce|Edilgen gelecek zaman: will be + 3. hâl.|Sonuçlar gelecek hafta açıklanacak.
The patient [is being examined] by the doctor.|is examining,examines,is being examine|Hasta muayene eden değil, edilendir: is being examined.|Hasta doktor tarafından muayene ediliyor.
Phones must [be switched] off during the flight.|switch,be switching,be switch|Yardımcı fiil + be + 3. hâl.|Uçuş sırasında telefonlar kapatılmalıdır.
I [was told] to wait here.|told,was telling,was tell|Bana söylendi: was told.|Bana burada beklemem söylendi.
The house [had been sold] before we arrived.|had sold,was selling,had been sell|Edilgen past perfect: had been + 3. hâl.|Biz varmadan önce ev satılmıştı.
She [was born] in Trabzon.|born,is born,has born|Doğmak her zaman edilgen ve geçmiş zamandır: was born.|O Trabzon'da doğdu.
The email [was sent] yesterday.|sent,was sending,was send|Edilgen geçmiş: was + 3. hâl.|E-posta dün gönderildi.
The children [are taken] to school by bus every day.|take,are taking,are took|Düzenli yapılan iş, edilgen: are + 3. hâl.|Çocuklar her gün okula otobüsle götürülür.
The road [is being built] by a Turkish company.|is building,builds,is being build|Şu anda süren iş, edilgen: is being + 3. hâl.|Yol bir Türk şirketi tarafından yapılıyor.
The suspect is said [to be] dangerous.|be,being,to being|is said / is believed + to + fiil.|Şüphelinin tehlikeli olduğu söyleniyor.
I had my hair [cut] yesterday.|cutting,to cut,cuts|Başkasına yaptırmak: have + nesne + 3. hâl.|Dün saçımı kestirdim.
We are having the house [painted].|to paint,painting,paint|Başkasına yaptırmak: have + nesne + 3. hâl.|Evi boyatıyoruz.
The match [was cancelled] due to heavy rain.|cancelled,was cancelling,was cancel|Maç iptal edilendir: was cancelled.|Maç şiddetli yağmur yüzünden iptal edildi.
Two hundred people [are employed] by the company.|employ,are employing,are employ|by ile yapan belirtilmiş: are + 3. hâl.|Şirkette iki yüz kişi çalıştırılıyor.
The documents [have been signed].|have signed,are signing,have been sign|Edilgen present perfect: have been + 3. hâl.|Belgeler imzalandı.
He hates [being told] what to do.|telling,to tell,being tell|Edilgen -ing: being + 3. hâl.|Ne yapacağının ona söylenmesinden nefret eder.`],
['ger','-ing · to',`I enjoy [reading] in the evening.|to read,read,reads|enjoy'dan sonra -ing gelir.|Akşamları okumaktan hoşlanırım.
She decided [to leave] early.|leaving,leave,to leaving|decide'dan sonra to + fiil gelir.|Erken çıkmaya karar verdi.
He is good at [solving] problems.|to solve,solve,solves|Edattan (at) sonra -ing gelir.|Sorun çözmede iyidir.
I want [to learn] German.|learning,learn,to learning|want'tan sonra to + fiil gelir.|Almanca öğrenmek istiyorum.
Would you mind [closing] the door?|to close,close,closed|mind'dan sonra -ing gelir.|Kapıyı kapatır mısınız?
They agreed [to help] us.|helping,help,to helping|agree'den sonra to + fiil gelir.|Bize yardım etmeyi kabul ettiler.
I'm looking forward to [seeing] you.|see,seen,sees|look forward to'daki to edattır; ardından -ing gelir.|Seni görmeyi dört gözle bekliyorum.
He avoided [answering] the question.|to answer,answer,answered|avoid'dan sonra -ing gelir.|Soruyu cevaplamaktan kaçındı.
We hope [to see] you soon.|seeing,see,to seeing|hope'tan sonra to + fiil gelir.|Seni yakında görmeyi umuyoruz.
She kept [talking] during the film.|to talk,talk,talked|keep'ten sonra -ing gelir: bir şeyi yapıp durmak.|Film boyunca konuşup durdu.
I can't afford [to buy] a new car.|buying,buy,to buying|afford'dan sonra to + fiil gelir.|Yeni bir araba almaya gücüm yetmez.
He suggested [going] by train.|to go,go,went|suggest'ten sonra -ing gelir.|Trenle gitmeyi önerdi.
You should [see] a doctor.|to see,seeing,sees|should gibi yardımcı fiillerden sonra yalın fiil gelir.|Bir doktora görünmelisin.
She made me [wait] for an hour.|to wait,waiting,waited|make + kişi + yalın fiil: birine bir şey yaptırmak.|Beni bir saat bekletti.
Let me [help] you.|to help,helping,helped|let + kişi + yalın fiil.|Sana yardım edeyim.
I'm used to [getting] up early.|get,got,gets|be used to + -ing: bir şeye alışkın olmak.|Erken kalkmaya alışkınım.
I used to [play] football.|playing,played,plays|used to + yalın fiil: eskiden yapılan alışkanlık.|Eskiden futbol oynardım.
He finished [writing] the report.|to write,write,wrote|finish'ten sonra -ing gelir.|Raporu yazmayı bitirdi.
She promised [to call] me.|calling,call,to calling|promise'ten sonra to + fiil gelir.|Beni aramaya söz verdi.
It's no use [worrying] about it.|to worry,worry,worries|It's no use + -ing kalıbı.|Bunun için endişelenmenin faydası yok.
I'd like [to order] a coffee.|ordering,order,to ordering|would like'tan sonra to + fiil gelir.|Bir kahve sipariş etmek istiyorum.
He stopped [smoking] two years ago.|to smoke,smoke,smoked|stop + -ing: bir şeyi yapmayı bırakmak.|İki yıl önce sigarayı bıraktı.
We stopped at a shop [to buy] some water.|buying,buy,to buying|Amaç bildirirken to + fiil kullanılır.|Su almak için bir dükkânda durduk.
Remember [to lock] the door when you leave.|locking,lock,to locking|remember + to: yapılacak işi unutmamak.|Çıkarken kapıyı kilitlemeyi unutma.
I remember [meeting] her years ago.|to meet,meet,met|remember + -ing: geçmişte olanı hatırlamak.|Onunla yıllar önce tanıştığımı hatırlıyorum.
She is interested in [learning] Spanish.|to learn,learn,learns|Edattan (in) sonra -ing gelir.|İspanyolca öğrenmekle ilgileniyor.
He refused [to answer].|answering,answer,to answering|refuse'dan sonra to + fiil gelir.|Cevap vermeyi reddetti.
I don't feel like [going] out tonight.|to go,go,goes|feel like'tan sonra -ing gelir.|Bu gece dışarı çıkmak içimden gelmiyor.
After [finishing] work, he went home.|to finish,finish,finishes|Edattan (after) sonra -ing gelir.|İşi bitirdikten sonra eve gitti.
It's difficult [to understand] him.|understand,understood,to understanding|It's + sıfat + to + fiil.|Onu anlamak zor.`],
['modal','Modals',`You [should have] called me; I was worried.|must have,would have,should|should have + 3. hâl: yapılması gerekirdi ama yapılmadı.|Beni aramalıydın; endişelendim.
He isn't here. He [must have] forgotten the meeting.|should have,can have,must|must have + 3. hâl: geçmiş için güçlü tahmin.|Burada değil. Toplantıyı unutmuş olmalı.
She [can't have] seen us; she didn't even look this way.|must have,should have,can't|can't have + 3. hâl: olmuş olamaz.|Bizi görmüş olamaz; bu tarafa bakmadı bile.
I'm not sure where he is. He [might have] missed the bus.|should have,can't have,might|might have: olmuş olabilir.|Emin değilim. Otobüsü kaçırmış olabilir.
You [shouldn't have] eaten so much; now you feel sick.|mustn't have,couldn't have,shouldn't|shouldn't have: yapılmamalıydı.|O kadar yememeliydin; miden bulanıyor.
We [could have] won, but we played badly.|must have,can have,could|could have + 3. hâl: mümkündü ama olmadı.|Kazanabilirdik ama kötü oynadık.
You [needn't have] brought wine; we already had plenty.|mustn't have,couldn't have,needn't|needn't have: gerek yoktu ama yapıldı.|Şarap getirmene gerek yoktu; bizde vardı.
The ground is wet. It [must have] rained during the night.|should have,can't have,must|Kanıta dayalı geçmiş tahmini: must have + 3. hâl.|Yer ıslak. Gece yağmur yağmış olmalı.
I [would have] helped you if you had asked.|will have,must have,would|Gerçekleşmemiş geçmiş koşul: would have + 3. hâl.|İsteseydin sana yardım ederdim.
He [must] be at home; the lights are on.|can't,mustn't,must to|Şimdi için güçlü tahmin: must + yalın fiil.|Evde olmalı; ışıklar yanıyor.
That [can't] be Ali; he is in Germany this week.|must,mustn't,can't to|Şimdi için olumsuz kesinlik: can't.|Bu Ali olamaz; o bu hafta Almanya'da.
Tomorrow is a holiday, so you [don't have to] get up early.|mustn't,needn't to,don't have|don't have to: zorunlu değil; mustn't ise yasak demektir.|Yarın tatil, erken kalkmak zorunda değilsin.
You [mustn't] smoke here; it is forbidden.|don't have to,needn't,mustn't to|mustn't: yasak; don't have to ise gerek yok demektir.|Burada sigara içmemelisin; yasak.
When I was young, I [could] run ten kilometres.|can,am able to,could to|Geçmişteki genel yetenek: could.|Gençken on kilometre koşabilirdim.
The fire spread quickly, but everyone [was able to] escape.|can,is able to,was able|Geçmişte tek seferde başarılan iş: was able to.|Yangın hızla yayıldı ama herkes kaçabildi.
[May] I use your phone?|Am,Would,Have|Kibarca izin isterken May I …? kullanılır.|Telefonunuzu kullanabilir miyim?
You [had better] see a doctor.|would better,have better,had better to|had better + yalın fiil: güçlü tavsiye.|Bir doktora görünsen iyi olur.
I [would rather] walk than take the bus.|will rather,would better,would rather to|would rather + yalın fiil: tercih bildirir.|Otobüse binmektense yürümeyi tercih ederim.
She [used to] live in London, but now she lives in Rome.|was used to,use to,used|used to: eskiden öyleydi, artık değil.|Eskiden Londra'da yaşardı, şimdi Roma'da.
He [ought to] apologise.|ought,should to,must to|ought to = should; to ile kullanılır.|Özür dilemeli.
They [must have been] very tired when they landed yesterday.|must be,can have been,must been|Geçmiş için güçlü tahmin: must have been.|Dünkü uçuştan sonra çok yorulmuş olmalılar.
You [should] see that film; it's great.|must have,would,should to|Tavsiye verirken should + yalın fiil.|O filmi izlemelisin; harika.
He [may not] come tonight; he isn't feeling well.|can't have,needn't have,may not to|may not: belki gelmez (olasılık).|Bu gece gelmeyebilir; kendini iyi hissetmiyor.
We [didn't need to] wait; the doctor saw us at once.|mustn't,haven't to,didn't need|didn't need to: gerek yoktu, yapılmadı.|Beklememize gerek kalmadı; doktor bizi hemen aldı.
[Shall] we go for a walk?|Would,Ought,Are|Öneri yaparken Shall we …? kullanılır.|Yürüyüşe çıkalım mı?
You [might] want to check the figures again.|must have,can't have,might to|might: kibar öneri ve olasılık.|Rakamları bir daha kontrol etmek isteyebilirsin.
It [could] rain later, so take an umbrella.|must have,can't,could to|could: gelecekteki olasılık.|Daha sonra yağmur yağabilir, şemsiye al.
He [should be] here by now; the train arrived an hour ago.|should have,can be,should been|should be: beklenen durum.|Şimdiye burada olmalıydı; tren bir saat önce geldi.
I [couldn't have] done it without you.|mustn't have,shouldn't,couldn't|couldn't have + 3. hâl: sensiz mümkün olmazdı.|Sen olmasan bunu yapamazdım.
She [must be] joking.|can be,must have,must being|Şimdi için güçlü tahmin: must be.|Şaka yapıyor olmalı.`],
['link','Bağlaçlar',`[Although] it was raining, we went out.|Despite,However,In spite of|although + cümle; despite + isim gelir.|Yağmur yağmasına rağmen dışarı çıktık.
[Despite] the rain, we went out.|Although,However,Even though|despite + isim; although + cümle gelir.|Yağmura rağmen dışarı çıktık.
We went out [in spite of] the rain.|although,even though,because|in spite of + isim (despite ile aynı).|Yağmura rağmen dışarı çıktık.
He was tired; [however], he kept working.|although,despite,in spite of|however iki cümleyi bağlar ve virgülle ayrılır.|Yorgundu; yine de çalışmaya devam etti.
I'll call you [as soon as] I arrive.|unless,although,during|as soon as: -er -mez.|Varır varmaz seni ararım.
You won't pass [unless] you study.|despite,whereas,because of|unless = if … not.|Çalışmazsan geçemezsin.
Take an umbrella [in case] it rains.|despite,in order to,because of|in case: olur da … diye, önlem için.|Yağmur yağar diye şemsiye al.
She speaks slowly [so that] everyone can understand.|in order to,because of,despite|so that + cümle: amaç bildirir.|Herkes anlayabilsin diye yavaş konuşur.
He went to the shop [in order to] buy milk.|so that,because,because of|in order to + yalın fiil: amaç bildirir.|Süt almak için markete gitti.
We stayed at home [because of] the storm.|because,although,even though|because of + isim; because + cümle gelir.|Fırtına yüzünden evde kaldık.
We stayed at home [because] it was stormy.|because of,despite,in spite of|because + cümle; because of + isim gelir.|Hava fırtınalı olduğu için evde kaldık.
He is rich, [whereas] his brother is poor.|despite,because,because of|whereas iki zıt durumu karşılaştırır.|O zengin, kardeşi ise fakir.
It was [such] a good film that I watched it twice.|so,too,very|such + (a) + sıfat + isim + that.|O kadar iyi bir filmdi ki iki kez izledim.
The film was [so] good that I watched it twice.|such,too,very|so + sıfat + that.|Film o kadar iyiydi ki iki kez izledim.
The coffee is [too] hot to drink.|so,enough,such|too + sıfat + to: … -emeyecek kadar.|Kahve içilemeyecek kadar sıcak.
He isn't old [enough] to drive.|too,so,very|sıfat + enough + to: yeterince.|Araba kullanacak kadar büyük değil.
[Even though] he is eighty, he still runs every day.|Despite,However,In spite of|even though: although'un güçlü biçimi.|Seksen yaşında ama hâlâ her gün koşuyor.
I'll wait here [until] you come back.|despite,during,because of|until: -e kadar.|Sen dönene kadar burada beklerim.
[While] I was cooking, the phone rang.|During,Despite,Because of|while + cümle; during + isim gelir.|Ben yemek yaparken telefon çaldı.
[During] the meeting, nobody spoke.|While,Although,Because|during + isim; while + cümle gelir.|Toplantı sırasında kimse konuşmadı.
You can go out [as long as] you are back by ten.|despite,whereas,because of|as long as: -mek şartıyla.|Ona kadar dönmek şartıyla dışarı çıkabilirsin.
[Neither] my brother nor my sister lives here.|Either,Both,None|neither … nor: ne … ne de.|Ne erkek kardeşim ne de kız kardeşim burada yaşıyor.
You can have [either] tea or coffee.|neither,both,or|either … or: ya … ya da.|Ya çay ya da kahve alabilirsin.
[Both] my father and my mother are teachers.|Either,Neither,Not only|both … and: hem … hem de.|Hem babam hem annem öğretmen.
He didn't study; [therefore], he failed.|however,although,because|therefore: bu yüzden, sonuç bildirir.|Çalışmadı; bu yüzden kaldı.
[Not only] did he arrive late, but he also forgot the documents.|Neither,Although,Either|Not only başta olursa devrik cümle kurulur: did he arrive.|Yalnız geç gelmekle kalmadı, belgeleri de unuttu.
[Hardly] had I sat down when the phone rang.|No sooner,Although,Until|Hardly … when; No sooner … than. Başta olunca devrik cümle kurulur.|Oturur oturmaz telefon çaldı.
No sooner had we left [than] it started to rain.|when,that,then|No sooner … than kalıbı kullanılır.|Biz çıkar çıkmaz yağmur başladı.
[If only] I had more time!|Unless,Despite,Whereas|If only + geçmiş zaman: keşke.|Keşke daha çok vaktim olsa!
It's time we [went] home.|goes,will go,going|It's time + özne + geçmiş zaman.|Artık eve gitme vaktimiz geldi.`],
['rel','who · which · whose',`The man [who] lives next door is a pilot.|which,whose,where|İnsanı anlatan yan cümle who ile başlar.|Yan dairede oturan adam pilot.
The book [which] is on the table is mine.|who,whose,where|Nesneyi anlatan yan cümle which ile başlar.|Masanın üstündeki kitap benim.
The woman [whose] car was stolen called the police.|who,which,whom|Sahiplik bildirirken whose kullanılır.|Arabası çalınan kadın polisi aradı.
That's the town [where] I was born.|which,who,what|Yer için where kullanılır.|Burası doğduğum kasaba.
I remember the day [when] we first met.|where,which,who|Zaman için when kullanılır.|İlk tanıştığımız günü hatırlıyorum.
The girl [whose] father is a doctor sits next to me.|who,whom,which|Sahiplik bildirirken whose kullanılır.|Babası doktor olan kız yanımda oturuyor.
The man to [whom] I spoke was very helpful.|who,which,that|Edattan sonra insan için whom gelir.|Konuştuğum adam çok yardımcı oldu.
This is the house [that] Jack built.|who,whose,where|Nesne için that ya da which kullanılır.|Bu, Jack'in yaptığı ev.
I don't understand [what] he said.|that,which,whose|what = the thing that: -dığı şey.|Ne dediğini anlamıyorum.
My brother, [who] lives in Izmir, is a teacher.|that,which,whose|Virgüllü (ek bilgi veren) yan cümlede that kullanılmaz; insan için who.|İzmir'de yaşayan erkek kardeşim öğretmendir.
The film, [which] won three awards, was made in Turkey.|that,who,where|Virgüllü yan cümlede that kullanılmaz; nesne için which.|Üç ödül kazanan film Türkiye'de çekildi.
He passed the exam, [which] surprised everyone.|what,that,who|Bütün cümleyi anlatırken virgül + which kullanılır.|Sınavı geçti; bu herkesi şaşırttı.
The reason [why] he left is unknown.|which,who,what|reason'dan sonra why kullanılır.|Ayrılmasının nedeni bilinmiyor.
Is this the key [which] you were looking for?|who,whose,where|Nesne için which kullanılır.|Aradığın anahtar bu mu?
The people [who] work here are friendly.|which,whose,where|İnsanlar için who kullanılır.|Burada çalışanlar cana yakın.
She is the doctor [who] saved my life.|which,whose,whom|İnsan için who kullanılır.|Hayatımı kurtaran doktor o.
The hotel [where] we stayed was near the beach.|which,who,what|Yer için where kullanılır (= in which).|Kaldığımız otel plaja yakındı.
The students [whose] names are on the list should wait here.|who,which,whom|Sahiplik bildirirken whose kullanılır.|Adı listede olan öğrenciler burada beklesin.
Everything [that] he said was true.|what,who,whose|everything, all, something'den sonra that gelir, what değil.|Söylediği her şey doğruydu.
[What] I need is a long holiday.|That,Which,Where|What = the thing that: ihtiyacım olan şey.|İhtiyacım olan şey uzun bir tatil.
The car [which] broke down belongs to my uncle.|who,whose,where|Nesne için which kullanılır.|Bozulan araba amcama ait.
He is the only person [who] understands me.|which,whose,where|İnsan için who kullanılır.|Beni anlayan tek kişi o.
Ankara, [which] is the capital of Turkey, is a big city.|that,where,who|Virgüllü yan cümlede which kullanılır.|Türkiye'nin başkenti Ankara büyük bir şehirdir.
The company for [which] he works is very large.|who,that,where|Edattan sonra nesne için which gelir; that gelmez.|Çalıştığı şirket çok büyük.
The year [when] I started school was 1990.|where,who,what|Zaman için when kullanılır.|Okula başladığım yıl 1990'dı.
That's the boy [whose] bike was stolen.|who,which,whom|Sahiplik bildirirken whose kullanılır.|Bisikleti çalınan çocuk o.
I met a woman [who] speaks six languages.|which,whose,where|İnsan için who kullanılır.|Altı dil konuşan bir kadınla tanıştım.
The shop [where] I bought this bag has closed.|which,who,what|Yer için where kullanılır.|Bu çantayı aldığım dükkân kapandı.
All [that] glitters is not gold.|what,who,whose|all'dan sonra that gelir, what değil.|Her parlayan altın değildir.
Do you know the man [who] is talking to Anna?|which,whose,where|İnsan için who kullanılır.|Anna ile konuşan adamı tanıyor musun?`],
['rep','Reported speech (aktarılan söz)',`She said that she [was] tired.|be,will be,been|Aktarılan sözde zaman bir geri kayar: am / is → was.|Yorgun olduğunu söyledi.
He told me that he [had seen] the film.|sees,is seen,had saw|Aktarılan sözde past / present perfect → past perfect.|Filmi gördüğünü söyledi.
She said she [would] call me, but she never did.|will,shall,would to|Aktarılan sözde will → would.|Beni arayacağını söyledi ama hiç aramadı.
He said he [could] swim, but it wasn't true.|can,is able,could to|Aktarılan sözde can → could.|Yüzebildiğini söyledi ama doğru değildi.
She [told] me that she was busy.|said,spoke,talked|tell + kişi; say kişi almaz.|Bana meşgul olduğunu söyledi.
He [said] that he was hungry.|told,talked,asked|say + that; tell ise kişi ister.|Aç olduğunu söyledi.
She asked him where [he lived].|does he live,did he live,lived he|Aktarılan soruda düz cümle sırası kullanılır.|Ona nerede oturduğunu sordu.
He asked me [if] I liked coffee.|that,what,did|Evet/hayır sorusu if ya da whether ile aktarılır.|Bana kahve sevip sevmediğimi sordu.
She asked me what time [it was].|was it,is it,was|Aktarılan soruda düz cümle sırası kullanılır.|Bana saatin kaç olduğunu sordu.
The teacher told us [to sit] down.|sit,sitting,sat|Aktarılan emir: tell + kişi + to + fiil.|Öğretmen bize oturmamızı söyledi.
He told me [not to] wait.|no to,not,don't|Aktarılan olumsuz emir: not to + fiil.|Bana beklemememi söyledi.
She asked me [to help] her.|help,helping,helped|Aktarılan rica: ask + kişi + to + fiil.|Benden ona yardım etmemi istedi.
He said he [was going] to London the next day.|goes,be going,was go|Aktarılan sözde am / is going → was going.|Ertesi gün Londra'ya gideceğini söyledi.
She said she had met him the day [before].|ago,yesterday,last|Aktarılan sözde yesterday → the day before.|Onunla bir gün önce tanıştığını söyledi.
He said he would come the [following] day.|tomorrow,last,after|Aktarılan sözde tomorrow → the following day.|Ertesi gün geleceğini söyledi.
I asked him [whether] he had finished.|that,what,did|Evet/hayır sorusu if ya da whether ile aktarılır.|Ona bitirip bitirmediğini sordum.
They said they [had been waiting] for an hour.|are waiting,were wait,had been wait|Aktarılan sözde have been → had been.|Bir saattir beklediklerini söylediler.
He wanted to know where [she had gone].|had she gone,did she go,she had went|Aktarılan soruda düz cümle sırası kullanılır.|Onun nereye gittiğini öğrenmek istedi.
She told me she [didn't] like fish.|don't,hasn't,didn't to|Aktarılan sözde don't / doesn't → didn't.|Bana balık sevmediğini söyledi.
He said that he [had to] leave early.|must to,having to,had|Aktarılan sözde must / have to → had to.|Erken ayrılmak zorunda olduğunu söyledi.
She asked how old [he was].|was he,is he,was|Aktarılan soruda düz cümle sırası kullanılır.|Onun kaç yaşında olduğunu sordu.
He asked her what [she was doing].|was she doing,is she doing,she doing|Aktarılan soruda düz cümle sırası kullanılır.|Ona ne yaptığını sordu.
Mum told me [to tidy] my room.|tidy,tidying,tidied|Aktarılan emir: tell + kişi + to + fiil.|Annem odamı toplamamı söyledi.
The doctor advised me [to rest].|rest,resting,rested|advise + kişi + to + fiil.|Doktor dinlenmemi tavsiye etti.
He denied [taking] the money.|to take,take,took|deny'dan sonra -ing gelir.|Parayı aldığını inkâr etti.
She admitted [breaking] the vase.|to break,break,broke|admit'ten sonra -ing gelir.|Vazoyu kırdığını kabul etti.
She offered [to drive] me home.|driving,drive,drove|offer'dan sonra to + fiil gelir.|Beni eve bırakmayı teklif etti.
He apologised for [being] late.|to be,be,was|apologise for + -ing.|Geç kaldığı için özür diledi.
She reminded me [to buy] bread.|buying,buy,bought|remind + kişi + to + fiil.|Bana ekmek almamı hatırlattı.
He said he [had never been] to Japan.|never goes,is never been,had never be|Aktarılan sözde have been → had been.|Japonya'da hiç bulunmadığını söyledi.`],
['cond','If cümleleri · wish',`If I [were] you, I would accept the offer.|am,will be,been|Hayalî durum: if + geçmiş zaman (were).|Yerinde olsam teklifi kabul ederdim.
If it [rains] tomorrow, we will stay at home.|will rain,rained,would rain|Gerçek olasılık: if cümlesinde will kullanılmaz, geniş zaman gelir.|Yarın yağmur yağarsa evde kalırız.
If I [had] more money, I would travel more.|have,will have,would have|Hayalî durum: if + geçmiş zaman, ana cümlede would.|Daha çok param olsaydı daha çok gezerdim.
If she [had studied], she would have passed.|studied,has studied,will study|Geçmişte gerçekleşmemiş koşul: if + had + 3. hâl.|Çalışsaydı geçerdi.
If you heat ice, it [melts].|would melt,melted,melt|Genel gerçek: iki tarafta da geniş zaman.|Buzu ısıtırsan erir.
I wish I [had] a bigger house.|have,will have,having|wish + geçmiş zaman: şimdiki durum için keşke.|Keşke daha büyük bir evim olsa.
I wish I [had studied] harder when I was young.|studied,have studied,will study|wish + had + 3. hâl: geçmiş için pişmanlık.|Keşke gençken daha çok çalışsaydım.
If only he [were] here now.|is,will be,been|If only + geçmiş zaman: keşke.|Keşke şimdi burada olsa.
Unless you [hurry], you will miss the train.|will hurry,hurried,would hurry|unless cümlesinde will kullanılmaz, geniş zaman gelir.|Acele etmezsen treni kaçırırsın.
If we [had left] earlier, we wouldn't have missed the flight.|left,have left,will leave|Geçmişte gerçekleşmemiş koşul: if + had + 3. hâl.|Daha erken çıksaydık uçağı kaçırmazdık.
[Had] I known, I would have told you.|If,Have,Would|Devrik koşul: Had I known = If I had known.|Bilseydim sana söylerdim.
[Should] you need any help, please call me.|Would,Had,Were|Devrik koşul: Should you need = If you need.|Yardıma ihtiyacınız olursa lütfen beni arayın.
[Were] I rich, I would buy a boat.|Was,Am,Would|Devrik koşul: Were I = If I were.|Zengin olsaydım bir tekne alırdım.
If he had taken the medicine, he [would be] fine now.|will be,would been,had been|Karma koşul: geçmişteki neden, şimdiki sonuç → would + fiil.|İlacı alsaydı şimdi iyi olurdu.
If I [see] him, I'll tell him.|will see,saw,would see|Gerçek olasılık: if + geniş zaman.|Onu görürsem söylerim.
What would you do if you [won] the lottery?|win,will win,winning|Hayalî durum: if + geçmiş zaman.|Piyangoyu kazansan ne yapardın?
I'll call you when I [arrive].|will arrive,arrived,would arrive|when cümlesinde gelecek için geniş zaman kullanılır.|Varınca seni ararım.
As long as you [drive] carefully, you can borrow my car.|will drive,drove,would drive|as long as cümlesinde geniş zaman kullanılır.|Dikkatli sürdüğün sürece arabamı alabilirsin.
If I [hadn't eaten] so much, I wouldn't feel sick now.|didn't eat,haven't eaten,don't eat|Karma koşul: if + had + 3. hâl.|O kadar yemeseydim midem bulanmazdı.
Provided that it [doesn't rain], we'll have a picnic.|won't rain,didn't rain,wouldn't rain|provided that cümlesinde geniş zaman kullanılır.|Yağmur yağmaması şartıyla piknik yapacağız.
Suppose you [lost] your job, what would you do?|will lose,losing,had lose|Suppose + geçmiş zaman: hayalî durum.|Diyelim ki işini kaybettin, ne yapardın?
I'd rather you [didn't] smoke here.|won't,can't,haven't|would rather + kişi + geçmiş zaman.|Burada sigara içmemeni tercih ederim.
It's high time you [found] a job.|finds,will find,finding|It's high time + geçmiş zaman.|Artık bir iş bulmanın zamanı geldi.
If you [don't] water plants, they die.|won't,didn't,wouldn't|Genel gerçek: iki tarafta da geniş zaman.|Bitkileri sulamazsan ölürler.
Even if it [rains], the match will go on.|will rain,rained,would rain|even if cümlesinde will kullanılmaz.|Yağmur yağsa bile maç devam edecek.
If she [calls], tell her I'm out.|will call,called,would call|Gerçek olasılık: if + geniş zaman.|Ararsa dışarıda olduğumu söyle.
I wish you [would] stop making that noise.|will,can,would have|wish + would: birinin bir şeyi yapmasını istemek.|Keşke o gürültüyü yapmayı kessen.
If he [were] taller, he could play basketball.|is,will be,been|Hayalî durum: if + were.|Daha uzun olsaydı basketbol oynayabilirdi.
We would have come if you [had invited] us.|invited,have invited,will invite|Geçmişte gerçekleşmemiş koşul: if + had + 3. hâl.|Bizi davet etseydin gelirdik.
If I [didn't have] to work tomorrow, I would stay longer.|don't have,won't have,haven't|Hayalî durum: if + geçmiş zaman.|Yarın çalışmak zorunda olmasaydım daha uzun kalırdım.`],
['comp','Karşılaştırma (-er · more · most)',`My brother is [taller] than me.|tall,tallest,more tall|Kısa sıfat + -er + than: taller than.|Erkek kardeşim benden daha uzun.
This book is [more interesting] than the film.|interesting,most interesting,as interesting|Uzun sıfat: more + sıfat + than.|Bu kitap filmden daha ilginç.
It was the [best] day of my life.|better,most good,more good|good → better → the best (düzensiz).|Hayatımın en güzel günüydü.
Today is much [hotter] than yesterday.|hot,hottest,more hot|Kısa sıfat + -er + than; son ünsüz çiftlenir: hotter.|Bugün dünden çok daha sıcak.
This is the [most expensive] of the three hotels.|more expensive,expensive,as expensive|Üç ve daha çok şey arasında en üstünlük: the most + sıfat.|Bu, üç otelin en pahalısı.
Her English is [better] than mine.|good,best,more good|good → better than (düzensiz).|Onun İngilizcesi benimkinden daha iyi.
The exam was [worse] than I expected.|bad,worst,more bad|bad → worse than (düzensiz).|Sınav beklediğimden daha kötüydü.
He is as [tall] as his father.|taller,tallest,more tall|as + yalın sıfat + as: eşitlik.|Babası kadar uzun.
This road is not as [dangerous] as the old one.|more dangerous,most dangerous,less dangerous|not as + yalın sıfat + as: o kadar … değil.|Bu yol eskisi kadar tehlikeli değil.
She drives [more carefully] than her husband.|more careful,most carefully,careful|Zarfın karşılaştırması: more + zarf + than.|Kocasından daha dikkatli araba kullanır.
The [more] you practise, the better you get.|most,much,many|the + karşılaştırma …, the + karşılaştırma: ne kadar … o kadar.|Ne kadar çok çalışırsan o kadar iyi olursun.
This is the [worst] film I have ever seen.|worse,most bad,more bad|bad → worse → the worst (düzensiz).|Bu şimdiye kadar gördüğüm en kötü film.
London is [bigger] than Paris.|big,biggest,more big|Kısa sıfat + -er + than; son ünsüz çiftlenir: bigger.|Londra Paris'ten daha büyük.
He is the [richest] man I have ever met.|richer,most rich,more rich|Kısa sıfatın en üstünlüğü: the + -est.|Tanıdığım en zengin adam o.
My new phone is [less expensive] than the old one.|least expensive,little expensive,fewer expensive|less + sıfat + than: daha az.|Yeni telefonum eskisinden daha ucuz.
It is getting [colder and colder].|more cold and cold,cold and colder,coldest and coldest|-er and -er: giderek daha ….|Hava giderek soğuyor.
This is the [most difficult] question of all.|more difficult,most difficulty,as difficult|Uzun sıfatın en üstünlüğü: the most + sıfat.|Bu, hepsinin en zor sorusu.
She is two years [older] than me.|old,oldest,more old|Kısa sıfat + -er + than: older than.|Benden iki yaş büyük.
The second half was [far more exciting] than the first.|far most exciting,far exciting,very more exciting|Karşılaştırmayı far / much güçlendirir: far more exciting.|İkinci yarı ilkinden çok daha heyecanlıydı.
He works [harder] than anyone else.|hardly,hardest,more hardly|hard hem sıfat hem zarftır; karşılaştırması harder.|Herkesten daha çok çalışır.
Mount Everest is the [highest] mountain in the world.|higher,most high,more high|Kısa sıfatın en üstünlüğü: the + -est.|Everest dünyanın en yüksek dağıdır.
Things are [worse] now than they were last year.|worst,bad,badly|bad → worse than (düzensiz).|İşler şimdi geçen yıldan daha kötü.
Is your sister [younger] than you?|young,youngest,more young|Kısa sıfat + -er + than: younger than.|Kız kardeşin senden küçük mü?
This sofa is [more comfortable] than that chair.|comfortable,most comfortable,as comfortable|Uzun sıfat: more + sıfat + than.|Bu kanepe şu sandalyeden daha rahat.
Yesterday was the [happiest] day of her life.|happier,more happy,most happier|-y ile biten sıfat: happy → happier → the happiest.|Dün hayatının en mutlu günüydü.
The bus is [slower] than the train.|slow,slowest,more slowly|Kısa sıfat + -er + than: slower than.|Otobüs trenden daha yavaş.
He speaks German [better] than I do.|good,best,more well|well → better than (düzensiz zarf).|Almancayı benden daha iyi konuşur.
It is the [least interesting] book I have ever read.|less interesting,little interesting,fewest interesting|the least + sıfat: en az.|Okuduğum en az ilginç kitap bu.
The film was not as [good] as the book.|better,best,more good|not as + yalın sıfat + as: o kadar … değil.|Film kitap kadar iyi değildi.
Prices are [higher] here than in my country.|high,highest,more high|Kısa sıfat + -er + than: higher than.|Burada fiyatlar benim ülkemdekinden daha yüksek.`],
['quant','some · any · much · many',`There isn't [any] milk in the fridge.|some,many,a few|Olumsuz cümlede any kullanılır.|Buzdolabında hiç süt yok.
We have [some] friends in Berlin.|any,much,a little|Olumlu cümlede some kullanılır.|Berlin'de birkaç arkadaşımız var.
How [much] money do you have?|many,few,any|Sayılamayan isimle how much.|Ne kadar paran var?
How [many] people came to the party?|much,little,any|Sayılabilen çoğul isimle how many.|Partiye kaç kişi geldi?
We don't have [much] time.|many,few,a few|Sayılamayan isimle (time) much.|Çok vaktimiz yok.
There are only [a few] tickets left.|a little,much,any|Sayılabilen isimle a few: birkaç.|Yalnız birkaç bilet kaldı.
Can I have [a little] sugar in my tea?|a few,many,few|Sayılamayan isimle a little: biraz.|Çayıma biraz şeker alabilir miyim?
She has very [few] friends, so she feels lonely.|little,much,a little|Sayılabilen isimle few: çok az (yetersiz).|Çok az arkadaşı var, bu yüzden yalnız hissediyor.
There is very [little] water left in the bottle.|few,many,a few|Sayılamayan isimle little: çok az.|Şişede çok az su kaldı.
He didn't make [many] mistakes in the test.|much,a little,little|Sayılabilen çoğul isimle many.|Sınavda çok hata yapmadı.
Would you like [some] coffee?|many,few,a few|İkram ve ricada soru olsa da some kullanılır.|Biraz kahve ister misin?
My neighbour doesn't have [any] children.|some,much,a little|Olumsuz cümlede any kullanılır.|Komşumun hiç çocuğu yok.
There is [no] bread left; we must buy some.|any,none,many|no + isim = not any: hiç.|Hiç ekmek kalmamış; almamız gerek.
[Most] people like chocolate.|Much,Most of,Every|Genel anlamda most + isim: çoğu.|Çoğu insan çikolata sever.
[Every] student has a laptop.|All,Most,Many|every + tekil isim + tekil fiil.|Her öğrencinin bir dizüstü bilgisayarı var.
[All] the students have passed the exam.|Every,Each,Much|all + the + çoğul isim: hepsi.|Bütün öğrenciler sınavı geçti.
We've read [both] books; the second one is better.|either,neither,every|both + çoğul isim: ikisi de.|İki kitabı da okuduk; ikincisi daha iyi.
There were too [many] cars on the road.|much,little,a little|Sayılabilen çoğul isimle too many.|Yolda çok fazla araba vardı.
You put too [much] salt in the soup.|many,few,a few|Sayılamayan isimle too much.|Çorbaya çok fazla tuz koymuşsun.
We have [enough] chairs for everyone.|much,any,a little|enough + isim: yeterince.|Herkes için yeterince sandalyemiz var.
He has [a lot of] books at home.|much,a lot,lots|a lot of + isim: çok.|Evde çok kitabı var.
[Neither] of the two answers is correct.|Both,All,Every|neither of + çoğul isim + tekil fiil: ikisi de değil.|İki cevabın hiçbiri doğru değil.
She spends [most of] her time reading.|most,the most of,many of|my / her / the önünde most of kullanılır.|Vaktinin çoğunu okuyarak geçirir.
How [much] does this jacket cost?|many,few,any|Fiyat how much ile sorulur.|Bu ceket ne kadar?
Only [a little] of the money was spent.|a few,many,few|Sayılamayan isimle a little of: birazı.|Paranın yalnız birazı harcandı.
[Each] of the players has a number on his shirt.|Every,All,Both|each of + çoğul isim + tekil fiil.|Oyuncuların her birinin formasında bir numara var.
We had [so much] work that we stayed until midnight.|so many,such much,too many|Sayılamayan isimle so much … that.|O kadar çok işimiz vardı ki gece yarısına kadar kaldık.
There were [so many] people that we couldn't find a seat.|so much,such many,too much|Sayılabilen çoğul isimle so many … that.|O kadar çok insan vardı ki yer bulamadık.
We need [some] information about the course.|an,many,a few|information sayılamaz: some information.|Kurs hakkında biraz bilgiye ihtiyacımız var.
He gave me [a piece of] advice.|an,a few,many|advice sayılamaz: a piece of advice.|Bana bir tavsiye verdi.`],
['prep','in · on · at (edatlar)',`The meeting starts [at] nine o'clock.|in,on,to|Saatten önce at gelir.|Toplantı saat dokuzda başlıyor.
My birthday is [in] July.|on,at,to|Aylardan önce in gelir.|Doğum günüm temmuzda.
We met [on] Monday.|in,at,to|Günlerden önce on gelir.|Pazartesi günü buluştuk.
She was born [in] 1995.|on,at,to|Yıllardan önce in gelir.|1995'te doğdu.
The train leaves [on] 5 May.|in,at,to|Tarihlerden önce on gelir.|Tren 5 Mayıs'ta kalkıyor.
We usually get up early [in] the morning.|on,at,to|Günün bölümleri: in the morning / afternoon / evening.|Sabahları genellikle erken kalkarız.
We often go out [at] night.|in,on,to|Kalıp: at night (ama in the morning).|Geceleri sık sık dışarı çıkarız.
He lives [in] Germany.|on,at,to|Ülke ve şehirlerden önce in gelir.|Almanya'da yaşıyor.
We saw it [on] TV last night.|in,at,by|Kalıp: on TV, on the radio.|Dün gece televizyonda gördük.
She is interested [in] history.|on,at,for|Kalıp: interested in.|Tarihe ilgi duyuyor.
He is afraid [of] dogs.|from,at,with|Kalıp: afraid of.|Köpeklerden korkar.
It depends [on] the weather.|of,from,at|Kalıp: depend on.|Havaya bağlı.
She is married [to] a doctor.|with,at,of|Kalıp: married to.|Bir doktorla evli.
We arrived [at] the airport two hours early.|to,on,for|Bina ve noktalar için arrive at; to kullanılmaz.|Havalimanına iki saat erken vardık.
They have lived here [since] 2019.|for,at,on|since + başlangıç noktası: -den beri.|2019'dan beri burada yaşıyorlar.
He has worked there [for] ten years.|since,during,at|for + süre: -dir.|On yıldır orada çalışıyor.
The shop is open [until] six o'clock.|since,during,in|until + bitiş zamanı: -e kadar.|Dükkân saat altıya kadar açık.
She is [at] home now.|in,on,to|Kalıp: at home, at work, at school.|Şu anda evde.
He goes [to] work by bus.|at,in,on|Gidilen yer to ile gösterilir.|İşe otobüsle gider.
The children go to school [by] bus.|with,on,in|by + taşıt (a / the olmadan): by bus, by car.|Çocuklar okula otobüsle gider.
This book was written [by] a famous author.|from,of,at|Edilgen cümlede işi yapan by ile gösterilir.|Bu kitap ünlü bir yazar tarafından yazıldı.
Thank you [for] your help.|to,of,about|Kalıp: thank you for.|Yardımın için teşekkürler.
We are looking forward [to] seeing you.|for,at,on|Kalıp: look forward to + -ing.|Seni görmeyi dört gözle bekliyoruz.
She is very different [from] her sister.|of,with,at|Kalıp: different from.|Kız kardeşinden çok farklı.
He is responsible [for] the project.|of,from,at|Kalıp: responsible for.|Projeden o sorumlu.
It's very kind [of] you to help.|from,with,at|Kalıp: it's kind / nice of you.|Yardım etmen büyük incelik.
The film is based [on] a true story.|at,in,from|Kalıp: based on.|Film gerçek bir hikâyeye dayanıyor.
He insisted [on] paying the bill.|at,for,to|Kalıp: insist on + -ing.|Hesabı ödemekte ısrar etti.
Who does this bag belong [to]?|for,at,of|Kalıp: belong to.|Bu çanta kime ait?
My parents agree [with] you.|to,at,for|Bir kişiyle aynı fikirde olmak: agree with.|Annemle babam seninle aynı fikirde.`],
['agr','Özne · fiil uyumu',`Everyone [is] ready for the trip.|are,were,be|everyone, someone, nobody tekil fiil alır.|Herkes geziye hazır.
My parents [live] in a small village.|lives,is living,has lived|Çoğul özne çoğul fiil alır: my parents live.|Annemle babam küçük bir köyde yaşıyor.
The news [is] very good today.|are,were,be|news -s ile biter ama tekildir.|Haberler bugün çok iyi.
People [are] waiting outside the shop.|is,was,be|people çoğuldur ve çoğul fiil alır.|İnsanlar dükkânın önünde bekliyor.
Each of the students [has] a laptop.|have,are having,having|each of + çoğul isim tekil fiil alır.|Öğrencilerin her birinin bir dizüstü bilgisayarı var.
One of my friends [works] in a bank.|work,are working,working|one of + çoğul isim: fiil one sözüne uyar ve tekildir.|Arkadaşlarımdan biri bankada çalışıyor.
The children [were] tired after the game.|was,is,be|children düzensiz çoğuldur ve çoğul fiil alır.|Çocuklar oyundan sonra yorgundu.
My sister and I [are] going to the cinema.|is,am,be|and ile bağlanan iki özne çoğul fiil alır.|Kız kardeşim ve ben sinemaya gidiyoruz.
Nobody [knows] the answer.|know,are knowing,knowing|nobody tekil fiil alır.|Cevabı kimse bilmiyor.
The police [are] looking for the driver.|is,was,be|police her zaman çoğul fiil alır.|Polis sürücüyü arıyor.
Mathematics [is] my favourite subject.|are,were,be|-s ile biten ders adları tekildir.|Matematik en sevdiğim derstir.
The books on the table [belong] to the teacher.|belongs,is belonging,has belonged|Fiil araya giren söze değil asıl özneye uyar.|Masadaki kitaplar öğretmene ait.
The price of the tickets [has] gone up.|have,are,having|Fiil of sözünden sonraki isme değil asıl özneye uyar.|Biletlerin fiyatı arttı.
My trousers [are] too long.|is,was,be|trousers, jeans, glasses çoğul fiil alır.|Pantolonum çok uzun.
Every house in this street [has] a garden.|have,are having,having|every + tekil isim tekil fiil alır.|Bu sokaktaki her evin bir bahçesi var.
Both of my brothers [play] football.|plays,is playing,has played|both çoğul fiil alır.|Erkek kardeşlerimin ikisi de futbol oynuyor.
The information [was] very useful.|were,are,be|information sayılamaz ve tekil fiil alır.|Bilgi çok yararlıydı.
Where [do] your grandparents live?|does,is,has|Soruda yardımcı fiil özneye uyar: do your grandparents.|Büyükannenle büyükbaban nerede yaşıyor?
[Does] your brother speak German?|Do,Are,Have|Tekil öznede soru does ile kurulur.|Erkek kardeşin Almanca konuşuyor mu?
The furniture in these rooms [looks] old.|look,are looking,have looked|furniture sayılamaz; araya giren çoğul isim fiili değiştirmez.|Bu odalardaki mobilya eski görünüyor.
Somebody [has] left a bag here.|have,are,having|somebody tekil fiil alır.|Biri buraya bir çanta bırakmış.
My glasses [were] on the kitchen table.|was,is,be|glasses çoğul fiil alır.|Gözlüğüm mutfak masasının üstündeydi.
Most of the water [is] clean.|are,were,be|most of + sayılamayan isim tekil fiil alır.|Suyun çoğu temiz.
Most of the shops [are] closed on Sunday.|is,was,be|most of + çoğul isim çoğul fiil alır.|Dükkânların çoğu pazar günü kapalı.
The man who lives next door [has] two dogs.|have,are having,having|İlgi cümlesi araya girse de fiil asıl özneye uyar.|Yan evde oturan adamın iki köpeği var.
The people who work here [are] very friendly.|is,was,be|Fiil asıl özneye uyar: the people … are.|Burada çalışan insanlar çok cana yakın.
Everything in these boxes [belongs] to me.|belong,are belonging,have belonged|everything tekil fiil alır.|Bu kutulardaki her şey bana ait.
Her advice [was] always helpful.|were,are,be|advice sayılamaz ve tekil fiil alır.|Onun öğütleri her zaman yararlıydı.
Twenty per cent of the students [come] from abroad.|comes,is coming,has come|Yüzde + of + çoğul isim çoğul fiil alır.|Öğrencilerin yüzde yirmisi yurt dışından geliyor.
No one in my family [smokes].|smoke,are smoking,have smoked|no one tekil fiil alır.|Ailemde kimse sigara içmiyor.`],
['pres','Present simple · continuous',`She [works] in a hospital.|work,working,is work|Geniş zamanda he / she / it öznesiyle fiil -s alır.|Bir hastanede çalışıyor.
Water [boils] at 100 degrees.|boil,boiling,are boiling|Her zaman doğru olan bilgi geniş zamanla anlatılır; tekil öznede -s.|Su 100 derecede kaynar.
My parents [get up] at seven every day.|gets up,getting up,are get up|Düzenli yapılan iş geniş zamanla anlatılır; çoğul öznede -s yoktur.|Annemle babam her gün yedide kalkar.
Look! It [is raining].|rains,raining,is rain|Şu an süren iş am / is / are + -ing ile anlatılır.|Bak! Yağmur yağıyor.
My brother [goes] to school by bus.|go,going,is go|Geniş zamanda he / she / it öznesiyle fiil -s alır.|Erkek kardeşim okula otobüsle gidiyor.
Be quiet! The baby [is sleeping].|sleeps,sleeping,is sleep|Şu an süren iş am / is / are + -ing ile anlatılır.|Sessiz ol! Bebek uyuyor.
We [know] the answer.|are knowing,knows,knowing|know, understand, believe, belong gibi durum fiilleri -ing almaz.|Cevabı biliyoruz.
We [are having] dinner at the moment.|is having,are have,having|Şu an süren iş am / is / are + -ing ile anlatılır.|Şu anda akşam yemeği yiyoruz.
He usually [drinks] tea in the morning.|drink,drinking,are drinking|Geniş zamanda he / she / it öznesiyle fiil -s alır.|Sabahları genellikle çay içer.
The shops [open] at nine.|opens,opening,is opening|Düzenli yapılan iş geniş zamanla anlatılır; çoğul öznede -s yoktur.|Dükkânlar dokuzda açılır.
Right now she [is talking] on the phone.|talks,talking,is talk|Şu an süren iş am / is / are + -ing ile anlatılır.|Şu anda telefonda konuşuyor.
My grandparents [live] in Izmir.|lives,living,is living|Düzenli yapılan iş geniş zamanla anlatılır; çoğul öznede -s yoktur.|Büyükannemle büyükbabam İzmir’de yaşıyor.
This book [belongs] to me.|is belonging,belong,belonging|know, understand, believe, belong gibi durum fiilleri -ing almaz.|Bu kitap bana ait.
They can't talk now; they [are driving].|drive,driving,are drive|Şu an süren iş am / is / are + -ing ile anlatılır.|Şimdi konuşamazlar, araba kullanıyorlar.
Listen! Somebody [is singing].|sings,singing,are singing|Şu an süren iş am / is / are + -ing ile anlatılır.|Dinle! Biri şarkı söylüyor.
The first bus in the morning never [comes] on time.|come,coming,are coming|Geniş zamanda he / she / it öznesiyle fiil -s alır.|Sabahın ilk otobüsü hiç vaktinde gelmez.
She [understands] the question now.|is understanding,understand,understanding|know, understand, believe, belong gibi durum fiilleri -ing almaz.|Soruyu şimdi anlıyor.
What [are] you doing?|do,is,does|Şu an süren iş am / is / are + -ing ile anlatılır.|Ne yapıyorsun?
It [gets] cold here in winter.|get,getting,are getting|Geniş zamanda he / she / it öznesiyle fiil -s alır.|Kışın burası soğuk olur.
They [are watching] a film right now.|watch,is watching,are watch|Şu an süren iş am / is / are + -ing ile anlatılır.|Şu anda film izliyorlar.
My father often [cooks] on Sundays.|cook,cooking,are cooking|Geniş zamanda he / she / it öznesiyle fiil -s alır.|Babam pazar günleri sık sık yemek yapar.
We [believe] you.|are believing,believes,believing|know, understand, believe, belong gibi durum fiilleri -ing almaz.|Sana inanıyoruz.
The Earth [goes] round the Sun.|go,going,are going|Her zaman doğru olan bilgi geniş zamanla anlatılır; tekil öznede -s.|Dünya, Güneş’in çevresinde döner.
Wait! The children [are crossing] the street.|is crossing,crossing,are cross|Şu an süren iş am / is / are + -ing ile anlatılır.|Bekle! Çocuklar karşıya geçiyor.
He [wants] a new phone.|want,wanting,are wanting|Geniş zamanda he / she / it öznesiyle fiil -s alır.|Yeni bir telefon istiyor.
Why [is] she crying?|does,are,do|Şu an süren iş am / is / are + -ing ile anlatılır.|Neden ağlıyor?
My sister [studies] medicine.|study,studying,studys|Ünsüz + y ile biten fiilde -s eki -ies olur: study → studies.|Kız kardeşim tıp okuyor.
She [is wearing] a red coat today.|wearing,are wearing,is wear|Şu an süren iş am / is / are + -ing ile anlatılır.|Bugün kırmızı bir palto giyiyor.
This soup [tastes] good.|is tasting,taste,tasting|know, understand, believe, belong gibi durum fiilleri -ing almaz.|Bu çorbanın tadı güzel.
We [don't know] them.|aren't knowing,doesn't know,not know|know, understand, believe, belong gibi durum fiilleri -ing almaz.|Onları tanımıyoruz.`],
['quest','Soru ve olumsuz kurma (do · does · did)',`[Do] you drink coffee?|Does,Are,Is|Geniş zamanda I / you / we / they öznesiyle soru do ile kurulur.|Kahve içer misin?
[Does] she speak German?|Do,Is,Are|Tekil öznede soru does ile kurulur ve fiil yalın kalır.|Almanca konuşuyor mu?
He [doesn't eat] meat.|don't eat,doesn't eats,not eats|Olumsuz don’t / doesn’t + yalın fiil ile kurulur.|Et yemez.
We [don't know] his name.|doesn't know,not know,aren't know|Olumsuz don’t / doesn’t + yalın fiil ile kurulur.|Adını bilmiyoruz.
Where [do you work]?|you work,you do work,are you work|Geniş zamanda I / you / we / they öznesiyle soru do ile kurulur.|Nerede çalışıyorsun?
[Did] they arrive yesterday?|Do,Does,Were|Geçmişte soru ve olumsuz did ile kurulur; fiil yalın kalır.|Dün mü geldiler?
We [didn't see] the film last night.|didn't saw,don't see,not saw|Geçmişte soru ve olumsuz did ile kurulur; fiil yalın kalır.|Dün gece filmi görmedik.
What time [does the shop open]?|the shop opens,does the shop opens,do the shop open|Tekil öznede soru does ile kurulur ve fiil yalın kalır.|Dükkân saat kaçta açılıyor?
[Are] you tired?|Do,Does,Is|be fiilinde do kullanılmaz; be öne geçer ya da not alır.|Yorgun musun?
She [isn't] at home today.|doesn't,don't,aren't|be fiilinde do kullanılmaz; be öne geçer ya da not alır.|Bugün evde değil.
[Can] your brother swim?|Does can,Do can,Cans|Modal fiil kendisi öne geçer ya da not alır; do kullanılmaz.|Erkek kardeşin yüzebilir mi?
Did you [go] to work on Monday?|went,going,goes|Geçmişte soru ve olumsuz did ile kurulur; fiil yalın kalır.|Pazartesi işe gittin mi?
My parents [don't speak] English.|doesn't speak,don't speaks,aren't speak|Olumsuz don’t / doesn’t + yalın fiil ile kurulur.|Annemle babam İngilizce konuşmaz.
How much [does it cost]?|it costs,does it costs,do it cost|Tekil öznede soru does ile kurulur ve fiil yalın kalır.|Bu ne kadar?
Why [did he leave] so early yesterday?|he left,did he left,does he leave|Geçmişte soru ve olumsuz did ile kurulur; fiil yalın kalır.|Dün neden o kadar erken gitti?
[Was] the exam difficult?|Did,Does,Were|be fiilinde do kullanılmaz; be öne geçer ya da not alır.|Sınav zor muydu?
They [weren't] at the party.|didn't,wasn't,don't|be fiilinde do kullanılmaz; be öne geçer ya da not alır.|Partide değillerdi.
Who [lives] in that house?|live,living,to live|Soru sözü özneyse do / does kullanılmaz; fiil çekilir.|O evde kim oturuyor?
Does your sister [have] a car?|has,having,had|Tekil öznede soru does ile kurulur ve fiil yalın kalır.|Kız kardeşinin arabası var mı?
You [can't] park here.|don't can,can't to,doesn't can|Modal fiil kendisi öne geçer ya da not alır; do kullanılmaz.|Buraya park edemezsin.
[Is] there a bank near here?|Does,Do,Are|be fiilinde do kullanılmaz; be öne geçer ya da not alır.|Yakında bir banka var mı?
When [did you buy] this car?|you bought,did you bought,were you buy|Geçmişte soru ve olumsuz did ile kurulur; fiil yalın kalır.|Bu arabayı ne zaman aldın?
He [didn't do] his homework yesterday.|didn't did,didn't,not did|Geçmişte soru ve olumsuz did ile kurulur; fiil yalın kalır.|Dün ödevini yapmadı.
What [do] you do?|are,does,is|Geniş zamanda I / you / we / they öznesiyle soru do ile kurulur.|Ne iş yapıyorsun?
It [doesn't matter].|isn't matter,doesn't matters,not matters|Olumsuz don’t / doesn’t + yalın fiil ile kurulur.|Önemi yok.
[Don't] you want to come with us?|Doesn't,Aren't,Not|Geniş zamanda I / you / we / they öznesiyle soru do ile kurulur.|Bizimle gelmek istemiyor musun?
How many languages [does he speak]?|he speaks,does he speaks,is he speak|Tekil öznede soru does ile kurulur ve fiil yalın kalır.|Kaç dil konuşuyor?
Nobody told us. We [didn't know].|didn't knew,not knew,weren't know|Geçmişte soru ve olumsuz did ile kurulur; fiil yalın kalır.|Bize kimse söylemedi. Bilmiyorduk.
Which bus [goes] to the airport?|go,going,to go|Soru sözü özneyse do / does kullanılmaz; fiil çekilir.|Havaalanına hangi otobüs gidiyor?
[Does] this train stop in Ankara?|Do,Is,Are|Tekil öznede soru does ile kurulur ve fiil yalın kalır.|Bu tren Ankara’da duruyor mu?`],
['pron','Zamirler (me · my · mine · myself)',`This is my sister. [She] is a doctor.|Her,Herself,She's|Cümlenin öznesi I, you, he, she, it, we, they olur.|Bu benim kız kardeşim. O doktor.
Can you help [them]?|they,their,themselves|Fiilden ve edattan sonra nesne biçimi gelir: me, him, her, us, them.|Onlara yardım edebilir misin?
[My] car is old.|I,Me,Mine|İsimden önce iyelik sıfatı gelir: my, your, his, her, its, our, their.|Arabam eski.
That car is [ours].|our,we,our's|İsim söylenmezse iyelik zamiri gelir: mine, yours, hers, ours, theirs.|O araba bizim.
We know [them] well.|they,their,themselves|Fiilden ve edattan sonra nesne biçimi gelir: me, him, her, us, them.|Onları iyi tanıyoruz.
[We] live in Ankara.|Us,Our,Ourselves|Cümlenin öznesi I, you, he, she, it, we, they olur.|Ankara’da yaşıyoruz.
Is this [your] coat?|you,yours,yourself|İsimden önce iyelik sıfatı gelir: my, your, his, her, its, our, their.|Bu senin palton mu?
He cut [himself] with a knife.|he,themselves,myself|Özne ile nesne aynı kişiyse dönüşlü zamir gelir: myself, himself, themselves.|Bıçakla kendini kesti.
The children enjoyed [themselves] at the party.|they,himself,ourselves|Özne ile nesne aynı kişiyse dönüşlü zamir gelir: myself, himself, themselves.|Çocuklar partide eğlendi.
Our house is bigger than [theirs].|their,themselves,their's|İsim söylenmezse iyelik zamiri gelir: mine, yours, hers, ours, theirs.|Bizim evimiz onlarınkinden büyük.
She did it by [herself].|she,himself,themselves|Özne ile nesne aynı kişiyse dönüşlü zamir gelir: myself, himself, themselves.|Bunu kendi başına yaptı.
Come with [us]!|we,our,ourselves|Fiilden ve edattan sonra nesne biçimi gelir: me, him, her, us, them.|Bizimle gel!
The dog is eating [its] food.|it,it's,itself|İsimden önce iyelik sıfatı gelir: my, your, his, her, its, our, their.|Köpek mamasını yiyor.
[Their] children go to my school.|They,Them,Theirs|İsimden önce iyelik sıfatı gelir: my, your, his, her, its, our, their.|Onların çocukları benim okuluma gidiyor.
Please wait for [us].|we,our,ourselves|Fiilden ve edattan sonra nesne biçimi gelir: me, him, her, us, them.|Lütfen bizi bekle.
[Her] name is Anna.|She,Hers,Herself|İsimden önce iyelik sıfatı gelir: my, your, his, her, its, our, their.|Onun adı Anna.
Is this pen [yours]?|your,yourself,your's|İsim söylenmezse iyelik zamiri gelir: mine, yours, hers, ours, theirs.|Bu kalem senin mi?
Please introduce [yourself].|you,your,himself|Özne ile nesne aynı kişiyse dönüşlü zamir gelir: myself, himself, themselves.|Lütfen kendini tanıt.
[They] are my best friends.|Them,Their,Themselves|Cümlenin öznesi I, you, he, she, it, we, they olur.|Onlar en iyi arkadaşlarım.
We painted the house [ourselves].|us,our,themselves|Özne ile nesne aynı kişiyse dönüşlü zamir gelir: myself, himself, themselves.|Evi kendimiz boyadık.
She gave [them] the keys.|they,their,themselves|Fiilden ve edattan sonra nesne biçimi gelir: me, him, her, us, them.|Anahtarları onlara verdi.
My phone is broken. Can I use [yours]?|your,your's,yourself|İsim söylenmezse iyelik zamiri gelir: mine, yours, hers, ours, theirs.|Telefonum bozuk. Seninkini kullanabilir miyim?
The company changed [its] name.|it,it's,itself|İsimden önce iyelik sıfatı gelir: my, your, his, her, its, our, their.|Şirket adını değiştirdi.
My grandmother lives with [us].|we,our,ourselves|Fiilden ve edattan sonra nesne biçimi gelir: me, him, her, us, them.|Büyükannem bizimle yaşıyor.
Look at [them]!|they,their,themselves|Fiilden ve edattan sonra nesne biçimi gelir: me, him, her, us, them.|Onlara bak!
These shoes are [hers].|her,she,her's|İsim söylenmezse iyelik zamiri gelir: mine, yours, hers, ours, theirs.|Bu ayakkabılar onun.
[He] plays football every Sunday.|Him,Himself,He's|Cümlenin öznesi I, you, he, she, it, we, they olur.|Her pazar futbol oynar.
I taught [myself] to cook.|my,himself,yourself|Özne ile nesne aynı kişiyse dönüşlü zamir gelir: myself, himself, themselves.|Yemek yapmayı kendi kendime öğrendim.
We know [our] neighbours well.|we,ours,ourselves|İsimden önce iyelik sıfatı gelir: my, your, his, her, its, our, their.|Komşularımızı iyi tanıyoruz.
Nobody told [us] about the meeting.|we,our,ourselves|Fiilden ve edattan sonra nesne biçimi gelir: me, him, her, us, them.|Bize toplantıdan kimse söz etmedi.`],
['part','Participle yapıları (-ing · -ed)',`The woman [talking] to the manager is our new lawyer.|talked,is talking,who talking|İsmi niteleyen kısaltmada etken anlam -ing ile verilir; who / which ve varsa be atılır.|Müdürle konuşan kadın yeni avukatımız.
Most of the goods [made] in this factory are sent abroad.|making,are made,which made|İsmi niteleyen kısaltmada edilgen anlam 3. hâl ile verilir; who / which + be atılır.|Bu fabrikada üretilen malların çoğu yurt dışına gönderiliyor.
The people [living] in the flat upstairs are very noisy.|lived,are living,who living|İsmi niteleyen kısaltmada etken anlam -ing ile verilir; who / which ve varsa be atılır.|Üst kattaki dairede oturanlar çok gürültücü.
The car [stolen] from our street last week has been found.|stealing,was stolen,stole|İsmi niteleyen kısaltmada edilgen anlam 3. hâl ile verilir; who / which + be atılır.|Geçen hafta sokağımızdan çalınan araba bulundu.
The road [leading] to the village is closed because of snow.|which leading,leads,is leading|İsmi niteleyen kısaltmada etken anlam -ing ile verilir; who / which ve varsa be atılır.|Köye giden yol kar yüzünden kapalı.
The results [announced] yesterday surprised everyone.|announcing,were announced,have announced|İsmi niteleyen kısaltmada edilgen anlam 3. hâl ile verilir; who / which + be atılır.|Dün açıklanan sonuçlar herkesi şaşırttı.
The man [arrested] at the airport was carrying a false passport.|arresting,was arrested,who arrested|İsmi niteleyen kısaltmada edilgen anlam 3. hâl ile verilir; who / which + be atılır.|Havaalanında tutuklanan adam sahte pasaport taşıyordu.
Anyone [found] with a phone during the exam will be asked to leave.|finding,is found,who found|İsmi niteleyen kısaltmada edilgen anlam 3. hâl ile verilir; who / which + be atılır.|Sınav sırasında üzerinde telefon bulunan herkesten salondan çıkması istenecek.
[Feeling] unwell, she decided to leave work early.|Feel,Felt,To feeling|Sebep bildiren yan cümle, özne aynıysa -ing ile kısaltılır (because she felt → feeling).|Kendini iyi hissetmediği için işten erken çıkmaya karar verdi.
[Not knowing] the city, we used a map on my phone.|Not known,Did not know,Not to know|Kısaltılmış yan cümlenin olumsuzu not + -ing ile kurulur.|Şehri bilmediğimiz için telefonumdaki haritayı kullandık.
He walked out of the room, [slamming] the door behind him.|slam,was slammed,being slammed|Aynı anda yapılan ikinci iş, özne aynıysa -ing ile eklenir.|Kapıyı arkasından çarparak odadan çıktı.
[Founded] in 1923, the company is still owned by the same family.|Founding,Having founded,Was founded|Edilgen anlamlı yan cümle 3. hâl ile kısaltılır (it was founded → founded).|1923’te kurulan şirket hâlâ aynı ailenin elinde.
[Before leaving] the office, please turn off all the lights.|Before leave,Before to leave,Before left|before, after ve since’ten sonra özne yoksa fiil -ing alır.|Ofisten çıkmadan önce lütfen bütün ışıkları kapatın.
[While waiting] for the bus, he read the news on his phone.|While waited,While he waiting,During waiting|while ve when’den sonra özne aynıysa özne ile be atılır, -ing kalır.|Otobüsü beklerken telefonundan haberleri okudu.
Since [moving] to Berlin, she has made a lot of friends.|moved,move,to move|before, after ve since’ten sonra özne yoksa fiil -ing alır.|Berlin’e taşındığından beri pek çok arkadaş edindi.
When [questioned] by the police, the driver said nothing.|questioning,was questioned,he questioned|when, if, once ve although’dan sonra edilgen anlamda özne ile be atılır, 3. hâl kalır.|Polis tarafından sorgulandığında sürücü hiçbir şey söylemedi.
If [taken] regularly, this medicine relieves the pain.|taking,is taken,it taken|when, if, once ve although’dan sonra edilgen anlamda özne ile be atılır, 3. hâl kalır.|Düzenli alınırsa bu ilaç ağrıyı hafifletir.
[Having finished] the report, she sent it to her boss.|Having finish,Having finishing,Finished|Ana cümledeki işten önce tamamlanan iş having + 3. hâl ile kısaltılır.|Raporu bitirince patronuna gönderdi.
[Having lived] in Spain for ten years, he speaks Spanish fluently.|Having live,Been lived,Lived|Ana cümledeki işten önce olmuş iş having + 3. hâl ile kısaltılır.|On yıl İspanya’da yaşadığı için İspanyolcayı akıcı konuşuyor.
She sat by the window, [lost] in thought.|losing,lose,to lose|Öznenin durumunu anlatan edilgen anlamlı ek 3. hâl ile bağlanır.|Düşüncelere dalmış hâlde pencerenin yanında oturuyordu.
[Seen] from the air, the island looks like a heart.|Seeing,Having seen,To be seeing|Edilgen anlamlı yan cümle 3. hâl ile kısaltılır (when it is seen → seen).|Havadan bakıldığında ada bir kalbe benziyor.
[Not having slept] well, he found it hard to concentrate.|Not have slept,Not slept,Not having sleep|Önce olmuş işin olumsuz kısaltması not having + 3. hâl ile kurulur.|İyi uyumadığı için dikkatini toplamakta zorlandı.
With prices [rising] so fast, many families are struggling.|rose,rise,are rising|with + isim + -ing, ana cümleyle aynı anda süren durumu anlatır.|Fiyatlar bu kadar hızlı yükselirken birçok aile zorlanıyor.
[Being] the oldest child, she often looked after her brothers.|Been,Be,Was|be fiiliyle sebep bildiren kısaltma Being ile kurulur (as she was → being).|En büyük çocuk olduğu için kardeşlerine sık sık o bakardı.
[Having been invited] to the wedding, we had to buy a present.|Having invited,Having been invite,Been invited|Önce olmuş edilgen iş having been + 3. hâl ile kısaltılır.|Düğüne davet edildiğimiz için hediye almamız gerekti.
[Although designed] for children, the game is popular with adults.|Although design,Despite designed,Although it designed|when, if, once ve although’dan sonra edilgen anlamda özne ile be atılır, 3. hâl kalır.|Çocuklar için tasarlanmış olsa da oyun yetişkinler arasında da seviliyor.
The suspect, [believed] to be in his thirties, was last seen near the station.|believing,is believed,who believed|İsmi niteleyen kısaltmada edilgen anlam 3. hâl ile verilir; who / which + be atılır.|Otuzlu yaşlarında olduğu sanılan şüpheli en son istasyonun yakınında görüldü.
All things [considered], the trip went very well.|considers,consider,to consider|Kendi öznesi olan kısaltmada edilgen anlam 3. hâl ile verilir: all things considered.|Her şey göz önüne alındığında gezi çok iyi geçti.
Weather [permitting], the concert will take place in the park.|permit,permits,to permit|Kendi öznesi olan kısaltmada etken anlam -ing ile verilir: weather permitting.|Hava izin verirse konser parkta yapılacak.
[Having been repaired] twice already, the machine broke down again.|Having repaired,Being repairing,Having been repair|Önce olmuş edilgen iş having been + 3. hâl ile kısaltılır.|Daha önce iki kez tamir edilmiş olan makine yine bozuldu.`],
['caus','Ettirgen (have / get something done)',`I [had] my hair cut yesterday; do you like it?|was,am,have been|İşi başkasına yaptırmak have + nesne + 3. hâl ile söylenir: had my hair cut.|Dün saçımı kestirdim; beğendin mi?
We had the new sofa [delivered] on Friday.|deliver,been delivered,delivers|have + nesne + 3. hâl: kanepe teslim edilir, işi firma yapar.|Yeni kanepeyi cuma günü eve getirttik.
Where did you [have your hair cut]?|have cut your hair,had your hair cut,having your hair cut|Ettirgenin sorusu do / does / did + have ile kurulur; sıra nesne + 3. hâldir.|Saçını nerede kestirdin?
How often [do] you have your teeth checked?|are,have,does|Ettirgende have asıl fiildir; geniş zamanda sorusu do / does ile kurulur.|Dişlerini ne sıklıkla kontrol ettiriyorsun?
My grandmother has her shopping [brought] to her door.|bring,bringing,brings|have + nesne + 3. hâl: bring fiilinin 3. hâli brought olur.|Anneannem alışverişini kapısına kadar getirtiyor.
The printer is broken again. I will get it [fixed] tomorrow.|fix,fixing,fixes|get + nesne + 3. hâl, have + nesne + 3. hâl ile aynı anlamdadır ve daha günlüktür.|Yazıcı yine bozuldu. Yarın onu tamir ettireceğim.
[Did] you have your eyes tested last week?|Had,Were,Have|Ettirgende have asıl fiildir; geçmiş zaman sorusu did + yalın have ile kurulur.|Geçen hafta gözlerini muayene ettirdin mi?
We [are having] the kitchen painted this week.|are have,having,is having|Şu sıralar süren ettirgen iş am / is / are having + nesne + 3. hâl ile söylenir.|Bu hafta mutfağı boyatıyoruz.
The living room looks great! Have you [had] it painted?|have,having,has|Present perfect ettirgen have / has had + nesne + 3. hâl ile kurulur.|Oturma odası harika görünüyor! Boyattınız mı?
I must get my passport [renewed] before the summer.|renew,renewing,renews|get + nesne + 3. hâl: pasaportu kişi değil yetkili makam yeniler.|Yazdan önce pasaportumu yeniletmem lazım.
I will [have] my assistant call you tomorrow.|get,allow,tell|İşi yapan kişi söylenirse have + kişi + yalın fiil kullanılır.|Yarın asistanıma sizi aratacağım.
I finally [got] my brother to help me with the move.|made,let,said|get + kişi + to + fiil, birini ikna edip iş yaptırmayı anlatır.|Sonunda kardeşimi taşınmama yardım etmeye ikna ettim.
The boiler was twenty years old, so we had it [replaced].|replace,replacing,replaces|Nesne zamir de olabilir: have + it + 3. hâl.|Kombi yirmi yaşındaydı, o yüzden onu değiştirttik.
She had her bag [stolen] on the night train.|stole,stealing,been stolen|have + nesne + 3. hâl kişinin başına gelen kötü olayı da anlatır.|Gece treninde çantası çalındı.
The manager had everyone [sign] the new contract.|signed,signs,to signing|have + kişi + yalın fiil: işi yapan kişi nesnedir.|Müdür yeni sözleşmeyi herkese imzalattı.
Can I [have] this coat cleaned by Friday?|has,having,had|Modal fiilden sonra ettirgen yalın have ile başlar: can have + nesne + 3. hâl.|Bu paltoyu cumaya kadar temizletebilir miyim?
How did you get the children [to eat] their vegetables?|eat,eaten,ate|get + kişi + to + fiil: have’den farklı olarak get to ister.|Çocuklara sebzelerini yedirmeyi nasıl başardın?
He had his licence [taken] away for speeding.|took,take,taking|have + nesne + 3. hâl kişinin başına gelen olayı anlatır; take fiilinin 3. hâli taken olur.|Hız yaptığı için ehliyetine el konuldu.
I would like [to have] this letter translated into German.|have,to having,to had|would like + to + yalın fiil: to have + nesne + 3. hâl.|Bu mektubu Almancaya çevirtmek istiyorum.
You should have your eyesight [examined] every two years.|examine,examining,examines|should have + nesne + 3. hâl: muayeneyi doktor yapar.|Gözlerini iki yılda bir muayene ettirmelisin.
The doctor had me [describe] the pain in detail.|described,describes,to describing|have + kişi + yalın fiil: zaman yalnız have üzerinde görünür.|Doktor bana ağrıyı ayrıntılı olarak anlattırdı.
We could not get anyone [to believe] us.|believe,believed,believes|get + kişi + to + fiil: get anyone to believe.|Kimseyi kendimize inandıramadık.
The council is having the old trees [removed].|remove,removing,removes|is having + nesne + 3. hâl: belediye işi başkasına yaptırıyor.|Belediye yaşlı ağaçları söktürüyor.
Let me [get] someone to look at that cut for you.|make,let,getting|get + kişi + to + fiil: someone to look.|Dur, o kesiğe birine baktırayım.
You should [have] a lawyer read the contract before you sign it.|get,allow,having|have + kişi + yalın fiil: a lawyer read (to yok).|İmzalamadan önce sözleşmeyi bir avukata okutmalısın.
Instead of doing the floor ourselves, we [had] it done by a professional.|were,did,have been|İşi yapan kişi 3. hâlden sonra by ile söylenir: had it done by a professional.|Zemini kendimiz yapmak yerine bir ustaya yaptırdık.
She is tired of [having] her ideas ignored in meetings.|have,had,to have|Edattan sonra ettirgen having + nesne + 3. hâl biçimini alır.|Toplantılarda fikirlerinin görmezden gelinmesinden bıktı.
My parents [have had] their house broken into twice.|have been,have having,has had|have had + nesne + 3. hâl: bugüne kadar başlarına gelen olay.|Annemle babamın evine iki kez hırsız girdi.
By the time the guests arrive, we will [have had] the carpets cleaned.|had had,has had,having had|Future perfect ettirgen: will have had + nesne + 3. hâl.|Misafirler gelene kadar halıları temizletmiş olacağız.
After the accident, he had to have his knee [operated on].|operating on,operate on,operates on|operate on edatlı fiildir; ettirgende 3. hâl edatıyla birlikte kalır: operated on.|Kazadan sonra dizinden ameliyat olmak zorunda kaldı.`],
['subj','Öneri ve dilek (suggest that · it is time)',`She suggested [going] to the cinema.|to go,go,goes|suggest’ten sonra fiil -ing alır: suggest going; to + fiil gelmez.|Sinemaya gitmeyi önerdi.
It is late. It is time [to go] home.|going,go,went|Özne söylenmezse it is time’dan sonra to + yalın fiil gelir.|Geç oldu. Eve gitme vakti geldi.
I would rather [stay] at home tonight.|to stay,staying,stayed|Özne aynıysa would rather’dan sonra yalın fiil gelir, to gelmez.|Bu akşam evde kalmayı tercih ederim.
The doctor suggested that he [drink] more water.|drinking,to drink,drunk|suggest that + özne + yalın fiil: he / she ile de fiil yalın kalır.|Doktor ona daha çok su içmesini önerdi.
It is time you [went] to bed; it is almost midnight.|going,to go,gone|it is time + özne + geçmiş biçim: anlam şimdiye aittir.|Yatma vaktin geldi; neredeyse gece yarısı.
You had better [take] an umbrella with you.|to take,taking,took|had better + yalın fiil: “-sen iyi olur” demektir, anlamı geçmiş değildir.|Yanına şemsiye alsan iyi olur.
My teacher suggested [that I read] this book.|me to read,me read,that I reading|suggest kişi nesnesi + to almaz; öneri that + özne + yalın fiil ile söylenir.|Öğretmenim bu kitabı okumamı önerdi.
It is time for [us to leave] now.|us leave,we to leave,us leaving|it is time for + kişi + to + yalın fiil: for’dan sonra nesne zamiri gelir.|Artık gitme vaktimiz geldi.
She [suggested] that we meet at six.|told,invited,reminded|suggest doğrudan that cümlesi alır; tell, invite ve remind önce kişi nesnesi ister.|Saat altıda buluşmamızı önerdi.
I insist that she [pay] me back by Friday.|paying,to pay,having paid|insist that + özne + yalın fiil: istenen şey söylenir, she ile de -s gerekmez.|Paramı cumaya kadar geri ödemesinde ısrar ediyorum.
I would rather you [did not tell] anyone about this.|not to tell,not telling,did not told|would rather + başka özne + geçmiş biçim: anlam şimdiye ya da geleceğe aittir.|Bunu kimseye söylememeni tercih ederim.
The committee proposed that the meeting [be] postponed.|being,been,to be|propose that + özne + be + 3. hâl: be fiilinin yalın biçimi kullanılır.|Komite toplantının ertelenmesini önerdi.
It is important that everyone [arrive] on time.|arriving,to arrive,having arrived|important, essential, vital + that + özne + yalın fiil gereklilik bildirir.|Herkesin zamanında gelmesi önemli.
He suggested that we [not mention] the price.|not to mention,not mentioning,to not mention|Bu kalıpta olumsuz, özne + not + yalın fiil ile kurulur; do gerekmez.|Fiyattan söz etmememizi önerdi.
It is high time the council [repaired] this road.|to repair,repairing,having repaired|it is high time + özne + geçmiş biçim: işin çoktan yapılması gerektiğini anlatır.|Belediyenin bu yolu onarmasının vakti geldi de geçiyor.
Would you rather we [met] somewhere else?|meeting,to meet,meets|would rather + başka özne + geçmiş biçim: soruda da we met kalır.|Başka bir yerde buluşmamızı mı tercih edersin?
I [would rather] you asked me first.|had better,would like,would want|would rather + başka özne + geçmiş biçim: “keşke önce bana sorsan” tonundadır.|Önce bana sormanı tercih ederim.
The union demanded that the workers [be given] a pay rise.|been given,being given,to be given|demand that + özne + be + 3. hâl: edilgende yalın be kalır.|Sendika işçilere zam yapılmasını talep etti.
You [had better] not be late for the interview.|have better,are better,will better|had better + not + yalın fiil: uyarı bildirir; had biçimi hiç değişmez.|Mülakata geç kalmasan iyi olur.
It is about time we [replaced] this old computer.|to replace,replacing,being replaced|it is about time + özne + geçmiş biçim: artık yapılması gereken işi anlatır.|Bu eski bilgisayarı değiştirmemizin vakti geldi artık.
His pale face suggests that he [is] ill.|being,to be,are|suggest “gösteriyor, düşündürüyor” anlamındaysa fiil olağan zamanıyla çekilir.|Solgun yüzü hasta olduğunu düşündürüyor.
It is vital that no one [know] about the plan.|knowing,to know,known|vital that + özne + yalın fiil: no one tekil olsa da fiil -s almak zorunda değildir.|Plandan kimsenin haberi olmaması çok önemli.
She would rather her son [studied] medicine.|studying,to study,having studied|would rather + başka özne + geçmiş biçim: şimdiki tercih anlatılır.|Oğlunun tıp okumasını tercih eder.
I would rather you [had told] me yesterday.|having told,to have told,had tell|Geçmişe dönük tercihte would rather + başka özne + had + 3. hâl kullanılır.|Bana dün söylemiş olmanı tercih ederdim.
Her lawyer insisted that she [say] nothing to the press.|saying,to say,to saying|insist that + özne + yalın fiil: ana fiil geçmişte olsa da yalın kalabilir.|Avukatı basına hiçbir şey söylememesinde ısrar etti.
It is essential that the form [be signed] by both parents.|be sign,being signed,been signed|essential that + özne + be + 3. hâl: edilgende yalın be kullanılır.|Formun anne ve baba tarafından imzalanması şarttır.
If need [be], we can finish the work on Saturday.|being,been,are|if need be kalıplaşmış sözdür: “gerekirse” demektir ve be yalın kalır.|Gerekirse işi cumartesi bitirebiliriz.
I would rather [have gone] to the concert than stayed at home.|had gone,to have gone,having gone|Özne aynıysa geçmişe dönük tercih would rather have + 3. hâl ile söylenir.|Evde kalmaktansa konsere gitmiş olmayı tercih ederdim.
The board recommended that the factory [not be closed].|not being closed,not to be closed,not been closed|Edilgen olumsuzda sıra özne + not + be + 3. hâldir; do ya da to gelmez.|Yönetim kurulu fabrikanın kapatılmamasını tavsiye etti.
[Be] that as it may, we still have to pay the bill.|Being,Been,To be|be that as it may kalıplaşmış sözdür: “öyle olsa bile” demektir, yalın be ile başlar.|Öyle olsa bile faturayı yine de ödememiz gerekiyor.`]]};
const GR_N=10,GR_NONE='—',_grB={};
function grBank(l){if(_grB[l])return _grB[l];const out=[];for(const[tp,name,raw]of GR[l]||[])raw.split('\n').forEach((ln,i)=>{const[s,d,ex,tr]=ln.split('|'),m=/^(.*)\[([^\]]+)\](.*)$/.exec(s||'');if(!m||!d||!ex)return;out.push({id:tp+':'+i,l,tp,name,pre:m[1],ans:m[2],post:m[3],opts:d.split(',').map(x=>x.trim()).filter(Boolean),ex,tr:tr||''})});return _grB[l]=out}
function grTopics(l){return(GR[l]||[]).map(([id,name])=>({id,name}))}
/* v1038 (Pilot 27.12: "konu başlıklarını olabildiğince arttır; gramer deposunda olmayan gramer yapısı olmasın; verilerini tut"; kılavuz G14): KONU ENVANTERİ. Burada yazan başlığın depoda (GR) henüz 30 sorusu yoktur; dersin gramer hazırlığı (G8) bu başlıklarla dersin KENDİ cümlesinden soru yazar. Depo sorusu yazılan başlık buradan silinir ve GR sonuna eklenir (kimlik aynı kalır). Satır: [kimlik, ad, seviye, tek cümle kural]; ad ve kuralda tek tırnak yok (tools/gramer-depo/gramer.py bu satırları okur) */
const GR_PLAN={en:[
['noun','İsim: çoğul · sayılabilen / sayılamayan','A1','Düzensiz çoğullar (children, people) ve sayılamayan isimler (advice, information) a / an ve -s almaz.'],
['poss','İyelik (-s · of)','A1','Kişilerde kesme işareti + s (my brother + s car), nesnelerde çoğunlukla of kullanılır.'],
['there','there is · it is','A1','Bir şeyin varlığı there is / there are ile, hava, saat ve uzaklık it ile söylenir.'],
['imp','Emir kipi · let us','A1','Emir yalın fiille kurulur (sit down, do not worry); öneri let us + yalın fiil.'],
['past','Past simple · continuous','A2','Bitmiş olay 2. hâlle (went), o sırada sürmekte olan iş was / were + -ing ile anlatılır.'],
['fut','Gelecek: will · going to · present continuous','A2','Anlık karar ve tahmin will, önceden verilmiş karar going to, ayarlanmış plan present continuous.'],
['adv','Sıfat · zarf (-ly)','A2','Sıfat ismi, zarf fiili niteler (a careful driver, drives carefully); good → well.'],
['sosuch','so · such · too · enough','A2','so + sıfat, such + (sıfat) + isim; too + sıfat, sıfat + enough, enough + isim.'],
['det','this · that · other · another · each','A2','this / that tekil, these / those çoğul; another + tekil isim, other + çoğul isim.'],
['nega','Olumsuzluk (no · not · never · neither)','A2','Cümlede tek olumsuzluk olur: not … any ya da no; never ve hardly ile fiil olumlu kalır.'],
['order','Kelime sırası · zarfların yeri','A2','Sıra özne + fiil + nesne + yer + zamandır; sıklık zarfı asıl fiilden önce, be fiilinden sonra gelir.'],
['pperf','Past perfect','B1','Geçmişteki bir andan daha önce olmuş iş had + 3. hâl ile anlatılır.'],
['perfc','Perfect continuous','B1','Geçmişte başlayıp süren ya da izi görülen iş have / has been + -ing ile anlatılır.'],
['tag','Soru ekleri (question tags)','B1','Olumlu cümleye olumsuz, olumsuz cümleye olumlu ek gelir; ekte cümlenin yardımcı fiili kullanılır.'],
['indq','Dolaylı soru','B1','Cümle içine giren soruda düz sıra kullanılır ve do / does / did kalkar: I know where he lives.'],
['usedto','used to · be used to · get used to','B1','used to + yalın fiil geçmiş alışkanlıktır; be / get used to + -ing alışkın olmaktır.'],
['phr','Phrasal verbs','B1','Fiil + edat / zarf yeni bir anlam kurar (give up, look after); zamir araya girer: turn it off.'],
['inv','Devrik yapı · vurgu (inversion · cleft)','C1','Never, Not only, Hardly gibi olumsuz sözle başlayan cümlede yardımcı fiil özneden önce gelir.'],
['havegot','have got','A1','have got sahip olmayı anlatır; soru ve olumsuzu do olmadan kurulur: Have you got …? I haven’t got …'],
['edadj','-ed · -ing sıfatları','A2','-ed kişinin ne hissettiğini (bored), -ing o duyguya neyin yol açtığını (boring) anlatır.'],
['fewl','few · a few · little · a little','A2','a few / a little biraz demektir; yalın few / little neredeyse hiç demektir; few sayılabilen, little sayılamayan isimle.'],
['adjprep','Sıfat + edat · fiil + edat','A2','Birçok sıfat ve fiil sabit edat ister: interested in, afraid of, depend on, listen to.'],
['stat','Durum fiilleri (stative verbs)','B1','know, want, believe, own gibi durum fiilleri -ing ile sürekli biçimde kullanılmaz.'],
['deduc','Çıkarım: must · might · can’t (+ have)','B1','must kesin, might olası, can’t olanaksız çıkarımdır; geçmiş için modal + have + 3. hâl.'],
['able','could · was able to · managed to','B1','Geçmişte genel yetenek could ile, tek seferlik başarı was able to / managed to ile söylenir.'],
['grad','Pekiştirme (very · absolutely · much + -er)','B1','very derecelenen sıfatla, absolutely uç sıfatla kullanılır; karşılaştırma much / far / a bit ile pekişir.'],
['aslike','as · like','B1','like + isim benzerlik bildirir; as + isim görev ya da rol bildirir, as + cümle gibi demektir.'],
['both','both · either · neither · all · none','B1','both ikisi de, either ikisinden biri, neither ikisi de değil demektir; either ve neither tekil isim alır.'],
['futp','Future continuous · future perfect','B2','will be + -ing gelecekte o anda sürecek işi, will have + 3. hâl o ana kadar bitmiş olacak işi anlatır.'],
['mixc','Third · mixed conditional','B2','Geçmişteki gerçek dışı koşul: if + had + 3. hâl, would have + 3. hâl; karışık tipte koşul geçmiş, sonuç şimdidir.'],
['repv','Aktarma fiilleri (reporting verbs)','B2','Her aktarma fiili kendi kalıbını ister: offer to do, suggest doing, advise someone to do, deny doing.'],
['nondef','Defining · non-defining relative clause','B2','Ek bilgi veren ilgi cümlesi virgülle ayrılır ve that almaz; who ya da which kullanılır.'],
['perfc2','Past perfect continuous','B2','Geçmişteki bir andan önce bir süredir devam eden iş had been + -ing ile anlatılır.'],
['ellip','Ellipsis · substitution (so · do so · one)','C1','Tekrarı önlemek için bilinen söz atılır ya da so, do so, one, not ile karşılanır.'],
['emph','Vurgu: emphatic do','C1','Olumlu cümlede vurgu için do / does / did + yalın fiil kullanılır: I do hope so.'],
['advpass','İleri edilgen (is said to · it is believed that)','C1','Görüş ve söylenti edilgenle aktarılır: He is said to be rich; It is believed that …'],
['nounm','İsim tamlaması (noun + noun)','C1','İsim isimden önce sıfat gibi kullanılır ve tekil kalır: a shoe shop, a ten-minute walk.']],
de:[
['plural','Plural','A1','Çoğul isme göre -e, -er, -n / -en, -s alır ya da ünlüsü değişir; çoğulun artikeli die, Dativde isim -n alır.'],
['imp','Imperativ','A1','du için kök (Komm!), ihr için -t (Kommt!), Sie için mastar + Sie (Kommen Sie!).'],
['frage','Fragen · W-Fragen · indirekte Frage','A1','Evet / hayır sorusunda fiil başta, W sorusunda ikinci yerdedir; dolaylı soruda fiil sona gider.'],
['praet','Präteritum','A2','Düzenli fiil -te alır (machte), düzensiz fiilde kök değişir (ging); ich ve er biçimleri aynıdır.'],
['refl','Reflexive Verben (sich)','A2','Dönüşlü zamir özneye uyar: ich … mich, du … dich, er … sich; ikinci nesne varsa Dativ gelir (mir, dir).'],
['wechsel','Wechselpräpositionen (wo · wohin)','A2','in, an, auf, über, unter, vor, hinter, neben, zwischen: wo? sorusunda Dativ, wohin? sorusunda Akkusativ.'],
['komp','Komparativ · Superlativ','A2','Komparativ -er + als, Superlativ am -sten ya da der / die / das -ste; gut → besser → am besten.'],
['temp','Temporale Angaben (seit · vor · in · ab · um · am)','A2','um + saat, am + gün, im + ay; seit ve vor Dativ ister; seit süren işi, vor geçmişteki anı gösterir.'],
['esman','es · man','A2','man genel özne olur ve fiil er gibi çekilir; es hava, saat ve es gibt kalıbında boş öznedir.'],
['indef','Demonstrativ- und Indefinitpronomen (dieser · jemand · alle)','A2','dieser / jeder / welcher der gibi çekilir; jemand ve niemand tekildir; alle çoğul ister.'],
['plusq','Plusquamperfekt','B1','Geçmişteki bir olaydan önce olan iş: hatte / war + Partizip II.'],
['futur','Futur I · werden','B1','Gelecek ve tahmin werden + mastar ile kurulur; werden tek başına olmak demektir.'],
['vprep','Verben mit Präposition · da- / wo-','B1','Fiil sabit edatla kullanılır (warten auf + Akk., denken an + Akk.); nesne için darauf, soru için worauf.'],
['rels','Relativsätze','B1','İlgi zamiri cins ve sayıyı önündeki isimden, hâli yan cümledeki görevinden alır; fiil sona gider.'],
['inf','Infinitiv mit zu · um … zu','B1','Modal olmayan fiil ve kalıplardan sonra zu + mastar gelir; amaç um … zu ile, öznesi farklıysa damit ile.'],
['lassen','lassen · Modalverben im Perfekt','B1','lassen + mastar yaptırmak ya da izin vermektir; Perfektte iki mastar sonda durur: hat machen lassen.'],
['ndekl','n-Deklination','B1','Bazı eril isimler yalın hâl dışında -n / -en alır: der Student, den Studenten, dem Kollegen.'],
['partadj','Partizip als Adjektiv','B2','Partizip I (-end) süren etken işi, Partizip II bitmiş ya da edilgen işi anlatır ve sıfat eki alır.'],
['doppel','Zweiteilige Konnektoren (sowohl … als auch)','B2','sowohl … als auch, entweder … oder, weder … noch, nicht nur … sondern auch, je … desto.'],
['konj1','Konjunktiv I (indirekte Rede)','C1','Aktarılan sözde Konjunktiv I kullanılır (er sei, er habe); biçim Präsens ile aynıysa Konjunktiv II gelir.'],
['nomv','Nominalisierung · Nomen-Verb-Verbindungen','C1','Yan cümle isim öbeğine çevrilir (weil es regnet → wegen des Regens); kalıplar: eine Entscheidung treffen.'],
['lokal','Lokale Präpositionen (aus · bei · nach · zu · von)','A1','aus, bei, mit, nach, von, zu her zaman Dativ ister; şehir ve ülkeye nach, kişiye zu, kişinin yanında bei.'],
['dakk','Verben mit Dativ und Akkusativ','A2','İki nesnede isimler Dativ + Akkusativ sırasıyla, zamirler Akkusativ + Dativ sırasıyla dizilir: Ich gebe es ihm.'],
['modpr','Modalverben im Präteritum','A2','Modal fiillerin geçmişi Präteritum ile söylenir ve ünlü inceltmesi düşer: konnte, musste, durfte, wollte.'],
['perfge','Perfekt ohne ge- · trennbare Verben','A2','be-, ver-, er-, ent- ile başlayan ve -ieren ile biten fiiller ge- almaz; ayrılabilen fiilde ge- araya girer: eingekauft.'],
['alswenn','Temporalsätze (als · wenn · bevor · nachdem · während)','B1','Geçmişteki tek olay als, tekrarlanan olay ve şimdi ya da gelecek wenn ile; nachdem daha önceki zamanı ister.'],
['passmod','Passiv mit Modalverb','B1','Modal fiil çekilir, sonda Partizip II + werden durur: Das muss gemacht werden.'],
['brauch','brauchen + zu','B1','nicht / nur brauchen + zu + mastar, nicht müssen anlamına gelir.'],
['ohnezu','ohne … zu · (an)statt … zu','B1','Özne aynıysa ohne … zu yapmadan, (an)statt … zu yapacak yerde demektir.'],
['indem','Modalsätze (indem · dadurch, dass)','B2','Bir işin hangi yolla yapıldığı indem ya da dadurch, dass yan cümlesiyle söylenir; fiil sonda durur.'],
['passers','Passiversatz · Zustandspassiv','B2','Edilgen anlam sein + zu + mastar, sich lassen + mastar, -bar ve man ile de verilir; sein + Partizip II sonucu anlatır.'],
['advers','Adversative Konnektoren (während · dagegen · jedoch)','B2','İki durum während yan cümlesiyle ya da dagegen, jedoch, hingegen zarflarıyla karşılaştırılır.'],
['alsob','Irreale Vergleichssätze (als ob)','B2','als ob / als wenn ile kurulan gerçek dışı karşılaştırmada Konjunktiv II gelir ve fiil sonda durur.'],
['partik','Modalpartikeln (doch · ja · mal · denn)','B2','Vurgusuz küçük sözler cümlenin tonunu değiştirir: denn soruda ilgi, mal emirde yumuşatma, doch itiraz ya da hatırlatma.'],
['nadjp','Nomen und Adjektive mit Präposition','B2','İsim ve sıfatlar da sabit edat ister: Angst vor + Dativ, Interesse an + Dativ, stolz auf + Akkusativ.'],
['tekamolo','Angaben im Mittelfeld (te-ka-mo-lo)','B2','Cümle ortasında zarfların olağan sırası zaman, neden, tarz, yerdir.'],
['futur2','Futur II','B2','werden + Partizip II + haben / sein gelecekte bitmiş olacak işi ya da geçmişle ilgili tahmini anlatır.'],
['submod','Subjektive Modalverben','C1','Modal fiil konuşanın tahminini ya da başkasının iddiasını da bildirir: Er muss krank sein; Er soll reich sein.'],
['partatt','Erweitertes Partizipialattribut','C1','İsmin önündeki genişletilmiş Partizip öbeği bir Relativsatz’ın yerini tutar: die gestern gelieferte Ware.']]};
function grTopicsAll(l){return[...grTopics(l),...(GR_PLAN[l]||[]).map(([id,name,lv,rule])=>({id,name,lv,rule,plan:1}))]}
function gramLang(){let l='';try{const s=lessonWordStudy;if(s&&s.lesson)l=s.lesson.l;else l=dkParse(studyDeck).lg}catch(_){}return GR[l]?l:lang()}
function grSt(l){const g=D.gram=D.gram||{},s=g[l]=g[l]||{};s.t=s.t||{};s.q=s.q||{};s.off=s.off||{};return s}
function grLv(l,tp){return(grSt(l).t[tp]||{}).lv||1}
/* v1077 (kılavuz G15; Pilot 27.12: "bütün seviyeler için olsun; zorluğu seviyeme göre ayarla; alt seviyelerden birkaç soru sor, hata varsa o seviyedeki boşluğu doldur"). Her konunun bir CEFR basamağı vardır; seviye cevaplardan kestirilir (grEst), isteyen çalışma ayarlarından sabitler (D.gram[dil].ul). */
const GR_CEFR=['A1','A2','B1','B2','C1','C2'],GR_LV={de:{poss:'A1',art:'A1',konj:'A1',wo:'A1',modalv:'A1',trenn:'A1',neg:'A1',pron:'A1',kasus:'A2',perf:'A2',konn:'A2',adj:'A2',konj2:'B1',dpass:'B1',gen:'B1',konj2v:'B2',konsek:'B2',relwas:'B2'},en:{pron:'A1',quest:'A1',pres:'A1',art:'A1',prep:'A1',agr:'A1',modal:'A2',comp:'A2',quant:'A2',would:'B1',tense:'B1',pass:'B1',ger:'B1',link:'B1',rel:'B1',rep:'B1',cond:'B1',part:'B2',caus:'B2',subj:'B2'}};
function grTpLv(l,tp){let v=(GR_LV[l]||{})[tp];if(!v){const p=(GR_PLAN[l]||[]).find(r=>r[0]===tp);v=p&&p[2]}const i=GR_CEFR.indexOf(v);return i<0?2:i}
/* v1081 (Pilot 27.12: "kullanıcının seviyesini gizliden tespit et"): elle seçim yoksa seviye cevaplardan kestirilir. S.est 0 (A1) – 4 (C1) arası; A2 ile B1 arasından başlar. Kolay soruda yanlış çok düşürür, zor soruda doğru çok yükseltir; dört seçenekte şansla bilme payı %25 sayılır. İlk cevaplarda hızlı, sonra yavaş değişir. Ekranda gösterilmez. */
function grUL(l){const S=grSt(l),i=GR_CEFR.indexOf(S.ul);return i>=0?i:Math.round(S.est??1.5)}
function grEst(l,x,ok){const S=grSt(l),e=S.est??1.5,n=S.en||0,d=grTpLv(l,x.tp)+(!x.les&&grHard(l,x)?.5:0),p=.25+.75/(1+Math.exp(-1.5*(e-d)));S.est=Math.max(0,Math.min(4,e+Math.max(.15,.6/(1+n/10))*((ok?1:0)-p)));S.en=n+1}
function grGaps(l){const S=grSt(l);return grTopicsAll(l).filter(t=>(S.t[t.id]||{}).gap)}
function grSetUL(v){const l=gramLang(),S=grSt(l);if(GR_CEFR.includes(v))S.ul=v;else delete S.ul;soChanged('gram')}
/* v1081 (Pilot 27.12: "üst seviyede olsa da basic hatalar yapabilir; özellikle basic zor soruları da sor"): temel (A1–A2) konuların tuzaklı soruları (sıra numarası). Elle seçildi; yoklamada önce bunlar gelir. */
const GR_HARD={en:{pron:[3,9,12,16,17,19,21,22],quest:[11,14,17,18,22,24,27,28],pres:[6,12,16,17,21,25,28,29],art:[8,11,12,18,22,23,28,29],prep:[4,12,13,22,23,25,27,29],agr:[5,9,11,12,19,22,24,28],modal:[6,11,14,16,17,18,22,23],comp:[9,10,14,18,19,21,26,27],quant:[7,8,12,16,21,22,24,25]},de:{poss:[5,11,16,18,19,21,25,27],art:[2,9,13,16,17,20,21,27],konj:[8,10,11,12,21,22,25,28],wo:[4,13,14,16,19,20,24,27],modalv:[6,8,19,20,21,23,25,28],trenn:[10,12,13,15,18,20,24,27],neg:[1,11,12,17,19,24,25,29],pron:[2,5,10,12,16,17,19,24],kasus:[4,8,9,11,17,19,26,29],perf:[5,7,8,18,20,21,22,27],konn:[6,8,18,20,21,23,26,28],adj:[8,11,14,16,23,24,25,29]}};
function grHard(l,x){const h=(GR_HARD[l]||{})[x.tp];return!!h&&h.includes(+String(x.id).split(':')[1])}
/* Yoklama: üç AYRI alt seviye konusu. Bir seviyede boşluk varsa ikisi o seviyenin öteki konularından; kalanı en az sorulmuş konudan (t.n), böylece zamanla bütün temel konular yoklanır. Soru: önce eski yanlış, sonra sorulmamış tuzaklı, sonra sorulmamış, sonra bilinen. */
function grProbe(l,G,gapLv,n){const S=grSt(l),B=grBank(l),nn=t=>(S.t[t.id]||{}).n||0,by=A=>mix(A).sort((a,b)=>nn(a)-nn(b)),near=by(G.filter(t=>gapLv.has(grTpLv(l,t.id)))).slice(0,2),rk=x=>{const v=S.q[x.id];return v===0?0:v===undefined?(grHard(l,x)?1:2):2+v};
 return[...near,...by(G.filter(t=>!near.includes(t)))].slice(0,n).map(t=>mix(B.filter(x=>x.tp===t.id)).sort((a,b)=>rk(a)-rk(b))[0]).filter(Boolean)}
/* Gizli yerleştirme (Pilot 27.12: "yeni kullanıcıya depodan aynı mantıkla sor, otomatik ayarla"): dilde henüz 10 gramer cevabı yoksa ve seviye sabitlenmemişse tur kolaydan zora A1 4 · A2 3 · B1 3 ayrı konudan kurulur. İlk cevaplar kötüyse kalan zor sorular tur içinde kolaylaştırılır (grEase). */
function grPlace(l){const S=grSt(l),B=grBank(l),T=mix(grTopics(l).filter(t=>!S.off[t.id])),out=[];[4,3,3].forEach((n,v)=>{for(const t of T.filter(t=>grTpLv(l,t.id)===v).slice(0,n)){const it=mix(B.filter(x=>x.tp===t.id&&S.q[x.id]===undefined&&!grHard(l,x)))[0];if(it)out.push(it)}});return out.length>=GR_N?out:[]}
function grEase(l){const S=grSt(l);if(S.ul||(S.en||0)>12||!q.list)return;const m=Math.round(S.est)+1,used=new Set(q.list.map(x=>x.id));for(let i=q.i+1;i<q.list.length;i++){const x=q.list[i];if(x.les||grTpLv(l,x.tp)<=m)continue;const y=mix(grBank(l).filter(z=>!S.off[z.tp]&&grTpLv(l,z.tp)<=Math.max(0,m-1)&&!used.has(z.id)&&!grHard(l,z)))[0];if(y){used.add(y.id);q.list[i]=y}}}
/* Seviyeli tur (10 soru): boşluk bulunan konulardan en çok 4, alt seviyelerden 3 yoklama, bir üst seviyeden 1, kalanı kullanıcının seviyesi ve bir altı. O seviyede depo konusu yoksa en yakın alt seviye alınır. */
function grPickLv(l,u){const S=grSt(l),B=grBank(l),T=grTopics(l).filter(t=>!S.off[t.id]),lv=t=>grTpLv(l,t.id),rank=x=>{const v=S.q[x.id];return v===0?0:v===undefined?1:1+v},used=new Set(),out=[];
 const take=(G,n)=>{G=G.slice();for(let k=0;k<n&&G.length&&out.length<GR_N;){const W=G.map(t=>5-grLv(l,t.id)),sum=W.reduce((a,b)=>a+b,0);let r=Math.random()*sum,i=0;while(i<G.length-1&&(r-=W[i])>=0)i++;const it=mix(B.filter(x=>x.tp===G[i].id&&!used.has(x))).sort((a,b)=>rank(a)-rank(b))[0];if(it){used.add(it);out.push(it);k++}else G.splice(i,1)}};
 const gap=T.filter(t=>(S.t[t.id]||{}).gap),rest=T.filter(t=>!gap.includes(t));let cur=rest.filter(t=>lv(t)<=u&&lv(t)>=u-1);
 if(!cur.length&&rest.length){const lo=rest.filter(t=>lv(t)<u),P=lo.length?lo:rest,m=lo.length?Math.max(...P.map(lv)):Math.min(...P.map(lv));cur=P.filter(t=>lv(t)===m)}
 const low=rest.filter(t=>!cur.includes(t)&&lv(t)<u),up=rest.filter(t=>!cur.includes(t)&&lv(t)===u+1);
 take(gap,Math.min(4,gap.length*2));for(const it of grProbe(l,low,new Set(gap.map(lv)),3)){used.add(it);out.push(it)}take(up,1);take(cur,GR_N);take(T,GR_N);return mix(out).slice(0,GR_N)}
function grPick(l){const S=grSt(l);/* v1205 (M17): ana sayfadaki plandan zayıf konuya dokununca tur o konuyla başlar */const F=window.__grFocus;window.__grFocus=null;if(F&&F.l===l){const B=grBank(l).filter(x=>x.tp===F.tp);if(B.length)return mix(B).slice(0,GR_N)}if(!S.ul&&(S.en||0)<10){const P=grPlace(l);if(P.length)return P}return grPickLv(l,grUL(l))}
function gramPlay(p){const l=gramLang();if(!GR[l]){p.innerHTML=`<div class="box">Gramer soruları şimdilik İngilizce ve Almanca için hazır. ${esc(LNAME[l]||l)} sonra eklenecek.</div>`;return}
 /* v1022: dersin hazırlanmış soruları belleğe alınmamışsa önce alınır (bir kez); gelince tur baştan kurulur */try{const s=lessonWordStudy,x=s&&s.lesson&&!s.dict&&s.lesson.l===l?s.lesson:null;if(x&&window.lxGramDepo&&lxGramDepo.have(x)===null){lxGramDepo.note(x);lxGramDepo.warm(x).then(r=>{if(r&&r.length&&q&&q.sm==='gram'&&q.i===0&&!q.done&&tab==='study'&&mode==='gram'){q=null;draw()}})}}catch(_){}
 if(!q||q.sm!=='gram'||q.gr!==l)q={sm:'gram',gr:l,list:grLessonPick(l)||grPick(l),i:0,ok:0,bad:0,res:{}};
 if(q.i>=q.list.length)return grEnd(p);const x=q.list[q.i];if(q.cur!==x){q.cur=x;q.done=false;q.opt=mix([x.ans,...x.opts])}
 /* v1029 (G12): İngilizce soruda Almanca terim "artikel" yazmaz */const lab=o=>o===GR_NONE?(l==='de'?'— (Artikel yok)':'— (boş bırakılır)'):esc(o);
 p.innerHTML=smShell(`<small>${q.i+1} / ${q.list.length}</small><b class="gr-tp"><span class="lvc l${grLv(l,x.tp)}">${grLv(l,x.tp)}</span>${esc(x.name)}</b><button type="button" class="gr-spk" id="grSpk" onclick="gramSay()" aria-label="Cümleyi dinle" title="Dinle">${lxIcon('speaker','solo')}</button>`,`<div class="sm-sent">${esc(x.pre)}<span class="gr-nb"><span class="sm-gap" id="gap" style="--n:${Math.max(3,Math.min(22,x.ans.length))/* v1014: uzun cevapta (have you been learning) boşluk baştan o kadar geniş; cevap yazılınca satır kaymaz */}" aria-label="boşluk">&nbsp;</span>${/* boşluktan sonraki nokta tek başına alt satıra düşmesin */esc((x.post.match(/^[.,;:!?…]+/)||[''])[0])}</span>${esc(x.post.replace(/^[.,;:!?…]+/,''))}</div><div class="gr-exp" id="grx" aria-live="polite"><div class="gr-tip">${lxIcon('bulb','lx-bulb')}<b>${grGl(esc(x.ex),l)}</b></div>${x.tr?`<small>${esc(x.tr)}</small>`:''}</div>`,q.opt.map((o,j)=>`<button type="button" class="sm-opt" onclick="gramAns(${j})">${lab(o)}</button>`).join('')+`<button type="button" class="gr-skip" onclick="gramAns(-1)">Bilmiyorum</button><div id="sf"></div>`);/* v1051: sonuç alanının boyu önceden ölçülür, alt alan baştan o kadar yer tutar */const room=()=>{const f=document.querySelector('#p .sm-foot'),s=$('#sf');if(!f||!s)return;f.style.minHeight='';const h0=f.offsetHeight,bs=[...f.querySelectorAll('.sm-opt,.gr-skip')];bs.forEach(b=>b.hidden=true);s.innerHTML=grResHtml(x,l,-1);const h1=f.offsetHeight;s.innerHTML='';bs.forEach(b=>b.hidden=false);f.style.minHeight=Math.max(h0,h1)+'px'};room();lFit();/* sıkışık yerleşim seçildiyse yer o yerleşimle ölçülür ve sınıf kalır; yeniden lFit çağrılınca sınıf düşüyor, cevaptan sonra geri gelip cümleyi oynatıyordu. Hâlâ sığmıyorsa bir basamak daha sıkışık (fit2) */if(p.classList.contains('fit1')){room();if(p.scrollHeight-p.clientHeight>0){p.classList.add('fit2');room()}}}
// v1051 (Pilot 27.12, kılavuz G10): cevaptan sonra seçenekler küçük düğme olarak yan yana; dokunulan seçeneğin nedeni altındaki kutuda yazar. Kutuların hepsi üst üste durur (en uzunu kadar yer), düğmeler ve Devam oynamaz
// v1167 (G16): "meinem" dar düğmede ikiye bölünüyordu. Yan yana sütun sayısı yazının gerçek genişliğine bakar: sığmıyorsa ikişerli dizilir, kelime hiç bölünmez
let _grCv=null;function grCols(n,mx){const d=n===3?3:4;try{const P=document.getElementById('p'),ps=P&&getComputedStyle(P),w=P?P.clientWidth-parseFloat(ps.paddingLeft||0)-parseFloat(ps.paddingRight||0):0;if(!w||typeof q==='undefined'||!q||!q.opt)return n===3?3:mx<=8?4:2;const c=(_grCv=_grCv||document.createElement('canvas').getContext('2d'));c.font='700 15px '+(getComputedStyle(document.body).fontFamily||'sans-serif');const t=Math.max(...q.opt.map(o=>c.measureText(o===GR_NONE?'—':o).width))+1,col=k=>(w-20-(k-1)*8)/k-3-6-3-14-2;return t<=col(d)?d:t<=col(2)||n!==3?2:3}catch(_){return n===3?3:mx<=8?4:2}}
/* v1177 (G17): terimlere Türkçe karşılığı (gramerogret.js) */
function grGl(h,l){return window.lxGrGloss?lxGrGloss(h,l):h}
function grResHtml(x,l,j){const nm=o=>o===GR_NONE?(l==='de'?'artikelsiz':'boş'):esc(o),ok=j>=0&&q.opt[j]===x.ans,up=t=>t.charAt(0).toLocaleUpperCase('tr')+t.slice(1),mx=Math.max(...q.opt.map(o=>o.length)),n=q.opt.length,sel=j>=0&&!ok?j:-1;
 const why=o=>o===x.ans?x.ex:up(grWhy(x,o)||'Kural: '+x.ex);
 return`<div class="gr-ansb"><div class="gr-chips n${grCols(n,mx)}" role="group" aria-label="Seçenekler ve nedenleri">${q.opt.map((o,i)=>`<button type="button" class="gr-chip ${o===x.ans?'ok':'no'}${i===sel?' sel mine':''}" data-i="${i}" aria-pressed="${i===sel}" onclick="grWhySel(${i})"><i aria-hidden="true">${o===x.ans?'✓':i===sel?'✕':'?'}</i><span>${o===GR_NONE?'—':esc(o)}</span></button>`).join('')}</div><div class="gr-whys" aria-live="polite"><div class="gr-why ${ok?'ok':'tip'}${sel<0?' shw':''}" data-i="-1"><b>${ok?'✓ Doğru!':'Doğrusu: '+nm(x.ans)}</b><span>Ötekiler neden olmaz? Dokun, gör.</span></div>${q.opt.map((o,i)=>`<div class="gr-why ${o===x.ans?'ok':'no'}${i===sel?' shw':''}" data-i="${i}"><b>${o===x.ans?`Neden “${nm(o)}”?`:`Neden “${nm(o)}” değil?`}</b><span>${grGl(esc(why(o)),l)}</span></div>`).join('')}</div>${window.lxGrLearnBtn?lxGrLearnBtn(x,l,j>=0?q.opt[j]:''):''}</div><button type="button" class="known gr-next lx-devam" onclick="smNext()">Devam</button>`}
function grWhySel(i){if(!q||q.sm!=='gram'||!q.done)return;q.hold=q.i;/* neden okunurken tur kendiliğinden geçmez */document.querySelectorAll('#sf .gr-chip').forEach(b=>{const on=+b.dataset.i===i;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',String(on))});document.querySelectorAll('#sf .gr-why').forEach(b=>b.classList.toggle('shw',+b.dataset.i===i))}
function gramAns(j){if(!q||q.sm!=='gram'||q.done)return;const x=q.cur,l=q.gr,S=grSt(l),ok=j>=0&&q.opt[j]===x.ans,keep=q;q.done=true;
 try{window.lxCoach?.mark(l+':gram:'+x.tp,ok)}catch(_){}
 const g=$('#gap');if(g){g.textContent=x.ans;g.className='sm-gap '+(ok?'ok':'bad')}
 document.querySelectorAll('#p .sm-opt').forEach(b=>{b.hidden=true;b.disabled=true});const sk=document.querySelector('#p .gr-skip');if(sk)sk.hidden=true;
 /* v1025 (G10): yanlış seçilince önce seçtiğinin neden olmadığı, sonra doğrusunun kuralı */document.getElementById('p').querySelector('.sm').classList.add('ansd');
 // seviye: 4 doğru üst üste → +1; 2 yanlış üst üste → −1
 /* v1206: haftalık özet için gün kaydı (coin vermez) */if(typeof logAct==='function'){logAct('ga',1,l);if(ok)logAct('gc',1,l)}const T=S.t[x.tp]=S.t[x.tp]||{lv:1,c:0};if(ok){if(x.les)try{const s=lessonWordStudy,id=(s&&s.lesson&&s.lesson.id||'')+x.id,Q=S.lq=S.lq||{};Q[id]=(Q[id]||0)+1;const ks=Object.keys(Q);if(ks.length>400)delete Q[ks[0]]}catch(_){}T.c=Math.max(T.c,0)+1;if(T.c>=4){if(T.lv<4&&typeof logAct==='function')logAct('gu',1,l);T.lv=Math.min(4,T.lv+1);T.c=0}if(!x.les)S.q[x.id]=(S.q[x.id]||0)+1;q.ok++}else{T.c=Math.min(T.c,0)-1;if(T.c<=-2){T.lv=Math.max(1,T.lv-1);T.c=0}if(!x.les)S.q[x.id]=0;q.bad++;
  // aynı kural başka bir cümleyle iki soru sonra yeniden gelir
  const more=mix(grBank(l).filter(y=>y.tp===x.tp&&!q.list.includes(y)))[0];if(more&&q.list.length<GR_N+4)q.list.splice(Math.min(q.list.length,q.i+3),0,more)}
 /* v1077 (G15): seviyenin altındaki konuda yanlış = boşluk; o konu sonraki turlarda öne alınır, dört doğru üst üste boşluğu kapatır */{const U=grUL(l),tp=String(x.tp||'');if(U>=0&&!tp.startsWith('L-')){if(!ok&&(grTpLv(l,tp)<U||grTpLv(l,tp)===U&&T.c===0/* kendi seviyesinde iki yanlış üst üste */)){if(!T.gap)(q.gapNew=q.gapNew||[]).push(tp);T.gap=1;T.g=0}else if(ok&&T.gap){T.g=(T.g||0)+1;if(T.g>=4){delete T.gap;delete T.g}}else if(!ok&&T.gap)T.g=0;grEst(l,x,ok);if(!ok)grEase(l)}}
 T.n=(T.n||0)+1;try{const d=dkey();S.dn=(S.dd===d?S.dn||0:0)+1;S.dd=d}catch(_){}/* v1205: planda gramer bugün yapıldı */ /* v1081: konu kaç kez soruldu (yoklama sırası) */
 const R=q.res[x.tp]=q.res[x.tp]||[0,0];R[ok?0:1]++;save();
 $('#sf').innerHTML=grResHtml(x,l,j);/* sıkışık yerleşimle ölçüldüyse öyle kalır: yoksa cümle 2–3 px oynuyordu */if(!$('#p').classList.contains('fit1'))lFit();
 /* v1167 (G16): kilit kelime sağ üstte balonda */try{if(window.lxGrBalon)lxGrBalon(x,l)}catch(_){}
 if(so().gsnd!==false)gramSay();
 if(ok)smAuto(keep,x.pre+x.ans+x.post+x.ex+x.tr)}
// v1025 (Pilot 26.12: "cümle otomatik okunuyor, seçenekli olmalı"): Çalışma ayarları › Cümleyi otomatik oku (so().gsnd). Kapalıyken cevaptan sonra üstteki hoparlörle dinlenir
function gramSay(){try{const x=q&&q.sm==='gram'&&q.done&&q.cur;if(x)speak((x.pre+(x.ans===GR_NONE?'':x.ans)+x.post).replace(/\s+/g,' '),q.gr)}catch(_){}}
function grEnd(p){const l=q.gr,n=q.ok+q.bad;/* v1263 (M23): plan satırı tur bitince biter */try{const S=grSt(l),d=dkey();if(n&&S.df!==d){S.df=d;save()}}catch(_){}const pc=n?Math.round(100*q.ok/n):0;p.innerHTML=smShell('<small>Gramer</small>',`<div class="sm-big">%${pc}</div><div>${q.ok} doğru · ${q.bad} yanlış</div><div class="gr-res">${[...grTopicsAll(l),...Object.keys(GRL).map(k=>({id:'L-'+k,name:GRL[k][0]}))].filter(t=>q.res[t.id]).map(t=>`<div><span class="lvc l${grLv(l,t.id)}">${grLv(l,t.id)}</span><b>${esc(t.name)}</b><small>${q.res[t.id][0]} doğru · ${q.res[t.id][1]} yanlış</small></div>`).join('')}</div>${(q.gapNew||[]).length?`<p class="gr-note gr-gap">Zayıf konu bulundu: ${q.gapNew.map(tp=>esc((grTopicsAll(l).find(t=>t.id===tp)||{}).name||tp)).join(', ')}. Sonraki turlarda bu konulardan daha çok soru gelir.</p>`:''}`,'<button type="button" class="known" onclick="q=null;draw()">↺ Yeni tur</button>')}
// Çark menüsü: konular (aç/kapa) ve seviyeleri
function grSoHtml(){const l=gramLang(),S=grSt(l);if(!GR[l])return'';const U=grUL(l),G=grGaps(l);return`<label class="gr-ul"><span><b>Seviyem · ${esc(LNAME[l]||l)}</b><small>Otomatikte sorular cevaplarına göre ayarlanır; istersen seviyeyi sabitle. Her seviyeden yoklama sorusu gelir, zayıf konu öne alınır</small></span><select aria-label="Seviyem" onchange="grSetUL(this.value)"><option value="">Otomatik</option>${GR_CEFR.map((c,i)=>`<option value="${c}" ${i===U?'selected':''}>${c}</option>`).join('')}</select></label>${G.length?`<p class="gr-note gr-gap">Zayıf bulunan konular: ${G.map(t=>esc(t.name)).join(', ')}</p>`:''}<div class="sorow so-qtypes gr-so" role="group" aria-label="Gramer konuları"><span class="so-qlabel">Konular · ${esc(LNAME[l]||l)}</span>${grTopics(l).map(t=>`<label><input type="checkbox" data-t="${t.id}" ${S.off[t.id]?'':'checked'} onchange="grTopicSet(this)"> ${esc(t.name)} <small class="gr-cefr">${GR_CEFR[grTpLv(l,t.id)]}</small> <span class="lvc l${grLv(l,t.id)}">${grLv(l,t.id)}</span></label>`).join('')}</div><p class="gr-note">Dört doğru üst üste konunun seviyesini yükseltir. Zayıf konudan daha çok soru gelir.</p>${grDataHtml(l)}<label class="so-audio"><input type="checkbox" ${so().gsnd!==false?'checked':''} onchange="so().gsnd=this.checked;save()"><span>${lxIcon('speaker','solo')}</span><span><b>Cümleyi otomatik oku</b><small>Soru bitince cümleyi seslendirir; yalnız Gramer için</small></span></label>`}
/* v1038 (kılavuz G14): gramer verileri. Hazırlanan derslerde hangi konudan kaç soru yazıldı, depoda sorusu olmayan başlıklar, listede hiç olmayan yapılar (görev bildirir) */
function grDataHtml(l){try{if(!window.lxGramDepo||!lxGramDepo.stats)return'';const s=lxGramDepo.stats(l),A=grTopicsAll(l),pl=A.filter(t=>t.plan).length,row=t=>{const c=s.tp[t.id];return c?`<li><b>${esc(t.name)}</b>${t.plan?' <i>depoda yok</i>':''} <small>${c[0]} ders · ${c[1]} soru</small></li>`:''},R=A.map(row).join(''),no=A.filter(t=>!s.tp[t.id]).length;
 return`<details class="gr-data"><summary>Gramer verileri</summary><p>${A.length} konu başlığı: ${A.length-pl} tanesinin depoda sorusu var, ${pl} tanesi şimdilik yalnız dersin cümlesinden sorulur.</p><p>Hazırlanan ders: ${s.les} · hazır soru: ${s.q}${s.les?` · derslerde henüz görülmeyen başlık: ${no}`:''}</p>${R?`<ul>${R}</ul>`:''}${s.x.length?`<p><b>Listede olmayan yapılar</b> (eklenecek):</p><ul>${s.x.map(z=>`<li>${esc(z.n)} <small>${z.c} ders</small></li>`).join('')}</ul>`:''}</details>`}catch(_){return''}}
function grTopicSet(el){const l=gramLang(),S=grSt(l);if(el.checked)delete S.off[el.dataset.t];else S.off[el.dataset.t]=1;if(grTopics(l).every(t=>S.off[t.id])){delete S.off[el.dataset.t];el.checked=true;toast('En az bir konu açık olmalı.');return}soChanged('gram')}

// v1008 (Pilot 26.12: "dersten gramer çalışırken dersin içinde kullanılan yapılar sorulsun, basit genel sorular değil"; kılavuz G5, G2'yi dersten çalışma için değiştirir).
// DERSTEN çalışırken sorular dersin KENDİ cümlelerinden kurulur. Yapay zekâ yok: yalnız cevabı metinde yazan ve yanlış seçenekleri HER bağlamda yanlış olan kalıplar (tek doğru cevap, G2'nin özü korunur).
// İngilizce: edilgen / 3. hâl (was killed), özne–yardımcı fiil uyumu (was/were, has/have), edattan sonra -ing, who/which, a/an. Almanca: cümledeki artikel, fiil uyumu. Fiilin yalın hâli yalnız sözlükte varsa kullanılır (uydurma kelime çıkmaz).
const GRL={pas:['Edilgen · 3. hâl','be / have + fiilin 3. hâli: edilgen ya da tamamlanmış yapı (was killed, has been used).'],agr:['Özne · yardımcı fiil','Yardımcı fiil özneye uyar: tekilde was / is / has, çoğulda were / are / have.'],ing:['Edattan sonra -ing','Edattan (for, after, by, without…) sonra gelen fiil -ing alır.'],rel:['who · which','İnsanı anlatan yan cümle who ile, nesneyi ya da olayı anlatan which ile başlar.'],an:['a · an','Sesli harf sesiyle başlayan kelimeden önce an, ötekilerden önce a gelir.'],dart:['Artikel (cümlede)','Artikel, ismin cinsine ve cümledeki hâline göre değişir: Nominativ (yalın), Akkusativ (-i), Dativ (-e), Genitiv (-in).'],dagr:['Fiil uyumu','Çekimli fiil özneye uyar: tekilde ist / hat / wird, çoğulda sind / haben / werden.'],
 /* v1016 (Pilot 26.12: "derste bu grameri ilgilendiren yapılar varsa dersten sorsun"): depodaki yeni konuların dersteki karşılıkları */
 mod:['Modals · have + 3. hâl','should / must / could / might + have + fiilin 3. hâli: geçmişe dönük tahmin ya da pişmanlık.'],inf:['to + fiil','want, decide, hope, agree, plan, promise, refuse gibi fiillerden sonra to + yalın fiil gelir.'],link:['Bağlaçlar','although / because / while + cümle; despite / because of / during + isim gelir.'],
 dperf:['Perfekt · haben / sein','Yer değiştirme ve durum değişimi bildiren fiiller sein, ötekiler haben alır.'],dkonn:['Bağlaçlar','weil, dass, ob, obwohl, damit fiili sona atar; denn sırayı değiştirmez; deshalb ve trotzdem’den hemen sonra fiil gelir.'],dkas:['Dativ / Akkusativ','mit, aus, bei, nach, von, zu, seit Dativ ister; für, ohne, durch, gegen, um Akkusativ ister.']};
const GRL_MOD=new Set("should must could might would may shouldn't couldn't wouldn't mightn't can't cannot needn't".split(' ')),GRL_TOV=new Set('want wants wanted decide decides decided hope hopes hoped agree agrees agreed plan plans planned promise promises promised refuse refuses refused manage manages managed fail fails failed expect expects expected threaten threatens threatened offer offers offered aim aims aimed attempt attempts attempted vow vows vowed'.split(' ')),
 GRL_LINK={although:['despite','in spite of','because of'],despite:['although','even though','because'],during:['while','although','because'],while:['during','despite','because of'],however:['although','despite','because']},
 GRL_DPF={hat:['ist','haben','sind'],ist:['hat','sind','haben'],habe:['bin','hat','haben'],bin:['habe','ist','sind'],haben:['sind','hat','hast'],sind:['haben','ist','bist'],hast:['bist','hat','haben'],bist:['hast','ist','sind'],habt:['seid','haben','hat'],seid:['habt','sind','ist']},GRL_SEIN=new Set('gegangen gekommen gefahren geblieben gewesen geworden passiert angekommen aufgestanden geflogen gelaufen eingeschlafen gestorben gereist gewandert zurückgekommen mitgekommen abgefahren eingestiegen ausgestiegen umgezogen aufgewacht geschwommen gesprungen gestiegen gerannt geschehen gelungen losgegangen weggegangen ausgegangen zurückgekehrt vorbeigekommen'.split(' ')),
 GRL_DKONN={weil:['denn','deshalb','trotzdem'],dass:['denn','deshalb','trotzdem'],ob:['denn','deshalb','trotzdem'],obwohl:['trotzdem','deshalb','denn'],damit:['denn','deshalb','um'],denn:['weil','dass','obwohl'],deshalb:['weil','dass','obwohl'],trotzdem:['obwohl','weil','dass']},
 GRL_PDAT=new Set('mit aus bei nach von zu seit'.split(' ')),GRL_PAKK=new Set('für ohne durch gegen um'.split(' ')),GRL_KDAT={dem:['den','der','das'],der:['die','den','das'],den:['die','der','das'],einem:['einen','ein','eine'],einer:['eine','einen','ein']},GRL_KAKK={den:['dem','der','das'],die:['der','dem','des'],das:['dem','den','der'],einen:['einem','ein','einer'],eine:['einer','einem','einen'],ein:['einem','einen','einer']};
/* son harfin ikilenip ikilenmeyeceği belli olmayan çok heceli fiilde (forget) boş döner: uydurma biçim seçenek olmaz */const GRL_P2=new Set('in an auf über unter vor hinter neben zwischen'.split(' ')),GRL_DX={den:['die','dem'],die:['den','das'],das:['die'],dem:['den'],der:['des'],des:['der']};
const grlIng=b=>/ie$/.test(b)?b.slice(0,-2)+'ying':/[^aeiou]e$/.test(b)?b.slice(0,-1)+'ing':/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(b)?b+b.slice(-1)+'ing':/[^aeiou][aeiou][^aeiouwxy]$/.test(b)?'':b+'ing';
// v1025 (G11, dördüncü seçenek): geçmiş zaman biçimi. pp=1: Partizip'ten farklı 2. hâl (gave); yoksa boş (kural belirsizse uydurma yapılmaz)
const _grlP={};const grlPast=(b,pp)=>{if(!_grlP.m){_grlP.m={};for(const k in IRR_EN)(_grlP.m[IRR_EN[k]]=_grlP.m[IRR_EN[k]]||[]).push(k)}const L=(_grlP.m[b]||[]).filter(k=>k!==b);if(L.length)return L[0];if(pp||/^(let|set|cut|hit|hurt|quit|shut|split|spread|put|cost|burst|bet|read|creep|cling|fling|leap|lean|spell|spill|spit|swell|tread|wring|grind|breed|cast|forecast|broadcast|upset|rid|shed|thrust)$/.test(b))return'';/* kuralsız fiilde uydurma -ed çıkmaz */return/e$/.test(b)?b+'d':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ied':(g=>g?g.slice(0,-3)+'ed':'')(grlIng(b))};
const grlSie=(p,nx)=>p==='sie'||nx.toLowerCase()==='sie';/* Sie hat / Sie haben, Sie ist / Sie sind: ikisi de doğru olabilir, sorulmaz */
function grlVerb(l,t){try{const w=D.words[l+':'+t];return!!(w&&w.s!=3&&/verb|fiil/i.test(String(w.pos||'')))}catch(_){return false}}
const GRL_BE=new Set('am is are was were be been being'.split(' ')),GRL_HV=new Set('has have had'.split(' ')),GRL_ADV=new Set('not also already never still just been being now reportedly'.split(' ')),GRL_BASE=new Set("to not n't will would can could may might must should shall did does do".split(' ')),GRL_PREP=new Set('for after before by without of from despite while on in'.split(' ')),GRL_NOING=new Set('morning evening building meeting feeling thing nothing something anything everything during spring string ceiling wedding king ring wing sing bring'.split(' ')),
 GRL_AGR={was:['were','been','be'],were:['was','been','be'],is:['are','been','be'],are:['is','been','be'],has:['have','having','be'],have:['has','having','be']},
 GRL_DE={def:['der','die','das','den','dem','des'],ind:['ein','eine','einen','einem','einer','eines']},GRL_DAGR={ist:['sind','sein','seid'],sind:['ist','bin','bist'],hat:['haben','hast','habt'],wird:['werden','wirst','werdet'],wurde:['wurden','wurdest','wurdet'],wurden:['wurde','wurdest','wurdet']};
function grlBase(l,t){try{for(const c of lemmaCands(t,l)){const w=D.words[l+':'+c];if(w&&w.s!=3&&!/\s/.test(c)&&c.length>=3)return c}}catch(_){}return''}
const grlS=b=>/(s|x|z|ch|sh|o)$/.test(b)?b+'es':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ies':b+'s';
const GRL_TOPIC={pas:'pass',mod:'modal',inf:'ger',ing:'ger',link:'link',rel:'rel',an:'art',dperf:'perf',dkonn:'konn',dkas:'kasus',dart:'art',dagr:'konj'};
/* v1037 (Pilot 27.12: "eklediğin konular okuduğum derslerin içinde olunca ders bitiminde sor"; kılavuz G13): kalıbı olmayan depo konularının derste geçip geçmediği. Yalnız SIRAYI etkiler (derste görülen konu öne alınır); soru kurmaz */
const GRL_SEEN={en:{comp:/\bthan\b|\bthe (most|least|best|worst)\b|\bas \w+ as\b|\b\w{3,}est\b/i,quant:/\b(some|any|much|many|few|little|enough|both|neither|each|every|most of|a lot of)\b/i,prep:/\b(at night|in the (morning|afternoon|evening)|on (Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|interested in|afraid of|depend\w* on|married to|arrived? at|since|until|by (bus|car|train)|thank you for|forward to|different from|responsible for|based on|insist\w* on|belong\w* to|agree\w* with)\b/i},
 de:{modalv:/(^|[^\p{L}])(kann|kannst|können|könnt|muss|musst|müssen|müsst|will|willst|wollen|wollt|darf|darfst|dürfen|soll|sollst|sollen|sollt|möchte|möchtest|möchten|konnte|konnten|musste|mussten|wollte|wollten)(?![\p{L}])/iu,neg:/(^|[^\p{L}])(nicht|kein|keine|keinen|keinem|keiner)(?![\p{L}])/iu,trenn:/\s(an|auf|aus|ein|mit|ab|zu|zurück|um|vor|fern|los|weg)\s*[.!?,;]|(^|[^\p{L}])(an|auf|aus|ein|mit|ab|zurück|um|vor|weg)(ge|zu)\p{Ll}{3,}/iu}};
function grSeen(x){try{const R=GRL_SEEN[x.l];if(!R)return[];const t=(x.cues||[]).length?x.cues.map(q=>String(q&&q.t||'')).join(' '):String(x.t||'');return Object.keys(R).filter(k=>R[k].test(t))}catch(_){return[]}}
const _grlC=new WeakMap();
function grLessonBank(x){if(!x||!GR[x.l])return[];const l=x.l,cu=(x.cues||[]).length?x.cues:null,dv=typeof DV==='undefined'?0:DV,c=_grlC.get(x);if(c&&c.dv===dv&&c.ta===lxTitleAsk())return c.out;const out=[],S=cu?cu.map((q,i)=>[String(q&&q.t||''),i,'cues']):sentsOf(x).map(([a,b],i)=>[x.t.slice(a,b),i,'sentences']);
 for(const[raw,si,kind]of S){const s=raw.replace(/\s+/g,' ').trim(),re=/[\p{L}\p{M}]+(?:['’][\p{L}\p{M}]+)*/gu,T=[];let m;while((m=re.exec(s)))T.push([m[0],m.index]);if((!lxTitleAsk()&&lxTitleSent(x,raw,si))/* v1099 (A26): başlıktan soru yok */||T.length<4/* v1013 (Pilot 26.12): en az 4 kelimelik cümle (eskiden 6; Nicos Weg gibi kısa cümleli derste soru çıkmıyordu) */||T.length>26)continue;
  const add=(tp,j,opts,n)=>{const[tok,at]=T[j],e=at+(n||tok).length,ans=s.slice(at,e),cap=/^\p{Lu}/u.test(ans)&&j===0,O=[...new Set(opts)].filter(o=>o&&o.toLowerCase()!==ans.toLowerCase()).map(o=>cap?o.charAt(0).toUpperCase()+o.slice(1):o).slice(0,3);if(O.length<2)return;let tr='';try{tr=lessonTranslation(x,si,kind,'tr')||''}catch(_){}out.push({id:'L:'+si+':'+at,les:1,si,tp:'L-'+tp,name:GRL[tp][0],pre:s.slice(0,at),ans,post:s.slice(e),opts:O,ex:GRL[tp][1],tr})};
  for(let j=0;j<T.length;j++){const t=T[j][0],lo=t.toLowerCase(),p=j?T[j-1][0].toLowerCase():'',p2=j>1?T[j-2][0].toLowerCase():'',nx=j+1<T.length?T[j+1][0]:'',gap=j?s.slice(T[j-1][1]+T[j-1][0].length,T[j][1]):'';if(/['’]/.test(t))continue;
   if(l==='en'){
    const part=lo.length>=4&&(/ed$/.test(lo)||(IRR_EN[lo]&&IRR_EN[lo]!==lo&&!GRL_BE.has(lo)&&!GRL_HV.has(lo)));
    if(j>1&&/^\s+$/.test(gap)&&p==='have'&&GRL_MOD.has(p2)&&part){const b=IRR_EN[lo]&&D.words['en:'+IRR_EN[lo]]?IRR_EN[lo]:grlBase(l,lo);if(b&&b!==lo&&!GRL_BE.has(b))add('mod',j,[b,grlS(b),'to '+b])}
    else if(j>1&&/^\s+$/.test(gap)&&p==='to'&&GRL_TOV.has(p2)&&t===lo&&lo.length>=3&&grlVerb(l,lo))add('inf',j,[grlIng(lo),grlS(lo),grlPast(lo)]);
    else if(GRL_LINK[lo]&&nx&&(j===0||t===lo)&&!(lo==='however'&&!/^\s*,/.test(s.slice(T[j][1]+t.length)))&&!(lo==='while'&&p==='a'))add('link',j,GRL_LINK[lo]);
    else if(lo==='because'&&nx&&(j===0||t===lo)){if(nx.toLowerCase()==='of'&&/^because of$/i.test(s.slice(T[j][1],T[j+1][1]+2)))add('link',j,['because','although','even though'],s.slice(T[j][1],T[j+1][1]+2));else add('link',j,['because of','despite','due to'])}
    else if(j&&/^\s+$/.test(gap)&&(GRL_BE.has(p)||GRL_HV.has(p)||(GRL_ADV.has(p)&&(GRL_BE.has(p2)||GRL_HV.has(p2))))&&lo.length>=4&&(/ed$/.test(lo)||(IRR_EN[lo]&&IRR_EN[lo]!==lo&&!GRL_BE.has(lo)&&!GRL_HV.has(lo)))){const b=IRR_EN[lo]&&D.words['en:'+IRR_EN[lo]]?IRR_EN[lo]:grlBase(l,lo);if(b&&b!==lo&&!GRL_BE.has(b)){const v=GRL_BE.has(p)||GRL_HV.has(p)?p:p2,pa=grlPast(b,1);add('pas',j,[b,grlS(b),pa&&pa!==lo&&!/^(forgot|got)$/.test(pa)?pa:GRL_HV.has(v)?grlIng(b):'been '+t])}}
    else if(j&&GRL_AGR[lo]&&t===lo&&!((lo==='have'||lo==='be')&&GRL_BASE.has(p))&&!/[,;:]\s*$/.test(gap)&&p!=='there'&&!/^(i|you|if|who|which|that)$/.test(p))add('agr',j,GRL_AGR[lo]);
    else if(j&&/^\s+$/.test(gap)&&/ing$/.test(lo)&&lo.length>=6&&!GRL_NOING.has(lo)&&(GRL_PREP.has(p)||(p==='not'&&GRL_PREP.has(p2)))&&p!=='on'&&p!=='in'){const b=grlBase(l,lo);if(b&&b!==lo)add('ing',j,[b,'to '+b,grlS(b)])}
    else if(j>1&&(lo==='who'||lo==='which')&&t===lo&&nx&&!/^(is|are|was|were|do|does|did)$/.test(p)&&/^\p{L}/u.test(p))add('rel',j,lo==='who'?['which','what','where']:['who','what','where']);
    else if((lo==='a'||lo==='an')&&t===lo&&nx&&/^\p{Ll}/u.test(nx)&&!/^(few|little|lot|bit|couple)$/i.test(nx))add('an',j,[lo==='a'?'an':'a',GR_NONE])}
   else if(l==='de'){/* cümlecik sonu: bir sonraki noktalama işaretine kadar */let ke=j;while(ke<T.length-1&&!/[,.;:!?–]/.test(s.slice(T[ke][1]+T[ke][0].length,T[ke+1][1])))ke++;const last=ke>j?T[ke][0]:'',pz=/^(\p{L}{2,6})?ge\p{L}{2,}(t|en)$/u.test(last)||/\p{L}{3,}iert$/u.test(last)||GRL_SEIN.has(last);
    if(GRL_DPF[lo]&&t===lo&&!((/^(hat|haben|ist|sind)$/).test(lo)&&grlSie(p,nx))&&last&&last===last.toLowerCase()&&pz&&(/^(bin|bist|ist|sind|seid)$/.test(lo)?GRL_SEIN.has(last):!GRL_SEIN.has(last)&&!/^(geworden|gewesen)$/.test(last)))add('dperf',j,GRL_DPF[lo]);
    else if(GRL_DKONN[lo]&&(j===0?/^(weil|obwohl|deshalb|trotzdem)$/.test(lo)&&T.length>4:t===lo&&/,\s*$/.test(gap))&&nx)add('dkonn',j,GRL_DKONN[lo]);
    else if(j&&t===lo&&/^\s+$/.test(gap)&&nx&&/^\p{Lu}/u.test(nx)&&((GRL_PDAT.has(p)&&GRL_KDAT[lo])||(GRL_PAKK.has(p)&&GRL_KAKK[lo])))add('dkas',j,GRL_PDAT.has(p)?GRL_KDAT[lo]:GRL_KAKK[lo]);
    else{const fam=GRL_DE.def.includes(lo)?GRL_DE.def:GRL_DE.ind.includes(lo)?GRL_DE.ind:null;/* v1019 (Pilot 26.12 "yavaş ama düzgün kurgula"): iki yönlü edattan sonra (in die / in der) ve tekil–çoğul karışabilen çiftlerde (den Lehrer / die Lehrer) ikinci bir doğru cevap çıkabiliyordu: o çeldiriciler verilmez, iki yönlü edattan sonra hiç sorulmaz */if(fam&&nx&&(j===0||t===lo)&&!GRL_P2.has(p))add('dart',j,mix(fam.filter(o=>o!==lo&&!(GRL_DX[lo]||[]).includes(o))));else if(j&&GRL_DAGR[lo]&&t===lo&&!grlSie(p,nx)&&j<T.length-1)add('dagr',j,GRL_DAGR[lo])}}}}
 _grlC.set(x,{dv,ta:lxTitleAsk(),out});return out}
// Tur: her yapıdan en çok 3 soru, aynı cümleden tek soru; "a · an" en çok 1 (kolay). 
// Bu ders için hazırlanmış sorular (gramerdepo.js). Konu kimliği depo konusudur; kapalı konunun sorusu gelmez.
function grLessonPrep(x){try{if(!window.lxGramDepo)return[];const Q=lxGramDepo.have(x);if(!Q||!Q.length)return[];const l=x.l,S=grSt(l),N=new Map(grTopicsAll(l).map(t=>[t.id,t.name])),h=lxGramDepo.key(x),kind=(x.cues||[]).length?'cues':'sentences';return Q.filter(q=>window.lxCoach?.allowed(x,q)!==false&&N.has(q.tp)&&!S.off[q.tp]&&(lxTitleAsk()||!lxTitleSent(x,sbLessonText(x,{kind,i:q.si}),q.si))).map(q=>{let tr='';try{tr=lessonTranslation(x,q.si,kind,'tr')||''}catch(_){}return{id:'P:'+h+':'+q.si,les:1,dp:1,si:q.si,tp:q.tp,name:N.get(q.tp),pre:q.pre,ans:q.ans,post:q.post,opts:q.opts,w:q.w,ex:q.ex,tr}})}catch(_){return[]}}
function grLessonPick(l){let x=null;try{const s=lessonWordStudy;if(s&&s.lesson&&!s.dict&&s.lesson.l===l)x=s.lesson}catch(_){}if(!x)return null;/* v1087: önceki turlarda doğru bilinen ders sorusu sona kalır */const lq=grSt(l).lq||{},lk=it=>lq[(x.id||'')+it.id]||0,B=mix(grLessonBank(x)).sort((a,b)=>lk(a)-lk(b)),P=mix(grLessonPrep(x)).sort((a,b)=>lk(a)-lk(b));if(!B.length&&!P.length)return null;const out=[],per={},used=new Set(),S=grSt(l);
 /* v1022 (kılavuz G8): önce bu ders için HAZIRLANMIŞ sorular (görev yazdı, iki kez denetlendi); konu başına en çok 4, cümle başına 1. Sonra kalıpla kurulanlar, sonra depo */
 {const po=[...new Set(P.map(b=>b.tp))].sort((a,b)=>grLv(l,a)-grLv(l,b));for(let r=0;r<4&&out.length<GR_N;r++)for(const tp of po){if(out.length>=GR_N)break;if((per[tp]||0)>=4)continue;const it=P.find(b=>b.tp===tp&&!used.has(b.si));if(!it)continue;used.add(it.si);per[tp]=(per[tp]||0)+1;out.push(it)}}
 const ord=[...new Set(B.map(b=>b.tp))].sort((a,b)=>(grLv(l,a)-grLv(l,b))||(a==='L-an')-(b==='L-an'));
 for(let r=0;r<3&&out.length<GR_N;r++)for(const tp of ord){if(out.length>=GR_N)break;if((per[tp]||0)>=(tp==='L-an'?1:3))continue;const it=B.find(b=>b.tp===tp&&!used.has(b.si));if(!it)continue;used.add(it.si);per[tp]=(per[tp]||0)+1;out.push(it)}
 /* v1019 (Pilot 26.12: "dersin üzerinden soru öncelikli; yeterli soru çıkmazsa depodan"; v1013'teki "çıktığı kadar" kuralının yerini alır): tur 10 soruya depodan tamamlanır. Önce derste görülen yapıların depo konuları, sonra öteki açık konular. Dersin soruları başta sorulur */
 const les=[...mix(out.filter(o=>o.dp)),...mix(out.filter(o=>!o.dp))];if(les.length<GR_N){const rel=new Set([...P.map(b=>b.tp),...B.map(b=>GRL_TOPIC[b.tp.slice(2)]),...grSeen(x)].filter(Boolean)),rank=x=>{const v=S.q[x.id];return v===0?0:v===undefined?1:1+v},bank=grBank(l).filter(x=>!S.off[x.tp]),a=mix(bank.filter(x=>rel.has(x.tp))).sort((x,y)=>rank(x)-rank(y)),b2=grPick(l).filter(x=>!rel.has(x.tp));for(const it of[...a,...b2]){if(les.length>=GR_N)break;if(!les.includes(it))les.push(it)}}
 return les}
