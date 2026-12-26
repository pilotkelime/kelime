// v965 (kılavuz G1–G4): GRAMER MODU. Kelimeyi değil YAPIYI sorar; Boşluk modunun ekranını kullanır (smShell). Sorular önceden yazılmış ve denetlenmiştir, telefonda üretilmez.
// Satır: cümle, cevap [köşeli] | yanlış seçenekler (virgülle) | tek cümlelik Türkçe kural | cümlenin Türkçesi.  "—" = artikel yok.
// Yeni konu = GR[dil].push([kimlik, ad, satırlar]). Yeni dil = GR'ye yeni anahtar. Denetim: tests/gramer-v965.cjs (her satır tek cevaplı, seçenekler ayrı, açıklama dolu).
// İlerleme kişiseldir: D.gram[dil]={t:{konu:{lv:1–4,c:seri}},q:{soru:üst üste doğru sayısı},off:{konu:1}}. Lexi modunun günlük kartlarına karışmaz.
const GR={de:[['art','der · die · das',`[Der] Tisch ist neu.|Die,Das|Tisch erildir: der Tisch.|Masa yeni.
[Die] Lampe ist kaputt.|Der,Das|-e ile biten isimlerin çoğu dişildir: die Lampe.|Lamba bozuk.
[Das] Mädchen spielt im Garten.|Der,Die|-chen ile biten isimler her zaman das alır.|Kız bahçede oynuyor.
[Die] Zeitung liegt auf dem Tisch.|Der,Das|-ung ile biten isimler her zaman dişildir.|Gazete masanın üstünde duruyor.
[Der] Montag ist mein freier Tag.|Die,Das|Günler, aylar ve mevsimler erildir.|Pazartesi benim boş günüm.
[Das] Auto steht vor dem Haus.|Der,Die|Auto nötrdür: das Auto.|Araba evin önünde duruyor.
[Die] Freiheit ist wichtig.|Der,Das|-heit ile biten isimler dişildir.|Özgürlük önemlidir.
[Der] Lehrer kommt aus Berlin.|Die,Das|-er ile biten erkek meslek adları erildir.|Öğretmen Berlinli.
[Die] Lehrerin ist sehr nett.|Der,Das|-in ile biten kadın meslek adları dişildir.|Öğretmen çok nazik.
[Das] Brötchen schmeckt gut.|Der,Die|-chen ile biten isimler her zaman das alır.|Küçük ekmek lezzetli.
[Die] Wohnung ist zu klein.|Der,Das|-ung ile biten isimler her zaman dişildir.|Daire fazla küçük.
[Der] Sommer war sehr heiß.|Die,Das|Mevsimler erildir: der Sommer.|Yaz çok sıcaktı.
[Das] Kind schläft schon.|Der,Die|Kind nötrdür: das Kind.|Çocuk çoktan uyuyor.
[Die] Möglichkeit ist gering.|Der,Das|-keit ile biten isimler dişildir.|İhtimal düşük.
[Der] Kaffee ist noch heiß.|Die,Das|Kaffee erildir: der Kaffee.|Kahve hâlâ sıcak.
[Das] Wasser ist kalt.|Der,Die|Wasser nötrdür: das Wasser.|Su soğuk.
[Die] Information ist falsch.|Der,Das|-ion ile biten isimler dişildir.|Bilgi yanlış.
[Die] Universität ist sehr alt.|Der,Das|-tät ile biten isimler dişildir.|Üniversite çok eski.
[Der] Zug kommt pünktlich an.|Die,Das|Zug erildir: der Zug.|Tren vaktinde geliyor.
[Das] Buch gehört mir.|Der,Die|Buch nötrdür: das Buch.|Kitap bana ait.
[Die] Freundschaft dauert schon lange.|Der,Das|-schaft ile biten isimler dişildir.|Dostluk uzun zamandır sürüyor.
[Das] Zentrum ist nicht weit.|Der,Die|-um ile biten isimlerin çoğu nötrdür.|Merkez uzak değil.
[Der] Frühling beginnt im März.|Die,Das|Mevsimler erildir; -ling eki de eril yapar.|İlkbahar martta başlar.
[Die] Musik ist zu laut.|Der,Das|-ik ile biten isimler dişildir.|Müzik fazla yüksek.
[Das] Essen ist fertig.|Der,Die|Fiilden yapılan isimler nötrdür: essen → das Essen.|Yemek hazır.
[Der] Januar ist kalt.|Die,Das|Aylar erildir: der Januar.|Ocak soğuktur.
[Die] Bäckerei öffnet um sechs.|Der,Das|-ei ile biten isimler dişildir.|Fırın altıda açılır.
[Das] Dokument ist wichtig.|Der,Die|-ment ile biten isimler nötrdür.|Belge önemli.
[Der] Honig ist süß.|Die,Das|-ig ile biten isimler erildir: der Honig, der König.|Bal tatlıdır.
[Die] Sonne scheint heute.|Der,Das|Sonne dişildir: die Sonne (ama der Mond).|Bugün güneş parlıyor.`],
['kasus','Dativ / Akkusativ',`Ich fahre mit [dem] Zug.|der,den|mit'ten sonra her zaman Dativ gelir: der Zug → dem Zug.|Trenle gidiyorum.
Das Geschenk ist für [den] Lehrer.|dem,der|für'den sonra her zaman Akkusativ gelir: der Lehrer → den Lehrer.|Hediye öğretmen için.
Wir gehen durch [den] Park.|dem,der|durch'tan sonra her zaman Akkusativ gelir.|Parkın içinden geçiyoruz.
Sie kommt aus [der] Schule.|die,den|aus'tan sonra her zaman Dativ gelir: die Schule → der Schule.|Okuldan geliyor.
Nach [dem] Essen trinke ich Kaffee.|das,den|nach'tan sonra her zaman Dativ gelir: das Essen → dem Essen.|Yemekten sonra kahve içerim.
Ich wohne bei [meiner] Tante.|meine,meinen|bei'dan sonra her zaman Dativ gelir: meine Tante → meiner Tante.|Teyzemin yanında oturuyorum.
Er geht ohne [seinen] Bruder.|seinem,sein|ohne'den sonra her zaman Akkusativ gelir: sein Bruder → seinen Bruder.|Kardeşi olmadan gidiyor.
Das Buch liegt auf [dem] Tisch.|den,der|Nerede? (durma) → Dativ: auf dem Tisch.|Kitap masanın üstünde duruyor.
Ich lege das Buch auf [den] Tisch.|dem,der|Nereye? (hareket) → Akkusativ: auf den Tisch.|Kitabı masanın üstüne koyuyorum.
Die Kinder spielen in [dem] Garten.|den,der|Nerede? → Dativ: in dem Garten (kısası: im Garten).|Çocuklar bahçede oynuyor.
Wir gehen in [den] Garten.|dem,der|Nereye? → Akkusativ: in den Garten.|Bahçeye gidiyoruz.
Das Bild hängt an [der] Wand.|die,den|Nerede? → Dativ: die Wand → der Wand.|Resim duvarda asılı.
Ich hänge das Bild an [die] Wand.|der,dem|Nereye? → Akkusativ: an die Wand.|Resmi duvara asıyorum.
Seit [einem] Jahr lerne ich Deutsch.|ein,einen|seit'tan sonra her zaman Dativ gelir: ein Jahr → einem Jahr.|Bir yıldır Almanca öğreniyorum.
Ich gehe zu [dem] Arzt.|den,der|zu'dan sonra her zaman Dativ gelir: zu dem Arzt (kısası: zum Arzt).|Doktora gidiyorum.
Er kommt von [der] Arbeit.|die,den|von'dan sonra her zaman Dativ gelir.|İşten geliyor.
Wir laufen um [den] See.|dem,der|um'dan sonra her zaman Akkusativ gelir: der See → den See.|Gölün çevresinde koşuyoruz.
Sie ist gegen [den] Plan.|dem,der|gegen'den sonra her zaman Akkusativ gelir.|O, plana karşı.
Die Katze sitzt unter [dem] Stuhl.|den,der|Nerede? → Dativ: unter dem Stuhl.|Kedi sandalyenin altında oturuyor.
Die Katze läuft unter [den] Stuhl.|dem,der|Nereye? → Akkusativ: unter den Stuhl.|Kedi sandalyenin altına koşuyor.
Ich helfe [dem] Mann.|den,der|helfen fiili Dativ ister: der Mann → dem Mann.|Adama yardım ediyorum.
Ich sehe [den] Mann.|dem,der|sehen fiili Akkusativ ister: der Mann → den Mann.|Adamı görüyorum.
Ich danke [der] Frau.|die,den|danken fiili Dativ ister: die Frau → der Frau.|Kadına teşekkür ediyorum.
Er gibt [dem] Kind einen Apfel.|das,den|Kime? → Dativ: das Kind → dem Kind.|Çocuğa bir elma veriyor.
Ich kaufe [einen] Apfel.|ein,einem|kaufen fiili Akkusativ ister: ein Apfel → einen Apfel.|Bir elma alıyorum.
Das Auto gehört [meinem] Vater.|meinen,mein|gehören fiili Dativ ister: mein Vater → meinem Vater.|Araba babama ait.
Ich warte auf [den] Bus.|dem,der|warten auf kalıbı Akkusativ ister.|Otobüsü bekliyorum.
Wir sprechen mit [der] Lehrerin.|die,den|mit'ten sonra her zaman Dativ gelir: die Lehrerin → der Lehrerin.|Öğretmenle konuşuyoruz.
Der Zug fährt durch [die] Stadt.|der,dem|durch'tan sonra Akkusativ gelir; dişilde die değişmez.|Tren şehrin içinden geçiyor.
Ich stelle die Flasche neben [das] Glas.|dem,den|Nereye? → Akkusativ; nötrde das değişmez.|Şişeyi bardağın yanına koyuyorum.`],
['konj','Fiil çekimi',`Ich [bin] heute sehr müde.|bist,ist|sein fiili: ich bin, du bist, er ist.|Bugün çok yorgunum.
Du [bist] mein bester Freund.|bin,seid|sein fiili: du bist.|Sen benim en iyi arkadaşımsın.
Wir [sind] seit zwei Stunden hier.|seid,ist|sein fiili: wir sind, ihr seid.|İki saattir buradayız.
Ihr [seid] zu spät.|sind,bist|sein fiili: ihr seid.|Geç kaldınız.
Er [hat] keine Zeit.|habe,hast|haben fiili: er hat.|Onun vakti yok.
Du [hast] recht.|hat,habe|haben fiili: du hast.|Haklısın.
Ich [habe] zwei Kinder.|hat,hast|haben fiili: ich habe.|İki çocuğum var.
Sie [fährt] jeden Tag mit dem Bus.|fahrt,fahre|fahren düzensizdir: du fährst, er/sie fährt (a → ä).|Her gün otobüsle gider.
Du [sprichst] sehr gut Deutsch.|sprechst,spricht|sprechen düzensizdir: du sprichst (e → i).|Çok iyi Almanca konuşuyorsun.
Er [liest] ein Buch.|lest,lese|lesen düzensizdir: er liest (e → ie).|O bir kitap okuyor.
Das Kind [schläft] noch.|schlaft,schlafe|schlafen düzensizdir: er schläft (a → ä).|Çocuk hâlâ uyuyor.
Was [isst] du zum Frühstück?|esst,esse|essen düzensizdir: du isst, er isst (e → i).|Kahvaltıda ne yersin?
Er [nimmt] den Bus.|nehmt,nehme|nehmen düzensizdir: du nimmst, er nimmt.|Otobüse biniyor.
Sie [sieht] den Film zum ersten Mal.|seht,sehe|sehen düzensizdir: sie sieht (e → ie).|Filmi ilk kez izliyor.
Ich [arbeite] bei einer Bank.|arbeitet,arbeitest|ich ile fiil -e alır: ich arbeite.|Bir bankada çalışıyorum.
Er [arbeitet] am Wochenende.|arbeite,arbeiten|Kökü -t ile biten fiilde araya e girer: er arbeitet.|Hafta sonu çalışıyor.
Wir [lernen] zusammen Deutsch.|lernt,lerne|wir ile fiil mastar gibidir: wir lernen.|Birlikte Almanca öğreniyoruz.
Ihr [kommt] aus der Türkei.|kommen,kommst|ihr ile fiil -t alır: ihr kommt.|Siz Türkiye'den geliyorsunuz.
Du [wohnst] in Berlin.|wohnt,wohne|du ile fiil -st alır: du wohnst.|Berlin'de oturuyorsun.
Die Kinder [spielen] im Garten.|spielt,spielst|Çoğul özne ile fiil -en alır: sie spielen.|Çocuklar bahçede oynuyor.
Mein Bruder [heißt] Ali.|heiße,heißen|er/sie/es ile fiil -t alır: er heißt.|Erkek kardeşimin adı Ali.
Ich [weiß] es nicht.|weißt,wisse|wissen düzensizdir: ich weiß, du weißt, er weiß.|Bilmiyorum.
Er [wird] Arzt.|werdet,werde|werden düzensizdir: du wirst, er wird.|O doktor olacak.
Du [gibst] mir das Buch.|gebst,gibt|geben düzensizdir: du gibst (e → i).|Kitabı bana veriyorsun.
Sie [trägt] eine rote Jacke.|tragt,trage|tragen düzensizdir: sie trägt (a → ä).|Kırmızı bir ceket giyiyor.
Der Zug [hält] hier nicht.|haltet,halte|halten düzensizdir: er hält (a → ä).|Tren burada durmuyor.
Wann [kommst] du nach Hause?|kommt,komme|du ile fiil -st alır: du kommst.|Eve ne zaman geliyorsun?
Meine Eltern [wohnen] in Ankara.|wohnt,wohne|Çoğul özne ile fiil -en alır.|Annemle babam Ankara'da oturuyor.
Er [läuft] jeden Morgen im Park.|lauft,laufe|laufen düzensizdir: er läuft (au → äu).|Her sabah parkta koşar.
Ihr [habt] viel Glück.|haben,hast|haben fiili: ihr habt.|Çok şanslısınız.`],
['perf','Perfekt',`Ich [habe] gestern Fußball gespielt.|bin,hat|Çoğu fiil Perfekt'i haben ile kurar: ich habe gespielt.|Dün futbol oynadım.
Er [ist] nach Berlin gefahren.|hat,sind|Yer değiştirme bildiren fiiller sein alır: er ist gefahren.|Berlin'e gitti.
Wir [sind] ins Kino gegangen.|haben,seid|gehen yer değiştirme bildirir, sein alır.|Sinemaya gittik.
Sie [hat] ein Buch gelesen.|ist,haben|lesen nesne alır, Perfekt'i haben ile kurulur.|Bir kitap okudu.
Ich [bin] um sieben aufgestanden.|habe,ist|aufstehen durum değişimi bildirir, sein alır.|Yedide kalktım.
Das Kind [ist] schnell eingeschlafen.|hat,sind|einschlafen durum değişimi bildirir, sein alır.|Çocuk çabucak uykuya daldı.
Wir [haben] lange geschlafen.|sind,habt|schlafen bir durumdur, yer değiştirme değildir: haben alır.|Uzun süre uyuduk.
Er [ist] zu Hause geblieben.|hat,sind|bleiben istisnadır, sein alır: er ist geblieben.|Evde kaldı.
Was [ist] passiert?|hat,sind|passieren her zaman sein alır.|Ne oldu?
Ich [habe] dich nicht gesehen.|bin,hat|sehen nesne alır, haben ile kurulur.|Seni görmedim.
Sie [sind] gestern angekommen.|haben,seid|ankommen yer değiştirme bildirir, sein alır.|Dün vardılar.
Ich habe das Fenster [geöffnet].|geöffnen,öffnet|Düzenli fiil: ge- + kök + -t; kök -n ile bitince -et: geöffnet.|Pencereyi açtım.
Er hat viel [gearbeitet].|gearbeiten,arbeitet|Düzenli fiil: ge- + kök + -(e)t: gearbeitet.|Çok çalıştı.
Wir haben Pizza [gegessen].|geesst,gegesst|essen düzensizdir: gegessen.|Pizza yedik.
Ich habe ein Bier [getrunken].|getrinkt,getrinken|trinken düzensizdir: getrunken.|Bir bira içtim.
Hast du den Brief [geschrieben]?|geschreibt,geschreiben|schreiben düzensizdir: geschrieben.|Mektubu yazdın mı?
Sie hat mich [angerufen].|geanruft,angeruft|Ayrılabilen fiilde ge araya girer: an-ge-rufen.|Beni aradı.
Ich habe im Supermarkt [eingekauft].|geeinkauft,einkauft|Ayrılabilen fiilde ge araya girer: ein-ge-kauft.|Markette alışveriş yaptım.
Er hat das Auto [verkauft].|geverkauft,vergekauft|ver- ile başlayan fiiller ge- almaz: verkauft.|Arabayı sattı.
Ich habe ihn nicht [verstanden].|geverstanden,verstandet|ver- ile başlayan fiiller ge- almaz: verstanden.|Onu anlamadım.
Wir haben den Lehrer [besucht].|gebesucht,besuchen|be- ile başlayan fiiller ge- almaz: besucht.|Öğretmeni ziyaret ettik.
Sie hat in Köln [studiert].|gestudiert,studieren|-ieren ile biten fiiller ge- almaz: studiert.|Köln'de üniversite okudu.
Ich habe lange mit ihm [telefoniert].|getelefoniert,telefonieren|-ieren ile biten fiiller ge- almaz: telefoniert.|Onunla uzun uzun telefonda konuştum.
Er hat mir [geholfen].|gehelft,gehelfen|helfen düzensizdir: geholfen.|Bana yardım etti.
Ich habe den Schlüssel [gefunden].|gefindet,gefinden|finden düzensizdir: gefunden.|Anahtarı buldum.
Hast du gut [geschlafen]?|geschlaft,geschliefen|schlafen düzensizdir: geschlafen.|İyi uyudun mu?
Wir haben viel [gelernt].|gelernen,lernt|Düzenli fiil: ge- + kök + -t: gelernt.|Çok şey öğrendik.
Ich habe das nicht [gewusst].|gewisst,gewissen|wissen düzensizdir: gewusst.|Bunu bilmiyordum.
Er ist nach Hause [gekommen].|gekommt,kommen|kommen düzensizdir: gekommen.|Eve geldi.
Der Film hat um acht [begonnen].|gebeginnt,begonnt|beginnen ge- almaz ve düzensizdir: begonnen.|Film sekizde başladı.`],
['konn','Bağlaçlar',`Ich bleibe zu Hause, [weil] ich krank bin.|denn,deshalb|Fiil sonda olduğuna göre yan cümle; sebep bağlacı weil'dir.|Hasta olduğum için evde kalıyorum.
Ich bleibe zu Hause, [denn] ich bin krank.|weil,dass|Fiil ikinci sırada kaldıysa denn kullanılır; weil fiili sona atar.|Evde kalıyorum, çünkü hastayım.
Ich bin krank, [deshalb] bleibe ich zu Hause.|weil,denn|Sonuç bildirir ve hemen ardından fiil gelir: deshalb bleibe ich.|Hastayım, bu yüzden evde kalıyorum.
Ich glaube, [dass] er recht hat.|ob,weil|Düşünce ve söz aktarırken dass kullanılır.|Bence o haklı.
Ich weiß nicht, [ob] er heute kommt.|dass,wenn|Evet/hayır sorusu aktarılırken ob kullanılır.|Bugün gelip gelmeyeceğini bilmiyorum.
[Wenn] ich Zeit habe, rufe ich dich an.|Als,Ob|Şimdi ve gelecekteki koşul için wenn kullanılır.|Vaktim olursa seni ararım.
[Als] ich ein Kind war, wohnten wir in Izmir.|Wenn,Ob|Geçmişte bir kez olan durum için als kullanılır.|Çocukken İzmir'de oturuyorduk.
Er geht ohne Jacke raus, [obwohl] es sehr kalt ist.|dass,ob|Beklenenin tersini bildirir: obwohl.|Çok soğuk olmasına rağmen ceketsiz çıkıyor.
Ich lerne Deutsch, [um] in Deutschland zu arbeiten.|damit,weil|Özne aynıysa amaç um … zu ile söylenir.|Almanya'da çalışmak için Almanca öğreniyorum.
Ich spreche langsam, [damit] du mich verstehst.|um,ob|Özneler farklıysa amaç damit ile söylenir.|Beni anlayasın diye yavaş konuşuyorum.
Er ist müde, [aber] er arbeitet weiter.|weil,dass|Zıtlık bildirir ve kelime sırasını değiştirmez: aber.|Yorgun ama çalışmaya devam ediyor.
Möchtest du Tee [oder] Kaffee?|aber,denn|Seçenek sunarken oder kullanılır.|Çay mı istersin, kahve mi?
Ich komme nicht heute, [sondern] morgen.|aber,oder|Olumsuzdan sonra düzeltme yaparken sondern kullanılır.|Bugün değil, yarın geliyorum.
[Bevor] ich schlafe, lese ich ein Buch.|Ob,Obwohl|Bir işten önce yapılanı anlatır: bevor.|Uyumadan önce kitap okurum.
[Nachdem] er gegessen hatte, ging er spazieren.|Ob,Damit|Bir iş bittikten sonrasını anlatır: nachdem.|Yemek yedikten sonra yürüyüşe çıktı.
Warte hier, [bis] ich zurückkomme.|seit,als|Bir ana kadar sürmeyi anlatır: bis.|Ben dönene kadar burada bekle.
[Seit] ich hier wohne, bin ich glücklich.|Bis,Ob|Bir andan beri süren durumu anlatır: seit.|Burada oturduğumdan beri mutluyum.
[Während] ich koche, hört sie Musik.|Ob,Dass|Aynı anda olan iki işi anlatır: während.|Ben yemek yaparken o müzik dinliyor.
Sag mir bitte, [wann] der Zug abfährt.|wenn,als|Zaman sorusu aktarılırken wann kullanılır, wenn değil.|Lütfen bana trenin ne zaman kalktığını söyle.
Das ist der Mann, [der] nebenan wohnt.|den,dem|İlgi zamiri yan cümlede öznedir: der Mann, der …|Bu, yan dairede oturan adam.
Das ist der Film, [den] ich gestern gesehen habe.|der,dem|İlgi zamiri yan cümlede nesnedir (Akkusativ): den.|Bu, dün izlediğim film.
Das ist die Frau, [der] ich geholfen habe.|die,den|helfen Dativ ister; dişil Dativ ilgi zamiri der'dir.|Bu, yardım ettiğim kadın.
Ich weiß, [dass] du viel arbeitest.|ob,wenn|Bilinen bir gerçeği aktarırken dass kullanılır.|Çok çalıştığını biliyorum.
Er fragt, [ob] wir morgen Zeit haben.|dass,weil|Soru aktarılırken ob kullanılır.|Yarın vaktimiz olup olmadığını soruyor.
[Wenn] es morgen regnet, bleiben wir zu Hause.|Als,Wann|Koşul bildirirken wenn kullanılır.|Yarın yağmur yağarsa evde kalırız.
[Obwohl] er krank ist, geht er zur Arbeit.|Damit,Ob|Beklenenin tersini bildirir: obwohl.|Hasta olmasına rağmen işe gidiyor.
Es regnet, [trotzdem] gehen wir spazieren.|obwohl,weil|Hemen ardından fiil geliyorsa trotzdem kullanılır; obwohl fiili sona atar.|Yağmur yağıyor, yine de yürüyüşe çıkıyoruz.
Ich habe keine Zeit, [weil] ich arbeiten muss.|denn,deshalb|Fiil sonda olduğuna göre bağlaç weil'dir.|Çalışmak zorunda olduğum için vaktim yok.
Sie ist nicht nur klug, [sondern] auch fleißig.|aber,oder|nicht nur … sondern auch kalıbı kullanılır.|O yalnız zeki değil, aynı zamanda çalışkan.
Je mehr ich lerne, [desto] besser verstehe ich.|als,dann|je … desto kalıbı: ne kadar … o kadar.|Ne kadar çok öğrenirsem o kadar iyi anlıyorum.`],
['adj','Sıfat ekleri',`Das ist ein [guter] Film.|gute,guten|ein + eril yalın hâl: sıfat -er alır (der Film).|Bu iyi bir film.
Das ist eine [gute] Idee.|guter,guten|eine + dişil: sıfat -e alır.|Bu iyi bir fikir.
Das ist ein [kleines] Haus.|kleiner,kleine|ein + nötr: sıfat -es alır (das Haus).|Bu küçük bir ev.
Der [neue] Lehrer ist nett.|neuer,neuen|der/die/das + yalın hâl tekil: sıfat -e alır.|Yeni öğretmen nazik.
Die [alte] Frau wohnt hier.|alten,alter|der/die/das + yalın hâl tekil: sıfat -e alır.|Yaşlı kadın burada oturuyor.
Das [kleine] Kind weint.|kleines,kleinen|Belirli artikelden sonra yalın hâlde sıfat -e alır.|Küçük çocuk ağlıyor.
Ich kaufe einen [neuen] Computer.|neue,neuer|Eril Akkusativ: einen neuen.|Yeni bir bilgisayar alıyorum.
Ich sehe den [alten] Mann.|alte,alter|Eril Akkusativ: den alten.|Yaşlı adamı görüyorum.
Ich fahre mit dem [neuen] Auto.|neue,neues|Dativ'de sıfat her zaman -en alır.|Yeni arabayla gidiyorum.
Sie wohnt in einer [großen] Stadt.|große,großer|Dativ'de sıfat her zaman -en alır.|Büyük bir şehirde oturuyor.
Die [neuen] Schuhe sind teuer.|neue,neuer|Çoğulda artikelden sonra sıfat -en alır.|Yeni ayakkabılar pahalı.
Ich habe keine [guten] Ideen.|gute,guter|keine + çoğul: sıfat -en alır.|İyi fikirlerim yok.
Meine [kleinen] Kinder schlafen schon.|kleine,kleiner|İyelik sözcüğü + çoğul: sıfat -en alır.|Küçük çocuklarım çoktan uyuyor.
Ich trinke gern [kalten] Tee.|kalte,kaltes|Artikelsiz eril Akkusativ: sıfat artikelin ekini taşır (den → -en).|Soğuk çayı severim.
[Frisches] Brot schmeckt gut.|Frischer,Frische|Artikelsiz nötr: sıfat das'ın ekini taşır (-es).|Taze ekmek lezzetlidir.
[Kalte] Milch mag ich nicht.|Kalter,Kaltes|Artikelsiz dişil: sıfat die'nin ekini taşır (-e).|Soğuk sütü sevmem.
Er ist ein [alter] Freund von mir.|alte,alten|ein + eril yalın hâl: sıfat -er alır.|O benim eski bir arkadaşım.
Wir haben ein [schönes] Zimmer.|schöne,schöner|ein + nötr Akkusativ: sıfat -es alır.|Güzel bir odamız var.
Sie trägt eine [rote] Jacke.|roten,roter|eine + dişil Akkusativ: sıfat -e alır.|Kırmızı bir ceket giyiyor.
Ich helfe der [alten] Frau.|alte,alter|Dativ'de sıfat her zaman -en alır.|Yaşlı kadına yardım ediyorum.
Das ist mein [bester] Freund.|beste,besten|mein + eril yalın hâl: ein gibi davranır, sıfat -er alır.|Bu benim en iyi arkadaşım.
Kennst du die [neue] Kollegin?|neuen,neuer|Dişil Akkusativ yalın hâl gibidir: die neue.|Yeni iş arkadaşını tanıyor musun?
Er wohnt in einem [kleinen] Dorf.|kleines,kleine|Dativ'de sıfat her zaman -en alır.|Küçük bir köyde oturuyor.
Ich mag [deutsche] Filme.|deutschen,deutscher|Artikelsiz çoğul yalın hâl ve Akkusativ: sıfat -e alır.|Alman filmlerini severim.
Trotz des [schlechten] Wetters gehen wir raus.|schlechte,schlechtes|Genitiv'de artikelden sonra sıfat -en alır.|Kötü havaya rağmen dışarı çıkıyoruz.
Das Auto meines [älteren] Bruders ist kaputt.|ältere,älterer|Genitiv'de artikelden sonra sıfat -en alır.|Ağabeyimin arabası bozuk.
Guten Morgen, [lieber] Thomas!|liebe,lieben|Artikelsiz eril hitap: sıfat -er alır.|Günaydın sevgili Thomas!
Ich wünsche dir einen [schönen] Tag.|schöne,schöner|Eril Akkusativ: einen schönen Tag.|Sana güzel bir gün dilerim.
Mit [freundlichen] Grüßen.|freundliche,freundlicher|Artikelsiz çoğul Dativ: sıfat -en alır.|Saygılarımla.
Das ist das [beste] Restaurant der Stadt.|bestes,besten|das + nötr yalın hâl: sıfat -e alır.|Bu, şehrin en iyi restoranı.`]],
en:[['art','a · an · the',`She is [a] teacher.|an,the,—|Meslek söylerken a/an kullanılır.|O bir öğretmen.
He ate [an] apple.|a,—|Sesli harfle başlayan kelimeden önce an gelir.|Bir elma yedi.
I think [the] sun is very strong today.|a,an,—|Tek olan şeyler the alır: the sun, the moon.|Bence bugün güneş çok kuvvetli.
I love [—] music.|a,an|Genel anlamda konuşurken artikel kullanılmaz.|Müziği severim.
Can you close [the] door, please?|an,—|İkimizin de bildiği belirli şey the alır.|Kapıyı kapatır mısın lütfen?
I go to [—] work by car.|the,a,an|go to work kalıbında artikel yoktur.|İşe arabayla giderim.
She plays [the] piano.|a,an,—|Çalgı adlarından önce the gelir.|O piyano çalar.
We had [—] dinner at eight.|the,a,an|Öğün adlarından önce artikel kullanılmaz.|Akşam yemeğini sekizde yedik.
He is [an] honest man.|a,—|honest'ta h okunmaz, kelime sesli sesle başlar: an honest.|O dürüst bir adam.
I saw a dog. [The] dog was black.|A,An|İkinci kez söz edilen şey the alır.|Bir köpek gördüm. Köpek siyahtı.
She goes to [—] school every day.|a,an|Öğrenci olarak okula gitmek: go to school, artikelsiz.|Her gün okula gider.
It takes [an] hour.|a,the,—|hour'da h okunmaz: an hour.|Bir saat sürer.
It was [a] useful book.|an,—|useful "yu" sesiyle başlar, sessiz sayılır: a useful.|Faydalı bir kitaptı.
I think [—] dogs are loyal animals.|a,an|Bir türün geneli için çoğulda artikel kullanılmaz.|Bence köpekler sadık hayvanlardır.
What [a] beautiful day!|an,the,—|What + a/an + sıfat + tekil isim.|Ne güzel bir gün!
He is [the] best pilot in the unit.|a,an,—|En üstünlük derecesinden önce the gelir.|O birlikteki en iyi pilot.
I have [—] breakfast at seven.|the,a,an|Öğün adlarından önce artikel kullanılmaz.|Kahvaltıyı yedide yaparım.
She lives in [—] Germany.|the,a,an|Ülke adlarının çoğu artikelsizdir.|O Almanya'da yaşıyor.
He lives in [the] United States.|a,an,—|States, Kingdom, Republic içeren ülke adları the alır.|O Amerika Birleşik Devletleri'nde yaşıyor.
We go there once [a] week.|the,an,—|Sıklık bildirirken a/an: once a week.|Oraya haftada bir gideriz.
Can I have [a] glass of water?|an,—|Tekil sayılabilir isim tek başına kalamaz; sessizle başlıyorsa a alır.|Bir bardak su alabilir miyim?
We swam in [the] Black Sea.|a,an,—|Deniz, okyanus ve nehir adları the alır.|Karadeniz'de yüzdük.
I need [—] information about the course.|an,a|information sayılamaz; a/an almaz.|Kurs hakkında bilgiye ihtiyacım var.
He gave me [—] good advice.|a,an|advice sayılamaz; a/an almaz.|Bana iyi bir tavsiye verdi.
I play [—] football on Sundays.|the,a,an|Spor adlarından önce artikel kullanılmaz.|Pazarları futbol oynarım.
This is [the] first time I have flown.|a,an,—|Sıra sayılarından önce the gelir.|Bu ilk uçuşum.
He came by [—] bus.|the,a,an|by + taşıt kalıbında artikel yoktur.|Otobüsle geldi.
I have [an] idea.|a,—|Sesli harfle başlayan kelimeden önce an gelir.|Bir fikrim var.
You should take [—] advantage of the traffic jam.|the,a,an|take advantage of artikelsiz bir kalıptır.|Trafik sıkışıklığından faydalanmalısın.
He is [a] European citizen.|an,—|European "yu" sesiyle başlar: a European.|O bir Avrupa vatandaşı.`],
['would','will · would',`If it rains tomorrow, we [will] stay home.|would,would have|Gerçek olasılık (if + geniş zaman) → will.|Yarın yağmur yağarsa evde kalırız.
If I had more time, I [would] learn Russian.|will,would have|Hayalî durum (if + geçmiş zaman) → would.|Daha çok vaktim olsaydı Rusça öğrenirdim.
I think it [will] rain tonight.|would,would have|Gelecek tahmini → will.|Sanırım bu gece yağmur yağacak.
It [would] only take five minutes if the road were empty.|will,would have|Hayalî durum → would.|Yol boş olsaydı yalnızca beş dakika sürerdi.
She said she [would] call me.|will,would have|Aktarılan sözde will, would olur.|Beni arayacağını söyledi.
I promise I [will] be on time.|would,would have|Söz verirken will kullanılır.|Söz veriyorum, vaktinde orada olacağım.
If I were you, I [would] take the job.|will,would have|If I were you → would.|Yerinde olsam işi kabul ederdim.
[Would] you like some tea?|Will,Do|Kibar teklif: Would you like…?|Biraz çay ister misiniz?
When I was a child, we [would] play outside all day.|will,would have|Geçmişte tekrarlanan alışkanlık → would.|Çocukken bütün gün dışarıda oynardık.
Don't worry, I [will] help you.|would,would have|O anda verilen karar ve teklif → will.|Merak etme, sana yardım edeceğim.
If she studied harder, she [would] pass the exam.|will,would have|Hayalî durum (if + geçmiş zaman) → would.|Daha çok çalışsa sınavı geçerdi.
If you call him now, he [will] answer.|would,would have|Gerçek olasılık (if + geniş zaman) → will.|Onu şimdi ararsan açar.
I [would] love to visit Japan one day.|will,would have|İstek bildirirken would love / would like.|Bir gün Japonya'yı görmeyi çok isterim.
He knew it [would] be difficult.|will,would have|Geçmişten bakılan gelecek → would.|Zor olacağını biliyordu.
If we had left earlier, we [would have] caught the train.|would,will|Geçmişte gerçekleşmemiş durum (if + had + 3. hâl) → would have + 3. hâl.|Daha erken çıksaydık trene yetişirdik.
The meeting [will] start at nine tomorrow.|would,would have|Kesin gelecek → will.|Toplantı yarın dokuzda başlayacak.
I [would] rather stay home tonight.|will,would have|would rather: tercih bildiren kalıp.|Bu gece evde kalmayı tercih ederim.
If I won the lottery, I [would] buy a house.|will,would have|Hayalî durum (if + geçmiş zaman) → would.|Piyangoyu kazansam bir ev alırdım.
I'm sure you [will] like the film.|would,would have|Gelecek tahmini → will.|Filmi beğeneceğinden eminim.
What [would] you do if you lost your phone?|will,would have|Hayalî durum (if + geçmiş zaman) → would.|Telefonunu kaybetsen ne yapardın?
If the weather is good, we [will] fly tomorrow.|would,would have|Gerçek olasılık (if + geniş zaman) → will.|Hava iyi olursa yarın uçacağız.
If the weather were better, we [would] fly today.|will,would have|Hayalî durum (if + were) → would.|Hava daha iyi olsaydı bugün uçardık.
He promised he [would] come.|will,would have|Aktarılan sözde will, would olur.|Geleceğine söz verdi.
[Would] you mind opening the window?|Will,Do|Would you mind + -ing: kibar rica.|Pencereyi açar mısınız?
If I had known, I [would have] told you.|would,will|Geçmişte gerçekleşmemiş durum (if + had + 3. hâl) → would have + 3. hâl.|Bilseydim sana söylerdim.
I hope she [will] call soon.|would,would have|hope'tan sonra gelecek için will.|Umarım yakında arar.
I wish he [would] stop talking.|will,would have|wish + would: birinin bir şeyi yapmasını istemek.|Keşke konuşmayı kesse.
As soon as he arrives, we [will] begin.|would,would have|as soon as + geniş zaman, ana cümlede will.|O gelir gelmez başlayacağız.
She thought the trip [would] take two hours.|will,would have|Geçmişten bakılan gelecek → would.|Yolculuğun iki saat süreceğini sanıyordu.
If I didn't have to work, I [would] travel more.|will,would have|Hayalî durum (if + geçmiş zaman) → would.|Çalışmak zorunda olmasam daha çok gezerdim.`],
['tense','Perfect · past',`I [have lived] here since 2015.|lived,am living|since ile şimdiye uzanan süre → present perfect.|2015'ten beri burada yaşıyorum.
We [moved] to Izmir in 2010.|have moved,move|Belirli geçmiş zaman (in 2010) → past simple.|2010'da İzmir'e taşındık.
I [saw] that film last week.|have seen,see|last week belirli geçmiş zamandır → past simple.|O filmi geçen hafta izledim.
[Have] you ever been to Japan?|Did,Are|ever ile hayat boyu deneyim sorulur → present perfect.|Hiç Japonya'da bulundun mu?
She [has worked] here for ten years, and she still loves it.|worked,works|Hâlâ süren durum + for → present perfect.|On yıldır burada çalışıyor ve hâlâ çok seviyor.
He [worked] there for ten years before he retired.|has worked,works|Bitmiş bir dönem anlatılıyor → past simple.|Emekli olmadan önce on yıl orada çalıştı.
I [haven't finished] the report yet.|didn't finish,don't finish|yet ile henüz bitmemiş iş → present perfect.|Raporu henüz bitirmedim.
When [did] you arrive?|have,are|When ile belirli zaman sorulur → past simple.|Ne zaman vardın?
I [have never flown] in a helicopter.|am never flying,never fly|never ile hayat boyu deneyim → present perfect.|Hiç helikopterle uçmadım.
He [has been] ill since Monday.|was,is|since → present perfect.|Pazartesiden beri hasta.
They [got] married two years ago.|have got,get|ago belirli geçmiş zamandır → past simple.|İki yıl önce evlendiler.
This is the best book I [have ever read].|am ever reading,ever read|En üstünlük derecesi + ever → present perfect.|Bu, okuduğum en iyi kitap.
I [have known] him for years.|know,am knowing|Süren durum + for → present perfect; know sürekli hâlde kullanılmaz.|Onu yıllardır tanıyorum.
Yesterday I [went] to bed early.|have gone,go|yesterday → past simple.|Dün erken yattım.
How long [have] you had this car?|did,do|How long + hâlâ süren durum → present perfect.|Bu araba ne zamandır sende?
She isn't hungry because she [has already eaten].|already eats,is already eating|already ile az önce tamamlanan iş → present perfect.|Aç değil çünkü çoktan yemek yedi.
I [lost] my keys yesterday, but I found them this morning.|have lost,lose|yesterday ve bitmiş olay → past simple.|Dün anahtarlarımı kaybettim ama bu sabah buldum.
I [have lost] my keys, so I can't get into the house.|lose,am losing|Geçmişteki olayın şimdiki sonucu → present perfect.|Anahtarlarımı kaybettim, eve giremiyorum.
He [has gone] to the shop; he'll be back soon.|has been,goes|has gone: gitti ve hâlâ orada; has been: gidip döndü.|Markete gitti; birazdan döner.
I [have been] to Paris twice.|have gone,am going|been: gidip dönmek; deneyim anlatırken have been kullanılır.|İki kez Paris'te bulundum.
Shakespeare [wrote] many plays.|has written,writes|Hayatta olmayan kişi, bitmiş dönem → past simple.|Shakespeare birçok oyun yazdı.
It [hasn't rained] for weeks.|doesn't rain,isn't raining|Şimdiye kadar süren durum + for → present perfect.|Haftalardır yağmur yağmadı.
We [have been waiting] for an hour.|are waiting,wait|Şimdiye kadar süren eylem + for → present perfect continuous.|Bir saattir bekliyoruz.
How long [have you been learning] German?|are you learning,do you learn|How long + süren eylem → present perfect continuous.|Ne zamandır Almanca öğreniyorsun?
I [was watching] TV when the phone rang.|watched,have watched|Geçmişte süren eylemi başka bir olay böldü → past continuous.|Telefon çaldığında televizyon izliyordum.
When I arrived, they [had already left].|have already left,already leave|Geçmişteki bir andan önce biten iş → past perfect.|Ben vardığımda çoktan gitmişlerdi.
By the time we got there, the film [had started].|has started,starts|By the time + geçmiş zaman → ana cümlede past perfect.|Biz oraya vardığımızda film başlamıştı.
I [didn't see] him at the meeting yesterday.|haven't seen,don't see|yesterday → past simple.|Dün toplantıda onu görmedim.
I [haven't seen] him since last summer.|didn't see,don't see|since → present perfect.|Geçen yazdan beri onu görmedim.
She [has lived] in three different countries so far.|lived,lives|so far (şimdiye kadar) → present perfect.|Şimdiye kadar üç farklı ülkede yaşadı.`],
['pass','Passive',`The bridge [was built] in 1973.|built,was building|Edilgen geçmiş: was/were + 3. hâl.|Köprü 1973'te yapıldı.
English [is spoken] all over the world.|speaks,is speaking|Edilgen geniş zaman: am/is/are + 3. hâl.|İngilizce dünyanın her yerinde konuşulur.
The letter [was written] by my grandfather.|wrote,was writing|İşi yapan by ile verilir; fiil was + 3. hâl olur.|Mektup dedem tarafından yazıldı.
The room [is being cleaned] right now.|is cleaning,cleans|Şu anda yapılan iş: is being + 3. hâl.|Oda şu anda temizleniyor.
The report [has been finished].|has finished,is finishing|Edilgen present perfect: has been + 3. hâl.|Rapor bitirildi.
The meeting [will be held] tomorrow.|will hold,will be holding|Edilgen gelecek zaman: will be + 3. hâl.|Toplantı yarın yapılacak.
The window [was broken] by the wind.|broke,was breaking|by ile yapan belirtilmiş: was + 3. hâl.|Pencere rüzgâr yüzünden kırıldı.
My car [is being repaired] at the moment.|is repairing,repairs|Şu anda yapılan iş: is being + 3. hâl.|Arabam şu anda tamir ediliyor.
The thief [was arrested] last night.|arrested,was arresting|Hırsız işi yapan değil, işten etkilenendir: was arrested.|Hırsız dün gece tutuklandı.
This book [was translated] into twenty languages.|translated,was translating|Kitap kendini çevirmez: was translated.|Bu kitap yirmi dile çevrildi.
The work must [be done] by Friday.|do,be doing|Yardımcı fiil + be + 3. hâl.|İş cumaya kadar yapılmalı.
He [was given] a medal.|gave,was giving|Madalyayı o vermedi, ona verildi: was given.|Ona bir madalya verildi.
The flight [has been cancelled] because of fog.|has cancelled,is cancelling|Edilgen present perfect: has been + 3. hâl.|Uçuş sis yüzünden iptal edildi.
Coffee [is produced] in Brazil.|produces,is producing|Edilgen geniş zaman: is + 3. hâl.|Kahve Brezilya'da üretilir.
The results [will be announced] next week.|will announce,will be announcing|Edilgen gelecek zaman: will be + 3. hâl.|Sonuçlar gelecek hafta açıklanacak.
The patient [is being examined] by the doctor.|is examining,examines|Hasta muayene edendir değil, edilendir: is being examined.|Hasta doktor tarafından muayene ediliyor.
Phones must [be switched] off during the flight.|switch,be switching|Yardımcı fiil + be + 3. hâl.|Uçuş sırasında telefonlar kapatılmalıdır.
I [was told] to wait here.|told,was telling|Bana söylendi: was told.|Bana burada beklemem söylendi.
The house [had been sold] before we arrived.|had sold,was selling|Edilgen past perfect: had been + 3. hâl.|Biz varmadan önce ev satılmıştı.
She [was born] in Trabzon.|born,is born|Doğmak her zaman edilgen ve geçmiş zamandır: was born.|O Trabzon'da doğdu.
The email [was sent] yesterday.|sent,was sending|Edilgen geçmiş: was + 3. hâl.|E-posta dün gönderildi.
The children [are taken] to school by bus every day.|take,are taking|Düzenli yapılan iş, edilgen: are + 3. hâl.|Çocuklar her gün okula otobüsle götürülür.
The road [is being built] by a Turkish company.|is building,builds|Şu anda süren iş, edilgen: is being + 3. hâl.|Yol bir Türk şirketi tarafından yapılıyor.
The suspect is said [to be] dangerous.|be,being|is said / is believed + to + fiil.|Şüphelinin tehlikeli olduğu söyleniyor.
I had my hair [cut] yesterday.|cutting,to cut|Başkasına yaptırmak: have + nesne + 3. hâl.|Dün saçımı kestirdim.
We are having the house [painted].|to paint,painting|Başkasına yaptırmak: have + nesne + 3. hâl.|Evi boyatıyoruz.
The match [was cancelled] due to heavy rain.|cancelled,was cancelling|Maç iptal edilendir: was cancelled.|Maç şiddetli yağmur yüzünden iptal edildi.
Two hundred people [are employed] by the company.|employ,are employing|by ile yapan belirtilmiş: are + 3. hâl.|Şirkette iki yüz kişi çalıştırılıyor.
The documents [have been signed].|have signed,are signing|Edilgen present perfect: have been + 3. hâl.|Belgeler imzalandı.
He hates [being told] what to do.|telling,to tell|Edilgen -ing: being + 3. hâl.|Ne yapacağının ona söylenmesinden nefret eder.`],
['ger','-ing · to',`I enjoy [reading] in the evening.|to read,read|enjoy'dan sonra -ing gelir.|Akşamları okumaktan hoşlanırım.
She decided [to leave] early.|leaving,leave|decide'dan sonra to + fiil gelir.|Erken çıkmaya karar verdi.
He is good at [solving] problems.|to solve,solve|Edattan (at) sonra -ing gelir.|Sorun çözmede iyidir.
I want [to learn] German.|learning,learn|want'tan sonra to + fiil gelir.|Almanca öğrenmek istiyorum.
Would you mind [closing] the door?|to close,close|mind'dan sonra -ing gelir.|Kapıyı kapatır mısınız?
They agreed [to help] us.|helping,help|agree'den sonra to + fiil gelir.|Bize yardım etmeyi kabul ettiler.
I'm looking forward to [seeing] you.|see,seen|look forward to'daki to edattır; ardından -ing gelir.|Seni görmeyi dört gözle bekliyorum.
He avoided [answering] the question.|to answer,answer|avoid'dan sonra -ing gelir.|Soruyu cevaplamaktan kaçındı.
We hope [to see] you soon.|seeing,see|hope'tan sonra to + fiil gelir.|Seni yakında görmeyi umuyoruz.
She kept [talking] during the film.|to talk,talk|keep'ten sonra -ing gelir: bir şeyi yapıp durmak.|Film boyunca konuşup durdu.
I can't afford [to buy] a new car.|buying,buy|afford'dan sonra to + fiil gelir.|Yeni bir araba almaya gücüm yetmez.
He suggested [going] by train.|to go,go|suggest'ten sonra -ing gelir.|Trenle gitmeyi önerdi.
You should [see] a doctor.|to see,seeing|should gibi yardımcı fiillerden sonra yalın fiil gelir.|Bir doktora görünmelisin.
She made me [wait] for an hour.|to wait,waiting|make + kişi + yalın fiil: birine bir şey yaptırmak.|Beni bir saat bekletti.
Let me [help] you.|to help,helping|let + kişi + yalın fiil.|Sana yardım edeyim.
I'm used to [getting] up early.|get,got|be used to + -ing: bir şeye alışkın olmak.|Erken kalkmaya alışkınım.
I used to [play] football.|playing,played|used to + yalın fiil: eskiden yapılan alışkanlık.|Eskiden futbol oynardım.
He finished [writing] the report.|to write,write|finish'ten sonra -ing gelir.|Raporu yazmayı bitirdi.
She promised [to call] me.|calling,call|promise'ten sonra to + fiil gelir.|Beni aramaya söz verdi.
It's no use [worrying] about it.|to worry,worry|It's no use + -ing kalıbı.|Bunun için endişelenmenin faydası yok.
I'd like [to order] a coffee.|ordering,order|would like'tan sonra to + fiil gelir.|Bir kahve sipariş etmek istiyorum.
He stopped [smoking] two years ago.|to smoke,smoke|stop + -ing: bir şeyi yapmayı bırakmak.|İki yıl önce sigarayı bıraktı.
We stopped at a shop [to buy] some water.|buying,buy|Amaç bildirirken to + fiil kullanılır.|Su almak için bir dükkânda durduk.
Remember [to lock] the door when you leave.|locking,lock|remember + to: yapılacak işi unutmamak.|Çıkarken kapıyı kilitlemeyi unutma.
I remember [meeting] her years ago.|to meet,meet|remember + -ing: geçmişte olanı hatırlamak.|Onunla yıllar önce tanıştığımı hatırlıyorum.
She is interested in [learning] Spanish.|to learn,learn|Edattan (in) sonra -ing gelir.|İspanyolca öğrenmekle ilgileniyor.
He refused [to answer].|answering,answer|refuse'dan sonra to + fiil gelir.|Cevap vermeyi reddetti.
I don't feel like [going] out tonight.|to go,go|feel like'tan sonra -ing gelir.|Bu gece dışarı çıkmak içimden gelmiyor.
After [finishing] work, he went home.|to finish,finish|Edattan (after) sonra -ing gelir.|İşi bitirdikten sonra eve gitti.
It's difficult [to understand] him.|understanding,understand|It's + sıfat + to + fiil.|Onu anlamak zor.`],
['modal','Modals',`You [should have] called me; I was worried.|must have,would have|should have + 3. hâl: yapılması gerekirdi ama yapılmadı.|Beni aramalıydın; endişelendim.
He isn't here. He [must have] forgotten the meeting.|should have,can have|must have + 3. hâl: geçmiş için güçlü tahmin.|Burada değil. Toplantıyı unutmuş olmalı.
She [can't have] seen us; she didn't even look this way.|must have,should have|can't have + 3. hâl: olmuş olamaz.|Bizi görmüş olamaz; bu tarafa bakmadı bile.
I'm not sure where he is. He [might have] missed the bus.|should have,can't have|might have: olmuş olabilir.|Emin değilim. Otobüsü kaçırmış olabilir.
You [shouldn't have] eaten so much; now you feel sick.|mustn't have,couldn't have|shouldn't have: yapılmamalıydı.|O kadar yememeliydin; miden bulanıyor.
We [could have] won, but we played badly.|must have,can have|could have + 3. hâl: mümkündü ama olmadı.|Kazanabilirdik ama kötü oynadık.
You [needn't have] brought wine; we already had plenty.|mustn't have,couldn't have|needn't have: gerek yoktu ama yapıldı.|Şarap getirmene gerek yoktu; bizde vardı.
The ground is wet. It [must have] rained during the night.|should have,can't have|Kanıta dayalı geçmiş tahmini: must have + 3. hâl.|Yer ıslak. Gece yağmur yağmış olmalı.
I [would have] helped you if you had asked.|will have,must have|Gerçekleşmemiş geçmiş koşul: would have + 3. hâl.|İsteseydin sana yardım ederdim.
He [must] be at home; the lights are on.|can't,mustn't|Şimdi için güçlü tahmin: must + yalın fiil.|Evde olmalı; ışıklar yanıyor.
That [can't] be true; I saw him yesterday.|must,mustn't|Şimdi için olumsuz kesinlik: can't.|Bu doğru olamaz; onu dün gördüm.
You [don't have to] come if you are busy.|mustn't,needn't to|don't have to: zorunlu değil; mustn't ise yasak demektir.|Meşgulsen gelmek zorunda değilsin.
You [mustn't] smoke here; it is forbidden.|don't have to,needn't|mustn't: yasak; don't have to ise gerek yok demektir.|Burada sigara içmemelisin; yasak.
When I was young, I [could] run ten kilometres.|can,am able to|Geçmişteki genel yetenek: could.|Gençken on kilometre koşabilirdim.
The fire spread quickly, but everyone [was able to] escape.|can,is able to|Geçmişte tek seferde başarılan iş: was able to.|Yangın hızla yayıldı ama herkes kaçabildi.
[May] I use your phone?|Must,Would|Kibarca izin isterken May I …? kullanılır.|Telefonunuzu kullanabilir miyim?
You [had better] see a doctor.|would better,have better|had better + yalın fiil: güçlü tavsiye.|Bir doktora görünsen iyi olur.
I [would rather] walk than take the bus.|had rather,would better|would rather + yalın fiil: tercih bildirir.|Otobüse binmektense yürümeyi tercih ederim.
She [used to] live in London, but now she lives in Rome.|was used to,use to|used to: eskiden öyleydi, artık değil.|Eskiden Londra'da yaşardı, şimdi Roma'da.
He [ought to] apologise.|ought,should to|ought to = should; to ile kullanılır.|Özür dilemeli.
They [must have been] very tired after the flight.|must be,can have been|Geçmiş için güçlü tahmin: must have been.|Uçuştan sonra çok yorulmuş olmalılar.
You [should] see that film; it's great.|must have,would|Tavsiye verirken should + yalın fiil.|O filmi izlemelisin; harika.
He [may not] come tonight; he isn't feeling well.|can't have,needn't have|may not: belki gelmez (olasılık).|Bu gece gelmeyebilir; kendini iyi hissetmiyor.
We [didn't need to] wait; the doctor saw us at once.|mustn't,haven't to|didn't need to: gerek yoktu, yapılmadı.|Beklememize gerek kalmadı; doktor bizi hemen aldı.
[Shall] we go for a walk?|Would,Ought|Öneri yaparken Shall we …? kullanılır.|Yürüyüşe çıkalım mı?
You [might] want to check the figures again.|must have,can't have|might: kibar öneri ve olasılık.|Rakamları bir daha kontrol etmek isteyebilirsin.
It [could] rain later, so take an umbrella.|must have,can't|could: gelecekteki olasılık.|Daha sonra yağmur yağabilir, şemsiye al.
He [should be] here by now; the train arrived an hour ago.|should have,can be|should be: beklenen durum.|Şimdiye burada olmalıydı; tren bir saat önce geldi.
I [couldn't have] done it without you.|mustn't have,shouldn't|couldn't have + 3. hâl: sensiz mümkün olmazdı.|Sen olmasan bunu yapamazdım.
She [must be] joking.|can be,must have|Şimdi için güçlü tahmin: must be.|Şaka yapıyor olmalı.`],
['link','Bağlaçlar',`[Although] it was raining, we went out.|Despite,However|although + cümle; despite + isim gelir.|Yağmur yağmasına rağmen dışarı çıktık.
[Despite] the rain, we went out.|Although,However|despite + isim; although + cümle gelir.|Yağmura rağmen dışarı çıktık.
We went out [in spite of] the rain.|although,even though|in spite of + isim (despite ile aynı).|Yağmura rağmen dışarı çıktık.
He was tired; [however], he kept working.|although,despite|however iki cümleyi bağlar ve virgülle ayrılır.|Yorgundu; yine de çalışmaya devam etti.
I'll call you [as soon as] I arrive.|unless,although|as soon as: -er -mez.|Varır varmaz seni ararım.
You won't pass [unless] you study.|despite,whereas|unless = if … not.|Çalışmazsan geçemezsin.
Take an umbrella [in case] it rains.|unless,despite|in case: olur da … diye, önlem için.|Yağmur yağar diye şemsiye al.
She speaks slowly [so that] everyone can understand.|in order to,because of|so that + cümle: amaç bildirir.|Herkes anlayabilsin diye yavaş konuşur.
He went to the shop [in order to] buy milk.|so that,because|in order to + yalın fiil: amaç bildirir.|Süt almak için markete gitti.
We stayed at home [because of] the storm.|because,although|because of + isim; because + cümle gelir.|Fırtına yüzünden evde kaldık.
We stayed at home [because] it was stormy.|because of,despite|because + cümle; because of + isim gelir.|Hava fırtınalı olduğu için evde kaldık.
He is rich, [whereas] his brother is poor.|despite,because|whereas iki zıt durumu karşılaştırır.|O zengin, kardeşi ise fakir.
It was [such] a good film that I watched it twice.|so,too|such + (a) + sıfat + isim + that.|O kadar iyi bir filmdi ki iki kez izledim.
The film was [so] good that I watched it twice.|such,too|so + sıfat + that.|Film o kadar iyiydi ki iki kez izledim.
The coffee is [too] hot to drink.|so,enough|too + sıfat + to: … -emeyecek kadar.|Kahve içilemeyecek kadar sıcak.
He isn't old [enough] to drive.|too,so|sıfat + enough + to: yeterince.|Araba kullanacak kadar büyük değil.
[Even though] he is eighty, he still runs every day.|Despite,However|even though: although'un güçlü biçimi.|Seksen yaşında ama hâlâ her gün koşuyor.
I'll wait here [until] you come back.|unless,despite|until: -e kadar.|Sen dönene kadar burada beklerim.
[While] I was cooking, the phone rang.|During,Despite|while + cümle; during + isim gelir.|Ben yemek yaparken telefon çaldı.
[During] the meeting, nobody spoke.|While,Although|during + isim; while + cümle gelir.|Toplantı sırasında kimse konuşmadı.
You can go out [as long as] you are back by ten.|unless,despite|as long as: -mek şartıyla.|Ona kadar dönmek şartıyla dışarı çıkabilirsin.
[Neither] my brother nor my sister lives here.|Either,Both|neither … nor: ne … ne de.|Ne erkek kardeşim ne de kız kardeşim burada yaşıyor.
You can have [either] tea or coffee.|neither,both|either … or: ya … ya da.|Ya çay ya da kahve alabilirsin.
[Both] my father and my mother are teachers.|Either,Neither|both … and: hem … hem de.|Hem babam hem annem öğretmen.
He didn't study; [therefore], he failed.|however,although|therefore: bu yüzden, sonuç bildirir.|Çalışmadı; bu yüzden kaldı.
[Not only] did he arrive late, but he also forgot the documents.|Neither,Although|Not only başta olursa devrik cümle kurulur: did he arrive.|Yalnız geç gelmekle kalmadı, belgeleri de unuttu.
[Hardly] had I sat down when the phone rang.|No sooner,Although|Hardly … when; No sooner … than. Başta olunca devrik cümle kurulur.|Oturur oturmaz telefon çaldı.
No sooner had we left [than] it started to rain.|when,that|No sooner … than kalıbı kullanılır.|Biz çıkar çıkmaz yağmur başladı.
[If only] I had more time!|Unless,Despite|If only + geçmiş zaman: keşke.|Keşke daha çok vaktim olsa!
It's time we [went] home.|go,will go|It's time + özne + geçmiş zaman.|Artık eve gitme vaktimiz geldi.`]]};
const GR_N=10,GR_NONE='—',_grB={};
function grBank(l){if(_grB[l])return _grB[l];const out=[];for(const[tp,name,raw]of GR[l]||[])raw.split('\n').forEach((ln,i)=>{const[s,d,ex,tr]=ln.split('|'),m=/^(.*)\[([^\]]+)\](.*)$/.exec(s||'');if(!m||!d||!ex)return;out.push({id:tp+':'+i,tp,name,pre:m[1],ans:m[2],post:m[3],opts:d.split(',').map(x=>x.trim()).filter(Boolean),ex,tr:tr||''})});return _grB[l]=out}
function grTopics(l){return(GR[l]||[]).map(([id,name])=>({id,name}))}
function gramLang(){let l='';try{const s=lessonWordStudy;if(s&&s.lesson)l=s.lesson.l;else l=dkParse(studyDeck).lg}catch(_){}return GR[l]?l:lang()}
function grSt(l){const g=D.gram=D.gram||{},s=g[l]=g[l]||{};s.t=s.t||{};s.q=s.q||{};s.off=s.off||{};return s}
function grLv(l,tp){return(grSt(l).t[tp]||{}).lv||1}
// Tur: zayıf konudan daha çok soru; konu içinde önce son yanlış yapılan, sonra hiç sorulmayan, sonra az bilinen
function grPick(l){const S=grSt(l),B=grBank(l),T=grTopics(l).filter(t=>!S.off[t.id]),W=T.map(t=>5-grLv(l,t.id)),sum=W.reduce((a,b)=>a+b,0)||1,out=[];
 const rank=x=>{const v=S.q[x.id];return v===0?0:v===undefined?1:1+v};
 T.forEach((t,i)=>{const n=Math.max(1,Math.round(GR_N*W[i]/sum)),it=mix(B.filter(x=>x.tp===t.id)).sort((a,b)=>rank(a)-rank(b));out.push(...it.slice(0,n))});/* v1014: konu sayısı arttı; tur 10'dan kısa kalırsa açık konulardan tamamlanır */if(out.length<GR_N){const on=new Set(T.map(t=>t.id)),rest=mix(B.filter(x=>on.has(x.tp)&&!out.includes(x))).sort((a,b)=>rank(a)-rank(b));out.push(...rest.slice(0,GR_N-out.length))}return mix(out).slice(0,GR_N)}
