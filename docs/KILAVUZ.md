<!-- Lexora Kılavuzu: Pilot'un belgesinin kopyası (https://claude.ai/artifact/UbrJHAp2YojoDqtW1jdZRL). Pilot belgeyi okur ve düzeltir; ikisi farklıysa BELGE geçerlidir. Kuralı değiştiren sürüm ikisini de günceller. -->
# Lexora Kılavuzu

25 Ara 2026 · @Pilot

## 1. Kılavuz nasıl işler

Lexora’da neyin nasıl görüneceğini ve çalışacağını bu kılavuz belirler. Kod, not veya eski bir konuşma kılavuzla çelişirse kılavuz geçerlidir.

1. **Yeni iş gelince önce çakışma aranır.** İstek bir kuralla çelişiyorsa Claude kural numarasını söyler: “Bu, O4 ile çakışıyor; hangisi kalsın?”
2. **Son sözü Pilot söyler.** Kural yalnız onun kararıyla değişir. Yeni karar eskisinin yerine yazılır ve tarihi güncellenir.
3. **Kural bütünüyle uygulanır.** Bir değişiklik bütün okuma modlarında, bütün dillerde ve o öğenin her türünde yapılır. Kısmen yapıldıysa açıkça söylenir.
4. **Test kurala bağlanır.** Dokunulan her kuralın testi yayından önce geçer. Testi olmayan kurala önce test yazılır.
5. **Kılavuz aynı sürümde güncellenir.** Yeni davranış yayınlanıp kuralı sonraya bırakılmaz. Yapılan iş, ilgili bölümün “Yapılan işler” tablosuna en üste yazılır: tarih, sürüm, ne değişti, nerede.

### Çakışma çıkınca

Kılavuz engel değildir. Hiçbir istek “kılavuzda var, yapamam” diye geri çevrilmez; Pilot’un yeni talimatı eski kuraldan önce gelir. Claude şunları söyler:

1. **Neyle çakışıyor:** “Daha önce şöyle karar vermiştik (O4, 24 Aralık).”
2. **Ne etkilenir:** Etki tablosundan, değişecek öteki yerler.
3. **Çözüm önerisi:** “Şöyle çözelim” ya da “Eski kuralı da buna göre güncelleyelim mi?”

Çakışma küçükse Claude en uygun yolu seçer, işi bitirir ve ne seçtiğini söyler. Veri kaybı veya görünür bir davranış değişikliği varsa önce sorar.

### Sekmeler

- **Kurallar:** Pilot’un kararları ve testlerin durumu.
- **Uygulama haritası:** Her parçanın bugün ne yaptığı.
- **Etki tablosu:** Bir yere dokununca denetlenecek yerler ve testler.
- **Çakışmalar:** Bulunan çelişkiler ve öneriler.

Pilot bu belgeyi okur ve düzeltir. Yapay zekâlar aynı metnin GitHub’daki kopyasını okur: `docs/KILAVUZ.md`. Kuralı değiştiren her sürüm ikisini birlikte günceller.

Tablolardaki **Durum**, 25 Aralık 2026’da v940–v946 üzerinde bakılan sonuçtur:

- **Geçti:** Kuralla ilgili otomatik test geçti. Testler bilgisayarda çalışır, telefonda görülmüş sayılmaz.
- **Kırık:** Test geçmiyor. Hata uygulamada da olabilir, eskimiş testte de.
- **Aykırı:** Uygulama kurala uymuyor.
- **Test yok:** Bu kural için çalıştırılmış bir test yok.

## 2. Okuma ekranı ve öbekler

Cümle, sayfa ve kaydırma modları bütün dillerde aynı görünür ve aynı davranır.

| No | Kural | Durum |
| --- | --- | --- |
| O1 | Mavi yeni kelimedir. 1–4. seviye sarıdır, seviye arttıkça açılır; 4. seviye noktalı çizgidir. Bilinen kelime işaretsiz, özel ad pembedir. | Geçti |
| O2 | Kelime altı anlam, kelimenin o cümledeki anlamıdır. Kelimenin rengi de o anlamın seviyesini gösterir. | Geçti |
| O3 | Eklenmemiş öbek önerisi tek parça soluk mavi zeminle görünür, alt çizgi olmaz. Mavi kelime sayısına girmez, ayardan kapatılır. | Geçti |
| O4 | Öbek ve içindeki kelimeler ayrı derecelenir, ayrı boyanır. Öbek 1–3. seviyede kelimelerin arasından da geçen tek parça sarı zemindir, 4. seviyede kesintisiz ince noktalı çizgidir. İçindeki her kelime kendi seviyesinin renginde küçük bir kutudur: yeni ise mavi, biliniyorsa kutusuz. Kelime öbekle aynı seviyedeyse kutu çizilmez, öbek tek parça görünür; kutunun çevresinde koyu ya da açık çizgi yoktur (Pilot 27.12 22:34, “Wie lange”, v1097; önce aynı seviyede de ayrı kutu çiziliyordu). Kalın alt çizgi yoktur, bilinen öbek işaretsizdir. (Eski hâli: kelimenin seviyesi öbeğin içinde görünmezdi; Pilot 25.12’de değiştirdi.) | Geçti (v960); telefonda görülmedi |
| O5 | Öbek kelimeden önce gelir: öbeğin altında tek anlam yazar, kelimelerin ayrı anlamı yazmaz. | Geçti |
| O6 | Yan yana duran iki kelime cümlede öbek değilse öbek sayılmaz (“a plane you would take / on vacation”). | Geçti (v946); tanımlı kalıplar için |
| O7 | Öbek eklemek kullanıcının seçimidir. Bilinen sayısına ancak eklenip “bildim” denince girer. | Test yok |
| O8 | Ders üst satırındaki düğmelerin sırası ve yeri her modda aynıdır; mod değişince hiçbir şey kaymaz. | Geçti |
| O9 | Yazı ekran dışına taşmaz. Sayfa modunda cümle ile çevirisi ayrılmaz. | Geçti |
| O10 | Kart kapanınca okuduğun yer değişmez. | Geçti |
| O11 | Tamamı başka dilde olan cümlenin kelimeleri mavi olmaz. | Geçti |
| O12 | Kelime yalnız ders içinde dokununca kopyalanır. | Test yok |
| O13 | Araya kelime giren öbek tek öbektir (“blow it up”, “rufe dich morgen an”): altında öbeğin anlamı yazar, sözlüğe kök biçimiyle (blow up, anrufen) eklenir. Zamir öbekle birlikte boyanır; araya giren isim kendi rengini ve anlamını korur. | Geçti (v948); telefonda görülmedi |
| O14 | “Bu dersteki kelimelerin” listesinde kutuya dokununca kart açılır, kutunun ok biçimli sağ ucu kelimenin geçtiği cümleye götürür. Kelime birden fazla cümlede geçiyorsa her basış sıradaki cümleye gider, sondan sonra başa döner; ucun içindeki “1/3” sıradaki cümleyi gösterir. Liste yeniden açılınca kaldığı yerdedir. Uzun anlam satırı kaydırmaz. “Kelimeler” başlığının sağındaki − + düğmeleri yalnız kelime listesinin boyunu değiştirir (%70–%115), süzgeç kutuları aynı kalır; seçim hatırlanır, boy değişmişse yanında çıkan “Varsayılan” eski boya döndürür. Bir pencere açıkken “çalan cümleye dön” düğmesi görünmez. Süzgeç kutuları tek ölçüdedir: iki sütun, hepsi aynı yükseklik, ad solda tek satır, sayı sağda; sayı büyüyünce kutu büyümez. Listeden yok sayılan, geri alınan ya da maviye döndürülen kelimenin rengi arkadaki metinde o anda değişir; nereden yok sayıldığı fark etmez. | Geçti (v961); telefonda görülmedi |
| O15 | Ders kaldığı yerde açılır. Biten ders sonda açılır ve sonda kalır; ancak kullanıcı oynatırsa baştan başlar. Bir cümleye dokunursa oradan sürer. | Geçti (v958); telefonda görülmedi |
| O16 | Cümle modunda cümlenin yeri uzunluğuna bağlıdır. Kısa ve orta cümle hep aynı yerden, üst kenarla ortanın arasından başlar. Cümle uzadıkça yukarı çıkar; çok uzunsa düğmelerin altındaki ilk boşluktan başlar, düğmelere yapışmaz. Alttaki kelime listesi cümlenin yerini değiştirmez. | Geçti (v962); telefonda görülmedi |
| O17 | Üst satırda sürenin üstünde dersin kaç kez dinlendiği yazar. Süre ve sayaç öbür düğmelerle aynı boy kutuda, ortalıdır; ders hiç dinlenmemişse sayaç (0) görünmez. Ders sonuna gelince, en az yarısı gerçekten çalmışsa 1 artar; ileri atlama sayılmaz. Playlist’te dinlenen de sayılır, YouTube uygulamasında dinlenen sayılmaz. Oynat tuşu tekrar tuşunun hemen solundadır; video gizliyken ya da alt çubuk kapalıyken görünür. | Geçti (v993); telefonda görülmedi |
| O18 | Akan çizgi her okuma modunda okunan kelimenin hemen altındadır; çeviri açık da olsa kapalı da olsa, cümle satır ortasında da başlasa. | Geçti (v971); telefonda görülmedi |
| O19 | Cümle çevirisi bütün okuma modlarında aynı görünür (Ayarlar → Görünüm’deki örnek gibi): solunda renkli çizgi, çizgi cümlenin hizasında, yazı tipi ders metniyle aynı. Baştaki renkli çizgi isteğe bağlıdır: Ayarlar › Çeviri’den ya da ders içi Ayarlar › Okuma › Çeviri’den kapatılır; kapalıyken yalnız çizgi kalkar (Pilot 26.12; önce çizgi zorunluydu). | Geçti (v994); telefonda görülmedi |
| O20 | Cümle modunda parmakla kaydırma ekranın her yerinden çalışır: cümle, çeviri, kelime satırı ve alttaki boşluk. Akan çizgi yazının başladığı yerden başlar, soldaki boşluğa taşmaz. | Geçti (v982); çizgi için test yok; telefonda görülmedi |
| O23 | Okuma modu üçtür: Sayfa, Kaydırma, Cümle. Ders içindeki mod menüsü ile Ayarlar aynı üç modu aynı sırada gösterir. “Dinle ve tekrar et” mod değil alıştırmadır; ders içi menüde çizgiyle ayrılmış “Alıştırma” başlığı altındadır. Kaydırma modunda önceki cümlenin kesik parçası düğmelerin altında görünmez; ilk cümle (başlık) ve çalan cümle düğme satırına yapışmaz, yazı boyu ve satır aralığı ne olursa olsun üstte en az 22 px pay kalır. | Geçti (v995); telefonda görülmedi |
| O24 | Özel ad cümle başında da tanınır (İngilizce ve Rusça; Almanca’da isimler büyük yazıldığı için bu kural yok). Cümle başındaki büyük harfli kelime şu üç ipucundan biri varsa addır: hemen ardından sözlükte olmayan büyük harfli bir kelime geliyor (Raffi Berg, Jaroslav Lukiv); aynı kelime derste cümle ortasında da büyük harfle geçiyor; dersin Türkçe çevirisinde cümle ortasında aynen duruyor. Sözlüğündeki kelime ve derste küçük harfle de geçen kelime ad sayılmaz. Metindeki renk ile kelime listesindeki “Ad / gereksiz?” aynı sonucu verir. | Geçti (v1000); telefonda görülmedi |
| O25 | Sayfa modunda “1 cümle ileri / geri” sayfanın son (ilk) cümlesinde sonraki (önceki) sayfaya geçer ve o sayfanın ilk (son) cümlesinden sürer; okuma açıksa okumaya devam eder. Kart düzenleyici açıkken dersin alt çubuğu gizlenir (Kaydet örtülmez). Uygulamadaki resimlerde tarayıcının “Resmi kopyala / indir / paylaş” menüsü çıkmaz; uzun basınca yalnız büyütme açılır (R8). | Geçti (v1002, v1005); telefonda görülmedi |
| O26 | Ders ayarları (alt çubuktaki çark) her açılışta en baştan açılır: bölümler kapalı, liste en üstte. Açıkken bir seçenek değişince yerinde kalır. | Geçti (v1008); telefonda görülmedi |
| O27 | “Cümle” takip çizgisi ile kelime altı anlam birbirine değmez: çizgili cümlede anlam çok az aşağıda durur. Öteki takip biçimleri ve çizgisiz cümleler değişmez. | Geçti (v1009); telefonda görülmedi |
| O28 | Cümle modunda cümlenin altındaki liste metinle aynı şeyi gösterir: metinde sarı olan her kelime listededir, bilinen ya da özel ad görünen listede kelime satırı olmaz; kelimenin kaydı çekimli biçim olsa da (ways → way). Metinde önerilen öbek (soluk mavi) listede soluk satırdır, + ile eklenir. Metin dersinde ve sesli / videolu derste liste tek işlevden kurulur (`lxSentWords`). Üstteki ilerleme çubuğu ekran yeniden çizilince baştan kayarak gelmez. | Test geçti (v1024); telefonda görülmedi |
| O29 | Sayfa modunda sayfa, sığdığı kadar cümleyle dolar. Sığan cümle normal hâliyle (renkli, dokunulur) o sayfadadır, sığmayan sonraki sayfaya geçer; soluk “sonraki cümle” önizlemesi yoktur (Pilot 26.12). Alt çubuk küçülünce sayfa dolar, çeviri ya da kelime altı anlam yer kaplayınca son cümle sonraki sayfaya geçer; hiçbir cümle atlanmaz ya da iki sayfada görünmez. | Test geçti (v1031); telefonda görülmedi |
| O30 | İki kelimenin arasında virgül, uzun tire (–, —), parantez ya da üç nokta varsa öbek sayılmaz (kısa tireyle yazılan birleşik kelime tek kelimedir, engel değildir: well-known, raz-de-marée): “Several months later, on November 30” cümlesinde “later on” yoktur. Kayıtlı öbek, soluk mavi öneri, ders ve cümle listesi aynı kuralı kullanır; bütün diller. İstisna: virgülü yazım kuralı gereği içinde olan bağlaçlar (потому, что; для того, чтобы; ohne, dass). “так, как / так, что” başka anlamda olduğu için istisna değildir (Pilot 26.12). | Geçti (v1032); telefonda görülmedi |
| O31 | Okuma modu (Sayfa, Kaydırma, Cümle) değişince okunan cümleden devam edilir: Sayfa ve Kaydırma’da o cümle en üsttedir, Cümle modunda o cümle açılır; kaç kez geçilirse geçilsin kaymaz. Yer, ekranın en üstündeki cümledir; okuma sürüyorsa okunan cümledir ve okuma oradan sürer. Metin dersinde yer tektir, ders başka modda yeniden açılınca da aynı cümlededir. Sesli / videolu derste de aynıdır (Pilot 26.12). | Test geçti (v1033); telefonda görülmedi |
| O32 | Bir kelimenin bir cümlede görünen seviyesi her yerde aynıdır ve tek yerden okunur (`lxShown` / `ctxLv`): metindeki renk, cümlenin altındaki liste, balonun rozeti, balonun seviye düğmeleri, ders kelime listesi. Seviye değişince hepsi aynı anda değişir. Kayıt köke bağlıysa durum kökten okunur; kendi kartı olan çok anlamlı biçimde (advances, makes) biçimin o cümledeki anlamı kökün hangi anlamına bağlıysa onun seviyesidir, bağlı değilse biçimin kendi anlamınındır; yazan da aynı yere yazar. Cümledeki anlamı belli olmayan biçimde 1. anlam geçerlidir (Pilot 26.12, advances: metinde 4, listede 1; Makes: üstte ✓, altta 2: “Kesin çözüm yapamadın hâlâ”). Test bütün kayıt biçimlerini (köke bağlı, kendi kartı olan, tek / çok anlamlı, biçimi bilinen) ve her birinde seviye değiştirmeyi dener. | Geçti (v1034; 63 durum × 5 yüzey, ayrıca 440 durumluk elle tarama); telefonda görülmedi |
| O33 | Kelime altı anlam seçilirken çevirideki kelime karşılıktan çok uzunsa eşleşme sayılmaz (“olanı” ≠ “olasılığının”). “bir” Türkçede her cümlede geçebildiği için en sona kalır: başka hiçbir karşılık çeviride yoksa ve “bir” varsa o geçerlidir (one meter → bir metre) (Pilot 26.12). | Geçti (v1034); telefonda görülmedi |
| O34 | Her nokta cümle sonu değildir. Cümle şu noktalarda bölünmez: sayının içindeki nokta (1.5, 3.14, 4.409), bitişik yazılan adres ve kısaltma (site.com, U.S.A), unvan ve kısaltmalar (Mr. Dr. St. vs. No. 1; bzw. ca. Nr.; г. ул.), ad baş harfleri (J. K. Rowling, z. B.), noktalı kısaltmadan sonra cümle başı olmayan kelime (U.S. Census; ama “…in the U.S. The city…” bölünür). Bütün dillerde ve bütün okuma modlarında aynı (tek işlev: `sentsOf`). Cümlesi değişen dersin çevirileri parmak iziyle taşınır; yanlış bölünmüş cümlelerin çevirisi silinir ve yeniden çevrilir (Pilot 27.12: “1.5 milyon ama cümle nokta bitti anlıyor”). | Geçti (v1039; 23 örnek cümle, ayrıca 3.221 gerçek cümlede karşılaştırma); telefonda görülmedi |
| O35 | “olarak” Türkçe çeviride çok sık geçtiği için tek başına bir anlamı seçtirmez (in → “-e uygun olarak” değil; “bir”, “olan” gibi). Anlamın tamamı “olarak” ise (as → olarak) yine bulunur. Balonda “bu cümlede” anlamı değişince cümlenin altındaki listede o kelimenin satırı hemen güncellenir (seviye, anlam; bu cümlede biliniyorsa satır kalkar), balon açık kalır (O32). Çalışmadan (Cümle kur vb.) derse dönünce kalınan cümle korunur (O31) (Pilot 27.12: “in kelimesini doğru tespit edemiyoruz; değişikliği aşağı hemen yansımıyor”). | Geçti (v1040); telefonda görülmedi |
| O36 | Üst menü normalde hep görünür; metin dersinin Kaydırma modunda da yerinde kalır, okunan cümle menünün altında açılır. “Tam ekran okuma” ayarı (varsayılan kapalı; ders içi Ayarlar › Görünüm ve Ayarlar › Ders ayarları › Okuma modu ve sayfa düzeni) açıkken sağ alttaki ok alt çubukla birlikte üst menüyü de gizler, aynı okla ikisi geri gelir; okunan cümle yerinde kalır. Sayfa, Kaydırma, Cümle modu ve metin / sesli / videolu ders aynıdır; videonun kendisine dokunulmaz. Tam ekranda üstteki oynat tuşu da gizlidir (O8’deki “alt çubuk gizliyken oynat üstte” kuralı ayar kapalıyken geçerli). | Test geçti (v1041); telefonda görülmedi |
| O37 | Karttan dış sözlüğe (DeepL, Tureng, Google Çeviri…) gidip geri dönünce aynı kart, bıraktığın yerde açık durur; Android bu sırada uygulamayı bellekten atıp baştan yüklese de. Kart kapatılınca bir daha kendiliğinden açılmaz; 30 dakikadan sonra dönülürse açılmaz. Bütün diller, dersler ve sözlük ekranı aynıdır (Pilot 27.12: “geri tuşuna basınca okuma metnine dönüyor”). v1042. | Geçti (v1042); telefonda görülmedi |
| O38 | Çevirideki kelime kelimenin iki ayrı anlamında da yazıyorsa (roll: “rulo, yoklama listesi” ve “rulo ekmek, küçük ekmek”; çeviride yalnız “rulo”) çeviri tek başına anlamı kesinleştirmez: kelimenin altında en olası anlam yazar ama anlam “kesin” sayılmaz, yapay zekâya sorulur; iğneyle seçilen ya da yapay zekânın verdiği karar geçerlidir. Çeviride anlamı ayıran ikinci kelime de varsa (“rulo” + “ekmek”) anlam eskisi gibi kesindir (Pilot 27.12). | Test geçti (v1045); telefonda görülmedi |
| O39 | Cümle modunda üst satırda, öbür düğmelere bitişik “bitince sıradakine geç” düğmesi vardır (metin, sesli, videolu ders; alt çubuk açıkken tekrar tuşunun, oynat tuşu görünürken onun hemen solunda): dolu turkuaz » açık, çerçeveli ›| kapalı. Ayarlardaki seçenekle aynı kayıttır. Kapalıyken cümle nereden başlatılırsa başlatılsın (oynat tuşu, tekrar, kelime kartından dönüş, ±5 sn) kendi sonunda durur; sesli / videolu derste oynat’a yeniden basınca sıradaki cümleye geçilir ve onun sonunda durulur. “Cümleyi tekrarla” açıksa tekrar geçerlidir. “Takip yok” seçiliyken cümle zaten kendiliğinden geçmediği için düğme çıkmaz. Düğme yalnız Cümle modundadır; öbür düğmelerin yeri modlar arasında değişmez (O8), oynat tekrar tuşunun hemen solunda kalır (O17) (Pilot 27.12). Üst satırdaki yazılar (Mavi, Sarı, Kapalı) okuma yazı tipinden etkilenmez, kutusuna sığar ve ortalıdır (v1052). | Test geçti (v1048); telefonda görülmedi |
| O40 | Karta geçen örnek cümle okuma ekranıyla aynı yerden bölünür (O34); 1.5, Mr., U.S. cümleyi kesmez. Yarım kaydedilmiş eski örnekler bir kez onarılır; resimli ve Anki notlu hazır karta dokunulmaz. Uygulama yenilenince metin dersi kaldığı okuma modunda açılır. | Test geçti (v1053); telefonda görülmedi |
| O41 | Cümle modunda cümlenin altındaki listede seviye dairesine dokunmak, cümlede o kelimeye dokunmakla aynı pencereyi açar; pencere cümledeki kelimenin değil, dokunulan dairenin yanında açılır ve oku daireyi gösterir (v1057): anlamlar, resim, bu cümledeki anlamın seviyesi, Sözlük (metin, sesli, videolu ders). Satırın başka yerine dokununca eskisi gibi sözlük kartı açılır. Kelime cümlede bulunamıyorsa (öbek satırı) eski küçük seviye seçici açılır. Önceki karar (v728, v962: dairede küçük seviye seçici, altında Sözlük / Yok say) bu listede bununla değişti; çok anlamlı kelimede “Yok say” artık Sözlük’ten yapılır (Pilot 27.12). | Test geçti (v1054); telefonda görülmedi |
| O42 | Mavi kelimenin cümledeki kısa anlamı tek yerden okunur: önce saklı karar, sonra cümlenin çevirisiyle eşleşen karşılık. Kelimenin altı, cümle listesi ve balon aynı anlamı gösterir; karar değişince liste de hemen değişir. Çekimli kelimede (bought, checks) kökün karşılıklarına da bakılır. Unvandan sonra gelen ad (Mr. Brown) “özel ad” yazar. Aynı karşılık iki kez yazılmaz (Kız çocuğu, kız çocuğu). Cümle modunda çeviri en az 15 px, liste anlamı en az 13 px’tir. Metin ve video, bütün diller aynı. | Test geçti (v1058); telefonda görülmedi |
| O43 | Cümle listesinde düğmeler kelimenin üstüne binmez: kelime ile düğmeler yan yana sığmıyorsa (büyük yazı, uzun kelime) düğmeler birlikte ikinci satıra, sağa iner. Olağan yazı boyunda satır tek sıradır. Anlam yerleştirilince (yapay zekâ, Drive, elle) mavi ve sarı kelimenin satırı aynı anda değişir (O42). Metin ve video aynı. | Test geçti (v1064); telefonda görülmedi |
| O44 | Cümle modunda kelime balonu, sığıyorsa cümlenin Türkçe çevirisinin altında açılır; çeviri okunur kalır. Sığmıyorsa kelimenin yanında açılır. Çeviride birden çok karşılık geçiyorsa en tam olanı gösterilir (kontrol değil, kontrol etmek). Metin ve video aynı. | Test geçti (v1065); telefonda görülmedi |
| O45 | Okumada görünen anlam kelimenin kartında yoksa kart bunu en üstte “Bu cümlede” satırıyla gösterir. Kart kendiliğinden değişmez; “Karta ekle” ile eklenir (Pilot 27.12). | Geçti (v1074) |
| O46 | Telefon yatayken geri ve ana sayfa düğmeleri ders başlığının yanında durur, ayarlar kesilmeden kayar, kartta anlam ilk bakışta görünür. Bildirimler hiçbir çalışma düğmesini örtmez (Pilot 27.12). | Geçti (v1074) |
| O47 | Birden çok kelimelik özel ad (White House, Weißes Haus, Белый дом, Casa Blanca) tek addır: altında adın tek anlamı (Beyaz Saray) yazar, cümle listesinde ve ders kelimelerinde tek “ad” satırıdır, dokununca adın bütünü açılır. İçindeki kelimeler (White) o cümlede ayrı kelime sayılmaz, çalışmaya girmez; kelime derste ad dışında da geçiyorsa (a white house) orada eskisi gibidir. Kullanıcı adı öbek olarak eklerse öbek kuralı (O4, O5) geçerlidir. Bilinen adların Türkçesi adlar.js’tedir; İngilizce ve İspanyolcada listede olmayan adlar da (Golden Gate Bridge) tanınır. Çevirideki karşılık hem ayraçlı (“beyaz (çamaşır)”) hem ayraçsız anlamda varsa ayraçsız olan seçilir (Pilot 27.12). Listede olmayan adın içindeki sıradan kelime (Claude Conjectures → Conjectures) dokununca tek başına açılır; seviye verilirse addan ayrılır, kendi rengini alır; adın bütünü öbür kelimeye dokununca açılır (Pilot 27.12, v1088). Hangi adın pembe olacağını O48 belirler (v1080, v1082): Türkçesi olan listedeki adlar (White House, United States, European Union) artık bu kuralın dışındadır, öbek önerisidir. | Test geçti (v1076, v1080); telefonda görülmedi |
| O48 | Listedeki ad pembe değildir, öğrenilecek öbektir (Pilot 27.12: “Civil War, United States niye pembe? Öz İngilizce, kullanışlı şeyler”; “European Union, Roman Empire kullanılan öbekler, nasıl yok sayarsın”). Türkçesi olan her ad (Civil War, United States, White House, European Union, Roman Empire, New Zealand; Weißes Haus, Белый дом, Casa Blanca) öbek önerisidir: soluk mavi zemin, altında tek anlam (İç Savaş), cümle listesinde + satırı; içindeki kelimeler kendi rengindedir, pembe olmaz ve ad parçası (Zealand) ayrı satır olmaz. Eklenince öbek kuralı (O4, O5) geçerlidir, çekimli yazılışı da bulunur (Weißen Haus). Pembe kalan: çevrilmeyen ad (Wall Street; adlar.js’te @ ile işaretli), tek kelimelik özel adlar ve kişi adları. Listede olmayan büyük harfli dizi (Emancipation Proclamation) yalnız şu üçü birden doğruysa öneridir: her kelimesi ortak kelime listesinde, dersin çevirisi var, dizinin hiçbir kelimesi çeviride aynen durmuyor; çeviride aynen duran (Bill Gates, Golden Gate) ya da çevirisi olmayan derste eskisi gibi addır. Önceki karar (O47, v1076: White House pembe tek ad, içindeki kelime çalışmaya girmez) listedeki adlar için bununla değişti. | Test geçti (v1080, v1082); telefonda görülmedi |
| O49 | Kelimenin altında cümleye uymayan karşılık yazılmaz (mice → fare, “fare avlamak” değil; liegt → durmak, bulunmak). Çevirisi olmayan küçük kelimede görevi yazar (die, dem → belirli artikel). Ayrılan ve dönüşlü fiil o cümlede asıl fiilin anlamını alır: stehe … auf → kalkmak (aufstehen), se levanta → kalkmak (levantarse); kart “Bu cümlede” diye gösterir, kelimenin kendi anlamı kartta kalır. Metin, video, liste, balon ve kart aynıdır (Pilot 27.12). Kartı henüz hazırlanmamış kelimenin ilk anlamı geçicidir: cümlenin çevirisine uyan karşılık varsa o yazar (saw → görmek, runs → yönetmek); elle düzeltilen ya da seçilen anlama dokunulmaz. Özel adın karşılığı ancak çeviride geçiyorsa yazılır, yoksa “özel ad” yazar (Ana) (v1105, Pilot 28.12). Karşılık çevirideki biçime uyar (closes → kapanmak, grew tomatoes → yetiştirmek); çeviride aynen duran ad çevrilmez (Pedro); Perfekt’teki hat, habe “yardımcı fiil”dir; tener hambre, hace frío, can’t bear kalıp olarak önerilir (v1109, Pilot 28.12). | Geçti (v1087) |
| O50 | Öğrenilen (sarı) kelimenin altındaki anlam şu sırayla seçilir: (1) iğneyle seçilen ya da saklı karar, (2) kartın cümlenin çevirisinde geçen karşılığı, (3) kartın ilk anlamı. Karşılık çeviride ancak çekim ekiyle fark ediyorsa “geçiyor” sayılır (hibe ~ hibeleriyle, ulaşmak ~ ulaştığını); benzer başlayan başka kelime sayılmaz (açık ≠ açıklama, güç ≠ güçlü). Bu eşleştirme tek yerdedir (`lxTrFit`), bütün diller ve ekranlar onu kullanır. Köke bağlı biçimin dokununca yazılan hızlı çevirisi (grants → yardım) kökün hiçbir anlamına uymuyorsa yazılmaz, kökün cümledeki anlamı yazılır (hibe): kelimenin altı, cümle listesi ve balon aynı anlamı gösterir. Pilot 27.12: grants “yardım”, on “açık” yanlıştı. | Test geçti (v1088); telefonda görülmedi |
| O51 | Edatın (in, on, by, for, about; in, auf, an, zu; en, por; в, на) altındaki anlam çevirideki benzer kelimeden seçilmez, çünkü Türkçede edat çoğu kez ek olur (hücrelerinde). Dar anlam yalnız cümlede kalıbı varsa geçerlidir: in → “sonra” yalnız süre gelince (in three days), on → “açık” yalnız durum bildirince (the light is on), by → “kadar” yalnız zaman gelince (by Monday). “sonra, önce, açık, kapalı” çeviride aynen durmalıdır (“viral sonrası” sayılmaz). Uymuyorsa çeviride gerçekten geçen başka anlam, o da yoksa temel anlam (içinde) yazılır. Yapay zekânın saklı yanlış kararı da böyle düzelir; iğneyle seçilen anlama dokunulmaz (Pilot 27.12). O50’yi tamamlar. | Test geçti (v1089); telefonda görülmedi |
| O52 | Sayı renktir: ders kartındaki ve kurs kartındaki mavi / sarı sayı, dersin kelime listesi ve ders sonundaki “mavi kelime kaldı” kutusu, metinde o renkte görünen kelimeleri sayar. Özel ad sayılmaz; kökünden tanınan biçim (imitating → imitate) kökünün rengindedir. Kelime değişince sayı hemen yenilenir. Metin, video ve bütün diller aynıdır (Pilot 28.12). Özel ad kararı için sıradan kelime listesi ve tanıtma kalıbı (“me llamo”, “με λένε”) İspanyolca ve Yunancada da vardır (v1111); Almancada isimler hep büyük yazıldığı için bu kural kullanılmaz. | Test geçti (v1110); telefonda görülmedi |

