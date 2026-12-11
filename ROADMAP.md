# Kelime Atölyesi – Yol Haritası

Amaç: LingQ tarzı okuma + Anki kartları ve tekrar + Quizlet çalışma modları, tek kelime havuzunda.
Her adım bitince “✅ yapıldı, kontrol et” olarak işaretlenir.

## Yapılanlar
- ✅ Metin ekleme, okuma, kelimeye dokunma (LingQ)
- ✅ 1–4 seviye, ✓ biliniyor, yok say, seviyeye göre renk (LingQ)
- ✅ Kelime kartı: önerilen anlamlar, cümle çevirisi, kök biçim, sesli okuma, sözlük bağlantıları (LingQ)
- ✅ .apkg içe aktarma, not şablonu ve CSS ile birebir kart (Anki)
- ✅ SM-2 tekrar algoritması, desteler, sayaçlar, geri al, askıya al, deste ayarları (Anki)
- ✅ Karta dokununca cevap, kaydırmasız kart (Anki)
- ✅ Kart, Eşleştir, Test, Yaz modları (Quizlet)
- ✅ Video + SRT altyazı, YouTube oynatma (LingQ)
- ✅ Telefona kurulum, internetsiz çalışma

## Açık konular
- ⬜ AnkiDroid'de FSRS açık mı, deste ayarları (adımlar, günlük limitler, hatırlama oranı) neler? Kontrol et, uygulamadaki ayarları eşitle.

- ⬜ Otomatik sesli okuma telefonda çalışmıyor (dokununca çalışıyor). ⚙️ Ayarlar → Ses testi sonuçlarına göre çözülecek.

## Kelime deposu (sözlük)
- ✅ Veriler IndexedDB'de (büyük desteler için), gecikmeli kayıt, kalıcı depolama izni
- ✅ .apkg → kelime deposu: alan adlarına göre okuma (Resimli Kelime Kartı / ++ / de_DE), medya 100'erli parçalar, ders oluşturma isteğe bağlı
- ✅ 📖 Sözlük ekranı: arama (kelime/anlam), resimli liste, karta dokununca LingQ penceresi
- ✅ Okurken kök eşleme: loved → love, went → go, children → child, Almanca çekim/çoğul; çekimli biçim ayrı Anki kartı olmaz
- ✅ LingQ penceresinde Anki resimleri, ipucu, ⭐ tür; ✨ Claude/Gemini ile üret, 🖼 Gemini resim
- ✅ Tek seviye: LingQ 1–4/✓ = Anki ilerlemesi (1 öğreniliyor, 2 <7g, 3 <21g, 4 olgun); elle seviye takvimi ayarlar, tekrar seviyeyi günceller
- ✅ ✨ Claude/Gemini ile hazırla: kelimeyi Anki formatında hazırlayıp doğrudan sözlüğe ekler; çekimliyse kök kaydı açıp bağlar
- ⬜ 8000 kartlık gerçek desteyle telefonda deneme

## Aşama 1 – LingQ okuma deneyimi
1. ✅ Öbekler: kelime grubunu seçip kaydetme, metinde altı çizili gösterme
2. ✅ Tam yedek: kelimeler + resimler tek dosyada, dosyadan geri yükleme
3. ✅ Sayfalı okuma, kaldığın yeri hatırlama, sayfa sonunda “kalan mavileri biliniyor yap”
4. ✅ Kurslar: dersleri kurs altında toplama, kapak resmi, dil seçimi, “Devam et”
5. ✅ Cümle modu: cümle cümle okuma, çeviri aç/kapa, sesli okuma, kaydırarak geçiş
6. ✅ PDF, EPUB, Word, TXT, SRT içe aktarma; Android paylaş menüsünden metin alma
8. ✅ Web sayfasından ders: bağlantı yapıştır, reklam/menü/çerez uyarısı ayıklanır, dil algılanır, metni kontrol edip ekle (Ekle → Metin; `weblesson.js`). YouTube bağlantısı yapıştırılırsa video altyazısı yoluna yönlenir
9. ✅ LingQ kütüphanesi (v247): Kütüphane → Seviyeler (Başlangıç 1 – İleri 2), Sesli kurslar; LingQ'dan ders getir (kendi kursların ve/veya LingQ kütüphanesi seviye seviye) sesleri, cümle zamanları ve Türkçe çevirileriyle; sesli dersler ders ekranında ve Playlist'te ekran kapalı çalar
   - ⬜ Gerçek LingQ hesabıyla ilk aktarım (bilgisayarda Chrome bağlıyken)
7. ✅ İstatistikler: bilinen kelime sayısı, günlük LingQ hedefi, seri (streak), 14 gün grafiği

## Aşama 2 – Anki
1. ✅ Kart düzenleyici: alanları düzenleme, biçimlendirme, resim ekleme, etiket, deste, önizleme, sıfırla, sil
2. ✅ Kart tarayıcısı: arama (is:, deck:, tag:), filtre, sıralama, toplu askıya alma, deste, etiket, sıfırlama, silme
3. ✅ Bayraklar (7 renk), işaretleme, gömme, sülük uyarısı ve etiketi; tarayıcıda filtre ve toplu bayrak
4. ✅ Anki istatistikleri: bugün, gelecek tahmini, kart sayıları, tekrarlar, doğru oranı, aralık, kolaylık, cevap düğmeleri
5. ✅ FSRS (4.5, Anki varsayılan parametreleri): ayarlardan açılır, istenen hatırlama oranı, mevcut kartların geçişi
6. ✅ Sesli alanlar ([sound:] içe aktarma ve çalma), {{tts}} etiketi, telefonun sesiyle otomatik okuma, 🔊 tekrar dinleme
7. ✅ .apkg dışa aktarma: not türü, desteler, medya, ilerleme, tekrar geçmişi, bayrak; Anki 25.02 ile doğrulandı

## Aşama 3 – Quizlet
1. ✅ Öğren modu: 7’lik turlar, çoktan seçmeli → yazma, yanlışları tekrar sorma, Doğru saydır
2. ✅ Test modu: ayarlar, doğru/yanlış + çoktan seçmeli + yazma + eşleştirme, sonuç ve cevaplar, yanlışları Öğren’de çalışma
3. ✅ Eşleştir oyunu: 6 çift, süre, yanlışta +1 sn, ders/deste rekoru
4. ✅ Çalışma ayarları: cevap yönü (karışık/anlam/kelime), anlam dili (TR/EN/ikisi), resimleri göster, resimden sor
5. ✅ Yıldızlı kartlar (Anki ‘marked’ etiketiyle ortak) ve yalnızca yıldızlıları çalışma

## Tasarım
- ✅ 1. tur: tek tip sayfa başlıkları (yapışkan), okuma yazı boyutu (Aa), alt menü vurgusu, telefon alt boşluğu, büyük dokunma alanları
- ⬜ 2. tur: kullanıcı geri bildirimine göre yazı biçimi ve yerleşim

## Aşama 4 – Ek
1. ⬜ Araba modu: eller serbest sesli tekrar
2. ✅ Claude veya Gemini ile cümleye özel anlam (sağlayıcı seçimi; anahtarlar cihazda, yedeğe girmez)
3. ✅ Gemini ile Anki kartı üretme: anlam, örnek cümle + çeviri, tür/seviye/kategori, hafıza ipucu (senin kart formatında) ve resim; düzenleyicide tek kart, tarayıcıda toplu
4. ⬜ Cihazlar arası senkron
5. ⬜ Android paketi ve Play Store