function gramPlay(p){const l=gramLang();if(!GR[l]){p.innerHTML=`<div class="box">Gramer soruları şimdilik İngilizce ve Almanca için hazır. ${esc(LNAME[l]||l)} sonra eklenecek.</div>`;return}
 if(!q||q.sm!=='gram'||q.gr!==l)q={sm:'gram',gr:l,list:grLessonPick(l)||grPick(l),i:0,ok:0,bad:0,res:{}};
 if(q.i>=q.list.length)return grEnd(p);const x=q.list[q.i];if(q.cur!==x){q.cur=x;q.done=false;q.opt=mix([x.ans,...x.opts])}
 const lab=o=>o===GR_NONE?'— (artikel yok)':esc(o);
 p.innerHTML=smShell(`<small>${q.i+1} / ${q.list.length}</small><b class="gr-tp"><span class="lvc l${grLv(l,x.tp)}">${grLv(l,x.tp)}</span>${esc(x.name)}</b>`,`<div class="sm-sent">${esc(x.pre)}<span class="sm-gap" id="gap" style="--n:${Math.max(3,Math.min(22,x.ans.length))/* v1014: uzun cevapta (have you been learning) boşluk baştan o kadar geniş; cevap yazılınca satır kaymaz */}" aria-label="boşluk">&nbsp;</span>${esc(x.post)}</div><div class="gr-exp" id="grx" aria-live="polite"></div>`,q.opt.map((o,j)=>`<button type="button" class="sm-opt" onclick="gramAns(${j})">${lab(o)}</button>`).join('')+`<button type="button" class="gr-skip" onclick="gramAns(-1)">Bilmiyorum</button><div id="sf"></div>`);lFit()}