### Yapılan işler: okuma

| Tarih | Sürüm | Ne yapıldı | Nerede | Kural |
| --- | --- | --- | --- | --- |
| 28.12 | v1111 | Sayım ve istatistik bütün dillerde tek kural: İspanyolca ve Yunancaya sıradan kelime listesi ve tanıtma kalıbı; seviye basamakları her dilde aynı; beş dili birlikte deneyen test | ortak.js; lingq.js `PN_CUE`; home.js `lxVocabularyLevel`; common-es.txt, common-el.txt; tools/ortak-kelime; test sayim-diller-ayni-v1111 | A22 O52 D1 |
| 28.12 | v1110 | Biten derste kartta mavi kelime görünüyordu: kart özel adları ve kökü bilinen biçimleri de mavi sayıyordu; bütün sayımlar metindeki renge bağlandı | library.js `lessonStats`, `lxLesNames`, `lxBlueKeys`, `lxCourseGen`; test mavi-sayi-v1110 | O52 L36 |
| 27.12 | v1102 | Ayar değişince sorunun resmi kaybolmuyor; Boşluk’un Karışık / Seçenekli / Yazarak seçimi çark menüsünde | study.js `soChanged`, `soBar`; modes2.js `clozePlay`; test bosluk-ayar-v1102 | A27 |
| 28.12 | v1109 | ChatGPT 7. test turu: Yaz modu dersteki anlamı soruyor ve asıl fiili kabul ediyor; kartta dersin cümlesi ve doğru bayrak; closes, grew, gehört, keine, Pedro; vivar → vivir; haberde fotoğraf kaynağı | index.html `check`; study.js `studyLs`; anlamsec.js `lxGlFall`, `lxFixRoots`; anki.js `cardLang`; phr-es.txt, phr-en.txt; weblesson.js `webCredit`; test rapor7-v1109 | A14 O49 L38 |
| 28.12 | v1105 | ChatGPT 6. test turu: çalışma modları okurken görünen anlamı soruyor; geçici anlam cümleye göre; seine, mir, das ist; Almanca dönüşlü fiiller; özel ad; İspanyolca haberde yutulan boşluk | study.js `studyAsk`; library.js `lessonWordRows`, `lxPurMean`; anlamsec.js `lxProvMean`; phr-de.txt; quiz.js, test.js, modes2.js, weblesson.js; test rapor6-v1105 | A14 O49 L38 |
| 27.12 | v1087 | ChatGPT 5. test turu: yanlış kelime altı anlamlar, ayrılan ve dönüşlü fiil, haber sonu temizliği, Öğren’de kaldığı yer, iki pencerenin ayrı dersi, çift numara, taşan uzun kelime, öbek altındaki pembe çizgi, fiil çekimi açıklaması | anlamsec.js, phr-es.txt (yeni); library.js, lingq.js, weblesson.js, importer.js, quiz.js, gramer.js, index.html; test rapor5-v1087 | O49 A24 L38 E7 K32 |
| 27.12 | v1089 | Edatların kelime altı anlamı (in human cells → içinde, “sonra” değil) | anlamsec.js `lxPrepFix`; library.js `lxCtx`; test edat-anlami-v1089 | O51 |
| 27.12 | v1097 | Aynı seviyedeki kelimenin öbek içindeki kutusu ve çizgisi kalktı; anlamlı kelimeden sonraki virgül satır başına düşmüyor | lexora-theme.css; library.js `lxGlue`; test obek-kutu-v1097 | O4 |
| 27.12 | v1088 | Kelime altı anlam: çekim ekine bakan tek eşleştirici (on artık “açık” değil), köke bağlı biçimde kökün cümledeki anlamı (grants → hibe); pembe adın içindeki kelime tek başına seçilir | lemma.js `lxTrFit`; library.js `lxMeanRec`, `lxFormFits`, `lxNmFree`, `lxRecolor`, `pickPart`; lingq.js `senseOfCtx`, `tokHtml`; adlar.js; test alt-anlam-eslesme-v1088, bicim-alti-anlam-v1088 | O50, O47, A9 |
| 27.12 | v1082 | European Union, Roman Empire, New Zealand gibi adlar da öbek önerisi; pembe yalnız çevrilmeyen ad (Wall Street) ve tek kelimelik adlar | adlar.js (`lxNmIn`, @ yalnız Wall Street); lingq.js `lxPn`; library.js `lxSentWords`, `lessonBlueRows0` | O48 |
| 27.12 | v1080 | Pembe yalnız gerçek özel ad: Civil War, United States, White House gibi sıradan kelimelerden kurulu adlar öbek önerisi oldu | adlar.js (@ işareti, `lxNmVoc`, `lxNmEnt`, `lxNmTr`); phrsug.js `match`, `ents`, `load`; test pembe-yalniz-ozel-ad-v1080, cok-kelimeli-ad-v1076 | O48, O47 |
| 27.12 | v1076 | White House gibi birden çok kelimelik adlar tek ad oldu (altında Beyaz Saray); ayraçlı anlam yerine düz anlam | adlar.js (yeni) `lxNm`; lingq.js `lxPn`, `tokHtml`; library.js `lxWordGloss`, `lxSentWords`, `lessonBlueRows0`, `lessonWordRows`, `lxGlPlain`; lexora-theme.css; test cok-kelimeli-ad-v1076 | O47 |
| 27.12 | v1057 | Listedeki seviye dairesinden açılan kelime penceresi dokunulan dairenin yanında açılıyor (önce cümledeki kelimenin yanında açılıyordu) | library.js `lxRowPeek`, `rowRect`, `place` | O41 |
| 27.12 | v1065 | ChatGPT 3. raporunun kalanı: cümledeki anlam ilk anlam olur, balon çeviriyi örtmez, kart sonu özeti ve geri alma, son ders uyarısı, çöpte ders adları, uzun metin daha hızlı açılır | library.js `lxNewMean`, `lxFillMean`, `lxGlPickCand`, `place`, `rdMeasure`, `lxLastNote`; index.html `fcEnd`, `fcUndo`; lemma.js; trash.js; test rapor3b-v1065 | O44, K31, A23, L33 |
| 27.12 | v1064 | ChatGPT 3. test raporu: ders hemen kaydedilir, anlam yerleşince sarı satır da değişir, büyük yazıda düğme kelimeyi örtmez, sözlük aramasında seviye ve yok sayılan kelime | index.html `save`, feed.js, library.js `lxDecorRefresh`, `lxSentNew`; lemma.js; lexora-buttons.css; test rapor3-v1064 | O43, L32, S12 |
| 27.12 | v1058 | ChatGPT 2. test raporundan: kelime altı ile liste aynı anlamı gösterir, çekimli kelimede kök, tekrar eden karşılık, okunur çeviri; anlam hazırlamada “Listeyi göster” | library.js `lxBlueMean`, `lxGlHit`; lingq.js `lxTrUniq`, `lxFixTrDup`; anlamdepo.js; lexora-theme.css; test anlam-tek-liste-v1058 | O42, K30 |
| 27.12 | v1054 | Cümle modunda listedeki seviye dairesi kelime penceresini açıyor; dersten çalışırken kendi anlam listesi olan biçimde (steht) kökün doğru anlamı soruluyor | library.js `lxRowPeek`, `lessonWordRows` (ri); study.js `studySenseIx` | O41, A14 |
| 27.12 | v1052 | Otomatik geç düğmesi öbür düğmelere bitişik; “Mavi” yazısı kutusunda ortalı (satır okuma yazı tipini devralıyordu); 0.75x hız yazısı kutusuna sığıyor | lexora-buttons.css; library.js `lxSpdLong` | O39, M13 |
| 27.12 | v1053 | ChatGPT test raporundan: Bitir düğmesi ayara uyar, kart cümlesi yarım kalmaz, yenilenince okuma modu korunur | lingq.js `sentenceOf`, `lxFixCutEx`; library.js `blueKnown`, `sKnown`, `lxDotJoin`; index.html; test rapor-duzeltme-v1053 | A21, O40 |
| 27.12 | v1048 | Cümle modunda ekrandan aç/kapat: “bitince sıradakine geç”; kapalıyken oynat tuşu ve karttan dönüş sonrası da cümle sonunda duruyor | library.js `lxAnBtn`, `lxAnSet`, `vlSentStop`, `vlSentArm`; lexora-buttons.css; ai.js | O39, O8, O17 |
| 27.12 | v1044 | DeepL’e giden cümlede dokunulan kelime «…» ile işaretli; “/” olan cümle artık yarıda kesilmiyor | lingq.js `lxMarkSent`, `dictLinks`; test deepl-isaret-v1044 | K29 K27 |
| 27.12 | v1042 | Dış sözlükten dönünce kart açık kalıyor; DeepL’e doğru, tek ve emojisiz cümle gidiyor | lingq.js `lxDictLeave`, `lxDictReturn`, `lxLinkSent`, `lxNoEmoji`; index.html `boot`; test dict-return-v1042 | O37 K27 |
| 27.12 | v1041 | Kaydırma modunda üst menü yerinde kalıyor; “Tam ekran okuma” ayarı (ok üst menüyü de gizler); geç gelen çeviri okunan cümleyi kaydırmıyor; yalnız cümle sırasıyla değişen yer sayfa ve kaydırma modunda da geçerli | library.js `lxFullSync`, `lxFullSet`, `lxFullMoved`, `rdSync`, `rdPosBack`; ai.js; lexora-buttons.css | O36, O31, O8 |
| 27.12 | v1040 | in: “olarak” anlam seçtirmiyor; balondaki anlam değişikliği listeye hemen yansıyor; çalışmadan dönünce cümle korunuyor | lemma.js `MSTOP`; library.js `lxSentRowFix`, `returnFromWordStudy`; test in-anlam-liste-v1040, lesson-build-sentence-v793 | O35 O32 O31 |
| 27.12 | v1039 | Sayı ve kısaltmadaki nokta cümleyi bölmüyor (1.5 million, U.S. Census, Mr., J. K.) | library.js `sentsOf`, `lxDotJoin`; test cumle-nokta-v1039 | O34 O5 |
| 26.12 | v1034 | Görünen seviye tek yerden (advances, Makes); one → bir; kısa tire açıklaması | lingq.js `lxShown`, `lxRichCtx`; lemma.js `lxEffS`; library.js `lxSenseColor`, `lxLinkLevel`, `lxDecorRefresh`, `lxGlIn`, `lxGlCtx`, balon, ders listesi; test gorunen-seviye-v1034 | O32 O33 O30 K22 O2 |
| 26.12 | v1033 | Sayfa / Kaydırma / Cümle modu değişince okunan cümle kalıyor (her mod kendi yerini ayrı tutuyordu; Kaydırma en başa gidiyordu) | library.js `rdAt`, `rdHere`, `rdSwitch`, `rdLocate`, `vlHere`, `vlHereShow`; index.html `setMode` | O31, O15 |
| 26.12 | v1032 | Virgülle ayrılan iki kelime artık öbek sayılmıyor (later, on) | phrsug.js `fit`, `COMQ`; test obek-virgul-v1032 | O30 O6 |
| 26.12 | v1031 | Sayfa modunda soluk sonraki cümle önizlemesi kalktı; sayfa sığdığı kadar cümleyle doluyor, sığmayan sonraki sayfaya geçiyor | library.js `rdPull`, `rdPush`, `rdRoom`, `readPaged` | O29, O25 |
| 26.12 | v1024 | Cümle modu listesi metinle tek kaynaktan (ways metinde sarıydı, listede yoktu); önerilen öbek listede soluk satır; üst ilerleme çubuğu sayfa geçişinde baştan gelmiyor | library.js `lxSentWords`, `lxSentSug`, `sentMode`, `vlSentShow` | O28, Y4 |
| 26.12 | v1000 | Cümle başındaki özel adlar tanınıyor; ders kelimeleri penceresinde süzgeç kutuları tek ölçü (“Özel ad / gereksiz?” adı “Ad / gereksiz?” oldu) | lingq.js, library.js, lexora-theme.css | O24 O14 |
| 26.12 | v996 | Ders kelimeleri penceresi: − + yalnız listeyi ölçekliyor, “Varsayılan” düğmesi geldi, pencere açıkken “çalan cümleye dön” düğmesi gizli | library.js, lexora-theme.css | O14 |
| 26.12 | v995 | Kaydırma modunda başlık ve çalan cümle düğmelerin altına yapışmıyor; ders kelimeleri penceresinde − + ile liste boyu | library.js, icons.js, lexora-theme.css | O23 O14 |
| 26.12 | v994 | Çevirinin başındaki çizgi ayardan açılıp kapanıyor; süre kutusunda sayaç ile süre arası açıldı; ders sonu çalışmasında yalnız dersteki anlam ve resmi; kütüphane dersine ses ekleme kapatıldı | library.js, ai.js, study.js, dersduzen.js, lexora-theme.css | O19 O17 L6 L18 |
| 26.12 | v993 | Süre kutusu düzeldi, 0 sayaç gizlendi, altındaki kesik cümle parçası kalktı; mod menüsü ile Ayarlar aynı üç mod ve aynı sıra | library.js, ai.js, lexora-theme.css | O17 O23 |
| 26.12 | v982 | Listeden yok sayılan kelime metinde hemen değişiyor; çeviri her modda aynı biçimde; cümle modunda kaydırma her yerden; akan çizgi yazıdan başlıyor; ders kelimelerinde kaydırma çubuğu oka binmiyor | library.js `lwDone`, lexora-theme.css | O14, O19, O20 |
| 25.12 | v975 | Videosu ve sesi olan derste video açılamazsa ses kaldığı yerden sürüyor (0:00’dan başlıyordu). Açılıştan sonraki çeviri temizliği oynayan dersi artık durdurmuyor | library.js `vlMediaToggle`; importer.js `fixBadTr` | O15 |
| 25.12 | v971 | Sayfa modunda çeviri kapalıyken akan çizgi kelimenin ilerisinden gidiyordu, düzeldi | library.js `pen2Show` | O18 |
| 25.12 | v962 | Cümle modunda cümle daha yukarıdan başlıyor, uzunluğuna göre yer değiştiriyor; oynat tuşu tekrarın yanına geçti; dinleme sayacı geldi | library.js `lxSentLift`, `lxHearEnd`, `vlRowHtml`; playlist.js | O8, O16, O17 |
| 25.12 | v961 | Ders kelimelerinde kutunun sağ ucu ok oldu; her basış kelimenin sıradaki cümlesine gidiyor | library.js `lwLine`, `lwOcc`, `lwGoRow` | O14 |
| 25.12 | v960 | Öbeğin içindeki kelime kendi seviyesinin renginde görünüyor, öbeğin seviyesi ayrı gösteriliyor | lingq.js `markPhrases`, `ctxSi`; library.js `lxSenseColor` | O4, A9 |
| 25.12 | v958 | Biten ders yeniden açılınca sonda kalıyor; metin dersinin kaydırma modu da yerini saklıyor | library.js `lxFinAt`, `rdPosBack` | O15 |
| 25.12 | v957 | Ders kelimelerinin sağına “cümleye git” oku geldi; uzun anlam iki satıra iniyor, seviye rakamı kaymıyor | library.js `lwLine`, `lwGoRow` | O14 |
| 25.12 | v948 | Araya kelime giren öbekler tanınıyor: blow it up, turn the radio off, rufe … an | phrsug.js `fit`, phr-en/de/ru.txt | O13 |
| 25.12 | v946 | Eklenmiş öbeğin kalın çizgisi kalktı, zemini tek parça oldu | lingq.js, lexora-theme.css | O4 |
| 25.12 | v946 | “take … on vacation”, “come on Monday” gibi kalıplar öbek sayılmıyor | phrsug.js `lxPhNot` | O6 |
| 25.12 | v935 | Ders üst satırı bütün modlarda tek düzen oldu | library.js | O8 |
| 25.12 | v933 | Başka dildeki cümle mavi olmuyor, geri tuşu karta dönüyor | lingq.js, library.js | O10, O11 |
| 24.12 | v906 | Öbek kelimeden önce geliyor | library.js, phrsug.js | O5 |
| 24.12 | v901 | Öbek önerisi soluk mavi zemin oldu | lexora-theme.css | O3 |

## 3. Kelime kartı, seviyeler ve Lexi modu

Bütün dillerde tek kart biçimi vardır ve seviyeler her anlam için ayrı tutulur.

### Kart

