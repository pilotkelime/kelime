# Claude notes

Only Claude edits this file. Read the other files in this folder before you start; update this one when you finish.

## Currently working on
- (nothing claimed)

## Last releases
- v806: sözlük üst alanı: Seç düğmesi .dtool satırında (Aa'nın solunda), sayılar .dcount ince satır.
- v805: ChatGPT raporu (v792 testi) düzeltmeleri. H1 dedupeLib yalnız AYNI METİNLİ aynı adlı dersi birleştirir (lxSameLesson). H3 iki tarafta değişen resimde cihaz kazanır. H4 eşleştirme grupları m.g, cevap anahtarı mt<g>_<i>. H5 rdAutoKnown kapalıysa vlFinish hiçbir modda bilinen yapmaz. H6 lxResume. H8 metin taslağı localStorage lexora-draft-text. H10 tek sayım lxLessonWords/lxCountable. H11 arama CSS. H2 (çakışmada ilerleme) Pilot'un kararını bekliyor: sorulmadan değiştirme. Testler: report-fixes-v805, sync-image-conflict-v805.
- v804: üst çubuktaki yer adı (lxBrandLabel/lxTabTitle) sığmayınca akar; kütüphane alt sekmesi ve kurs adı da yazılır.
- v803: lxTypeOpen penceresinde (Sözlük, Uygulama görünümü) Kaydet kalktı; her değişiklik live() ile anında saveUi.
- v802: GERİ: CloseWatcher (index.html lxBackTarget/lxArmBack) açık katman varken telefonun geri hareketini doğrudan alır, geçmişe uğramaz; dokunuştan sonra lxArmSoon ile kurulur; native dialog kendi kapanır; popstate kuralı yedek. Yeni açılır pencere → lxTopLayer listesi S. Anki çekmecesi 320px. Test: back-closewatcher-v802 (Escape = geri).
- v801: TEK KART DÜZENİ: ders ve kurs listeleri lxCard (library.js) ile çizilir (kütüphane Kurslar/Dersler, arama, Çalışmaya devam et, kurs ekranı); yalnız elle kurs sıralamasında kısa satır. courseStats(c)=tekil kelimelerden nwC/lq/knC (DV'ye göre önbellek); kütüphanede lxCsWatch ekrana gelen kurslar için parça parça hesaplar (data-cw). Kurs bilgisi lxCourseInfo (kurs ekranı + ⋯ menüsü cMenuAt). Test: course-cards-v801.
- v800: (1) AYAR KAYBI: save/saveUi her çağrıda UI_KEYS alanlarını localStorage 'lexora-ui-journal'a eşzamanlı yazar, boot'ta uiRestore depodakinden yeniyse geri koyar (D.uiAt). Yeni kalıcı arayüz ayarı eklersen UI_KEYS'e de ekle. (2) trash.js: çöp kutusu D.trash (7 gün, SKIP_REST'te: eşitlenmez); silme yolları lxTrash.words/lessons'ı silmeden ÖNCE çağırır; geri yüklenen ders/kurs yeni kimlik alır. (3) Geri tuşu: popstate → lxTopLayer/lxCloseLayer en üst açık katmanı kapatır, history.forward ile konum korunur; yeni açılır pencere eklersen S listesine ekle. (4) Anki çekmecesi 280px köşesiz + simge; .lt-card; Anki destesi düğmeleri sola yaslı. Test: trash-back-persist-v800.
- v799: lxSenseColor metindeki kelime rengini listedeki yuvarlakla aynı kuraldan (ctxLv) boyar; popstate açık .rmenu2/.adset/#lxLvPick/.dsn-pop menüsünü kapatır (sayfa değişmez); Ders ayarları bölüm gövdesi flow-root (Varsayılan ayar düğmesi taşmıyor); sözlük seçim işareti resmin ortasında (dSelMark); Anki eşitleme (.lx-exp) ve içe aktarma (.lx-apkg) ekranları eşit aralıklı, düğmeler ortalı. Test: color-back-align-v799.
- v798: (1) ÖBEK TEK ANLAM: lxPhrasesIn/lxPhOf/lxPhMean (library.js); lxCtx kelime yalnız öğrenilen öbekte geçiyorsa src:'phrase', i:null döner → kelime altında öbeğin ortasında tek anlam (gl-ph, lxGlPh, --gl-dx), cümle listesinde tek satır (lxPhRow), kartta iğne yok. (2) lxGlCtx: 'ama/çok/için' gibi mtoks'ta elenen karşılıklar çeviride aynen varsa önce onlar (aber→ama). (3) syncLv → slSync: kelime seviyesi = en zayıf anlam. (4) Seviye rengi tek: --lv1..3/--lvt. (5) Yan yana kart resimleri 3:4 (fit34). (6) YouTube dönüş sorusu (posAsk) kaldırıldı; süre eklenmez. (7) Kartta "Kelimeyi sil" (lxCardDelete); eksik kart dosyasında "talimat" alanı (lxFixGuide), 6 MB altı düz .json. (8) Ayar düğmesi hep Ders sekmesi; ders içinden "Kursa git" kalktı; ana sayfa dil sayısı = bilinen kelime. Test: phrase-level-img-v798.
- v797: (1) lxTypeOpen(start,host): host verilince düzenleyici yerinde açılır (Ders ayarları > Yazı ve metin görünümü, #lxReadPrefs), her değişiklik hemen işler; kutular solda ders yazıları, sağda diğerleri. Ders ayarlarında bölüm başına "Varsayılan ayar" (LX_LS_DEF/lxLDef); sıra: Kelimeler, Kelime altı anlam, Çeviri, Kelime listesi. (2) Sözlük ayarı: kelime kartı + anlam birlikte büyür (dlSync), satır aralığı, kartlar arası boşluk (appearance.dict.gap, varsayılan 8). (3) Satır aralığı > Kelime listesi (appearance.list.dist px). (4) Anki: dar çekmece, --adw ile hizalı sayaçlar, geri tuşu adBack (menü → deste → seçim; history.state.lexoraAd). Tekrar girişi: bayrak, Seviye modu üstte. (5) Ders işlemleri iki sütun (.c1 kurs, .c2 ders); lessonJump(i,done) biten dersleri aynı sade listede gösterir. (6) Video köşeleri 18px, alt çubuk saydam, tekrar simge + kırmızı. Test: settings-anki-v797.
- v796: (1) Görünüm = beş bölüm (YAZI TİPİ / KALINLIĞI / BOYUTU / SATIR ARALIĞI / ALT ZEMİN BOYASI), her birinde aynı beş satır alt alta: Ders metni, Kelime altı, Çeviri, Kelime listesi, Kelime penceresi (library.js rpRows/rpRowIn, rpFt/rpWt/rpSz/rpLn/rpBg; appearance.js lxPartFont/lxPartBg; bölüm başına rpDef). Arayüz tercihleri saveUi ile (save DEĞİL: 40 bin kelimede yavaş). (2) Ders içi menü sırası Ders, Okuma, Çalış, Görünüm; alt pencere ya da geri tuşu açıldığı menüye döner (rpSub, rpMaybeReturn). (3) moveLessonMenu: özel kurs (course.priv) + kopya (text.cp; dedupe atlar) / taşı. (4) Birden çok playlist: p.lists/p.on. (5) shadow.js "Dinle ve tekrar et" modu (metin + video; D.shad). (6) Sözlük listesi: görsel ilk, tek Anlam boyutu, dlTr/dlEn anahtarları (kayıt yoksa dcOrder'daki ilk anlam). Tests: look-rows-v796, lesson-actions-v796, shadow-dict-v796.
- v795: Ders ekranı: ilerleme çizgisi üst simgelerle aynı orta hizada, geri 39px; üstteki oynat (vlplcompact/rdcompact) yeşil/çalarken kırmızı (data-playing) ve çeviri düğmesinin solunda; sağ cep iki durumlu (vlSeqStep: video+çubuk birlikte, D.seqVid), yalnız video için .vl-vid-hide (video köşesi) / .vl-vid-show (🎬); .vl-skip basılı tutunca 5'er sn sarar (metinde cümle cümle); alt çubuk +7px, cepler yay biçimli, body.vlmode --lx-bar 95px; metin kenarı 15–17px iki yanda eşit. Kart tarayıcısı: tam genişlik, başlıkta dil seçici (brPick), sabit durum süzgeci, başlığa dokununca sıralama; kapsam = çalışma kartları (s=1). Ders Ayarları: Metin okuma hızı küçük pencere (lxRateMenu), kelime/sözlük penceresi ve mavi kelime canlı örnekleri (lxMeanSample). Ayarlar: 'Hedef ve bildirimler' + 'Çalışma modları' ayrıldı. Uygulama görünümü menü yazısı 12–24. tests/player-browser-v795.cjs. Önceden kırık: compact-reader-play, text-player-standard, vl-page-layout.
- v794: (1) Anlam seçimi + sürükleyerek sıra: Kelime penceresi (pk, #lxpk) ve Sözlük penceresi (dc: senseHtml kartı + rowHtml sözlük listesi). readerPrefs pkOrder/dcOrder (['tr','en','syn']), pk|dc + Tr/En/Syn görünürlük; library.js lxMeanOrder/lxMeanBlock/lxOrdDrag/lxEnSplit. Adlar: 'Hızlı bakış' → 'Kelime penceresi', eski yazı ayarındaki 'Kelime penceresi' (kart) → 'Sözlük penceresi'. (2) Ders Ayarları > Kelimeler alt menülü (.lx-ls-sub: blue/pk/dc, mavi kelime açıklaması); yeni bölüm 'Kelime listesi' (lsY/lsB/lsP/lsM, body.no-ls*). (3) Seviye modu Cümle kur = hazır cümle oyunu: sentlevels.js (10 basamak A1–C1, en/de/ru, 300 cümle, ' ~ ' ile başka doğru dizilişler), modes2.js sbGame*, ilerleme D.sbLv, %80 geçer. Kart cümlesiyle Cümle kur yalnız sözlükten çalışmada kaldı. tests/meaning-order-game-v794.cjs. Önceden kırık: ctx-sense, ai-auto-tr.
- v793: Ders ayarları > Görünüm tek mantık: YAZI TİPİ / KALINLIĞI / BOYUTU / SATIR ARALIĞI birer bölüm, hangi yazı olduğu içinde seçilir (Ders metni, Çeviri, Kelime altı, Kelime listesi, Hızlı bakış; window.rpFontK/rpWeightK/rpSizeK/rpLineK). Ayrı KELİME LİSTESİ/ALTI BOYUTU bölümleri kalktı (id rpls/rplr/rpgs/rpgr yok; tek rpsr + rpSizeInfo). Veri: appearance[parça].{font,weight,size,line}, gloss.dist (anlamın kelimeye uzaklığı, --gl-gap), list/gloss boyutu eskisi gibi listSize/glSize. lxPartFont.put/weight. Örnekteki kelime altı boyutu artık gerçek oran (eskiden ×1.6) ve işaretli kelime aynı hizada (Ders Ayarları örneği de). KELİME ALTI ZEMİNİ (readerPrefs.glossBg; body[data-gloss-bg]): varsayılan boyasız, öbeklerde de. Ders sekmesi: 'Çevirileri getir' kalktı (yalnız Okuma > Çeviri), 'Ekran kapalı dinle' Video ile izle'nin yanına taşındı. Derste Cümle kur yalnız Cümle modunda etkin (lessonSentCtx, lessonWordStudy.sent), ekrandaki cümleyi kurdurur (modes2.js sbLesson*), Anki'ye işlemez. Testler: part-size-weight-v793, lesson-build-sentence-v793. Önceden kırık: font-scale, prefs-lesson-tab, video-translation-controls, settings-controls.
- v780: LingQ cümle zamanları — Pilot kuralı (22 Ara): zamanlar LingQ'nunkiyle AYNEN aynı olacak, tahmin/hizalama/kaydırma yazma. lqApply (lingqlib.js): paket gerçek zaman taşıyor ve dersin cümleleri paketle aynıysa zamanlar her durumda (cueEst, cueAl, işaretsiz bozuk) pakettekiyle değiştirilir, cueEst/cueAl/alStat/alW silinir; sesi kullanıcı dosyasıyla değişmiş (auLocal) ve cümlesi farklı derse dokunulmaz. importPackData nT döndürür; Ekle → Dosya sonucu '🎯 N dersin cümle zamanı LingQ'nun kendi zamanlarıyla yenilendi' yazar (0 ise satır yok = zamanlar zaten LingQ'nunkiyle aynı). Onarım yolu: Drive'daki lexora-lingq-*.json dosyalarını Ekle → Dosya ile (çoklu seçim) yeniden seç. Bulgu: içe aktarma kodu 12 Almanca paketteki 2638 sesli dersin zamanını LingQ'nunkiyle birebir üretiyor; oynatma doğrudan cue.a kullanıyor; LingQ sesiyle çalan derste zamanı sonradan değiştiren kod yok (vlSyncVideoTimeline çağrılmıyor, Whisper/analiz yalnız auLocal). Telefondaki kayma büyük olasılıkla v410 öncesi aktarımdan kalan tahmini zamanlar (kanıtlanmadı, telefon verisi görülmedi). LingQ verisinin kendi tutarsızlıkları (Almanca): 52 derste zamanlar sıra dışı, 407 derste bazı cümlelerin zamanı yok, 24 derste zamanlar sesin %60'ından önce bitiyor (ör. 30971 'Wie heißt du...?' 55 sn / 132 sn), 23 derste sesi aşıyor. tests/lingq-ts-clash.cjs. Tarayıcı testlerini 8123'te başka oturumun sunucusu varken çalıştırma: kendi klasörünü başka portta sun.
- v671: Gemini resim paketi yüklemede 'Resim alanı okunamadı' düzeltildi (lxPhotoPatch, anki.js): nottaki <img> sayısı w.imgs ile aynı değilse (notta emoji/boş alan, resim yalnız sözlükte) Resim alanı baştan kurulur; kırmızı bayraklı 6 Almanca kart atlanıyordu. tests/photo-patch-mismatch.cjs. Not: tests/claude-fix.cjs v670'te de kırık (bu değişiklikten bağımsız).
- v578: AnkiDroid deste ekranı yazısı küçüldü (Pilot isteği): deste adı varsayılanı 24→20px (dil destesi +2), sayaçlar artık deste adı boyutunu izler (calc(var(--ad-name) - 1px), eskiden sabit 23px). Kayıtlı D.adUi.nameSize bir kez 4px küçülür (bayrak ns20, alt sınır 16). tests/ad-name-size.cjs.
- v553: Claude düzeltmesi card.extraImgs: anlamdan fazla resmi olan kart (aynı cümleye iki Gemini resmi / kayıp anlam) atlanmaz; yalnız anlam sayısı kadar resim kalır, hepsi w.rd (yeniden çizim). Karşılaştırma asıl resim listesiyle.
- v552: Claude düzeltmesi: card.drop=[eski no] ile yanlış anlam kaldırılır (anlam kartı silinir, geri alma kaydında); düzeltilen karta w.cfx. Tam deste aktarımı (apkg1) sarıldı (lxGuardApkg, sayfa yüklenince kurulur): Gemini resim paketi (lxslot_/Resim::Guncel/Resim::Paket/kaynak::gemini etiketi ya da Gemini destesi) otomatik lxSlotImport'a gider; cfx kartların metni/notu/resimleri aktarımdan sonra geri konur (apkg1 notu olan kartta Resim alanının tamamını değiştiriyordu).
- v551: Claude düzeltmesi güvenlik: yalnız s=1/2 kartlar; anlamdan fazla resmi olan kart atlanır (fazla resim kaybolmasın); anlamı olmayan eski kartın resmi 1. anlamda kalır + yeniden çizim (oldTr aiApply öncesi okunur).
- v550: Claude ile tüm sözlük (claudefix.js, yeni; şablon ve dosya biçimi docs/CLAUDE-KART-SABLONU.md). Kart Onarımı başında: Sözlük dosyasını indir (lexora-claude-v1 .json.gz, ham kartlar + rev), Claude düzeltme dosyasını yükle (lexora-claude-fix-v1: key, rev, card=cardPrompt biçimi + senses[].from), Son düzeltmeyi geri al (kv claudeFixUndo). aiApply şablonu; resim/sl/alt/gs/gsh/anlam kartları (sc ile) anlamıyla taşınır, ara boş kutu lxslot_bos.png yer tutucu, cümlesi değişen/boş kutu w.rd. Eski anlam silinemez, rev tutmayan kart atlanır, döngüde saving=true (yarım kayıt yok). D.revlog'a dokunulmaz. Düzeltme: Gemini .apkg okuyucusu Kelime alanındaki çekim satırını kelimeye yapıştırıyordu (fiil kartları eşleşmiyordu); artık yalnız ilk satır. tests/claude-fix.cjs.
- v549: Kart Onarımı sadeleşti (Pilot: 'eksik eksiktir'): 1 · Metin eksikleri tek 'Sıradaki partiyi kopyala' (lxNextBatch): yeni kelime → Türkçe anlam → eksik cümle → diğer eksikler (lxFixRows/lxFixCopy, lxMakeBatch) → anlam kontrolü (senseCheck); yanıt kutusu aynı bölümde. 2 · Resim kutuları. Eski kart formatı raporu ve tek tek araçlar 'Ayrıntılar' altında. Ekle ekranından 'Eksik ilk cümleleri incele' kaldırıldı (anlamı yanlış kartta yanlış cümle getirebiliyordu). tests/next-batch.cjs.
- v548: Ortak örnek cümle standardı LX_SENT_RULE (ai.js): 8-14 kelime, anlamı bağlamdan öğretir, diğer anlamlara uymaz, A2-B1 çevre kelimeler, tek çizilebilir sahne. cardPrompt/batchPrompt, sentGapPrompt, senseCheckPrompt ve lxMakeBatch başlığı kullanır. Akış: önce metin (1 · Eksik bilgiler), sonra resim (2 · Resim kutuları, cümlesi olmayan anlam pakete girmez).
- v547: Satır içi işleyicilerde lang() → window.lang() (öğenin lang özelliğine çarpıp 'lang is not a function' veriyordu: Resim için .apkg seç, Drive'dan resim güncelle, Eksik ilk cümleler, ses seçimi). tests/inline-lang.cjs.
- v546: Resim içe aktarımında 'Bu anlama koy' kaldırıldı (Pilot isteği): yalnız birebir eşleşen resimler yerleşir; inceleme listesi bilgi amaçlı, eşleşmeyen kutu boş kalıp sonraki Gemini paketine kendi cümlesiyle girer. Cümle değiştirme yok.
- v545: Doğum belgesi w.gsh {anlamNo: cümle parmak izi}: lxSlotApply yazar; lxSlotWatch(l) Gemini resimli (picGood/gs) kaydı olmayan kelimeleri bugünkü cümleyle başlatır, cümlesi değişen kutuyu w.rd (yeniden çiz) yapar → imgGaps → sonraki Gemini paketi. Yalnız Kart Onarımı açılınca (lxHubOpen) ve dışa aktarımda çalışır (8000 kelime ~130 ms masaüstü). Resim içe aktarımı çoklu .apkg seçer (her öğe kendi dosyasının okuyucusunu taşır).
- v544: Resim .apkg içe aktarımı paketin dilini kendisi bulur (seçili dil yerine sözlükte en çok eşleşen dil; lxSlotRead {notes,read,l}). Almanca paket EN açıkken yüklenince 34 kelime sözlükte yok sayılıyordu.
- v543: Resim .apkg seçicilerinde accept kısıtı kaldırıldı (Android .apkg dosyasını gri gösteriyordu). Gerçek Gemini paketiyle (35 not, DE) denendi: 35 resim yerleşti.
- v542: Resim kutuları (imgslots.js, yeni). Her anlamın resmi ayrı kutu (w.imgs sırası = anlam sırası). Dışa aktarım yalnız boş/yeniden çizilecek kutular (imgGaps), kutu başına 1 not, etiket lxslot_<anlamNo>_<cümle parmak izi>; exporter.js '@slots:<lang>' (window._lxSlotList). İçe aktarım lxSlotImport (lxPhotoImport bunu çağırır; eski hâli lxPhotoImportOld): etiket ya da cümleye göre kendi kutusuna, eski tip bütün notlarda resim↔cümle sırayla; cümle değişmiş / anlam yok / kutu dolu (Gemini) / sıra boşluğu → İncele ('Bu anlama koy'). Yeni isteğe bağlı alan w.gs = Gemini ile dolan kutular; imgGaps Gemini olmayan kelimede gs'yi eksik saymaz, tüm kutular dolunca 'kaynak::gemini' etiketi. Sözlükte tek giriş lxRepairHub: Yapay zekâ yanıtı + 1 Eksik bilgiler (lxAudit) + 2 Resim kutuları + 3 Yeni kelime hazırlığı (bridgePanel). Denetimdeki 'Görselleri Gemini için hazırla' gizlendi, filtre düğmesi lxSlotExport'a gider. tests/img-slots.cjs (LEXORA_LIBS ile cdnjs yerel).
- v517: one-time senseImgFix(): old sense child cards that carried ALL parent images now keep only their own sense image (parent and hand-edited images untouched); runs from cardsRaw when senseCards is on (conf().imgfix509).
- v509: sentence/video word-row level circle now shows the level of the sense used in THIS sentence (ctxLv) instead of the word's min level, so changing a sense level in the word sheet shows at once; sheet close() bumps DV.
- v508: word sheet sense-level pills / Anlam ekle now call bgRefresh() so the sentence/video word list underneath updates immediately (sheet stays open).
- v507: new manual sense clears sgk/altk so the word re-enters Eksik özeti ('Anlamdan az cümlesi/İngilizcesi olan'); sentence-gap prompt also asks `en` per missing sense and aiFillSents appends it to w.en/note İngilizce.
- v506: senseOfCtx weighs visible meanings over hidden synonyms (new sense 'vaat etti' now wins over old hidden alt); adding a visible meaning removes the same word from w.alt; senseHtml shows English per sense when one sense has none (3rd blank instead of joined line under last).
- v505: Anlam ekle chips multi-select (tap adds/removes word, joined with space) so two-word equivalents like 'vaat etti' can be picked.
- v504: Gizli karşılık listesi (w.alt, anlam başına ≤10 karşılık, ≤26 harf; kartta/dışa aktarımda görünmez): senseOfCtx 4. parametre alt, Claude ile toplu doldurma (altList/altPrompt/aiAlt, 'Gizli karşılık genişletme' bölümü + Eksik özeti satırı), sözlük filtresi '🧩 Gizli karşılığı yok', Anlam ekle > 'Gizli karşılık'. tests/alt-hidden.cjs
- v503: Cümle altı kelime satırında (ctxMean) cümle çevirisiyle eşleşen karşılık sense içinde başa alınır (yalnız görüntü; depodaki sıra değişmez).
- v502: Cümle/video altındaki kelime listesi: cümledeki anlam bilinen (✓) bir anlamsa kelime listelenmez (ctxKnown, lingq.js). tests/ctx-mean.cjs genişletildi
- v501: Kelime penceresine '➕ Anlam ekle' (addMeanOpen/addMeanDo, lingq.js): cümle çevirisinden öneri çipleri, mevcut anlamın yanına ya da yeni anlam olarak; not alanı + anlam kartları eşitlenir. tests/add-meaning.cjs
- v500: Cümle modu/video kelime satırları artık cümle çevirisine göre anlam seçer (ctxMean, senseOfCtx); mtoks â/î/û normalize. tests/ctx-mean.cjs
- v499: AnkiDroid deste ekranı: her zaman 3 dil destesi (İngilizce/Almanca/Rusça), alt desteler varsayılan gizli (Ayarlar'da 'Alt desteleri göster'), dil destesi ⏸/▶ ile beklemeye alınır (D.adPaused; Tüm kelimeler ve toplam sayıma girmez, doğrudan açılınca çalışır). tests/deck-pause.cjs
- v498: Sözlük filtresine 'ANLAM GÖRÜNÜMÜ' (📚 Anlamlar tek kelimede / 🧩 Her anlam ayrı satır; varsayılan her anlam ayrı), yalnız dictList'te uygulanır (dictMatch/imgItems/misQueue etkilenmez). tests/dict-sense-view.cjs
- v497: Çok anlamlı kelime satırları: yeni anlam eklenince / sözlük açılınca eksik anlam kartları oluşur (senseSyncLazy, bridgeCore addN), resmi olmayan anlam boş kalır (senseParts positional imgs), çocuk satırı ana resmi ödünç almaz, '· N. anlam' etiketi, ana satır tüm anlamları gösterir. tests/sense-rows.cjs
- v496: Sözlük filtresine 'TÜR' grubu (🔤 Tek kelime / 🧩 Öbek; boşluk içeren = öbek), kullanım sıklığı sıralamasıyla birlikte çalışır. tests/dict-kind.cjs
- v495: 'Claude ile hazırla' panelinin başına '📊 Eksik özeti' (anlamı yok / ipucu eksik / tek anlamlı / eksik cümle; dokununca ilgili bölüme gider, bpGo). tests/bridge-summary.cjs
- v494: '🈳 Türkçe anlamı eksik' filtresinde de '✨ N kelimeyi Claude hazırlığına ekle' düğmesi (misQueue).
- v493: Eksik anlam kontrolünde yeni anlam kartta zaten varsa tekrar eklenmez (bildirim: ♻️); sözlük Kontrol filtresine '🈳 Türkçe anlamı eksik' eklendi. tests/sense-dup-notr.cjs
- v492: Uygula artık neden anlam gelmediğini söylüyor (AP: boş senses, tr/cümle boş, notu yok, Türkçe boş). senseNorm takma alan adları (turkish/meaning_tr/example…), jsonObjs sarmalayıcı nesne ve düz kayıtları da okur; sense-check isteminde tr/en boş olamaz + örnek. tests/ai-apply-diag.cjs
- v491: Tekrar kartında da resim/cümle eşleşmesi (kelime paneliyle aynı kural): anki.js pairField → ≥2 resim ve ≥2 cümle varsa (Anki notunda sayılar farklıysa; yerleşik şablonda her zaman) Resim alanına eşleşmiş blok konur, Cümle boşaltılır; fazla cümleler altta numaralı. Eşit sayıdaki Anki notları kendi şablonunda kalır. tests/card-pairs.cjs
- v490: Kelime panelinde resim/cümle eşleşmesi: resim sayısı ≠ cümle sayısı olsa da (≥2 cümle, ≥2 resim) ilk min(resim,cümle) cümle kendi resminin altında, fazla cümleler altta numaralı listelenir (eskiden hepsi alta düşüyordu). tests/pairs-extra.cjs
- v489: Anlam kartlarında cümle çevirisi: aiSenses artık her anlam için tr (sentence_tr) saklıyor; senseParts extr'i oradan/sentsOfW'dan/ilk anlam için w.extr'den alır; senseBackfill (conf().xtr489) eski çocuk kartları bir kez doldurur; cümleye dokununca çeviri açılır (🇹🇷 ikonu kalır). Eski AI kelimelerinde 2. anlamdan sonrası çevirisiz kalabilir. tests/sense-sent-tr.cjs
- v488: 'Son güncellenen' artık her içerik değişikliğini görür: aiApply/aiTagsOnly/aiAddSenses/aiFillSents/Gemini resim/editör kaydı/Bul-değiştir/LingQ anlam düzenleme w.amod=Date.now() yazar (eskiden sadece Anki senkronu ve resim). Satırda ✏️ + zaman.
- v487: Düzeltme: jsonObjs 'fill' kayıtlarını kabul etmiyordu (Eksik cümle kontrolü cevabı 'tamamlanmış kelime bulunamadı' diyordu). Test artık ayrıştırıcıdan geçiyor.
- v486: 'Eksik cümle kontrolü' (ai.js: sentGapList/sentGapPrompt/aiFillSents): çok anlamlı ama anlamdan az cümlesi olan kelimeleri bulur, Claude'a kopyalanacak istem üretir; cevap {word,fill:[{sense,sentence,sentence_tr,image_prompt}]} aynı Uygula kutusundan işlenir (Anki Cümle alanı, aiSenses, ex/extr, anlam çocuk kartları). tests/sent-gap.cjs
- v485: Tekrar ekranı ⋮ menüsü AnkiDroid gibi açılır liste (Yeniden yap, Bayrak ▸, Notu İşaretle/düzenle, Kartı Göm/Askıya Al, Notu Sil, Yazı tahtası); Seslendir/Deste ayarları/Kart bilgisi/Vadeyi ayarla/Unut üst çubukta yeni ⚙ çarkına taşındı; gerçek 'Yeniden yap' (revRedo). tests/rev-menu.cjs
- v484: Bayrak AnkiDroid gibi: kartın sol üst köşesinde renkli bayrak ikonu (eski 5px çizgi kalktı, kartı itmiyor); ⋮ menüsünde tek 'Bayrak' satırı, açılınca ikonlu liste (Bayrak Yok, Kırmızı…Mor). tests/flag-icon.cjs
- v483: Kart düzeni kuralı: ön yüz resim → resmin altında örnek cümle → kelime; arka yüz çeviriler. normFront() şablonu çalışma anında bu sıraya çevirir (cümle üstteyse indirir, yalnız arka yüzdeyse öne alır, tekrarı siler; senseSentBack açıksa dokunmaz). tests/card-order.cjs
- v482: ankiplus.js (yeni): Kart bilgisi, Vadeyi ayarla (revDueSheet), Unut, Sil, Beyaz tahta, klavye kısayolları, kardeş anlam kartı gömme (conf.buryRel, varsayılan açık), Özel çalışma (limit artır/ileri tekrar/unutulanlar: D.day.xn/xr/ah/fg), deste yeniden adlandır/sil, Bul ve değiştir. anki.js: newQuota/revDone/revDue. tests/ankiplus.cjs
- v481: Günlük tekrar sınırı 200 (tek seferlik geçiş conf.rv200, preset de 200). tests/day-reset.cjs
- v480: Günlük tekrar sınırı dil başına ayrı (D.day.rl, revDone); sayaç bir dilde azalınca diğeri etkilenmez, geri al düzeltir. tests/rev-quota-lang.cjs
- v478: Anlam kartı örnek cümlesi: cümle sayısı anlam sayısından az/eşitse sırayla eşlenir (eskiden tam eşleşme şartı vardı); Deste ayarları > c15 'örnek cümle arka yüzde' (conf.senseSentBack, BUILTIN_B). tests/sense-cards-anki.cjs
- v477: Anlam rozeti (.rsense) resmin sağ üst köşesinde yarı saydam rozet olarak üstüne biner (position:absolute), kartı aşağı itmez. tests/sense-chip-center.cjs düzen denetimi
- v476: Anlam başına kart artık Anki'den gelen notları da böler (senseParts: tr/en ' / ' ile ayrık anlamlar + sentsOfW cümleleri + imgs sırayla; çocuk kart yerleşik şablonla çizilir). Ayar satırı düzeni. tests/sense-cards-anki.cjs
- v475: Cevabı göster hızlandı (4x CPU: 389->137ms): nextCard sort yerine minBy, cevap açılırken aynı kart yeniden hesaplanmaz (rv.cc), kaydırma animasyonsuz ve flash'sız (body gizli -> scroll -> göster).
- v474: Anki tekrarında üst çubuk inceldi (48px), kart içeriği yukarı yaslı; cevap açılınca iframe içinde hr#answer en üste kayar (uzun arka yüz komple okunur). tests/rev-scroll-answer.cjs
- v473: Kart önizlemesi (editor.js) ve showCard artık resimleri küçültmez (nofit, yalnız study fc large hariç); Eksik anlam kontrolü listesi 2 anlamlı sık kelimeleri (fqRank<=8000) de yakalar; senseSync sonradan eklenen anlamlar için yeni anlam kartı üretir. tests/sense-check-preview.cjs
- v472: Tek seferlik sıfırlama (conf.rst471): günlük yeni kart 20 (preset de 20), bugünün sayaçları (D.day n/r/nl) sıfırlanır; revlog ve kart ilerlemeleri korunur. tests/day-reset.cjs
- v471: Anki tekrarında resimsiz kartlar dikey ortalanır (iframe body.noimg); anlam kartında 'Anlam n/N · kelime ›' rozeti, dokununca kelimenin tüm anlamlarının paneli (card()) açılır. tests/sense-chip-center.cjs
- v470: 'Anlam başına kart' (Deste ayarları > c14, conf.senseCards, varsayılan kapalı): çok anlamlı kelime (aiSenses + ' / ' ayrılmış tr/en + imgs[i]) çocuk kayıtlara `key#n` (of=parent, sn=n) bölünür, ilerleme kopyalanır; Biliyorum yalnız o anlamı bitirir; senseRoll parent seviyesini min anlam seviyesine çeker. tests/sense-cards.cjs
- v469: Anki tekrarında kart resimleri dokununca küçülmez (iframe fit() kapalı, NOFIT); üst sayaçlar 22->16px; vadesi gelen tekrar kartları kullanım sıklığına göre (conf.revFreq=false ile eski rastgele). tests/rev-freq-nofit.cjs
- v468: Anki modunda kart kendiliğinden bitmez/askıya alınmaz: seviye 1-4 arası Anki mekanizmasıyla döner; sadece Biliyorum askıya alır. Sülük kart artık yalnızca etiketlenir (otomatik askıya alma kapatıldı). tests/no-auto-finish.cjs
- v467: Tekrar girişi kartları simetrik: aynı kalıp (ikon+başlık, açıklama, 4'lü istatistik kutuları: Yeni/Öğrenme/Tekrar/Toplam ve Seviye 1-4), eşit genişlik/yükseklik (.rc-grid). tests/rev-chooser.cjs simetri denetimi
- v466: Anki modu desteleri: her dil için tek deste (İngilizce, Almanca…; altında Anki alt desteleri/Kendi kelimelerim). Günlük yeni kart sınırı dil başına (D.day.nl[lg], newQuota). Yeni kart sırası derlem sıklığına göre (fqRank; freq-*.txt, yüklenmediyse eski sıra), 15 tek:5 öbek karışımı korunur. cardReady(): anlam+ipucu(prepared)+örnek yoksa yeni kuyruğa girmez (Anki'den gelenler hariç). newMinLv varsayılanı 1 (c.nm1 göçü). tests/ad-quota-freq.cjs; anki-review/ankidroid-deck/lang-theme/new-queue-importance güncellendi
- v465: Tekrar sekmesine basınca iki seçenek: Anki modu (AnkiDroid deste ekranı, window._adIn) ve LingQ modu (Çalışma modları, studyDeckOpen). revChooser/revPickAnki/revPickLingq ankidroid.js'te; draw() tab!=='rev' iken _adIn sıfırlar. tests/rev-chooser.cjs
- v464: Performans: her save() sonrası tüm D'yi IndexedDB'ye yazmak (15k kelimede ~280ms) ve 3sn sonra başlayan lxWarm (dall/dup/pend/sck tek seferde ~290ms) menüleri donduruyordu. Artık yazma 1.2sn sessizlikten sonra ve parmak ekrandayken değil (window.__lt), pagehide/visibilitychange'de hemen; lxWarm işleri tek tek idle'da ve dokunma yokken. AnkiDroid ekranında açık klasör/son deste D yerine localStorage (lexora-ad-*) -> DV bozulmaz. tests/save-idle.cjs
- v463: Tekrar sekmesi AnkiDroid deste ekranının birebir kopyası (yeni ankidroid.js: mavi çubuk, deste ağacı + sayaçlar, ☰ çekmece, ⋮ menü, + ekle, alt 'bugün çalışıldı' satırı). Görünüm D.adUi ile 'Görünümü özelleştir' menüsünden değişir (renk, başlık, deste adı boyutu, açma/kapama). Eski sayfa revLegacy() (Deste ayarları / Çalışma modları). Cevap sonrası seviye değişince '📶 kelime · seviye 2 → 3' bildirimi. Desteler uygulama diline göre süzülür. tests/ankidroid-deck.cjs; anki-sync, lang-theme, new-queue-importance güncellendi. Not: audio-sync, button-audit, export-nogem, feed-paste-fallback, home-navigation, icon-system, lib-continue, pen-line, russian-pilot, text-player-standard, v397-fixes, video-translation-controls, youtube-import v462'de de kırık (ağ/eski)
- v462: Tekrar ekranının en üstüne 'Anki ile çalışmaya başla' (.anki-start) düğmesi; çalışma ekranı AnkiDroid düzeni: üstte geri · sayaçlar (açık kart türü altı çizili) · geri al · ⋮ (Seslendir/Deste ayarları menüde), altta büyük mavi 'Cevabı göster'; 5 düğme (Biliyorum = askıya al + bilinen, geri alınabilir). tests/anki-review.cjs
- v461: Kalınlık ayarı yalnızca #txt'e bağlıydı; video modları kendi kalınlığını (650/700) kullanıyordu. Artık normal=400, kalın=650 tüm modlarda (kaydırma/sayfa/cümle, okuma sayfa/cümle). tests/mode-consistency.cjs: 12 yazı tipi x boyut/satır/kalınlık 5 modda aynı mı
- v460: Kaydırma/sayfa modu başlığı cümle moduyla aynı yapıya bağlandı: solda süre (dokun: geçen/kalan, cümleyle güncellenir), sağda çeviri · anlam · YouTube. Eski !important space-between kuralı yüzünden v453 düzeni hiç uygulanmıyordu. tests/mode-head.cjs süre/sıra denetimi
- v459: Okuma sekmesinde Yazı tipi | Okuma yan yana iki düğme (.rp-seg), seçilen altta açılır (varsayılan Okuma, window.rpOpen). Boyut kaydırıcıları/+- menüyü yeniden çizmeden yerinde güncellenir (rpQuick/rpSync) -> takılma yok. tests/list-gloss-size.cjs
- v458: Yazı tipi bölümüne iki bağımsız boyut: kelime listesi (readerPrefs.listSize -> --list-size, boş=metne bağlı otomatik) ve kelime altı anlam (glSize -> --gl-scale, varsayılan %40). Her ikisinde 'Otomatik/Varsayılan' sıfırlama. tests/list-gloss-size.cjs
- v457: Okuma sekmesi iki açılır bölüm (tek seferde biri açık, window.rpOpen): 'Yazı tipi' (önce kalınlık/boyut/satır aralığı, sonra yazı tipleri) ve 'Okuma' (mod + diğer seçenekler). Uzun aşağı kaydırma yok. tests/prefs-lesson-tab.cjs güncellendi
- v456: Okuma görünümü sheet: sekmeler Tema/Okuma/Çalış/Ders ayarları. Yazı tipi/kalınlık/boyut/satır aralığı Okuma sekmesinin en üstüne taşındı (eski 'font' sekmesi Okuma'ya düşer). 'Diğer ders işlemleri' açılır kutusu kalktı; içeriği (kursa taşı, çevirileri getir, video ile izle) yeni 'Ders ayarları' sekmesinde; ileride buraya ders ayarları eklenecek. tests/prefs-lesson-tab.cjs
- v455: Yazı boyutu (--reader-size) cümle modunda çeviri satırını ve kelime listesini (ad, anlam, seviye yuvarlağı) da ölçekler; düğmeler sabit. tests/font-scale.cjs
- v454: Cümle modu (video+okuma) kelime listesi: seviye yuvarlağına dokununca küçük seviye paneli (lvPicker: 1-4, ✓ Biliyorum, Sözlük, Yok say; geri al çubuğu), kelime adına dokununca sözlük kartı. tests/lv-picker.cjs
- v453: Kaydırma/sayfa modu üst satırı cümle moduyla aynı sıra (çeviri, anlam, en sağda küçük YouTube; büyük YouTube kutusu yok). Mod menüsü (#vmm) veya sheet açıkken takip kalemi gizlenir. tests/mode-head.cjs
- v452: Cümle modu üst satırında YouTube simgesi en sağda; okuyucu cümle modunda tekrar eden 'Cümle n / m' kaldırıldı (butonlar sağda). Düzen en/de/ru için test edilir (sent-head-row).
- v451: Cümle modu üst düğmeler karışması düzeltildi: (1) çeviri 'on' durumu '.vsb button:first-child'a yazılıyordu, YouTube düğmesi araya girince ona yazılıyordu -> .vl-trbtn; (2) #vsent onclick başlık/düğmelere basınca çeviri satırını gizliyordu -> başlık ve butonlar yok sayılır. YouTube düğmesi gerçek logo (kırmızı kutu+beyaz üçgen). tests/sent-head-row.cjs her düğmeyi ayrı sınar
- v450: Video cümle modu üst satırı tek satır: solda süre (.vl-time, dokununca geçen/kalan süre, D.vlRem), sağda küçük YouTube simgesi + çeviri + Tekrar + anlam. Cümle numarası kaldırıldı (üstte zaten yazıyor). tests/sent-head-row.cjs
- v449: Takip kalemi (#vlpen2) kalınlığı 4px -> 3px.
- v448: 'Kaldığın yer' bildirimi alttaki toast yerine videonun üstünde 3 sn'lik etiket (.vl-resume). tests/resume-chip.cjs
- v447: Kalem (#vlpen2) ders dışına çıkınca/oynatma durunca gizlenir (ana ekranda asılı kalıyordu). pen-follow testi buna da bakar.
- v446: Kelime takip çizgisi artık satır boyunca kesintisiz kayan tek kalem (#vlpen2, library.js pen2Show): sarı->turuncu->mavi baş, boşluklarda zıplamaz, satır sonunda yeni satıra geçer. Kelime başı .vl-flow kullanılmıyor. tests/pen-follow.cjs
- v445: Cümle modunda (okuyucu + video) pembe/özel ad kelimeler de alt listede satır olur: 'ad' rozeti, anlam, Yok say düğmesi (s=3); isme basınca sözlük kartı. tests/sent-pink.cjs
- v444: Kelime takip çizgisi (.vl-flow) ::after ile: 4px, kelimenin iki yanından 7px taşar, en az 2.4em; kısa kelimelerde de belirgin. tests/word-follow.cjs
- v443: 'YouTube'da nerede kaldın?' sorusu yalnız YouTube iframe ile çalan derslerde (yt && !au) çıkar; kendi sesiyle/ses dosyasıyla çalan derslerde çıkmaz (stats.js visibilitychange + extListenEnd). tests/yt-resume-ask.cjs
- v442: Tür uyumsuzluğu denetimi (ai.js posAuditList/posAuditRun): anlam fiil gibi (yönetir/yönetmek) ama kelime örnekte isim kullanımında (the pilots) → eksik-anlam kontrolüne w.posq + w.sckCtx ile eklenir, prompt'a 'SEEN AS' bağlamı girer. Ayarlar > Claude ile hazırla > Eksik anlam kontrolü > 🧭 tara. tests/pos-audit.cjs
- v441: Video cümle modu: mavi + artık kelimeyi doğrudan ekler (vlAddWord: s=1/lv1, gösterilen kısa anlam + örnek cümle, prep=1 → 'Claude ile hazırla' listesi, Geri al çubuğu); kelime adına dokunmak sözlüğü açar. tests/vl-add-word.cjs
- v440: Simetri: 'Kaldığın yerden devam et' kartı ve ders/kurs satırlarında (.hcont, .lrow2) sol görsel kartın tüm yüksekliğini dolduruyor (align-items:stretch), metin dikey ortalı, kurs adı 1 satır/başlık 3 satır sınırlı. tests/card-symmetry.cjs
- v439: Cümle modları (video + okuma): sol zaman/sayaç, sağ çeviri-Tekrar-sözlük düğmeleri aynı satırda (.vl-sentence-head > .vsb). Sözlük hapı (Kapalı/Sarı/Mavi/Mavi+Sarı) her durumda okunur: açık zemin + koyu yazı, durum rengi çerçeve. #v .vsb button.on beyaz yazı kuralı ezildi. tests/sentence-head.cjs
- v438: v437 regresyonu: pur/ign satırlarının display:flex!important kuralı filtre gizlemesini eziyordu; [hidden] istisnası eklendi.
- v437: Ders kelimeleri paneli: Özel ad/Yok sayılan satırlarında kelimenin geçtiği cümle (vurgulu) + anlam; '🔎 Kursta ara' ile kelime kursun tüm derslerinde aranır, sonuca dokununca ders açılır. lwSnip, lwFindHtml. tests/lw-context.cjs
- v436: Video/cümle modunda çeviri-Tekrar-sözlük düğme satırı (.vsb) cümlenin üstüne alındı (diğer modlarla aynı); çeviri cümlenin hemen altında. library.js vlSentence kutusu
- v435: Özel ad (pembe, otomatik öneri) 'Yok say' ile onaylanınca pembe kalkıyor (tokHtml: pn && D.words s===3 → yalın s3). tests/roman-numeral.cjs
- v434: Roma rakamı ayrımı (lxRoman in lingq.js): 'CHAPTER I', 'Act IV', tek başına 'II.' kelime sayılmaz (tıklanmaz, listeye girmez); cümle içindeki 'I' (ben) kelime olarak kalır. tests/roman-numeral.cjs
- v433: Ders kelimeleri paneli: filtre dışı satırlar gizlenmiyordu ([hidden] display:flex ile eziliyordu), mavi kelimeler 'Özel ad/gereksiz' filtresinde görünüyordu. CSS düzeltildi; toplu düğmede 'Mor' sözü kaldırıldı. tests/lib-view-menu.cjs
- v432: Sıralama gerçekten görünür: 'Tümü' görünümü artık sıralı düz liste (türe göre raflar değil), 60'ar kurs sayfalama (takılma), sıralama düğmesi etiketli (A–Z/Seviye/...), yalnız sıralanabilir görünümlerde. libLimit, LIBSORTNAME. tests/lib-sort.cjs
- v431: Kütüphane sıralama sayfası düzeltildi: ✓ artık satırın sağında (eskiden altına düşüp kartı şişiriyordu), sola hizalı başlık, kaydırılabilir sayfa. tests/lib-sort.cjs
- v430: Kütüphane arama kutusu modernleştirildi: tek parça ince pill (46px), iç kutu/çift çerçeve yok, focus halkası kapsayıcıda, özel ✕ temizle düğmesi (libClearQ). tests/lib-view-menu.cjs
- v429: Kütüphane: "Kaldığın yerden devam et" artık arama + Görünüm çubuğunun altında (libBody dönüşü chips+cont+body).
- v427: Ana sayfada "Kategoriler" bölümü: iki sütunlu alçak kapak kartları (en çok kurslu 8 kategori, lxHomeCats/libCatOpen in library.js), dokununca kategoriler görünümü; "Tümünü gör" tüm kategorileri açar. tests/home-categories.cjs
- v426: Ana ekran sadeleştirme 1: Drive/yedek uyarı kutuları (backupNag/syncNag) ana sayfadan kaldırıldı (library.js libScreen); işlevler duruyor, Yedek ekranında durum görünür. Bildirim paneli yapılmadı (gerek yok).
- v425: Pilot isteğiyle Günün Kelime Paketi kaldırıldı (dailylq.js, ana sayfa kartı, paket listesi/çalışma akışı, CSS, tests/daily-lq.cjs); Günün kelimesi (wotd) kaldı. Eski D.bk ayarı home render'da silinir. Tekrar çalışması Anki tekrar kısmında yapılacak.
- v424: v423'teki anki.js sözdizimi hatasını (geri alma kalıntısı) düzeltti; Anki ekranı yeniden çalışıyor.
- v423: Bilgi Kartları / günün kelimeleri özelliği Pilot'un isteğiyle tamamen geri alındı (cards.js, ana sayfa kartı, Anki ekranı kancaları, CSS, test). Mevcut Günün Kelime Paketi (rv.seq) ve Anki ekranı olduğu gibi kaldı; ileride yalnız oradaki çalışma konuşulacak.
- v422: Günün kelimeleri Anki ekranı: ince üst çubuk (geri, sayaç, ⚙, ⋮; bkTop) ve altta seviye çubuğu (yoksay, 1-4 = Anki Tekrar/Zor/İyi/Kolay, ✓ biliyorum; bkBar). Yalnız rv.bk için.
- v421: Günün kelimeleri = tam Anki çalışma ekranı (rv.bk=1). cards.js yalnız ana sayfa kartı + ayarlar + bkFilter/bkExtra (cardHtml'de ön/geri alan süzme: Terim, Kaynak Metin, Çeviri, Resim, Etiketler, Not). Eski kendi kart arayüzü kaldırıldı. Anki ekranı üst çubuğuna ⚙ Görünüm düğmesi.
- v420: Günün kelimeleri artık Anki kuyruğu (counts/nextCard, limitler ve sıra Anki ayarlarından); ayarlarda Görünüm: Bilgi Kartı | Anki (Anki = startRev('@L:lang')); ana sayfa kartında ⚙ ayar düğmesi; D.bk.day/n/shuf kaldırıldı.
- v419: Bilgi Kartları cevapları Anki zamanlayıcısına işler (1 Tekrar, 2 Zor, 3 İyi, 4 Kolay, ✓ bilinen; revlog + günlük sayaç); sağa kaydırma = İyi.
- v418: Bilgi Kartları — ön yüz yalnız terim + örnek cümle (anlam yeri boş), dokununca resim + anlam + tür açılır; D.bk varsayılanları v3.
- v417: Bilgi Kartları — kart içeriği kutudan taşmıyor, seviye çubuğu altta sabit, tek kalan 3. resim ortalı.
- v416: Bilgi Kartları tek yüzlü Anki düzeni — günün kelimeleri kartı doğrudan çalışmayı açar (resim, ses, anlam, cümle, tür, seviye çubuğu: yoksay/1-4/✓); ayarlar dişliden.
- v415: Bilgi Kartları — ana sayfada günün kelimeleri kartı, ayar sayfası (ön/geri anahtarları, Resim, sabit Çalış), sade çalışma sayfası (cümle+çeviri, resim büyütme, kaydırarak yanıt). cards.js, tests/bilgi-kartlari.cjs
- v408 (claude): 'Claude ile hazırla' batch size options now include 250 and 500; `pendingWords(l)` is sorted by real corpus frequency (`fqRank`, most frequent first) once freq-<l>.txt is loaded (`bridgePanel` triggers `fqLoad`, bumps `DV`, redraws once). Test: tests/bridge-freq-order.cjs. No data migration.
- v406 (claude): Dictionary toolbar: the inline chip row is gone; `dfBar()` shows a filter button (badge = active filter count) that opens a bottom sheet (`dfSheet`, draft state `dfDr`, Uygula / İptal et / Tümünü temizle) and a sort button that opens a dropdown (`dfMenu`, checkmark on current). Same criteria and same `D.df` fields (lv, img, src, chk, sort) — only the UI moved; active filters appear as removable chips (`.dact`, `dfClear`). `dfSort()` is no longer used by the UI. CSS appended to lexora-theme.css (`.dtool .dtb .dfx-*`). Tests: tests/dict-filter-sheet.cjs, tests/dict-freq-sort.cjs. No data migration.
- v405 (claude): Dictionary sort '📊 Kullanım sıklığı' now uses real corpus frequency (python `wordfreq`, top 100k words per language as rank lists freq-en/de/ru.txt, lazy-fetched by `fqLoad(l)`, not in SW CORE; `fqRank(l,w)` = rank, phrases use rarest part, leading 'to'/German article stripped). Unknown words go last, ordered by the old Siklik tag (`fqOf`) then A–Z; rows show '📊 #rank'. Test: tests/dict-freq-sort.cjs. No data migration. Regenerate lists with wordfreq if ever needed.
- v252 (claude): Eşleştir picture captions (.mcap) also shrink-to-fit, no mid-word breaks.
- v251 (claude): Eşleştir: long words shrink to fit (`mFit`, `.mtx`, no mid-word breaks); 🇹🇷/🇬🇧 button in match header (`mLang()`) swaps meaning tiles to Turkish or English meaning mid-round (`q.pick`).
- v250 (claude): Eşleştir: picture tiles carry the word as a caption (`.mcap`) in Resim↔Anlam mode; word tiles (`.kw`) and meaning tiles (`.km`) get different backgrounds; ⛶ button (`mFull()`, `so().mfull`) makes the grid a fixed full-screen overlay (`body.match-full`).
- v229 (claude): weblesson.js = 'Web sayfasından ders ekle' card (Ekle → Metin): fetch direct, else allorigins/corsproxy/jina, Mozilla Readability (lib/Readability.js) + own junk filters, charset-aware decode, en/de/ru/tr detection, editable preview, saves lesson with src:'web', wu:<url>. Add-screen tabs now really hide cards (root children were never classified in lxEnhanceAdd). Empty 'Kaydet ve oku' shows a toast. Tests: tests/web-import.cjs, tests/button-audit.cjs (236 buttons clicked, no JS errors).
- v131: review swipes (↑Tekrar ←Zor →İyi ↓Kolay via iframe postMessage `kswipe`); per-sense image gaps (`imgGaps`, `needsPic`, `w.rd` 🎨 redraw flag) drive the Resimsiz filter + Gemini export; `aiAddSenses` / `senseCheckList` = 'Eksik anlam kontrolü' (`w.sck`) in the Claude panel;
- v130: Tekrar screen shows only İngilizce / Almanca rows (no sub-decks);
- v129: Anki review-history (.apkg revlog) import; v128: re-import takes newer Anki progress; v127: dictionary row shows weakest sense; v126: A–Z rail follows header height

## Notes for other agents
- Dictionary: `wWeakI/wThumb/wMean` pick the weakest sense for the row image/meaning; `picGood(w)` = real Gemini picture (tag contains `Guncel` or `Kaynak::Gemini`); `#azbar` positioned by `azPos()`.
- Tekrar screen groups decks by language through pseudo decks `@L:en`, `@L:de`, `@L:all` (`dkParse`, `cards(deck,incl)`).
- Suspended cards (`w.susp`) are hidden only from Anki review, not from dictionary/study modes.
- v132: applied Gemini's Lexora redesign package (lexora-theme.css, home.js dashboard, v2 icons, manifest theme #0b1f3a). home.js fixed to use bare `typeof D` (D is a `let`, not on window), `speak()` and language-specific `counts('@L:'+l)`.
- v133: home hides duplicate #brandbar when .lx-dash present; review answer buttons show swipe arrows (↑ Tekrar, ← Zor, → İyi, ↓ Kolay).
- v137: sync.js = Google Drive (appDataFolder) sync with 3-way merge (words sharded w-0..63, rest, revlog union, images i-<key>); base state in IDB kelime-data kv key 'sync'; client id in localStorage lexora-gclient. Device-only keys excluded in SKIP_REST.
- v138: importPack accepts lessons with sents:[[text,tr],...] (tr mapped to sentence index via packTrs). Pack made in LingQ tab from /api/v3/<l>/lessons/<id>/sentences/ (flat list with tr translations).
- v141: sync resilient: fetch retries, per-shard apply + checkpoint (dataPut then kvPut base) so interrupted syncs resume; wake lock during manual sync.
- v147: Günün kelimesi opens the real review screen for that single word (revOne in anki.js, tiny hook at top of lxOpenDailyWord in home.js): reveal, Tekrar/Zor/İyi/Kolay, schedule+level update, back to home.

- v148 (Claude): Codex's home/library changes were pushed under the same v147 label, so SW cache was not refreshed; bumped to v148. Codex: always take highest version on main +1.

- v149 (Claude): "Claude ile hazırla" count explained: prepAll option was ON so words with meaning but no hint/star are queued (6186 en). Panel now shows breakdown.

- v150 (Claude): aiTagsOnly + bridgeApply {tagsonly:true}: adds star/pos/hint to words that already have meanings, without touching tr/ex.

- v152 (Claude): sync: texts/courses now UNION-merged on conflict (before, first-sync conflict let one device overwrite the other lesson list, so imported lessons vanished); global progress bar #syncbar so sync progress/result survives screen changes; pressing Sync while busy no longer errors.

- v157 (Claude): library.js: new libBody() with tabs (Ana/Kurslar/Son eklenen/Video/Okuma/Listeler), course kind grouping, search. Touches only the part of libScreen after backupNag; home.js wrapper unchanged.

- v158 (Claude): importPack honors lesson.done (LingQ percentCompleted>=100).

- v161 (Claude): word highlight palette (blue new, amber levels, readable text) + .chips2/#libq spacing; appended at end of lexora-theme.css.

- v164 (Claude): lesson tags (t.tg), lesson order (t.so, course.sort), course order (c.ord), tag tab, manual up/down; pack lessons accept tags/by/lvl/done; sync union prefers newer .mt.

- v165 (Claude): dedupeLib() in ensureCourses merges same-name courses and same-name lessons (lowest id wins, keeps done/progress); tombstones D.gone synced (union) so deletions/dedupes do not come back from the other device.

- v166 (Claude): course screen default = auto: natural number order, "Kaldığın ders" on top, then "Sıradakiler", finished lessons collapsed at bottom. Sort menu has Otomatik option; manual edit freezes current order first.
- v167: header EN/DE chips (replaces select), Ekle/Video use global language, Yedek hero shows 'Son eşitleme' + 'Son yedek', duplicate sync status removed.
- v168: sync order: lessons/settings (rest) before words; auto-resume after error on app focus (20s).
- v172: sync: lessons stored as one Drive file per lesson (L-<id>) instead of 16MB 'rest' (phone could not download); rest no longer carries texts. test t126.
- v175: sync applies rest ops (courses/settings) right after the rest step, not at the very end (phone never got courses because images stage failed first).

- v177 (claude): .done{visibility:hidden} (quiz) tamamlanmis kurs kartini gizliyordu -> .grid .done ile sinirlandi.

- v178 (claude): sync.js kelime catismasi: iki taraf da degisince kaybeden tarafin hint/tr/en/ex/pos/ar/note/img alanlari kazananda bossa korunur (ipuclari her esitlemede siliniyordu). Test: /root/scr/t127.

- v180 (claude): hints.json (2610 hazir ipucu) + ai.js healHints(): acilista ipucu eksik kelimeleri otomatik tamamlar (sync/eski surum silse de geri gelir). Yeni ipuclari gerekirse hints.json e eklenmeli.

- v199 (claude): sense cap 3 -> 4: cardPrompt "usually 1-4", aiSenses/aiImage slice(0,4) (2x2 via .pgrid), Eksik anlam kontrolü adds up to 3 new senses (single-sense cards reach 4). Existing cards untouched.

- v200 (claude): ai.js: ⚡ Otomatik hazırla button in the prepare panel (bridgeAuto): loops pendingWords in batches of 8 via aiRaw (Claude ckey or Gemini key), applies with new bridgeCore (bridgeApply refactored onto it, same behavior), stop button, wake lock, stops on API error / 2 empty batches.

- v209 (claude): UI audit: stats/Yedek hero text readable (.hero .goalrow, .lx-bak-hero), Tekrar deck rows labelled Yeni/Öğrenme/Tekrar + 🎯 Çalış, plainer deck-settings summary, header language chip shows number only, browser row no longer repeats Yeni · yeni.

- v210 (claude): lingqcsv.js: LingQ CSV import now also RAISES levels of existing words (incl. picture cards) to the higher LingQ level (known=5, never lowers; ignored untouched) and reports it. German CSV (13796 rows) tested.

## v230 (Claude)
- themes.js: theme sheet (system/light/dark/oled/paper/forest) + accent colours (default/blue/gold/violet/rose); keys lexora-theme, lexora-accent. Both header and home 🌓 buttons open it (cycleTheme kept as fallback).
- Default accent contrast fixed (light #0d7e80, dark button text --on-ac).
- Language following: Tekrar (deckRows), card browser, Anki stats now filter by current language; setAppLang resets ast.deck.
- Add > Dosya: drag-drop zone (.lx-drop) with format chips; web card note collapsed.
- Tests: tests/lang-theme.cjs added; web-import and button-audit re-run OK.
- Not verified: live Pages deploy, real websites, real YouTube import.

## v231 (Claude)
- Bottom nav is now a floating pill, icon-only: Ana sayfa (goHome), Kurslar (goCourses -> libView 'courses'), + (lxOpenCreate sheet in shell.js), Sözlük, Tekrar. Yedek left the nav; reachable from the + sheet and `go('bak')`.
- icons.js: shared line-icon set (`lxIcon(name)`) + MutationObserver that swaps UI emoji (🔊🃏🎬📄📝…) inside buttons/headings for SVG. Skips lesson/word content. One speaker icon everywhere.
- Add screen = Linko-style source chooser (segments own/stream/vocab, rows -> `lxOpenAddSrc(src)`; cards tagged `data-add-src`). `lxSetAddTab('video'|'text'|'file'|'vocab')` still works and maps to yt/paste/file/anki. Old `.lx-add-tab` bar is gone; tests updated.
- Note: `.lx-hero` is the HOME card class; the add hero is `.lx-addhero`.

## v232 (Claude)
- Dictionary: speaker/level badges use SVG icons; tapping the level badge (`.lvc`) opens `lxLevelPick` (levels 1-4, known ✓, ignore) using `setLevel`. icons.js no longer skips `.drow` (only `.di>b`, `.di>span`).
- Review: 5th button "Biliyorum" (`answer(5)`): scheduled as Easy (ease 4), sets `w.s=2` (leaves the review queue), revlog gets `e:4, kn:1`. Anki export is unchanged: revlog ease stays 1-4, cards still exported with their schedule.
- tests/dict-review.cjs added.

## v233 (Claude)
- Home vs Kurslar are now different pages: dashboard (`.lx-dash`), goal and resume card only when `libView==='home'`; home body = recent lessons only. Kurslar (`libView!=='home'`) = pill search field (`.lib-search`), filter chips (`.lib-chips`: Tümü/Video/Okuma/Listeler/Kategoriler/Son eklenen/Etiketler) and shelves per course kind. Edit mode (D.libEdit) still uses the old list. Duplicate `.dgoal` hidden under `.lx-dash`.
- Scheduler check: anki.js already has Anki v3 SM-2 and FSRS-6 (same formulas as Anki 25). Sync with Anki is still file based (.apkg export with schedule / import).

## v234 (Claude)
- Export screen is now "Anki ile eşitle" (exporter.js `exportPanel`): step 1 app -> Anki (.apkg with schedule+revlog), step 2 Anki -> app (existing `apkg` import, which keeps the schedule with more reps and merges revlog). `D.ankiSync={outAt,inAt}` stamps last syncs. `apkg` is wrapped on window load to set `inAt`.
- tests/anki-sync.cjs added.

## v235 (Claude)
- Home top bar compacted: small logo left, language / theme / settings on one row (tagline hidden, header icons are SVG). CSS overrides at the end of lexora-theme.css (`.lx-dash .lx-header-*`).
- Çalış (study-focus) now keeps the bottom nav visible; `body.study-focus main` height subtracts the nav. shell.js re-applies `study-card-mode` after each draw because `mode` flips read->fc inside the first draw.

## v236 (Claude)
- Settings screen (`settingsScreen` in ai.js) is now a grouped hub: Genel (language segment, theme sheet, daily coin goal `D.cgoal`), Çalışma (deck options, card browser, Anki stats), Veri (backup, Anki sync), Yapay zekâ (existing Claude/Gemini/YouTube detail panels), Ses ve okuma, Hakkında. Rows reuse `.lx-crow` + `.lx-setrow`.
- Real gear icon (old one looked like a sun); the brandbar theme button uses the palette icon.

## v237 (Claude)
- Study header: "Çalış" title + icon removed; pill "← Geri" + deck label (`.study-back`, `.study-deck`).
- Öğren question types are Quizlet-style checkboxes (Seçmeli / Yazma) -> `so().learnType` mc|wr|both. Default is now `mc` (no surprise written questions); Ayarlar hub has a switch for it. Kart mode never asks typed answers.
- Lesson covers (`queueLessonCovers` in ai.js): `pageLessonCover(x)` first tries the web page's og:image (`x.coverUrl`, set in weblesson.js), then a Wikipedia topic thumbnail (lesson title, then top words), then Gemini if a key is set. `coverSrc` = page|wiki|gemini. No keys needed for page/wiki.
- tests/lesson-cover.cjs added; study-focus/match-space tests updated to the v235+ UI.

## v238 (Claude)
- Fixed `.lib-search` alignment (input had margin-bottom/padding from a global rule).
- Existing lessons without covers: `backfillCovers(all,limit)` in ai.js (page/Wikipedia only, never Gemini). Runs automatically ~3s after load for the first lesson of up to 8 courses with no cover; `coverTry` timestamp suppresses retries for 7 days. Ayarlar > Veri has "Eksik ders kapaklarını tamamla" for all lessons.

## v239 (Claude)
- Study header button is now an icon-only exit (✕, `.study-back`). New "‹ Geri" in the Kart action bar goes to the previous card (`prevCard()`, `.study-prev`, disabled at card 1).

## v240 (Claude)
- "Otomatik hazırla" (ai.js bridgeAuto/bridgeCopy): D.prepAll now defaults ON (`prepAllOn()`); words that already have a meaning get a tags-only prompt (`tagsPrompt`, `tagsonly:true` -> `aiTagsOnly`) so meanings/examples are never overwritten; words that fail twice get `ptry` and drop out of the queue. Errors now toast.
- Hint rendering: `hintFmt()` (anki.js) unescapes only `<b>` so cards no longer show literal `<b>…</b>`.
- Eşleştir: `shortDef(w)` short meanings, unique pairs, compact 4x3 grid; `so().picPair` ('def'|'word') chooses picture↔meaning or picture↔word.
- tests/auto-prepare.cjs added.

## v241 (Claude)
- Header subtitle under "lexora" now names the current tab (`lxTabTitle()` in index.html): Ana sayfa / Kütüphane / Sözlük / Tekrar / Ekle / Ayarlar / Playlist ...
- `.dsay` (dictionary speaker) had a hardcoded light background; now theme-aware.
- Library speed: `lessonStats` cached per lesson (WeakMap keyed on DV + text length), `cards()` memoized (`cardsRaw`), home counts / daily word / backupNag / russianHomePatch memoized with `memo()` (invalidated by `save()` -> DV++). Synthetic 33k words/480 lessons: home 100ms -> ~12ms.
- New playlist.js: `D.playlist={ids,i,rep,rate}`, positions in localStorage `lexora-plpos`. A body-level `#plhost` holds the YouTube iframe (full in Library > Playlist, mini bar above nav elsewhere, stashed off-screen in study). Add via `♪` on video lessons in a course or "Videoları playlist'e ekle". Only YouTube lessons have original audio.
- tests/playlist.cjs added (fake YT.Player).

## v242 (Claude)
- Playlist is easier to reach: headphones button in the home header, a "Playlist" card on Library home, and "♪ Playlist" is the 2nd chip in Library.
- Navigation speed: dictionary's dedupe banner + "Claude ile hazırla" panel render after first paint (`#dxtra`); `lxWarm()` (library.js) pre-computes lessonStats, dictAll, dupGroups, pendingWords, senseCheckList when idle (every 3s if DV changed). Cold nav on synthetic 33k words: lib 95->26ms, dict 165->49ms.

## v243 (Claude)
- Text-lesson "read" (page) mode is now book-like: `readPaged()` in library.js measures sentences into the real `#txt` box (`rdMeasure`/`rdLayout`, cached in `LAY` per width/height/font/translation) so each page fits the screen without scrolling (`body.rdpagemode`). Progress is kept as char offset `x.po`; `x.pg` stays the legacy PGW page index (derived via `pageOfPos`) so library progress/AI chat/sentence mode are unchanged. `D.rdLegacyPages=true` restores the old scrolling pages. Scroll mode is untouched.
- tests/book-pages.cjs added. Pre-existing stale tests (not from this change): home-navigation, russian-pilot, youtube-import.

## v244 (Claude)
- Paged reader: separator bug fixed (hidden translation div replaced the space -> "dresses.The"). "Sayfayı tamamla" button removed in paged mode: ▶ turns the page and (D.rdAutoKnown!==false) marks blue words known with a "Geri al" toast (`rdMarkPage`/`rdUndoKnown`); last page's ▶ becomes "Bitir ✓" (blueKnown(true)). Toggle in reader prefs > Okuma. Legacy `D.rdLegacyPages` page mode unchanged.
- index.html: service worker `controllerchange` shows "Yeni sürüm hazır — yenilemek için dokun" (old JS stays loaded until reload).
- playlist.js rewritten: rows have one ⋯ menu (`plRowMenu`), player has 5s back, ⋯ options sheet (loop/speed/sleep timer/engine), `p.eng` 'yt'|'tts'. TTS engine ("Ekran kapalı"): lesson text -> Gemini TTS (model auto-picked via models list, cached in aiCfg().tts), chunks ~900 chars, WAV blobs cached in IndexedDB `lexora-audio`, played via <audio> + Media Session so it keeps playing with the screen off. YouTube iframe cannot (YouTube blocks it). UNTESTED with real Gemini key/phone (tests use mocked fetch).

## v245 (Claude)
- Playlists are per language: `D.playlists[lang]` (old global `D.playlist` is migrated once by each lesson's language, left in place). `plCfg()` returns the current language's list. Switching language stops playback.
- "YouTube uygulamasında aç (Premium)": `plYtApp()` opens `youtube.com/watch_videos?video_ids=…` (max 50, from current item) so the YouTube app plays it with Premium background play. Button in the player, options sheet and the Playlist page.

## v246 (Claude)
- Playlist player simplified (no pill rows; all options live in the ⋯ sheet). Slot height under the player is now capped and 0 when the host is hidden (fixes blank gap after opening/closing a video lesson); `study-focus` stash only applies on the study tab. Compact "YouTube uygulamasında dinle" row on the Playlist page.

## v247 (Claude) — LingQ library
- New lingqlib.js (loaded after russian.js): levels (`lqLevel`, `courseLevel(c)`, `LQLV` Başlangıç 1…İleri 2; course field `c.lvl` 1–6), `importPackData(P)` (importPack in importer.js now delegates to it; re-import fills missing `au/dur/cues/lqid/lvl/cover/trs` of the same lesson, never touches progress), LingQ collector `LQ_COLLECT(opts)` that runs on lingq.com (bookmarklet / console / Claude in Chrome) and posts the pack to Lexora opened with `?lq=1` (only origin www.lingq.com accepted) or downloads a .json.
- Lesson fields: `au` (https audio URL), `dur`, `lqid`, `lvl`, `cueEst` (cue times estimated from text length when LingQ had no timestamps; re-estimated on real duration). Course fields: `lvl`, `lqid`, `src` ('lingq'|'lingq-lib'), `desc`.
- Audio lessons use the video-lesson screen: `lqAudioPlayer(elId,x,opts)` mimics YT.Player (getCurrentTime/seekTo/playVideo/pauseVideo/getPlayerState/setPlaybackRate/destroy); vlessonScreen picks it when the lesson has `au` and no YouTube id. openL opens vlesson for `yt||au` with cues. Body class `vl-audio` shrinks the player box.
- Playlist: lessons with `au` always play the original LingQ file through the <audio> engine (works with screen off, no Gemini key). `window.plPause()` added.
- Library: chips "Seviyeler" (`libView==='levels'`, `lqLevelsView`) and "Sesli" (course kind 'audio'); course menu "Seviye ata" (`lqLevelMenu`); new screen tab 'lqimp' (`lqScreen`), also in the + sheet.
- Tests: tests/lingq-import.cjs, tests/lingq-collector.cjs (mocked LingQ API), tests/lingq-audio.cjs (plain node, no browser).
- Not verified: real LingQ API responses (field names guessed from earlier sessions: audioUrl, duration, sentences[].timestamp, collections/my, search?type=collection&level=N), UI in a real browser (no Chrome in this container).

## v248 (Claude) — Playlist screen-off
- Builds on v247's `au` audio lessons in playlist.js (no change to the library code).
- With the screen off, when the next item is a YouTube lesson (which cannot start in the background) and a Gemini key is set, its text is read aloud instead of stopping (`ttsFor`). The next lesson's first TTS piece is prefetched ~45s before the current one ends.
- Lock screen: position/seek for `au` lessons (`setPositionState`, `seekto`). A broken `au` file is skipped with a toast. Help texts in the options sheet and empty Playlist updated.
- tests/playlist-screenoff.cjs: browser-free node test. Not checked on a real phone (no Chrome in my sandbox).

## v249 (Claude) — LingQ-style categories
- New lqcats.js (after lingqlib.js): `lqCatOf(c)` guesses a category from course name/desc/lesson tags (Podcast, Hikâye, Haber, Bilim ve Teknoloji, Dil Öğrenme, Havacılık ve Askerî, İş ve Kariyer, Günlük Konuşma, Kültür ve Yaşam, Video). `lqAutoCats()` fills only empty `c.cat` (or ones it set before, flagged `c.catAuto`); user-set categories are never touched. Runs after every `importPackData`; button "✨ Otomatik kategorile" in Library > Kategoriler.
- tests/lq-cats.cjs added.

## v253 (Claude) — background Drive sync + manual stop
- sync.js: persistent bottom bar (#syncbar) shows sync progress on every screen with a "■ Durdur" button (44px); `syncStop()` sets stopReq, `api()` throws 'DURDURULDU', run() checkpoints so progress is kept. Manual sync sets `resumeWanted`; if interrupted (not stopped) it resumes when the app becomes visible again. Background auto-runs show the bar only after 2.5s. Sync box also has a Durdur button.
- tests/sync-stop.cjs added.

## v254 (Claude)
- Home screen footer shows "Lexora · sürüm N" (APPV) in library.js home view.

## v255 (Claude) — LingQ-style lesson counters + Günün LingQ'leri
- library.js: `lessonStats` also returns `nwC`/`knC`; `lnum(s)` renders blue(new)/yellow(learning)/white(known) pills (overlay on `.lcard` cover, inline in `.lrow2`); `lmeta(t,s)` = "%N yeni kelime · level · 🎧 duration" using `t.lvl`/`t.dur`.
- New dailylq.js (after lqcats.js): home card "Günün LingQ'leri" (25 words/day, LingQ-status words first, deterministic per day; word of the day untouched). `lqPackOpen/lqPackStudy`; anki.js `revShow`/answer path got an `rv.seq` sequence mode; progress in `D.dailyLq`.
- tests/daily-lq.cjs added.

## v256 (Claude) — Güncel akış (library > 📰 Güncel)
- New feed.js: reads Wikipedia's public REST feed (`/api/rest_v1/feed/featured/Y/M/D`, CORS-enabled, EN/DE/RU): news, most-read, featured article, on-this-day. "Derse ekle" fetches the article extract (`w/api.php?prop=extracts&explaintext`) and creates lessons in course "Güncel (Wikipedia)" (src:'web', wu=article URL). Cached per day in localStorage `lexora-feed|lang|date`. Optional `D.feedAuto`: once a day adds up to 3 lessons (tracked in `D.feedSeen`).
- Not verified against the live Wikipedia API from the sandbox (network allowlist); tests/feed.cjs uses mocked fetch. Other sources (VOA Learning English, etc.) lack CORS: would need a GitHub Actions job writing JSON into the repo.

## v257 (Claude) — VOA Learning English daily feed via GitHub Actions
- tools/fetch-feeds.mjs + .github/workflows/feeds.yml (cron 04:17 UTC + manual): reads VOA Learning English RSS (public domain), scrapes article text (`class="wsw"` paragraphs, mp3 link if any) and commits feeds/voa.json. Selectors/feed URLs are unverified from the sandbox: check the first Action run log; adjust `articleText`/SOURCES if items come out empty.
- feed.js: for EN, section "VOA Learning English" from `feeds/voa.json` (missing file is fine); lessons go to course "VOA Learning English" with `au` set when an mp3 exists; auto mode adds up to 2 VOA + others (max 3/day).

- v258: fetch-feeds keeps only items with >=400 chars of article text (drops generic podcast stubs). First Actions run worked: ~16 VOA articles with mp3.

## v259 (Claude)
- fetch-feeds.mjs now also writes feeds/bbc.json (BBC RSS: title+desc+link only; article text is NOT stored in the repo, the app fetches it on-device via weblesson webFetchArticle when the user taps "Dersi çıkar") and feeds/wikinews-de.json (German Wikinews via MediaWiki API, CC BY 2.5, category Kategorie:Veröffentlicht, unverified). feed.js: EN shows VOA + BBC sections, DE shows Wikinews.
- v260: fixed CDATA titles in RSS parser (BBC titles were empty).

## v261 (Claude)
- importer.js translateLesson: sentsOf() returns [start,end] pairs, but the code translated them as strings (so trs held "0, 101"). Now slices x.t. One-time cleanup (D.trFixV) deletes numeric-looking trs/translations entries. tests/tr-sentences.cjs added. After cleanup the user must tap translate again.

## v262 (Claude)
- Sentence mode: removed the big "Bildim · Sonraki cümle" button. ▶ (and swipe-forward) now auto-marks blue words known (D.rdAutoKnown, with undo toast) via rdMarkPage; on the last sentence ▶ becomes "Bitir ✓" (sKnown). tests/sentence-mode.cjs added.

## v263 (Claude) — translation pipeline hardening
- importer.js: `trOk(src,tr)` validator (rejects empty, digits-only, MyMemory quota/error text, same-as-source, absurd length); sentence fallback now uses MyMemory responseData only (NOT toTr(), whose `matches` returned junk like ".104"), then Google gtx endpoint, else left empty so it retries later. AI results are validated per item. One-time cleanup `D.trFixV=2` removes invalid saved trs/cue tr/translations and re-queues those lessons (max 12). library.js `lessonTranslation` hides digits-only values.

## v264 (Claude)
- Reader bottom-bar speed button (#rdspd) now opens a menu #rsm (0.5 … 1.5, incl. 0.6/0.7/0.8/0.9/1.1) instead of cycling; `rdSetSpeed(v)` restarts speech if playing. tests/read-speed.cjs added.

## v265 (Claude)
- Güncel view redesigned: card list with thumbnails (VOA enclosure img, Wikipedia thumbnails, BBC media:thumbnail via fetch-feeds), source filter chips (Tümü/VOA/BBC/Wikipedia/Wikinews), already-added items hidden (D.feedSeen), compact ＋ button, auto-add as a switch row. "📰 Güncel" chip moved next to Seviyeler and a Güncel card added on the library home.

## v266 (Claude)
- Güncel: tap a card (image/title) opens a preview sheet (#fdpv) with the full text (first ~3200 chars), word count, source link and "＋ Derse ekle". `feedGet(kind,i)` is shared with `feedAdd` and cached in G.

## v267 (Claude)
- Güncel: YouTube channels (feeds/youtube.json via tools/fetch-feeds.mjs YT list; handle->id cache in feeds/channels.json). Adding a video fetches captions with the existing Supadata/Gemini key (ytAdd). Audio: BBC pages scanned for mp3/m4a (weblesson.js r.au); lessons with audio are not split.
- "Gemini resim" button in the word sheet is now off by default (D.showGemImg, toggle in AI settings).

## v268 (Claude)
- audiocache.js: lxAudioSave/lxAudioLocal store feed-lesson audio in Cache API "lexora-audio" (best effort, needs CORS); lqAudioPlayer prefers the local copy.

## v269 (Claude)
- More YouTube channels in YT list (aviation, tech, history, books, language learning, DE). Unresolvable handles are skipped.

## v270 (Claude)
- Güncel: feed cache now versioned (c.v===2) so old image-less caches refresh; imgFill() fetches Wikipedia summary thumbnails for items without image; lesson covers get ex.img for all Wikipedia kinds; cards (VOA) and the preview hero show LingQ-style new/learning/known counters via lessonStats on the full text.
- Checked reader modes for en/de/ru: identical markup; differences users see come from data (LingQ lessons have audio, cues, translations).

## v271 (Claude)
- Own audio: reader settings (rdMenu) has a "🎧 Ses" tab: attach audio file (stored in Cache API lexora-audio, served by sw.js at /__audio/<id> with Range support) or paste an https link; estimated sentence cues (cueEst) so the lesson opens in the audio player (vlesson). Not synced to Drive/other devices (blob is per device); link audio is.
- Feed lessons with au get estimated cues; one-time migration D.auCueV for existing web lessons with audio.
- Test: tests/audio-attach.cjs.

## v272 (Claude)
- sync.js stage 3b: lessons with auLocal upload their cached audio to appDataFolder as a-<file>; other devices download missing ones (max 6 per run) into Cache lexora-audio. Helpers lxAuHas/lxAuBlob/lxAuStore in audiocache.js. Test: tests/audio-sync.cjs (mock Drive).

## v273 (Claude)
- Audio is now fetched from Drive lazily: sync only uploads a-<file>; lxAuEnsure(x) (audiocache.js) downloads via sync.js lxDriveAudio when the user presses play (lqAudioPlayer playVideo / playlist ttsPlayChunk) if the device lacks the file.

## v274 (Claude)
- Source audio (VOA etc., CORS *) is downloaded on add (lxAuImport/lxAuImportQ) into the local __audio store and becomes auLocal, so sync uploads it to Drive and other devices pull it on play. Existing web lessons are migrated in the background (4 per start). YouTube audio is not downloaded (YouTube player).
- Covers: thumbOf falls back to https coverUrl; backfillCovers("web") quietly fills missing covers of web lessons; Wikipedia items fetch a summary thumbnail at add time.

## v275 (Claude)
- Any site: webFindAudio (og:audio, audio/source, JSON-LD, plain links) runs in webFetchArticle; web lessons keep the audio unsplit, lxAuImportQ downloads it (direct, then CORS proxies) into the Drive-synced local store. Old web lessons are probed once in the background (3 per start, webAudioFor). Test: tests/web-audio.cjs.

## v276-277 (Claude)
- audioalign.js: lxAlign(x) decodes local audio (16 kHz), finds pauses via energy frames and picks sentence boundaries with a Viterbi over pauses (replaces proportional estimate; x.cueAl=1). Runs after audio import/attach and at boot for cueEst lessons with local audio. Test tests/audio-align.cjs (synthetic speech). Real forced alignment (wav2vec2/WhisperX) is NOT implemented; candidate for Actions on public audio only.
- feeds/bbcaudio.json (tools/fetch-feeds.mjs bbcaudio): BBC 6 Minute English (episode page URL resolved from pubDate, transcript extracted on device via bbcTranscript) + Global News Podcast (no text -> audioTranscriptGemini in importer.js with the user key). Audio fetched CORS-direct into local __audio store (Drive-synced).

## v278 (Claude)
- Güncel hides only items whose lesson currently exists (wu/yt/auSrc match); deleting a lesson makes it reappear. Auto-add still uses D.feedSeen (seenEver) so deleted lessons are not re-added automatically. delL drops the local audio blob from Cache API (Drive copy stays).

- v279: Güncel entries sorted newest→oldest by item date (tsOf); wp items (no date) use today midnight; card meta shows relative age (ago).

- v280: route persisted in localStorage lexora-route (tab/libView/course/lesson id/scrollY) and restored at boot (lxRouteLoad); version chip #lxVer in header.

- v281: option states were hidden by #v .opt specificity; added #v .opt.on/.ok/.bad rules (+✓/✗), kart-test ans() marks buttons, learn auto-advance 1100ms.

- v282: vlesson progress bar is a draggable slider (vlScrubInit, pointer events, vlProgress force flag, window.vlScrub); sentence-mode translate/Tekrar buttons restyled (#v .vsb).

- v283: lxFixSplitWords(x) (importer.js) merges caption words split across cues when the joined word is known (D.words or in-lesson); runs on vlessonScreen open, x.fixW=2. Progress thumb/fill driven by --p; drag shows .vprog-tip overlay (n / total · time · sentence).

- v284: sentence mode: pen underline (.vpen, rAF vlPenStart), swipe to turn sentences (touch handlers, IIFE at end of library.js), new (blue) words as chips under sentence (.vsnew), progress scrub has fine mode (drag finger down = slower) + tip hint.

- v285: reader wordStyle options flow(A, rAF gradient underline per word, .vl-flow/--wp)/sentence(B, underline whole sentence)/underline(C)/marker/off; removed .vpen. Lesson words panel lists blue (new) words with filter chips (lwFilter).

- v286: lesson words panel has purple (auto-detected proper names via autoIgn) filter: per-row Yoksay / Mavi yap (unign) and bulk ignore with undo toast (lwIgnore, lwUnpurple).

- v287: purple category widened: lwUseless() flags fillers/interjections, single letters, Roman numerals, no-vowel/abbreviation tokens besides proper names; each row shows reason. Listing only, text colors unchanged; user decides.

- v288: words panel study buttons are explicit: only yellow (in-system, with meaning) words are asked; disabled with note on blue/pur filters. Could not reproduce blue words entering study pool (lessonWordStudy.keys excludes them).

- v289: words panel opens on yellow (lq) filter; study buttons enabled only on lq filter (user wants list == study scope).

- v290: lxAlignGemini (Gemini gives sentence start times, snapped to real pauses, cueAl=2) + lxAlignBest (Gemini then silence fallback) used on audio attach; Ses tab has "Gemini ile hizala" / "Ses analiziyle hizala" buttons (lxAuRealign). tests/audio-align-gemini.cjs.

- v291: lxAlign now sets lxAlignWhy with a specific reason and falls back to greedy pause snapping when Viterbi finds no path; realign errors shown 8s; Gemini failure falls back to silence analysis.

- v292: sync status bar is now a small top pill (tap = panel with Durdur/Gizle) so it no longer covers controls. Added on-device Whisper alignment (lxAlignWhisper via transformers.js from jsdelivr, model Xenova/whisper-base, word timestamps) + lxAlignWords (fuzzy cue<->ASR word matching, tests/audio-whisper-words.cjs); Ses tab button. Model load itself untested in sandbox (network blocked). tests/audio-sync.cjs fails at HEAD with "Google Drive eşitlemesi kurulmadı" (pre-existing, not investigated).

- v293: Whisper alignment is now automatic: lxAutoAlign() queues lessons with local audio whose cueAl!==3 (on audio attach, when a lesson opens, 15s after boot), runs one at a time with a small #alpill status, wake lock, cached pipeline (lxWspPipe), onnx wasm proxy; failures back off 24h (x.alW, x.alWerr shown in Ses tab). Skips auto model download on cellular/saveData until the model was loaded once (localStorage lexora-wsp-ready). Fixed old boot auto-align never running (window.D is undefined because D is a let). New test tests/audio-auto-queue.cjs.
- v294: removed the on-screen alignment pill; Whisper runs fully silent in background (status only in Ses tab). Manual 'Whisper ile hizala' now just starts the background job (lxAutoAlign(x,true)) and closes the sheet.
- v295: Ses tab shows how many sentences Whisper matched exactly (x.alStat) and has two buttons to shift all sentence times by 0.3 s (lxAuShift) for constant drift.
- v296: BBC 6 Minute English add failed with 'Failed to fetch' (BBC audio has no CORS). feed.js audAdd now downloads via lxFetchAudio (audiocache.js): direct, then corsproxy.io, then allorigins. Not verified against real BBC from the sandbox.
- v297: scroll/page reader follows LingQ-style: manual scroll suspends auto-follow (vlFree) with a '🎯 Çalan cümle / ▶ Buradan oynat' chip (#vlresync); follow resumes when the playing sentence is on screen again. Play button when paused starts from the tapped word's sentence (vlTapIdx) or the first visible sentence if the user scrolled away; otherwise resumes. Test tests/vlesson-free-scroll.cjs.
- v298: word card has a ▶ button (#spl, lxCardPlay) that plays from the tapped word's sentence (LingQ style); chip now only '🎯 Çalan cümleye dön'. Bottom player has a drag handle (.vlgrab) that expands it (vlCtlExpand, D.vctlExp, body.vl-ctl-exp): big play, ±5s, speed, fullscreen, seek slider #vlseek with elapsed/remaining/total labels.
- v299: sentence mode: removed the bottom ◀ Tekrar ▶ row (swipe + top Tekrar remain); more top padding in .vctl.vlctl so the grab handle no longer overlaps the 1x button.
- v300: bottom player redesign (CSS-only override at end of lexora-theme.css + vlChev SVG for collapse): handle strip on top, transport row = 5 equal columns (play/-5/speed/+5/TR), tools row = 6 equal 42px ghost buttons, no borders/glow; collapsed hides handle.
- v301: sentence mode auto-advances (no stop at sentence end; D.vAutoSent===false restores old single-sentence play, toggle in the reader menu); side stack order speed then play; clean SVG gear icon (vlSettingsIcon); player sheet is pulled with a full-width handle (pointer swipe up/down/tap, vlCtlStep) and its UI state lives in localStorage lexora-vl-col/lexora-vl-exp instead of D (no big IndexedDB flush on every toggle). Tests: player-gesture.cjs, video-controls.cjs updated.
- v302: bottom bar order is now speed, -5s, play (center), +5s, translate (matches the user's request; side stack over the video already had speed first).
- v303: reverted the side stack over the video to play on top, speed below (as before); only the bottom bar uses speed-first order.
- v304: expanded player sheet: slider/elapsed/remaining labels are now driven by vlSheetTick() before the seek-ready gate (they no longer freeze at 0:00 for up to 4 s after a seek; target time shown optimistically), failed seeks are retried once, centre label = remaining time at current speed + sentence n/N (vlRemLabel); lqAudioPlayer keeps a pending seek until metadata (pend); audio-only card shows the side buttons in two columns so none is clipped. Tests: audio-pending-seek.cjs.

## v305
- Bug: body.vl-audio class lingered after an audio lesson, so YouTube lessons got the 132px card + 2x2 side grid. vlessonScreen now removes it for non-audio lessons before ytApi().
- Seek slider (#vlseek) restyled (custom track/thumb, --p var set in vlSheetTick/vlSeekInput) so the thumb sits flush at 0:00.
- Test: tests/audio-class-reset.cjs.

## v306
- Sentence mode: new (blue) words under the sentence are LingQ-style rows (+ circle, word, "anlamı gör", ignore|known pill, speaker) instead of chips. `vlQuickSet(t,s)` sets s=3/2 and refreshes.
- Purple auto-ignore candidate (`.w.sa`) is now vivid violet with underline in light/dark.

## v307
- Güncel: magazine sources (Scientific American, New Scientist, ScienceDaily, Discover, Popular Science, Live Science, Smithsonian, Guardian Science) via tools/fetch-feeds.mjs `mags()` -> feeds/mags.json (title/desc/link/img only; article text fetched on-device by webFetchArticle, kind 'm'). Feed URLs are unverified from the sandbox: check the Actions log ("MAG <id> <n>").
- YouTube search in Güncel: `feedYtSearch` scrapes youtube.com/results (direct, then corsproxy.io, allorigins) and parses ytInitialData (`ytParseResults`); results kind 'ys' added through the existing ytAdd (needs Supadata/Gemini key). Test: tests/feed-mags-search.cjs (stubbed).
- v307 follow-up (Actions run): mags.json now has sciam, sd, pop, live, smith. New Scientist (406), Discover (403) and Guardian (403) refuse the Actions runner; not worked around. Popular Science's first URL 404s, the fallback works. Version after merge with Codex v308-v310 is v311.

## v312
- Bug: picking "Otomatik · telefon sesi" deleted D.rvoice[l], and ttsEnabled() treats "no choice" as ElevenLabs, so the phone voice could never be selected; rdToggle also generated ElevenLabs lesson audio regardless of the choice. Now the auto option stores 'system' and rdToggle is gated by ttsEnabled. Default (never chosen) is still ElevenLabs. Test: tests/tts-system-voice.cjs.

## v313
- Phone voice: `speak(t,l,rate,cb)` now retries once with the system default voice if the chosen voice errors (synthesis-failed etc.) and reports via cb; reader prefs (Okuma tab) show a status line (#rdvst) with voice count/names + "↻ Sesleri yenile". rdVoiceList falls back to any en-/de-/ru- voice when the strict list is empty. Test: tests/tts-voice-fallback.cjs (stubbed speechSynthesis). Real VoxSherpa behaviour unverified: Android Chrome may need a full app restart after switching the system TTS engine.

## v314
- Reader prefs sheet: tabs are now Tema | Yazı Tipi | Okuma | Çalış. Kelime takibi moved from Tema to the end of Okuma, followed by the lesson-audio pane (lxAuPane, "DERS SESİ"). The study buttons (Kart/Eşleştir/Test/Yaz/Öğren) are their own "Çalış" tab. Old readerPrefTab='audio' maps to 'read'. Test: tests/reader-prefs-tabs.cjs.

## v315
- Word card "Karşılaştığın yer": was only the sentences recorded when the user tapped the word (w.seen), so the same word in other lessons never showed. `seenHtml` now appends sentences from other same-language lessons (`seenOthers`, newest first, max 4 total, with video time/translation when cues exist) and shows a ~110-char window around the word (`seenSnip`); data stays full. Compact CSS (one-line meta, "▶ Oynat"). Test: tests/seen-others.cjs.

## v316
- Word tracking style A (flow): only the spoken word gets the filling accent underline; the 1-2 words before get a grey solid trail (`.vl-trail`), the 1-2 after an amber dashed mark (`.vl-ahead`); everything else unmarked (was: rainbow gradient on every word). Logic in the rAF tick in library.js.
- Sentence-mode new-word rows now show a short Turkish gloss (sentGtx -> MyMemory fallback, cached in localStorage 'lexora-gloss', `lxGlossGet/lxGlossFill`), "anlamı gör" while loading/unknown. Test: tests/word-window-gloss.cjs.

## v317
- "Bu dersteki kelimelerin" sheet: order is now Kelimeler (chips: Hepsi / Mavi / Mor / Öğreniyorum / Yok sayılan, single scrollable row, search, list) then a "Çalış" box (target icon + Kart/Eşleştir/Test/Yaz/Öğren with icons) then Kapat. New `lessonIgnoredRows` (words with s===3 found in the lesson) and `lwRestore` (back to blue). Study buttons still only enabled on the Öğreniyorum filter (earlier decision). "Hepsi" excludes ignored words. Test: tests/lesson-words-layout.cjs.

## v318
- Word tracking style A ("Akan çizgi") is now ONE continuous pen line (`#vlpen`, position:fixed, moved per rAF in the flow tick in library.js) instead of per-word underlines: it glides between word centres including the gap, goes to the end of the word at a line end then drops to the next line (`.jump` transition). Blue->cyan gradient so it never collides with the yellow level-4 underline. Old `.vl-flow/.vl-trail/.vl-ahead` CSS left in place but unused. Test: tests/pen-line.cjs.

## v319
- Pen line: thinner (3px), longer (150-260px), no glow/rounded ends, clamped to the current line's text extent so it never runs past the sentence end.

## v320
- Pen line shape: lens/ellipse (thick at the read position, thin both ends), clip-path inset to the current line's text extent; first word of a sentence/line anchors at the line's left edge so the pen grows in from the left.

## v321
- Word card (#sh .lq): header with the close X is sticky so it stays visible while the sheet scrolls. New setting D.vCardResume (reader prefs > Okuma > 'Kelimeye bakınca'): tapping a word in a video/audio lesson records whether it was playing (vlCardPause); closing the card resumes only if the setting is on (default off = stays paused). Test: tests/card-close-resume.cjs.

## v322
- Home: syncNag() now returns '' (background sync exists; the 'Eşitlemek için dokun' banner is gone). New D.recent (ids, newest first, max 30) via lxTouch() in openL/readPaged; lxLastLesson(l) always resolves a 'Kaldığın yerden devam et' lesson (recent -> D.last -> newest undone; a finished lesson jumps to the next undone one in its course, else stays). New home section 'Son çalıştıkların' (lxRecentLessons) before 'Son eklenen dersler'. Test: tests/home-continue.cjs.

## v323
- Bottom nav z-index raised to 12 (lesson-card count badges .lcv>.lnum use z-index:2 and used to draw over the nav). Removed the floating ChatGPT button (#lx-chat-fab) from index.html; the JS that toggles it is null-guarded; AI shortcuts stay in the lesson AI menu. Test: tests/nav-above-badges.cjs.

## v324
- Pen line hidden while a word card/sheet is open (#sh .lq, #sh2, .lesson-words-sheet) and z-index 15 (< sheet 20); thickness 3px. Expanded player slider (.vlx-r3): no bordered box, 3px track, 14px thumb, visible grey unfilled track.

## v325
- Resync control (vlResyncChip): the 'Çalan cümleye dön' text pill is now a 56px round button with a waveform icon at the right edge above the player (LingQ style); same id #vlresync, data-a=back, aria-label kept.

## v326
- lxWorkedShelf(l,skip): 'Son çalıştıkların' shelf now also on the library 'Tümü' view and the 'Son eklenen' tab, above 'Son eklenen dersler' (home already had it).

## v327
- Pen line leak fix: the rAF tick stopped when leaving the video lesson but left #vlpen displayed (position:fixed, so it floated over other screens). Now tick hides it on exit AND draw() hides it whenever tab!=='vlesson'. Test: tests/pen-line.cjs checks it disappears after navigating to lib/stats.

## v328
- Mode switching (Cümle/Kaydırma/Sayfa) no longer rebuilds the whole lesson screen (which re-created the YouTube iframe and caused the freeze/lag on fast switching). vlessonScreen body split into vlBodyHtml(x,mode) + vlBodyBind(x,mode); vlSetMode swaps only that region in place, updates the mode button and YouTube launcher, keeps player/timer alive. Falls back to the old full redraw if there is no live player. Test: tests/vl-mode-switch.cjs (10 rapid switches in ~44 ms, draw() never called).

## v329
- Lesson words sheet: blue rows (.lw-blue) now carry one-tap buttons 1-4 / ✓ (.lw-q [data-q]) via lwQuickLevel(): sets level with setLevel(), keeps the sentence as example and a cached short gloss as meaning (if available), logs activity, re-renders the sheet keeping filter + scroll, and shows the undo bar (z-index above the sheet). Rows show the short Turkish gloss. Test: tests/lesson-words-quick.cjs.

## v330
- Root cause of 'scroll mode unstable / resync button does nothing': v328's in-place mode switch skipped draw(), which toggles body.vlscrollmode / body.vlpagemode (they make #vlscroll the scroll container). vlSetMode live path now toggles both classes. Test covers it (scrollable container, resync scrolls back, row visible above the bar).
- Translate (TR) pill moved from the bottom bar to the top bar under the video (vlTopBar): left of the 'YouTube'da devam et' button in scroll/page modes; sentence mode keeps its own translate button. Audio-only lessons get the bar too (pill only).

## v331
- Bottom player bar: the reading-mode button (.vl-mode-btn) moved to the right end of the top row (where the TR pill used to be); the bottom row (words, AI, settings, ^, v) is now repeat(5,1fr) so the 5 buttons are evenly spread.

## v332
- Word card: lxCtxSense (lingq.js). When a word is tapped in a lesson and no sense is already matched to the sentence, AI (Gemini/Claude via aiJson) picks which known sense fits; if none fits, a short Turkish/English meaning is appended to w.tr/w.en and highlighted as 'bu cümlede'. Result cached in D.ctxSense (key lang:word|sentenceHash, max ~400). Test: tests/ctx-sense.cjs.

## v333
- New word card: when free dictionaries give no Turkish (lookup() in lingq.js), aiForSheet runs automatically (Turkish senses, example, emoji). aiJson (ai.js) now falls back to the other provider (Gemini<->Claude) when keys for both exist. window._aiFresh skips the ctx-sense call right after AI prep. Test: tests/ai-auto-tr.cjs.

## v334
- Gemini billing error (credits depleted) surfaced as uncaught-rejection banner: lxCtxSense call now .catch()ed; aiDownMark sets window._aiDown (10 min cooldown) so AI auto calls pause. aiForSheet shows friendly credit message.
- Free fallback: gtxTr() (translate.googleapis gtx with dt=bd dictionary meanings) is now first in toTr(); MyMemory is toTrMM() fallback. New-word auto-fill takes up to 3 meanings. AI auto-prep now runs for every auto-added blue word (improves free meanings) when AI not down. Tests: ai-down, ai-auto-tr.

## v335
- Text lessons (rdBar in library.js) now render the SAME bottom player as video lessons (.vctl.vlctl.rdctl: speed/back/play/forward/mode + words/AI/settings/collapse). Skip buttons are sentence skips (icon says '1 cümle'). vlCtlStep never uses the expanded state outside vlesson; vlUiSet re-flows paged text. CSS padding for rdpagemode + :has(.rdctl). Test: tests/text-player-standard.cjs.

## v336
- Playlist: plStop() now calls plLayout() so the #plslot spacer collapses (was leaving a big blank after closing the player). New plSize()/D.plFull: on the playlist screen the player can be minimised to the mini bar above the nav (music-app style) and expanded again (.plsz button). Test: tests/playlist.cjs extended.

## v337
- Tekrar screen: Anki review (startRev) and study modes (studyDeckOpen) were both present but looked like one card. deckRows() now shows two explicit rows: 'Anki tekrarı · aralıklı' with Yeni/Öğrenme/Tekrar counts + 'Başla ›', and a wide 'Çalışma modları: Kart · Eşleştir · Test · Yaz · Öğren' button.

## v338
- Text lessons: top progress bar (.vprog) is now a working scrubber (rdScrubInit/rdSetProg/rdProgN in library.js): thumb follows --p, count label, drag jumps to page (LAY) / sentence / scroll position. Skip icon label ('1 cümle') sits under the arrow (rdSkipIcon viewBox 40x48). Test: tests/text-progress-scrub.cjs.

## v339
- Güncel feed (feed.js): feedAdd runs in the background (preview closes at once, toasts ⏳/✅/⚠️, ADD map marks the card busy with a spinner, duplicate taps ignored, timeouts via tmo()). audAdd now tries the page transcript first, fails fast (before downloading audio) when AI key/credit is missing. Lists show the newest 10 per source filter with 'Eskileri yükle' (feedMore, feedLim). tools/fetch-feeds.mjs write() merges with the previous file (mergeHistory, per-source caps) so history grows daily; client caps raised. toast(m,ms). Tests: tests/feed-add-all.cjs (all kinds + pagination + AI-down).

## v341 (ChatGPT de v340 yayınlamıştı; numara çakışınca bu iş v341 oldu)
- weblesson.js `webFetchArticle`: tüm WEB_FETCHERS (doğrudan, allorigins, corsproxy, codetabs, jina) AYNI ANDA denenir, ilk yeterli metin kazanır; `WEB_CACHE` ile aynı sayfa tekrar çekilmez. Sebep: BBC/dergi önizlemesi "Metin yükleniyor…"da takılıyordu (sıralı 12 sn x 4 > feed.js 30 sn tmo).
- feed.js: kart etiketi her zaman "Ekle" ("Çıkar" kalktı). "Eskileri yükle" düğmesi ikonlu/ilerleme çubuklu (.fdmore/.fdm-*), bitiş notu `.fdend` tik rozetli.
- Test: tests/web-race.cjs; feed-add-all.cjs `SHOT=1` ile ekran görüntüsü alır.
- SÜRÜM KURALI: iş bitince push'tan ÖNCE `git fetch && git show origin/main:index.html | grep -o "APPV=[0-9]*"` ve `origin/main:sw.js` bak; sürümü orada görünen en yüksek numaranın +1'i yap (ChatGPT/Codex de aynı depoya push ediyor). APPV ve sw.js önbellek adı hep aynı numara olmalı.

## v342
- weblesson.js `webNoise(text,title)`: web sayfası metninden "Final URL:", URL'ler, menü sözcük dizileri (Watch Live Sign In Home News…), başlık öncesi, "1 hour ago Save Add as preferred…", yazar/muhabir/Reuters künye satırı ve "Related topics/Top Stories" sonrası atılır. `webFetchArticle(url,say,title)` artık ilk sonuçtan sonra 2,5 sn bekleyip `webQuality` ile en temiz metni seçer. feed.js BBC/dergi çağrılarına `v.title` verilir.
- Test: tests/web-noise.cjs. Sürüm 342.

## v344 (343 numarası ChatGPT'de kısa süre yayında kaldığı için atlandı)
- Ders kelimeleri paneli (library.js `lessonWordsPanel`): "Çalış" kutusu (Kart/Eşleştir/Test/Yaz/Öğren) başlığın hemen altına taşındı; liste altta kalır. tests/lesson-words-layout.cjs yeni sıraya göre güncellendi.
- KÖK NEDEN (kelime kartında cümle yerine paragraf): `lwQuickLevel` metin derslerinde `r.st` (= dersin TÜM metni, `lessonBlueRows` parts=[x.t]) örnek cümle `w.ex` olarak kaydediyordu. Artık `sentenceOf(r.st,r.t)` kullanılır. `sentsOfW` 260 karakterden uzun tek örneği tek cümleye indirir; `lxFixLongEx()` açılışta (2,5 sn) eski bozuk `w.ex` kayıtlarını onarır. card() içindeki AI bağlam çağrısı `src` yedeğini 300 karakterle sınırlar.
- Test: tests/ex-sentence.cjs. Tam test turu: audio-sync (Drive kurulu değil), home-navigation, russian-pilot, video-translation-controls v342 temiz sürümünde de başarısız (test kurulum hataları, ChatGPT'nin testleri).

- Sürüm: `bash tools/bump-version.sh` (origin/main +1, index.html + sw.js birlikte). Testlerde sabit sürüm yok; tests/version-sync.cjs eşleşmeyi doğrular. v343 numarası atlandı (geri alınmıştı), sorun değil: sw.js eski kelime-v* önbelleklerini siler.

## v345
- home.js/lexora-theme.css: `.lx-ring-wrap svg{width:100%;height:100%}` (svg 84px, kutu 92–104px idi, halka metne göre sol üstte kalıyordu); `#nav button .nav-icon{margin:0!important}` (+ simgesi 2,5 px solda duruyordu).
- "Günün LingQ'leri" → "Günün Kelime Paketi" (dailylq.js, anki.js); seviye etiketi "Kelime seviyesi" (marka adı yok).
- backup.js: `driveFresh()` (Drive eşitlemesi açık ve <3 gün ise yedek uyarısı çıkmaz), `backupSnooze()` ("Sonra" 3 gün), günlük otomatik kopya `autoSnap()` (IndexedDB kv 'autosnap', son 3, Yedek ekranında geri yükleme). Test: tests/home-polish-backup.cjs.

## v346 (Drive yedeği)
- sync.js: `silentToken()` (GIS `prompt:'none'`) jeton bitince `auto()` içinde sessizce yenilemeyi dener (en çok 30 dk'da bir; son eşitleme <20 sa ise denemez). Başarısızsa `lexora-gneed`. `syncNag()` artık bayat Drive yedeğinde (>36 sa) "dokun" uyarısı verir; yeni telefon adımları ve Client ID/kaynak/scope kopyalama düğmeleri eklendi. Test: tests/sync-silent.cjs.
- backup.js: Drive kurulu değilse yedek uyarısı "Drive'a otomatik yedek kurmak için dokun" der.
- GERÇEK DURUM: Drive eşitlemesi kullanıcının KENDİ Google OAuth Client ID'sini ister (Google Cloud Console'da tek seferlik kurulum); bunu uygulama içinden yapamayız. Gerçek Google ile sessiz yenileme bu ortamdan denenemedi (accounts.google.com kapalı).

## v347
Yedek ekranı sadeleştirildi: tek 'Şimdi yedekle' (çalışırken ■ Durdur), Client ID/zip/otomatik kopyalar katlanır bölümlerde; syncNow2 null hatası (reading 'applied') düzeltildi.

## v348
Live Science vb. siteler tüm proxyleri engelliyor: önizleme hata ekranında 'Makaleyi aç' + 'Panodan ekle' (feedPaste); fetcher listesine wayback eklendi. Test: tests/feed-paste-fallback.cjs

## v349
Kelime belirteci: baştaki/sondaki ' ve - artık kelimeye dahil değil (lingq/library/index/importer). lxFixEdgeWords eski sahte kayıtları ('social) temizler/birleştirir. Test: tests/edge-apostrophe.cjs

## v350
autoIgn: metinde küçük harfle de geçen kelime, satır başı ve açılış tırnağından sonraki kelime özel ad sayılmaz (mor 'gereksiz' kategorisi şişiyordu). Test: tests/auto-ign.cjs

## v351
Ders silme: 🗑 belirgin düğme + kurs menüsünde 'Seç ve toplu sil' (selStart/selDel, #selbar). Test: tests/bulk-delete.cjs

## v352
Ders satırına basılı tutma → lessonMenu (Sil/Taşı/Etiket/Seç); touch + contextmenu. Test: tests/lesson-longpress.cjs

## v353
Ders kelimeleri sheet: başlık ortalı, Çalış sağda düğme (kutu altında açılır, lq filtresinde otomatik açık), filtreler 2'li ızgara.

## v354
Eski bozuk web dersleri: webCleanAll (açılışta, ≥4 menü kelimesi koşusu varsa) + ders menüsünde 'Metni temizle'; trs/translations sıfırlanır. Test: tests/web-clean-lesson.cjs

## v355
Öbek (LingQ gibi): öbek içindeki kelimeye 1. dokunuş kelime kartı, aynı kelimeye 2. dokunuş (45 sn içinde) öbek kartı. Test: tests/phrase-two-tap.cjs

## v356
Silme kolaylaştı: okuyucu (metin+video) alt çubuğuna ⋯ düğmesi → lessonMenu(cur) (sil/taşı/etiket/temizle); ana sayfa 'Kaldığın yerden devam et' kartına ⋯ + uzun basma; okuyucudayken silince kütüphaneye döner. Test: tests/reader-delete.cjs

## v357
'Karşılaştığın yer' kartı: cümle (kalın kelime) + Türkçe çeviri altta soluk + kaynak satırı + '▷ Buradan oynat' solda, kopyala/oku ikonları sağda (Cümle bölümü gibi).

## v358
'Karşılaştığın yer' varsayılan kapalı: başlık + sayı + ok, dokununca açılır (.seen.open). Test seen-others genişletildi.

## v359
Dışa aktar → 'Gemini resmi olmayanlar · Almanca/İngilizce (N kart)': @noimg modu (needsPic = Gemini/Güncel etiketsiz: resimsiz + ChatGPT dahil), notlardan <img> temizlenir, deste adı 'Gemini resmi bekleyen …'. Test: tests/export-nogem.cjs (sql.js/jszip npm'den route edilir).

## v360
Ayarlar'daki 'Anki ile eşitle' satırı 'Dışa aktar (.apkg) · Anki ile eşitle' olarak yeniden adlandırıldı (kullanıcı bulamadı).

## v361
Claude ile hazırla: karışık partide (anlamsız + yalnız ipucu/etiket) kopyalanan prompt artık partideki TÜM kelimeleri içerir (önceden yalnız anlamsız olanlar → '150 deyince 5 kopyalıyor'; otomatikte de ptry yanlış artıyordu). promptFor: batchPrompt(need)+PART 2 tagsPrompt(rest). Test: tests/copy-mixed-batch.cjs

## v362
autoIgn(p,parts,i,l): dil parametresi; Almanca'da büyük harfli isimler özel ad sayılmaz; tireli sözcükte küçük harfli parça varsa (Year-plan) değil; küçük harfli hali/yalın kökü kelime deposunda varsa (lxCommonWord: costed→cost) değil. Test: tests/auto-ign-common.cjs

## v363
LingQ aktarım ekranına 'Rusça (A1–B1)' eklendi; toplayıcıda ru için kütüphane seviyeleri en fazla 3 (A1–B1). Bilgisayar/Chrome bağlı değildi, asıl çekim yapılmadı.

## v364
(1) Kalem çizgisi (vlpen) kelime sabit üst kartın arkasındaysa gizlenir (elementFromPoint). (2) Ayarlar'ın en üstüne '☁️ Şimdi yedekle', senkron balonu panelinde 'Yedek ekranı' düğmesi. (3) Android yerel arama/seçim balonu: body user-select:none (input/textarea hariç); API anahtarı alanları type=password değil (Chrome 'kayıtlı parola' önerisini tetikliyordu). Test: tests/native-ui-guard.cjs

## v365
Kelime kartı: 'Karşılaştığın yer' → 'Cümlelerim'; alt bölüm .lqtools: 2 sütun araç ızgarası (AI hazırla | Sözlüklerde ara | Kartı düzenle), katlanır 'Düzenle' kartı, 'Dış sözlükler' 4'lü eşit ızgara. #dlu artık sabit düğme (sug içinde değil).

## v366
Okuyucu üst çubuk: ev düğmesi 52px/ikon 32px (.vx,.cbk); coin düğmesi halka ilerleme (rdCoinBtn, --p = coin/hedef, yeşil=tamam), dokununca LingQ tarzı alt sayfa (lessonStatsSheet: bugünkü ilerleme + 6 kutu). Sayfalı okuyucuda alt oynatıcı küçükken #nxts 'Sıradaki cümle' şeridi (yalnız body.rdpagemode.vl-controls-collapsed).

## v367
Ev düğmesi 58px/ikon 38px; .vtop sağ boşluk + halka rozeti içeri alındı (taşma).

## v368
HATA: bump-version.sh sed'i sw.js activate regex'ini (kelime-v\d+) 'kelime-v367\d+' yaptı → eski önbellekler hiç silinmiyordu (telefonda şişme/takılma). Activate artık 'kelime-' önekli tüm eski önbellekleri siler; sed 'kelime-v[0-9][0-9]*' yapıldı.

## v369
Ses/video dersi alt çubuğu: sağ grupta 6 düğme (kitap, AI, ⋯, ayar, mini, gizle) 5 sütuna sığmayıp sonuncusu alt satıra düşüyordu → .vlctl-right:has(.vl-mini-btn) 6 sütun.

## v370
Ders (video/ses) alt çubuk dişlisi artık tek panel: 'Okuma görünümü' (readerPrefsMenu, Tema sekmesi açılır). Eski 'Ders ayarları' içeriği (okuma modu, takip, cümle oynatma, video/altyazı/tam ekran/YouTube, metin okuyucuda aç) Okuma sekmesine taşındı (vlMenuGroups, window.rpVl). Kapat X .rp-close ile ortalı (lxIcon close).

## v371
Coin halkası: köşe rozeti kaldırıldı, sayı halkanın içinde ortada (🪙 küçük + sayı alt alta).

## v372
İlerleme sayısı (6/18) çubuğun sağ ucunda rozetli, topuzun altında kalmaz; 'Okuma görünümü' başlığı sola hizalı; 'Diğer ders işlemleri' kart satırı.

## v373
wordLevelCard (cümle listesindeki seviye halkasından açılan kart) seviye düğmelerini ve anlam listesini en üste taşıyıp resimleri aşağı itiyordu; normal kartla aynı sıra: resimler üstte.

## v374
Tekrar: yeni kart kuyruğu = önce Anki'den gelen yeni kartlar (sc.pos sırası), sonra Lexora'da eklenen kelimeler önem sırasıyla (Siklik etiketi, CEFR, YDS, LingQ seviyesi, görülme; 15 tek kelime + 5 öbek blokları). conf.newMinLv (varsayılan 2): seviye 1 yerel kelimeler kuyruğa girmez. Tekrar ekranında 'Sıra ve ilerleme' kutusu + 'Anki'den ilerlemeyi al' (mevcut apkg içe aktarma reps'i yüksek olan zamanlamayı birleştirir). Test tests/new-queue-importance.cjs.

## v375
Ana sayfa üst çubuktan Playlist (kulaklık) düğmesi kaldırıldı; Kütüphane > Tümü görünümünün en üstüne Playlist kartı eklendi (home görünümündeki gibi).

## v376
Playlist düğmesi Kütüphane üst çubuğunda temanın yanında (#plToggle, yalnız tab=lib ve Playlist dışı görünümde); Tümü görünümündeki Playlist kartı kaldırıldı.

## v377
Sıradaki cümle artık sabit alt şerit değil: sayfa içeriğinin altındaki boşlukta (#nxts, box içinde, akışta); rdNextFit() sığmazsa (yazı puntosu/menü açık) gizler; body class değişince ve resize'da yeniden hesaplanır. dictLinks: Google Çeviri öne, EN: Tureng/Cambridge/Wiktionary/Forvo/DeepL; DE: Tureng/Duden/DWDS/Linguee/DeepL; RU: Yandex/Wiktionary/DeepL.

## v378
Sözlük sekmesi: arama kutusuna yazınca altında '🌐 Çevrimiçi sözlük' paneli (#dnet, lemma.js dictNet/gtxFull): Google Çeviri ana çeviri + türe göre alternatifler (geri çeviri ipuçlu), Wiktionary tanımları (details), kendi kartın (varsa), 'Kartı aç ve listeye ekle', dış sözlük bağlantıları. Ters arama: Türkçe karakter ya da çeviri kendisiyle aynıysa otomatik TR→EN/DE; yön düğmesi manuel. Sonuç yerel önbellekte (lx-dnet, 400 kayıt). Test tests/dict-net.cjs.

## v379
Paragraf boşluğu: çift <br> yerine .rdpb (0.6em) hem render hem rdMeasure'da. Sıradaki cümle: etiket/kutu yok, normal .ss + .str.rdtr stilinde (opacity .5), sığmazsa rdNextFit gizler.

## v380
lxCopy(): kelime kartı açılınca kelime panoya kopyalanır (sessiz); dış sözlük bağlantılarına data-c ile tıklamada kopyalama (DeepL için cümle) + toast. Test tests/copy-word.cjs.

## v381
Okuyucu (sayfa modu): kaynak+başlık kalın ve çok satırlı (kesilmez), üst boşluklar azaltıldı, menü gizliyken alt boşluk kaldırıldı ve sayfa numarası çubuğu ^ düğmesinin soluna alındı (pgnav margin-right 68px), #txt padding küçüldü.

## v382
Kelime kartı (#sh:has(.lq .lqw)) tam ekran. Geri tuşu/hareketi: kart açılınca history marker (lxShOpen, lexoraSheet) itilir; popstate kartı window._cardClose ile kapatır (video dersinde oynatma devam eder); X ile kapanınca lxShDrop marker'ı geri alır; artık marker'lar otomatik atlanır. Test tests/card-back.cjs.

## v383
Sayfa çubuğu: SVG ok (◀▶ glifi simetrik değildi), 48px düğmeler, menü açıkken #v padding 144px → çubuk metin ile menü arasında ortada. Alt menü tutamacı (vlgrab) metin dersinde yukarı çekince/dokununca rdMenu() (Okuma görünümü) açar. Yazı boyutu −/+ düğmeleri (rpSize, 14–36). Yeni yazı tipleri: El yazısı, Komik, Dar, İnce, Eğik, Geniş (sistem font yığınları; cihazda yoksa serif/sans'a düşer).

## v384
Alt menü tutamacı: ince çizgi yerine çıkıntılı sekme (104x27, yukarı ok), dokunma alanı büyütüldü; #v alt boşluk 166px (sayfa çubuğu sekmeye çarpmasın).

## v385
Kütüphane: lxContinueHtml(last,l) ortak fonksiyon; libBody home/playlist/feed/düzenleme dışında en üstte (aramanın üstünde) 'Kaldığın yerden devam et' kartı. Google Çeviri bağlantısı Android'de intent://...action.SEND (package com.google.android.apps.translate, TEXT=kelime, browser_fallback_url=web) — uygulama kelimeyi doğrudan alır; masaüstünde web URL. Test tests/lib-continue.cjs. (Telefonda doğrulanmadı.)

## v386
Okuyucuda (#syncbar) eşitleme uyarısı gizli (body.vlmode/rdpagemode). Sayfa sayısı (#vprog-count) kaydırıcı düğmesinin yerine geçti: pill, left:clamp(36px,var(--p),calc(100%-36px)), imleçle birlikte hareket eder; ::after yuvarlak düğme gizlendi.

## v387
İlerleme imleci yine boş yuvarlak; sayfa sayısı (#vprog-count) noktanın altında, imleçle birlikte. Üst sol düğme artık Geri (ok+köşeli parantez ikonu, lessonBack → goHome('back') = history.back, video dersinde konum kaydedilir); gerçek Ana sayfa '⋯' ders menüsünün en üstünde. Test tests/lesson-back.cjs.

## v388
Anlam satırı seviye düğmeleri (.slv button.on.lN): 1 sarı → 2 sarı-yeşil → 3 limon yeşili → 4 yeşil → ✓ koyu yeşil (daha doygun).

## v389
Kindle tarzı kelime altı anlam: Okuma görünümü > Okuma > 'Kelime altı anlam' (Kapalı/Öğrendiklerim/Hepsi), readerPrefs.gloss; lxWordGloss(box,l) readPaged'de fit kontrolünden önce çalışır; sarı kelimeler kendi tr'sinin ilk anlamı, 'Hepsi'nde mavi kelimeler Google (lxGlossFill önbellek) ile. Sadece sayfa modunda.

## v390
Hata: kelime altı anlam .w içine <i> olarak eklendiği için karta 'tollgeçiş ücreti' (kelime+anlam) gidiyordu → artık ::after + data-gl (textContent'e karışmaz). Anlam seçimi bağlama göre: cümle çevirisiyle senseOfCtx + pickPart (virgüllü parçalardan cümleye uyan). lxGlossAsk eklendi (async önbellek). Test tests/word-gloss.cjs.

## v391
- Öbek (entitled to) ile tek kelime (entitled) çakışması: öbek seviyesi kelimeden koyuysa öbek rengi kullanılır (markPhrases pw sınıfı, dataset.ow ile geri alınır).
- Öbek alt çizgisi arka plan gradyanı ile kesintisiz (boşluk dahil), gloss'lu kelimede metin altında; öbek üyelerine hasgl eşitlenir.
- Hata: .pl (çalma listesi kutusu) öbek sınıfıyla çakışıyordu (kenarlık/overflow:auto → baseline yukarı kayıyordu); #txt .w.pl sıfırlandı. gloss'lu kelime vertical-align:baseline.
- Test: tests/phrase-underline.cjs

## v392
- Sesli/videolu dersler (cues+au/yt, ör. Almanca) vlesson görünümünde açılıyor; v389-v391 özellikleri sadece readPaged'deydi. Artık kaydırma/sayfa/cümle modlarında da kelime altı anlam (vlGloss, scroll için IntersectionObserver), öbek çizgisi (cümle modunda markPhrases), CSS :is(#txt,#vls,#vpage,#vsent).
- İlerleme çizgisi: vlSmooth ile cümle içi kesirle akıcı (k+frac)/n; vlProgress başlangıç k/n.
- lxPhUnify ayrı fonksiyon. Test: tests/vlesson-gloss.cjs

## v393
- ORTAK KATMAN: lxDecorate/lxDecorateLazy (library.js) tüm okuma yüzeyleri; lxGlossRefresh; kurallar agent-notes/okuma-kurallari.md.
- Sınıf adları ad alanlı: öbek pk/pl/pn -> ph-k/ph-l/ph-b (.pl çalma listesi ile çakışıyordu).
- gapText Range tabanlı: sesli derste öbek çizgisi hiç çalışmıyordu (düzeldi).
- Yazım hatası yakalama: lxTypoSuggest (en: bitişik iki sözcük), kartta bant + 'Metinde düzelt', lxFixText (x.t + cues).
- Hızlı kelime altı anlam düğmesi (lxGlossPill/lxGlossCycle): çeviri düğmesinin yanında; sınıf lx-gl-pill (lx-tr-pill DEĞİL: testler ve toggle sayar).
- Testler: surface-parity, typo-fix-gloss-pill, run-all.sh, known-failing.txt (ağ gerektiren 8 eski kırık).

## v394
- Öbek: s0/s3 öbek çizilmez; çakışmada uzun öbek kazanır (kısmi çizim yok); iç köşeler yuvarlanmaz (ph-y); yeniden çağrılabilir temizleme.
- Uzun bas + sürükle ile çok kelime seçimi (tüm yüzeyler), tests/drag-select.cjs.
- Sesli ders alt çizgisi #vtl2 = okuma ilerlemesi (üst çubukla aynı).
- Testler: phrase-overlap, drag-select.

## v395
- Kelime altı anlam hızlı düğme menü açmadan döner: kapalı/sarı/mavi/mavi+sarı (yeni 'blue' modu).
- Anlam rengi currentColor; night/ocean temalarında vurgu renkleri koyu uyumlu.
- Cümleyi düzenle penceresi (lxOpenEditor) + aynı hatayı derste toplu düzeltme; lxRerender; testler sentence-editor, typo-fix-gloss-pill.

## v396
- Video sesli ders: `.vside` düğmeleri sola (YouTube dişlisi sağ üstte, seek bar altta; çakışma yok), 30px. Ses-only derste değişmedi.
- Alt çizgi `#vtl2` 2px, ilerlemeye göre renk (hsl 205→315). Kelime altı kalem `#vlpen` 2px, kısa (64–120px), renk akışlı.
- Gloss açıkken tüm yüzeylerde satır aralığı +.5 (`body[data-gloss]`, applyReaderPrefs set eder). Test: tests/video-layout-gloss-spacing.cjs

## v397
- Bilinen (s2) öbek artık çizilmez (yeşil çizgi kalktı). Kelime altı anlam: lv>=3 ve bağlamdaki anlam ilk/standart anlamsa gloss yok; farklı (2.+) anlam ise gösterilir.
- Kelime altı akan çizgi: ayrı #vlpen katmanı kaldırıldı (display:none); geçerli kelimede `.vl-flow` + `--wp` (kelime içi dolum) + `--wc` (renk). Tüm yüzeylerde aynı.
- İlerleme çubuğu rozetle çakışmaz (#v .vprog margin). Gloss pill'i cümle modunda çeviri/Tekrar yanında (.vsb).
- Testler: v397-fixes, pen-line yeniden yazıldı; phrase/parity fixture'ları lv güncellendi.

## v398
- Gloss kuralı (kullanıcı kararı): seviye 5 + bağlamdaki anlam ilk anlam ise yazma; seviye 5 değilse HER ZAMAN yaz; bilinen (s2/lv5) kelimenin başka (2.+) anlamı bağlamda seçilmişse onu yaz. (lxWordGloss: `known`, `lv>=5&&i===0`)

## v399
- Anlam başına seviye (`w.sl[i]`, kart "anlam seviyesi" ile ayarlanır) okuma yüzeylerine bağlandı: `lxSenseLv(w,i)`; bağlamdaki anlam seviyesi 5 ise gloss yazılmaz, 5 altıysa o seviyenin rengi+anlamı gösterilir (`lxSenseColor`, lxDecorate içinde). Test: tests/sense-level.cjs

## v400
- Video derslerde `.vside` 2x2 blok, solda, player yüksekliğinin %27'sinde (YouTube başlık satırı ile alt kontrolleri arasındaki boşluk). Ses-only derste değişmedi.
- Koyu temalarda (app dark, reader night/ocean) anlam renkleri `--m0..m4` açık tonlara çekildi; ipucu satırı ve seviye düğmeleri okunur. Test: tests/sense-contrast.cjs

## v401
- Tema değişiminde takılma: `lxThemeSwap()` (index.html) `html.theme-swap` sınıfıyla 350 ms transition/animation kapatır; applyTheme ve applyReaderPrefs (okuyucu teması değişince) çağırır. Ölçüm (4x CPU kısma): kare gecikmesi toplamı ~100–160 ms → 0–30 ms. Test: tests/theme-swap.cjs

## v402
- Tek tema listesi: THEMES'e cream/mint/ocean eklendi (app skin'leri). Okuyucu teması artık yalnız `readerPrefs().sepTheme` açıksa ayrı; kapalıysa `body[data-reader-theme]='app'` (uygulama temasını izler). pickTheme (ana ekran) ve readerGlobalTheme sepTheme'i kapatır. Eski okuyucu teması seçmiş kullanıcıda sepTheme otomatik açık (migrasyon). Menü: "TEMA" (global) + "Okuyucu için ayrı tema" anahtarı + (açıksa) okuyucu temaları. Test: tests/theme-unify.cjs; lang-theme 9 tema sayar.

## v403
- Durum çubuğu/alt çubuk: sabit `<meta theme-color>` (#0b1f3a lacivert) yerine `lxSyncBars()` (index.html) seçili temanın/okuyucunun `--bg` değerini meta'ya ve html arka planına yazar (MutationObserver: data-theme/skin/accent, body class/data-reader-theme). `viewport-fit=cover` eklendi (safe-area padding'leri zaten var). Test: tests/bars-color.cjs. Manifest theme_color statik kalır (ilk açılış/splash).

## v404
- Aynı dersin kopyaları birleşir: `lqDedupeLessons()` (lingqlib.js; `dedupeLib` ve içe aktarma sonrası `ensureCourses` çağırır). Anahtar: dil + başlık + metin (boşluk normalize). İlerlemesi/sesi en çok olan ders kalır, eksik alanlar kopyadan tamamlanır, ders lqid'li kopyanın kursuna taşınır, boşalan eski kurs silinir, silinen id'ler `D.gone`'a, `D.last/recent/playlists` yeni id'ye çevrilir. Aynı ad + farklı metin birleşmez.
- Kurs seviyesi: önce `c.lvl`, sonra kurs adındaki A1..C2/Beginner.., sonra ders seviyesi çoğunluğu (`courseLevel`).
- Sıralama: "Akıllı sıra" seviye varsa önce seviye (A1→C2), seviyesizler sonda; yeni "Seviyeye göre" seçeneği; "Elle" sırada ord yoksa seviye+ad; Seviyeler görünümünde her grup sıralı.
- Test: tests/lq-dedupe.cjs

## v408
- Ekle → Dosya: `multiple` seçim. Birden fazla .json ders paketi `importMany` ile sırayla (Başlangıç → Orta → İleri, sonra ada göre) eklenir; ilerleme çubuğu "i/n · dosya", sonda özet (yeni/güncellenen/sesli ders), bozuk dosya raporlanır ama diğerlerini durdurmaz, .json olmayanlar atlanır (tek tek eklenir). Sürükle-bırak (weblesson.js) çoklu dosya verir. Test: tests/multi-import.cjs

## v410
- Bug: feed.js (lingqlib.js'ten sonra yüklenir) global `tsOf(d)` (tarih) tanımlıyordu ve lingqlib'in `tsOf`'unu eziyordu; LingQ paketlerindeki gerçek cümle zamanları kayboluyor, dersler metin uzunluğuna göre tahmini zaman (cueEst) alıyordu. lingqlib'deki ad `lqTsOf` oldu.
- Yeniden içe aktarma onarır: `lqApply` derste cueEst varsa ve cueAl yoksa (elle/ses analizi/Whisper hizalaması yapılmamış) paketteki gerçek zamanlarla cue'ları değiştirir; çeviri, ilerleme (done/po) korunur. Yani Drive'daki lexora-lingq-*.json dosyaları Ekle → Dosya ile tekrar seçilince kopya oluşmadan zamanlar düzelir.
- Test: tests/lingq-ts-clash.cjs (eski kodla başarısız, yenisiyle geçer).
- Not: playlist.js/tts.js (ttsChunks, ttsStop), lemma.js/playlist.js (rowHtml), ankistats.js/audioalign.js (pct), dailylq/feed/lingq (card) aynı adlı fonksiyonlar taşıyor; IIFE içinde olabilirler, kontrol edilmedi.

## v411
- Ders bitişi: dinleme/video bitiş sayfasına (`vlFinish`) üstte kurs düğmesi ("📚 Kurs adı · Kursa bak ›"), altta "↻ Dersi tekrar dinle" (`vlReplay`: vlCarry time 0 + openL; tekrar dinlemede bitiş sayfası yine çıkar, `window._vlRe`) ve "📚 Kursu gözden geçir" (openC). Okuma bitişi (`lessonDone`) için aynı: kurs düğmesi + "↻ Dersi tekrar oku" (`lessonReplay`: pg/si=0) + kursu gözden geçir. Test: tests/finish-actions.cjs

## v412
- Özel isim (Rob): `lxPn` (lingq.js) büyük/küçük harf duyarlı karar verir; "Rob" ad, "rob" fiil kalır. Kesin kurallar kelime listede olsa bile geçerli: dersteki konuşmacı etiketi ("Rob:" en az 2 kez, `lxSpeakers`; Note/Question gibi etiketler `PN_LABEL` ile hariç), "I'm/my name is/called Rob" ipuçları (en/de/ru), elle işaret `D.pn['en:Rob']` = 1 ad, 0 ad değil (D anahtarı olarak senkronlanır).
- Ad kelime `w s3 sa pn` sınıfı alır (lavanta): altına anlam yazılmaz, yeni kelime/Tekrar sayılmaz. Kartta "👤 Özel isim olarak işaretle" ve "🔤 Özel isim değil" düğmeleri (`lxPnBtn`, `lxPnSet`).
- `tokHtml(t,l,ctx)`: sesli ders `vlWords` artık cümle bağlamını geçirir; önceden video/dinleme yüzeylerinde otomatik ad tahmini bağlamsız çalışıyordu.
- Test: tests/proper-names.cjs (6 yüzey x en/de/ru + kart düğmeleri).

## v413
- Özel ad rengi lavantadan pembe/gülrengine (`.w.sa`, `.lvc.lpur`; AGENTS.md stil satırı güncellendi). Ders kelimeleri panelinde "🌸 Özel ad / gereksiz?".
- Ana ekran "Bugünkü öğrenmen" kartı sıkıştırıldı (lexora-theme.css sonu, v413 bloğu): `.lx-hero` ızgara; head/body/info `display:contents`; coin yazısı halkanın üstünde, CTA seviye kartının altında, mobilde stat kutuları yatay. Kart 325 → ~260px. İşaretleme değişmedi. Test: tests/home-compact.cjs.

## v414
- İngilizce kısaltmalar (I'll, you're, they've, don't…): `lxContr` (lingq.js) yardımcı fiil tablosundan anlam/genişletme verir; `gtxTr`/`sentGtx` kısaltmayı artık "ill" diye çevirmez. Eski yanlış kayıtlar `lxFixContractions` ile bir kez düzeltilir (`D.contrFix`; eski değer `w.trOld`'a taşınır, silinmez). Test: tests/contractions.cjs.

## v479 (Claude, LingQ paketleri)
- `packPick(js)` (importer.js): Ekle → Dosya çoklu seçimde `x-parcaN.json` parçaları varsa aynı içerikli büyük `x.json` atlanır ve özet satırında söylenir. Sebep: Drive/Lexora'da lexora-lingq-ingilizce-kitaplar2.json (≈39 MB) ile 8 parçası aynı (aynı `at`, toplam boyut eşit); büyük dosya telefonda belleği zorlar.
- importPackData: paketteki LingQ kategorisi (`C.cat`) artık otomatik kategoriyi (`c.catAuto`) geçer; elle verilen kategoriye dokunulmaz. Seviye paketleri önce yüklenip lqAutoCats kategori koyunca konu paketlerinin (bilim, kitaplar…) kategorisi kayboluyordu.
- Test: tests/lingq-pack-pick.cjs

## v554 — Tekrar ekranı donması
- Neden: her cevapta (1) 54 MB'lık depo diske yazılıyordu, (2) 68 bin kart yeniden taranıyordu (DV++ ile memo düşüyordu).
- Çözüm: `lxSaveLazy` (yazma en geç 15 sn'de bir; kapanış/arka plan zaten flush eder), `lxAnsSave` (cevaplanan kartın üçlüsü cards-memo içinde yerinde güncellenir; Biliyorum/bury/askıya alma yapısal değişimdir → yeniden tarama), `newPool` önbelleği (`window.NPV` her save()'de artar), `senseRoll`/kardeş gizleme 68 bin taraması yerine `kök#n` aramasıyla.
- `D.day` (günlük sayaçlar) artık Drive ile eşitlenmez (sync.js SKIP_REST + uzaktan gelen `day` yok sayılır): başka cihaz eski sayacı geri yazıp yeşil sayacı 200'e döndüremez.
- Test: tests/answer-speed.cjs. Ölçüm (68k kayıt): cevap ~105 ms + 240 ms donma → ~28 ms, diske yazma cevapla birlikte yok.

## v555 — Tekrar ekranı seviye rozeti
- Üst çubukta `Sv N · X g` (kelime seviyesi · kartın aralığı). Seviye cevaptan sonra `lvFromSc`: aralık ≥21 g → 4, ≥7 g → 3, kısa → 2, öğrenme/yeni → 1. Kaydırma: ↑ Tekrar, ← Zor, → İyi, ↓ Kolay (cevap açıkken).
- v556: seviye rozeti renkli (1 kırmızı, 2 turuncu, 3 yeşil, 4 mavi)
- v557: AnkiDroid kart tarayıcısı (Sıralama Alanı/Vade/Kolaylık/Hatalar, uzun basış seçim), ⋮ Kontrol et alt menüsü (Boş Kartlar), Ayarlar kategori listesi (adSettings; görünüm=adLook).
- v560: Çalışma ayarları paneli (adStudySet): resim yeri (conf.imgPos both/front/back), her anlam ayrı/tek kart (conf.senseCards); kart ⚙ Deste ayarları + Ayarlar>Çalışma buradan açılır.
- v568: coin sistemi: Anki cevap derecesine göre coin (r1 .05/r2 .15/r3 .25/r4 .35, gr .5; rev eski ağırlık 18 Aralık öncesi), rütbeler (RANKS, rankOf), çalışma üst çubuğunda coin çipi, deste listesi altında coin/seri/rütbe satırı.
- v570: Yeni kart sırası = önem derecesi (lxImp: frekans sırası, yoksa ⭐ Siklik etiketi); sözlük sıralama etiketi 'Önem derecesi'; deste ayarlarında 'Önem sırasını kontrol et' (haftalık, D.impChk, deste listesinde 7 gün sonra uyarı); günlük yeni kart bir kerelik 1'e çekildi (conf.nd1).

- v574: Claude düzeltmesi anlam kartlarına (kelime#n) ipucu/tür/seviye/kategori taşımıyordu; claudefix + kidFix (anki.js) ile ebeveynden eşitlenir.

- v577: imgPos=back: arka yüzde resim artık "both" ile aynı şablon/yerleşimle (ayrı .vis eklemesi kaldırıldı).

- v578: lxPicShare (lemma.js): resmi olmayan kök kelime, resimli çekimli biçimin resmini ödünç alır (teddys→teddy); eklemeli, 6 saatte bir, dictList içinden.

- v580: kurs ekranı: "Biten dersler" varsayılan açık + altına "Tüm dersler (sırayla)" tam liste. (tests/lib-continue.cjs bu değişiklikten bağımsız olarak zaten FAIL veriyordu.)

- v581: LingQ/çalışma modları ↔ Anki tek ilerleme: lxStudyRes(k,r) (anki.js) — Öğren/Test/Yaz/Kart sonuçları w.sc planına ve w.lv seviyesine işler (otomatik: 20 dk içinde bir kez, vadesi gelmemiş doğru sayılmaz, yanlış=Tekrar; Kart modunda elle puan düğmeleri her zaman işler). Çalışma ekranında "Anki vadesi gelen / yeni" şeridi. Testler: tests/study-sync.cjs

## v582 — Yeni çalışma modları + tam ekran düzen
- modes2.js: Boşluk (karışık/seçenekli/yazarak, benzer çeldiriciler), Dikte, Hızlı tur (60 sn), Zayıf kelimeler. Hepsi `lxStudyRes` ile Anki planına işler.
- Çalışırken alt menü (#nav) gizli, main 100dvh; kompakt başlık + kayan mod çubuğu. Çıkış sol üst ✕.

## v583 — Derse git
- Ders ekranı üst çubuğunda ve menüde "Kurstaki dersler" (lessonJump): aynı kurstaki tüm dersler, mevcut ders işaretli, dokununca açılır. tests/lesson-jump.cjs

## v584
- Kart Onarımı: "Yalnız çalıştığım kartları indir" (lxClaudeExport(true), sc.reps>0 veya sc.t>0).

## v585
- newOrdered: cfx (Claude düzeltmeli) kartlar önce, sonra diğerleri; ikisi de önem sırasıyla.

## v586
- claudefix.js: lxAnkiReset (çalışılmış aktif kartlar → yeni+seviye 1; s!=1/susp/bury dokunulmaz; D.scUndo ile geri al; günlük yeni 30). study.js: so().ord (imp/lesson/level/rnd) + lxOrd; Öğren modu sırayı izler (quiz.js). tests/ankireset-order.cjs

## v587
- AnkiDroid ⋮ menüsüne "Planı sıfırla" / "Sıfırlamayı geri al".

## v588
- lxAnkiReset: eski formatlı (w.int, sc yok) kartları da sıfırlar; tekrar çalışınca ilk geri-al kaydını korur. newOrdered: cfx kartlar kendi içinde karışır, cfx olmayanlar sona (deyim karışımı hazırlanmamış kartları öne çekmesin).

## v589
- imgslots.js: Gemini resim kutuları önem sırasıyla (cfx önce); "Gemini için ilk 500" düğmesi (lxSlotExport(l,500)).

## v590
- Gemini bölümüne "Sıradaki ilk 30 eksik resim" listesi (hangi anlamın resmi eksik: "(2. anlam / 3)").

## v591
- Gemini dışa aktarım: kutu sayısı girişi (D.gslN), EN+DE birlikte düğmesi.

## v592
- lxSlotList: s!==1 veya susp olan kelimeler Gemini resim listesine girmez.

## v593
- Gemini listesi yeniden bilinen/askıdaki kelimeleri de içerir (önem sırası); özet satırında toplam / bilinen / çok anlamlı sayıları.

## v594
- Gemini dışa aktarım kapsamı: Çalıştıklarım / Bilinen-askıdaki / Hepsi (D.gslS, lxSlotList(l,scope)); hepsi önem sırasıyla; dosya adı kapsamı belirtir.

## v595
- Gemini resim bölümü bağımsız sayfa: lxGeminiSheet(l) (EN/DE sekmeli); Kart onarımı (bak) sayfasının en üstünde "Resimsiz kartlar → Gemini" düğmesi. lxImgSection(l) çıkarıldı.

## v596
- Gemini dışa aktarım: indirilen kutular D.gslSent ile işaretlenir, sonraki indirmede tekrar gelmez (resmi yüklenince otomatik temizlenir); "Gönderilenleri unut"; hızlı sayı düğmeleri 500–5000. tests/slot-sent.cjs

## v597
- Gemini bölümü: dil başlığı + EN/DE düğmeleri bölüm içinde, cümlesi olmayan anlamlar ismen listelenir (lxSlotList(l).noSent, tüm dil), sade toast.

## v598
- Gemini: "Daha önce indirdiklerimi hariç tut" onay kutusu (D.gslSkip, varsayılan kapalı → her indirmede en baştan N kutu); "İndirme kaydını sıfırla".

## v599
- Performans: Gemini kutu listesi önbellekli (lxSlotLite memo) ve ağır kart yalnız dışa aktarılan kutular için kurulur (lxSlotBuild); lxOrd önem puanı WeakMap önbelleği.

## v600
- Sözlük filtresi: Seviye çoklu seçim (f.lv = "1,2,k,ign"; dfLvSet, dfdSet toggle, dfClearLv). tests/dict-lv-multi.cjs

## v601
- Çekimli biçim (hiring) kart sayfasında: kökte resim yoksa kendi resmi gösterilir (pairsHtml). tests/form-own-image.cjs

## v602
- Çekimli biçim sayfası: önce kendi resmi, yoksa kök resmi.

## v603
- Kart iframe: 🇹🇷 bayrağı capture tıklamasıyla çalışır; gizli çeviri kardeşi boş/eksikse kelimenin extr değerinden üretir (anki.js cardHtml). tests/flag-translation.cjs

- v604: cümleye dokununca Türkçe çeviri açılır; otomatik ses seçenekleri (ön: kelime; arka: kelime/cümle/Türkçe/İngilizce, sırayla) Deste ayarları → Ses, çalışma ayarları ve kart ⚙ menüsü "Otomatik ses ayarı". tests/auto-audio.cjs
- v605: iki ayrı resim yükleme girişi aynı işi yapıyordu (lxPhotoImport=lxSlotImport); adları birleştirildi: "Gemini resimli paketini yükle".
- v606: Almanca kartlarda çeviri de İngilizce gibi 🇹🇷 bayrağının arkasında (eski strz notlar gösterimde lxFlagTr ile çevrilir; üreticiler bayraklı yazar).
- v607: kart iframe açılışında bayrak çevirisi zorla gizlenir (görünür/ham biçimli kayıtlar dahil); açılınca yeni satırda. tests/de-flag.cjs
- v608: cümle sonunda cümlenin dilinin bayrağı (🇩🇪/🇬🇧/🇷🇺, dokununca çeviriyi açar), Türkçe çevirinin sonunda 🇹🇷 (dokununca kapatır). Ses okumada bayraklar atlanır.
- v609: ders menüsüne "Dersin kursuna git" ve "Kursun biten dersleri" (lessonCourseGo). tests/lesson-course-go.cjs
- v610: bayrak çevirisi gizleme/işaretleme kartın her yerinde (#qa span), özel şablonlu modellerde de çalışır; cümle dokunuşu bayrağın bulunduğu bloğa bağlı.
- v611: bayrak/çeviri düzeni #qa olmayan (apkg) şablonlarda da: tüm body span taranır, gizleme .lxtr{display:none!important} sınıfıyla, açma .on sınıfı; şablon CSS ezemez. Ses okuması .lxtr atlar.
- v612: tüm dillerde kelime kartları (Kelime/Cümle/Türkçe alanlı modeller) standart BUILTIN şablonla çizilir; içe aktarılan modellerin şablon/CSS'i kullanılmaz (notlar değişmez). Notsuz kartlar da aynı bayrak yapısını kullanır. tests/std-template.cjs
- v613: cümle/çeviri düzeni cardHtml içinde (lxStdSent, DOMParser) kurulur; gizleme sabit head CSS, aç/kapa satır içi onclick. Kart içi betik hiç çalışmasa da doğru görünür. tests/static-flag.cjs
- v614: kart çalışma ekranında (#cf) Android çek-yenile kapalı (overscroll-behavior-y:none sayfa+kart; html.lx-card yedeği); ekran kapanınca geri açılır. tests/no-pull-refresh.cjs
- v615: Coin/istatistik (stats.js): LingQ gibi kelime değeri 'wv' (sıklık 1–4; LingQ 1×, her seviye 1×, bilinen toplam 5×; D.wcst en yüksek durum, tekrar kazanılmaz; 2026-12-20'den itibaren; o günden sonra lq/up/kn ağırlığı 0). coinsBy/COIN_SRC kaynak dökümü, allLangBox tüm diller, statLangs yeni dilleri kendiliğinden alır. logAct çağrıları kartın/dersin diline yazar. Bayraklar: 1 Kırmızı=resim hatası (imgGaps yeniden çizim, 🟥 Gemini dışa aktarma, resim gelince kalkar), 2 Sarı=metin hatası (🟨 Claude dışa aktarma lxClaudeExport('flag'), düzeltme gelince kalkar).
- Regresyon: `bash tests/run-all.sh` her yayından önce (tests/known-failing.txt'teki eski kırıklar hariç; v603'te de bozuk olanlar eklendi). tests/coin-symmetry.cjs en/de/ru/xx aynı sonuç.
- v616: Almanca isim kartlarında başlıkta artikel (lxHead/lxArticle: Kelime alanı → w.ar → art-de.txt [Wiktionary/german-nouns, CC BY-SA 4.0]; özel isim/deyim hariç). Kart + çalışma modları (lxHW). Yeni artikelli dil: LX_ART_RE + art-<dil>.txt. tests/de-articles.cjs (gerçek kartlarla).
- v617: çok anlamlı kartlar (Anki notlu dahil) standart şablonda her zaman yan yana numaralı resim düzeninde; her resim altındaki cümlede dil bayrağı + gizli çeviri. tests/multi-sense-layout.cjs (gerçek kartlar kickoff, intimate).
- v618: çalışma başlığı tek satır (✕ · kaydırılabilir modlar · ses simgesi); çalışma modlarında resim büyük ve cümlenin/kelimenin üstünde; Boşluk modu donması giderildi (smBlank önbellek + RegExp yerine metin arama: 68k kartta 4x yavaş CPU 63 sn → 1 sn); artikel dosyası açılışta yüklenir. tests/study-big-deck-speed.cjs
- v619: Günün kelimesi (revOne, rv.only) arka yüzünde çok anlamlı kelime için anlam başına seviye paneli (lxSensePanel/lxSetSenseLv): w.sl + anlam kartı (k#n) seviyesi/planı; kelime seviyesi = en düşük anlam. tests/wotd-sense-levels.cjs (gerçek kart die Band).
- v620: otomatik okuma sırası: emoji/bayrak okunmaz (lxSpeakable), telefonda o dilin sesi yoksa atlanır (lxHasVoice), synthesis-failed → bir kez yeniden dener, uyarı vermez; sıra iptali showCard başında (autoTts artık sırayı kesmez). tests/auto-audio-queue.cjs
- v621: çalışma resimleri köşesiz ve daha büyük, Boşluk seçenekleri sıkı; Eşleştir başlığında bayrak+tam ekran sağda yan yana, "Tur bitince ayarlanır" kalktı.
- TEST POLİTİKASI (Pilot, 19.12): her sürümde yalnız değişen alanın testleri; tam tur (bash tests/run-all.sh) 50 sürümde bir (son tam tur: v620 → sıradaki tam tur v670) ya da çok dosyaya dokunan büyük değişiklikte.
- v622: Kart onarımı tek ekran (tab repair, lxRepairScreen): dil seçimi, durum özeti, Claude ile metin, Gemini resim, katlanır Diğer araçlar (geri alma, kopyala-yapıştır akışı, eski JSON onarım + inceleme dosyası, Anki sıfırlama, raporlar). Sözlük ve Veri Merkezi'nde yalnız giriş satırı (.lx-rep-entry). Eski id'ler korunur. tests/repair-screen.cjs; next-batch testi yeni ekrana uyarlandı.
- v623: otomatik ses: sıra başında koşulsuz cancel kaldırıldı (Android cancel→speak yutma), gerekirse cancel+400ms; okunacak metin eski replay kuralıyla temizlenir; otomatik ses hata verirse oturumda bir kez ayrıntılı uyarı (hata·dil·ses) ve localStorage kelime-ttslog kaydı; elle okuma uyarısına dil/ses adı eklendi.
- v624: Ses testi (lxTtsTest) çalışma ayarlarında ve Otomatik ses penceresinde: ses listesi, otomatik sıra, en-US/de-DE deneme sonucu, son hatalar (kelime-ttslog). Otomatik okuma 3 sn içinde başlamazsa bir kez uyarı. tests/tts-test-button.cjs
- v625: otomatik okuma hızı 1 (telefonda en-US "English United States" sesi 0,9 hızda synthesis-failed veriyordu — şüphe); speak() hata sonrası yeniden denemede hız 1; Ses testi 0,9 hızı da dener.
- v626: ders okumada sağa/sola kaydırma pointer olayları + touch-action:pan-y (lxSwipe; Android touchend iptali şüphesi) — sayfa, eski sayfa ve cümle modu; kaydırma sonrası kelime kartı açılmaz. Alt çubuk 2. satır simetrik: kelimeler · ⋯ · AI (oynatın altında) · ayarlar · gizle (video da). Ayarlar sekmeleri Okuma · Ders · Çalış · Görünüm, son açılan sekme hatırlanır. tests/lesson-swipe.cjs
- v627: kelime altı anlam: tüm anlamların parçaları + eş anlamlılar cümle çevirisinde aranır (lxGlCtx), parantez yazılmaz, mavi kelimede çeviri adayları saklanır (lexora-gloss değeri "a|b|c") ve bağlama uyan seçilir; servis isteği en çok 3 eşzamanlı, başarısız olan boş kalmaz (sonraki çizimde yeniden denenir); geniş anlam kelimeye yan boşluk verir (lxGlSpace); takip kalemi anlamlar açıkken hep anlamların altından geçer. tests/gloss-context.cjs
- v628: anlam seviyesi kelime penceresinden değişince açık metindeki o kelimenin kelime altı anlamı/rengi hemen yenilenir (lxDecorRefresh, lxDecorate kutuları _lxDecB kaydı). tests/gloss-sense-known.cjs
- v629: kelime altı anlam zeminsiz (Kindle gibi): .w.hasgl:not(.ph) background-clip:content-box — renk yalnız kelimede.
- v630: ders ayarları menüsü: başlık seçili sekmeyi gösterir (OKUMA/DERS/ÇALIŞ/GÖRÜNÜM); Ders sekmesinde "Dersin kursuna git" ve "Kursun biten dersleri"; Çalış sekmesinde çalışma ekranındaki 9 mod aynı sırayla (bu dersin kelimeleriyle). tests/reader-menu-tabs.cjs
- v631: kelime altı/takip çizgisi: bağlamdaki anlam önce anlamın kendi parçalarında tam eşleşme (gizli karşılık sonra; white/beyaz 1. anlama kaymıyordu); renk ve kelime altı aynı anlamı kullanır (lxGlSense); bilinen kelime/anlam (s2, sl=5 ya da #n alt kartı s2) renksiz ve anlamsız; kelime penceresinde anlam seviyesi alt kartı (#n) da günceller; takip çizgisi kelimenin hemen altından (anlamın üstünden) geçer; düzgün saat (geri sıçrama/takılma yok, bayat zaman örneği sınırlı); başarısız mavi anlam yer kaydırmaz. tests/gloss-known-clean.cjs, tests/pen-flow-smooth.cjs. NOT: lingq.js içinde async lxCtxSense var, aynı adı kullanma.
- v632: ders ayarları Çalış sekmesi 3x3 kutucuk (simge+ad); sesli ders: okuma modu düğmesi üste (.vsb, çeviri/kelime altı düğmelerinin yanı, vlModePill, her modda), ^ (vlMini) alt barın üst sırasına → alt bar 5+5; sayfa modunda (#vpage) parmakla kaydırınca sayfa döner (vlPage); lxSwipe dokunmatik yedek (touchend, pointercancel olsa da). tests/vl-page-layout.cjs
- v633: takip çizgisi üstteki oynatıcı/düğme satırının altına giren kelimede çizilmez (vlTextTop: ekran ortasından ilk metin noktası; elementFromPoint ile kelime örtülüyse gizli); okunan satır görünür alandan çıkınca (elle kaydırma yoksa 3,5 sn) sayfa kayar; vlMark/vlKeepPageCueVisible üst kenarı vlTextTop ile hesaplar (yazı başlığın altında kalmaz). Kelime penceresi: bağlam anlamı (ctxI) kelime altıyla aynı (lxGlSense), ana ✓ ile anlam alt kartı (#n) da güncellenir, kapanınca kelime altı yenilenir; encCtx çeviri yoksa lessonTranslation. tests/pen-no-overlap.cjs, gloss-known-clean (e)
- v634: uygulama doğrudan bir ekrana (ders/kurs/...) açılınca geçmiş üst sayfalarla kurulur (lxRouteChain: ders→kursu→kurslar; navParent) → geri tuşu ana sayfaya değil üst sayfaya gider; ders rozetinde (rdCoinBtn) sayı gizli, yalnız halka. tests/back-parent.cjs
- v635: "Okunan cümlenin hepsini renkli göster" (readerPrefs.sentHl, varsayılan kapalı, Okuma > KELİME TAKİBİ altında; body.lx-senthl); kapalıyken sayfa/kaydırma modunda okunan cümle zemini/rengi yok. Akan çizgi tick: menü/pencere kapanınca (#vmm,#sh2,#sh dolu,...) vlFree=0 ve vlShowAny(vlIdx,true) → okunan yere dönülür, çizgi geri gelir. tests/sent-hl-resync.cjs
- v636: Okuma sekmesi sadeleşti: iç "Yazı tipi/Okuma" alt sekmeleri kaldırıldı (yazı ayarları Görünüm sekmesine taşındı); sıra: Kelime altı anlam → Kelime takibi (+takip et, +cümleyi renkli göster) → Çeviri → Sesli okuma → Kelimeye bakınca → Sayfa çevirince → Ders sesi. Anki ⋮ menüsünün ilk satırı "Kartı düzenle · artikel"; düzenleyicide Almanca artikel seçimi (der/die/das/yok, w.ar; "-" = artikel yok; Kelime alanındaki yanlış artikel de düzelir). tests/edit-article.cjs; rev-menu, list-gloss-size güncellendi; prefs-lesson-tab, settings-controls zaten kırıktı → known-failing.
- v637: okuma ayarları tek düzen (düz okuyucu = sesli ders): OKUMA MODU (rpModeHtml) → KELİME ALTI ANLAM → KELİME TAKİBİ (işaretle aç/kapa, stil A/B/C/zemin — "Kapalı" düğmesi yok, cümleyi renkli göster, sesli derste "sayfa sesle kaysın"=autoFollow) → (cümle oynatma / video altyazısı) → ÇEVİRİ → SESLİ OKUMA → KELİMEYE BAKINCA → SAYFA ÇEVİRİNCE → DERS SESİ. vl-menu-body iç kaydırması kaldırıldı (menü takılıyordu); Kurstaki dersler + Metin okuyucusunda aç Ders sekmesinde. Akan çizgi tick menü açıkken hiç iş yapmaz. tests/reader-menu-clean.cjs
- v638: PEMBE HATASI: markPhrases öbek uzunluğunu dataset.pn içine yazıyordu; vlRefresh pn=özel ad sanıp öbek kelimelerini "s3 sa pn" (pembe) yapıyordu → öbek alanı dataset.pln; vlRefresh özel ad/otomatik yoksay kuralını tokHtml gibi uygular (kullanıcı seviye/yoksay verdiyse o geçerli), hasgl korunur, kelime altı yeniden hesaplanır (lxDecorRefreshAll). Ayarlar menüsü içeriği ve Tamam düğmesi sekmelerle aynı sol/sağ kenarda (16px). tests/pink-phrase.cjs, reader-menu-clean (+kenar)
- v639: "Bilinen" sayısı (knownRoots) kökü öğrenilmekte olan biçim/anlam kartlarını saymaz (anlam alt kartları # hiç sayılmaz); ana sayfada Bilinen ve seviye rozetine dokununca sözlük yalnız bilinenlerle (D.df.lv=k) açılır (lxOpenKnown). Gerçek veride EN 15.394 → 14.514. tests/known-count.cjs
- v640 (bakım, tam test v639: 231 geçti, 6 yeni kırık düzeltildi): known-roots — anlam kartlarının hepsi (≥2) biliniyorsa kök sayılır; Ses testi düğmesi ikon (🔊 yok; study.js tek tırnak dizesinde dikkat); Metin okuyucusunda aç ikonu lxIcon; kısaltmaların kelime altı anlamı lxContr.gl (you are → -sin); testler güncellendi (anki-review Kartı düzenle, compact-reader-play vlModeIcon). Sonraki tam test ~v690.
- v641: (1) lingq.js:248 hatası — öbeğe ikinci dokunuşta sınır dataset.pi ile başka kutuya göre hesaplanıyordu → komşu kelimelerden bulunur, selText aralığı sınırlar. (2) kaydırma modunda (lxDecorateLazy) kutu _lxDecB kaydına girmiyordu → anlam ✓ sonrası lxDecorRefresh çalışmıyordu (Court/mahkeme sarı kalıyordu). (3) akan çizgi y: satır içi min artık satırın kendi konumuna göre (p2off, lk=offsetTop) → duraklatılmışken sayfa kayınca çizgi metinle kayar. tests/court-scroll-pen.cjs (3 hata eski kodda yeniden üretildi)
- v642: podcast sesi indirme (lxFetchAudio ve diğer ses indirici) için aracı listesi LX_AU_PROXIES: doğrudan, https, corsproxy.io, codetabs, allorigins, cors.eu.org; hata mesajı açıklayıcı. Ağ izni olmadığı için gerçek indirme burada denenemedi.
- v643: normal okuyucuda (seslendirme) akan çizgi yoktu → rdPen (#vlpen2 ortak): onboundary kelime konumu, yoksa süre tahmini, geri gitmez, satıra bağlı y, menü açıkken gizli, rdStop ile kapanır. "Cümleyi renkli göster" normal okuyucuda da (.rd2 .ss.on). Menü başlığı uzunsa kapat düğmesinin altına girmez; satır/seçim kutusu kenar boşlukları sıfırlandı. tests/reader-tts-pen.cjs
- v644: sayfa modunda son çeviri kesiliyordu: kelime altı/çeviri sayfa çizildikten sonra gelince satırlar uzuyor ve sayfa taşıyordu → MutationObserver taşma görünce LAY.pad artırıp yeniden ölçer (en çok 3 kez/sayfa); alt çubuğun gerçek yüksekliği --rdbar ile sayfa yüksekliğinden düşülür. BBC News yazılı haberlerinde indirilebilir ses dosyası yok; oynat düğmesi seslendirir. tests/page-under-bar.cjs
- v645: sesli okuma (normal okuyucu) sayfa/cümle bitince sonrakine geçip devam eder (rdAutoNextGo; ayar D.rdAutoNext "Sayfa/cümle bitince otomatik devam et", Sesli okuma bölümünde, varsayılan açık). Okunan cümle hiçbir modda yazı rengini değiştirmez; renkli zemin yalnız sentHl açıkken ve %8. tests/tts-auto-next.cjs
- v646: normal okuyucuda (seslendirme) B · Cümle çizgisi (okunan .ss.on altı çizili), C · Kelime atlama ve Kelime zemini (okunan kelime .vl-word-current) çalışmıyordu → rdPen stile göre; "Okunan kelimeyi işaretle" kapalıyken body word-style=off. tests/reader-tts-pen.cjs genişletildi
- v647: dersin kelimelerini çalış artık yeni Çalışma ekranında (tab=study, 9 mod üstte) ve yalnız o dersin kelimeleriyle: kelimeler penceresi (9 kutucuk, LX_STUDY_TILES ortak liste) ve ayarlar > Çalış (lessonStudyMode → lessonAllKeys → startLessonWordStudy); pool0 study+lessonWordStudy → ders kapsamı; ✕ derse döner (returnFromWordStudy); destelerden açılan çalışma kapsamı temizler. tests/lesson-study-new.cjs; lesson-word-study güncellendi
- v648: Gemini paketi yeniden yüklenince zaten yerleşmiş (birebir aynı) resimler "inceleme" sayılmıyor; hash karşılaştırması ile "zaten yerinde" sayılır ve mesajda ayrı gösterilir. floh "Resim alanı okunamadı" ayrı sorun, dosya görülmeden çözülemedi.
- v649: kelime penceresi başlığında Almanca isimler artikel + büyük harf (der Wettbewerb) — Anki kartıyla aynı. Pilot iki resim hatası gösterdi: wettbewerb (cümle resim yarışması, resim koşu kürsüsü) ve lateinischen (kulağakaçan resmi; ayrıca çekimli hal kartı, kök lateinisch olmalı) → kırmızı bayrakla sonraki Gemini paketine. tests/de-word-sheet-head.cjs
- v650: kırmızı bayraklı (resim hatası) anlamlar içe aktarımda boş sayılır (lxSlotPlan redOf: kökte flag=tüm anlamlar, #n alt kartta o anlam, biçimde tüm anlamlar) → yeni Gemini resmi incelemesiz eskisinin yerine geçer; yerleşince bayrak kökte, #n kartta ve biçimlerde kalkar. Akış: kırmızı bayrak → Kart onarımı > Kırmızı bayraklı kartlar dışa aktar → Gemini → Gemini .apkg yükle. tests/img-slots.cjs (5. senaryo)
- v651: kelime penceresinde (okurken + sözlükte) 🟥 Resim hatası / 🟨 Metin hatası aç-kapa düğmeleri (lxFlagRow/lxFlagSet, seviye satırının altında); sözlükte çoklu seçim: ☑ Seç düğmesi ya da kelimeye basılı tut → alt çubuk: kırmızı/sarı bayrak, bayrağı kaldır, görünenlerin hepsi, bitti (dSel). tests/dict-flags.cjs; dict-sense-sheet stub güncellendi
- v652: 🟩 yeşil bayrak (flag=3) "kontrol edildi": kelime penceresinde 3. düğme, sözlük çoklu seçim çubuğunda, Anki bayrak adında; sözlük süzgecine BAYRAK (🟩 kontrol edildi / ⬜ kontrol edilmedi / 🟥 / 🟨, anlam kartları dahil, lxFlagMatch); sözlük satırında küçük renkli bayrak işareti. tests/dict-flags.cjs genişletildi
- v653: bayrak konunca (kelime penceresi ya da çoklu seçim) sözlük satırı hemen yenilenir (lxDictRowRefresh) → renkli işaret anında görünür.
- v654: kırmızı bayrak Anki tekrar ekranından ya da kitaplık toplu seçiminden konunca DV artmıyordu → Gemini dışa aktarma listesi eski kalabiliyordu (2. tur düzeltme dışarı çıkmıyordu); ikisi de DV++ ve amod. img-slots testine 2. tur senaryosu eklendi.
- v655: Kart Onarımı düğme/metinleri markasız (Düzeltme dosyasını yükle, Son düzeltmeyi geri al, 'yapay zekâ sohbeti'); ChatGPT de aynı akışı kullanır.
- v656: Kart Onarımı: 'Düzeltilmemiş sıradaki 1000 kartı indir' (lxClaudeTodo: cfx'siz ana kartlar, lxImp önem sırası, çocuk kartları dahil; kalan sayısı düğmede). Her düzeltme yüklenince cfx işaretlenir, sonraki indirme otomatik sıradaki 1000'i verir. tests/claude-todo.cjs
- v657: yalnız s=1/2 kartlar 'düzeltilmemiş' sayılır (lxClaudeCheck bilinen kartı reddeder). docs/KART-DUZELTME-TALIMATI-CHATGPT.md: ChatGPT için eksiksiz denetim+düzeltme talimatı (kök, artikel, forms, pos/cefr/freq/category, anlam sırası/sayısı, cümle standardı+emoji, ipucu, from/drop, key/rev).
- Not: lxClaudeApply/aiApply kartın kelimesini (key, w.w) değiştirmez; çekimli kartları kök yapma henüz YOK (ChatGPT'ye 'KÖK DEĞİŞECEKLER' listesi isteniyor; sonra anahtar taşıma ayrı iş).
- v666 (claude): YouTube ekleme hata metni kısa Türkçe (ytErrTr: Supadata anahtarı geçersiz / Gemini kredisi bitmiş). Pilot'un sorunu kod değil: Supadata 'Invalid API Key' + Gemini prepayment bitmiş. Anahtarsız YouTube altyazı çekme (innertube/proxy) denenmedi: auto mode engelledi, yapma.
- v667 (claude): Supadata başka dil döndürürse (ör. ar) ve istenen dil availableLangs'ta varsa tam koduyla bir kez yeniden ister; yoksa mesaj ders dilini ve videodaki dilleri açıkça söyler.
- v668 (claude): Claude API artık Cloudflare Worker 'lexora' (claude-worker/) üzerinden: anahtar Worker secret ANTHROPIC_API_KEY, uygulama yalnız sunucu şifresi (LEXORA_PASS) tutar (kelime-ai.cpass, X-Lexora-Pass). Worker yalnız pilotkelime.github.io + şifre, yalnız Haiku/Sonnet, max_tokens≤8000. cOn() = ckey||cpass; eski ckey (doğrudan) hâlâ çalışır ama ayar ekranı artık şifre ister. Ödeme: Max planın aylık API kredisi. tests/claude-proxy.cjs
- v669 (claude): düğme denetimi (tools/deep-button-audit.cjs: her ekranda JS hatası, etkisiz, üst üste binen, tekrarlanan düğmeler; her tıklamadan önce temiz yükleme). Bulunan 3 gerçek hata düzeltildi: (1) AnkiDroid çekmecesi "Lexora'ya dön" go('home') ile geçersiz sekmeye gidiyordu → ekran değişmiyor, sonra ana sayfadaki Playlist/Güncel kartları açılmıyordu; adExit→goHome, go('home') artık goHome'a yönlenir. (2) Ayarlar > Tekrar ve deste ayarları yalnız Tekrar mod seçimini açıyordu → go('rev');revSettings(). (3) Ana sayfa "Öğrenmeye devam et" yazısı 390px'te düğmeden taşıyordu → font/padding. tests/button-fixes-669.cjs; ankidroid-deck testi yeni davranışa göre.
- v670: Removed the "Sözlük dilleri / Mavi kelimeye dokununca" lesson setting entirely at Pilot's request (UI in ai.js, lxDictMode/lxEnglishTerms/lxBindDictView in lingq.js, data-dict-view CSS in index.html). Word sheet shows Turkish + English as before. Old localStorage key `lexora-dict-view` is simply ignored. No data migration.
- v672 (claude): sözlük çoklu seçim çubuğuna '🗑 Sil' (dSelDel, confirm onaylı): kök + #n anlam kartları silinir, köke bağlı biçimlerin of bağı çözülür. tests/dict-flags.cjs. Drive eşitlemesinin silineni geri getirip getirmediği DENENMEDİ (editor delCard ile aynı yol).
- v673 (claude): sözlükte '🗑 N boş kaydı sil' düğmesi (lxEmptyWords/lxEmptyClean: anlam/cümle/not/resim/tekrar geçmişi olmayan, s!=3, bağlı olmayan kayıtlar; onaylı). Bunlar dictAll'da görünmediği için seçilip silinemiyordu.
- v674 (claude): 'yinelenen kelimeyi birleştir' asıl kart (gk) varken yanındaki hafif kopyayı (notsuz/resimsiz/geçmişsiz, ör. de:hähn-chen) siler; önceden cfx/tr farkı yüzünden hep 'korundu' deyip hiçbir şey yapmıyordu. Pilot'un gerçek verisiyle denendi: yalnız de:hähn-chen gitti, asıl kart aynı.
- v675 (claude): 'yinelenen birleştir' anahtarı çekimli, kelimesi kök olan tek kartı (en:ensconced→ensconce, en:tushes→tush) düzeltilmiş (cfx) olsa da kök anahtara taşır, eski biçim köke bağlanır. Pilot'un verisinde: 3 grup → 0, atlanan yok.
- v676 (claude): Sözlük filtre sayfası sadeleşti (eşit ızgara, emoji yok; Kaynak / zayıf anlam / gizli karşılık seçenekleri kaldırıldı, dfNorm kayıtlı eski değeri sıfırlar). Veri Merkezi sade: açıklamalar ekranda yok, (i) noktası (lxI/lxInfo balonu); düğmeler .lx-pair ile eşit çift; Drive kartı kısaldı. id'ler ve onclick'ler aynı. CSS: dosya sonunda 'v676' bloğu (.dfx2, .lx-i, .lx-ipop, .lx-pair, .lx-data2).
- v677 (claude): v676'da bilgi noktasına verdiğim .lx-i sınıfı lxIcon'un kendi sınıfıyla çakışıp TÜM ikonları daire içine almıştı; sınıf .lx-info oldu. DİKKAT: .lx-i ikon sınıfıdır, başka amaçla kullanma.
- v678 (claude, kütüphane oturumu): KÜTÜPHANE YENİ DÜZEN — yeni dosyalar libshelf.js + libshelf.css (index.html ve sw.js CORE'a eklendi). library.js'e dokunulmadı; libBody/libViewMenu/libSortMenu/libSortSet/crowHtml/libSet/libCatOpen/lxHomeCats libshelf.js'te yeniden tanımlanır (library.js'teki eski gövdeler artık çalışmıyor; kütüphane listesini değiştirecek ajan libshelf.js'i düzenlesin). 11 maddelik "Görünüm" menüsü kalktı: arama + süzgeç düğmesi, tek satır sekme (Tümü/Video/Sesli/Okuma/Listeler | Güncel/Playlist), Kurslar/Dersler anahtarı, kısa sıralama (Akıllı, A–Z, En yeni, İlerleme, Elle). Süzgeç sayfası: Seviye (çoklu), Durum, Kategori, Etiket; seçim localStorage 'lexora-libf' (cihazda, D'ye yazılmaz). Kategoriler yalnız GÖSTERİMDE birleşir (lxCatName: Haberler/Haber→Haber, Bilim-Teknik→Bilim ve Teknoloji, Kitaplar/Hikâye→Kitap ve Hikâye …); c.cat verisi değişmez, kategorisiz kursa lqCatOf ile öneri gösterilir. Eski libView adları (levels/categories/recent/tags) libNorm ile yeni düzene çevrilir. Kütüphanede "Son çalıştıkların" rafı ve "Otomatik kategorile / Ders ekle" düğmeleri yok (ana sayfada ve + menüsünde duruyor). tests/lib-shelf.cjs (EN/DE/RU, açık+koyu); lib-view-menu, lib-sort, home-categories, home-continue, lq-cats, lq-dedupe yeni düzene göre güncellendi. NOT: tests/bulk-delete.cjs bu işten önce de kırıktı (v675'te doğrulandı).
- v679 (claude): Ekle/Video ekranlarında başlık altı açıklamalar (small.lx-add-desc, details içi ilk small) lxAddTidy ile (i) noktasına taşınır; kaynak HTML aynı. Menü taraması: 13 ekranda 354 işleyici, eksik fonksiyon yok; ~160 düğmeye tıklama, JS hatası yok.
- v680 (claude, kütüphane oturumu): kütüphane türleri artık DERS bazında (libLKind: keys→liste, YouTube→video, au/auLocal→sesli, diğer→okuma). Eski courseKind kapaklı (t.cover) her dersi "liste" sayıyordu → LingQ kursları Listeler'e düşüyordu; Video/Sesli/Okuma sekmesi o türden en az bir dersi olan kursları, Dersler görünümü yalnız o türün derslerini gösterir. Sekme sırası: Güncel, Playlist | Tümü, Video, Sesli, Okuma, Listeler. Sıralama sayfasında "Akıllı sıra nasıl çalışır? (i)" bilgi noktası (lxI). tests/lib-shelf.cjs genişletildi.
- v681 (claude): sync.js — idleSide(): kelime çakışmasında bir taraf hiç çalışılmamış (sc.lr yok, reps/t 0) ve içerik düzenlemesi daha yeni değilse, çalışılmış taraf sormadan kazanır (s/susp/flag/kimlik aynı, lv ≤1 ya da aynı olmalı; D.scUndo ile sıfırlanan kart eski tekrarla geri alınmaz). Kaybeden sürüm syncConflictCopies'e auto:true ile yazılır. Çakışma panelinde daha yeni kayıt ana düğme + "· daha yeni". Diğer tüm çakışmalar eskisi gibi sorulur. tests/sync-word-merge.cjs genişletildi.
- v682 (claude): DERS ÇALIŞMA EKRANI (okuma/dinleme/izleme) yenilendi; hepsi library.js + lexora-theme.css sonundaki 'v682' bloğu.
  - Video üstü düğmeler (.vside): zeminsiz beyaz simge (YouTube gibi), sol üstte dikey; alttaki 58px boş (YouTube ilerleme çubuğuna binmez).
  - Videosuz ders (ses / yalnız metin): body.vl-novideo → üstteki kutu (.vlplayer) yok.
  - Alt oynatıcı TEK SIRA (.vlctl-left/.vlctl-right display:contents): hız, geri, oynat, ileri, [videoyu küçült], [metinde: mod], kelimeler, AI, ayar. ⋯ (lessonMenu) Ayarlar > Ders > 'Diğer'e taşındı. .vlctl-collapse yalnız gizliyken görünür (geri getir); kulpa dokunmak = gizle, yukarı çek = konum çubuğu (vlCtlStep).
  - Sesli/videolu derste SAYFA MODU yeniden yazıldı: bütün cümleler #vpage içinde, CSS sütunlarıyla ekrana sığan sayfalar (#vlpagescroll overflow:hidden, yatay scrollLeft). VPS=8 sabiti YOK. vlPgGo/vlPgOf/vlPgFirst/vlPgCount/vlPgWatch. Elle sayfa çevirmek sesi ATLATMAZ (vlFree=1, 'çalana dön' düğmesi); çalan kelime sayfadan çıkınca sayfa kendiliğinden döner (vlPageFollow). İleri çevirince sayfadaki maviler bilinen olur (D.rdAutoKnown, undoBar ile geri alınır; metin okuyucudaki turn() ile aynı kural). '✓ Sayfa bitti' düğmesi ve alt açıklama yazıları kaldırıldı; alt satır: ‹ Sayfa n / N › (#vpgnav).
  - Son sayfada / son cümlede ileri = ders bitişi (vlFinish, rdFinish). Bitiş ekranlarında lxFinishStudyHtml: Öğren / Kart / Eşleştir / Test + kelime listesi. Sayfa modunda vlFinish yalnız görünen sayfanın mavilerini bilinen yapar (tüm dersi değil).
  - KELİMEYE DOKUNMA: lxWordTap(span,box,src,l) → küçük anlam balonu (#lxpk): anlam (bağlama göre), yeni kelimede anlam adayları (dokun = 1. seviye + o anlam), 1-4/✓/yok say (lxQuickLevel). Çok anlamlı ya da köke bağlı kelimede seviye düğmesi yok, 'Sözlük ›'. Aynı kelimeye 2. dokunuş ya da 'Sözlük ›' = eski tam kart (cardAt). Altı yüzeyin hepsi lxWordTap kullanır; yeni yüzey eklenirse cardAt yerine lxWordTap çağır.
  - Akan çizgi/otomatik kaydırma alt sınırı artık alt çubuğun üstü (vlBarTop), ekranın altı değil → çizgi çubuğun arkasında kalmıyor.
  - Testler güncellendi: vl-page-layout, vl-mode-switch, player-gesture, card-close-resume, word-gloss, drag-select. Gerçek YouTube oynatıcısıyla DENENMEDİ (oturumda youtube.com kapalı; sahte oynatıcıyla sınandı).
- v683 (claude): içe aktarılan içerik seçili dile değil KENDİ diline gider. importer.js başında ortak yardımcılar: lxTextLang(metin,yedek) (webLang), lxWordsLang(kelimeler,yedek) (sözlük/sıklık eşleşmesi, artikel, Kiril), lxCourseFor(l) (seçili dil değilse o dilin "Derslerim" kursu), lxLandLang(l) (uygulama o dile geçer + bildirim). Kullananlar: addText, imp (kelime listesi), importGo (PDF/EPUB/DOCX/TXT/SRT), lingqCsv, webSave, importYoutubeLesson (ders dili = altyazı dili; Supadata istenen dil yokken en/de/ru dönerse kabul; Gemini dökümü konuşulan dili yazar; video başka dilde kayıtlıysa yeniden eklenmez). .apkg (apkgLang) ve Gemini resim paketleri (v544) zaten kendi dilini buluyordu, dokunulmadı. Karar verilemezse (çok kısa / Türkçe / bilinmeyen kelimeler) seçili dil kullanılır. YENİ içe aktarma yolu ekleyen ajan bu yardımcıları kullansın. tests/import-lang.cjs. tests/youtube-import.cjs bu işten önce de kırıktı (known-failing).
- v684 (claude): 'Buradan oynat' (kelime penceresi > Cümlelerim) metin derslerinde cümlenin kendi sayfasını açar: başka derste bulunan cümlelerde sayfa bilgisi yoktu → ders kaldığı yerden açılıyordu. playFrom(id,v,pg,s,word) → lxSentPos (birebir / boşluğa dayanıklı / cümle başı / kelime) po+pg+si ayarlar, lxSentFlash cümleyi 3,5 sn sarı vurgular (.ss.lx-seenhit); bulunamazsa toast. tests/seen-play-jump.cjs. Videolu (v'li) yol aynı.
- v685 (claude): kurs ekranı ders kartı (lessonRow, .lgrid .lrow2[data-i]) yeniden dizildi, yalnız CSS (lexora-theme.css sonu): 104×78 kapak solda, başlık (2 satır) + bilgi + ilerleme sağda (.li display:contents), etiketler ve düğmeler (.lbt, 46×44) altta tam genişlikte. v440'ın %34 genişlik/uzayan kapak kuralı bu kartta geçersiz; lrowHtml (data-i'siz) kartları aynı kaldı. Markup/id/onclick değişmedi.
- v686 (claude): (1) KURS EKRANI DERS KARTI LingQ düzeni (v685 düzeni kaldırıldı): lessonRow markup değişti → .lrow2.lx-lc: tam genişlik 16:9 kapak (üstünde lnum: yeni/öğreniliyor/bilinen), altında .bar3, başlık + tek ⋯ düğmesi (.lx-lc-more → lessonMenu), iki bilgi satırı (.lx-lc-m: etiketler · seviye / %yeni kelime · süre ya da sayfa). Karttaki ♪ ↗ 🏷 🗑 düğmeleri YOK; hepsi lessonMenu'de (♪ Playlist'e ekle/çıkar eklendi, .lx-plbtn sınıfı menüde). ▲▼ (D.curEdit) başlığın yanında. CSS lexora-theme.css sonunda. (2) SÖZLÜK 'Çalış' düğmesi (#dstudy, sağ altta): süzülen/aranan listenin anlamı olan ilk 500 kelimesiyle Çalışma ekranı (dictStudyKeys/dictStudyBtn/dictStudyGo; lessonWordStudy={lesson:{dict:1},keys,dict:true}; ✕ → sözlüğe döner). Ayarlar > Sözlük: 'Sözlükte “Çalış” düğmesini göster' (D.dictStudyBtn, varsayılan açık). tests/dict-study-btn.cjs; playlist testi ⋯ menüsüne göre güncellendi.
- v687 (claude): SÖZLÜK — (1) süzgeç sayfasına KONU bölümü: kartların category alanından (/"," ile ayrılanlar ayrı konu) en çok geçen 40 konu, çoklu seçim; f.cat='havacılık|hukuk' (DFK dışında, ayrı ele alınır: dfCatSet, lxCatKeys/lxCatOf (biçim → kökün konusu), dictCats(l) DV önbellekli, dictMatch'e eklendi, dfBar'da ✕ çipleri + dfClearCat). (2) çoklu seçim çubuğunda '☑ Çalış' (dSelStudy → dictStudyGo(keys)): seçilen kelimelerle Çalışma ekranı. tests/dict-topic-study.cjs. Yakın adlı konular (Hukuk / Hukuki) birleştirilmedi.
- v688 (claude): ANA SAYFA 'Kaldığın yerden devam et' → 'Çalışmaya devam et' (lxContinueHtml library.js): son çalışılan 10 ders (D.recent; artık 120 tutulur) yatay rafta, LingQ kartı (.lx-controw .lx-cc: 16:9 kapak + lnum sayıları, yeşil ilerleme, başlık, kurs adı, %yeni · süre/sayfa, ⋯ = lessonMenu). Ana sayfadaki ayrı 'Son çalıştıkların' rafı kalktı (lxWorkedShelf skip verilince boş döner; 'recent' görünümünde duruyor). 'Tümünü gör' → libView='cont' (lxContView: ← geri, arama, Dersler/Kurslar, sıralama D.contSort: Son açılan/Son eklenen/En eski/Tamamlanmamış/Tamamlanan/Yeni kelime %/A–Z); libshelf.js libBody başında yönlendirme. Testler başlığa göre güncellendi (home-continue, lib-continue, lib-view-menu, card-symmetry). NOT: tests/reader-delete.cjs bu işten ÖNCE de bozuk (okuyucuda .vl-more-btn yok, v682).
- v689 (claude): VİDEO/SES DERSİ EKRANI metne daha çok yer: (1) video üstündeki .vside (oynat/hız/kelimeler/ayar — alttaki çubuğun aynısı) yalnız tam ekranda görünür (CSS :not(:fullscreen)); (2) üst satırdaki kırmızı YouTube düğmesi (vlYoutubeMini) hem kaydırma/sayfa hem cümle modunda kaldırıldı — Ayarlar'da 'YouTube’da devam et' ve video üstündeki 'Kaldığın yer' kalıyor; (3) 'Video / Ses kaydını aç' satırı (vlMediaBar) ekrandan kalktı, Ayarlar > video bölümüne '🎧 Ses kaydını aç / 🎬 Videoyu aç' düğmesi olarak taşındı; yükleme hatası mesajı toast; (4) çeviriler (#vls .str, #vpage .vps-tr, #vsent .str, #txt .rdtr) kutusuz, sol çizgisiz, metinle aynı hizada. tests/vl-max-space.cjs; sense-contrast vside kontrolü güncellendi. tests/mode-head.cjs bu işten ÖNCE de bozuktu.
- v690 (claude): Pilot'un v689 geri bildirimi: (1) video üstü .vside GERİ geldi ama solda ortada YATAY tek sıra, koyu yarı saydam şerit (YouTube'un sol üst logosu ve alttaki süre/çubuk alanına binmez), boşta %35 görünür; (2) eski YouTube düğmesinin yerinde video ⇄ ses kaydı düğmesi (vlMediaPill, .vl-media-pill; yalnız hem video hem au olan derste; kaydırma/sayfa/cümle başlıklarında). Ayarlar'daki aynı düğme kaldırıldı (tekrar olmasın); 'YouTube’da devam et' Ayarlar'da duruyor; (4) v689'un kutusuz çeviri kuralı GERİ ALINDI (eski kutulu çeviri kalır); metin kenara yakın: body.vlmode/vlpagemode main padding-inline 6px, #vlpagescroll margin 0, #vpage padding 2px (metin 16px → 8px), çeviri kutusu iç boşluğu 7px. tests/vl-max-space.cjs güncellendi.
- v691 (claude): v690'ın iki hatası düzeltildi. (1) SAYFA MODU KAYMASI: #vpage'e verdiğim 2px iç boşluk sütun genişliğini 4px daralttı, sayfa adımı (vlPgStep) her sayfada 4px kaydı → 28. sayfada metin ~110px yana kaymış, yandaki sayfa görünüyordu. DİKKAT: #vpage'e yan padding/margin VERME; kenar boşluğu #vlpagescroll margin'i ile ayarlanır (şimdi 2px). (2) video üstü .vside yatay şeridi YouTube'un ortadaki oynat düğmesine biniyordu → solda ortada 2×2 küçük kutu (oynat, hız / kelimeler, ayar). tests/vl-page-align.cjs (4 sayfada hizayı ölçer; eski hatayla denendi, yakalıyor).
- v692 (claude): DERS EKRANI düzeni (hepsi CSS, lexora-theme.css sonu; markup aynı). (1) ÜST ÇUBUK ince: .vtop 70→48px, ilerleme çizgisi 12→5px, tutamak 26→16px, geri/kurs düğmeleri 58→44px, coin halkası 52→38px (iç 31px). Okuma ve video ortak (.lq5). (2) VİDEO kenardan kenara (100vw, köşesiz) → 374×210'dan 390×219'a. (3) VİDEO ÜSTÜ DÜĞMELER (.vside): solda yukarıdan aşağı, zeminsiz, tam görünür; oynarken 3,2 sn sonra TAMAMEN gizlenir (opacity 0 + pointer-events none), duraklatınca görünür kalır. Geri getiren: onStateChange, #vlbox pointerdown, ve pencere 'blur' (iframe'e dokunuş; sonra odak geri alınır). (4) ALT ÇUBUK simetrik ızgara, order ile: hız, kelimeler, ⟲5, OYNAT (tam ortada, 52px), 5⟳, AI, ayar, [videoda: küçült oku en sağda]; kulp ortalandı (transform eziliyordu → margin-left:-60px). Genişletilmiş (.vl-ctl-exp) ve gizli (.vl-controls-collapsed) hâller eski düzende. (5) hız seçenekleri: 0.6, 0.7, 1.1, 1.2 eklendi. tests/vl-overlay-hide.cjs. Önceden de bozuk olanlar (bu işten bağımsız): reader-menu-v223, compact-reader-play (kaynak dilimleyen testler).
- v693 (claude): ders ekranı ince ayar (CSS): video üstü .vside SOL ÜSTTE 2×2, 46px büyük düğmeler, zeminsiz (YouTube'un süre yazısı ~110px ve kırmızı çizgisinin üstünde biter; duraklamışken YouTube kanal logosunun üstüne gelir — Pilot'un isteği); üst çubuk: çıkış simgesi 34px, ilerleme çizgisi 6px yukarı / sayı 8px aşağı (yapışmasın), coin halkası coine yapışık (iç zemin şeffaf, 40px); alt çubuk kulpu çubuğun ÜSTÜNDE küçük sekme (oynat düğmesine binmiyor). Testler güncellendi.
- v694 (claude): (1) HATA düzeltildi: v692'deki order kuralları (.vl-back/.vl-forward) genişletilmiş oynatıcının (.vlx-r1) düğmelerini de sıralıyordu → oynat solda kalıyordu; order kuralları artık yalnız .vlctl-left/.vlctl-right çocuklarına. Genişletilmiş oynatıcı: geri · OYNAT (76px, dolu) · ileri ortada. (2) alt çubuk sırası: kelimeler, hız, ⟲5, OYNAT, 5⟳, AI, ayar, [küçült]; çubuk 65→74px, düğmeler 50px, oynat 58px. (3) video üstü .vside: hız düğmesi (#vspd) yerine tam ekran/yan çevir (.vl-fs-btn → vlFull(true)); hız alt çubukta. (4) cümle modu üst satırı Video/Ses düğmesi varken taşıyordu → Tekrar yalnız simge, boşluklar dar. (5) Ayarlar > Görünüm > SATIR ARALIĞI: − kaydırıcı + (1.10–2.40, 0.05 adım, rpLine) + üç hazır seçenek.
- v695 (claude): (1) KAYDIRMA modu = SAYFA modu görünümü (tek fark yön): #vls .vs kenarlıksız/dolgusuz, çeviri (#vls .str) sayfa modundaki .vps-tr ile aynı işaret (sol 3px çizgi + hafif zemin, .82em italik); cümle aralığı ve sol hiza piksel piksel aynı, satır aralığı ayarı ikisini birlikte değiştirir (tests/vl-scroll-page-same.cjs). Aynı çeviri işareti düz okuyucuda da (#txt .rdtr). (2) ders ekranı coin'i emoji değil kendi SVG'miz (LX_COIN_SVG: rakamsız altın para + Lexora kitap/yıldız), halkaya yapışık; .vtop sağ boşluğu arttı (coin kenardan kırpılmasın).
- v696 (claude): alt çubukta videoyu küçült oku (.vl-mini-btn) çubuğun içinden çıktı → sağ üstte, ayar düğmesinin tam üstünde küçük cep (position:absolute, top:-22px). Çubuk artık hep 3 + OYNAT + 3 (kelimeler, hız, ⟲5 | 5⟳, AI, ayar), düğmeler 44px, AI ile ayar arası açıldı. Kütüphanedeki devam bölümü de v688'den beri 'Çalışmaya devam et' (aynı lxContinueHtml).
- v697 (claude): (1) SAYFA MODU: çeviri görünürken cümle + çevirisi bölünmez blok (#vpage .vps:has(>.vps-tr:not([hidden])) → display:block; break-inside:avoid) → son cümlenin çevirisi öbür sayfaya kaymaz. tests/vl-page-tr-together.cjs (3 ekran/yazı boyutu; önce 5/39/11 kopuk çift, şimdi 0). (2) cümle modu kelime listesi Pilot'ta dev görünüyordu: readerPrefs.listSize elle 34 (en büyük) kalmış. Tek seferlik D.listFix697: listSize > size×1.1 ise silinir → otomatik (yazı boyutunun %95'i; anlam %74). Elle ayar yeri aynı: Ayarlar > Görünüm > 'Kelime listesi boyutu'.
- v698 (claude): cümle modu OTOMATİK oranlar (asıl cümle %100): çeviri %88 (eski %95), kelime listesi kelimesi %80 (eski %95), listedeki anlam %64, seviye yuvarlağı listeyle orantılı. Değişen yerler: lexora-theme.css (--list-size yedeği), library.js (rpListSize/rpSync/kaydırıcı: p.size*.8), appearance.js fallback. Elle ayar aynı (Ayarlar > Görünüm > Kelime listesi boyutu; '↺ Otomatik (cümlenin %80’i)' ile geri döner). tests/list-gloss-size güncellendi. lv-picker ve proper-names testleri bu işten ÖNCE de zaman aşımına uğruyordu.
- v699 (claude): (1) SAYFA MODU KAYMASININ ASIL NEDENİ: vlPgStep clientWidth (tam sayıya yuvarlar) kullanıyordu; ekran genişliği kesirli telefonlarda (Pilot'unki) her sayfada ~0,4px birikip 50. sayfada metni ~20px sağa itiyordu. Artık getBoundingClientRect().width. tests/vl-page-align.cjs kesirli genişlikle (371.43px) dener; eski kodda 17/33px kayma veriyor. (2) alt çubuk cepleri: ORTA cep (.vlgrab) aşağı ok ⌄ = çubuğu gizle (davranış zaten vardı, görünmüyordu); gizliyken sağ alttaki ⌃ geri getirir. SAĞ cep (.vl-mini-btn) küçük video simgesi + ok = videoyu küçült/büyüt. (3) sayfa çubuğu (#vpgnav) ceplerin altında kalmasın: ‹ ve 'Sayfa n/m' solda, › orta cep ile sağ cep arasında; --lx-bar vlmode'da 84px (çubuk 74px oldu). DİKKAT: #vpgnav margin-bottom'u çubuğa yer ayırır, ezme.
- v700 (claude): alt çubuk ORTA cebi video dersinde çift ok (zemin resmi, tam simetrik): sol yarı ⌃ = bir adım büyüt (genişletilmiş oynatıcı), sağ yarı ⌄ = bir adım küçült (çubuğu gizle); genişlemişken ve düz okuyucuda tek ortalı ⌄. Sürükleme aynı. SAĞ cep eski sade oka döndü (video simgesi kaldırıldı). Sayfa satırı yine ortalı (‹ Sayfa n/m ›), ceplerin ÜSTÜNDE (margin-bottom = --lx-bar + 20px, satır 30px).
- v701 (claude): (1) AYARLAR MENÜSÜ (readerPrefsMenu) açılır bölümler: rpAccordion(m,tab) çizimden SONRA düz listeyi (small başlık + ardındakiler) <details class="rp-sec"> kartlarına sarar; özet satırı BAŞLIK · seçili değer · ok; aynı anda tek bölüm açık, açık bölüm ve kaydırma yeniden çizimde korunur (window.rpSecOpen[sekme]). Okuma ve Görünüm sekmelerinde; Ders tek bölüm olduğu için düz, düğmeleri 2 sütun eşit ızgara (.rp-lesson-acts). id'li başlıklar (rpsz/rpls/rpgs/rpln) özetin içinde, rpSync aynen çalışır. Bölüm içi: .row düğmeleri eşit ızgara, çeviri/ses satırları hizalı. (2) Görünüm sekmesi: iç içe 'Yazı ve metin görünümü ›' düğmesi kaldırıldı (lxTypeOpen duruyor, sözlükteki Aa'dan açılır); üstte yapışkan canlı ÖRNEK (.rp-preview: cümle + kelime altı anlam + çeviri + liste satırı, --reader-size/--reader-line/--gl-scale/--list-size ile). (3) HATA: v692–v700'de düz metin okuyucusunun alt çubuğu (.rdctl) ızgara kurallarına girip İKİ SATIRA bölünmüş, sayfa satırı arkasında kalmıştı → .rdctl video dersiyle aynı tek sıra simetrik düzen (kelimeler, hız, ⟲, OYNAT, ⟳, mod, AI, ayar). tests/rd-bar-one-row.cjs.
- v702 (claude): (1) OKUMA YAZISI varsayılanı Kindle gibi: boyut 17px (eski 19), satır aralığı 1.6 (eski 1.65); kaydırıcı 10–24 (17 tam ortada), '↺ Varsayılan (17)' düğmesi. Tek seferlik D.sizeFix702: kayıtlı boyut >17 ise 17'ye, satır >1.6 ise 1.6'ya iner (sonra elle ayarlanan korunur). (2) ALT ÇUBUK CEPLERİ — ORTA cep tek ok, çekmece: normalde ⌃ = büyük oynatıcıyı aç, açıkken ⌄ = kapat (düz okuyucuda orta cep yok). SAĞ cep = .vlctl-collapse (onclick vlSeqStep): video+çubuk → video gizlenir → çubuk gizlenir → çubuk gelir → video gelir; videosuz derste / düz okuyucuda çubuk gizle ↔ göster. Simge sıradaki adımın yönü (vlSeqIcon). Çubuktaki eski .vl-mini-btn gizli (vlMini fonksiyonu duruyor). Testler güncellendi (vl-overlay-hide: sıra V0B1 V0B0 V0B1 V1B1; player-gesture; rd-bar-one-row).
- v703 (claude): açılır mod menüsü (#vmm: vlModeMenu/rdModeMenu) ve kelime-altı-anlam bilgisi artık DOKUNULAN düğmenin yanında: lxAnchor(m,btn) (altında yer yoksa üstünde, ekrana sığdırır), lxTipAt(btn,metin) küçük balon (.lx-tip, 1,5 sn) — alttaki siyah toast yerine. rdModeMenu(btn) çağıranın düğmesini window.event'ten alır. tests/menu-near-button.cjs. sentence-controls testine vlSeqIcon sahtesi eklendi (v702 kırmıştı).
- v704 (claude): Sayfa modu düzeni (readerPrefs().pageFlow: yok/'auto' | 'flow' | 'lines'; Ayarlar > Görünüm > SAYFA MODU DÜZENİ, rpFlow). lxPageFlow(x,video) → 'lines' (her cümle yeni satır), 'spk' (yalnız konuşmacı satırları), 'flow'. Otomatik: lxDialogueLike (kısa cümle / soru-ünlem oranı / konuşmacı işareti). Videoda cue'ların <%60'ı cümle sonu ile bitmiyorsa (parça altyazı) satır satır uygulanmaz. Video: #vpage içine .pg-br ayırıcılar her zaman basılır, #vpage.pg-lines/.pg-spk sınıfı CSS ile açar (yeniden çizim yok). Metin okuyucu: rdMeasure + readPaged .rdlb ekler (ikisi aynı kuralı kullanmalı, LAY.sig'e dahil). Konuşmacı: LX_SPK_RX ('Ad: …' ya da tire), lxSpkMark adı .lx-spk ile renklendirir (genişlik değişmez). tests/page-flow-lines.cjs. sentence-controls testi vlSeqStep'e güncellendi.
- v705 (claude): Cümle modunda cümle tepeye yapışmıyor: lxSentLift() cümleye (#vsent>.vt / #p>#txt.sent2) margin-top verir = boş alanın %40'ı (en çok ekranın %25'i); boş alan alt çubuğun (.vctl, fixed → offsetParent null, rect ile bulunur) üstüne göre ölçülür; kelime listesi uzunsa 0. sentMode/vlSentShow sarmalanır (window[n] yeniden atanır), ResizeObserver + body class değişimi + resize ile yeniden hesaplanır. tests/sent-lift.cjs.
- v707 (claude): Sağ cep simgesi bir sonraki işi gösterir (vlSeqNext/vlSeqIcon/vlSeqSync, LX_SEQ_SVG): üstte çizgi = video (vidHide ⤒ / vidShow ↧), altta çizgi = alt çubuk (barHide ⤓ / barShow ↥); aria-label/title buna göre. Eski vlChev ataması vlSeqSync'e bağlandı, vlMini sarmalanıp simgeyi günceller. Çubuk gizliyken sağ altta 54×30 ince cep (eski 66×66 kutu yok); #v .vpgnav ve .pgnav altta 34–36px yer ayırır. Ders kartı (lessonRow .bar3.lx-prog) ve devam kartı çizgisi = derste ilerleme lxLessonPct(t,pg) (video süresi / sayfa / cümle; done=100). Kurs ekranı başlığı 'Kaldığın ders' → 'Çalışmaya devam et'. tests/seq-tab-progress.cjs.
- v709 (claude): CÜMLEDEKİ ANLAM tek çözücü: lxCtx(l,kelime,kayıt,cümle,TürkçeÇeviri) → {SL,i,part,src,sure}. Sıra: (1) D.ctxSense[ctxSenseKey(l,kelime,cümle)] saklı karar ({m,tr,st=anlam metni,u=kullanıcı,at}; st anlam sırası değişse de bulur), (2) Türkçe çeviride anlam/gizli karşılık (lxGlCtx+senseOfCtx), (3) ilk anlam = emin değil. Kullananlar: lxWordGloss, lxSenseColor, balon (lxWordTap), cümle kelime listeleri (ctxKnown/ctxLv/ctxMean artık 3. parametre {l,word,s} alır), kart (card ctxI + _sn.ctxS). lxSpanCtx(span) cümle+TÜRKÇE çeviriyi verir (.ss data-gi, #vsent .vt data-ci eklendi; çeviri dili başka olsa da 'tr' okunur). Emin olunamayanlar lxCtxAsk ile kuyruğa girer, lxCtxBatchPrompt ile 20'lik paketlerde aiJson'a sorulur (ayar readerPrefs().glossAi, varsayılan açık; günde en çok 150 çağrı, localStorage lexora-ctxai), sonuç D.ctxSense'e yazılır (sınır 3000→2500), çeviride doğrulanan karşılık altAdd ile gizli karşılık olur. Çeviri yoksa lxCtxNeedTr dersin Türkçe çevirisini bir kez sessizce hazırlar (translateLesson opts.quiet). Kartta anlam satırında 📍 (.ctxp, data-ci) = 'bu cümlede bu anlam' elle seçim (u:1, her şeyin önünde). Düz okumada dokunulan kelimenin kartı artık DOKUNULAN cümleyle açılır (eskiden dersteki ilk geçtiği cümle; encCtx lesson için c.tr eklendi). Rusça: ctxSensePrompt + ai.js'teki 6 istem artık 'Russian' diyor (eskiden English). tests/ctx-one-resolver.cjs (AI sahte).
- v710 (claude): DÜZELTME: v709'da lexora-theme.css sonuna birleştirme işaretleri (<<<<<<< / ======= / >>>>>>>) girmişti (git pull --rebase --autostash çakışması; v708 Data Center stilleri + benim .ctxp kuralım). İşaretler silindi, iki taraf da duruyor. Ders: autostash sonrası 'git stash list' boş mu ve çakışma işareti var mı diye bak; commit'ten önce değişiklikleri stash'te bırakma.
- v711 (claude): Kelime balonu (#lxpk.v2, lxWordTap body) görsel düzen: 🇹🇷 anlam satırı + '📍 bu cümlede' rozeti (çok anlamlıda, lxCtx emin ise), kaynak dil bayrağıyla açıklama (FLAG[l]), diğer anlamlar numaralı (.lxpk-num, anlam seviyesi rengi), kart resmi küçük kare (.lxpk-img, data-img → fill()), Sözlük › bağlantı görünümünde; seviye düğmeleri 36px yuvarlak ve ortalı. Çok anlamlı düz kayıtta düğmeler data-sq ile CÜMLEDEKİ anlamın seviyesini değiştirir (lxSenseLevelSet(ok,i,lv,l,k): karttaki bindSl kuralıyla aynı); anlam belli değilse eski 'Sözlük ›' satırı. Sınıf adları ve data-q/data-tr/data-a korunmuştur. tests/peek-visual.cjs.
- v712 (claude): Kelime balonu: görünen diller ayarı (readerPrefs pkTr/pkEn/pkAlt/pkImg; Ayarlar > Okuma > HIZLI ANLAM PENCERESİ); İngilizce açıklama (w.en) her zaman 🇬🇧 ile (eskiden dersin bayrağı → Almancada 🇩🇪 çıkıyordu). Çok anlamlıda anlam satırı düğme: dokununca o anlam BU CÜMLE için işaretlenir (data-pin → D.ctxSense u:1), seviye düğmeleri o anlama bağlanır; anlam belli değilken '📍 Bu cümledeki anlama dokun'. lxCtx'e tam öbek eşleşmesi eklendi: yalnız çok sık kelimelerden oluşan anlamlar ('bir şey', 'şey' — mtoks MSTOP bunları atıyordu) çeviride kelime sınırıyla aranır. Kelime altı anlamda kapanmamış parantez kuyruğu ('onun (erkek') atılır. NOT: kullanıcının ekran görüntüsündeki sağ alttaki yuvarlak ses dalgası düğmesi uygulamada YOK (kodda bulunamadı; büyük olasılıkla başka uygulamanın ekran üstü balonu).
- v713 (claude): 'Çalan cümleye dön' düğmesi (#vlresync, vlResyncChip — ses dalgası simgeli yuvarlak düğme; v712 notundaki 'uygulamada yok' tespitim YANLIŞTI) artık sağ cebin/sayfa oklarının üstüne binmiyor: sayfa modunda sayfa satırının içinde, sonraki-sayfa okunun solunda 40px; kaydırma modunda sağ cebin üstünde 52px. tests/resync-chip-clear.cjs.
- v714 (claude): Kelime balonu: dersin dilindeki eş anlamlılar ayrı satır + ayar (readerPrefs pkSyn, varsayılan açık). Kaynak: w.en alanında ' · ' sonrasındaki kısım (ör. 'apple pie, apple cake · die Apfeltorte'), yalnız İngilizce OLMAYAN derslerde ayrılır; satır dersin bayrağıyla (FLAG[l]), İngilizce kısım 🇬🇧 ile.
- v715 (claude): 'Bu dersteki kelimelerin' penceresi: Çalış bölümü (.lesson-study-box) her açılışta KAPALI (eskiden Öğreniyorum filtresinde kendiliğinden açılıyordu); yalnız sağ üstteki Çalış düğmesi açar (window.lwStudyOpen, açınca filtre 'lq' olur). Bölüm açıkken liste sıkışıp kaymıyordu: o durumda pencerenin tamamı kayar, Kapat altta yapışık. tests/lw-study-closed.cjs.
- v716 (claude): Balonda dersin dilindeki eş anlamlıyı ayırma genişletildi: ayraç · • ∙ ‧ ・ | ve <br> (boşluksuz da), Almancada ayraç yoksa virgülle ayrılmış 'der/die/das + Büyük harf' parçaları da 🇩🇪 satırına alınır.
- v717 (claude): Kelime balonu: tek anlamlı ama 'complex' sayılan kelimede (kök kelimeye bağlı çekim — Darf → dürfen — ya da sl tutulan kayıt) de seviye düğmeleri çıkar (data-bq); seviye kök kayda yazılır (sl varsa lxSenseLevelSet(vk,0,…), yoksa setLevel; ayrı çekim kaydı açılmaz). 'Anlamlar ve seviye için Sözlük ›' yalnız alt anlam kartlarında (of/sn) kalır.
- v718 (claude): Kart altı: dictLinks dile ve tek kelime/öbek oluşuna göre seçer, her bağlantı iki satır (ad + ne işe yarar: <b>+<small>). DE kelime: Google, PONS (de-tr), Reverso, Duden, DWDS, DeepL; DE öbek: Google, DeepL, Reverso, PONS, Glosbe, Linguee; EN kelime: Google, Tureng, Cambridge (english-turkish), Reverso, Oxford, DeepL; EN öbek: Google, Tureng, Reverso, Glosbe, Idioms, DeepL; RU: Google, Yandex, Reverso, Glosbe, (Wiktionary), DeepL. Tureng 'almanca-turkce' adresi yoktu → Almancadan çıkarıldı. Adresler buradan AÇILAMADI (ağ kısıtı), kalıplar bilgiye dayalı. İlk bağlantı (Google, .first) korunur. Araç düğmeleri eşit 2 sütun (#xed tam genişlik kuralı kaldırıldı), sıra: araçlar → dış sözlükler → Düzenle. Balon: resim 84px, pencere 318px.
- v719 (claude): Öbek üyesi kelimede dokunuş sırası (lxWordTap 5. parametre phMode): 1) kelimenin kendi balonu (altında '.lxpk-phr' ÖBEK satırı, data-a=ph) → 2) aynı kelimeye yine dokununca öbeğin balonu (pk._ph, başlıkta 'öbek' rozeti, bütün üyeler .lxpk-on, seviye düğmeleri öbek kaydına) → 3) öbeğin sözlük kartı (window._phTap ayarlanıp cardAt). Sözlük › kelime balonunda kelimenin, öbek balonunda öbeğin kartını açar. cardAt'in kendi iki-dokunuş kuralı değişmedi. Balon resmi 96px. tests/peek-phrase-steps.cjs: en/de/ru × video (kaydır/sayfa/cümle) + metin (sayfa/kaydır/cümle) = 18 durum.
- v720 (claude): Çalışma oyunları (study.js/quiz.js): anlam dili açılır listesi → işaret kutuları (so().langs={tr,en,syn}; soLangs() eski so().lang'ı bir kez çevirir ve so().lang'ı uyumlu tutar; setSoLang). defOf sırası sabit: Türkçe · İngilizce · dersin dilinde eş anlamlı (lxEnParts(w): en alanında · • | sonrası, yalnız İngilizce olmayan kelimede). Eşleştir'deki dil düğmesi (mLang) langs üzerinden. Resmin altındaki 'Kelime · anlamını seç/yaz' satırı kalktı (promptHtml etiketi boşsa <small> basmaz), terim tarafındaki ek 🇬🇧 ipucu satırı da kalktı (diller artık kutularla seçiliyor). Resim: .qbox max-height 100dvh-545px (eski -600), kart (.sm) -405px (eski -440); resim şeridi kaydırma çizgisi gizli. tests/study-langs-pic.cjs.
- v721 (claude): Çalışma ayarları penceresi ayar değişince KAPANMIYOR (soChanged artık closeStudySettings çağırmaz; play() sonrası pencere yeniden çizilir, kaydırma korunur); yalnız ✕ kapatır. İşaret kutuları düğme görünümünde (CSS: label = aç/kapa düğmesi, input opacity:0 ama yerinde → erişilebilir; seçili = vurgu rengi + ✓): Anlamda göster (3'lü), Soru türleri, Resimler/Resimden sor/Yıldızlılar. Eş anlamlı etiketi kısaldı ('🇩🇪 Eş anlamlı'). study-compact-settings testi yeni davranışa güncellendi.
- v722 (claude): Çalışma soru kartında (Öğren: seçmeli + yazma) sol üstte sözlük kısayolu: dictBtn(k) → studyOpenCard(k) kelimenin kartını açar (anlam kartında ana kelime), kapatınca aynı soruya dönülür; sağ üstteki yıldızla simetrik (ikisi 44px). quiz.js'i study.js'siz yükleyen stub testlere dictBtn sahtesi eklendi (study-focus).
- v723 (claude): Dersten çalışırken (lessonWordStudy, sözlük çalışması hariç) çok anlamlı kelimede DERSTE geçen anlam sorulur: studySenseIx(w) kelimenin derste geçtiği cümleleri (cue ya da sentsOf) sırayla lxCtx ile dener, emin olunan ilk anlamı verir (WeakMap önbellek, DV değişince yenilenir); studyField(w,'tr'|'en') defOf ve lxEnParts'ta kullanılır, picsFor(w) o anlamın resmini (w.imgs[i]) gösterir. Genel deste davranışı aynı (ilk anlam / anlam kartları). tests/study-lesson-sense.cjs.
- v724 (claude): Kod içindeki harf (A1-060, B2, U2: 1-3 harf + bitişik rakam; lxCodeTok sarmalayıcıların dışına da bakar) kelime sayılmaz: kelime altı anlam yazılmaz, anlam rengi değişmez, balon cümle ve çeviri bağlamı olmadan açılır (ilk anlam, 📍 yok). Sebep: 'A1-060 Nicos Weg' başlığında 'A' çeviriden 'otoyol' anlamına eşleniyordu.
- v725 (claude): Soru kartında sözlük (sol üst) ve yıldız (sağ üst) aynı kutu: çerçevesiz 44px, kenarlardan 10px, simge ortada (tema düğme kuralları !important ile ezildi). Çalışma resimleri 16px yuvarlak; resim kutusu resmin kendisi kadar (width:auto, object-fit:cover) — contain + %100 genişlikte köşeler görünmüyordu.
- v726 (claude): Öbek balonunda kelimeler tek tek çerçevelenmiyor; lxPhBox(spans) öbeğe TEK kehribar çerçeve çizer (.lxph-box, fixed, satır başına bir parça), kaydırmada yeniden çizilir, balon kapanınca silinir. Kelime balonunda eski mavi kelime çerçevesi (lxpk-on) aynen.
- v727 (claude): Balon hangi kaydı gösterir kuralı kelime altı anlam + kartla aynı yapıldı: kelimenin KENDİ anlamı (own.tr, own.of değilse) varsa o; yoksa kök kelime. Eskiden kökün anlamı varsa hep kök seçiliyordu → 'denke' (düşünüyorum, lem: denk) için altta 'düşünüyorum' yazarken balon 'denk'in iki anlamını ve 'anlama dokun'u gösteriyordu, seviye düğmesi çıkmıyordu. data-bq: kendi kayıtta seviye değişince bağlı kök (sl yoksa) da güncellenir (kart gibi). peek-visual testine balon==kelime altı anlam denetimi eklendi.
- v728 (claude): Seviye seçici (lvPicker; cümle modundaki kelime listesinde seviye dairesine dokununca) alttan açılan büyük pencere yerine dairenin yanında küçük balon (#sh2.lvpop > .msh.lvpick, lxAnchor; çapa: 4. parametre ya da window.event hedefi): 268px, 38px yuvarlak düğmeler ortalı, altında Sözlük / Yok say. id/sınıf/data-q/data-a aynı. tests/lv-pop-compact.cjs (video + metin cümle modu).
- v729 (claude): Kod harfi kuralı merkezîleştirildi: lxCtx cümlede yalnızca kod olarak geçen kelimeyi (lxCodeInSent) {src:'code',i:0,sure:true} döndürür → ctxMean/ctxLv/ctxKnown, renk, dersten çalışma hepsi aynı; cümle altı kelime listeleri (sentMode, vlSentShow) kod harfini hiç listelemez (lxCodeAt(pq,pi)). v724 yalnız kelime altı anlam + balonu düzeltmişti, liste 'otoyol' göstermeye devam ediyordu. tests/code-letter-sync.cjs dört yüzeyi birlikte denetler.
- v730 (claude): Öbek çerçevesi (.lxph-box) sağa kaymıştı: content-box olduğu için kenarlık genişliği sağa ekleniyordu → border-box; yatay sınır kelime YAZISINDAN (Range) alınır, iki yanda 4px, sonraki kelimeye değmez. Geri al çubuğu (undoBar): 6 sn → 3,5 sn; tam genişlik kutu yerine ortada küçük hap (.undob). tests/phrase-frame-undo.cjs.
- v731: level sync for linked forms — changing a form's level (list popover or balloon) also updates the base/parent record shown by lvW, with undo (lxLinkLevel); sentence lists show the form's own meaning (lxMeanRec); undo bar 2 s. Test: level-link-sync.
- v732: sentence mode keeps one fixed height (placed in the same frame, shrink-only while shown, no transition); one lesson-finish screen for video+text (lxFinishHtml): our study/replay/course options, per-lesson stats since open (lxSesSnap), coins+7-day row, course/language progress, 7-day activity, study-time chart, fixed next-lesson button. Tests: finish-screen, sent-lift.
- v733: gloss spacing measured with the gloss's real font (appearance settings) so neighbours never overlap; moving line (#vlpen2) is a child of the text row (scrolls natively with the text); code letters (A1-058) get no word colour (lxCodeNeutral on every decorating path). Tests: gloss-no-overlap; pen tests now read the line's on-screen rect.
- v734: tap balloon always shows level buttons for a learning word: uncertain sense → level of the sense shown under the word (LI), linked/complex records → word level (data-bq). Test: peek-level-always (en/de/ru).
- v735: empty-record cleanup never lists words the user set (s:1/s:2, addAt, lv, seen, at); dictionary Select/Study use app icons, Study is a centred accent pill, A–Z rail starts at the word list and follows it (azPos on scroll + observers), list padded clear of the rail. Tests: dict-tidy; dict-flags fixture → s:0.
- v737: dictionary selection = round tick on each row's picture (dSelMark per row, no frame), selection bar icons/colour dots instead of emoji; Study button on the right next to the rail; tapping its count opens a picker (10/20/50/100/200/500/1000/Tümü, D.dictStudyN); list right padding 4px (badges close to rail). Tests: dict-select-count, dict-tidy updated.
- v739 (claude): Ayarlar > Görünüm > YAZI TİPİ artık parça parça: 'Hangi yazının tipi?' seçici (.rp-font-part: Ders metni / Kelime altı / Kelime listesi / Hızlı bakış; window.rpFontK, rpFontPart(k), rpFontPick(font|null)). Ders metni = eski readerPrefs().font; diğerleri readerPrefs().appearance[gloss|list|peek].font (appearance.js window.lxPartFont {parts,own,get,css,set}). Yalnız font seçilmiş bölüm (fontOnly) BOYUTLARINI korur (css(): yalnız face basılır; liste için .vswr b+small). Hızlı bakış = body #lxpk (yalnız yazı ailesi). Seçilmemiş parça ders metnini izler; '↺ Ders metniyle aynı olsun' geri alır. Canlı ÖRNEK her parçayı kendi yazı tipiyle gösterir (rpPreviewFonts). Özet satırı 'Parça · Yazı tipi'. tests/font-per-part.cjs (en/de/ru, metin okuyucu; video aynı seçiciler). NOT: settings-controls ve prefs-lesson-tab testleri bu işten ÖNCE de kırmızıydı.
- v741 (claude): Ders içinden (body.vlmode) açılan kelime kartında resim artık kırpılmıyor/küçülmüyor: index.html'deki 'body.vlmode #sh .lq img{max-height:24vh|34vh;object-fit:cover}' kuralı .pimg img.pic için ezildi (contain, max-height:none) → sözlükten açılan kartla aynı boyut. tests/card-pic-no-crop.cjs (en/de/ru, kare + yatay; eski kodda 362×362 → 362×190 kırpılıyordu).
- v742: one Gemini picture card (lxImgCard) for repair screen + sheet: stats (missing / waiting at Gemini / in queue), toggle buttons for scope and pack size (500–3000), next-pack button with importance range, EN+DE together, red flag, upload, 'Baştan başla'; order = pure importance (lxImp, recomputed after freq list loads, export awaits fqLoad); boxes without Turkish meaning or sentence excluded and listed; skip-sent on by default (one-time migration); file name carries range. Test: gemini-export-card.
- v743: noteOf falls back to the standard note type when w.note.mid points to a missing model (fixed Gemini export 'reading flds' crash). Test: gemini-export-card builds a real pack (sql.js served locally) with such a card.
- v744: uploading a Gemini pack clears that language's 'downloaded' records (still-missing cards re-enter the queue); one-time clear of all old records (lxGslMigrate, runs after data load, not at script load); label 'indirildi, yüklenmedi'.
- v745: pack upload clears 'downloaded' records only for the cards in that pack (other not-yet-uploaded packs stay skipped).
- v746: dictionary 'Her anlam ayrı satır' hides the main row of a word that has sense rows; sense rows show/set their own sense level (lxRowLv / lxRowLvSet via lxSenseLevelSet, same record as the card); main row sets all senses; all rows of the word refresh together. Test: dict-sense-rows (de+en). lv-picker still pre-existing timeout.
- v747: Gemini picture upload no longer skips cards whose note type lacks a 'Resim' field (phrase types / deleted type): picture goes onto the word (img/imgs), Anki note untouched. Test: slot-no-image-field.
- v749: Drive ZIP backup made restart-proof (drive-job.js, backup.js). Cause of "stuck in background": the service worker is stopped by the browser after ~5 min, the grant lived only in worker memory, and a part was one 40 MB PUT that restarted from zero. Now: each worker run lasts lxTransfer.SLICE (150 s) and returns 'more' (re-armed by Background Sync + a message to open pages); every ZIP goes up through one Drive resumable session in 4 MB pieces (job.session/job.sent saved after each piece; a new run asks Drive for the confirmed byte with `Content-Range: bytes */N`); the short-lived drive.file token is stored beside the job (IndexedDB key 'grant', removed on finish/401/account change) so a restarted worker or a reopened app continues without a tap; browsers that hide the Range header fall back to the old single PUT (job.whole). Page: lost-wake race fixed (refresh remembers a wake that arrives during a status refresh), screen wake lock while a backup is active. Not solvable in a web app: after the 1 h Google token expires one tap is needed. Test: tests/drive-resume-pieces.cjs (worker kill + closed page mid-ZIP, same session, no re-sent bytes, fallback); background-zip (3 modes) and zip-drive-share still pass.
- v750: Drive tidy after a verified ZIP backup (drive-job.js `tidy`, runs in the worker right after the last part is confirmed, best effort): app-created folders named 'Lexora Yedek - …' with appProperties.lexoraSet other than the current one are checked; the newest other complete set (all parcaNofM ZIPs present) is kept, older complete sets and half-finished sets older than 12 h are moved to Drive trash (PATCH trashed:true, never permanent delete). Folders without the tag are never touched. Status line reports the count. Test: drive-resume-pieces step 3b.
- v751: all Drive ZIP backups live in one private folder 'Lexora Yedekleri' (drive-job.js `home`: found by appProperties lexoraHome=1, never by name; created once; job.home, '-' = fallback to My Drive when lookup/creation fails). New 'Lexora Yedek - <stamp>' folders are created inside it; tidy moves the one kept older complete backup into it. Test: drive-resume-pieces (home created once, reused, kept backup moved).
- v752 (claude): Claude düzeltme dosyası artık dışa aktarımdan sonra yalnız RESMİ ya da SEVİYESİ değişen kartı atlamıyor. Sebep: lxRevision img/imgs/note/tags/s içeriyor; Gemini resmi yerleşince (lxPhotoPatch + 'kaynak::gemini' etiketi) rev değişiyor, lxClaudeCheck 'Dosyadan sonra kart değişmiş' deyip metin düzeltmesini atlıyordu. Yeni: ai.js lxTextRev(w) (yalnız metin alanları + nottaki <img>'siz alanlar); lxClaudeRow dışa aktarımda `trev` yazar; düzeltme dosyasındaki kart `trev` taşıyorsa ve tutuyorsa uygulanır (rev tutmasa da). `trev` taşımayan eski dosyada eski kural. tests/claude-fix-trev.cjs (en/de/ru). NOT: tests/claude-fix.cjs ve tests/claude-todo.cjs bu değişiklikten ÖNCE de kırıktı (dokunmadım). Yalnız test kartlarında denendi.
- v753 (claude): YENİ KART SIRASI (anki.js newOrdered mix): her 20 yeni kartta en çok 3 öbek (LX_NEW_BLOCK=20, LX_NEW_SLOTS=[6,12,18] → 7., 13., 19. sıra), kalan 17 tek kelime önem sırasıyla; tek kelime biterse yerler öbekle dolar. Eski 15+5 kuralı kalktı. Günlük yeni kart bir kerelik 20 (conf.np20; sonra elle değiştirilen korunur). Bütün diller aynı. tests/new-phrase-cap.cjs (en/de/ru). NOT: tests/new-queue-importance.cjs bu değişiklikten önce de kırıktı (alpha,zeta sırası beklentisi eski).
- v754 (claude): TEK KURAL — denetçi (lemma.js lxCardIssues / imgslots.js lxFixRows) ile düzeltme şablonu (aiApply) artık aynı şeyi ister. Pilot'un 'hep eksik çıkıyor' şikâyetinin nedeni: 'Diğer eksikler' listesi 41 bin kartta ~50 bin satır gösteriyordu; kartlar eksik değildi, denetçi düzeltmenin hiç yazmadığı şeyleri (çeviride kalın, ipucunda kalın, görsel komutu, gizli karşılık, bağlı biçimde not/yıldız) eksik sayıyordu. Değişenler: (1) lxFixRows yalnız METİN eksiklerini sayar (lxTextIssue: Görsel, Görsel komutu, Gizli karşılık, 'Resim alanı boş', görsel tutarsızlığı metin listesine girmez; lxCardIssues tam denetimde resim satırları durur). (2) 'Görsel komutu yok' denetimi kalktı (Gemini cümleden çizer). (3) Bağlı biçim (of var, sn yok) kart olarak denetlenmez, kökten beslenir. (4) Hedef sözcük: cümlede herhangi bir kalın yeter (sprang, dries, arbeitet). (5) Tür listesi tek sabit LX_POS_RX: İngilizce adlar + participle/particle/prefix/suffix/contraction/combining form; türün yanında parantezli not serbest (Verb (+Akk), Noun (pl.)). (6) Almanca artikel yalnız ASIL türü Noun olan kartta aranır (Proper noun'da değil); 'der/das Joghurt, -s' geçerli (aiApply başlığı da kabul eder). (7) claudefix.js lxKidNote: düzeltme uygulanınca kendi Anki notu olan anlam kartının (k#n) notu da aynı şablonla yeniden yazılır (Resim alanı ve sc durur); eskiden not eski metinle kalıyordu. tests/audit-standard.cjs (en/de/ru). Bu sürümle birlikte Pilot'a bütün sözlük için biçim düzeltme dosyaları verildi (41.133 kart: çeviride ve ipucunda kalın, Almanca artikel+çoğul, tür adları, eksik konu/emoji); bugünkü dışa aktarımının kopyasında uygulanınca lxFixRows en:0 de:4 ru:0 satır kalıyor. Telefonda denenmedi.
- v755: Yedek screen wording only + wake lock. The incremental Drive sync (sync.js, appDataFolder: lessons L-*, 64 word shards w-*, rest, revlog, audio a-*, images i-*) is the user's single living backup: main button now 'Yedekle / Drive’daki yedeği güncelle' (same syncGo), switch 'Otomatik yedekleme'. The dated full ZIP is secondary: button 'ZIP arşivi / Ayrı klasöre tam kopya' (same #lz-drive, lxZip.drive). Every sync run (resumed/automatic too) holds a screen wake lock while the page is visible. No sync logic changed.
- v756: "Yedekle" (the incremental Drive sync) is the single backup button and uploads pictures with the screen off. New drive-up.js (loaded by index.html and the service worker, in sw.js CORE): queue of missing pictures in IndexedDB 'lexora-up-v1' (stores q/k), reserved appDataFolder ids (409 = already there, no duplicate), 150 s worker runs chained by Background Sync + message to pages, token kept with the job and removed at the end. sync.js step 4 hands `up` to lxUp when a worker controls the page and >=12 pictures are missing (otherwise the old in-page pool), then only watches: renews the Google session (silentToken → token), restarts a stopped worker, stop button → lxUp.stop(). Words/lessons/settings/revlog/downloads unchanged. UI: one main button #syncgo 'Yedekle'; #lz-drive ('ZIP arşivi') moved into the ZIP tools (shown with the tools open or while a ZIP job exists; not rendered without a client id). Tests: sync-bg-images (real worker: kill + closed page, lost reply, later 1-file change); zip tests open #lz-options first.
- v757 (claude): GEMİNİ PAKETİ ÇALIŞMA SIRASIYLA. Pilot: "çalıştığımız sıraya göre resim ürettirecektik, çalıştığım kartların resmi yok". Sebep: lxSlotLite yalnız önem sırasına (lxImp) diziyordu; çalışma kuyruğu ise (anki.js newOrdered) her 20 kartta 3 öbek karıştırıyor ve vadesi gelen tekrarları da gösteriyor → öbekler ve vadesi gelen kartlar paketin çok gerisinde kalıyordu. Yeni: imgslots.js lxStudyOrder(l) — kutu ('dil:kelime@anlam') → görüleceği gün (tekrar: vade günü; yeni: kuyruk yeri / günlük yeni kart), gün içinde önce tekrarlar sonra yeni kartlar; anlam kartı (kelime#n) kendi kutusuna eşlenir. lxSlotLite önce bu sırayı, kuyrukta olmayanlar (askıda, hazır değil) için eski önem sırasını kullanır. Kart başlığı metni güncellendi. tests/gemini-export-study-order.cjs (en/de/ru). gemini-export-card ve img-slots bu ortamda sql.js (cdnjs) engelli olduğu için değişiklikten önce de 'initSqlJs is not defined' ile duruyor; sıra iddiaları geçiyor. Yalnız test kartlarında denendi. AÇIK KONU: Pilot çalışırken eskiden resmi olan kartlarda resmin görünmediğini bildirdi (kırmızı bayrakladı); neden bulunamadı, gerçek kart kaydı ('Çalıştıklarımı indir' dosyası) bekleniyor.
- v758 (claude): BAKIM 1 — TELEFON İKİZİ TARAMASI. Yeni araç tools/phone-scan.cjs (S26 Ultra 384×824 ve 'buyuk' 340×730 profil; 31 ekran × en/de/ru × açık/koyu; yatay taşma, ekran dışı öğe, kırpılan yazı, küçük dokunma alanı, tekrar eden düğme, düz onay kutusu, diller arası düğme farkı; rapor.json + ekran görüntüleri; PROFILES/LANGS/THEMES/ONLY ortam değişkenleri). DPR 1 kullanılır: kart çerçevesi (sandbox iframe) başsız Chrome'da yüksek DPR ile küçük çiziliyor, sahte bulgu veriyor. Düzeltilenler (hepsi lexora-theme.css sonundaki 'v758 bakım' bloğu + 3 küçük JS değişikliği): (1) üst çubuk #brandbar dar ekranda sağa taşıyordu (384 px'te İstatistikler/Anki istatistikleri, 340 px'te bütün ekranlar; kulaklık düğmesi ekran dışında) → alt başlık tek satır + üç nokta, ≤360 px'te yalnız logo, kenar boşlukları simetrik; (2) Ekle ekranlarında başlık sağa itiliyordu (.lx-add-head-row space-between) → sola yaslı; (3) sayfa modunda ders üst çubuğu ekranın 12 px üstündeydi (body.rdpagemode main padding 0 + .vlhead margin -12) → üç modda da top 4; (4) Rusça farkları kalktı: Kart onarımında Gemini kartı ve 'Diğer kart işlemleri' (imgslots.js l==='ru' istisnaları), sözlükte 'Uygun partiyi kopyala' (lemma.js), ana sayfada seviye madalyası (russian.js gizlemiyor); (5) ayar niteliğindeki onay kutuları her yerde anahtar görünümünde (label.auto, Ekle, Veri Merkezi/Anki eşitle, .ad-set, .bp); (6) küçük dokunma alanları (.lx-info, .lvc, #dstudyn) görünmez 44 px alan, üst çubuk dil düğmeleri 40 px; (7) Gemini kartı etiketi 'çalışma sırasında' (v757 sırasına uygun). Test: tests/phone-fit-v758.cjs (384 ve 340 px, en/de/ru; eski kodda 'sağ boşluk -17' ile kırılıyor). Yalnız telefon ikizinde denendi, Pilot'un telefonunda değil. RAPORLANAN, DOKUNULMAYAN: dört ayrı dil seçici (ana sayfa açılır menü, üst çubuk EN/DE/RU, Kart onarımı sekmeleri, Ayarlar); üç ayrı geri düğmesi stili; Kart onarımında üç ayrı 'parti kopyala' akışı + 'sıradaki 1000 kart'; 'vid' ekranı ile Ekle→YouTube aynı form; 'LingQ modu' adı; ders üst çubuğu yüksekliği sayfa modunda 102, diğerlerinde 118 px (metin başlangıcı 26 px oynuyor).
- v759 (claude): (1) YENİ ÇALIŞMA MODU 'Cümle kur' (modes2.js buildPlay/sbDraw/sbPick/sbBack/sbHint/sbCheck; M.build; mod çubuğu ve ders çalışma kutucukları LX_STUDY_TILES): kartın örnek cümlesi (3–14 kelime, emojisiz) karışık kutular olarak verilir, soru cümlenin Türkçesi (+resim), dokunarak sırayla kurulur; ilk yanlışta doğru başlayan kısım kalır (bir düzeltme hakkı), hatasız ve ipuçsuz kurulursa lxStudyRes'e doğru yazılır, yoksa yanlış; bitince cümle seslendirilir. Bütün dillerde aynı. tests/study-build-sentence.cjs (en/de/ru, 384 px). (2) KART ONARIMI → METİN TEK DÜĞME: 'Eksiği olan kartları bul ve indir' = lxClaudeExport('gaps') (claudefix.js): lxFixRows ile üç dil denetlenir, yalnız eksiği olan ana kartlar (anlam kartlarıyla) ve her kartın `issues` listesi 'lexora-claude-eksik-kartlar-…json.gz' olarak iner; eksik yoksa dosya inmez. 'Düzeltilmemiş sıradaki 1000 kartı indir' ve 'Metin indirme geçmişini sıfırla' ekrandan kalktı (Pilot'un isteği; lxTodoUI/'todo' kodu duruyor, eski lxClaudeSection'da hâlâ var ama o bölüm ekranda kullanılmıyor). tests/repair-gaps-export.cjs; dictionary-safety 15. satır yeni düğmeye göre güncellendi. claude-todo önceden de kırıktı. Yalnız test kartlarında denendi. SIRADAKİ BAKIM İŞLERİ (Pilot 'hepsini sırayla, kotayı düşünerek yap' dedi): tek dil seçici; tek geri düğmesi stili; Kart onarımı 'Diğer araçlar' sadeleştirme (üç parti-kopyala akışı, iki geri al, 'Görselleri Gemini için hazırla'); 'vid' ekranı ↔ Ekle→YouTube birleştirme; 'LingQ modu' adı; ders üst çubuğu üç modda aynı yükseklik; Paralel mod / Dinleme modu.
- v760 (claude): BAKIM 2 — TEK DİL SEÇİCİ + TEK GERİ DÜĞMESİ. (1) index.html: LX_APP_LANGS + lxLangSeg() ortak bileşen (.app-lang-wrap.lx-langseg, EN/DE/RU, setAppLang). Ana sayfadaki açılır dil menüsü (details.lx-language) bununla değişti (kelime sayısı rozetleri gitti); Kart onarımındaki dil sekmeleri (.lx-rep-langs) ve Ayarlar'daki 'Öğrenilen dil' listesi kaldırıldı — dil yalnız üst çubuktaki/ana sayfadaki aynı seçiciden değişir. draw() bütün .app-lang-wrap düğmelerini işaretler. Yeni dil eklenince yalnız LX_APP_LANGS büyür. NOT: importer.js'te ayrı bir LX_LANGS sabiti var (dil kodları); aynı adı kullanınca uygulama açılmıyordu, bu yüzden ad farklı. (2) Geri düğmesi: sayfa başlıklarındaki '←' metinleri lxIcon('back') oldu (ai.js, stats.js, ankistats.js, exporter.js, library.js); .phead>button:first-child ve .lx-back aynı CSS (44 px yuvarlak, çerçeveli). tests/one-lang-switch-v760.cjs (en/de/ru, 384 px). repair-screen ve settings-controls iddiaları güncellendi. known-failing'e eklendi (v756'da da kırık oldukları doğrulandı): settings-controls, mode-head ('süre solda scroll'), lv-picker (zaman aşımı). DERS: test çalıştırırken yalnız 'Error' aramak yetmiyor; uygulama açılmazsa bazı testler sessizce bitiyor — çıktıda OK/ok satırını da doğrula. Yalnız telefon ikizinde denendi.
- v761 (claude): Kart onarımı → Metin: ekran açılınca metin eksiği olan kart sayısı kendiliğinden yazılır (#lxGapInfo, claudefix.js lxGapRefresh/lxGapShow; dışa aktarımla aynı kural lxFixRows, ana kart sayılır, dil dil 🇬🇧/🇩🇪/🇷🇺; DV değişmedikçe yeniden taranmaz; düzeltme dosyası uygulanınca yenilenir). Eksik yoksa '✅ Metin eksiği olan kart yok'. tests/repair-gaps-export.cjs genişletildi. NOT: tests/claude-fix.cjs bu ortamda değişiklikten ÖNCE de düşüyor (cdnjs erişimi yok). Ayrıca 22.12 eksik kart dosyası (70 kart) için düzeltme dosyası verildi: 69 kart; en:cil gerçek kelime değil → Pilot'a 'Yok say' önerildi.
- v762 (claude; commit mesajında ve test adında v761 yazıyor, o sırada başka bir oturum v761 yayınladı): BAKIM 3 — KART ONARIMI SADE. Ekranda: Metin kartı (yalnız 'Eksiği olan kartları bul ve indir' + 'Düzeltme dosyasını yükle' + varsa sarı bayrak), Resim · Gemini kartı, 'Diğer araçlar' (kart dosyası indir: Çalıştığım kartlar / Tüm sözlük; Son düzeltmeyi geri al; Anki planını sıfırla / geri al). Eski araçlar — kopyala-yapıştır partileri (lxNextBatch/lxReplyPanel), JSON onarım dosyası (lxImportRepair, Bağlı kartları düzelt, kart inceleme dosyası), Kart formatı kontrolü (lxAuditPanel) ve 'Diğer kart işlemleri' (bridgePanel) — SİLİNMEDİ, imgslots.js'te <div id="lxRepLegacy" hidden> içinde duruyor (testler ve işlevler çalışır; geri getirmek için hidden kaldırılır). Tekrar ekranında 'LingQ modu' → 'Seviye modu' (ankidroid.js; rev-chooser/button-audit güncellendi). tests/repair-menu-v761.cjs (en/de/ru). ERTELENEN: 'vid' ekranı ile Ekle→YouTube birleştirme — aynı form değil: 'vid' video dosyası+altyazı+önizleme ve openVidLesson için gerekli, Ekle→YouTube ise otomatik yazıya dökme / yalnız videoyu kaydet / gerçek altyazı bağlantısı içeriyor; dikkatli bir birleştirme ayrı iş.
- v763 (claude): Kart onarımı → Metin: 'bul' ve 'indir' AYRI düğme (Pilot istedi). Eşit iki düğme (.lx-rep-row.lx-gap-row): #lxGapFind '🔍 Eksikleri bul' = lxGapRefresh(true) (yeniden tarar, sayıyı #lxGapInfo'ya yazar), #lxGapGet '⬇️ İndir (N)' = lxClaudeExport('gaps') (eksik yokken kapalı). Ekran açılınca sayı yine kendiliğinden gelir. Testler güncellendi: repair-gaps-export, repair-screen, repair-menu-v761.
- v764 (claude): Sözlük → seviye penceresi (lxLevelPick) altında ortalı 'Kelimeyi sil' (#lxLvDel → lemma.js lxWordDelete(k)): onay sorar (Anki kartı/resim/ilerleme varsa uyarır), ana kayıt + anlam kartları (kelime#n) silinir, DV++ (eksik sayısı düşer), Geri al çubuğu geri getirir; resim dosyaları ve D.revlog'a dokunulmaz. Pilot: 'cil' (kelime değil, eksik listesinde kalan tek kart) için istedi. tests/dict-word-delete.cjs (en/de/ru). NOT: 'Yok say' (s=3) burada denendi, eksik listesinden düşürüyor; Pilot'ta neden olmadığı bulunamadı.
- v765 (claude; test ve kod yorumlarında v765 yazıyor): GEMİNİ PAKETİ — İNCELEMEYE DÜŞEN RESİMLER. Pilot: 'resim hâlâ nasıl incelemeye düşüyor'. (1) Kaldırılan neden: 'N. anlamın resmi eksik; önce o gelmeli' (lxSlotPlan sonundaki boşluk kuralı). Paket bir kelimenin 1. ve 3. anlamını getirip 2.'yi getirmezse artık ikisi de yerleşir; aradaki kutuya yer tutucu (lxslot_bos.png) konur ve o kutu w.rd ile sırada kalır (lxSlotApply; lxSlotCommit başta lxBlankEnsure çağırır). 2. anlam sonraki pakette gelince yer tutucunun yerine geçer. (2) Sonuç satırı artık 'N resim yerleşmedi: kelime (n. anlam) → neden' yazar (lxRvWhy); kalan nedenler: cümle dışa aktarımdan sonra değişti, anlam artık yok, aynı anlama iki resim, resmi zaten var. (3) lxSlotApply, w.gsh hiç yokken eski iyi Gemini resimlerinin cümle kaydını da başlatır. tests/slot-gap-placeholder.cjs (en/de/ru); img-slots 'run' senaryosu yeni kurala göre güncellendi (bu ortamda sql.js /tmp/sqljs'e npm ile kurulunca img-slots ve gemini-export-card gerçekten çalışıyor). Yalnız test kartlarında denendi.
- v766 (claude): Gemini paketi özet satırı 'sözlükte olmayan N' sayısının yanında kelime adlarını da yazar (lxSlotPlan outNames; bağlı biçimse belirtir). Pilot 8 dosyada 7 tane gördü, hangileri olduğu görünmüyordu.
- v767 (claude): PİLOT'UN 22.12 HATA LİSTESİ. (1) ANA SAYFA: v760'ta kaldırılan kelime sayılı açılır dil menüsü (details.lx-language) yalnız ana sayfada geri geldi; üç dil tek listeden (LX_APP_LANGS, home.js; russian.js yaması artık ikinci satır eklemez). Üst çubuktaki ortak seçici (lxLangSeg) diğer ekranlarda aynen duruyor. TAKILMA: save() her çağrıda DV++ yapıp bütün önbellekleri (cards/counts/knownRoots) düşürüyordu; dil değişimi artık saveUi() (index.html: yalnız kaydı zamanlar, DV'ye dokunmaz) → dil değiştirince kartlar/bilinen kökler yeniden sayılmıyor. Kelimeleri değiştirmeyen başka arayüz tercihleri de saveUi kullanabilir. (2) DERS AYARLARI TEK YER (ai.js lxLessonSetBody/lxLSet/lxLSeg): ders içi menünün (Okuma + Görünüm) kalıcı ayarlarının hepsi Ayarlar → Ders Ayarları'nda: Okuma (Yazı ve metin görünümü, Metin dersi açılış modu = YENİ D.rdMode0 → openL, Sesli/videolu ders modu D.vlMode, Sayfa modu düzeni, Okuyucu teması, vurgu rengi, mavi→bilinen), Kelime altı anlam, Kelime pencereleri (pkTr/pkEn/pkSyn/pkAlt/pkImg, vCardResume), Sesle kelime takibi, Çeviri (vtr, vtrLang), Seslendirme (rspd, ses + Dinle, autoSay, rdAutoNext, vAutoSent, vloop), Video (vcc + 'YouTube'un kendi altyazısı' açılır kartı), Hedef ve seri bildirimleri (YENİ D.goalNote, D.coinPopOn; ikisi de varsayılan açık, stats.js logAct/coinPop okur), Sorun giderme → Ses testi (eski 'Gelişmiş · Ses sorunlarını incele'; ne işe yaradığı yazıyor). LingQ'dan kalan boş yer tutucu satırlar (.lx-lesson-blank: Önerilen ifadeler, Odak modu, E-mürekkep…) SİLİNDİ. Ayar değişince pencere kapanmaz/kaymaz (yeniden çizim yok). Derse özel işlemler (ders sesi, kursa git, Çalış kutucukları) yalnız ders içi menüde. 'Sözlükte Çalış düğmesi' anahtarı Ayarlar → Çalışma'ya taşındı. (3) OK/GERİ STANDARDI: Ders Ayarları ve Yazı penceresi (#lxType) başlığındaki '←' yazı karakteri lxIcon('back') + .lx-back oldu (yazı karakteri ortalanmıyordu); 'Çalışmaya devam et' geri düğmesi de simge; .lx-crow-go her satırda dikey ortada, aynı sağ boşluk. (4) SÖZLÜK: Çalış düğmesindeki sayının üstünde beliren şekil = v758'in 44 px dokunma alanı kuralı (#dstudyn::after) küçük oku (kenarlıkla çizilen üçgen) 46×44 px'e büyütüyordu; dokunma alanı ::before'a alındı, ok yeniden ok. (5) Yeşil 'Kontrol edildi' düğmesi kelime penceresinden (lxFlagRow), seçim çubuğundan ve süzgeçten kalktı; listede yeşil nokta yok. w.flag===3 kayıtları ve lxFlagMatch duruyor ('Kontrol edilmedi' süzgeci onları hâlâ dışarıda tutar). tests/lesson-settings-v767.cjs (en/de/ru, 384 px); dict-flags ve one-lang-switch-v760 yeni kurala göre güncellendi; known-failing'e reader-delete eklendi (değişiklikten önce de kırık). tests/settings-controls.cjs (zaten bilinen kırık) eski başlık/yer tutucu iddialarını taşıyor, güncellenmedi. Telefon ikizinde (384 ve 340 px, açık/koyu, en/de/ru) denendi; Pilot'un gerçek telefonunda denenmedi.
- v768 (claude): (1) ANA SAYFA SAĞA SOLA KAYIYORDU: neden yanlışlıkla yakınlaşma — viewport'ta kısıt yok, iki parmak/çift dokunuşla sayfa büyüyünce bütün ekran yana kayıyordu (telefon ikizinde parmak hareketi benzetimiyle doğrulandı: eski sürümde yakınlaşma ölçeği 5, şimdi 1). Çözüm (lexora-theme.css sonu): html{touch-action:pan-x pan-y} (uygulama genelinde yakınlaşma kapalı; yazı boyutu ayarlardan), html/body overscroll-behavior-x:none, ana sayfada #v:has(.lx-dash){touch-action:pan-y}; ders rafları (.shelf) kendi içinde yana kayar (pan-x pan-y, overscroll contain), tek kartlı raf kaymaz. Rafın yana kayması ve dikey kaydırma benzetimle denendi. (2) DERS AYARLARI: 'Okuyucu teması' ve 'vurgu rengi' açılır listeleri Pilot'un isteğiyle kaldırıldı; yerine ders içi Görünüm sekmesindeki renk kutuları (.reader-swatches / .reader-accents, lxLSwatch) + canlı örnek yazı (#lxls-pv, data-t/data-a; renkler body.vlmode[data-reader-theme] kurallarının kopyası — o kurallar değişirse buradaki de güncellenmeli). tests/lesson-settings-v767.cjs genişletildi. Yalnız telefon ikizinde denendi.
- v769 (claude): EŞİTLEME BİLDİRİMİ ÜST ÇUBUĞU KAPATIYORDU (Pilot: Tekrar ekranında sayaçların üstüne biniyor, üst tarafı kullanmayı engelliyor). #syncbar (sync.js setMsg, ekranın üst ortasında sabit) artık Tekrar (body.reviewing), deste tam ekran (adfull), çalışma (study-focus) ve düzenleme ekranlarında gizli — ders ekranlarında zaten gizliydi; diğer ekranlarda görünür ama pointer-events:none (dokunuş alttaki düğmeye geçer). Dokununca açılan Durdur paneli bu yüzden elle açılmıyor; durdurma Veri Merkezi'ndeki düğmeden. Yalnız CSS (lexora-theme.css sonu). tests/syncbar-quiet-v769.cjs (en/de/ru); sync-stop geçiyor. Yalnız telefon ikizinde denendi.
- v770 (claude): DERS AYARLARI KAPALI MENÜ (Pilot: 'yukarıdan aşağı çok uzun, başlığa basınca açılsın'). lxLessonSetBody artık kapalı bölümler üretir: details.lx-ls-sec[data-k] (mode, look, gloss, popup, follow, tr, tts, video, goal, snd), başlık satırı simge + ad + kısa açıklama + ok; dokununca altı açılır, aynı anda tek bölüm açık (lxLSecToggle). 'Yazı ve metin görünümü' doğrudan satır. 'Sayfa geçişinde mavi kelimeleri bilinen yap' kendi başlığında ('Yeni (mavi) kelimeler'), en üstte, açık duran tek anahtar. YouTube altyazı anahtarı 'Video ve altyazı' bölümünün içinde (#lxCapFold artık div). Denetimlerin id'leri ve ayar yazıcıları (lxLSet/lxLSeg/lxLSwatch) aynı. tests/lesson-settings-v767.cjs güncellendi. Yalnız telefon ikizinde denendi.
- v771 (claude): AYARLAR MANTIK SIRASI (Pilot: 'menü hâlâ düzgün değil, mavi kelimeyi belli bir menünün altına koy'). Ayarlar ana sayfa: Görünüm (Tema ve renk, Uygulama görünümü, Sözlük listesi) → Dersler (Ders Ayarları) → Çalışma ve hedef (Günlük hedef, Hedef/seri/rütbe bildirimi, +coin balonu, Tekrar ve deste, Öğren'de yazma soruları, Sözlükte Çalış düğmesi) → Kartlar ve istatistik → Yapay zekâ → Veri ve bakım (Veri Merkezi, Ders bakımı, Ses testi) → Hakkında. Ders Ayarları (kapalı menü): Görünüm (Yazı ve metin görünümü, Okuyucu teması ve vurgu rengi, Okuma modu ve sayfa düzeni) → Kelimeler ve çeviri (Kelimeler = mavi kelime ayarı + kelime penceresi, Kelime altı anlam, Çeviri) → Ses ve video (Seslendirme, Sesle kelime takibi, Video ve altyazı). Hedef/seri bildirimleri ve Ses testi Ders Ayarları'ndan ana sayfaya taşındı (#lxSndFold açılınca sndDiag). Ayarların kendisi ve id'ler değişmedi. tests/lesson-settings-v767.cjs güncellendi. Yalnız telefon ikizinde denendi.
- v772 (claude): SAHTE '16.862 KARTTA METİN EKSİĞİ'. Pilot'un 22.12 15:50 eksik dosyasıyla doğrulandı (gerçek denetçi telefon ikizinde çalıştırıldı: eski kod 16.862, yeni kod 2.430): 15.166 kartın notu mid 'builtin' (standart tür) ama D.models.builtin YOKTU; lxCardIssues alan adlarını D.models[mid].flds'ten okuyamayınca 'Kart modeli okunamadı / Tür eksik / İpucu yok / Sıklık yıldızı' yazıyordu. Kartlar tamdı (cfx bugünün tarihli). Tanımın neden kaybolduğu kanıtlanmadı; en olası yol eşitleme: 'models' rest dosyasında TEK anahtar, karşı taraf değişmişse bütün nesne değişiyordu. Düzeltme: anki.js lxModelsHeal() (builtin tanımı yoksa kurar) → açılışta (index.html boot, kurarsa save), lxFixRows başında, eşitleme ayarları uyguladıktan sonra; lemma.js lxCardIssues builtin için BUILTIN.flds'e düşer; sync.js 'models' kimliğe göre birleşir (bir tarafta olan tür silinmez). tests/models-heal-v772.cjs (gerçek karttan; en/de/ru). ÖNCEKİ YANLIŞ TAHMİNİM: 'kartlar eski sürüme dönmüş' demiştim — yanlıştı, kartlar dönmedi. KALAN GERÇEK EKSİK (~2.430 kart, çoğu biçim): ~1.300 bilinen (s=2) builtin kartta çeviride/ipucunda kalın yok; ~650 Anki kartında hedef sözcük cümlede kalın değil (emoji uyarısı da bundan); ~280 yeni kelimede kart hiç hazırlanmamış (not yok). Düzeltme dosyası henüz hazırlanmadı. Yalnız telefon ikizinde denendi.
- v773 (claude): denetçi bayrak emojilerini (🇬🇧 🇩🇪…) de 'hedef sözcükten sonra emoji' sayar (lemma.js lxCardIssues; bölgesel gösterge harfleri Extended_Pictographic değil, 9 kart sahte eksik veriyordu). AYRICA 22.12 15:50 eksik dosyası için DÜZELTME DOSYASI 1 verildi: 2.100 kart (en 1.659, de 440, ru 1) — yalnız vurgu (cümlede hedef sözcük, çeviride karşılık, ipucunda anahtar kısım kalın), tür adları İngilizceye (Nomen→Noun…), eksik kategori/CEFR (~90 kart), 12 Almanca isimde artikel+çoğul. Her kart gerçek lxClaudeCheck/lxClaudeApply ile telefon ikizinde uygulanıp lxCardIssues ile doğrulandı (cümle metni değişmedi → resim yeniden çizime girmez; 1 kartta eski bir yıldız/sıklık tutarsızlığı kaldı). KALAN: 329 kart (de 265, en 64) — cümle çevirisi (extr) hiç yok, çoğunda tür/CEFR/kategori/ipucu da yok; içerik yazılması gerekiyor, DOSYA 2 henüz hazırlanmadı. Yapım betikleri oturumun geçici klasöründeydi (kalıcı değil).
- 22.12 (claude, sürüm değişmedi): DÜZELTME DOSYASI 2 verildi: kalan 329 kart (de 265, en 64) — her anlam için Türkçe cümle çevirisi (karşılık kalın), tür, CEFR, kategori, sıklık, Almanca isimlerde artikel+çoğul, 280 kartta yeni hafıza ipucu elle yazıldı. Aynı doğrulama (lxClaudeCheck/lxClaudeApply + lxCardIssues, telefon ikizi): 328 kartta eksik kalmadı, en:par'ın 2. anlam kartında eski yıldız/sıklık tutarsızlığı duruyor; take on, pave, meander kartlarında resim yeniden çizime giriyor. Dosya 1 + Dosya 2 = 22.12 15:50 eksik listesindeki 2.429 ana kartın tamamı. Pilot'un telefonunda yüklenip yüklenmediği bilinmiyor.
- v774 (claude): (1) Ders içi Görünüm → YAZI BOYUTU üst sınırı 24 → 36 px (rpSize ve #rpsr; 'Yazı ve metin görünümü' zaten 36'ya izin veriyordu). 36 px üç okuma modunda ve sesli derste taşma yok (telefon ikizi 384 px). (2) GÖRÜNÜMÜ SIFIRLA: library.js lxLookReset() — D.readerPrefs içinden yalnız görünüm anahtarlarını siler (LX_LOOK_KEYS: font,size,line,weight,listSize,glSize,appearance,sepTheme,theme,accent,pageFlow); davranış ayarlarına ve uygulama temasına dokunmaz; onay sorar. İki giriş: ders içi Görünüm sekmesinin sonunda '↺ Tüm görünüm ayarlarını sıfırla' (.rp-reset-all) ve Ders Ayarları → Görünüm → 'Görünümü sıfırla' (#lxls-reset). tests/lesson-settings-v767.cjs genişletildi. Yalnız telefon ikizinde denendi.
- v775 (claude): GEMİNİ PAKETİ 'SÖZLÜKTE OLMAYAN: Angriff → Angriffen (Plural)'. Pilot'un 'angriffen' kartı çalışmada çıkıyor ama resim paketi yüklenince sözlükte yok deniyordu: içe aktarım kelimeyi notun Kelime alanının ilk satırından okuyor (lxSlotRead build); kart başlığı kök/çekim gösterimi olan çekimli kelimelerde (başlık 'Angriff → Angriffen (Plural)', 'der Angriff, -e' vb.) bu ad sözlük anahtarıyla eşleşmiyor. Çözüm (imgslots.js): lxSlotPlan adla bulamadığı notu kutu etiketindeki parmak iziyle bulur — lxslot_<anlam>_<iz>, iz = lxSlotHash(anahtar, cümle); lxSlotByHash(h,l) dil başına iz→anahtar dizini (DV değişmedikçe bir kez kurulur, çakışan iz kullanılmaz). İzsiz/yanlış izli not eskisi gibi 'sözlükte olmayan' sayılır. tests/slot-by-hash-v775.cjs (en/de/ru). img-slots bu ortamda sql.js (cdnjs) olmadığı için çalışmıyor (bilinen ortam kısıtı). AYRICA: Pilot sözlükte kelimeyi bulamadı çünkü 'Resimli' süzgeci açıktı (kelimenin resmi yok) — hata değil. Yalnız test kartlarıyla denendi, Pilot'un paketiyle değil.
- v776 (claude): Kart onarımı → Metin: eksik sayısı 30 ve altındaysa sayının altında kelimeler ve eksikleri listelenir (#lxGapInfo .lx-gap-list; claudefix.js lxGapScan names → lxGapMemo.list, lxGapOpen kelime penceresini açar). Pilot 'hangi kelime bu?' diye sordu (1 kart: de:briefumschläge, yeni kelime). 30'dan fazlasında yalnız sayı. tests/gap-names-v776.cjs (en/de/ru); repair-menu-v761 liste düğmelerini saymaz. NOT: Dosya 1 + Dosya 2 Pilot'un telefonuna yüklendi, eksik sayısı 16.862 → 1'e indi (16:47 dışa aktarımı); kalan kart için Dosya 3 verildi.
- v777 (claude): YENİ KELİMELER ARKA PLANDA HAZIRLANIR (Pilot: 'maviye dokununca kart API ile hazırlansın'). ai.js lxAutoPrep/lxAutoQueue: w.prep işaretli (mavi dokunuşla eklenen) ve kartı hazır olmayan kelimeler, yapay zekâ ayarlıysa (aiReady) pencereye bağlı olmadan tek tek hazırlanır — cardPrompt → lxPrepareForm/aiApply (aiBulk ile aynı yol). Tetik: dokunuştan 25 sn sonra, açılıştan 15 sn sonra, sonra dakikada bir (sayfa görünürken); tur başına en çok 5 kelime; kelime başına en çok 2 deneme (w.aptry); kota/anahtar hatasında 10 dk durur (aiDownMark); açık kelime penceresinin kelimesine ve son 20 sn içinde eklenene dokunmaz (aiForSheet ile çakışmasın). Yalnız w.prep'li kelimeler — eski birikim (prepAll) otomatik işlenmez. Ayarlar → Yapay zekâ: 'Yeni kelimelerin kartını arka planda otomatik hazırla' (D.autoPrep, varsayılan açık) + durum satırı (#lxAutoInfo: bekleyen, hazırlanan, son hata; yapay zekâ ayarlı değilse uyarı). tests/auto-prep-v777.cjs (yapay zekâ çağrısı taklit; en/de/ru). GERÇEK API İLE DENENMEDİ: Pilot'un telefonunda sunucu şifresi/kredi durumu bilinmiyor; briefumschläge'nin neden yarım kaldığı (aiForSheet hatası mı, şifre mi) kanıtlanmadı.
- v778 (claude; CSS yorumunda v778): çalışma ekranı Bayrak menüsü hizalandı. Sebep: '.rmenu2 .fgrow span{flex:1}' simge kutusunu da (.rvi) genişletiyordu → bayrak satırın ortasında, yazı sağa itilmiş, uzun adlar iki satır. Şimdi .rv-menu .fgrow ızgara: 28 px bayrak | yazı (tek satır) | 20 px onay; satır 48 px; menü min(78vw,300px). tests/flag-menu-align.cjs (en/de/ru, 384 ve 340 px). Yalnız telefon ikizinde denendi.
- v779 (claude; kod yorumlarında ve test adında v779): DERS AYARLARI → GÖRÜNÜM. Pilot ekran görüntüsü: Almanca derste örnek İngilizce, kelime listesi örneği cümlenin iki katı, örnek kutusu alttaki satırın üstüne biniyor. (1) Örnek dersin dilinde: library.js RP_PV_SAMPLE (en/de/ru; yeni dil = bir satır), rpAccordion(m,tab,lessonLang) — DİKKAT: rpAccordion içinde yerel 'let cur' var, genel 'cur' oradan okunamaz (TDZ hatası verip örneği sessizce kaldırıyordu). (2) Kelime listesi yazısı okuma yazısını geçemez: rpListEff(p)=min(listSize||%80, size); applyReaderPrefs --list-size, rpListSize, rpSync etiketi, kaydırıcı üst sınırı ve appearance.js read() aynı kuralı kullanır (kayıtlı değer silinmez, metin büyütülürse yine geçerli olur). (3) Örnek kutusu: max-height kaldırıldı, altında/üstünde sayfa renginde opak bant (box-shadow) — kaydırılan satırlar kutuya değmeden kaybolur. (4) Alttaki sıfırlama düğmesi zaten vardı (lxLookReset); adı 'Görünümü varsayılana döndür', tam genişlik 48 px. tests/look-preview-v779.cjs (en/de/ru, 384 px); appearance ve list-gloss-size testleri yeni boyut kuralına göre güncellendi. Yalnız telefon ikizinde denendi.
- v781 (claude): DRIVE YEDEĞİ — ORTAK GEÇMİŞ YOKKEN ÇAKIŞMA SORULMAZ (Pilot: 'ilk kez yedek alıyorum, neyle çakıştı; her seferinde yeniden soruyor; 64 parçayı baştan eşitliyor'). Kök neden (kodla ve testle kanıtlı): bir kelime iki tarafta farklıysa ve bu cihazda o kelime için eşitleme kaydı (base.wh) yoksa mergeWord null döner → çakışma; içinde tek çözülmemiş çakışma olan parça HİÇ kaydedilmez (base.sh yazılmaz), çalışma 'Kelime çakışması' ile durur (revlog, ses, resim adımlarına geçmez) ve sonraki her çalıştırma o parçaları yeniden indirip karşılaştırır. Değişenler (sync.js): (1) noBaseMerge(k,l,r,preferLocal): base.wh[k] yokken içerik amod/imgAt'i yeni taraftan, çalışma sc.lr'si yeni taraftan; bölünemeyen kayıt ya da eşit/eksik damga → elle Yedekle'de bu cihaz, otomatik çalışmada eski davranış (sor). D.scUndo korunur. Geri yükleme sonrası ilk birleştirmede (recovering) UYGULANMAZ. Yerini kaybeden sürümler parça başına tek kayıtta: kv 'syncReplaced-<parça no>' = {at,items:[[anahtar,'drive'|'cihaz',kayıt]]} (arayüzde yok; yazılamazsa parça değiştirilmez). syncConflictCopies'e yazılmaz (o dizi her parçada baştan yazılıyor, on binlerce kayıtta çok büyüyor). (2) 'Tümünde bu cihazı koru': gösterilen çakışmadan sonra yalnız bu cihazdaki kayıt değiştiyse (prior.rh ve remoteId aynı) seçim yine geçerli; Drive sürümü değiştiyse yine sorulur. (3) Kelime döngüsünde ckpt 10 parçada bir + en geç 15 sn'de bir. (4) Bekleyen çakışma yokken 'Çakışma kopyalarını indir' altında 'Yapman gereken bir şey yok' notu. Ortak geçmişi olan gerçek iki cihaz çakışması değişmedi. tests/sync-nobase.cjs (eski kodda '300 kayıt için seçim gerekiyor' ile kalır; yeni kodda: soru yok, ikinci çalıştırmada 0 parça, 3 kelime değişince 64 parçadan yalnız 3'ü yüklenir). Yalnız sahte Drive ile test verisinde denendi; Pilot'un telefonunda base'in gerçekten eksik olduğu DOĞRULANMADI. Bilinen kalan: syncConflictCopies büyümesi (ortak geçmişli toplu seçimde), resim adımında base yokken boyutu farklı resim Drive'dan indirilir.

## 22.12.2026 — v782 (Claude, ana oturum): üstte oynat düğmesi, büyük ayar sayfası, 4. seviye çizgisi
- **Oynat düğmesi:** sesli derste alt çubuk gizliyken (`vl-controls-collapsed` / `vmini`) sürenin yanında 44 px oynat düğmesi görünür. 340–384 px'te süreyle çakışmaz (dar ekranda tekrar/anlam hapları daralır). Test: `tests/top-play-collapsed.cjs`.
- **Ders ayarları sayfası:** yükseklik 92dvh; Görünüm sekmesindeki örnek bandı en çok 30dvh (kendi içinde kayar), altında en az 4 satır ayar görünür.
- **4. seviye + kelime altı anlam:** noktalı çizgi kutunun alt kenarında değil, kelimenin hemen altında (anlamın üstünde) çizilir — `.w.l4.hasgl:not(.ph)` arka plan çizgisi, konum `100% - .66em + 2px` (anlam payı .66em ile aynı sayı; biri değişirse öbürü de değişmeli). Anlam kapalıyken eski alt kenarlık. Metin dersi + sesli dersin üç modu, en/de/ru. Test: `tests/l4-dots-under-word.cjs`.
- `vlUiSet` içindeki gecikmeli `readPaged` artık ders hâlâ açıksa çalışır.
- `reader-menu-tabs` beklentisine "Cümle kur" eklendi (v759'dan beri eksikti). `compact-reader-play`, `reader-menu-v223` v779'da da kırıktı → known-failing.
- Yalnız telefon ikizinde (384×824, 340×730) denendi; gerçek telefonda değil.

## 22.12.2026 — v783 (Claude, ana oturum): LingQ ses–yazı zamanı kendiliğinden onarılır
- Pilot yeniden aktarma yolunu izleyemedi ("şu işleri sen yap"). Artık uygulama açılınca `lqTsRepair()` bir kez çalışır: `lqts-de.json` (yalnız LingQ cümle zamanları, 2.764 Almanca ders, metin yok) indirilir; cihazdaki LingQ dersinin cümle sayısı + ilk/son cümle imzası tutuyorsa zamanlar AYNEN LingQ'nunkiyle değiştirilir, `cueEst/cueAl` silinir, `mt` güncellenir. Hizalama/tahmin YOK (Pilot'un kuralı).
- Dokunulmaz: `auLocal` dersler, cümlesi farklı dersler. `D.lqtsFix={de:1}` ile bir kez; dosya yenilenince `LQTS_VER` artır.
- İngilizce ve Rusça için dosya henüz yok (paketler Drive'dan indirilip `/home/claude/lq/build.cjs` ile üretilecek).
- Bilgi: 2.455/2.782 Almanca derste başlık LingQ'da ilk cümle ve kendi zamanı var ("Wie heißt du…?" başlık 0–0,81 sn; ses 132 sn, zamanlar 55,42'de biter — LingQ verisi).
- Test: `tests/lingq-ts-autofix.cjs`. Yalnız test verisiyle denendi.

## 22.12.2026 — v784 (Claude, ana oturum): Drive çakışmasında bu cihaz üzerine yazar, kopya saklanmaz
- **Pilot'un açık kararı** ("diğer cihaz sürümleri saklanmasın, üzerine yazsın; o işe sonra gireriz"): `sync.js` `KEEP_LOST=false`. Kelime çakışmasında (ortak geçmiş olsun olmasın, elle ya da otomatik) soru yok; bu cihazdaki kayıt Drive'a yazılır; `syncConflictCopies` ve `syncReplaced-*` YAZILMAZ. v781'in "yenisi kazanır" (noBaseMerge) kuralı artık yalnız `KEEP_LOST=true` iken devrede.
- İstisna: geri yükleme sonrası ilk birleştirme (`recovering`) eski kuralda: sorar, kopya saklar.
- Mevcut 6151 çakışma kopyası SİLİNMEDİ (cihazda duruyor); bekleyen çakışma yokken "Çakışma kopyalarını indir" düğmesi gizlendi. Silmek/indirmek Pilot'la sonra konuşulacak.
- Testler: yeni `tests/sync-device-wins.cjs`; `sync-nobase` ve `sync-word-merge` eski yolu `KEEP_LOST=true` ile sınar. Yalnız sahte Drive ile denendi.

## 22.12.2026 — v785 (Claude, ana oturum): Gemini paketleri Drive'dan kendiliğinden alınır
- Pilot'un isteği: "Drive asıl taraf; Gemini Yüklenecek klasörüne atıyor, Lexora oradan alsın, telefona indirip yükleme adımı kalksın; en emniyetlisi neyse."
- Yeni `gemdrive.js` (imgslots.js'ten sonra): ayrı Google izni **drive.readonly** (anahtar `lexora-gemtok`, aynı Client ID). Uygulama Drive'da hiçbir şeyi değiştiremez; dosya TAŞIMAZ. Adı "Yüklenecek" ile BAŞLAYAN klasörlerdeki `.apkg` dosyalarını listeler, işlenenleri `D.gemDrive.seen[fileId]={g:md5,…}` ile hatırlar (md5 değişirse yeniden işler).
- Yerleştirme: `lxSlotAuto(file,hint,say)` (imgslots.js) — `lxSlotImport` ile aynı kural, ekransız ve sorusuz: yalnız kendi cümlesiyle eşleşen resim yerleşir; yerleşmeyenlerin nedeni `D.gemDrive.log`'a yazılır.
- Zaman: uygulama görünür olunca, son bakıştan 6 saat geçtiyse ve izin sessizce yenilenebiliyorsa. Elle: Kart Onarımı → Gemini kartı → "☁️ Drive'daki yeni Gemini paketlerini al" (ilk basışta Google izin ekranı). Eşitleme çalışıyorsa paket atlanır, 30 dk sonra yeniden denenir.
- Resimler telefona yerleşince olağan otomatik yedekle Drive'daki tek yedeğe gider.
- Doğrulanmadı: gerçek Google izin ekranı (doğrulanmamış uygulamada drive.readonly uyarı gösterebilir; kapsamın Cloud Console onay ekranına eklenmesi gerekebilir) ve gerçek paketler. Test: `tests/gem-drive-auto.cjs` (sahte Drive).
- `Anki İNGİLİZCE / Anki ALMANCA` klasörlerine taşıma artık gereksiz (uygulama neyi aldığını biliyor).
- v786: kelime penceresi ve çalışma kartında cümle çevirisi Cümle alanında yoksa anlam listesinden (aiSenses / extr) tamamlanır (lxSentTrFill, yalnız gösterim; kayıt değişmez). Pilot'un 'son paketlerde çeviri gelmiyor' şikâyeti; gerçek kartında doğrulanmadı. Test: tests/sent-tr-fill-v786.cjs

## 22.12.2026 — v787 (Claude, ana oturum; v786 başka oturumun): Ders Deposu (dersler Drive'da, cihaza yalnız istenen iner)
- Pilot'un isteği: "LingQ'nun bütün dersleri Drive'da dursun; kütüphaneden beğendiğim dersi/kursu ekle dediğimde cihaza insin; telefon dolmasın; açtığım ders otomatik eklensin, istersem kursun tamamını ekleyeyim."
- Yeni `depo.js` (gemdrive.js'ten sonra), ekran `tab='depo'` (`depoScreen`). Giriş: Kütüphane sekme satırının sonunda "Depo", + menüsünde "Ders deposu".
- Drive düzeni: uygulamanın kendi görünür klasörü **"Lexora Depo"** (izin drive.file, anahtar `lexora-depotok`): `depo-index.json` (kurs + ders adları, seviye, kategori, kapak) ve kurs başına `k-<dil>-<lqid>.json` (tek kurslu paket). Dizin cihazda kv `depoIndex`'te önbelleklenir.
- Cihaza ekleme `depoAdd(k,lqid,open)`: kurs dosyası iner, yalnız istenen ders `importPackData` ile eklenir ve açılır; `depoAdd(k)` kursun tamamını ekler. Ses/zaman/seviye kuralları importPackData'nınki (tek kural). Ses LingQ adresinden çalar (ses dosyaları depoya KOPYALANMIYOR).
- Depoyu kurma `depoBuild()` (ekranın altındaki "Depoyu kur veya güncelle"): Drive'daki `lexora-lingq-*.json` paketleri okuma izniyle (`lxDriveRoTok`, gemdrive.js) indirilir, kurs kurs yazılır; parçalı büyük dosyanın bütünü atlanır; var olan ve ders sayısı aynı/az kurs atlanır. Toplayıcıdan doğrudan: Lexora `?depo=1` ile açılır, lingq.com'dan `lexora-depo-pack` postMessage'ı kabul eder.
- Kategori: `lqCatOfTags(C)` (lqcats.js) — Çocuk, Kitaplar, Haber, Podcast, Dil Öğrenme, Bilim ve Teknoloji, Tarih ve Politika, İş ve Kariyer, Müzik, Eğlence, Günlük Konuşma, Kültür ve Yaşam, Video, Diğer. Paketteki "LingQ Guided" → "Temel Kurslar" (marka adı yok).
- Doğrulanmadı: gerçek Drive/Google izni ve gerçek depo kurulumu (henüz KURULMADI). Test: `tests/depo.cjs` (sahte Drive).
- Sürmekte: bilgisayardaki Chrome'da lingq.com sekmesinde Almanca kütüphane toplaması (98 kurs, IndexedDB `lexoraCollect`), bitince depoya gönderilecek.

## 22.12.2026 — v788 (Claude, ana oturum): Drive'dan Gemini alma — eşitlemeyi bekler, özet kısa
- Pilot'un telefonunda gerçek Drive ile ÇALIŞTI (22.12 19:29: 9 paket, 287 resim zaten yerinde). Görülen iki kusur düzeltildi:
  1. Eşitleme sürerken paketler "Başka bir yedekleme… sürüyor" diye okunamıyordu → `lxSlotAuto` yerleştirmeyi eşitleme bitene kadar bekler (8 sn arayla, en çok ~15 dk).
  2. Durum yazısı ekranı dolduruyordu → tek satır özet (`D.gemDrive.log`) + açılır "Ayrıntı" (`D.gemDrive.detail`).

## 22.12.2026 — v789 (Claude, ana oturum): Depo ekranı → "Keşfet"
- Pilot: "Adını bilmediğimiz şeyi nereden aratacağız; Keşfet olsun, ana sayfadaki gibi kategoriler ve kapaklar." `depoScreen` artık Keşfet: seviye çipleri, kategori başına yatay kapak rafı (`.kf-rail`, ilk 12 kurs, beğeniye göre), "Tümünü gör ›" → o kategorinin ızgarası (`.kf-grid`), arama kurs/ders/kategori adında. Kapak yoksa renkli baş harf karosu. Kartta "3/27" ya da "✓" = cihazındaki ders.
- Adlar: Kütüphane sekmesi "Keşfet", + menüsü "Keşfet", başlık "Keşfet". `tab` hâlâ 'depo', işlev adları (depoAdd…) aynı. Dizin girdisine `lk` (beğeni) eklendi.
- Yalnız telefon ikizinde ve sahte Drive ile denendi; depo Pilot'un Drive'ında henüz kurulmadı.
- v790: (1) yazma sayacı kv 'Dgen' (index.html lxGenTx/lxStale, dataGet/dataPut, backup.js restoreKv): eski verisiyle açık kalmış ikinci pencere/sekme kayıt yapamaz, güncel veriyle yeniden açılır — Pilot'un düzeltilmiş 329 kartının eski hâline dönmesi için kanıtlanmış bir yol (tests/stale-window-v790.cjs, değişiklikten önce FAIL). (2) sync.js staleRemote: Drive kaydı bu cihazdakinden eski düzenlemeyse (amod küçük, içerik farklı) 'R' uygulanmaz, noBaseMerge ile birleşir ve Drive düzeltilir (tests/sync-stale-remote-v790.cjs). v784 çakışma kuralına (bu cihaz kazanır) dokunulmadı. Pilot'un telefonunda hangisinin yaşandığı kanıtlanmadı.

## 22.12.2026 — v791 (Claude): kalıcı Google oturumu — yedekleme 1 saatte kesilmez
- Sorun (Pilot): "Google süresi doluyor, yedekleme arada duruyor." Kod: Drive anahtarı 1 saatlik (GIS token client); yenilemek pencere ister, Android dokunuşsuz/ekran kapalıyken engeller.
- Çözüm: `gauth.js` (`lxG`). Bir kez `initCodeClient` (popup) → kod → Lexora sunucusu (`claude-worker`, `/g/exchange`) → yenileme anahtarı. Sonraki yenilemeler `/g/refresh` ile düz istek; her bölüm kendi dar izniyle (scope) anahtar alır, davranış değişmez.
- Yenileme anahtarı YALNIZ `localStorage['lexora-grt']` içinde ({rt,cid,scopes,email}); yedeğe/Drive'a/depoya yazılmaz. Arka plan yükleyicisi (drive-up.js) iş süresince `meta.auth` içinde taşır, iş bitince/durunca siler; `read()` dışarı vermez.
- Bağlananlar: sync.js `token()` (önce `lxG.token`), `pending()`/`markPending()`/`reconnect()`/`auto()` kalıcı oturumla anahtar değişse de sürer; drive-up.js `renewSelf` (süre dolunca ve 401'de bir kez); depo.js + gemdrive.js `tok()`. backup.js (Drive ZIP) ve drive-picker.js'e DOKUNULMADI (eski pencere yolu).
- Geri uyum: sunucuda `GOOGLE_CLIENT_SECRET` yoksa (`/g/status` → ok:false) ya da kalıcı oturum yoksa her şey eski yoldan aynen çalışır. Sunucu kodu çeviremezse o oturumda teklif kapanır (`lexora-gsrv-bad`).
- Hesap güvenliği: geçerli eski anahtar varsa e-posta karşılaştırılır; yoksa ve cihaz daha önce eşitlediyse seçilen hesabın appDataFolder'ı boşsa oturum kurulmaz (`permConnect`).
- Ekran: Veri Merkezi → Google Drive kartında "Kalıcı oturumu aç" düğmesi (sunucu hazır + oturum yok) / "Kalıcı oturum açık · e-posta" satırı.
- Sunucu: worker.js'e `/g/*` eklendi — Cloudflare'e ELLE dağıtılmalı + `GOOGLE_CLIENT_SECRET` gizli değişkeni. Google Cloud'da uygulama "Yayında" olmalı (Test'te yenileme anahtarı 7 günde düşer).
- Test: `tests/perm-session-v791.cjs` (sahte sunucu/Google/Drive, 384×824). DOĞRULANMADI: gerçek Google + gerçek Cloudflare + Pilot'un telefonu (sunucu adımları henüz yapılmadı).

## 22.12.2026 — v792 (Claude, ana oturum): Keşfet artık hazır katalogdan okur; telefonda depo kurma YOK
- Pilot: "Bak yedek yaparken çakışmasın!!!" Telefonda kurulan depo (190 MB indir + yükle) kaldırıldı; `depo.js` Drive'a hiç yazmaz (yalnız GET, drive.readonly = gemdrive izni).
- Drive: `Lexora Depo/lexora-depo-katalog.json` (v2, ~1 MB, Claude hazırladı): kurs → paket dosya kimliği `p`, bayt `o`, uzunluk `z`. Ders açılınca `Range: bytes=o-(o+z-1)` ile yalnız o kurs okunur (Range yoksa tam dosyadan kesilir). Katalog cihazda ayrı IndexedDB `lexora-depo`'da; Drive'daki daha yeniyse arka planda yenilenir (en yeni modifiedTime).
- Katalog: en 191 kurs/6.609 ders, de 212/6.259, ru 62/1.745. 465 kursun bayt aralığı yerel kopyalarla doğrulandı. Paketler DEĞİŞTİRİLİRSE/SİLİNİRSE katalog bozulur → `tools/depo-katalog.cjs` ile yeniden üret. Yeni paketler: `tools/depo-split.cjs` (≤5 MB dosyalar), Drive bağlayıcısıyla yüklenir. (İki betiğin yolları Claude'un /home/claude/packs klasörüne göre.)
- Yeni Almanca: `lexora-lingq-almanca-ek-01…10.json` (92 kurs, 3.469 ders; metni LingQ'da 404 olan 155 ders atıldı). Ayrıca `lexora-lingq-ingilizce-video.json` yüklendi.
- Sürmekte: İngilizce kütüphane toplaması (150 kurs, 50+ beğeni) Chrome lingq sekmesinde `window.__lxE`, IndexedDB `lexoraCollect` (C.l==='en').
- Eski "Lexora Depo/k-*.json" ve depo-index.json artık kullanılmıyor (Pilot silebilir). Test: `tests/depo.cjs` (sahte Drive); telefonda denenmedi.
- 22.12 21:55 (Drive düzeni, kod değişmedi): `lexora-depo-katalog.json` → `Lexora/02 • LingQ Ders Paketleri/` (klasör 1C1o7PeVuqCdFYH7opK41ZIFY0M4C_v3X). Eski "Lexora Depo" klasörü ve `lexora-lingq-ingilizce-kitaplar2.json` (8 parçayla birebir aynı, 42 kurs doğrulandı) Drive'da **Silinecekler** klasöründe; Pilot kendisi silecek.
- 22.12 22:20 (Drive düzeni, kod değişmedi; Pilot'un isteği "lexora özelinde gereksiz dosya olmasın"): `Lexora/` altında yalnız iki klasör kaldı: `01 • Ders Paketleri (silme)` (kimlik 1C1o7…, eski adı "02 • LingQ Ders Paketleri"; katalog + Almanca/İngilizce/Rusça paketleri) ve `02 • Yedekler` (1n4qAZ…; "Lexora Yedek - 2026-12-21_15-36" 110 parça + 20.12 sözlük dışa aktarımı). Silinecekler'e taşınanlar: 06 Aile Kütüphanesi (ders paketlerinin aynısı), 01 Ortak Sözlük, 03 Kelime Talepleri, 04 Yönetim, Önce Oku, "2026-12-21 • Sözlük ve ders yedeği". Anki/Yüklenecek/Kırmızı Bayraklı klasörlerine dokunulmadı.

## 23.12.2026 — Keşfet kataloğu genişledi (kod değişmedi)
- İngilizce toplama bitti: `lexora-lingq-ingilizce-ek-01…21.json` (139 kurs, 5.338 ders) Drive'da `Lexora/01 • Ders Paketleri (silme)/İngilizce`. 11 kurs (English with Lucy, Spotlight English, Luke's English Podcast…) LingQ'da içerik vermedi, alınmadı.
- Yeni `lexora-depo-katalog.json` (kimlik 1XbimUGMAjc3GINSoBQKHA3VDHcjnkuvz): en 312 kurs/11.247 ders, de 212/6.259, ru 62/1.745. 586 kursun bayt aralığı doğrulandı. Eski katalog `eski-katalog-20261222.json` adıyla Silinecekler'de.
- `tools/depo-katalog.cjs`: yinelenen kursta beğeni sayısı büyük olandan alınır. LingQ sekmesi kapatıldı; süren toplama yok.
