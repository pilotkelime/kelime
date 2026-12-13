# Lexora kullanıcı deneyimi raporu — v308

Tarih: 13 Aralık 2026

## Yönetici özeti

Lexora'nın güçlü tarafı ders, kelime, tekrar ve dinlemeyi tek uygulamada birleştirmesi. Ana sorun özellik eksikliği değil; aynı işlemin farklı ekranlarda farklı yerde, farklı adla veya farklı davranışla sunulması. Hedef şu olmalı: **dersi aç, oynat, gerekirse modu değiştir; diğer ayrıntılar çalışmayı bölmesin.**

v308'de ElevenLabs ile yeni üretilen sesin otomatik başlamasını kesen hata giderildi, durdurma/atlama akışı güvenli hâle getirildi ve ders ayarları içerik türüne göre sadeleştirildi.

## Canlı doğrulama sonucu — v340

- Cloudflare Worker fallback davranışı düzeltildi; sağlayıcı hataları artık açıklayıcı ve güvenli biçimde kullanıcıya iletiliyor.
- Süresi geçmiş/geçersiz ElevenLabs anahtarı yalnızca **Text to Speech** yetkili yeni anahtarla değiştirildi; anahtar uygulama ve GitHub koduna yazılmadı.
- Ses olmayan metinde üretim isteği canlıda başarıyla tamamlandı; 502 ve 401 engelleri kaldırıldı.
- Sayfa, kaydırma ve cümle görünümü canlı arayüzde açıldı; oynatma ve mod değiştirme düğmeleri yanıt verdi.
- Metin okuyucusundaki yanlış “video kelimesi” etiketi düzeltildi. Cümle otomatik okuma seçeneği yalnız cümle modunda gösteriliyor.
- Ses eylemlerinde ortak hoparlör simgesi kullanılarak ▶ / 🎧 karışıklığı azaltıldı.
- Cloud tarafından daha önce yayımlanan v339 ile sürüm/cache adı çakışması giderildi; paket benzersiz `APPV=340` ve `kelime-v340` önbelleğiyle yayımlandı.

## Kullanıcı gözüyle temel sorunlar

| Öncelik | Sorun | Kullanıcı etkisi | Önerilen çözüm |
|---|---|---|---|
| Kritik | Oynatma moda göre değişiyor | Oynat düğmesine güven azalıyor | Üç modda tek oynatıcı durumu; mod değişince süre ve oynatma korunsun |
| Kritik | Yeni seste hazır olma yarıda kalıyordu | İlk dokunuş sonuç vermiyor | Süre düzeltilse bile hazır ve otomatik oynat tamamlansın |
| Yüksek | Durdurma “ses bitti” sayılabiliyordu | İstemsiz sonraki cümle | Durdurma ve doğal bitiş ayrı olay olsun |
| Yüksek | Video işlevleri ses dersinde görünüyordu | Çalışmayan düğme algısı | Video kontrolleri yalnız video dersinde görünsün |
| Yüksek | Ayarlar tekrarlanıyor | Menü kalabalığı | Bir Ders ayarları sayfası; tema/yazı/ses tek alt sayfa |
| Orta | Otomatik takip geçiciydi | Ayar unutuluyor | Kalıcı kullanıcı tercihi |
| Orta | Hata/yükleme bildirimi dağınık | Uygulama takıldı sanılıyor | Durum, ilerleme, iptal ve tekrar dene |

## Önerilen bilgi mimarisi

### Alt gezinme

1. **Ana sayfa:** Bugünkü hedef ve kaldığın yer.
2. **Kütüphane:** Kurslar, playlist ve güncel içerikler.
3. **Ekle:** Video, metin, dosya ve web içeriği.
4. **Çalış:** Kartlar, eşleştirme, test ve yazma.
5. **Tekrar:** Zamanı gelen tekrarlar.

Ayarlar ayrı bir alt menü hedefi olmamalı; ana başlıktaki ayar simgesinden açılmalı.