| No | Kural | Durum |
| --- | --- | --- |
| K1 | Bir kartta en çok 4 anlam olur (çekirdek fiillerde 6: K23), en sık kullanılan anlam 1. sıradadır. | Test yok |
| K2 | Sıra her yerde aynıdır: Türkçe, İngilizce, sonra ders dilindeki eş anlamlılar. | Test yok |
| K3 | İngilizce satırında eş anlamlı yazar, tanım yazmaz. Tanım yalnız isteğe bağlı bir ayardır. | Geçti |
| K4 | Her kartta sıklık, seviye, konu, ipucu ve resim; her anlam için de ayrı örnek cümle ve çeviri bulunur. | Test yok |
| K5 | Örnek cümle canlı ve akılda kalıcıdır, anlamı öğretir ve tek resimle çizilebilir. | Elle bakılır |
| K6 | Cümlenin yanındaki hoparlör cümleyi okur, Türk bayrağı çeviriyi açar. | Geçti |
| K7 | Karttaki cümlede kelimeye dokununca anlamı görünür, kelime sözlüğe eklenmez. | Geçti |
| K8 | Çekimli biçim kendi çevirisini gösterir (scraping: kazıyan), “kartı aç” kökü açar. Emin olunmayan kök bağlanmaz. | Test yok |
| K9 | Hazırlanmış kartın metni kendiliğinden değişmez. Yalnız sarı bayrak ve Pilot’un onayladığı anlam denetimi değiştirir (metin cevabı onay beklemez: K24). | Geçti (depodan gelen kartlar için) |
| K10 | Cümledeki emoji kelimenin o anlamını gösterir, cümledeki başka nesneyi ya da espriyi değil (armada 🚢, 🦆 değil). Hedef 1 emojidir; tek emoji yetmezse 2, en çok 3 olur. | Uygulama ve yönergeler geçti; anlam uyumu elle bakılır. Depo ve kullanıcının kendi sözlüğü sırayla denetleniyor; bakılan ya da düzeltilen kart yeniden sıraya girmez. Metin eksik ve metin hatalı (sarı bayrak) kartlarda emoji de denetlenir (v956) |
| K17 | Metin bölümündeki “Şimdi bak”, son 14 günde eklenen ve metni eksik kelimeleri o anda hazırlar (telefondaki yapay zekâ anahtarıyla, sıklık sırasıyla, bir basışta en çok 100). Anahtar yoksa kartlar beklemeden Drive’a konur. Zamanlı “Metin tamamlama Lexora” programı aynen sürer. | Test geçti (v988); telefonda görülmedi |
| K18 | Sözlükteki “yinelenen kelimeyi birleştir” düğmesi önce kelimeleri gösterir. Çakışmayan kayıtlar tek tuşla birleşir; kayıtları birbirinden farklıysa asıl kartı kullanıcı seçer (“Bunu tut”), ötekinin anlamı, resmi ve geçmişi ona eklenir. Anlam kartı ya da kök bağı olan grup korunur, sayılmaz. | Test geçti (v997); telefonda görülmedi |
| K19 | Virgülle yazılanlar aynı anlamın eş anlamlısıdır; anlamı farklı karşılıklar ayrı anlamdır, aynı kutuya virgülle girmez (knock out: “bayıltmak” ve “devre dışı bırakmak” iki ayrı anlam). Kartta “Anlamı böl / birleştir” ile düzeltilir: parça seçilip “Ayrı anlam yap” denir ya da “Üstteki anlamla birleştir” denir. Resim, seviye, bayrak ve anlamın kendi kartı anlamıyla birlikte taşınır; 8 saniye “Geri al” çıkar; birleştirmeden önce sorulur. Ayrılan anlamın cümlesi ve resmi “Eksik anlam ekle” ile aynı sıradan hazırlanır. Metin otomasyonu da aynı kuralı denetler. “Cümledeki anlam” eski karara dayanarak var olan bir anlamı ikinci kez yeni anlam olarak açmaz. Değişiklik kullanıcının kendi kartındadır; depoya ancak denetimden geçerse ulaşır (S10). | Test geçti (v1002); cümledeki anlam düzeltmesi için test yok; telefonda denenmedi |
| K20 | Cümlelerim'de aynı dersteki neredeyse aynı iki cümle (haberin özeti ve gövdesi gibi; kelimelerin en az %70'i ortak, aynı anlam) tek satır gösterilir; tam (uzun) olan kalır. Başka dersteki aynı cümle ayrı satırdır. | Geçti (v1005); telefonda görülmedi |
| K21 | Kartın başlığında yıldız vardır (ses ile kapat arasında). Düzeltilen ya da beğenilen kelime yıldızlanır; Lexi modundaki ve çalışma modlarındaki yıldızla aynı işarettir. Yıldız kelimenindir: biçimden ya da anlam kartından basılsa da kök karta yazılır. Sözlükte satırda küçük yıldız görünür; Filtreler → “Yıldızlı” yalnız onları listeler. Başlık uzun kelimede de ekrandan taşmaz. | Geçti (v1006); telefonda görülmedi |
| K22 | Kendi kartı olan biçim (köke bağlı, ama kendi anlamı ve kendi resmi / ipucu olan kayıt; streaming → stream): kartta ve hızlı bakışta KENDİ anlam listesi, kendi resimleri ve kendi cümleleri görünür; “bu cümlede” iğnesi ikisinde aynıdır. Seviyesi kökle ortaktır. Her anlamın altında seviye düğmeleri durur; liste yeniden çizilince de kaybolmaz (cümledeki anlam bulununca, iğneye dokununca, anlam düzenlenince; v1015: anlam listesini çizen her yer seçenekleri tek yerden, `lxSnOpts`’tan alır) (v1012; önce yoktu, Pilot “eksik gözüküyor” dedi): biçimin her anlamı ya kökün bir anlamına bağlıdır ya da bağımsızdır (v1026, Pilot 26.12 makes / called). Bağ anlamdan kurulur: Türkçe karşılık, sonra İngilizce eş anlamlılar; ikisi de sonuç vermezse ve anlam sayıları eşitse sıra. Bağlı anlamda seviye kökün o anlamında tutulur, ikisi birlikte değişir; kökte karşılığı olmayan anlam (makes: kolaylaştırmak) bağımsızdır, seviyesi yalnız biçimde tutulur ve kök değişmez. Bir düğme yalnız kendi anlamını değiştirir (v1012’deki “anlam sayısı farklıysa hepsi birlikte değişir” kuralı kalktı). Tek anlamlı biçim (called) sıradan kelime gibi kökün cümledeki anlamına gider. Kart düğmesi, hızlı seviye, ders kelime listesi, metin rengi ve balon aynı bağı kullanır. Metin rengi, hızlı bakış ve iğneli anlamın düğmesi aynı seviyeyi gösterir. Yalnız çevirisi olan biçimde (alleged → allege) liste, iğne ve seviyeler köktendir; biçimin çevirisi ayrı satırdır. Kart ile hızlı bakış hiçbir durumda farklı anlam listesi göstermez. İğne yalnız anlam kesinse yanar. | Geçti (v1012); telefonda görülmedi |
| K23 | Bir kartta en çok 4 anlam olur. Tek istisna çekirdek fiillerdir, bunlarda en çok 6: İngilizce make, do, get, take, have, go, put, set, run, keep; Almanca machen, tun, gehen, nehmen, kommen, lassen, stehen, halten (Pilot 26.12, makes: “kritik fiillerde anlam sayısını arttırabiliriz… sadece onlara özel”). Bu fiillerde de yalnız gerçekten yaygın anlam yazılır, sayı doldurulmaz. Liste tek yerdedir (lingq.js `LX_CORE6`); telefon (metin cevabı, sözlük deposu, anlam böl, eksik anlam ekle) ve depo denetçisi (tools/sozluk-depo/denetle.py) oradan okur. Listeye kelime eklemek Pilot’un kararıdır. 5. ve 6. anlamın rengi 1. ve 2. anlamın rengiyle aynıdır (beş renk var). | Geçti (v1027); telefonda görülmedi; mevcut kartlar kendiliğinden 6 anlama çıkmaz |
| K24 | Claude’dan gelen metin cevabı kullanıcıdan onay beklemez, kendiliğinden uygulanır; resimli cümlesi değişen kart da öyle. Eski resim yenisi çizilene kadar kartta durur, kart yeniden çizime girer. Kullanıcı düzeltmesi olmayan kartta anlam SİLEN cevap alınmaz, kart yeniden sıraya girer. “Onayla / İncele” düğmesi yoktur. Son 7 günün düzeltmeleri “Son düzeltmeyi geri al” ile döner. Sözlük deposu resimli karta yine dokunmaz (K9). (Pilot 26.12: “Sistem kendisi onaylasın. Ne diye bekliyor kullanıcıyı.”) | Geçti (v1030); telefonda görülmedi |
| K25 | Sarı bayraklı kartın altında isteğe bağlı kısa not kutusu vardır (“Neden işaretledin?”, en çok 200 karakter). Not pakete “KULLANICI NOTU” olarak gider; düzelten taraf notu komut gibi değil ipucu gibi okur, sözlükle doğrular: haklıysa kartı ona göre düzeltir, haklı değilse uygulamaz; her durumda kartın geri kalanını da denetler. Not sonradan yazılırsa kart yeniden gönderilir. Bayrak kalkınca ya da kart düzelince not silinir. “Metin tamamlama Lexora” görevi aynı kuralı uygular (Pilot 26.12, eruption: “neden sarı koyduğumu yazayım, o not üzerinden değerlendir”). | Geçti (v1034); telefonda ve gerçek görev çalışmasında görülmedi |
| K26 | Dersin dilinde olmayan, metinde alıntı olarak geçen kelime (İngilizce derste raz-de-marée, maremoti) “yabancı kelime” olarak işaretlenir (kartta “Yabancı kelime olarak işaretle”, dil seçilir). İşaretli kelime yok sayılan gibi davranır: metinde soluktur, kelime sayısına, tekrarlara ve seviyelere girmez; anlamı kartta ve balonda görünür, balonda “yabancı · dil” yazar, ders listesinde “yab.” diye durur. İşaret kalkınca eski seviyesi geri gelir; kelimeye seviye verilirse işaret kalkar. “Metin tamamlama Lexora” görevi de kartı hazırlarken kelime o dilin sözlüğünde yoksa işareti koyar; dile yerleşmiş alıntılar (café, tsunami) yabancı sayılmaz. Bütün dillerde aynı (Pilot 27.12: “not düşmesi gerekmez mi?” → onayladı). | Geçti (v1036); telefonda ve gerçek görev çalışmasında görülmedi |
| K27 | Karttan DeepL’e tek ve emojisiz cümle gider: kart dersten açıldıysa okunan cümle; değilse 1. anlamın cümlesi (anlam kartında o anlamınki). Kayıttaki bütün anlamların cümleleri birden gönderilmez. Bütün dillerde aynı (Pilot 27.12). v1042. | Geçti (v1042); telefonda görülmedi |
| K28 | Gizli karşılık: bir anlamın kartta yazmayan başka söylenişidir (object 1. anlam “nesne, cisim, eşya” → gizli “obje”). Kartta, sözlükte ve dışa aktarımda görünmez, yeni anlam açmaz; yalnız cümlenin çevirisinde geçince o anlamı seçtirir. Bir anlamda en çok 10 tane, her biri en çok 26 harf. Üç yoldan gelir: yapay zekâ cümlede anlamı seçince çevirideki karşılığı kendiliğinden ekler; metin otomasyonu çok anlamlı kelimelere toplu üretir; kullanıcı “Eksik anlam ekle” penceresinde karşılığı yazıp (ya da çeviriden seçip) anlamına dokunur. Aynı pencerede anlamın altında listelenir, ✕ ile kaldırılır. Elle eklenen karşılık başka anlamın gizli listesindeyse oradan alınır; aynı karşılık “yeni anlam” olarak bekliyorsa o istek düşer. “Ekle” düğmesi eskisi gibi yeni anlam ekler (Pilot 27.12). | Test geçti (v1043); telefonda görülmedi |
| K29 | DeepL’e giden cümlede dokunulan kelime «…» içinde gösterilir; DeepL işareti çeviriye de taşır, karşılığı görünür. Cümlede çekimli geçen kelime (interpret → interpreted) ve araya kelime giren öbek (rufe … an) da işaretlenir; kelime iki kez geçiyorsa ikisi de. Kelime cümlede güvenle bulunamazsa cümle işaretsiz gider. Kopyalanan cümlede işaret yoktur. Bütün dillerde aynı (Pilot 27.12: “dokunduğum kelimeyi tam olarak bana gösterebilir mi” → onayladı). v1044. | Geçti (v1044; DeepL sitesinde İngilizce, Almanca, Rusça, Yunanca denendi); telefonda görülmedi |
| K30 | Dersteki kelimenin o cümledeki anlamı yapay zekâ anahtarı olmadan da hazırlanır (Pilot 27.12). Çeviriden ya da karttan kesin bulunamayan kelimeler listelenir; iki yol vardır. 1) Drive bağlıysa: açılan dersin listesi (anlam-is-…json) kendiliğinden “Metni Düzeltilecek”e konur, “Biçim çevirileri Lexora” görevi cevaplar, telefon cevabı kendisi alır. 2) Herkes için: ders → Yapay zekâ ile çalış → “Kelime anlamlarını hazırla”; liste kopyalanır, ücretsiz Gemini ya da Claude’a yapıştırılır, cevap geri yapıştırılır (bir seferde 80 kelime). Kullanıcının iğneyle seçtiği anlam ve var olan karar değişmez, ortak depoya hiçbir şey yazılmaz. Bütün diller, metin ve video aynı. | Test geçti (v1055); gerçek Drive turu ve telefon görülmedi |
| K31 | Seviye verilen ya da eklenen kelimenin ilk anlamı, sözlükteki ilk karşılık değil cümledeki karşılıktır (river bank → kıyı). Anlam o an yoksa arkada sorulur; kelime beklerken de Sözlük’te görünür (“anlamı bekleniyor”). Kartta tek anlam varsa ve cümleye uymuyorsa, o cümlede sözlüğün uyan karşılığı gösterilir; kart değişmez. | Test geçti (v1065); telefonda görülmedi |
| K32 | İçe aktarılan listede aynı kelime başka anlamla gelirse yeni anlam olarak eklenir (crane: turna / vinç). Var olan kart, seviyesi ve anlamı ezilmez. Yalnız kelimelerden oluşan derste kartın kendi anlamı yazılır (Pilot 27.12). | Geçti (v1074) |
| K33 | Yeni kelimenin karşılığında fiil mi isim mi, cümle karar verir: “The pilot checks…” → kontrol etmek, “a check” → kontrol (Pilot 27.12). | Geçti (v1078) |
| K34 | Kart başlığındaki kelime ortasından bölünmez (Lebensmittelverschwendung). Sığmıyorsa yazı en çok %15 küçülür; yetmezse başlık tam satırı alır, düğmeler altına iner: ses solda, yıldız ve kapat sağda. İpucu yazısı her koyu temada açık renktir (Pilot 27.12 22:30). | Test geçti (v1097); telefonda görülmedi |
| K35 | Tireli kelime bütündür (like-minded; “minded” diye ayrı kart olmaz). LingQ’dan yarım gelen kelime bütün kelimeye çevrilir; seviyesi, tekrarı, resmi ve cümlesi geçer. Yarım kart silinmez, Lexi modundan çekilir. Tek başına da kelime olanlara (volt, refundable) ve bilinen kartlara dokunulmaz. Metindeki özel tire ve gizli heceleme işareti kelimeyi bölmez (Pilot 28.12). | Test geçti (v1107); telefonda görülmedi |

### Seviyeler ve Lexi modu

Lexi modu, eski adıyla Anki modudur. Pilot “Anki modu” veya “AnkiDroid” derse bu ekran anlaşılır. “Lexi” ayrıca derste eklenen kelimelerin adıdır; Lexi modu bu kelimeleri çalıştırır.

| No | Kural | Durum |
| --- | --- | --- |
| A1 | Her dil için tek deste vardır, sıra kullanım sıklığına göredir. Yeni dil eklenince destesi aynı kurallar ve aynı menüyle kendiliğinden açılır (Pilot 28.12). | Geçti (lexi-yeni-dil) |
| A2 | Dil başına günde 20 yeni kart gelir, en çok 3’ü öbektir. | Geçti |
| A3 | Hazır olmayan kelime desteye girmez. | Test yok |
| A4 | Her anlam ayrı karttır; seviyesi ve “Biliyorum” düğmesi kendisine aittir. | Geçti |
| A5 | Kart kendiliğinden bitmez. Yalnız “Biliyorum” askıya alır; seviye düşürülürse kart geri gelir. | Geçti |
| A6 | Zamanlama kullanıcının Anki’siyle aynıdır. | Geçti |
| A7 | Çok anlamlı kelime, bütün anlamları “Biliyorum” olunca bilinen sayılır. Bilinen kelimeye yeni anlam eklenince (metin düzeltmesi, anlam ekleme, bölme) kelime en zayıf anlamın seviyesine iner; hiçbir kartta “bir anlam 1. seviyede, kelime biliniyor” görünmez. Kartın hiç anlamı yokken gelen ilk anlamlar bunun dışındadır: kelimenin kendi seviyesini alırlar, ✓ denmiş kelime kartı dolunca bilinen kalır (S8; v1018). Kartı hazır değilken verilen her seviye (1–4, ✓) kart dolunca aynen kalır; işaretlerken yazılan hızlı tek çeviri “anlam” sayılmaz, kart çok anlamlı gelse de anlamlar o seviyeden başlar (Pilot 27.12, v1079; önce 2–4 işaretli kelimenin anlamları 1’e, ✓ denmiş kelime 1. seviyeye düşüyordu). Bundan etkilenmiş eski kartlar açılışta bir kez onarılır: kelime 2–4, bütün anlamları 1 ise anlamlar kelimenin seviyesine çıkar. Eski kartlar açılışta bir kez onarılır. | Geçti (v1008); telefonda görülmedi |
| A8 | Kart resmi tam boydur, köşeleri hafif yuvarlaktır; cevap sayfanın üstünden açılır. | Test yok |
| A9 | **Ekranda hangi seviye yazıyorsa düğme onu değiştirir.** Çok anlamlı kelimede cümledeki anlamın seviyesi değişir, öbür anlamlar aynı kalır; kelimenin seviyesi en zayıf anlamınkidir. Liste, metin rengi, balon, ders kelimeleri, kart ve Lexi modu aynı anda aynı sayıyı gösterir. 5 diye bir seviye yazmaz: bilinen kelime (kökü bilinen çekim de) listelenmez ve boyanmaz. Bütün düğmeler tek yoldan geçer; “Geri al” hepsini eski hâline getirir.  Köke bağlı biçimde (alleged → allege, Finland’s → finland) seviye her yerde kökten okunur ve köke yazılır; biçimin kendi çevirisi anlam sayılmaz, seviye taşımaz. Kökü sözlükte olan biçime ilk dokunuşta kart kökün seviyesini gösterir, “1” yazmaz. Karttaki anlam satırları hep seviyenin yazıldığı karttan çizilir. Kartta seviye değişince arkadaki metin (sayfa, kaydırma, cümle, video) o anda yenilenir. | Geçti (v959, v1006); telefonda görülmedi |
| A10 | Bütün çalışma modlarında Ayarlar, mod çubuğunun sağındaki çark düğmesidir; soru alanından yer kaplamaz. Her modda yalnız o modda işe yarayan seçenekler görünür. Resimler kapatılınca o modda resim çıkmaz. | Geçti (v964); telefonda görülmedi |
| A11 | Seviye kutucuğuna dokununca seviye oradan değişir: cümle altındaki liste, ders kelimeleri ve arama sonuçları, sözlük satırı, Lexi modunun üst satırı. Açık liste kapanmaz, yerini korur. Hızlı bakış balonunda seviye düğmeleri zaten altta olduğundan kutucuk ayrıca açılmaz. | Geçti (v963); telefonda görülmedi |
| A12 | Çalışma modlarında sözlük, bayrak, Bilmiyorum, ses ve yıldız düğmeleri hep üsttedir, cümleyle aşağı inmez. Boşluk’ta doğru cevap verilince kelime cümleye yerleşir, anlam görünür; sonraki soruya geçiş A20’ye bağlıdır (v1051; önce 3–6 saniyede kendiliğinden geçiyordu). “Doğru!” yazısı cümleyi, anlamı ve resmi örtmez. Boşluk tek düz çizgidir. Doğru bilinen kelime yalnız cümlede yeşil yazılır, altta ikinci kez düğme olarak durmaz (yanlışta doğrusu yeşil, seçilen kırmızı kalır). Anlam kutusunda ilk dil koyu, sonrakiler ince yazılır. Mod şeridinde kenarda yarım kalan ad solarak biter. | Geçti (v991); telefonda görülmedi |
| A13 | Biriken tekrarlar dil dil eritilir. Lexi modunun ⋮ menüsündeki “Biriken tekrarları erit”, seçilen dilde sırası gelmiş kartları (ya da o dilde çalışılmış bütün kartları) yeni kart ve seviye 1 yapar; kartlar sıklık sırasıyla günde 20’şer yeniden gelir (A1, A2). Öteki dillere, “Biliyorum” kartlarına, kart metnine, resme ve geçmiş kaydına dokunmaz; “Sıfırlamayı geri al” ile döner (Y1). | Geçti (v972); telefonda görülmedi |
| A14 | Dersten çalışırken (ders sonu ya da ders kelimeleri) her modda yalnız dersteki anlam gelir: Kart modunda da tek anlam, tek cümle, tek resim. Derste hangi anlamın geçtiği çözülemezse en sık (1.) anlam gelir; üç anlam birden gelmez. Sorulan anlam, dersin kelime listesinde (cümlenin altında) yazan anlamın aynısıdır; ikisi tek yerden okunur (`lessonWordRows`). Kelime derste birden fazla anlamda geçiyorsa: çalışma bir cümleden açıldıysa o cümledeki anlam, ders sonunda en az bilinen (seviyesi en düşük) anlam sorulur; dersteki öbür anlamın ayrı soru olarak gelmesi 8. bölümde bekliyor (v1045, Pilot 27.12). Derste kelimenin kendi anlam listesi olan bir biçimi geçiyorsa (steht → stehen) sorulan, biçimin cümledeki anlamının KÖKTEKİ karşılığıdır: biçimin anlam sırası kökün sırası sayılmaz (v1054; okurken “yakışmak”, çalışmada “yazmak” geliyordu). Dersteki anlam kartın kendi listesinde yoksa (stehe … auf → kalkmak, se levanta → kalkmak) bütün modlar yine dersteki anlamı sorar; parçalı ve dönüşlü fiilde soruda asıl fiil yazar (aufstehen, sich setzen). Kartın metni değişmez (v1105, Pilot 28.12). Yaz modu da aynıdır: ipucu dersteki anlamdır, asıl fiil (abfahren) de metindeki biçim (fährt) de doğru sayılır. Kartı hazırlanmamış kelimede örnek cümle çalışılan dersin cümlesidir (v1109, Pilot 28.12). Cümle kur yalnız gerçek cümleleri sorar (en az 4 kelime; çoğu özel ad olan ya da bağlaçla yarım biten parça atlanır) ve Türkçe çeviri gizli gelir, 🇹🇷 düğmesiyle açılır. Öğren’de resimsiz soruda kelime üst düğmelerden ayrı, kendi alanında ortada durur. | Geçti (v1008); telefonda görülmedi |
| A15 | Çalışma ayarlarında resim ve yıldız seçenekleri “Resim ve kartlar” başlığı altında açık/kapalı anahtarıdır; her satır ne yaptığını yazar. “Resimleri göster” kapalıyken resimsiz çalışılır ve “Resimden sor” kullanılamaz. Soru biçimi (Seçmeli / Yazma) ayrı gruptur. | Geçti (v1008); telefonda görülmedi |
| A16 | Kart modunda da üst şerit vardır (öteki çalışma modlarıyla aynı yerde): sözlük, hata bayrağı, Düzenle, ses, yıldız. Altta yalnız Geri, Cevabı göster ve Sonraki durur (Geri ile Sonraki eşit genişlikte). Dersten Kart çalışması kaldığı karttan sürer: derse dönüp yeniden açınca ya da başka moda geçip gelince baştan başlamaz; liste bitince sıfırlanır. Cevap açılınca puan satırı Lexi moduyla aynıdır: Tekrar, Zor, İyi, Kolay, Biliyorum; üstlerinde sonraki tekrar süresi yazar, boyları Lexi modundaki kadardır; puan karta Lexi modundaki gibi işler. Cevap gizliyken alt satır Lexi’nin “Cevabı göster” düğmesi kadar yüksektir (M13’teki standart yüksekliğin bilinçli istisnası, v1013). | Geçti (v1011, v1013); telefonda görülmedi |
| A17 | Boşluk modunda cevap verilince cümlenin sonuna çeviri bayrağı gelir; basınca cümlenin Türkçesi cümlenin altında açılır, yine basınca kapanır. Bayrağın yeri baştan ayrılıdır, cümle yerinden oynamaz. Çeviri açıkken tur kendiliğinden geçmez; Devam geçirir. Cümlenin çevirisi yoksa bayrak çıkmaz. | Geçti (v1012); telefonda görülmedi |
| A18 | Çalış’taki her modda (Öğren, Zayıf, Kart, Boşluk, Cümle kur, Eşleştir, Test, Yaz, Dikte, Hızlı) doğru bilinen kelimenin seviyesi yükselir, yanlış bilinen düşer. Aynı kelime 20 dakikada bir kez ilerler; tekrar günü gelmemiş kelime günde bir kez ilerler. Otomatik sonuç kelimeyi en çok 4. seviyeye çıkarır; “bilinen” yalnız kullanıcı Biliyorum deyince olur. | Geçti (v1013); telefonda görülmedi |
| A19 | Seçenekli çalışma modlarında seçenekler ekranın en dibine yapışmaz; uzun telefonda (760 px ve üstü) biraz yukarıda durur. Cevaptan sonra cümle kaymaz. | Geçti (v1029); telefonda görülmedi |
| A20 | Çalışırken soru Devam’a basılmadan geçmez; ne zaman geçeceğine kullanıcı karar verir (Pilot 27.12). Öğren, Zayıf, Boşluk, Dikte ve Gramer’de, bütün dillerde aynıdır. İsteyen çark menüsünden “Doğru bilince kendiliğinden geç” ayarını açar (ilk hâli kapalı, tek ayar bütün modlarda geçerli). Hızlı modun süresi bundan ayrıdır. | Test geçti (v1051); telefonda görülmedi |
| A21 | “Mavi kelimeleri bilinen yap” ayarı kapalıyken hiçbir yol mavi kelimeyi bilinen yapmaz: kaydırma, sayfa çevirme ve “Bitir” düğmesi aynıdır. Ders yine bitmiş sayılır. Tek ayrık durum: kullanıcı ders sonunda “Hepsini bildim”e kendisi basarsa (L36, v1083). | Test geçti (v1053); telefonda görülmedi |
| A22 | İstatistik bütün dillerde aynı kuralla sayılır. “Bilinen” kök kelimedir: çekimli biçimin kökü kartlıysa (gehen: geht, ging, gegangen; Haus: Häuser) kökle birlikte bir sayılır, kök hâlâ öğreniliyorsa hiç sayılmaz; kökü kartsız olan biçim kendi başına sayılır. Bugünkü “yeni kelime, seviye atladı, biliniyor oldu” düğmelerden değil kelimelerin gün başındaki ve şimdiki hâlinden çıkar: Geri al sayıyı da geri alır, aynı kelimeyi açıp kapamak bir kez sayılır, çok anlamlı kelimenin tek anlamı kelimeyi bilinen saymaz, sayı uygulamanın değil kelimenin diline yazılır, eşitleme ve içe aktarma bugünün işi sayılmaz. İki cihaz da çalışmışsa günlük kayıt (okuma, dinleme, coin) toplanarak birleşir, hiçbir gün silinmez. Coin yalnız ilk ulaşılan seviyede verilir, Geri al coin’i geri almaz (Pilot 27.12). Ana sayfadaki seviye basamakları (Beginner 1 … Advanced 2: 500, 1.500, 6.000, 12.000, 20.750, 30.250 kelime) bütün dillerde aynıdır; Almancanın LingQ’dan alınmış ayrı tablosu (690 … 41.745; v184, 6.12) kaldırıldı (Pilot 28.12: “standart ve her dilde aynı işlesin”, v1111). | Test geçti (v1056); telefonda görülmedi |
| A23 | Kart modunun sonunda kaç kart çalışıldığı ve cevapların dağılımı yazar; “Son cevabı geri al” (seviye, tekrar günü, sayaçlar eski hâline döner), “Yeniden çalış” ve “Derse dön” düğmeleri vardır. | Test geçti (v1065); telefonda görülmedi |
| A24 | Öğren modunda yarım bırakılan tur 24 saat içinde aynı sorudan sürer. Gramerde önceki turda doğru bilinen ders sorusu sona kalır (Pilot 27.12). | Geçti (v1087) |
| A25 | My Mistakes destesi (Almancada Meine Fehler) Lexi modunda dil desteleriyle aynı düğmeleri taşır: satırda beklet / sürdür; uzun basınca Çalış, Çalışma modları, Özel çalışma, Beklemeye al, Deste ayarları; çalışırken seviye, geri al, çark ve ⋮ menüsü. Günlük sınırı kendisinindir (ilk hâli 20 yeni, 200 tekrar). Beklemedeki deste sayıma girmez; ders ve gece toplaması sürer (Pilot 27.12). Renkli bayrak yoktur: metin ⋮ › Kartı düzenle ile düzeltilir. | Test geçti (v1092); telefonda görülmedi |
| A26 | Dersin başındaki başlık satırı (“A1-072 Nicos Weg 62 - Meine Eltern” gibi) soru olarak gelmez. İsteyen çark menüsünden “Başlıktan soru sor” ayarını açar (ilk hâli kapalı). Cümle kur ve dersten Gramer’de, bütün dillerde aynıdır (Pilot 27.12). | Test geçti (v1099); telefonda görülmedi |
| A27 | Çalışırken bir ayar değişince (anlam dili, soru biçimi, resim) soru aynı kalır, resmi kaybolmaz; bütün modlarda aynıdır. Boşluk’ta dil değişince şıklar da değişmez. Boşluk’un soru biçimi (Karışık / Seçenekli / Yazarak) soru ekranında değil, çark menüsündedir (Pilot 27.12). | Test geçti (v1102); telefonda görülmedi |
| A28 | “Arka yüzde anlam kelimenin yerinde” ayarı açıksa cevap açılınca Türkçesi ön yüzdeki kelimenin yerine gelir, İngilizcesi onun altındadır, kelime çizginin altına iner; anlam için sayfa kaydırılmaz. İlk hâli açıktır (v1108, Pilot 28.12 09:42); kullanıcı çarktan kapatırsa kelime yerinde kalır, Türkçesi altında yazar. Lexi modu ve Kart modu aynı ayarı kullanır; bütün dillerde aynıdır (Pilot 28.12). | Test geçti (v1106); telefonda görülmedi |

