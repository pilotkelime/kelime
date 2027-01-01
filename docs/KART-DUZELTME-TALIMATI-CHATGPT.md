# Lexora kart denetimi ve düzeltme talimatı (ChatGPT / herhangi bir yapay zekâ için)

Aşağıdaki metni olduğu gibi yapay zekâ sohbetine yapıştır, ardından uygulamadan indirdiğin
"Düzeltilmemiş sıradaki 1000 kartı indir" dosyasını (.json.gz) ekle.

---

Ekli dosya Lexora dil uygulamasının kart dosyasıdır (format: lexora-claude-v1, dil: İngilizce, Almanca, Rusça karışık).
Görevin iki aşamalıdır. İki aşamayı da bu sohbette yap, aralarında bana soru sorma.

## AŞAMA 1 — DENETİM (önce bunu yap)
Dosyadaki HER ana kartı (of alanı olmayan kayıtlar) aşağıdaki kontrol listesine göre tek tek denetle.
Sonunda bana kısa bir RAPOR ver: hangi maddeden kaç kart hatalı, her madde için 3 örnek kart (key ile) ve
"bunu şöyle düzelteceğim" cümlesi. Sonra Aşama 2'ye geç.

### Kontrol listesi (her kart için, hepsi zorunlu)
1. KÖK BAĞLANTISI ("Kök biçim"): Uygulamada çekimli bir kelime (linkes, lateinischen, gesehen, ran, better…) kendi kartı
   olmamalı; kartın altında "Kök biçim: link" satırı görünür ve kelime köke bağlanır (çekimli biçim → kök kart).
   Dosyadaki bir ana kart aslında çekimli bir biçimse, kartı düzeltme dosyasına KOYMA ve metnini değiştirme; raporda
   ayrı bir "KÖK BAĞLANTILARI" listesine yaz: key → doğru kök ("de:linkes → de:link", "de:lateinischen → de:lateinisch").
   Kök kartı zaten dosyada varsa onun anlam/cümle/ipucu eksiklerini normal şekilde düzelt. Kök dosyada yoksa listede
   "kök kart yok" diye belirt. Sık kullanılan biçim kendi anlamıyla ayrı kelimeyse ("hardly", "interested", "eventually")
   kök değildir, olduğu gibi kalır. Kökü belli değilse "belirsiz" yaz. (Bağlantıyı uygulamada ben kuracağım.)
2. ALMANCA ARTİKEL: Her Almanca isim "artikel + tekil + çoğul eki" olmalı: "der Tag, -e", "die Frau, -en",
   "das Kind, -er". Lemma alanı artikelsiz (Tag), forms alanında artikelli biçim. İsim olmayan kelimede artikel yok.
   Artikeli kesin bilmiyorsan tahmin etme; raporda "artikel belirsiz" yaz.
3. FİİL BİÇİMLERİ: Almanca fiil: "gehen – geht – ging – gegangen". İngilizce düzensiz fiil: "go – went – gone".
   Düzenli İngilizce fiilde forms boş. Rusça: forms alanına uygun biçim (ör. fiil çifti: çift/tek görünüş) yazılabilir.
4. TÜR (pos): Noun | Verb | Adjective | Adverb | Phrase | Phrasal verb | Idiom (gerekirse "Noun / Verb").
   -ed/-ing/-end gibi sözcüklerde cümleye bakıp fiil mi sıfat mı olduğuna karar ver.
5. SEVİYE (cefr: A1–C2), yds (true/false), SIKLIK (freq: 3 çok yaygın, 2 orta, 1 nadir; Zipf ≥3.8 / 3.0–3.8 / <3.0),
   KONU (category: kısa Türkçe etiket, ör. "Günlük", "Havacılık", "Hukuki / Tıbbi"). Hiçbiri boş olamaz.
6. ANLAM SAYISI VE SIRASI: 1–4 anlam. Kelimenin günlük hayatta EN SIK anlamı 1. sırada olmalı (aranan örnek cümlede
   nadir bir anlam geçse bile). Yaygın bir anlam eksikse ekle (ör. "bank" için banka / kıyı / para yatırmak: 3 anlam
   olmalıyken 2 yazılmışsa üçüncüyü ekle). Nadir, arkaik, argo anlam yazma. YDS/akademik ya da çok bilinen mecaz anlam
   yalnız sınavlarda yaygınsa eklenir. Aynı anlamı iki kere yazma; birbirinden net ayrılan anlamlar AYRI anlamdır.
7. HER ANLAMDA ŞUNLAR OLMALI:
   - tr: Türkçe karşılık; eş anlamlılar virgülle. Kartta Türkçe her zaman ilk gelir.
   - en: İngilizce eş anlamlılar (tanım DEĞİL), virgülle. Almanca ve Rusça kartta en = İngilizce karşılıklar.
     en, ilgili Türkçe anlamın hemen altında o anlamın İngilizcesidir (anlamlar karışmaz).
   - sentence: o anlama özel YENİ, doğal örnek cümle (aşağıya bak).
   - sentence_tr: doğal Türkçe çeviri; hedef kelimenin Türkçe karşılığı <b></b> içinde.
   - image_prompt: cümledeki sahneyi anlatan tek İngilizce cümle (resim çizen yapay zekâ için; somut sahne).