### Ders ekranı

Birincil kontroller her modda aynı sırada kalmalı: hız, 5 saniye geri, oynat/duraklat, 5 saniye ileri, çeviri.

İkinci sıra: okuma modu, ders kelimeleri, yapay zekâ, ayarlar ve kontrolleri gizle. Kullanılmayan işlev görünmemeli.

### Ders ayarları

- **Okuma modu:** Kaydır, Sayfa, Cümle.
- **Okunan bölümü takip et:** Tek ve kalıcı anahtar.
- **Çeviri ve görünüm:** Çeviri; tema, yazı ve ses ayrıntıları.
- **Cümle oynatma:** Yalnız cümle modunda otomatik ilerle ve tekrar.
- **Video:** Yalnız YouTube dersinde altyazı, tam ekran ve YouTube'da devam.
- **Metin okuyucusunda aç:** İkincil eylem.

## Etkileşim kuralları

- Oynat düğmesi hiçbir durumda sessizce sonuçsuz kalmamalı.
- Ses yoksa: `Ses hazırlanıyor 1/4` → `Drive'a kaydediliyor` → otomatik oynatma.
- Ağ/servis hatasında kısa neden, **Tekrar dene** ve varsa telefon sesiyle devam sunulmalı.
- Mod değiştirildiğinde zaman, hız, oynatma ve çeviri durumu korunmalı.
- Elle kaydırmada takip kısa süre beklemeli; kalıcı kapatma ayrı anahtar olmalı.
- Düğmeler en az 44×44 piksel olmalı; simge, ad ve erişilebilir etiket aynı eylemi anlatmalı.
- Silme veya toplu değişiklik onay ya da geri al sunmalı.

## Test matrisi

| Alan | Temel senaryo | Beklenen sonuç |
|---|---|---|
| Ses üretimi | Ses olmayan metinde oynat | Üretir, yerel depoya ve Drive kuyruğuna yazar, otomatik başlar |
| Kaydırma | Oynat, elle kaydır, takibe dön | Elle kaydırmada zorlamaz; takip açıkken çalan cümleye döner |
| Sayfa | Oynat, sayfa ve mod değiştir | Aktif cümle görünür; süre ve oynatma korunur |
| Cümle | Otomatik ilerle/tekrar açık-kapalı | Seçilen davranış uygulanır |
| Menü | Ses ve video dersinde ayarları aç | Yalnız uygulanabilir kontroller görünür; no-op düğme yoktur |
| Gezinti | Ana sayfa, Kütüphane, Ekle, Çalış, Tekrar, Ayarlar | Her düğme işlem veya açıklayıcı geri bildirim üretir |
| Hata | Ağ, Worker veya Drive hatası | Takılmış görünmez; neden ve güvenli tekrar yolu sunar |
| Görünüm | 390×844, açık/koyu | Kesilme, üst üste binme, erişilemeyen düğme yoktur |

## Sonraki geliştirme sırası

1. Bütün uzun işlemlere ortak yükleme/hata/tekrar bileşeni.
2. Tüm ekranlarda tek tip alt sayfa başlığı ve kapatma davranışı.
3. Ana ekranı “bugün ne yapmalıyım?” sorusuna göre sadeleştirme.
4. Kütüphane filtrelerini kurs türüne göre tek satırda toplama.
5. İlk kullanım turu: ders ekle → oynat → kelimeye dokun → tekrar et.
6. Her sürümde otomatik düğme denetimi, üç mod ses regresyonu ve 390×844 açık/koyu ekran karşılaştırması.

## Başarı ölçütleri

- İlk dokunuşta oynatma başarısı: %99 ve üzeri.
- Ses oluşturma sonrası ikinci dokunuş gerektiren oturum: %0.
- Sonuçsuz/no-op düğme: 0.
- Ders ayarlarında aynı anda görünen birincil seçenek: en fazla 6–8.
- Derse dönüş: en fazla 1 dokunuş.