### Yapılan işler: kart ve Lexi modu

| Tarih | Sürüm | Ne yapıldı | Nerede | Kural |
| --- | --- | --- | --- | --- |
| 28.12 | v1108 | “Arka yüzde anlam kelimenin yerinde” ayarı açık geliyor | anki.js `cardHtml`; ankidroid.js; study.js; test arka-anlam-v1106 | A28 |
| 28.12 | v1107 | Kırmızı ve sarı bayrak birlikte konabiliyor; LingQ’dan yarım gelen 35 tireli kelime toplandı (24’ü bütün kelimeye çevrildi, 11’inin bütünü zaten vardı); özel tireli 11 ders düzeldi | lingq.js `lxFl`, `lxFlPut` (ikisi birden = flag 12); tireli.js; test iki-bayrak-v1107, tireli-kelime-v1107 | R35 K35 |
| 28.12 | v1106 | Arka yüzde anlamı kelimenin yerine getiren ayar (Lexi modu ve Kart modu) | anki.js `lxBackSwap`, `cardHtml`; ankidroid.js `adStudySet`; study.js; test arka-anlam-v1106 | A28 |
| 27.12 | v1099 | Başlıktan soru gelmiyor; çark menüsünde “Başlıktan soru sor” ayarı (kapalı) | modes2.js `lxTitleSent`, `sbGood`; gramer.js; study.js `soBar`; test ders-sonu-bekler-v1099 | A26 |
| 27.12 | v1092 | My Mistakes destesine dil destelerindeki düğmeler geldi (beklet, deste ayarları, özel çalışma, çalışma modları, geri al, çark, ⋮, seviye); telefonun geri tuşu karttan desteye döner; Lexi menülerinde yazılar soldan hizalı | hatalar.js, ankidroid.js, ankiplus.js, lexora-theme.css; test hata-deste-v1092 | A25 |
| 27.12 | v1056 | İstatistik denetimi: bilinen sayısında çekimli biçimler köke bağlanıyor; bugünkü sayılar Geri al ile düşüyor, çift saymıyor; iki cihazın günlük kaydı birbirini silmiyor; İstatistikler’deki LingQ sayısı seviye çubuklarıyla aynı | stats.js `lxStatScan`, `lxKnRoot`, `lxKnMap`; sync.js `lxLogMerge` | A22 |
| 27.12 | v1050 | Ders sonu düğmeleri yeniden ortada (v1048’de stil dosyasında kalan birleştirme işareti kuralı düşürmüştü); sürüm komutu böyle artık varken artık durur | lexora-buttons.css, tools/bump-version.sh; test version-sync | L30 |
| 27.12 | v1066 | Ekle (+) menüsünün başında “Metin yapıştır” | shell.js, home.js; test create-menu, metin-yapistir-v1066 | M15 |
| 27.12 | v1059 | “Sonraki derse geç” yüzen çubuk değil, ders sonu sayfasının içinde; ✕ kalktı (metin ve video) | library.js, lexora-buttons.css; test sonraki-ders-sirada-v1059 | L22 |
| 27.12 | v1055 | Anahtarsız kelime anlamı hazırlığı (Drive ve kopyala-yapıştır); YouTube anahtar notu; dil değişince sözlük araması temiz | anlamdepo.js, tools/anlam/anlam.py, library.js, importer.js, feed.js, gemdrive.js; test anlam-hazirlik-v1055 | K30, L31 |
| 27.12 | v1047 | Ders sonu: videolu derste kayan simgeler ortalandı (beğeni düğmeleri de), ✕ kalınlaştı, ana sayfa düğmesi Lexora ev simgesi | library.js, lexora-buttons.css; test ders-sonu-dugme-v1046 | L30 |
| 27.12 | v1046 | Ders sonu: çerçeveli geri düğmesi, sağda ana sayfa düğmesi, Gramer düğmesi mor | library.js, lexora-buttons.css; test ders-sonu-dugme-v1046 | L30 L22 |
| 27.12 | v1045 | Dersten çalışırken sorulan anlam dersin kelime listesindeki anlamla tek kaynaktan; iki anlamda da geçen çeviri kelimesi anlamı kesinleştirmiyor (roll: derste küçük ekmek, soru yoklama listesi) | study.js `studySenseIx`; library.js `lxGlAmb`, `lxCtx`; lingq.js `ctxMean` | A14, O38 |
| 27.12 | v1043 | “Eksik anlam ekle” penceresinde gizli karşılık: anlama dokununca eklenir, anlamın altında görünür, ✕ ile kalkar; denetimden sonra çeviri düğmeleri çalışmıyordu, düzeldi | sozlukekle.js `senseAct`, `listH`, `hidPick`, `reSense`; lexora-buttons.css | K28 |
| 27.12 | v1079 | Hazır olmayan kelimeye verilen seviye kart dolunca korunuyor (hızlı çevirisi yazılmış kelimede anlamlar 1’den başlıyordu); etkilenen eski kartlar bir kez onarılır | claudefix.js `lxClaudeApply` (firstFill); anki.js `lxSlLost`, `lxSlRepair` | A7, S8 |
| 26.12 | v1018 | Bilinen kelimenin kartı depodan ya da Claude’dan ilk kez dolunca kelime 1. seviyeye düşüyordu (v1008’den beri; kılavuz testi kırıktı). İlk anlamlar kelimenin seviyesini alıyor | claudefix.js | A7, S8 |
| 26.12 | v1015 | Biçim kartında (siehst, klingt) anlam seviye düğmeleri kart açıldıktan az sonra kayboluyordu: “cümledeki anlam” bulununca liste düğmesiz yeniden çiziliyordu. Beş çizim yeri tek seçenek kaynağına bağlandı | lingq.js `lxSnOpts`, `senseHtml`, `slPills` | K22, Y4 |
| 26.12 | v1013 | Kart modu puan satırı Lexi modu gibi; her modda doğru cevap seviyeyi yükseltir (Eşleştir dahil, günü gelmemiş kelime günde bir kez); gramer: en az 4 kelimelik cümle, çıktığı kadar soru | index.html `fcRateRow`; anki.js `lxStudyRes`; quiz.js `mPick`; gramer.js; lexora-buttons.css | A16, A18, G5 |
| 27.12 | v1036 | Yabancı kelime işareti (kart, balon, ders listesi, metin cevabı) | lingq.js `lxFwSet`, `lxFwUi`; library.js; claudefix.js (kural her paketin talimatında gider, görev metni değişmedi); test yabanci-kelime-v1036 | K26 O11 |
| 26.12 | v1034 | Sarı bayrağa not yazılabiliyor; düzeltme nota göre yapılıyor | lingq.js `lxFlagNoteUi`, claudefix.js; görev metni “Metin tamamlama Lexora” | K25 |
| 26.12 | v1030 | Metin cevapları onaysız uygulanıyor, Onayla düğmesi kalktı; Güncel’de eksik kapaklar yazının sayfasından alınıyor | claudefix.js `lxClaudeAuto(…,all)`, gemdrive.js, imgslots.js, tools/fetch-feeds.mjs `fillImg`, feed.js `covFill`; testler text-loop-v813, acik-kaynak-v1029 | K24 L29 K9 |
| 26.12 | v1029 | Güncel’e tam metinli açık kaynaklar (NASA, The Conversation, MIT News, netzpolitik.org); Ekle menüsünden LingQ kalktı; “İncele” düğmesi “Onayla” oldu ve ne olduğu yazıyor; İngilizce gramerde “artikel” sözü kalktı; seçenekler yukarı alındı | tools/fetch-feeds.mjs, feeds/acik.json, feed.js, shell.js, lingqlib.js, gemdrive.js, imgslots.js, gramer.js, lexora-theme.css; test acik-kaynak-v1029 | L28 M15 G12 A19 |
| 26.12 | v1028 | Koyu temalarda seviye renkleri belirginleşti (1: .58, 2: .40, 3: .25; eskisi .40 / .25 / .13) | lexora-theme.css `--lv1..3`; test gece-seviye-renk-v1028 | M14 |
| 26.12 | v1027 | Çekirdek fiillerde anlam sınırı 6 (ötekilerde 4) | lingq.js `LX_CORE6`, `lxSenseMax`; claudefix.js, sozlukdepo.js, anlambol.js, sozlukekle.js, ai.js; tools/sozluk-depo/denetle.py, KURALLAR.md; “Metin tamamlama Lexora” görevi | K23 |
| 26.12 | v1026 | Biçimin anlamı kökün anlamına anlamdan bağlanır, karşılığı olmayan anlam bağımsızdır (makes, called); ders kelime listesinde seviye verince hemen tepki | lingq.js `lxRichLink`, `lxRichCtx`, `lxRichSet`, `ctxSi`, `ctxLv`; library.js `lxLinkLevel`, `lwLvPick`, `lxQuickLevel` | K22, L27 |
| 26.12 | v1012 | Kendi kartı olan biçimde anlam başına seviye düğmeleri geri geldi (klingt, glaube); Boşluk’ta cümle sonunda çeviri bayrağı | lingq.js `lxRichSl`, `lxRichMap`, `lxRichAll`; modes2.js `clozeSentTr`; lexora-buttons.css | K22, A17 |
| 26.12 | v1011 | Kart modu: üst şerit (bayrak, yıldız, düzenle), sade alt satır, kaldığı karttan devam | index.html (fc), `fcPosId`; study.js `studyStrip`; lexora-buttons.css | A16 |
| 26.12 | v1008 | Kendi kartı olan biçimde kart = hızlı bakış (streaming); bilinen kelime + zayıf anlam onarımı (butt); dersten çalışmada tek anlam, Cümle kur ayıklama + gizli Türkçe, ayarlarda resim anahtarı, Öğren’de resimsiz kelimenin yeri | lemma.js `lxRich`; lingq.js `card`, `ctxSi`, `slPills`; library.js `lxWordTap`; anki.js `lxSlFix`, `lxSlRepair`; study.js `studySenseView`, `soBar`; modes2.js `sbGood`; index.html | K22, A7, A14, A15 |
| 26.12 | v1006 | Kartta yıldız + sözlükte “Yıldızlı” süzgeci; köke bağlı biçimde metin, balon ve kart aynı seviyeyi gösterir (Finland’s 4/1, alleged 1/3 farkı); kart başlığı taşmaz | lingq.js `lxCardStar`, `ctxLv`, `lxSnText`, `bgRefresh`, `card`; library.js `lxSenseLv`; study.js `starSet`; lemma.js `DFL`, `lxFlagMatch` | K21, A9 |
| 26.12 | v1005 | Sayfa modunda son cümleden “1 cümle ileri” tek basışta sayfayı çevirir (alttaki soluk “sonraki cümle” önizlemesi artık bu sayfanın cümlesi sayılmıyor); Cümlelerim'de neredeyse aynı iki cümle tek satır | library.js `rdSkip`, `rdSay`; lingq.js `seenNear` | O25, K20 |
| 26.12 | v1002 | Kartta “Anlamı böl / birleştir”; otomasyona “farklı anlam virgülle birleşmez” kuralı; cümledeki anlam aynı anlamı ikinci kez açmıyor; sayfa modunda cümle atlama sayfayı çeviriyor; kart düzenlerken Kaydet görünür; resimde tarayıcı menüsü kalktı | anlambol.js (yeni), lingq.js, library.js, claudefix.js, sozlukekle.js, icons.js | K19 O25 |
| 26.12 | v997 | Yinelenen kelimeler penceresi (önce gösterir, “Bunu tut”); “Anlamı eksik” süzgecinde “kelimeyi tamamla” düğmesi | lemma.js `dupKind`, `dedupUI`, `lxTrGapsQueue` | K18, S8 |
| 26.12 | v991 | Boşluk modu, doğru cevap ekranı: aynı kelime iki kez görünmüyor, anlam kutusunda Türkçe koyu, mod şeridinin kenarı solarak bitiyor | modes2.js, lexora-theme.css | A12 |
| 26.12 | v988 | “Şimdi bak” yeni eklenen, metni eksik kelimeleri hemen hazırlıyor | ai.js `lxNewNow`; gemdrive.js | K17 |
| 25.12 | v975 | “Sıra ve ilerleme” yazısı yeni kartların gerçek sırasını anlatıyor; sıradaki ilk 8 kelime doğru | anki.js `queueInfo` | A1 |
| 25.12 | v972 | Lexi modunda “Biriken tekrarları erit”: seçilen dilin sırası gelen ya da çalışılmış kartları yeni kart oluyor, geri alınabiliyor | claudefix.js `lxMeltOpen`, `lxMeltRun`; ankidroid.js | A13 |
| 25.12 | v963 | Ders kelimelerinde ve Lexi modunda seviye kutucuğuna dokununca seviye balonu açılıyor | library.js `lxLvPop`, `lwLvPick`; anki.js `revLvPick` | A11, A9 |
| 25.12 | v964 | Ayarlar çark düğmesi oldu; düğme şeridi üstte sabitlendi; Boşluk’ta doğru cevaptan sonra cümle ve anlam okunacak kadar kalıyor; listede “5” yazan kelime (war) düzeldi | study.js, modes2.js, quiz.js; lingq.js `ctxKnown` | A9, A10, A12, M7 |
| 25.12 | v960 | Ayarlar satırı bütün çalışma modlarına geldi; Boşluk ve Cümle kur resimsiz çalışılabiliyor | study.js `soFor`, modes2.js | A10 |
| 25.12 | v959 | Cümle altındaki listeden, balondan ve ders kelimelerinden verilen seviye artık ekranda yazan anlama işleniyor (über hatası) | library.js `lxQuickLevel`, `lxSenseApply`; lingq.js `ctxSi` | A9, Y4 |
| 25.12 | v947 | Emoji kuralı kondu, 2–3 emojili cümle bütün modlarda temizleniyor, depo denetçisi emojiyi de listeliyor | modes2.js, ai.js, claudefix.js, tools/sozluk-depo | K10 |
| 25.12 | v946 | Anki modunun adı uygulamanın her yerinde Lexi modu oldu | ankidroid.js, anki.js, stats.js | M8 |
| 25.12 | v946 | Yeni kart bilgisi düzeltildi: her 20 kartta 17 kelime, en çok 3 öbek | anki.js | A2 |
| 25.12 | v943 | Karta elle anlam ekleme geldi | sozlukekle.js | S7 |
| 25.12 | v932 | Cümledeki anlam iğneyle, bayraklar aynı kutuyla gösteriliyor | lingq.js | R6 | Tek bir anlam da bayraklanabilir, Lexi modunda da. Çok anlamlı kartta bayraklar anlamın yanındadır; alttaki “Resim hatası / Metin hatası” satırı yalnız tek anlamlı kartta görünür. İğneye ve bayrağa dokununca ne olduğu yanında yazar, (i) noktası hepsini açıklar. | Geçti (v982); telefonda görülmedi |
| 24.12 | v916 | Çalışma soruları tek ekrana sığıyor | study.js | A8 |


### Gramer

| No | Kural | Durum |
| --- | --- | --- |
| G1 | Gramer modu kelimeyi değil yapıyı sorar. Atölye’nin içinde bir moddur, Tekrar sayfasında ayrı kutusu yoktur (Pilot 25.12). Lexi modunun günlük kartlarına karışmaz. | Geçti (v965); telefonda görülmedi |
| G2 | Sorular önceden yazılır ve denetlenir, telefonda yapay zekâyla üretilmez (dersten çalışma için G5). Her sorunun tek doğru cevabı, tek cümlelik Türkçe kuralı ve çevirisi vardır. | Geçti (v965) |
| G3 | Her konunun 1–4 seviyesi vardır: dört doğru üst üste yükseltir, iki yanlış üst üste düşürür. Zayıf konudan daha çok soru gelir; yanlış yapılan kural başka bir cümleyle yeniden sorulur. | Geçti (v965) |
| G4 | Şimdilik İngilizce (a/an/the, will/would) ve Almanca (der/die/das, Dativ/Akkusativ) vardır; Pilot’un kararıyla küçük başladı. Diğer diller ve konular sonra eklenir. | 120 soru hazır |
| G5 | Dersten çalışırken Gramer soruları dersin kendi cümlelerinden kurulur (Pilot 26.12; G2’nin “önceden yazılır” kısmını yalnız dersten çalışma için değiştirir). Yapay zekâ yoktur: cevap metinde yazandır, yanlış seçenekler her bağlamda yanlıştır. İngilizce: edilgen / 3. hâl, özne–yardımcı fiil uyumu, edattan sonra -ing, who / which, a / an (turda en çok 1). Almanca: cümledeki artikel, fiil uyumu. v1016 ile depodaki konuların dersteki karşılıkları eklendi: İngilizce should / must / could have + 3. hâl, want / decide / hope … + to + fiil, bağlaçlar (although, despite, because, because of, during, while, however); Almanca Perfekt’te haben / sein, bağlaçlar (weil, dass, ob, obwohl, damit, denn, deshalb, trotzdem), edattan sonra Dativ / Akkusativ artikeli. Derste bu yapılar varsa soru dersin cümlesinden gelir. Soru yalnız en az 4 kelimelik cümleden kurulur (v1013; önce 6). Önce dersin kendi cümlelerinden kurulan sorular sorulur; 10’a yetmezse tur depodan tamamlanır: önce derste görülen yapıların depo konuları, sonra öteki açık konular (v1019; v1013’teki “çıktığı kadar” kuralının yerini aldı, Pilot 26.12 “yeterli soru çıkmazsa depodan”). Hiç çıkmazsa tur depodan gelir. Artikel sorusu iki yönlü edattan (in, an, auf …) sonra sorulmaz ve tekil–çoğul karışabilen çeldirici (den / die, das / die, dem / den, der / des) verilmez. Bu sorular elle denetlenmedi; yanlış görülen kalıp çıkarılır. | Geçti (v1008); telefonda görülmedi |
| G6 | Hazır gramer konuları (her biri 30 denetlenmiş soru). Almanca (13): der · die · das, Dativ / Akkusativ, fiil çekimi, Perfekt, bağlaçlar, sıfat ekleri, Konjunktiv II, Passiv, Genitiv, kelime sırası, Modalverben, trennbare Verben, nicht · kein. İngilizce (13): a · an · the, will · would, perfect · past, passive, -ing · to, modals, bağlaçlar, who · which · whose, reported speech, if cümleleri · wish, karşılaştırma (-er · more · most), some · any · much · many, in · on · at (edatlar). Toplam 780 soru (v1037; Pilot 27.12 “konu eklemeye devam”). Sonradan eklenenler: A1 basamağında altı konu (v1077, v1084), B2 basamağında İngilizce participle yapıları ve Almanca Konjunktiv II geçmişi (v1103); güncel sayılar G14’te. Konular çalışma ayarlarından açılıp kapatılır; tur açık konulardan 10 soruya tamamlanır. Uzun cevapta boşluk baştan geniştir, cevap yazılınca cümle kaymaz. | Geçti (v1014, v1016); yeni 6 konu test geçti (v1037); telefonda görülmedi |
| G7 | Depo sorusu yazma kuralı: her soruda tek doğru cevap; çeldirici başka bir bağlamda ya da günlük kullanımda doğru sayılabiliyorsa verilmez (ör. aktarılan sözde “is”, AmE “didn’t finish yet”, “nicht heute, aber morgen”, “Sie haben”). Gerekirse cümleye bağlam eklenir. Cevap “I” ile başlamaz. 26.12’de sonradan yazılan 480 soru bu gözle baştan okundu, 31’i düzeltildi; ikinci bir kişi okumadı. | Geçti (v1019); telefonda görülmedi |
| G8 | Dersin gramer hazırlığı (mavi kelimelerin kart hazırlığı gibi). Telefon, hazırlığı olmayan dersin cümlelerini Drive’daki “Metni Düzeltilecek” klasörüne koyar (gramer-is-…json; önce son açılan ve yeni eklenen dersler, bir seferde en çok 4 ders). “Gramer hazırlama Lexora” görevi her ders için en çok 20 soru yazar (v1038, G14; önce 14; tools/gramer-depo/KURALLAR.md), araçla denetler, son kez okur ve “Metni Tamamlananlar”a koyar (gramer-…json). Telefon cevabı alır, her soruyu yeniden denetler ve ayrı küçük depoda saklar. Soru cümlesi dersin cümlesiyle harfi harfine aynı olmak zorundadır; denetimi geçmeyen soru saklanmaz. Gramer turunda sıra: 1) bu ders için hazırlanmış sorular, 2) telefonun kalıpla kurduğu sorular (G5), 3) depodaki ilgili konular, 4) öteki açık konular. Metni değişen dersin eski soruları kullanılmaz; ders yeniden hazırlanır. Kapalı konunun hazırlanmış sorusu gelmez. Sorular kullanıcının kendi Drive’ında durur; şimdilik başka kullanıcıyla paylaşılmaz. | Test geçti (v1022); görev 26.12’de kuruldu (her gün 08:47, 13:47, 18:47, 23:47; metni tools/gramer-depo/GOREV.md); gerçek Drive ile henüz çalışmadı |
| G9 | Dersten çalışmanın üç menüsünde de (ders sonu ekranı, ders kelimeleri › Çalış, okuma ayarları › Çalış) Gramer düğmesi vardır; 5×2 kutuların altında tam genişlikte, ortalıdır (Pilot 26.12). Kelime istemez: öğrenilen kelimesi olmayan derste de açılır. Gramer sorusu olmayan dilde (Rusça, Yunanca) çıkmaz. | Test geçti (v1023); telefonda görülmedi |
| G10 | Gramerde yanlış seçilince “Neden … değil?” kutusunda seçilen seçeneğin neden olmadığı tek kısa cümleyle yazılır; doğrusunun kuralı cümlenin altında, kartlardaki ipucu lambasıyla sarı kutuda durur (Pilot 26.12, 27.12). Cevaptan sonra bütün seçenekler küçük düğme olarak yan yana gelir ve açıklamayla tek kutuda durur: doğrusu yeşil ✓, kullanıcının yanlış seçtiği kırmızı ✕, ötekiler sade ve “?” işaretli (v1099); birine dokununca onun nedeni aynı kutuda yazar. Devam bu kutudan ayrı ve biraz aşağıdadır. Cevap gelince cümle, düğmeler ve Devam yerinden oynamaz. Depodaki bütün yanlış seçeneklerin ve kalıpla kurulan soruların açıklaması vardır; dersin hazırlanmış sorularında nedeni görev yazar. Cevaptan sonra cümlenin okunması “Cümleyi otomatik oku” ayarına bağlıdır (çark menüsü, yalnız Gramer için, Kart modunun sesinden ayrı; ilk hâli açık). Üst satırdaki hoparlör cevaptan sonra cümleyi istendiğinde okur. | Test geçti (v1025); telefonda görülmedi |
| G11 | Gramer sorusu 4 seçeneklidir (Pilot 26.12: “mümkünse 4 seçenekten az olmasın”). Dördüncü seçenek ikinci bir doğru cevap doğuracaksa soru 3 seçenekle kalır (600 sorunun 14’ü: a · an · the’de 13, Genitiv’de 1; dersten kurulan a · an soruları). Uydurma seçenek yazılmaz; G7 dördüncü seçenek için de geçerlidir. | Test geçti (v1025); telefonda görülmedi |
| G12 | İngilizce gramer sorusunda Almanca terim “artikel” yazmaz: boş seçenek “— (boş bırakılır)”, kurallarda “a / an / the” yazar. Almancada “— (Artikel yok)” kalır. | Geçti (v1029); telefonda görülmedi |
| G13 | Depoya eklenen her konu, okunan derste geçiyorsa ders bitiminde sorulur (Pilot 27.12: “eklediğin konular çalıştığım, okuduğum derslerin içinde olunca ders bitiminde soru hazırlayıp sor”). İki yoldan: 1) dersin gramer hazırlığı (G8) konu listesini depodan okur, yeni konu görev için kendiliğinden açılır ve soru dersin kendi cümlesinden yazılır; 2) telefon dersin metninde konunun izini arar (than, some / any, at night; kann / muss, nicht / kein, sonda kalan ön ek) ve izini bulduğu konunun depo sorularını turda öteki konuların önüne alır. İz araması soru kurmaz, yalnız sırayı değiştirir. Daha önce hazırlanmış ders yeniden açılınca bir kez daha gönderilir (v1038, G14; önce gönderilmiyordu). Yeni konunun her yanlış seçeneğinin nedeni soru soru yazılır. | Test geçti (v1037); telefonda görülmedi |
| G14 | Konu envanteri ve gramer verileri (Pilot 27.12: “konu başlıklarını olabildiğince arttır; dersin sonunda derste geçen yapılardan o başlıklara göre soru hazırla; gramer deposunda olmayan gramer yapısı olmasın; verilerini tut; planlamanı yap”). 1) Konu listesi iki katmandır: depoda 30 sorusu olan konular (G6) ve yalnız başlığı, seviyesi ve tek cümlelik kuralı olan konular (gramer.js `GR_PLAN`; İngilizce 25, Almanca 23; toplam İngilizce 38, Almanca 36 başlık). Dersin gramer hazırlığı (G8) iki katmanı da kullanır: başlığın depoda sorusu olmasa da soru dersin kendi cümlesinden yazılır ve ders bitiminde sorulur. 2) Kapsam önce gelir: görev dersteki yapıları başlıklarla eşleştirir ve derste geçen her başlıktan en az 1 soru yazmaya çalışır; bir dersten en çok 20 soru. 3) Listede karşılığı olmayan yapıdan soru yazılmaz; görev yapının adını cevap dosyasına yazar. Telefon bunu saklar; çalışma ayarları › Gramer verileri’nde başlık başına ders / soru sayısı, depoda sorusu olmayan başlıklar ve listede olmayan yapılar görünür. Aynı döküm cevap dosyalarından `gramer.py veri` ile alınır. 4) Listede olmayan yapı görülünce başlık olarak eklenir; başlığa 30 depo sorusu yazılınca `GR_PLAN`’dan çıkar, `GR`’ye girer (kimlik değişmez). Sıra: derslerde en çok soru yazılan başlık önce. 5) Başlık eklenince konu listesi sürümü artar; eski listeyle hazırlanmış ders yeniden açıldığında bir kez daha hazırlığa gönderilir. Depoda sorusu olmayan başlık çalışma ayarlarındaki konu kutularında yoktur, kapatılamaz. Depo konuları İngilizce 18, Almanca 16 (1.020 soru; v1103), yalnız başlık İngilizce 39, Almanca 41; toplam her dilde 57 başlık. Yeni başlıkların kaynağı: British Council A1–C1 dil bilgisi dizini, Core Inventory özeti, telc A2 / B1 ve Goethe B2 dil bilgisi özetleri, Uni Freiburg C1–C2 izlencesi; sorular kaynaklardan alınmaz, elle yazılır. | Test geçti (v1038, v1077); gerçek görev 27.12’de çalıştı (8 ders, 134 soru); telefonda görülmedi |
| G15 | Seviyeye göre zorluk ve boşluk doldurma (Pilot 27.12: “bütün seviyeler için olsun; zorluğu kullanıcının seviyesine göre ayarla; benim seviyem üst, alt seviyelerden birkaç soru sor, hata varsa o seviyedeki boşluğu doldur”). 1) Her konunun bir CEFR basamağı vardır (A1–C1; depo konularında gramer.js `GR_LV`, başlıklarda `GR_PLAN`). 2) Seviyeyi Lexora cevaplardan arka planda kestirir (Pilot 27.12: “kullanıcının seviyesini gizliden tespit et, zayıf noktalarına daha çok sor”; `grEst`, `D.gram[dil].est`): A2 ile B1 arasından başlar, kolay soruda yanlış düşürür, zor soruda doğru yükseltir; ekranda gösterilmez. İsteyen çalışma ayarları › Gramer › “Seviyem”den sabitler (`ul`), ilk hâli Otomatik. 3) 10 soruluk depo turu: boşluk bulunan konulardan en çok 4, alt seviyelerden 3 yoklama sorusu, bir üst seviyeden 1, kalanı kullanıcının seviyesi ve bir altı; o seviyede depo konusu yoksa en yakın alt seviye alınır. Konu içindeki 1–4 seviye ve “zayıf konudan daha çok soru” (G3) aynen sürer. 4) Seviyenin altındaki bir konuda bir yanlış, kendi seviyesindeki konuda iki yanlış üst üste konuyu “boşluk” olarak işaretler (dersin hazırlanmış sorusunda da); sonraki turlarda öne alınır, aynı konuda dört doğru üst üste boşluğu kapatır. Tur sonunda ve ayarlarda boşluk bulunan konular yazar. 5) Ders sonu turunun sırası değişmez (G8). 6) Kestirim yalnız gramer sorularını seçer; kelimelere, kartlara ve derslere dokunmaz. 7) Üst seviyedeki kullanıcı da temel hata yapabilir (Pilot 27.12: “özellikle basic zor soruları da sor; düşük seviyeden örnekleyip hatayı tespit et, o seviyedeki yanlış bildiği konulardan sor”): 3 yoklama sorusu üç ayrı alt seviye konusundan ve önce temel konuların elle seçilmiş tuzaklı sorularından gelir (`GR_HARD`, A1–A2 konu başına 8); en az sorulan konu önce gelir, böylece zamanla bütün temel konular yoklanır. Bir seviyede boşluk çıkınca yoklamanın ikisi o seviyenin öteki konularından seçilir. 8) Yeni kullanıcı (o dilde 10’dan az gramer cevabı; Pilot 27.12: “yeni kullanıcıya depodan aynı mantıkla sor, gramerini gizli planda takip et, otomatik ayarla”): ilk tur gizli yerleştirmedir, kolaydan zora 4 A1, 3 A2, 3 B1 sorusu ayrı konulardan gelir; ilk cevaplar kötüyse kalan zor sorular tur içinde kolaylaşır (`grPlace`, `grEase`). Sonuç ekranda seviye olarak gösterilmez. | Test geçti (v1077); telefonda görülmedi |