function gramAns(j){if(!q||q.sm!=='gram'||q.done)return;const x=q.cur,l=q.gr,S=grSt(l),ok=j>=0&&q.opt[j]===x.ans,keep=q;q.done=true;
 const ft=document.querySelector('#p .sm-foot');if(ft)ft.style.minHeight=ft.offsetHeight+'px';
 const g=$('#gap');if(g){g.textContent=x.ans;g.className='sm-gap '+(ok?'ok':'bad')}
 document.querySelectorAll('#p .sm-opt').forEach((b,i)=>{if(q.opt[i]===x.ans)b.classList.add('ok');else if(i===j)b.classList.add('bad');else b.hidden=true;b.disabled=true});const sk=document.querySelector('#p .gr-skip');if(sk)sk.hidden=true;
 const e=$('#grx');if(e)e.innerHTML=`<b>${esc(x.ex)}</b>${x.tr?`<small>${esc(x.tr)}</small>`:''}`;
 // seviye: 4 doğru üst üste → +1; 2 yanlış üst üste → −1
 const T=S.t[x.tp]=S.t[x.tp]||{lv:1,c:0};if(ok){T.c=Math.max(T.c,0)+1;if(T.c>=4){T.lv=Math.min(4,T.lv+1);T.c=0}if(!x.les)S.q[x.id]=(S.q[x.id]||0)+1;q.ok++}else{T.c=Math.min(T.c,0)-1;if(T.c<=-2){T.lv=Math.max(1,T.lv-1);T.c=0}if(!x.les)S.q[x.id]=0;q.bad++;
  // aynı kural başka bir cümleyle iki soru sonra yeniden gelir
  const more=mix(grBank(l).filter(y=>y.tp===x.tp&&!q.list.includes(y)))[0];if(more&&q.list.length<GR_N+4)q.list.splice(Math.min(q.list.length,q.i+3),0,more)}
 const R=q.res[x.tp]=q.res[x.tp]||[0,0];R[ok?0:1]++;save();
 $('#sf').innerHTML='<button type="button" class="known" onclick="smNext()">Devam</button>';if(ok)lPop('Doğru!');lFit();
 try{if(conf().autoSound!==false)speak((x.pre+(x.ans===GR_NONE?'':x.ans)+x.post).replace(/\s+/g,' '),l)}catch(_){}
 if(ok)smAuto(keep,x.pre+x.ans+x.post+x.ex+x.tr)}