8. ÖRNEK CÜMLE STANDARDI: 8–14 kelime, doğal; bağlam anlamı öğretmeli (kelimeyi bilmeyen biri cümleden tahmin edebilmeli);
   AYNI kelimenin başka bir anlamına da uymamalı; çevresindeki kelimeler basit (A2–B1); çizilebilir TEK somut sahne
   (kim + ne yapıyor + nerede/ne ile). "This is very important." gibi soyut, genel, liste gibi cümleler YASAK.
   Kullanıcının eski cümlesini kopyalama. Hedef kelime cümlede AYNEN aynı biçimde geçer ve <b></b> içindedir;
   hemen arkasından, noktalamadan ÖNCE kelimenin o anlamını gösteren 1 emoji (gerekirse 2, en çok 3) gelir: "He walked <b>home</b> 🏠."
   Emoji kuralı: cümledeki başka nesneyi değil kelimenin anlamını gösterir (KILAVUZ K10); her biri tek kod noktası; ZWJ dizisi, FE0F, bayrak, tuş takımı, ten rengi yok; uygunsuz emoji yok;
   farklı anlamlar farklı emoji kullanır. Hedef kelime çekimliyse cümlede çekimli biçimi geçer ama kart köktür.
9. HAFIZA İPUCU (hint): kısa Türkçe ipucu, anahtar kısım <b></b> içinde. Tek kelimede Türkçe ses benzerliği
   ("SHED = <b>ŞE</b>yleri <b>D</b>ök"); türemiş/birleşik kelimede parçalara ayırma ("<b>UN + STOP + ABLE</b> → durdurulamaz");
   kısaltmada açılımı. Ses benzerliği zorlama/saçma ise parçalara ayırma ya da kök-ek ilişkisini yaz. İpucu boş olamaz.
10. İKİ DİL AYNI BİÇİMDE: İngilizce ve Almanca (ve Rusça) kartlar aynı alanlara ve aynı kurallara sahip olmalı.
    Yalnız artikel/forms dile özgüdür.
11. HİÇ BİR ANLAMI SİLME: Eski anlamların her biri ya yeni bir anlama "from" ile eşlenir ya da gerçekten yanlış/yinelenen
    ise "drop" listesine yazılır (gerekçeyi raporda belirt). Sıralamayı değiştirirsen "from" doğru numarayı göstermeli.

## AŞAMA 2 — DÜZELTME DOSYASI
Yalnızca kontrol listesine uymayan kartları düzelt (zaten tam uyanlara dokunma, dosyaya koyma).
Çıktı: "lexora-claude-fix-v1" biçiminde .json dosyaları, her biri en fazla 1000 kart:
```
{"format":"lexora-claude-fix-v1","cards":[
 {"key":"de:arbeiten","rev":"<dışa aktarımdaki rev AYNEN>","card":{
   "lemma":"arbeiten","forms":"arbeiten – arbeitet – arbeitete – hat gearbeitet","pos":"Verb","cefr":"A1","yds":false,"freq":3,
   "category":"Günlük","hint":"…<b>…</b>…",
   "senses":[{"tr":"çalışmak","en":"to work","sentence":"… <b>arbeitet</b> 💼.","sentence_tr":"… <b>çalışır</b>.","image_prompt":"…","from":1}],
   "drop":[]}}]}
```
- key ve rev dosyadaki gibi AYNEN kalır; değiştirirsen kart uygulamada reddedilir.
- Yalnız ana kayıtlar (of alanı olmayan). "from": eski anlam numarası (1'den), yeni eklenen anlam için 0.
- Her eski anlam bir kez eşlenmeli (ya from ya drop). Kart başına en fazla 4 anlam. **Bir satır = bir anlam (KILAVUZ K39):** iki ayrı anlam ya da iki ayrı tür (key: "anahtar" / "kilit, çok önemli") tek `tr` içine yazılmaz; `tr` içinde noktalı virgül ve satır ortasında "(sıfat)" gibi tür notu olmaz. 4 anlam doluyken karışık satır bölünürse kart 5 anlam olur ve `card.bolundu:true` yazılır; anlam silinmez.
- Boş alan bırakma (tr, en, sentence, sentence_tr hepsi dolu).
- Kartın kelimesini (lemma / key) değiştirme; çekimli kartlar yalnız "KÖK BAĞLANTILARI" listesinde bildirilir. Diğer alanlarını (anlam, cümle, ipucu) o kart için de düzeltebilirsin.
- Emin olmadığın kartı dosyaya KOYMA; raporun sonunda "elle bakılacaklar" listesine key + sebep ile yaz.
- Dosyaya hiçbir API anahtarı, parola, kişisel veri yazma. Uygulama dışı alan ekleme.
- Resimle ilgili alanlara (imgs, gs, gsh, rd) dokunma. Resimler ayrıca Gemini ile yapılır; sen yalnızca image_prompt yaz.