### Yapılan işler: gramer

| Tarih | Sürüm | Ne yapıldı | Nerede | Kural |
| --- | --- | --- | --- | --- |
| 28.12 | v1103 | Depoya B2 basamağında ilk iki konu (İngilizce participle yapıları: -ing · -ed kısaltmaları; Almanca Konjunktiv II geçmişi: hätte · wäre + Partizip II; 60 soru, nedenleriyle); ayrı bir okuyucunun denetiminden sonra 9 seçenek, 4 açıklama ve 7 çeviri düzeltildi | gramer.js `GR`, `GR_PLAN`, `GR_LV`; gramerneden.js `Z`; tools/gramer-depo/KURALLAR.md; testler gramer-seviye-v1077, gramer-envanter-v1038, gramer-konular-v1037 | G6 G14 |
| 27.12 | v1099 | Cevap ekranı sadeleşti: seçenekler ve açıklama tek kutuda, kırmızı yalnız yanlış seçilende | gramer.js `grResHtml`; lexora-theme.css | G10 |
| 27.12 | v1084 | Yeni kullanıcıya gizli yerleştirme turu; depoya dört A1 konusu (İngilizce present simple · continuous, soru ve olumsuz, zamirler; Almanca Possessivartikel; 120 soru) | gramer.js `GR`, `GR_LV`, `GR_HARD`, `grPlace`, `grEase`; gramerneden.js `Z`; test gramer-seviye-v1077 | G6 G14 G15 |
| 27.12 | v1081 | Seviye cevaplardan arka planda kestirilir; yoklama soruları temel konuların tuzaklı sorularından, üç ayrı konudan; boşluk çıkan seviyenin öteki konuları da yoklanır | gramer.js `grEst`, `grUL`, `GR_HARD`, `grProbe`, `grPickLv`, `gramAns` (konu sayacı `n`); test gramer-seviye-v1077 | G15 |
| 27.12 | v1077 | Seviyeye göre tur ve boşluk doldurma; depoya iki konu (İngilizce özne · fiil uyumu, Almanca Personalpronomen; 60 soru, nedenleriyle); internetteki seviyeli envanterlerle karşılaştırılıp 40 yeni başlık (İngilizce 19, Almanca 21) dersin hazırlığına açıldı; konu listesi sürümü 3 | gramer.js `GR`, `GR_PLAN`, `GR_LV`, `grPickLv`, `grSetUL`, `gramAns`, `grSoHtml`; gramerneden.js `Z` (dil önekli anahtar); gramerdepo.js `PV`; lexora-theme.css; tools/gramer-depo/KURALLAR.md; test gramer-seviye-v1077 | G6 G14 G15 |
| 27.12 | v1051 | Cevap ekranı yenilendi: lambalı ipucu, yan yana küçük seçenekler, dokunulanın nedeni, ayrı duran Devam; bütün çalışma modlarında Devam’a basmadan geçmez | gramer.js `grResHtml`, `grWhySel`; study.js `soAuto`; modes2.js, quiz.js, lexora-theme.css | G10 A20 A12 |
| 27.12 | v1038 | Konu envanteri: 48 yeni başlık (İngilizce 25, Almanca 23) dersin hazırlığına açıldı; görev önce kapsama bakar, bir dersten 20 soruya kadar yazar, listede olmayan yapıyı bildirir; telefon verileri saklar ve gösterir; eski listeyle hazırlanmış ders açılınca yeniden hazırlanır | gramer.js `GR_PLAN`, `grTopicsAll`, `grDataHtml`; gramerdepo.js `PV`, `stats`, `want`, `apply`; tools/gramer-depo/ (gramer.py `plan`, `veri`, KURALLAR.md, GOREV.md); görev metni | G8 G13 G14 |
| 27.12 | v1037 | 6 yeni konu, 180 soru (İngilizce: karşılaştırma, some · any · much · many, edatlar; Almanca: Modalverben, trennbare Verben, nicht · kein); derste izi görülen konu turda öne alınır; görev kurallarına yeni konuların tuzakları eklendi | gramer.js `GR`, `GRL_SEEN`, `grSeen`, `grLessonPick`; gramerneden.js `Z`; tools/gramer-depo/KURALLAR.md | G6 G13 |
| 26.12 | v1025 | Yanlış seçeneğin nedeni yazılıyor; sorular 4 seçenekli; cümleyi otomatik okuma ayarı ve dinle düğmesi; depoda ikinci doğrusu çıkabilen 7 soru düzeltildi; “Sie hat / Sie haben” artık sorulmuyor | gramerneden.js (yeni) `grWhy`, gramer.js, gramerdepo.js, tools/gramer-depo/ | G7 G10 G11 |
| 26.12 | v1023 | Dersten çalışmanın üç menüsüne Gramer düğmesi | library.js `lxGramTile`, lexora-buttons.css | G9 L6 |
| 26.12 | v1022 | Dersin gramer hazırlığı: telefon dersin cümlelerini gönderir, görev soruları yazar, telefon denetleyip saklar; turda önce hazırlanmış sorular | gramerdepo.js (yeni), gramer.js `grLessonPrep`, gemdrive.js, tools/gramer-depo/ (KURALLAR.md, gramer.py); “Gramer hazırlama Lexora” görevi | G8 |
| 26.12 | v1019 | Gramer: depo soruları baştan okundu (31 düzeltme); önce dersten, yetmezse ilgili depo konusundan; artikel sorusunda güvenli çeldirici | gramer.js `GR`, `grLessonPick`, `GRL_TOPIC`, `GRL_DX`, `GRL_P2` | G5, G7 |
| 26.12 | v1016 | Gramer deposu 20 konu / 600 soru (Almanca +4, İngilizce +3); dersten soru kuran kalıplar yeni konulara genişledi | gramer.js `GR`, `GRL`, `grLessonBank` | G5, G6 |
| 26.12 | v1014 | Gramer konuları 4’ten 13’e çıktı (Almanca +4, İngilizce +5; 270 yeni soru) | gramer.js `GR`, `grPick` | G6 |
| 26.12 | v1008 | Dersten çalışırken sorular dersin cümlelerinden | gramer.js `grLessonBank`, `grLessonPick` | G5 |
| 25.12 | v965 | Gramer modu geldi: İngilizce ve Almancada dört konu, 120 soru | gramer.js, study.js, ankidroid.js | G1–G4 |

## 4. Resimler, bayraklar ve sözlük deposu

Metni Claude, resmi Gemini hazırlar; ikisi birbirinin işine dokunmaz.

| No | Kural | Durum |
| --- | --- | --- |
| R1 | Önce kartın metni biter, sonra resmi çizilir. Gemini cümleyi değiştirmez. | Test yok |
| R2 | Yalnız birebir eşleşen resim yerleşir. Cümlesi değişen resim yeniden çizilir. | Test yok |
| R3 | Resimler Lexi modunda kartların çıkacağı sırayla üretilir. | Test yok |
| R4 | Resim hedef kelimeyi öne çıkarır ve cümleyi birebir yansıtır. | Elle bakılır |
| R5 | Sarı bayrak metin hatasıdır, Claude’a gider. Kırmızı bayrak resim hatasıdır, Gemini’ye gider. | Geçti |
| R6 | Tek bir anlam da bayraklanabilir, Lexi modunda da. Sözlük listesinde anlam satırı (kelime · 2. anlam) o anlamın bayrağını, kartın tamamı bayrağını ve kelimenin yıldızını gösterir; kartta değişince satır hemen yenilenir (v1020). Çok anlamlı kartta anlam bayrakları anlamın yanındadır; kart baştan sona hatalıysa alttaki genel seviye sırasının başındaki iki bayrak kutusu kartın tamamını işaretler. Tek anlamlı kartta altta “Resim hatası / Metin hatası” satırı vardır. “Bu cümlede” ve Cümlelerim simgesi kırmızı toplu iğnedir, her yerde aynıdır: kart, Cümlelerim, hızlı bakıştaki “bu cümlede” etiketi ve seviye başlığı (Pilot 26.12 13:58: “bu pin işareti gayet güzel, sembolleri sabitleyeceğiz”; v990’da mavi konuşma balonuydu). (i) kartta tek yerdedir: başlıkta, türün yanında; açıklamasındaki iğne ve bayraklar karttaki çizimlerin aynısıdır, emoji kullanılmaz. | Geçti (v1003); telefonda görülmedi |
| R7 | Kullanıcının kelimeleri bitince resim üretimi depo kelimeleriyle sürer. | Yapılmadı |
| R8 | Küçük resme basılı tutunca resim büyür, dokununca kapanır; altındaki kart dönmez, seçim yapılmaz. Çalışma modlarında, Lexi modunda, sözlük kartında, küçük pencerede ve sözlük listesinde aynıdır. Zaten tam boy olan tek resim büyümez. | Geçti (v960); telefonda görülmedi |
| R30 | Kart resmi 3:4 dikeydir. Bu orandan %15’ten çok sapan (kare, yatay) resim Sözlük → Filtreler → Resim → “Boyutu hatalı” süzgecinde listelenir, en son gelen üsttedir. Tek resimli kart da sayılır: kare resim kartı standarttan kısa gösterir (Pilot 27.12 22:03, v1093; önce sayılmıyordu). İki düğme vardır: “Son 10 günde gelenleri yeniden çizdir” ve “Hepsini yeniden çizdir”; resim hatası bayrağı koyar, 12 saniye geri alınabilir. Eski resim yenisi gelene kadar durur. Uygulama eskileri kendiliğinden toplu çizdirmez. Üretim talimatı her resmi dikey 3:4 ister (önce boyut hiç yazmıyordu); yine de yanlış boyutta gelen yeni resim bir kez kendiliğinden kırmızı bayrakla geri gider, ikinci kez yanlış gelirse döngüye girmez, süzgeçte kalır (Pilot 27.12, overlook; v1091). | Test geçti (v1089, v1090, v1091); telefonda görülmedi |
| R31 | Tek resimli kartta resim her zaman kartın enini doldurur ve kendi oranında durur: uzatma, kırpma, bulanık şerit ya da başka dolgu YOKTUR (Pilot 27.12 22:16: “Bulanık şerit istiyor muyum ben?”). Dikey resim uzun, kare resim daha kısa görünür; boylar yeni dikey resimler geldikçe eşitlenir. Eski kareler toplu olarak yeniden çizdirilmez, yalnız Pilot isterse (R30 süzgeci). Resme görsel bir şey eklemeden önce Pilot’a sorulur. | Test geçti (v1096); telefonda görülmedi |
| R32 | Resim üretimi (Gemini) her çalışmada geçici çalışma alanını temizler: başta eski artıkları, sonda paketin Drive’a yüklendiği doğrulandıktan sonra kendi dosyalarını siler. Drive’daki dosyalar silinmez. Alan yine dolarsa yeni resim çizilmez, özete “GEÇİCİ ALAN DOLU” yazılır. | Test geçti (v1098); gerçek çalışmada izleniyor |
| R33 | Resim paketi iki kez kontrol edilir: her resim çizilince, sonra yüklemeden önce hazır paketin tamamı (resim doğru kartta mı, cümleyle birebir mi, 3:4 mü, etiketler ve liste tutuyor mu). Şüpheli resim pakete girmez, kart sonraki çalışmada yeniden çizilir. Kural her dilde aynıdır (Pilot 27.12 23:49: “Gerekirse 2 kere kontrol et. Standartlaşalım”). | Test geçti (v1101); gerçek çalışmada izleniyor |
| R34 | Claude, paketlere bakarken hatalı bulduğu resme kendisi kırmızı bayrak koyar; kullanıcıdan istemez (Pilot 28.12 07:30: “Hata olduğunu düşündüğün kartlara sen de bayrak koyabilirsin. Beni uğraştırma”). Yol: “Metni Tamamlananlar” klasörüne `bayrak-*.json`; Lexora açılınca alır. Bayrak yalnız bakılan resim hâlâ karttaysa konur; sarı bayrak, seviye, tekrar ve metin değişmez, kullanıcının kaldırdığı bayrak geri konmaz. | Test geçti (v1104); telefonda görülmedi |
| R35 | Kartın tamamında kırmızı ve sarı bayrak birlikte durabilir (kart komple yenilensin). Lexi modundaki ve çalışma şeridindeki bayrak menüsünde “İkisi birden” satırı ikisini tek dokunuşla koyar; kelime kartında iki düğme bağımsızdır. Önce metin düzelir, sonra resim yeni cümleye göre çizilir: metin düzelince yalnız sarı, resim gelince yalnız kırmızı kalkar. Bütün dillerde aynıdır (Pilot 28.12). | Test geçti (v1107); telefonda görülmedi |
| S1 | Depoda her zaman kullanıcının sözlüğünden fazla kelime bulunur. Önemli kelimeler önce eklenir. | Elle bakılır |
| S2 | Mavi kelimenin kartı açılınca depodaki hazır kart hemen gelir. | Kök hâlinde geçti; çekimli kelimede eksik |
| S3 | Mavi kelime iki yolla eklenir: küçük pencerede “Ekle” demek ya da kartını açmak. Yanlış işaretlenen kelime “Yok say” ile çıkarılır. | Geçti |
| S4 | Depo ortaktır. Seviye, ilerleme ve bayrak kişiseldir, depoya yazılmaz. | Geçti |
| S5 | Özel ad, kısaltma ve bozuk yazım depoya girmez. | Elle bakılır |
| S6 | Elle eklenen kelime önce kullanıcının sözlüğünde, sonra depoda aranır. İkisinde de yoksa çevrim içi sözlükten geçici anlamla eklenir; metni ve resmi otomasyon tamamlar. | Test geçti; telefonda görülmedi |
| S7 | Kullanıcının yazdığı anlam doğrulanmadan karta girmez; kelimeyle uyumsuzsa eklenmez. Kartta 4 anlam varsa yakın anlamın yanına yazılır (K1). | Test geçti; telefonda görülmedi |
| S8 | Sayfa çevrilince veya ders bitince topluca bilinen olan kelime hazırlama sırasına girmez. Kartı açılınca, ✓ denince ya da Sözlükte “Anlamı eksik” süzgecindeki “kelimeyi tamamla” düğmesine basınca girer; seviyesi değişmez (her seviye için: A7, v1079). | Geçti (v946, v997, v1079); telefonda görülmedi |
| S9 | Claude’a gönderilmeden önce depoya bakılır. Hazır kart varsa o kullanılır. | Geçti (v946) |
| S10 | Kullanıcının elle düzelttiği kart (Kartı düzenle, Anlamı böl / birleştir) denetim kuyruğuna girer; “Metin tamamlama Lexora” görevi önceki hâli, şimdiki hâli ve depodaki hâli karşılaştırır. Doğruysa kart korunur, eksik cümle tamamlanır ve gerekiyorsa depo da düzelir. Yanlışsa depo değişmez, kullanıcının kartı doğrusuyla düzelir; kartta neden ve kullanıcının yazdığı görünür. Onay sorulmaz; yalnız resimli bir anlam kaldırılacaksa “İncele”de sorulur. Telefon depoya hiç yazmaz (S4). Doğrulanmış düzeltme paketi (4 ile başlar) sonraki emoji ya da üretim paketiyle ezilmez. | Test geçti (v1004); gerçek görevle henüz çalışmadı; telefonda denenmedi |
| S11 | Metin tamamlama ve denetimde dil payı: İngilizce %45, Almanca %45, Rusça %10 (Pilot 26.12). Önce bayraklı, elle düzeltilen ve yeni kartlar gider; pay aynı öncelikteki kartlar arasında dengelenir. Bir dilde iş kalmazsa payı ötekilere geçer. | Geçti (v1007); gerçek görevle henüz çalışmadı |
| S12 | Sözlük aramasında seviye değişince üstteki “Kartın” satırı da listeyle birlikte değişir. Aranan kelime yok sayılmışsa yeniden ekleme önerilmez: “yok saydıkların arasında” yazar, “Yok saymayı kaldır” kelimeyi eski anlamı ve seviyesiyle geri getirir (geri alınabilir). | Test geçti (v1064); telefonda görülmedi |
| S13 | İki istatistik ekranı aynı sözcükleri kullanır: kart (farklı kart sayısı) ve cevap (basılan düğme sayısı). Bir dakikadan kısa çalışma saniyeyle yazılır (Pilot 27.12). | Geçti (v1074) |

### Yapılan işler: resim, bayrak ve depo

| Tarih | Sürüm | Ne yapıldı | Nerede | Kural |
| --- | --- | --- | --- | --- |
| 28.12 | v1104 | Claude hatalı resme Drive üzerinden kırmızı bayrak koyabiliyor | resimdenetim.js `lxResimBayrak`; gemdrive.js `takeText`; test resim-bayrak-v1104 | R34 |
| 27.12 | v1101 | Resim üretim talimatına yüklemeden önce zorunlu ikinci kontrol | gemdrive.js `GUIDE` 10. madde; test gemini-ikinci-kontrol-v1101 | R33 |
| 27.12 | v1098 | Resim üretim talimatına geçici alan temizliği; dolan Gemini sohbetleri yerine yeni saatlik görevler (İngilizce ve Almanca “v2”), eskiler duraklatıldı | gemdrive.js `GUIDE` 12. madde; Gemini “Planlandı”; test gemini-gecici-alan-v1098 | R32 |
| 27.12 | v1096 | Bulanık şerit kaldırıldı; resim kartın enini doldurur, kendi oranında | lexora-theme.css; index.html; anki.js; resimdenetim.js; test resim-en-v1096 | R31 |
| 27.12 | v1095 | Tek resimli bütün kartlarda aynı kutu: tam en, 3:4 | lexora-theme.css; resimdenetim.js `lxFrame34`; test resim-cerceve-v1094 | R31 |
| 27.12 | v1094 | Kare resimler kırpılmadan standart 3:4 çerçevede | resimdenetim.js `lxFrame34`; index.html `fill`; anki.js `imgData`; test resim-cerceve-v1094 | R31 |
| 27.12 | v1093 | Boyut süzgeci ve otomatik geri gönderme tek resimli kartları da kapsıyor | resimdenetim.js `bad`; imgslots.js `lxSlotApply`; test resim-boyut-v1089 | R30 |
| 27.12 | v1091 | Resim üretim talimatına dikey 3:4 zorunluluğu; kare gelen yeni resim bir kez geri gider; süzgeç düğmeleri 10 gün ve kendi satırında | gemdrive.js `GUIDE`; imgslots.js `lxSlotApply` (oddR); resimdenetim.js; lemma.js; test resim-boyut-v1089 | R30 |
| 27.12 | v1090 | “Boyutu hatalı” süzgeci yalnız çok resimli kartları sayıyor; düğme kaybolmuyor, son 30 gün ayrı düğme | resimdenetim.js `bar`, `run`; lemma.js `dictList`; test resim-boyut-v1089 | R30 |
| 27.12 | v1089 | Boyutu hatalı (kare) resimleri bulan sözlük süzgeci ve toplu yeniden çizdirme | resimdenetim.js `lxResimBoyut`; lemma.js; lexora-theme.css; test resim-boyut-v1089 | R30 |
| 26.12 | v1020 | Sözlük listesi: anlam satırında bayrak ve yıldız (knock out’ta 2. anlamın sarı bayrağı görünmüyordu; yıldız liste yenilenene kadar çıkmıyordu) | lemma.js `lxRowFlag`, `lxDictRowRefresh`, `lxFlagMatch` | R6 |
| 26.12 | v1007 | Metin paketleri ve denetim listesi dil payıyla karışır: 10 kartlık pakette 4–5 İngilizce, 4–5 Almanca, 1 Rusça | claudefix.js `lxLangMix`; gemdrive.js `sendText`; “Metin tamamlama Lexora” görevi | S11 |
| 26.12 | v1004 | Kullanıcı düzeltmesi kuyruğu: elle düzeltilen kart denetlenir; doğruysa depo, yanlışsa kullanıcının kartı düzelir | duzeltme.js (yeni), claudefix.js, sozlukdepo.js, anlambol.js, editor.js, tools/sozluk-depo/kullanici.py; “Metin tamamlama Lexora” görevi | S10 |
| 26.12 | v1003 | (i) açıklamasında ve dokununca çıkan yazıda eski balon ve bayrak emojileri yerine karttaki çizimler | lingq.js, backup.js `lxInfo` | R6 |
| 26.12 | v1001 | “Bu cümlede” simgesi her yerde aynı kırmızı toplu iğne (balon kalktı) | icons.js `pin`; lingq.js `lxPinBox`; library.js hızlı bakış | R6 |
| 26.12 | v990 | “Bu cümlede” simgesi mavi konuşma balonu oldu (kart, Cümlelerim, hızlı bakış); (i) başlıkta tek yerde; alttaki genel sıraya kartın tamamı için iki bayrak geldi | lingq.js `lxFlagRow`, `slPills`, `lxPinBox`; icons.js `sentence`; lexora-buttons.css | R6, M13 |
| 26.12 | v982 | Çok anlamlı kartta alttaki bayrak satırı kalktı; iğne ve bayrak dokununca adını gösteriyor, (i) açıklıyor | lingq.js `lxFlagRow`, `slPills`; backup.js `lxTip` | R6 |
| 25.12 | v973 | Bayrak menüsünde kırmızı ve sarı bayrak diğerleriyle aynı boy ve aynı sütunda | lexora-theme.css | R5 |
| 25.12 | v970 | Sözlükte sola kaydırıp hemen bayrağa ya da “Geri al”a dokununca işlem artık hep yapılıyor | lemma.js `lxTapNow` | R5 |
| 25.12 | v960 | Küçük resimler bütün çalışma modlarında, Lexi modunda ve küçük pencerede basılı tutunca büyüyor | lingq.js `lxPicZoom`, anki.js `kzoom` | R8 |
| 25.12 | – | “Emoji düzeltme Lexora” görevi yenilendi: kararı Gemini veriyor, Claude her satırı okuyup denetledikten sonra yüklüyor (her gün 09.17, 12.17, 15.17, 18.17, 21.17; bilgisayar açık olmalı). Eski görev kapatıldı; depoda 33 paket bitti (son 12’si Gemini ile: 1.294 anlam, 7 satır düzeltildi) | tools/sozluk-depo/emoji.py, EMOJI-GEMINI.md | K10 |
| 25.12 | – | Emoji kararını Gemini’nin (Antigravity) vermesi denendi: 3 paket, 369 anlam, 282 değişiklik; sonuç gözle okundu ve yüklendi. Toplam 11 depo paketi düzeltildi | tools/sozluk-depo/emoji.py, EMOJI-GEMINI.md | K10 |
| 25.12 | v956 | Emoji denetimi kullanıcının kendi sözlüğünü de kapsıyor; depodan daha önce alınmış karta düzeltilmiş emoji geliyor; metin tamamlama her kartta emojiye de bakıyor | emojidenetim.js, gemdrive.js, claudefix.js, “Emoji düzeltme Lexora” ve “Metin tamamlama Lexora” görevleri | K10 |
| 25.12 | – | Eski depo kartlarının emojisi düzeltilmeye başlandı: 412 paketin 8’i yüklendi (1.014 anlamın 812’si değişti); kalan 404 paket bekliyor | tools/sozluk-depo/emoji.py, 3 ile başlayan depo paketleri | K10 |
| 25.12 | – | “Depo büyütme Lexora” artık Gemini ile ve günde 6 kez çalışıyor (07.40, 10.40, 13.40, 16.40, 19.40, 22.40; her seferinde 100 aday; bilgisayar açık olmalı): Gemini yazar, ikinci Gemini denetler, Claude her kartı okuyup yükler. 01.10’daki gece görevi kapatıldı | tools/sozluk-depo/kart.py, KART-GEMINI-YAZIM.md, KART-GEMINI-KONTROL.md | S1 |
| 25.12 | – | Gece görevi “Depo büyütme Lexora” (01:10) yeni kelime listesi aldı: yaklaşık 15.900 aday, gecede 100; Rusça öbekler de eklendi | tools/sozluk-depo/kuyruk-*.tsv, sira.py | S1 |
| 25.12 | v949 | İngilizce, Almanca ve Rusça depo kuyrukları tamamlandı (412 paket); hazır kartı olan yaygın öbekler okuma önerilerine eklendi | phr-en.txt, phr-de.txt, tools/sozluk-depo/oneriye.py | S1, O13 |
| 25.12 | v946 | Küçük pencereye “Ekle” ve “Yok say” düğmeleri geldi | library.js `lxWordTap` | S3 |
| 25.12 | v946 | Topluca bilinen kelimeler sıradan çıktı | claudefix.js `lxAutoKnown`, imgslots.js | S8 |
| 25.12 | v946 | Göndermeden önce depoya bakılıyor | sozlukdepo.js, gemdrive.js | S9 |
| 25.12 | v943 | Sözlüğe elle kelime ekleme geldi | sozlukekle.js | S6 |
| 25.12 | v928 | Çekimli kelimenin resmi köke yalnız anlam uyuyorsa geçiyor | lemma.js | R2 |
| 24.12 | v925 | Eski cümleden kalan resimler bulunup yeniden çizime giriyor | resimdenetim.js | R2 |
| 24.12 | v924 | Seçili bayrak dolgun renkli oldu | lingq.js | R5 |