function grEnd(p){const l=q.gr,n=q.ok+q.bad,pc=n?Math.round(100*q.ok/n):0;p.innerHTML=smShell('<small>Gramer</small>',`<div class="sm-big">%${pc}</div><div>${q.ok} doğru · ${q.bad} yanlış</div><div class="gr-res">${[...grTopics(l),...Object.keys(GRL).map(k=>({id:'L-'+k,name:GRL[k][0]}))].filter(t=>q.res[t.id]).map(t=>`<div><span class="lvc l${grLv(l,t.id)}">${grLv(l,t.id)}</span><b>${esc(t.name)}</b><small>${q.res[t.id][0]} doğru · ${q.res[t.id][1]} yanlış</small></div>`).join('')}</div>`,'<button type="button" class="known" onclick="q=null;draw()">↺ Yeni tur</button>')}
// Çark menüsü: konular (aç/kapa) ve seviyeleri
function grSoHtml(){const l=gramLang(),S=grSt(l);if(!GR[l])return'';return`<div class="sorow so-qtypes gr-so" role="group" aria-label="Gramer konuları"><span class="so-qlabel">Konular · ${esc(LNAME[l]||l)}</span>${grTopics(l).map(t=>`<label><input type="checkbox" data-t="${t.id}" ${S.off[t.id]?'':'checked'} onchange="grTopicSet(this)"> ${esc(t.name)} <span class="lvc l${grLv(l,t.id)}">${grLv(l,t.id)}</span></label>`).join('')}</div><p class="gr-note">Dört doğru üst üste konunun seviyesini yükseltir. Zayıf konudan daha çok soru gelir.</p>`}
function grTopicSet(el){const l=gramLang(),S=grSt(l);if(el.checked)delete S.off[el.dataset.t];else S.off[el.dataset.t]=1;if(grTopics(l).every(t=>S.off[t.id])){delete S.off[el.dataset.t];el.checked=true;toast('En az bir konu açık olmalı.');return}soChanged('gram')}

