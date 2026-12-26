# Dersin gramer hazırlığı: soru kuralları (görev bu dosyayı okur)

Amaç: Pilot dersi bitirince "Gramer" çalışmasında o dersin KENDİ cümlelerinden soru görür. Sorular önceden hazırlanır, depoda hatasız saklanır (kılavuz G5, G7, G8).
Bir soru = dersteki bir cümle + cümlenin içinden çıkarılan bir parça (cevap) + 2 ya da 3 yanlış seçenek + tek cümlelik Türkçe kural.

## Hangi cümle, hangi yapı
- Yalnız iş dosyasındaki cümleler kullanılır; cümle HARFİ HARFİNE aynı kalır (noktalama, büyük/küçük harf, boşluk dahil). Cümle düzeltilmez, kısaltılmaz, birleştirilmez.
- En az 4 kelimelik, tam ve anlaşılır cümle seç. Başlık, konuşmacı adı, yarım kalan satır, yalnız ünlem ya da selam olan cümle seçilmez.
- Bir cümleden en çok 1 soru. Bir dersten en çok 14 soru; iyi soru çıkmıyorsa az yaz, hiç çıkmıyorsa 0 soru yaz (zorlamak yok).
- O dersi dil bilgisi yönünden ÖZÜMSETEN yapıları seç: derste sık geçen ve dersin seviyesine uyan yapılar önce gelir. Aynı konudan en çok 4 soru; dersin elverdiği kadar farklı konu.
- Konu, `goster` çıktısının başındaki listeden seçilir (kimliğiyle). Listede olmayan konu yazılmaz. Soru o konunun kuralını sınamalıdır.

## Cevap ve yanlış seçenekler (en önemli kısım)
- TEK DOĞRU CEVAP. Her yanlış seçeneği cümleye koyup oku: o hâliyle dil bilgisi yönünden kabul edilebilir bir cümle oluyorsa (anlamı değişse bile), günlük dilde yaygınsa ya da başka bir okumayla doğru sayılabiliyorsa o seçenek KULLANILMAZ. Uygun seçenek bulunamıyorsa soru yazılmaz.
- Bilinen tuzaklar (bunlar yanlış seçenek olamaz):
  - İngilizce: aktarılan sözde geri kaymamış zaman (said she is); "yet / already / just / ever" ile past simple; "the best … I ever read"; edilgen yerine anlamca mümkün etken (He gave / He was given); "It's difficult understanding"; must / can't ikisinin de mantıklı olduğu bağlam; unless / until / as long as yerine anlamı ters ama kurallı bağlaç.
  - Almanca: "Sie" öznesinde tekil / çoğul fiil (Sie hat / Sie haben); iki yönlü edattan (in, an, auf, über, unter, vor, hinter, neben, zwischen) sonra Dativ / Akkusativ artikeli; tekil–çoğul karışan artikel (den Lehrer / die Lehrer, das Zimmer / die Zimmer, dem Wagen / den Wagen, der Nachbarn / des Nachbarn); "nicht …, aber …" (sondern sorusunda); dass / ob ikisinin de olabildiği fiiller (wissen, sagen); weil yerine denn ancak fiil sonda ise yanlıştır; "trotz dem"; Zustandspassiv (ist geöffnet / wird geöffnet / hat geöffnet); obwohl / weil / wenn üçü de kurallı cümle veriyorsa bağlaç sorulmaz.
- Cevap cümlede geçtiği gibi yazılır; 1–4 kelime, en çok 40 karakter. Cevap "I" ile ya da cümle başındaki büyük harfle başlıyorsa yanlış seçenekler de aynı biçimde büyük harfle başlar; cevap küçük harfle başlıyorsa hepsi küçük harfle.
- Yanlış seçenekler gerçek kelimelerdir (uydurma biçim yok; istisna: Partizip ve çekim sorusunda öğrencinin sık yaptığı yanlış biçim, ör. "gegesst"). Birbirinden ve cevaptan farklıdır.
- Özel ad, sayı, tarih ve dersin konusuna özgü bilgi sorulmaz: yalnız dil bilgisi.

## Açıklama
- Türkçe, tek cümle, 12–150 karakter, nokta ile biter. Kuralı söyler, cevabı da içerebilir ("weil yan cümlesinde çekimli fiil sona gider.").
- Emin olmadığın kuralı yazma; emin değilsen soruyu çıkar.

## Yazım (sorular.txt)
Her satır bir soru, alanlar ` | ` ile ayrılır:

    ders no | cümle no | konu kimliği | cümle (cevap köşeli parantezde) | yanlış seçenekler (virgülle) | açıklama

Örnek:

    1 | 12 | konn | Ich bleibe zu Hause, [weil] ich krank bin. | denn, deshalb | weil yan cümlesinde çekimli fiil sona gider.
    2 | 3 | pass | The bridge [was built] in 1973. | built, was building | Edilgen geçmiş: was / were + fiilin 3. hâli.

Cümlede köşeli parantez dışında hiçbir şey değişmez. `#` ile başlayan satır yorumdur.

## Son okuma (atlanmaz)
`paket` komutu "0 hata" dedikten sonra çıkan `kontrol.txt` dosyasını baştan sona oku. Her soruda: (1) cümle tek başına anlaşılır mı; (2) cevap doğru mu; (3) her yanlış seçenek gerçekten yanlış mı, yukarıdaki tuzaklardan biri var mı; (4) açıklama doğru ve o soruyla ilgili mi; (5) konu doğru mu. Şüpheli soruyu sorular.txt'den SİL ve `paket`i yeniden çalıştır. Az ama hatasız soru, çok ama şüpheli sorudan iyidir.