## 5. Kütüphane, video, ana sayfa ve menüler

Her şey sade, ortalı ve tek yerdedir; aynı işi yapan iki düğme olmaz.

| No | Kural | Durum |
| --- | --- | --- |
| L1 | Depo dersleri yalnız Keşfet’te görünür. Kullanıcı ekleyince kütüphaneye ve telefona iner. | Test yok |
| L2 | Kütüphanedeki her kurs depoda da bulunur, kişisel veri gitmez. | Geçti |
| L3 | Videosu olan ders Video, yalnız sesi olan Sesli, yalnız metni olan Okuma bölümündedir. | Test yok |
| L4 | Dersin videosu varsa bulunup derse bağlanır. Yazı, videodaki konuşmayla birlikte ilerler. | Eşleme testi geçti; 322 dersin videosu metni tutmadı |
| L5 | LingQ derslerinde LingQ’nun kendi cümle zamanları aynen kullanılır. | Geçti |
| L16 | Video–yazı senkronu her gece ölçülür. Doğru çıkan ders kaydedilir ve bir daha ölçülmez; yalnız yeni ya da ölçülmemiş dersler sıraya girer. | Araç 10 gerçek dersle denendi |
| L17 | Ders sonunda “Dersi Bitir”in yanında ve bitiş sayfasında “Sonraki ders” vardır. Ders bitmiş sayılır, bu dersten sonraki bitmemiş ders açılır; o ders depodaysa inip açılır. | Geçti (v959); telefonda görülmedi |
| L18 | Kullanıcının kendi eklediği ders düzenlenir (“Dersi düzenle”: derse uzun basınca ve ders içinde Ayarlar › Ders). Kütüphaneden çekilen ders kilitlidir: adı, metni ve sesi değişmez, menüsünde düzenleme çıkmaz (sesi olmayan kütüphane dersine ses ekleme v994’te kapatıldı, 8. bölümde bekliyor). Düz metin dersinde ad ve bütün metin, zamanlı cümleli derste cümle cümle (zamanlar aynen kalır), My Mistakes’te cümle ve Türkçesi (hata kaydına yazılır, gece dosyası üzerine yazmaz, Lexi kartı da değişir), kelime listesinde yalnız ad düzenlenir. Tedbirler: önceki hâl cihazda saklanır ve “Son düzenlemeyi geri al” ile döner; değişmeyen cümlenin çevirisi ve ses zamanı korunur, değişenin çevirisi yeniden alınır (L19); okuma yeri aynı cümlede kalır; boş metin kaydedilmez; kelimelere, seviyelere, tekrar geçmişine dokunulmaz. Ses dosyası ve bağlantısı bu pencereden eklenir, değiştirilir, kaldırılır. Bütün dillerde aynıdır. | Test geçti (v989); telefonda denenmedi |
| L19 | Ders metni değişince çeviri yenilenir. Her cümle çevirisi, çevrildiği cümlenin parmak iziyle saklanır. Cümlesi değişen (kelime eklenen, çıkarılan) cümlenin eski çevirisi gösterilmez; çeviri düğmesi yalnız o cümleleri yeniden çevirir, değişmeyenler için yeni istek gitmez. Yeri kayan ama metni aynı cümle çevirisini yeni yerinde tutar; derste iki kez geçen cümle çeviriyi paylaşır. Elle yazılan çeviri cümlesi aynı kaldıkça korunur, cümle değişirse yenisi alınır. Bütün hedef dillerde (Türkçe, İngilizce, Almanca…) ve bütün modlarda (sayfa, kaydırma, cümle, video) aynıdır. Eski (izsiz) çeviriler olduğu gibi kabul edilir; My Mistakes çevirisi hata kaydından gelir, bu kural ona dokunmaz. | Test geçti (v992); gerçek bir haber metninde 12 cümleden yalnız düzenlenen 1’i yeniden çevrildi; telefonda denenmedi |
| L20 | Kütüphanede “Eklediklerim” sekmesi vardır (LingQ’daki My Imports): kullanıcının kendi eklediği bütün dersler burada toplanır — yapıştırılan metin, dosya, Güncel’den ve web’den alınan, YouTube’dan çekilen, yapay zekâyla hazırlanan. Kütüphaneden ya da depodan çekilen ders, onun kopyası, kelime listesi ve My Mistakes buraya girmez. Ölçüt “Dersi düzenle” ile aynıdır (L18): burada görünen ders düzenlenebilir. Sekme dersleri gösterir; Kurslar’a geçilebilir. | Test geçti (v998); telefonda denenmedi |
| L21 | Ders eklenince (Güncel, Dersleri keşfet) alt çubuğun üstünde “Ders eklendi” kartı çıkar: kapak, ders adı, “Dersi aç” ve ✕. Kendiliğinden kapanmaz; yeni ders eklenince yenisiyle değişir, bir ders açılınca kalkar. Eklenirken “Ekle” düğmesi kendi boyunda döner; ayrıca bildirim çıkmaz. Dosyadan ve web’den eklenen ders eskisi gibi doğrudan açılır. | Test geçti (v999); telefonda görülmedi |
| L22 | Ders sonu ekranı her okuma modunda aşağı yukarı kayar. “Sonraki derse geç” yüzmez: çalışma düğmelerinin ve kelime listesinin hemen altında, sayfanın kendi sırasında tam genişlikte durur (en az 64 px), hiçbir düğmeyi örtmez (Pilot 27.12, v1059). Önceki karar (v1008, v1013: dipten yukarıda yüzen kalın çubuk ve ✕) bununla değişti. “Bu dersi beğendin mi?” tek ince satırdır. “Dersin kelime listesi”, “Dersi tekrar dinle / oku” ve “Kursu gözden geçir” renkli düğmelerdir (yeşil, mavi, kehribar), simgeleri çizimdir. | Geçti (v1008, v1010, v1059); telefonda görülmedi |
| L23 | Biten ders her yerde aynı yeşil “✓ Bitti” etiketini taşır: ana sayfadaki “Çalışmaya devam et” kartı (altında “Bitti” yazar), kütüphane ve kurs listeleri. Okuma ekranında başlıkta yeşil ✓ durur, son sayfadaki düğme “Bitti ✓” olur ve ders sonu ekranını açar. | Geçti (v1008); telefonda görülmedi |
| L24 | Videolu ve sesli derste üstteki düğme sırasında “Dersi baştan oynat” vardır (Kaydır ve Sayfa modu). Dersin ortasındayken ilk dokunuş sorar, 4 saniye içinde ikinci dokunuş başlatır. Cümle modunda aynı yerdeki düğme cümleyi tekrarlar; dersin tekrarı ders sonu ekranındadır. | Geçti (v1009); telefonda görülmedi |
| L25 | Ders kelime listesinde “Yok sayılan” satırları öteki listelerle aynı biçimdedir: tek satır, aynı yazı boyu, aynı yükseklik; sağda “Mavi yap”. Ayrı bir büyük kutu biçimi yoktur. | Geçti (v1012); telefonda görülmedi |
| L26 | Sesli ve videolu derste “çalan cümleye dön” düğmesi (sağ altta, ses dalgası simgeli) ses dururken de çıkar: elle kaydırınca ya da sayfa çevirince duran cümle ekrandan çıkarsa görünür; basınca o cümleye döner ve kalkar, cümle elle yeniden ekrana gelince de kalkar. Oynat düğmesi eskisi gibi ekrandaki yerden başlatır; kaldığın yerden sürdürmek için önce bu düğmeye basılır. Cümle modunda ve “Takip yok” ayarında çıkmaz. | Test geçti (v1017); telefonda görülmedi |
| L27 | Ders kelime listesinde seviye verince dokunuş hemen görünür: satır anında soluklaşır, kayıt ve liste hemen ardından yenilenir, arkadaki metin bir an sonra boyanır. Seviyesi verilen kelime o cümledeki anlamıyla bilinen olduysa satır listeden çıkar (köke bağlı biçimde de). | Geçti (v1026); telefonda görülmedi |
| L28 | Güncel’de iki tür kaynak vardır. (1) Tam metinli, açık lisanslı kaynaklar: VOA, NASA, The Conversation, MIT News, netzpolitik.org (Almanca), Wikinews, Wikipedia. Metinleri sunucuda günde bir kez alınır (feeds/acik.json), telefonda her zaman eklenir; metin kısaltılmaz ve değiştirilmez, yazar, lisans ve adres derste kayıtlıdır. Depoya yalnız lisansı yeniden yayına izin veren kaynak konur. (2) Metni siteden alınan kaynaklar (BBC, dergiler): her zaman çalışmayabilir, kartında “metin siteden alınır” yazar, listede sonda durur; yazının yalnız başı gelirse (150 kelimeden az) ders yapılmaz, elle ekleme yolu gösterilir. Kaynak düğmelerinde tam metinli yazılar başta durur (Pilot 26.12: “ders ekleyemiyorum… kaliteli ve güzel yazılar alabileceğim kaynaklar lazım”). | Geçti (v1029); kaynaklar gerçek sitelerden alındı (39 yazı); telefonda görülmedi |
| L29 | Güncel’de her yazının kapağı kaynağın kendi resmidir. Akışında resim vermeyen kaynağın (The Conversation, Scientific American, ScienceDaily, Smithsonian, Wikinews) kapağı yazının sayfasından alınır; yalnız adresi saklanır. Site logosu kapak sayılmaz. Kapaksız eklenmiş ders, resim sonradan bulununca kapağını alır. Resmi hiç olmayan yazıda kaynağın harfi durur (Pilot 26.12: “bazı derslerin kapakları neden çizilmiyor?”). | Geçti (v1030); 132 kapağın hepsi bulundu, Wikinews’te 9’dan 3; telefonda görülmedi |
| L30 | Ders sonu ekranının üstünde solda çerçeveli geri (videoda kalın ✕) düğmesi, sağda Lexora’nın kendi ev simgesiyle (L’li ev) ana sayfa düğmesi vardır (ikisi 44 px, simetrik); buradaki bütün simgeler düğmesinin tam ortasındadır. Gramer düğmesi her yerde (ders sonu, ders kelime listesi, okuma ayarları) kendi rengiyle (mor) durur; “Dersin kelime listesi”, “Dersi tekrar oku”, “Kursu gözden geçir” ile aynı biçimdedir, dördünün rengi ayrıdır. Metin ve video dersinde aynı (Pilot 27.12: “Gramer renklensin… geri tuşu daha belirgin olmalı… ana sayfa tuşu olsun yukarıda”). | v1046 videolu derste kaymış çıktı (Pilot telefonda gördü); v1047’de düzeldi, v1048’de birleştirme artığı stil dosyasını bozunca yeniden kaydı; v1050 ile geçti (metin ve video, telefon koşullarında ölçülerek); telefonda görülmedi |
| L31 | YouTube dersinin altyazısı için anahtar gerektiği, video seçilmeden önce yazılır (ekleme ekranı, YouTube araması, önizleme); anahtar varsa yazı çıkmaz. Dil değişince sözlük araması temizlenir (Pilot 27.12). | Test geçti (v1055); telefonda görülmedi |
| L32 | Eklenen ders bekletilmeden kaydedilir; hemen ardından yenilense ya da kapatılsa da kaybolmaz. “Ders eklendi” kartı ders kaydedildikten sonra çıkar. | Test geçti (v1064); telefonda görülmedi |
| L33 | Kursun son dersi silinirken kursun da gideceği onayda önceden yazar. Çöp kutusunda silinen kursun altında ders adları görünür. Uzun metin eklenirken “Uzun metin hazırlanıyor…” yazar. | Test geçti (v1065); telefonda görülmedi |
| L34 | Web sayfasından alınan metin haberin kendisiyle başlar ve onunla biter; menü, başka haberler, paylaşım ve geri bildirim bölümleri alınmaz. Emin olunamazsa önizleme açıkça uyarır (Pilot 27.12). | Geçti (v1074) |
| L35 | Depoya yeni ders kaynağın kendisinden eklenir ya da özgün yazılır; LingQ’dan otomatik ders çekilmez, çünkü LingQ koşulları bunu yasaklar. VOA Learning English kaynak gösterilerek alınır (haber ajansı metni içeren yazı alınmaz). Depoda aynı adla bulunan ders yeniden eklenmez. Paket Drive’a yüklenir, katalog tools/depo-katalog-ekle.py ile güncellenir. 27.12’de eklenen: VOA Let’s Learn English Level 2 (30), American Stories (52), Words and Their Stories (162), Español A1 (12). | Paketler test ortamında açıldı; telefonda görülmedi |
| L36 | Ders bitince mavi kalan kelime varsa ders sonu ekranında, çalışma düğmelerinin üstünde “… mavi kelime kaldı” kutusu çıkar: “Hepsini bildim” (topluca bilinen yapar, “Geri al” vardır) ve “Gözden geçir” (yalnız mavi kelimelerin listesi: seviye, ✓ ya da yok say). Liste ya da ondan açılan kart kapanınca ders sonuna dönülür. Özel adlar sayılmaz. Mavi kalmadıysa kutu çıkmaz. Metin, video ve bütün diller aynıdır (Pilot 27.12). | Geçti (v1083); telefonda görülmedi |
| L37 | Kütüphane doldurulurken videolu dersler önce gelir: düşük seviyeler (A1, A2, B1, B2) ve en beğenilenler başta, dil sırası İngilizce, Almanca, İspanyolca (Pilot 27.12). Videolu ders YouTube’dan ya da kaynağın kendi video dosyasından (mp4) oynar; ikisi de aynı oynatıcıyı kullanır, metin konuşmayla yürür. Keşfet’in en üstünde “Videolu dersler” rafı vardır: A1–B2 videolu kurslar, kolaydan zora, aynı seviyede en beğenilen önce. Video dosyasında YouTube düğmesi çıkmaz; dosya açılamazsa ders sesle sürer. Bütün dillerde aynıdır. Kaynaklar: VOA Learning English (kamu malı) ve Wikimedia Commons’taki açık lisanslı videolar; kaynak kurs açıklamasında yazar. 27.12’de eklenen: İngilizce VOA Level 1 (51) ve Level 2 (29 video), Almanca Terra X (127), İspanyolca kısa videolar (18). | Geçti (v1085); telefonda görülmedi |
| L38 | Web haberinde “-end-”, arşiv, bülten ve basın iletişimi satırı haberin sonudur, sonrası alınmaz; aynı uzun satır ikinci kez alınmaz; bağlantı çevresindeki boşluk korunur. L34’ü tamamlar (Pilot 27.12). Basın alıntıları, “Weiterführende Links” bölümü ve fotoğraf kaynakları (EFE, AFP, AP) da alınmaz (v1109, Pilot 28.12). | Geçti (v1087) |
| L39 | Ses ya da video bitince ders kendiliğinden bitmez ve kapanmaz; sonda bekler (Pilot 27.12). Üç eşit düğme çıkar: “Tekrar dinle”, “Dersi Bitir”, “Sonraki ders”. Ders ancak kullanıcı basınca bitmiş sayılır; tekrar dinlemeden sonra da aynıdır. Önceki davranış (ses bitince ders sonu ekranı kendiliğinden açılırdı) bununla değişti. | Test geçti (v1099); telefonda görülmedi |
| L40 | “Çalışmaya devam et”te en son açılan ders hep baştadır; daha önce bitmiş olsa ve yeniden dinleniyor olsa da. Kursun sıradaki dersi onun yanında “Sıradaki” yazısıyla durur, aşağıdaki rafta yinelenmez. Yeniden dinlenen dersin kartında kaldığı yer yazar (“Tekrar · %50”). Ana sayfa, kütüphane ve kurs ekranı aynıdır (Pilot 27.12). | Test geçti (v1099); telefonda görülmedi |
| L6 | Ders sonu çalışması yalnız o dersin kelimeleriyledir, zayıf olanlar önce gelir. Çok anlamlı kelimede yalnız o derste geçen anlam ve o anlamın resmi çalışılır (1. anlam olsa da); derste hangi anlamın geçtiği kesin çözülemezse bütün anlamlar gelir. Atölye’de (genel çalışma) bütün anlamlar çalışılır. | Geçti (v994); telefonda görülmedi |
| L7 | Yüklenen her dosya, seçili dil ne olursa olsun kendi dilinin bölümüne gider. | Test yok |
| L8 | My Mistakes dersinde Türkçe ders metnine karışmaz. Çözülen hata yeniden sorulmaz. | Test geçti; çözülen hata kısmına ayrıca bakılmadı |
| M1 | Ana sayfa “şimdi ne yapayım” düzenindedir: kaldığın ders, bugünkü tekrar, bir iki öneri. | Geçti |
| M2 | Ana sayfa sağa sola kaymaz. | Test yok |
| M3 | Bütün menüler aynı kalıptadır: başlık, kapatma düğmesi, simgeli satırlar, silme en altta. | Geçti |
| M4 | Ayar penceresi kullanıcı ✕ düğmesine basmadan kapanmaz. Ayar düğmeleri aç-kapa biçimindedir. | Çalışma ayarlarındaki son düz kutucuk aç-kapa oldu (v980); kapanmama için test yok |
| M5 | Ders ayarları tek yerdedir: Ayarlar, Ders Ayarları. Bölümler başlığa dokununca açılır. | Geçti |
| M6 | Her arama kutusunda solda büyüteç, yanında sesli arama ve ne yazılacağını söyleyen ipucu vardır. | Geçti |
| M7 | Eklenen her düğme ve ok ortalı ve simetriktir. Simgenin ortada olduğu ekran görüntüsünden, noktası noktasına ölçülür. | İlerleme sayısı ve çalışma ekranı düğmeleri geçti (v964); geneli elle |
| M8 | Özelliklerde başka markanın adı kullanılmaz. Gerçek Anki dosyalarının (.apkg) ve LingQ aktarımının adı kalır, çünkü o uygulamaları anlatır. | Geçti (Lexi modu, v946) |
| M9 | Koyu temada lacivert ton kullanılmaz. Resimsiz kurs ve kategori kapakları da koyu temada lacivert, mavi ya da çivit olmaz; yeşil ve petrole kayar. Açık temada kapak renkleri aynıdır. Uygulama simgesi ve yapay zekâ topu kendi rengindedir. | Geçti (v980); telefonda görülmedi |
| M10 | Dersteki yapay zekâ menüsünde her satır kendi talimatıyla ve yalnız açık olan dersin metniyle açılır. | Test geçti (v942); telefonda görülmedi |
| M11 | Dersin üst çubuğunda, geri okunun yanında içinde Lexora sembolü olan ev vardır; ana sayfaya götürür. | Geçti (v968); telefonda görülmedi |
| M12 | Tekrar sayfasında iki yol vardır: Atölye (eski adı Seviye modu; bütün çalışma modları) ve Lexi modu (aralıklı tekrar). | Geçti (v967); telefonda görülmedi |
| M13 | Tuşlar tek kalıptadır. Beş tür vardır: ana (dolgulu), normal (çerçeveli), açık (soluk vurgulu), sil (kırmızı), yalnız simge (kare kutu). Yazılı tuş 48 px, yalnız simge 44 px, köşe 12 px, simge çizgisi tek kalınlıktadır. Oynat tuşu yuvarlak, büyük ve tam ortadadır; iki yanındaki tuşlar eşit boy ve eşit aralıklıdır. Dersin üst satırındaki geri ve ev simgesinin boyu (v966), hız yazısının boyu ve Lexi modunun renkleri olduğu gibi kalır. Tuş stili tek dosyadadır: lexora-buttons.css. | Ders ekranı (v976), çalışma modları ve Playlist (v977), ana sayfa, kütüphane, sözlük araç satırı, ayarlar, Veri Merkezi ve ekleme (v978), açılan pencereler (v979), kelime kartı ve hızlı bakış (v985) geçti; telefonda görülmedi. Seviye tuşları her yerde yuvarlak ve seviye rengindedir, seçili olan koyu halkalıdır (kart, anlam satırı, hızlı bakış, sözlük listesi). Anlam satırındaki bayrak ve iğne kutusu köşeli kalır, öbür tuşlar gibi yuvarlak olmaz ki fark edilsin (v928; Pilot 26.12). Simgeler tek çizgi ailesindendir; dil bayrakları dışında emoji simge kullanılmaz. Seçim çipleri, kartlar, alt gezinme, sözlük listesi ve yüzen “Çalış” tuşu bu kuralın dışındadır |
| M14 | Koyu temalarda (Koyu, Gece, Orman, Okyanus) kelime ve öbek seviye renkleri açık temadaki kadar belirgindir: sarının üç basamağı (1, 2, 3) hem zeminden hem birbirinden bir bakışta ayrılır; en soluk basamak (3) da görünür. Renkler tek yerden gelir (lexora-theme.css `--lv1 --lv2 --lv3`); metin, öbek bandı, kart ve liste aynı değeri kullanır. Açık temaların renkleri değişmez (Pilot 26.12: “gece temalarında renkler çok belli olmuyor, gündüz temalarında problem yok”). | Geçti (v1028); telefonda görülmedi |
| M15 | Ekle (+) menüsünde LingQ’dan ders getirme yoktur; dersler kütüphaneden ve Güncel’den eklenir. Menü: Metin yapıştır (tek dokunuşla yapıştırma ekranı, Pilot 27.12, v1066), Ders içe aktar, Yapay zekâ ile ders üret, Kütüphaneden ders ekle, Güncel yazı ve video ekle, Kelime ve deste içe aktar. Kitaplıktaki “LingQ’dan getir” düğmesi de yoktur (Pilot 26.12: “artık LingQ’dan getirme yok, kütüphane var”). Kelime dosyası içe aktarma (CSV, TSV, TXT) durur. | Geçti (v1029); telefonda görülmedi |
| M16 | “Yok say” düğmesi hızlı bakışta, sözlük kartında ve ders kelimelerinde ✓’ten biraz ayrık durur; sıra hiçbir ekranda taşmaz ya da alta düşmez (Pilot 27.12 22:50). | Test geçti (v1097); telefonda görülmedi |

### Yapılan işler: kütüphane, video ve menüler