// v1008 (Pilot 26.12: "dersten gramer çalışırken dersin içinde kullanılan yapılar sorulsun, basit genel sorular değil"; kılavuz G5, G2'yi dersten çalışma için değiştirir).
// DERSTEN çalışırken sorular dersin KENDİ cümlelerinden kurulur. Yapay zekâ yok: yalnız cevabı metinde yazan ve yanlış seçenekleri HER bağlamda yanlış olan kalıplar (tek doğru cevap, G2'nin özü korunur).
// İngilizce: edilgen / 3. hâl (was killed), özne–yardımcı fiil uyumu (was/were, has/have), edattan sonra -ing, who/which, a/an. Almanca: cümledeki artikel, fiil uyumu. Fiilin yalın hâli yalnız sözlükte varsa kullanılır (uydurma kelime çıkmaz).
const GRL={pas:['Edilgen · 3. hâl','be / have + fiilin 3. hâli: edilgen ya da tamamlanmış yapı (was killed, has been used).'],agr:['Özne · yardımcı fiil','Yardımcı fiil özneye uyar: tekilde was / is / has, çoğulda were / are / have.'],ing:['Edattan sonra -ing','Edattan (for, after, by, without…) sonra gelen fiil -ing alır.'],rel:['who · which','İnsanı anlatan yan cümle who ile, nesneyi ya da olayı anlatan which ile başlar.'],an:['a · an','Sesli harf sesiyle başlayan kelimeden önce an, ötekilerden önce a gelir.'],dart:['Artikel (cümlede)','Artikel, ismin cinsine ve cümledeki hâline (Nominativ, Akkusativ, Dativ, Genitiv) göre değişir.'],dagr:['Fiil uyumu','Çekimli fiil özneye uyar: tekilde ist / hat / wird, çoğulda sind / haben / werden.']};
const GRL_BE=new Set('am is are was were be been being'.split(' ')),GRL_HV=new Set('has have had'.split(' ')),GRL_ADV=new Set('not also already never still just been being now reportedly'.split(' ')),GRL_BASE=new Set("to not n't will would can could may might must should shall did does do".split(' ')),GRL_PREP=new Set('for after before by without of from despite while on in'.split(' ')),GRL_NOING=new Set('morning evening building meeting feeling thing nothing something anything everything during spring string ceiling wedding king ring wing sing bring'.split(' ')),
 GRL_AGR={was:['were','been','be'],were:['was','been','be'],is:['are','been','be'],are:['is','been','be'],has:['have','having','be'],have:['has','having','be']},
 GRL_DE={def:['der','die','das','den','dem','des'],ind:['ein','eine','einen','einem','einer','eines']},GRL_DAGR={ist:['sind','sein','seid'],sind:['ist','bin','bist'],hat:['haben','hast','habt'],wird:['werden','wirst','werdet'],wurde:['wurden','wurdest','wurdet'],wurden:['wurde','wurdest','wurdet']};
