# Okuma yüzeyleri: değişiklik kuralları (v393'ten beri)

Kullanıcı kuralı: **Her düzeltme/özellik TÜM okuma yüzeylerinde ve TÜM dillerde (en/de/ru) çalışmalı.** Tek yüzeye yazılan özellik eksik sayılır.

## Yüzeyler
Düz okuma (`tab==='lesson'`): `readPaged` (sayfa), `readPage` (kaydırma), `sentMode` (cümle).
Sesli/videolu ders (`tab==='vlesson'`, cues + au/yt): kaydırma `#vls`, sayfa `#vpage`, cümle `#vsent`.
Ek yüzeyler: kelime kartı (`card()` lingq.js), sözlük (lemma.js).

## Kurallar
1. Metne **süs** (öbek, kelime altı anlam, yeni bir vurgu) eklemek için SADECE `lxDecorate(box,l,trOf)` / `lxDecorateLazy(box,rowSel,l,trOf)` (library.js) içine yazılır. Yüzeylerde ayrı ayrı `markPhrases`/`lxWordGloss` çağrılmaz.
2. Süs, kelimenin `textContent`'ini ASLA değiştirmez (kart kelimesi bozulur). Ek metin `data-*` + `::after` ile çizilir.
3. CSS seçicileri `:is(#txt,#vls,#vpage,#vsent) .w…` ile yazılır; yalnız `#txt` yazılmaz.
4. Sınıf adları ad alanlıdır: öbek `ph`, `ph-k/l/b/x/w`; genel kısa adlar (`pl`, `pn`, `pk`) kullanılmaz — index.html'de aynı adlı genel stiller vardır (çalma listesi `.pl`) ve çakışır.
5. Ayar değişince yeniden çizim `lxGlossRefresh()` gibi TEK işlevden geçer.
6. Dile özel kod yok: sınama üç dille (`en`, `de`, `ru`) yapılır.

## Test
- `bash tests/run-all.sh` : hepsi; YENİ kırık varsa hata verir. `bash tests/run-all.sh gloss` : desenle.
- `tests/surface-parity.cjs` : yüzey x dil eşlik testi. Yeni süs eklenince önce buraya denetimini ekle.
- Bilinen eski kırıklar `tests/known-failing.txt` içinde; düzelince sil.
- Her push öncesi: `bash tools/bump-version.sh`, `node tests/version-sync.cjs` ve dokunulan kuralların testleri (docs/KILAVUZ.md → Etki tablosu). Bütün testler yalnız ~50 sürümde bir.

## v394 eklemeleri
- Öbek kuralı: s0/s3 öbek çizilmez; çakışmada uzun öbek kazanır, kısmen çizim yok (markPhrases).
- Uzun bas + sürükle seçimi tek global dinleyici (lingq.js sonu); yeni yüzey eklenirse SEL seçicisine ve ctxOf'a eklenmeli. Test: tests/drag-select.cjs.
- Sesli derste alt çizgi (#vtl2) artık okuma ilerlemesi (cümle/kesir); medya zamanı çizgisi video üstündeki #vtl.
- v395: kelime altı anlam rengi = currentColor (tema ile uyumlu). Koyu okuma temaları (night/ocean) için vurgu renkleri ayrıca tanımlı; yeni tema eklenirse `.w.s0/.l1..l4` renkleri de eklenmeli (anlam yazısı kelimenin rengini izler, ayrı renk verme).
- Kelime altı anlam modları: off | learn (sarı) | blue (mavi) | all (mavi+sarı). Hızlı düğme menü AÇMAZ (lxGlossCycle). Yeniden çizim: lxRerender().
- Metin düzeltme: kartta "Cümleyi düzenle" (lxOpenEditor) ayrı pencere; aynı hata başka yerdeyse onay kutusu; lxEditSentence/lxFixText.

## v682 eklemeleri
- Kelimeye dokunma TEK işlevden geçer: `lxWordTap(span,box,src,l)` (küçük anlam balonu; ikinci dokunuş / "Sözlük ›" = `cardAt`). Yüzeylerde doğrudan `cardAt` çağrılmaz.
- Seviye değişince yeniden boyama: `lxSurfRefresh()` (sesli: vlRefresh, metin: lxRecolor('#txt') / sentMode).
- Sesli dersin sayfa modu CSS sütunlarıyla sayfalanır; sayfa hesabı `vlPgOf(el)` ile yapılır, sabit cümle sayısı varsayılmaz.


## v860 eklemeleri
- Öbek önerisi (soluk mavi) `lxPhSug(box,l)` ile çizilir; yalnız `markPhrases` çağırır. Sınıf `phs`/`phs-x`, veri `data-phs`; kayıtlı öbek (`ph`, `data-ph`) ile karıştırma. Liste: `phr-<dil>.txt`.
- `.w.hasgl` üstünde çerçeve çizen her yeni durum `::before` ile kelime satırını sarmalı (outline anlamı da içine alır).

## v901 eklemeleri
- Öbek önerisi ÇİZGİ DEĞİL ZEMİNDİR (`--phsc`, soluk mavi); v946: KAYITLI ÖBEK DE ÇİZGİSİZDİR (`ph`; kılavuz O4: 1–3. seviye tek parça zemin, 4. seviye noktalı). Kendi rengi olan kelime (s0, l1–l3) rengini korur, soluk mavi yalnız aradaki boşluğu boyar.
- Metin ve ders kelimeleri listesi aynı eşleştiriciyi kullanır (phrsug.js `match`); liste: `lxPhSugRows(x)`. Öneriler mavi/hepsi/bilinen sayılarına girmez; ✓ ile eklenirse bilinen olur.

## v906 eklemeleri
- ÖBEK KELİMEDEN ÖNCE GELİR: kelime sık bir öbeğin (phr-<dil>.txt) içindeyse tek başına anlamı yazılmaz, öbeğin tek anlamı ortaya yazılır (lxWordGloss içinde `phGl`). Boyanmayan öbek (ayar kapalı / önceki derste görüldü / biliniyor) `data-phq` ile, bilinen öbek ayrıca `data-phk` ile işaretlenir.
- Öbek zemini opaktır (`--phsc`, `--bg` ile karışım). Sarı/noktalı kelime önerinin içinde rengini bırakır, mavi kelime korur (v901 kuralının yerine geçer).
- PLAYWRIGHT_PATH verilmezse gloss-context, gloss-known-clean, gloss-sense-known, pink-phrase hiç çalışmadan düşer.

## v948 eklemeleri
- ARAYA KELİME GİREN ÖBEK: tek eşleştirici phrsug.js `fit()`. Öneri (`lxPhSug`), kayıtlı öbek (`markPhrases`), cümle/ders listeleri (`lxPhrasesIn`) hepsi onu kullanır; ayrı eşleştirici yazma. Dönen `ix` bitişik olmayabilir: öbeğin kelimelerini "komşu mu" diye değil `data-ph/pi` (`data-phs/psi`) ile topla. Boşluktan sonraki parça `data-pgx`.
- Liste işaretleri: `~` araya zamir (en: kısa nesne de) girebilir; `~~` ayrılan fiil (de), ön ek cümlecik sonunda. Tek kelimelik anahtar (`anrufen`) `lxPhSolo` ile öbek sayılır.
- Zamir öbeğin parçası gibi boyanır; araya giren nesne kendi rengini ve anlamını korur.