| Tarih | Sürüm | Ne yapıldı | Nerede | Kural |
| --- | --- | --- | --- | --- |
| 27.12 | v1100 | Gece ölçümü: 266 videolu ders ölçüldü, 259’unda yazı videoyla eşlendi, bunların 14’üne düzeltme dosyası eklendi | vidsync | L4 L16 |
| 27.12 | v1099 | Ders sonda bekliyor (Tekrar dinle, Dersi Bitir, Sonraki ders); en son açılan ders “Çalışmaya devam et”te başta kalıyor, sıradaki yanında | library.js `vlFinishCta`, `lxContNext`, `lxLastLesson`, `lxRePct`; libshelf.js; test ders-sonu-bekler-v1099 | L39 L40 |
| 27.12 | v1086 | Keşfet’in başında “Videolu dersler” rafı; depoya 127 Almanca videolu ders (Terra X, 5 kurs) | depo.js `vidCourses`; test video-raf-v1086 | L37 |
| 27.12 | v1085 | Oynatıcı video dosyasını (mp4) da görüntüsüyle oynatıyor; ders ekleme, depo önizlemesi ve video simgesi bunu tanıyor | library.js `lxMp4`; lingqlib.js `lqAudioPlayer`; depo.js, libshelf.js, ai.js; test video-dosyasi-v1085 | L37 L3 |
| 27.12 | v1083 | Ders sonunda mavi kalan kelimeler: “Hepsini bildim” (geri alınabilir) ve “Gözden geçir”; listeden ders sonuna dönülür | library.js `lxFinBlueHtml`, `lxFinBlueKnown`, `lxFinWords`; lexora-buttons.css; test ders-sonu-mavi-v1083 | L36 A21 |
| 27.12 | v1078 | ZIP yedeği gerçek indirme ve başka cihazda geri yüklemeyle denendi; adı değişen parçalar tanınıyor; fiil/isim karşılığı cümleye göre | restore-parts.js; library.js `lxVerbUp`; test zip-gercek-v1078 | E8 K33 |
| 27.12 | v1074 | ChatGPT 4. test turu: iki pencere ve hemen yenileme kaybı, listede ikinci anlam, web metni temizliği, kartta “Bu cümlede”, düzenlerken okuma modunun kalması, büyük yazıda balon, yatay ekran, sayaç ve ses uyarısı yazıları | kurtar.js; index.html `imp`, `lxImpSense`; weblesson.js `webTailCut`; lingq.js `lxCardHere`; lexora-theme.css; test rapor4-v1074 | O45 O46 K32 S13 L34 E7 |
| 27.12 | – | Gece ölçümü aracı: 1,65 sn’lik fark “eşleşme yok” işaretiyle karışmıyor; sonuçlar Chrome aracında kesilmeden parça parça alınıyor | tools/video-gece/olcum.js | L4 L16 |
| 26.12 | v1035 | Gece ölçümü: 344 videolu ders ölçüldü, 332’sinde yazı videoyla eşlendi, bunların 29’una düzeltme dosyası eklendi | vidsync | L4 L16 |
| 26.12 | v1017 | “Çalan cümleye dön” düğmesi ses dururken de çıkıyor (kaydırma ve sayfa modu) | library.js `vlChipWatch`, `vlPage` | L26 |
| 26.12 | v1010 | Ders sonu: beğeni satırı inceldi, üç düğme renklendi, “Sonraki derse geç” daraldı ve ✕ köşeye geçti | library.js `lxFinishHtml`; lexora-buttons.css | L22 |
| 26.12 | v1013 | Ders sonu “Sonraki derse geç” çubuğu daha kalın ve dipten yukarıda | lexora-buttons.css | L22 |
| 26.12 | v1012 | “Yok sayılan” listesi öteki listelerle aynı satır biçiminde | library.js (lessonWordsPanel, `.lw-ignrow`); lexora-theme.css, lexora-buttons.css | L25 |
| 26.12 | v1009 | Videolu/sesli derste “Dersi baştan oynat”; takip çizgisi ile kelime altı anlam arasında boşluk | library.js `vlRowHtml`, `vlReplayAsk`; lexora-buttons.css | L24, O27 |
| 26.12 | v1008 | Ders sonu kayar, “Sonraki derse geç” küçük + ✕; biten ders etiketi; ders ayarları baştan açılır | library.js `lxFinishHtml`, `lxNextDock`, `lxDoneB`, `readerPrefsMenu` | L22, L23, O26 |
| 26.12 | v998 | Kütüphanede “Eklediklerim” sekmesi: kendi eklediğin dersler tek yerde | libshelf.js | L20 |
| 26.12 | v999 | “Ders eklendi” kartı (“Dersi aç”, ✕); Güncel’de “Ekleniyor” düğmesi artık kartın üstünü kaplamıyor | feed.js `lxLessonAdded`, `feedAdd`; depo.js; lexora-buttons.css | L21 |
| 26.12 | v992 | Ders düzenlenince çeviri yenileniyor: her çeviri cümlesinin parmak iziyle saklanıyor, cümlesi değişen çeviri düşüyor ve çeviri düğmesi yalnız onu yeniden çeviriyor; bütün hedef diller ve modlar. v989 zamanlı cümleli derste değişen cümlenin eski çevirisini bırakıyor, öbür dillerdeki çevirileri siliyordu, düzeldi; bozulanlar açılışta bir kez onarılıyor | importer.js `lxTrFresh` `lxTrSig` `lxTrStamp`, library.js, dersduzen.js, index.html; test tr-sig-v992, ders-duzen-v989 güncellendi | L19 L18 |
| 26.12 | v989 | Ders düzenleme: kendi dersinde ad, metin, cümle çevirisi ve ses; kütüphane dersi kilitli; geri alma; My Mistakes düzeltmesi hata kaydına yazılır; düzenlenen kurs depoya yeniden gider | dersduzen.js (yeni), library.js, hatalar.js, gemdrive.js, menu.js, icons.js | L18 |
| 25.12 | v981 | Gece ölçümü: 400 videolu ders ölçüldü, 398’inde yazı videoyla eşlendi, bunların 15’ine düzeltme dosyası eklendi | vidsync | L4 L16 |
| 26.12 | v985 | Tuş standardı, 5. adım: kelime kartında seviye tuşları hızlı bakışla aynı tip (yuvarlak, seviye renginde, seçili koyu halkalı); “Yok say” göz simgesi oldu; başlıktaki ses ve kapat, hızlı bakıştaki ses aynı kare kutu; anlam satırındaki bayraklar seviye yuvarlağıyla aynı boy; iğne ve ipucu emoji yerine çizgi simge (yeni simgeler: pin, bulb) | lingq.js, library.js, icons.js, lexora-buttons.css; test symbol-standard-v985, ctx-pin-v932 güncellendi | M13, R6 |
| 25.12 | v980 | Koyu temada resimsiz kurs ve kategori kapaklarından lacivert kalktı (yeşil ve petrol); açık tema aynı. Çalışma ayarlarında “Kart sesini otomatik oynat” aç-kapa düğmesi oldu | library.js `grad`, lexora-buttons.css; test dark-no-navy-v980 | M9, M4 |
| 25.12 | v979 | Tuş standardı, 4. adım: açılan pencerelerde Kapat (✕) her yerde aynı kare kutu; alttaki “Tamam”, “Kapat”, “Uygula”, “İptal” ve “… göster” aynı yükseklik ve köşe; seçenek ve araç tuşları aynı köşe | lexora-buttons.css; test button-standard-sheets-v979 | M13, M3 |
| 25.12 | v978 | Tuş standardı, 3. adım: ana sayfa, kütüphane, sözlük araç satırı, ayarlar, Veri Merkezi ve ekleme ekranında yazılı tuşlar ve simge kutuları aynı köşe; geri tuşu yuvarlak yerine aynı kare kutu; “Tekrara başla” 44 px | lexora-buttons.css; test button-standard-screens-v978 | M13 |
| 25.12 | v977 | Tuş standardı, 2. adım: çalışma modlarında çık, ses ve ayar aynı kutu; “Başla”, “Testi başlat”, “Kontrol et” ve “Cevabı göster” aynı ana tuş; kart altı satırı tek yükseklik, yazı tek satır; Playlist’te yazılı tuşlar aynı köşe | lexora-buttons.css; test button-standard-study-v977 | M13 |
| 25.12 | v976 | Tuş standardı, 1. adım: ders ekranında (okuma, sesli, video; sayfa, cümle, kaydırma) alt çubuk 3 tuş, oynat, 3 tuş oldu; yan tuşlar aynı kutu (44 px, köşe 12), seçenek satırı, sayfa okları, “Dersi bitir” ve kelime satırı tuşları aynı köşe | lexora-buttons.css (yeni), index.html, sw.js; test button-standard-v976 | M13, M7 |
| 25.12 | v968 | Dersteki ev simgesinin içine Lexora sembolü geldi | library.js `LX_HOME` | M11 |
| 25.12 | v967 | Tekrar sayfasındaki “Seviye modu”nun adı “Atölye” oldu; ayrı Gramer kutusu kalktı | ankidroid.js `revChooser` | M12, G1 |
| 25.12 | v966 | Dersteki ana sayfa düğmesi Lexora simgesi yerine ev oldu ve büyüdü | library.js `lessonLogoBtn` | M11 |
| 25.12 | v959 | Ders sonuna ve bitiş sayfasına “Sonraki ders” geldi; sıradaki ders depodaysa kendisi iniyor | library.js `lxNextLes`, `lxFinSkip` | L17 |
| 25.12 | v942 | Yapay zekâ menüsü yalnız açık olan dersi gönderiyor | library.js | M10 |
| 25.12 | v940 | 816 derste video ile yazı cümle cümle eşlendi | vidsync, library.js | L4 |
| 25.12 | v939 | Bütün menüler tek kalıba geçti | menu.js | M3 |
| 25.12 | v937 | Kurs ekranı depodaki kalan dersleri gösteriyor | depo.js | L1 |
| 25.12 | v934 | Koyu temadan lacivert kalktı | themes.js, lexora-theme.css | M9 |
| 25.12 | v926 | Ders sonu çalışması yalnız o dersin kelimeleriyle | library.js | L6 |

## 6. Eşitleme, yedek ve diller

Eşitleme arka planda, sessizce ve soru sormadan çalışır.

| No | Kural | Durum |
| --- | --- | --- |
| E1 | Kelime çakışmasında bu cihaz geçerlidir. Çalışma ilerlemesinde en son kullanılan cihaz geçerlidir. | İlk kısım geçti; ikincisine ayrıca bakılmadı |
| E2 | Yalnız değişen kısım gönderilir. | Geçti |
| E3 | Eşitleme ve yedek yazıları yalnız Veri Merkezi’nde görünür, üst çubuğu örtmez. | Geçti |
| E4 | Otomasyon “yapılamadı” veya “atlandı” diye rapor vermez, sorunu kendisi çözer. | Test yok |
| E5 | Drive’da tek güncel veri yedeği vardır ve yerinde güncellenir. Yeni resimler haftalık ek dosyayla, uygulama da ayrı bir dosyayla yedeklenir. Ayda bir “Aylık Kopya <gün>” klasörüne ortak deponun tamamı ve son yedek ayrıca kopyalanır (konukta çalışmaz); aylık görev bunu bilgisayarın D bölümüne indirir (Pilot 27.12). Kopya klasörü paylaşılmaz. | Geçti |
| E6 | Lexora’nın bütün dosyaları Drive’da tek “Lexora” klasöründedir. | Test yok |
| E7 | Kaydedilmemiş iş kaybolmaz: sayfa hemen yenilenirse ya da iki pencere aynı anda açıksa iki tarafın işi birleştirilir. İki yerde de değişen kelimede en son değişen geçerlidir (Pilot 27.12). | Geçti (v1074) |
| E8 | Resimli tam yedek (ZIP) inen dosyadan başka bir telefonda eksiksiz geri yüklenir. Telefon dosya adını değiştirse de (… (1).zip) parçalar tanınır (Pilot 27.12). | Geçti (v1078) |
| D1 | Kart, puan, takip ve okuma sistemi bütün dillerde aynıdır; sonradan eklenen dil de buna uyar. | Geçti (okuma yüzeyleri) |
| D2 | Diller İngilizce, Almanca, Rusça, Yunanca ve İspanyolcadır (İspanyolca v1067; Pilot 27.12). Yeni dil ana sayfadaki dil menüsünden eklenir. İspanyolcanın depodaki ilk kursu Lexora için yazılmış özgün A1 dersleridir; sesi cihazın okuma sesidir. Ortak sözlük deposunun büyüme payı: İngilizce %40, Almanca %40, İspanyolca %15, Rusça %5 (Pilot 27.12; metin tamamlama payı S11 ayrıdır). İspanyolcada önce 12 derslik A1 kursunun kelimeleri yapılır. Çekimli biçim (tengo) bütün dillerde depodaki biçim listesinden kök kartına (tener) bağlanır. | Geçti (v1067); telefonda görülmedi |
| D3 | Her kullanıcının verisi kişiseldir, başkasınınkiyle karışmaz. Yeni kullanıcı davet bağlantısıyla (…/kelime/?davet=1) “konuk” olarak başlar: depodan (sözlük, dersler) yalnız okur, seviyesi, tekrarı, ilerlemesi ve yedeği kendi Google hesabındadır. Konuğun cihazı ilk bağlandığı hesaba kilitlidir. İnternetten gelen dersler (YouTube, BBC, VOA, Wikipedia, web, LingQ) ortaktır; elle yapıştırılan metin ve yüklenen dosya (PDF, Word) yalnız ekleyende kalır. Sahibin hazır kartlarının metni ortak depoya gider; seviye, tekrar, bayrak, not ve resim gitmez. Konukta sayfa çevirmek mavi kelimeyi bilinen yapmaz (ayardan açılır). Konuk boş başlar: hazır ya da örnek ders eklenmez, kütüphanesi boşken depodaki kategorileri görür ve seçtiğini kendi ekler. Konukta ElevenLabs sesi, My Mistakes, Kart onarımı, Gemini resimleri ve otomasyona gönderim kapalıdır. Depo klasörleri konuğun Google hesabıyla “Görüntüleyen” olarak paylaşılır; kişisel klasörler (yedek, otomasyon, Hatalarım) paylaşılmaz. | 1. adım geçti (v1061, konuk-v1060, konuk-giris-v1061; gerçek hesapla deneme bekliyor); depo paylaşımı, ilk açılış karşılaması, hata bildirimi ve resimler sırada |
| D4 | Tablette (kısa kenar 600 ve üstü, dokunmatik) uygulama hiçbir ayar yapılmadan geniş puntoyla açılır: ders 24, menü 19, sözlük 21, kelime penceresi 32, balon %125. Kullanıcının seçtiği boy her zaman üstündür. | Geçti (v1073) |

### Yapılan işler: eşitleme ve diller

| Tarih | Sürüm | Ne yapıldı | Nerede | Kural |
| --- | --- | --- | --- | --- |
| 27.12 | v1075 | Aylık kopya, sürerken yenilenen depo dosyasında kilitlenmiyor; uygulama kopyası index.html’i önbellekten alıyor (önceden 503 ile yarım kalıyordu) | yedek.js `ayGet`, `appCopy`; test aylik-kopya-v1073, uygulama-kopyasi-v1075 | E5 |
| 27.12 | v1073 | Aylık tam kopya (depo + son yedek, 9 MB’lık parçalar, bütünlük listesi, yarıda kalırsa sürer); çekimli biçim depodan köküne bağlanıyor; tablet varsayılan puntoları büyüdü; depo büyütmede İspanyolca kuyruğu ve 40/40/15/5 payı | yedek.js `monthly`; sozlukdepo.js `linkForm`; appearance.js, library.js; tools/sozluk-depo; test aylik-kopya-v1073 | E5 D2 D4 |
| 27.12 | v1072 | “¡” ve “¿” işaretinden sonraki kelime özel ad sanılmıyor; « » tırnağı bütün dillerde kendi cümlesinde kalıyor | lingq.js `lxNameCtx`; library.js `sentsOf`, `pagesOf`; test ispanyolca-v1067 | D2 O24 |
| 27.12 | v1067 | İspanyolca eklendi: dil kaydı, 100.000 kelimelik sıklık listesi, dil algılama; depoya 12 derslik özgün A1 kursu | langs.js, freq-es.txt, weblesson.js, importer.js, ai.js, sw.js, yedek.js, tools/depo-ozgun.py; test ispanyolca-v1067 | D2 D1 |
| 27.12 | v1071 | Sıfırlama gerçek hesapta 401 veriyordu (anahtar biçimi), düzeldi; konukta otomatik eşitleme açık başlıyor ve ilk eşitleme bitene kadar kendiliğinden deneniyor (kayıtlar hesaba hiç gitmemişti); test konuk-esitle-v1071 gerçek eşitleme kodunu dosya tutan sahte Drive ile çalıştırır | konuk.js | D3 |
| 27.12 | v1070 | Sıfırlama penceresi silinecek hesabın adresini yazıyor; tablet yazı boyu yatayda da korunuyor (711–1280 genişlikte denendi) | konuk.js, library.js, lexora-theme.css | D3 |
| 27.12 | v1068 | Kızının ilk dersindeki hatalar ve ortak depo: sıradan kelime özel ad sanılmıyor (sözlüğü boş kullanıcıda), derslerdeki ** işaretleri temizleniyor, tablet görünümü, ders sonu düğmeleri tutamağı örtmüyor; konukta sayfa çevirince bilinen yapma kapalı, “Sıfırla ve baştan başla”; sahibin hazır kart metinleri (temel kelimeler) ortak depoya gidiyor; elle eklenen metin ve dosya özel kalıyor | ortak.js, common-en/ru.txt, konuk.js, lingq.js, gemdrive.js, sozlukdepo.js, depo.js, lingqlib.js, library.js, backup.js, lexora-theme.css | D3 |
| 27.12 | v1063 | Konuğun cihazı ilk bağlandığı Google hesabına kilitlendi; başka hesap seçilirse bağlanmaz, kayıtlar karışmaz | konuk.js, gauth.js, sync.js | D3 |
| 27.12 | v1062 | Konuk boş başlıyor: iki örnek ders kaldırıldı, ana sayfa boş; kütüphanede “Tümü” ders yokken depodaki kategorileri gösteriyor, hiçbir ders kendiliğinden eklenmiyor | konuk.js, depo.js, libshelf.js | D3 |
| 27.12 | v1061 | Konuğun Google girişi tek pencereyle açılıyor; depo klasör kimliğiyle okunuyor; girişten sonra sözlük deposu ve eşitleme kendiliğinden başlıyor; örnek derse rastgele Wikipedia fotoğrafı konmuyor | konuk.js, gemdrive.js, gauth.js, sozlukdepo.js, depo.js, ai.js | D3 |
| 27.12 | v1060 | Konuk kullanıcı (davet bağlantısı): sana özel bölümler ve ElevenLabs konukta kapalı, kimlik gömülü | konuk.js, gemdrive.js, tts.js, hatalar.js, libshelf.js, gramerdepo.js, anlamdepo.js | D3 |
| 25.12 | v944 | Yavaş ilk açılışta uygulama bütün dosyaları bekliyor | index.html | Y1 |
| 24.12 | v915 | Ana sayfadan dil ekleme geldi | langs.js, home.js | D2 |
| 24.12 | v903 | Eşitleme yalnız değişen kelimeleri gönderiyor | sync.js | E2 |
| 24.12 | v900 | Eşitleme yazısı yalnız Veri Merkezi’nde | sync.js | E3 |
| 23.12 | v871 | Yedek düzeni kuruldu | yedek.js | E5 |

## 7. Yayınlama ve test

Bir iş, dokunduğu her kural denetlenmeden yayınlanmaz.

1. Son sürüme ve öteki oturumların yaptıklarına bak.
2. İşin dokunduğu kural numaralarını yaz, çakışma varsa Pilot’a söyle.
3. Değişikliği bütün modlarda, dillerde ve öğe türlerinde yap.
4. Yalnız o kuralların testlerini çalıştır. Bütün testler yaklaşık 50 sürümde bir çalışır.
5. Galaxy S26 Ultra ölçüsünde, açık ve koyu temada ekrana bak.
6. Sürümü bir artır, yayınla ve bu kılavuzu güncelle.
7. Raporda kural numaralarını ver. Telefonda görülmeyen iş için “telefonda görülmedi” de.

Dört kural her sürümde geçerlidir:

- **Y1:** Kelime, seviye, resim ve tekrar geçmişi hiçbir değişiklikte kaybolmaz.
- **Y2:** Yalnız deneme kartlarında denenmiş iş, “düzeldi” diye bildirilmez.
- **Y3:** Verilen hiçbir iş atlanmaz. Biten ve açık işler sorulduğunda hemen söylenir.
- **Y4:** Bir bilgi birden çok yerde görünüyor ya da birden çok düğmeyle değişiyorsa tek kaynaktan okunur ve tek yoldan yazılır. Yeni düğme kendi kaydını yazamaz. Yayından önce her düğme basılır ve bütün ekranların aynı sonucu gösterdiği denetlenir. “Değişti” uyarısı, ekran gerçekten değişmediyse hatadır.

### Yapılan işler: kılavuz ve test

| Tarih | Sürüm | Ne yapıldı | Nerede |
| --- | --- | --- | --- |
| 25.12 | v974 | Kırık testlerin hepsi elden geçti; çoğu eski ekran düzenine göre yazılmıştı. Kırık testler listesi boşaldı | tests/, lingq.js (kullanılmayan kod) |
| 25.12 | – | Kırmızı bayrak testi yeniden çalışıyor (test kartları eski biçimdeydi, uygulama doğruydu) | tests/red-auto-v830.cjs |
| 25.12 | v946 | Kılavuz GitHub’a kondu ve bütün yapay zekâlar için zorunlu oldu | docs/KILAVUZ.md, AGENTS.md |
| 25.12 | v946 | Kılavuz kuralları için yeni test yazıldı | tests/kilavuz-v946.cjs |
| 25.12 | v946 | Kılavuzla çelişen iki eski not düzeltildi | agent-notes/okuma-kurallari.md |

## 8. Pilot’un kararını bekleyenler

Aşağıdakiler henüz kural değildir.

| Konu | Öneri |
| --- | --- |
| Çekimli mavi kelime (S2) | Depodaki kök karta bağlanır; üstte biçimin çevirisi, altta kök kart durur |
| Dersin eksik kartları | Ders açılınca kartı olmayan en sık 30 kelime hazırlama sırasına girer |
| Sözlükteki geçici “Depo” düğmesi | Pilot’un kararıyla şimdilik kalıyor, yeri sonra düzeltilecek |
| Kullanıcı tanıtımı | Yeni kullanıcıya uygulamayı anlatan başlangıç ekranları, uzun vadede bu kılavuzdan hazırlanır |
| Kütüphane dersine kendi sesini ekleme | Şimdilik kapalı (Pilot 26.12: “kapalı kalsın, not al, sonra düşünelim”). Açılırsa yalnız hiç sesi olmayan kütüphane dersine ses eklenir, metin yine kilitli kalır |
| Eski kare resimler (R30, R31) | İngilizcede yaklaşık 2.795 kart (Almanca sayılmadı) kare ya da yatay resimli. Resmi hiç olmayan kartlar bitince, zaman ve kota kalırsa dikey olarak yeniden çizilir; sıranın EN SONUNA konur, “Boyutu hatalı” süzgecindeki düğme başa koyduğu için kullanılmaz. Pilot istemeden başlatılmaz (Pilot 27.12 22:30). |
| Kökü kartsız çekimli biçimler (A22) | Bilinen kelime sayısında kökünün kartı hiç olmayan biçimler (gehen kartı yokken geht, gehst) bugün ayrı ayrı sayılır; şimdilik böyle kalacak (Pilot 27.12). İleride kökte birleştirilebilir. Yalnız kuralla tahmin iki farklı kelimeyi yanlışlıkla bir sayabilir; önce güvenilir bir biçim → kök kaynağı aranır |
| Derste iki anlamda geçen kelime (A14) | Dersten çalışırken her iki anlam ayrı soru olarak gelsin (Pilot 27.12 istedi). Bugün tek anlam sorulur: cümleden açılınca o cümlenin anlamı, ders sonunda en az bilinen anlam. Yapılırsa çalışma listesine kelime yerine kelime + anlam çifti girer; 11 modun puanlaması buna göre elden geçer |
| Yeni kullanıcı hazırlığı | Yapılacak işler listesinde (Pilot 25.12). Sırası gelince Pilot söyler; plan aşağıda |

### Yeni kullanıcı hazırlığı (yapılacak iş, sırası bekleniyor)

Bugün Lexora tek kişiye göre kurulu. Başka biri kullanmadan önce çözülmesi gerekenler, önem sırasıyla:

| No | Konu | Bugünkü durum | Yapılacak |
| --- | --- | --- | --- |
| 1 | Giriş | Drive bağlantısı için istemci kimliği elle yapıştırılıyor | Tek düğme: “Google ile devam et”. Hesap seçilir, veri iner, otomatik eşitleme açılır |
| 2 | Ortak depo | Dersler, sözlük ve resimler Pilot’un Drive’ında; başka hesap okuyamaz | Depo herkesin okuyabildiği bir yere taşınır; kişisel veri depoya hiç girmez (D3, L2) |
| 3 | Kişisel veri | Her hesabın verisi zaten kendi Drive’ında, ayrı | Aynen kalır; iki hesabın karışmadığı testle gösterilir |
| 4 | Yeni kelimeler | Kart metni ve resim, Pilot’un hesaplarındaki otomasyonla hazırlanıyor | Yeni kullanıcının mavi kelimeleri kimliksiz bir ortak sıraya girer, hazırlanınca depodan herkese gelir |
| 5 | İlk açılış | Boş ekran, örnek dersler | Dil ve seviye seçimi, üç dört ekranlık tanıtım, seviyeye göre başlangıç dersleri |
| 6 | Pilot’a özel kısımlar | My Mistakes, bayrak klasörleri, kişisel otomasyon ayarları herkese görünür | Yalnız sahibine açılır, yeni kullanıcıda gizlenir |
| 7 | Google izni | Uygulama Pilot’un kendi Google projesinde | Başkalarının girişi için Google’ın istediği onay ve izin ekranı denetlenir |
| 8 | İçerik hakları | Depoda LingQ kütüphanesinden ve YouTube’dan alınmış dersler var | Başkalarına açmadan önce hangi derslerin paylaşılabileceği ayrılır; gerekirse hukukî görüş alınır |
| 9 | Gizlilik ve hesap | Yazılı metin yok | Kısa gizlilik metni, “verimi sil” ve “hesabı kapat” seçenekleri |