function grlBase(l,t){try{for(const c of lemmaCands(t,l)){const w=D.words[l+':'+c];if(w&&w.s!=3&&!/\s/.test(c)&&c.length>=3)return c}}catch(_){}return''}
const grlS=b=>/(s|x|z|ch|sh|o)$/.test(b)?b+'es':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ies':b+'s';
const _grlC=new WeakMap();
function grLessonBank(x){if(!x||!GR[x.l])return[];const l=x.l,cu=(x.cues||[]).length?x.cues:null,dv=typeof DV==='undefined'?0:DV,c=_grlC.get(x);if(c&&c.dv===dv)return c.out;const out=[],S=cu?cu.map((q,i)=>[String(q&&q.t||''),i,'cues']):sentsOf(x).map(([a,b],i)=>[x.t.slice(a,b),i,'sentences']);
 for(const[raw,si,kind]of S){const s=raw.replace(/\s+/g,' ').trim(),re=/[\p{L}\p{M}]+(?:['’][\p{L}\p{M}]+)*/gu,T=[];let m;while((m=re.exec(s)))T.push([m[0],m.index]);if(T.length<4/* v1013 (Pilot 26.12): en az 4 kelimelik cümle (eskiden 6; Nicos Weg gibi kısa cümleli derste soru çıkmıyordu) */||T.length>26)continue;
  const add=(tp,j,opts,n)=>{const[tok,at]=T[j],e=at+(n||tok).length,ans=s.slice(at,e),cap=/^\p{Lu}/u.test(ans)&&j===0,O=[...new Set(opts)].filter(o=>o&&o.toLowerCase()!==ans.toLowerCase()).map(o=>cap?o.charAt(0).toUpperCase()+o.slice(1):o).slice(0,3);if(O.length<2)return;let tr='';try{tr=lessonTranslation(x,si,kind,'tr')||''}catch(_){}out.push({id:'L:'+si+':'+at,les:1,si,tp:'L-'+tp,name:GRL[tp][0],pre:s.slice(0,at),ans,post:s.slice(e),opts:O,ex:GRL[tp][1],tr})};
  for(let j=0;j<T.length;j++){const t=T[j][0],lo=t.toLowerCase(),p=j?T[j-1][0].toLowerCase():'',p2=j>1?T[j-2][0].toLowerCase():'',nx=j+1<T.length?T[j+1][0]:'',gap=j?s.slice(T[j-1][1]+T[j-1][0].length,T[j][1]):'';if(/['’]/.test(t))continue;
   if(l==='en'){
    if(j&&/^\s+$/.test(gap)&&(GRL_BE.has(p)||GRL_HV.has(p)||(GRL_ADV.has(p)&&(GRL_BE.has(p2)||GRL_HV.has(p2))))&&lo.length>=4&&(/ed$/.test(lo)||(IRR_EN[lo]&&IRR_EN[lo]!==lo&&!GRL_BE.has(lo)&&!GRL_HV.has(lo)))){const b=IRR_EN[lo]&&D.words['en:'+IRR_EN[lo]]?IRR_EN[lo]:grlBase(l,lo);if(b&&b!==lo&&!GRL_BE.has(b))add('pas',j,[b,grlS(b)])}
    else if(j&&GRL_AGR[lo]&&t===lo&&!((lo==='have'||lo==='be')&&GRL_BASE.has(p))&&!/[,;:]\s*$/.test(gap)&&p!=='there'&&!/^(i|you|if|who|which|that)$/.test(p))add('agr',j,GRL_AGR[lo]);
    else if(j&&/^\s+$/.test(gap)&&/ing$/.test(lo)&&lo.length>=6&&!GRL_NOING.has(lo)&&(GRL_PREP.has(p)||(p==='not'&&GRL_PREP.has(p2)))&&p!=='on'&&p!=='in'){const b=grlBase(l,lo);if(b&&b!==lo)add('ing',j,[b,'to '+b,grlS(b)])}
    else if(j>1&&(lo==='who'||lo==='which')&&t===lo&&nx&&!/^(is|are|was|were|do|does|did)$/.test(p)&&/^\p{L}/u.test(p))add('rel',j,lo==='who'?['which','what','where']:['who','what','where']);
    else if((lo==='a'||lo==='an')&&t===lo&&nx&&/^\p{Ll}/u.test(nx)&&!/^(few|little|lot|bit|couple)$/i.test(nx))add('an',j,[lo==='a'?'an':'a',GR_NONE])}
   else if(l==='de'){const fam=GRL_DE.def.includes(lo)?GRL_DE.def:GRL_DE.ind.includes(lo)?GRL_DE.ind:null;if(fam&&nx&&(j===0||t===lo))add('dart',j,mix(fam.filter(o=>o!==lo)));else if(j&&GRL_DAGR[lo]&&t===lo&&j<T.length-1)add('dagr',j,GRL_DAGR[lo])}}}
 _grlC.set(x,{dv,out});return out}
// Tur: her yapıdan en çok 3 soru, aynı cümleden tek soru; "a · an" en çok 1 (kolay). Derste 4'ten az soru çıkarsa hazır sorularla tamamlanır.
function grLessonPick(l){let x=null;try{const s=lessonWordStudy;if(s&&s.lesson&&!s.dict&&s.lesson.l===l)x=s.lesson}catch(_){}if(!x)return null;const B=mix(grLessonBank(x));if(!B.length)return null;/* v1013: az soru çıkıyorsa çıktığı kadar; hazır soruyla doldurulmaz. Hiç çıkmazsa hazır tur */const out=[],per={},used=new Set(),S=grSt(l);
 const ord=[...new Set(B.map(b=>b.tp))].sort((a,b)=>(grLv(l,a)-grLv(l,b))||(a==='L-an')-(b==='L-an'));
 for(let r=0;r<3&&out.length<GR_N;r++)for(const tp of ord){if(out.length>=GR_N)break;if((per[tp]||0)>=(tp==='L-an'?1:3))continue;const it=B.find(b=>b.tp===tp&&!used.has(b.si));if(!it)continue;used.add(it.si);per[tp]=(per[tp]||0)+1;out.push(it)}
 return mix(out)}