Önerilen sıra: önce 1, 3 ve 5 ile iki üç tanıdıkta deneme; depo (2, 4) ondan sonra; 7, 8 ve 9 herkese açmadan önce.

### Yol haritası (fikir listesi, karar değil)

Pilot 25.12: “Zamanı gelince ne yapalım dediğimizde bu fikirler ilham versin.” Hiçbiri onaylanmış iş değildir; her aşama ayrı denenir, onaylanmadan sonrakine geçilmez. İlk öneri ChatGPT’den, sıra ve kapsam Claude’un görüşüyle düzeltildi.

| Sıra | Fikir | Ne olur | Dikkat |
| --- | --- | --- | --- |
| 1 | Hız ve takılma | Yeni özellikten önce uygulamanın akıcılığı | Pilot birkaç kez şikâyet etti |
| 2 | Günlük plan ve hatalardan tekrar | Ana sayfada o günün listesi: zamanı gelen kartlar, zayıf konudan gramer, kaldığın ders, dünkü hatalar | Yeni ekran değil, ana sayfanın kendisi (M1). Yeni paket üretmez; “Günün Kelime Paketi” 15.12’de kaldırılmıştı. Yapay zekâ ücreti gerekmez |
| 3 | Kişisel dinleme dersleri | Doğal sesle, ilgi alanına ve seviyeye göre dinleme dersleri; Playlist’te dinlenir | Sesi kimin, neyle üreteceği kararlaştırılacak |
| 4 | Kaydet ve karşılaştır | Cümleyi dinle, kendini kaydet, ikisini arka arkaya dinle | Otomatik telaffuz puanı yok: telefonda güvenilir değil |
| 5 | Haftalık gelişim özeti | Okuma, kelime, dinleme süresi ve gramerde haftalık durum | Yalnız ölçülebilen gösterilir; konuşma ve yazma uygulamanın dışında |

Ayrıca bekleyenler: dersin mavi kelimelerinin kartının hazır gelmesi (yukarıdaki tabloda), gramerde soruların derslerden ve hatalardan gelmesi, Rusça gramer, yeni kullanıcı hazırlığı.

# Uygulama haritası

Lexora’nın v946’te ne yaptığı, hangi kurala bağlı olduğu ve kodun nerede durduğu burada yazar. Kural numaraları Kurallar sekmesindedir.

## Ders okuma

| Parça | Bugün ne yapıyor | Kural | Kod |
| --- | --- | --- | --- |
| Okuma modları | Metin ve sesli/videolu derslerde cümle, sayfa ve kaydırma: toplam 6 yüzey. | O8, O9, D1 | library.js |
| Kelime rengi | Yeni mavi, 1–4 sarı, bilinen işaretsiz, özel ad pembe. | O1 | lingq.js `tokHtml`, `wcls` |
| Kelime altı anlam | Dört durum: kapalı, sarılar, maviler, hepsi. Cümledeki anlamı seçer. | O2 | library.js `lxWordGloss`, `lxCtx` |
| Kelimeye ilk dokunuş | Küçük pencere açılır. Yeni kelimede seviye, “Ekle” ve “Yok say” düğmeleri vardır; seçim yapılmazsa kelime eklenmez. | O10 | library.js `lxWordTap` |
| İkinci dokunuş | Kelime kartı açılır. Mavi kelime 1. seviyeye geçer. | S2, S3 | lingq.js `card` |
| Öbeğe dokunuş | Sıra: kelime penceresi, öbek penceresi, öbek kartı. | O5 | library.js `lxWordTap` |
| Kayıtlı öbek | Sözlükteki öbeği çekimleriyle bulup boyar. | O4, O6 | lingq.js `markPhrases` |
| Öbek önerisi | Hazır listedeki öbekleri soluk mavi gösterir. | O3, O7 | phrsug.js, phr-\*.txt |
| Kelime takibi | Akan çizgi, cümle çizgisi, kelime atlama, kelime zemini, takip yok. | O8 | library.js `LX_TRACK` |
| Sayfa çevirme | Sayfada kalan mavileri bilinen yapar, kart hazırlama sırasına koymaz. Ayardan kapanır, geri alınabilir. | A7 | library.js `rdMarkPage` |
| Ders sonu | Dersin kelimeleriyle 10 çalışma modu ve Gramer düğmesi sunar; mavi kalan kelimeleri topluca ya da tek tek değerlendirtir. | L6, G9, L36 | library.js `vlFinish` |
| Yapay zekâ menüsü | Konuşma, shadowing, özet, gramer, açıklama, alıştırma. | M3 | library.js |

## Kelime kartı ve sözlük

| Parça | Bugün ne yapıyor | Kural | Kod |
| --- | --- | --- | --- |
| Kart | Anlamlar, ipucu, resim, cümleler, seviye düğmeleri, dış sözlükler. | K1–K7 | lingq.js `card` |
| Kök bağlantısı | Çekimli biçimi köke bağlar; anlam ve seviye kökten gelir. | K8 | lemma.js `findLemma` |
| Seviye | Ders, sözlük ve Lexi modu aynı seviyeyi kullanır. | A4, A5 | anki.js `setLevel`, `syncLv` |
| Sözlük ekranı | Arama, süzgeç, sıralama, toplu seçim, silme. | M6 | lemma.js |
| Çöp kutusu | Silinen kelime, ders ve kurs 7 gün saklanır. | Y1 | trash.js |
| Sözlük deposu | Hazır kartları Drive’dan 6 saatte bir okur, telefonda ayrı tutar. | S1–S5 | sozlukdepo.js |

## Tekrar ve çalışma

| Parça | Bugün ne yapıyor | Kural | Kod |
| --- | --- | --- | --- |
| Lexi modu | Dil başına bir deste, 5 cevap düğmesi. | A1–A8 | ankidroid.js, anki.js |
| Yeni kart sırası | Hazır kartlar önce; her 20 kartta 17 kelime, 3 öbek. | A2, A3 | anki.js `newOrdered` |
| Çok unutulan kart | 8 unutmadan sonra etiketlenir ve uyarı çıkar, askıya alınmaz. | A5 | anki.js |
| Çalışma modları | Öğren, kart, boşluk, cümle kur, eşleştir, test, yaz, dikte, hızlı tur, zayıflar. | L6 | study.js, modes2.js, quiz.js, test.js |
| My Mistakes | Gece dosyasından deste, ders ve dinleme listesi yapar. | L8, A25 | hatalar.js |
| Ders düzenleme | Kendi dersinin adını, metnini, çevirisini ve sesini değiştirir; kütüphane dersini kilitli tutar; son düzenlemeyi geri alır. | L18 | dersduzen.js |
| Çeviri parmak izi | Ders metni değişince eski çeviriyi düşürür, yalnız değişen cümleyi yeniden çevirir; değişmeyen cümlenin çevirisini yeni yerine taşır. | L19 | importer.js `lxTrFresh`, library.js, dersduzen.js |
| Dinle ve tekrar et | Cümle okunur, tekrar için beklenir. | D1 | shadow.js |

## Kütüphane, ses ve video

| Parça | Bugün ne yapıyor | Kural | Kod |
| --- | --- | --- | --- |
| Kütüphane | Tümü, Keşfet, Video, Sesli, Okuma, Playlist; seviye ve kategori. | L1, L3 | libshelf.js, library.js |
| Keşfet | Drive’daki ders kataloğunu okur, seçilen dersi indirir. | L1, L2 | depo.js |
| Güncel | VOA, BBC, Wikipedia ve YouTube içeriği. | L1 | feed.js |
| Ders ekleme | Metin, PDF, EPUB, Word, altyazı, web sayfası, YouTube. | L7 | importer.js, weblesson.js |
| Video eşleme | 816 derste hazır zaman eşlemesi kullanır. Emin olunmayan ders sesle açılır. | L4, L5 | videomap.js, vidsync |
| Playlist | Dersleri sırayla çalar, ekran kapalıyken de. | L8 | playlist.js |

## Ana sayfa, görünüm ve ayarlar

| Parça | Bugün ne yapıyor | Kural | Kod |
| --- | --- | --- | --- |
| Ana sayfa | Kaldığın ders, bugünkü tekrar, öneriler, dil seçimi. | M1, M2, D2 | home.js |
| Menüler | Alttan açılan 64 menüyü aynı biçime sokar. | M3 | menu.js |
| Arama kutuları | Büyüteç, ipucu, mikrofon. | M6 | lxsearch.js |
| Temalar | Otomatik, açık, koyu, gece, kâğıt, orman, krem, nane, okyanus. | M9 | themes.js |
| Ders ayarları | Yazı tipi, boyut, takip, kelime altı, çeviri. | M4, M5 | library.js, ai.js, appearance.js |
| Diller | İngilizce, Almanca, Rusça, Yunanca, İspanyolca tek kayıttan gelir. | D1, D2 | langs.js |

## Eşitleme ve otomasyon

| Parça | Bugün ne yapıyor | Kural | Kod |
| --- | --- | --- | --- |
| Eşitleme | Yalnız değişenleri gönderir. Görünüm ayarları cihaza özeldir. | E1–E3 | sync.js |
| Yedek | Günde bir veri yedeği, haftada bir yeni resimler. | E5 | gemdrive.js, yedek.js |
| Metin otomasyonu | Eksik veya sarı bayraklı kartları Drive’a bırakır, cevabı alır. | R5, E4 | claudefix.js, gemdrive.js |
| Resim otomasyonu | Metni hazır kartları çalışma sırasıyla Gemini’ye verir, gelen resmi yerleştirir. | R1–R5, R32–R34 | imgslots.js, gemdrive.js |
| Çevrimdışı çalışma | Uygulama dosyaları telefonda sürüm sürüm saklanır. | Y1 | sw.js |

# Etki tablosu

Bir yere dokunmadan önce buraya bakılır: orası başka neyi etkiler, hangi testler çalıştırılır.

## Şuna dokunursan bunları da denetle

| Dokunulan yer | Etkilenen yerler | Kurallar | Çalıştırılacak testler |
| --- | --- | --- | --- |
| Kelime rengi | 6 okuma yüzeyi, öbekler, kelime altı anlam, yeni kelime sayısı, bütün temalar | O1–O5, D1 | phrase-own-level-v960, surface-parity, l4-dots-under-word, phrase-ctx-v853 |
| Anlam sayısı ve sırası (böl, birleştir, ekle) | Resim kutuları (w.imgs), anlam seviyeleri (w.sl), bayraklar (fr/fy), anlam kartları (k#n), Anki notu alanları, “bu cümlede” kararları (D.ctxSense), ders sonu çalışması (L6), metin otomasyonu | K1, K19, R6, S7, Y1, Y4 | anlam-bol-v1002, claude-fix, ctx-sense, ctx-pin-v932 |
| Seviyenin okunduğu yer (ctxLv, lxSenseLv, lvW) | Metin rengi, kelime altı anlam, hızlı bakış balonu, kart, cümle altı liste, ders kelimeleri, sözlük satırı, Lexi modu; köke bağlı biçimler (of / lem) | A9, O2, A11 | seviye-tek-kaynak-v1006, level-one-rule-v959 (3,5 dk sürer), level-link-sync, sense-level, sense-color, peek-level-always |
| Gramer soruları: depo konuları (GR), dersten kalıp (GRL), dersin hazırlığı (gramerdepo.js) | Gramer turu, çalışma ayarlarındaki konular, Drive’daki iş ve cevap dosyaları, görev aracı (konu kimlikleri gramer.js’ten okunur) | G1–G15 | gramer-envanter-v1038, gramer-konular-v1037, gramer-v965, gramer-neden-v1025, ders-gramer-dugmesi-v1023, gramer-hazirlik-v1022, calisma-seviye-v1013, gramer-seviye-v1077 |
| Biçimin kartı (lxRich) ve anlam listesinin sahibi | Kart, hızlı bakış, resimler, iğne (D.ctxSense), metin rengi, ders kelimeleri, seviye düğmeleri | K22, A9, K19 | bicim-anlam-bagi-v1026, bicim-anlam-seviye-v1012, ders-sonu-calisma-v1008, seviye-tek-kaynak-v1006, ctx-pin-v932, ctx-sense |
| Çalışma modları (dersten) | studySenseOne / studySenseView, Cümle kur sırası (sbGood), gramer turu, çalışma ayarları | A14, A15, G5 | ders-sonu-calisma-v1008, trbar-lesson-sense-v994, lesson-build-sentence-v793, study-settings, gramer-v965 |
| Kullanıcı düzeltmesi kuyruğu | Metin paketi nedenleri (lxTextGaps), paket imzası (lxUmSig), otomatik uygulama (lxClaudeAuto), depo eşitlemesi, “Metin tamamlama Lexora” görevi, depo paket numaraları (1, 2 üretim, 3 emoji, 4 düzeltme) | S10, S4, S7, K19 | duzeltme-kuyrugu-v1004, anlam-bol-v1002, sozluk-depo-v878, claude-fix, word-add-v943 |
| Metin paketi sırası ve dil payı | Bayrak ve elle ekleme önceliği, denetim listesi, “Metin tamamlama Lexora” görevi | S11, R5, S6 | dil-payi-v1007, text-loop-v813, meaning-audit-v844, yellow-auto-v829, red-auto-v830, duzeltme-kuyrugu-v1004 |
| Özel ad tanıma | Kelime rengi (6 yüzey), yeni kelime sayısı, ders kelimeleri listesi (“Ad / gereksiz?”, toplu yok say), depo (S5), öbek önerileri (O48) | O1, O24, O47, O48, S5 | names-at-start-v1000, proper-names, cok-kelimeli-ad-v1076, pembe-yalniz-ozel-ad-v1080 |
| Öbek gösterimi | Kelime rengi, tek kelimenin anlamı ve seviyesi, öbek penceresi, ders kelime listesi | O3–O7, O13, A9 | phrase-own-level-v960, kilavuz-v946, phrase-fill-v901, phrase-underline, phrase-first-v906, phrase-overlap, phrase-frame-undo, phrase-split, phrase-split-fit |
| Kütüphane sekmeleri | Sekme sırası, kurs satırındaki sayılar, Dersler/Kurslar gösterimi, “Dersi düzenle” ölçütü (lxLesKind) | L20, L18, M3 | lib-mine-v998, lib-shelf, lib-view-menu, lib-steady-v848 |
| Ders metni düzenleme | Cümle çevirileri, ses zamanları ve hizalama, okuma yeri, My Mistakes kaydı ve sesi, eşitleme (mt), depo kopyası (ed), uzun basma menüsü, ders içi Ders İşlemleri | L18, L19, L8, L2, Y1, Y4, M3, M13 | ders-duzen-v989, tr-sig-v992, hatalar-v895, hatalar-v986, depo-own-v849, audio-attach, menu-standard-v939 |
| Ders çevirisi (saklama, eşleme, çeviri düğmesi) | Sayfa, kaydırma, cümle ve video modundaki çeviri, öbür hedef diller, ders düzenleme, My Mistakes Türkçesi, çeviri denetimi | L19, L18, O9, O19, L8 | tr-sig-v992, ders-duzen-v989, translation-repair, video-translation-controls, sent-tr-fill-v786, tr-sentences, hatalar-v986 |
| Ders kelime listesi | Süzgeçler, arama sonuçları, kart, cümleye gitme (6 yüzey) | O10, O14, M7 | lw-ignore-paint-v982, lw-next-v960, lw-goto-v957, lw-context, lw-search-compact-v907, lesson-list-sense-v851 |
| Dersin kaldığı yer | Bitiş ekranı, oynat düğmesi, YouTube ve ses oynatıcısı, cümleye gitme, mod değişimi | O10, O14, O15 | finished-stays-end-v958, video-fail-resume-v975, lesson-resume-v907, finish-actions, no-auto-finish, keep-place-v852, ders-sonu-bekler-v1099 |
| Ders sonu | Bitiş düğmesi, bitiş sayfası, geri tuşu, depodan ders indirme | L6, L17, L36, L39, L40, O15 | next-lesson-v959, finish-screen, finish-actions, course-rest-v937, ders-sonu-mavi-v1083, ders-sonu-bekler-v1099 |
| Kelime altı anlam | Satır aralığı, öbek ortalama, ders listesindeki anlam, cümledeki seviye | O2, O5, O9 | surface-parity, phrase-ctx-v853, lesson-list-sense-v851 |
| Kelimeye dokunma | Küçük pencere, kart, video duraklatma, geri tuşu, okuma konumu | O10, K7, S3 | keep-place-v852, peek-phrase-steps, foreign-back-v933, dict-return-v1042 |
| Seviye değiştirme | Cümle altındaki liste, balon, ders kelimeleri, kart, ders rengi, Lexi modu sırası, bilinen sayısı, anlam kartları, eşitleme | A4–A7, A9, A11, Y4 | lv-tap-v962, level-one-rule-v959, level-link-sync, sense-level, dict-lv-multi, known-leaves-returns-v858, sense-cards-anki, known-count, level-new-v827, lexi-yeni-dil |
| Yeni kart sırası | Günlük sınır, öbek payı, Gemini resim sırası | A1–A3, R3 | ad-quota-freq, new-phrase-cap, gemini-export-study-order |
| Kart metni | Resim eşleşmesi, öteki anlam kartları, biçim çevirileri, eşitleme | K1–K4, K9, K10, R1, R2 | kart-emoji-v947, picture-text-first-v879, claude-fix-trev, en-syn-v817 |
| Kök bağlantısı | Kartın anlamı, resim ödünç alma, bilinen sayısı, Lexi modu kart sayısı | K8, A7 | root-fix-v834, form-tr-auto-v840, pic-borrow-v928 |
| Sözlük deposu | Mavi kelime kartı, metin otomasyonu, My Mistakes öbekleri | S1–S5 | kilavuz-v946, sozluk-depo-v878, depo-gor-v920 |
| Bayraklar | Metin sırası, resim sırası, Lexi modu ekranı, sözlük süzgeci | R5, R6 | yellow-auto-v829, red-auto-v830, flag-visible-v924, anki-senseflag-v909, flag-menu-align, swipe-fast-tap-v970 |
| My Mistakes destesi | Deste listesi ve sayım, beklet, ders metni ve sesi, eşitleme (lxHataMerge), telefonun geri tuşu | A25, L8, Y4 | hata-deste-v1092, hatalar-v895, hatalar-v986, deck-pause, ankiplus |
| Çalışma modu ekranı | Ayarlar satırı, resimler, tek sayfaya sığma, soru sırası | A8, A10, A12, A27, M7, R8 | bosluk-ayar-v1102, study-layout-v964, study-settings-all-v960, study-one-screen-v916, study-settings, study-langs-pic |
| Gramer modu | Çalışma ekranı, çark menüsü, Tekrar sayfası, eşitleme | G1–G4, A10, A12 | gramer-v965, study-layout-v964 |
| Resim büyütme | Kart, çalışma modları, Lexi modu çerçevesi, küçük pencere, sözlük listesinde seçme | R8 | study-settings-all-v960, pic-hold-search-v880 |
| Ders üst satırı | Bütün modlar, küçük ekran, alt çubuk gizliyken oynatma | O8, O17, M7 | lesson-row-v935, top-play-collapsed, hear-count-lift-v962, prog-count-v855 |
| Cümle modunda cümlenin yeri | Videolu ve metin dersi, çeviri, kelime listesi, alt çubuk | O16 | hear-count-lift-v962, sent-lift |
| Sayfa modu | Kesirli ekran genişliği, çeviri blokları, otomatik bilinen yapma | O9 | vl-page-align, vl-page-tr-together |
| Akan çizgi | Sayfa, kaydırma ve cümle modu; çeviri açık/kapalı; kelime altı anlam; sayfa çevirme | O18 | pen-page-inline-v969, video-pen-v954, page-flow-lines, pen-follow |
| Ses ve video zamanı | Üç modda metin takibi, ses-video geçişi, YouTube’da devam | L4, L5 | video-sync-v936, video-map-v927, lingq-ts-autofix |
| Menü ve ayar penceresi | 64 menü, seçim işareti, kaydırma, kapanma | M3–M5 | menu-standard-v939 |
| Arama kutusu | Sözlük, kütüphane, Keşfet, kart tarayıcısı | M6 | search-boxes-v888 |
| Kayıt ve eşitleme | Bütün veriler, iki cihaz, geri yükleme | E1–E5, Y1 | sync-device-wins, sync-changes-v902, yedek-v870 |
| Dil kaydı | Bütün ekranlar, sesler, otomasyonlar | D1, D2 | lang-add-v915, surface-parity |
| Kütüphane ve Keşfet | Kurs eşleme, kişisel veri, video işaretleri | L1–L4 | depo-own-v849, course-rest-v937, deck-course-v846 |

## En yaygın kullanılan parçalar

Bunlarda küçük bir değişiklik bile bütün uygulamaya yayılır.

| Parça | Kullanıldığı dosya sayısı |
| --- | --- |
| `save` (kayıt) | 42 |
| `toast` (kısa bildirim) | 42 |
| `draw` (ekran çizimi) | 35 |
| `lxIcon` (simgeler) | 29 |
| `card` (kelime kartı) | 10 |
| `senseList` (anlamları ayırma) | 8 |
| `setLevel` (seviye) | 7 |

## Daha önce yaşanmış hatalar

- **Aynı sınıf adı:** Yeni görünüm sınıfı eskisiyle aynı adı alınca başka ekran bozuldu. Yeni adlar `lx-` ile başlar.
- **Yarım uygulama:** Özellik tek okuma modunda yapılıp ötekilerde unutuldu. Süs ve işaretler yalnız `lxDecorate` içine yazılır.
- **Sayfa kayması:** Sayfa genişliği tam sayıya yuvarlanınca 50. sayfada metin yana kaydı.
- **Yanlış sıra:** Resim sırası ile çalışma sırası ayrı kurallarla kuruldu, çalışılan kart resimsiz kaldı.
- **Fazla sıkı denetçi:** Denetçi, düzeltmenin hiç yazmadığı şeyleri eksik saydı; eksik sayısı hiç bitmedi.
- **Eski resim:** Cümle değişti, resim eski cümleden kaldı.
- **Eski çeviri:** Ders düzenlendi, değişen cümlenin çevirisi eski cümleden kaldı. Çeviri artık cümlenin parmak iziyle saklanır (L19).
- **Ortak işaret:** Aynı veri alanı iki ayrı iş için kullanıldı, öbekler özel ad gibi pembe oldu.
- **Sürüm çakışması:** İki oturum aynı sürüm numarasını kullandı. Yayından hemen önce son numaraya yeniden bakılır.

# Bulunan çakışmalar

25 Aralık 2026’da 13 çakışma yazıldı. 9’u v946 ile çözüldü, 1’i yanlış çıktı, 3’ü açık. Yeni bir çakışma bulununca buraya eklenir.

## Açık olanlar

| No | Ne çakışıyor | Ne yapılacak |
| --- | --- | --- |
| Ç3 | Emin olunmayan kök bağlanmaz (K8), ama uygulama yeni kelimeyi ek atarak tahminle bağlıyor. Gece görevi sonradan düzeltiyor. | Hazır kök tablosu kullanılacak. Çekimli kelimeleri depoya bağlama işiyle birlikte yapılır. |
| Ç12 | Kendi kelimelerin resmi bitince üretim depo kelimeleriyle sürmeli (R7), bu henüz yok. | 28 Aralık’tan önce yapılmalı; Almanca resimlerin o günlerde bitmesi bekleniyor. |
| Ç13 | Sözlük ekranındaki “Depo” düğmesi geçici olarak eklenmişti. | Pilot’un kararı: şimdilik kalıyor, yeri sonra düzeltilecek. |

## Çözülenler

| No | Çakışma | Nasıl çözüldü | Sürüm |
| --- | --- | --- | --- |
| Ç1 | Sayfa çevrilince bilinen olan kelimeler hazırlama sırasına giriyordu | Kartı açılmadan veya ✓ denmeden sıraya girmiyor (S8) | v946 |
| Ç2 | Depoda hazır kartı olan bilinen kelime de Claude’a gidiyordu | Önce depoya bakılıyor (S9) | v946 |
| Ç4 | Okuma notu kayıtlı öbeğe çizgi istiyordu | Çizgi kalktı, not düzeltildi (O4) | v946 |
| Ç5 | “take … on vacation” öbek sanılıyordu | Edat sonraki kelimeye aitse öbek sayılmıyor (O6) | v946 |
| Ç6 | Karta bakmak kelimeyi ekliyordu, yanlış işaretlenen kelimeyi çıkarmak zordu | Pilot’un kararı: kart açınca da “Ekle” deyince de eklenir, “Yok say” çıkarır (S3) | v946 |
| Ç7 | Okuma notu her yayında bütün testleri istiyordu | Not bölüm 7’ye göre düzeltildi | v946 |
| Ç8 | Ekranda 15 kelime + 5 öbek yazıyordu | 17 kelime + en çok 3 öbek yazıyor (A2) | v946 |
| Ç9 | Anki modunun başlığı AnkiDroid’di | Adı Lexi modu oldu (M8) | v946 |
| Ç11 | Kullanılmayan bir listeye eklendi yazıyordu | “1. seviyeye eklendi” yazıyor | v946 |
| Ç14 | L18 “değişenin çevirisi yeniden alınır” diyordu; v989 zamanlı cümleli derste eski çeviriyi bırakıyor, İngilizce/Almanca çevirileri tümüyle siliyordu | Çeviri parmak izi (L19); v989’da bozulanlar açılışta bir kez onarıldı | v992 |
| Ç10 | Yazı tipi pencerelerinde düz kutucuk kaldığı yazılmıştı | Yanlış bulguydu: o pencereler zaten aç-kapa düğmesi kullanıyor | – |
