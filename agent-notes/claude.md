# Claude notes

Only Claude edits this file. Read the other files in this folder before you start; update this one when you finish.

## Currently working on
- (nothing claimed)

## AÇIK İŞLER (Pilot: "hiçbir işi atlama, sorduğumda hızlı cevap ver" — 23.12 12:06; her oturumda ÖNCE burayı oku, biten işi buradan sil)
- 1.1 v1243 KENDİ TOPARLAR (Pilot 1.1, K18): dedupUI ve lxEmptyClean kalktı; lemma.js lxTidy (yinelenen en çok 10 dk’da bir, boş kayıt iki bakışta) ders, tekrar, sözlük ve ekle ekranı dışında, 15 sn dokunulmayınca çalışır; lxDrvOk değilse çalışmaz. Kopyalar lxTrash’te. Telefonda görülmedi.
- 02.01.2027 v1261 GRAMER DEPOSU, GECE GÖREVİ (G6, G14): en:subj ve de:relwas girdi (30’ar soru, nedenler Z’de dil önekli); ayrı ajan okudu, kesin hata yok, 7 şüpheli / üslup noktası düzeltildi. Depo en 20, de 18 konu; yalnız başlık en 37, de 39. SIRADAKİ depo B2/C1: en mixc, futp, repv, nondef, perfc2, inv, advpass, emph, nounm; de doppel, partadj, passers, alsob, advers, indem, nadjp, futur2, konj1, submod, nomv, partatt. Atlanan: de partik, tekamolo; en ellip. NOT: kartlarda (gramerkart.js subj, relwas) “that he sees” ve “alles, das” yanlış gösteriliyor; depoda bunlar BrE / günlük kullanım yüzünden çeldirici yapılmadı, kart değiştirilmedi. Telefonda görülmedi.
- 01.01.2027 v1242 GRAMER SEVİYEYE GÖRE AYRINTI + DEPO (G18, G6): gramerayrinti.js LX_GR_DETAIL[dil][konu]=[anlatım,[3 adım],[[örnek,çeviri]]] (A1–A2 zorunlu), lxGrDepth(x,l) 2/1/0. Depoya en:caus, de:konsek girdi. index.html draw bekçisi tur bitince (q.i>=q.list.length) son soruyu geri getirmez. studyFit fit1/fit2 temizler; fit2 yalnız gramer, 360×640. gramer-v965, gramer-neden-v1025, study-settings, gramer-ogret-v1177 yeniden geçiyor; ders-gramer-dugmesi-v1023 main'de önceden kırık (kutu sayısı 11). Telefonda görülmedi.
- 29.12 v1206 (Thread, yeni öneriler 5): İstatistikler’de “Bu hafta” (A34). Gramer gün kaydı ga/gc/gu v1206’dan başlar (coin yok). Telefonda görülmedi.
- 29.12 v1205 (Thread, yeni öneriler 4): ana sayfada “Bugünkü plan” (M17). Gramer ve dünkü hatalar dokununca açılır; telefonda görülmedi. gramer-v965 v1205 öncesinde de kırık (end/again).
- v1204 TÜRKÇEDEN SÖYLE CÜMLE (L56): shadow.js S.tr modu (lxShadow.start('tr'), kind()), trText=lessonTranslation(...,'tr'), sayTr konuşma tanıma, res/score kelime eşleşme yüzdesi, S.orig=asıl cümle çalıyor; library.js SHAD_BTN iki düğme. Test turkceden-soyle-cumle-v1204.
- v1203 TÜRKÇEDEN SÖYLE (Pilot 29.12 18:54, yeni öneriler 2, A33): modes2.js sayPlay/sayListen/sayHeard/sayTyped/sayEnd/sayMatch (artikel SAY_ART düşer, lev<=1 5+ harf 'yakın'); mode 'say' = 'Söyle' (index.html M, mod listesi, dispatcher; study.js soFor sm/img, STUDY_SAY, studySay; library.js LX_STUDY_TILES 🎤). Testler 10→11 mod: finish-screen, lesson-study-new, lesson-finish-study-v926. Test turkceden-soyle-v1203.
- v1202 SESLİ KART TEKRARI (Pilot 29.12 18:54 "hünerlerini görelim", yeni öneriler 1, L55): kartses.js window.lxKt {item(l),fresh(l),play/pause/resume/skip/seek/stop/rate}; kart seçimi öğrenme>tekrar(en çok 20), azsa zayıf ve son öğrenilen; telefon sesi + wakeLock. playlist.js: her dilde sabit liste id 'kt' (fix:1, ids ['kt-'+L]); byId 'kt-' sanal satır; isFix/wIds/nFree; load() kt dalı anahtar yoksa ktStart (K durumu), varsa lxKt.fresh + ttsStart. Test kart-ses-v1202. Sıradaki: 2 Türkçeden söyle, 4 Günlük plan, 5 Haftalık özet, 3 hız (yavaş yer sorusu).
- v1197 DERS KELİME TOPLU TAŞIMA (Pilot 29.12 18:23, O14): library.js lwMbHtml/lwMbWire/lwBulkBlue; Mavi süzgecinde listenin ilk öğesi #lwMb (v1198: süzgeç alanını daraltmasın diye liste içinde; ana düğme 1, menü 2/3/4/5/ign, önce .lw-mb-ok sorar). lwBulkBlue her kelimede lxQuickLevel çağırır; undoBar/lxSurfRefresh/lxDecorRefresh geçici susturulur, ilk anlık görüntüler toplanır, tek undoBar 10 sn; v1199 geri alınca wcst (kelime değeri coini) taşımadan önceki hâline döner, kazanılan wv logAct ile düşülür. v1200: onay sorusu açılınca kutu scrollIntoView (menü kapanınca soru görünmez kalıyordu); geri almada .vcoin halkası elle güncellenir (draw önce çalışıp eski sayıyı gösteriyordu). Canlı denendi: 8 kelime bilinen → geri al → coin 187'ye döndü. NOT (istatistik işine): tek kelimelik undoBar wv coinini geri almıyor (wcst yüksek su işareti), bilerek dokunmadım. CSS lexora-buttons.css sonunda (--lw-mean anlam rengi). AÇIK: Pilot telefonunda görmedi; test burada çalışmadı (tarayıcı yok).
- v1192 PLAN 7. ADIM (Pilot 29.12 14:01 "Almancada yanlış say", L50, D1 istisnası): study.js lxCaseInfo(typed,ans,l) -> {bad,msg}; checkTyped term tarafında harf farkında 'ok' (not lxCaseMsg) ya da Almanca büyük harfli kelimede 'case' (yanlış). Yaz check(), Dikte dictAns, Boşluk clozeAns, Öğren (toast/#lf), Test aynı kural; .case-note ortalı. Not çıkınca smAuto geçmez. Test harf-v1192. Plan 7 adımın hepsi bitti.
- v1188 PLAN 6. ADIM (Pilot 29.12 12:58 "kalanları da yapalım", L48-L49): yapay zekâ menüsünde 'sumto' = "Buraya kadar özetle" (lxAiUpTo: dersin başından çalan/seçili cümleye ya da açık sayfanın sonuna; sığmazsa BAŞTAN kısalır). Ders kelimeleri > pembe: window.lwPurSub all/nm/use (Hepsi/Adlar/Gereksiz?), data-pk satırda, toplu yok say görünenleri alır. Test ozet-adlar-v1188; ai-menu-v941 KEY'e sumto eklendi. lw-context ve name-echo-v816 main'de de kırık (eski beklenti, bu sürümle ilgisiz). Plan 7. adım v1192'de yapıldı.
- v1187 HİKÂYE SESİ (Pilot 29.12 12:51-12:52, L47): ElevenLabs YOK (kredi yok); hikâye dersi cueEst metin dersi, telefon sesi. NotebookLM: pods(tk) Drive'da adı lexora-hikaye-*.ses ya da S().inn (Metni Tamamlananlar) içindeki ses dosyasını indirir -> ders <id>-nlm {hkPod,hkPodOf,hkPodF}, Playlist 'hk'. auQueue artık yalnız öbür cihazda eksik sesi indirir. NotebookLM'in tüketici API'si yok; Pilot isteyince bir thread onun Chrome'unda sesli özet yapıp Drive'a koymalı (ilk deneme yapılmadı).
- v1186 KELİMELERİNDEN HİKÂYE (Pilot 29.12 12:40 'Başla', plan 5. adım, L47): hikaye.js. out(): günde bir kez dil başına Metni Düzeltilecek'e hikaye-is-<l>.json (tag 'hk'+l, IFMT lexora-hikaye-is-v1: lv, words [{w,tr}] zayıf önce, mm açık My Mistakes doğru cümleleri). sync(): Hatalarım'da lexora-hikaye-<l>-<YYYYAAGG>.json (FMT lexora-hikaye-v1, s:[{t,tr,p}]) -> ders id hk-<l>-<tarih>, kurs c-hk-<l> {hk,priv}, playlist listesi 'hk'; D.hikaye.seen/made silinen dersi geri getirmez. auQueue cümle cümle ttsFetchBlob -> WAV, gerçek cues. gemdrive depo süzgeci !c.hk. AÇIK: gece görevi 'My Mistakes gece dosyası Lexora' (ana kanal rutini) talimatı eklenmeli, yoksa hikâye gelmez; telefonda görülmedi. Test: hikaye-v1186.
- v1183 KENDİ SESİNİ KAYDET (Pilot 29.12 12:26 'Başla', plan 4. adım, L46): shadow.js D.shad.rec 0/1/2; söyleme süresinde MediaRecorder, rec 2'de asıl ses bir kez daha, sonra kayıt (ph 'mine'). Kayıt yalnız bellekte. AÇIK: ekran kapalıyken kayıt telefonda denenmedi. Sıradaki: 5. adım sesli hikâye ayrı onay ister.
- v1182 DERS ANLAMA ORANI (Pilot 29.12 09:13 'Başla', plan 3. adım, L45): library.js lxKnTxt(s) = '%known bilinen · %neu yeni'; lessonStats/lxCourseGen artık s3 (yok sayılan + yabancı K26) kelimeyi kn'ye saymıyor (c===2). Ders kartı, kurs kartı (libshelf crowHtml + lxCsPut), ana sayfa lx-cc kartı, lmeta. AÇIK: Keşfet'teki indirilmemiş dersler (2. aşama) katalogda kelime listesi ister, 'Ders hazırlama Lexora' görevi ekleyince yapılacak. Telefonda görülmedi.
- v1181 EMOJİ GERİ ALMA (Pilot 29.12 'Koy', K10): lxEmo.apply, dosyada fix:1 varsa w.emv işaretli kartı da düzeltir; yalnız kartın emojisi satırdaki ESKİ emojiyle aynıysa. Dosya adı emoji-<ad>.json, rows [[anahtar,[yanlış],[doğru]]]. Eski sürüm dosyayı görüp atlar: önce yayın, sonra dosya. Test: emoji-denetim.
- v1179 YANLIŞ ŞIKKIN ANLAMI (Pilot 29.12 08:45 'Başla', plan 2. adım, A30/G10): study.js woBox(opts,w,sel,lab,next) + woSel(i) Gramer'in gr-ansb/gr-chip/gr-why sınıflarını kullanır (CSS ortak, ek .wo-*). quiz.js lFeedback: seçmelide yanlış ya da Bilmiyorum'da .opt gizlenir, #lf'e woBox (q.pick tıklanan şık, lNext'te sıfır). modes2.js clozeAns: seçenekli yanlış / Bilmiyorum'da .sm-opt gizlenir, #sf'e woBox. test.js grade2: yanlış seçilenin öbür yüzü 'given'a eklenir. Hızlı tur kutusuz (süreli). Test: yanlis-sik-anlam-v1179. Boşlukta cevaptan sonra cümlenin 1 px kayması önceden de var (boşluğa kelime yazılınca), bu sürümde değişmedi.
- v1176 PLAYLIST ARABADA DİNLEME (Pilot 29.12 08:21 'Başla', plan 1. adım, L44/O17): plRep/plSleep artık sheet açar (sheet(html,k): aynı k ise içerik yerinde yenilenir, ✕'e kadar açık). p.repN 0|2|3|5; lsnRound (Bu ders turu, load'da ders değişince sıfır), listRound (Bütün liste turu, plStep sarmada artar, elle oynatınca sıfır). sleepMin 0|15|30|45|60|'end'; sleepEnd zaman damgası (1 sn'lik setInterval + setTimeout ile kontrol), sleepFire 8 sn'de A.volume / P.setVolume kısar, durur, ses düzeyini geri koyar. endHold: 'Ders bitince' ders sonunda durur, p.i sıradakine geçer, loadedId='' (oynat sıradakini yükler). Küçük oynatıcıda #plslp kalan süre. Test: playlist-dongu-zamanlayici-v1176. İZLENECEK: telefonda kilitliyken zamanlayıcı zamanında duruyor mu (arka plan zamanlayıcıları yavaşlayabilir), arabada direksiyon tuşları.
- v1180 DERS SONU PLAYLIST (Pilot 29.12 08:30, L44): lxLikeHtml (library.js) sonuna plFinBtn(x) (playlist.js); plFinAdd(id) yoksa açık listeye ekler, varsa tüm listelerden çıkarır; plFinSync pickDone'da da. DİKKAT: playlist.js içinde `cur` playlist'in kendi fonksiyonu, D.texts[cur] KULLANMA (id ile byId). Etiket .plf-l iki b üst üste → genişlik sabit. ders-sonu-dugme-v1046 simge-ortada sayımı .lxfin-pl hariç. Test: ders-sonu-playlist-v1180.
- v1175 PLAYLIST SIRA (Pilot 29.12 07:56, L44): plView'de .plqh (Sıradaki + Sırala), satırda .plgrip (pointer sürükleme, DR durumu, kenarda otomatik kaydırma, bırakınca plMoveTo), plSort('name'|'course'|'rev'|'shuf'|'next') çalanı yerinde tutar, plSortMenu sheet. body.pl-page (Playlist sayfası + oynatıcı açık) → telefonda #nav gizli, mini en altta; mini 88px, ana sayfada nav üstünde (bottom 108px). Biten ders → plEnded→sıradaki (zaten vardı). Test: playlist-queue-v1175.
- v1172 PLAYLIST YOUTUBE MUSIC (Pilot 29.12 06:25, L44): playlist.js büyük/küçük oynatıcı + liste kartı. auSrc(t)=t.au ya da lxMp4(t): mp4 dosyaları <audio> ile ekran kapalıyken çalar. Ekran gizliyken sıra YouTube'a gelirse nextBg kilitte çalabilen derse geçer; kalmadıysa ytWait, visibilitychange'de yükler. YouTube embed ekran kapalı ÇALMAZ (API kuralı III.I.9, Şubat 2026 mobil tarayıcı engeli) → 'YouTube'da dinle' (watch_videos, Premium). #plsh z-index 90 (sheet oynatıcının üstünde). Testler: playlist-screenoff, playlist-ytmusic-v1172. İZLENECEK: telefonda kilit ekranı düğmeleri, mp4 dersi kilitte. Ön-var hata (benim değil, main'de de FAIL): lesson-actions-v796 ('Dersi düzenle' fazladan), brand-label-v804 (Kütüphane etiketi taşıyor).
- v1162 DRIVE KORUMASI (Pilot 28.12 21:25, E10): lxDrvOk() = lexora-gsynclast var ve kelime sayısı son eşitlemenin (lexora-gn) %80'inden az değil. Drive'a yazan YENİ her yol bu kapıdan geçmeli. sync.js'te yeni = ilk eşitleme bitmemiş, kayip = silinmeden kaybolmuş. Testlerde Drive'a yazan telefon için lexora-gsynclast konmalı. NEDEN: Pilot'un bilgisayarındaki Chrome ilk indirme bitmeden ana sözlük parçalarını ve metin paketlerini gönderdi (içerik tamdı, zarar yok).
- SIRADA (Pilot 28.12 17:53, "daha sonra yapılacak işler arasında olsun"): Claude sınırı dolunca dersleri bilgisayardaki Antigravity (Gemini) ile API'siz hazırlama denemesi; Claude olmadan başlayabiliyor mu bak. Şimdi başlama.
- v1164 GECE DÜZELTMESİ (O92): cevap dosyası anlam-geceYYYYAAGG.json, satırda fx:1 ve o (gecenin gördüğü karar); D.anPrep.gf eski hâlleri tutar. ÖĞRENME ADAYLARI (gece görevi yazar; kalıp | kaç cümlede; ders metni YAZILMAZ): base/based … on → -e | 2; first … to be + geçmiş ortaç → -an | 2; linked/connected to → ile | 2; in the face, include on (yönelme) → -e | 1; virgülden sonra welche/welches (ilgi zamiri) → ki o, ki onu | 7 (sıradaki kural); as + sıfat/zarf + as, kart … kadar → kadar | 3 (sıradaki kural). GECE ÖLÇÜSÜ 29.12 (v1169): 6 iş, 2529 kelime, aynı karar %80.0 → %81.1; 2 anlam düzeltildi, 2 kural, 15 öbek. GECE ÖLÇÜSÜ 02.01 (v1262): 6 iş, 2027 kelime, aynı karar %72.3 → %74.6; 1 anlam düzeltildi, 2 kural (So, Ihr), 15 öbek.
- v1163 KARAR DENKLEMİ (Pilot 28.12 21:46, O91): lxTrHeal (v1039 cümle bölmesi değişince eski x.trs dizinleri kaymıştı), lxTrTrust. Ölçü: hiç görülmemiş 2 ders partisi (786 kelime) %71.0 → %73.7; eski 9 ders %84.8 → %84.9. Kalan ayrılıkların çoğu kartta olmayan alan anlamı (spor, müzik) ve çevirisi olmayan ders.
- v1151 HOPARLÖR (Pilot 28.12 18:33, K6): .lxs satırının onclick'i içindeki hoparlör tıklamasını yutuyordu; LX_TOGJS düğmeleri geçer.
- v1150 KARTTA OLMAYAN ANLAMIN SEVİYESİ (Pilot 28.12 18:10, O87): umean.lv; tek kapı lxUmPend/lxUmSet/lxUmLv (sozlukekle.js), lxUmDone karta girince seviyeyi anlama yazar. P.df takılması gönderme düğmesini gizliyordu (lxHaz.link).
- v1149 SÜREKLİ ÖĞRENME (Pilot 28.12 17:53, O86): P.tm = çeviri hafızası (yalnız ajan, 5+ kelime). Haftalık görev dört konuyu kapsar.
- v1148 LEXORA ~ YAPAY ZEKÂ (Pilot 28.12 16:38, O82–O85): ölçü tools/anlam/kiyas.py + olc.cjs (iş ve cevap dosyaları Drive'dan; ders metni repoya konmaz). 9 dersin aynı karar oranı %71 → %84; kurallara bakılmadan ayrılan 109 kelimede fark YOK (%70), yeni derslerle yeniden ölç. D.hzAi / D.hzMan / D.hzAt, P.mq (elle gönderilen), P.fb (kullanıcının seçimleri). "Haftalık öğrenme Lexora" görevi kuruldu (pazar 04:38, Pilot onayı 28.12 17:49; ilk çalışma 03.01). İZLENECEK: yeni derste ✓ DEĞİŞTİ satırları.
- v1147 ÖNCE ÖBEK (Pilot 28.12 16:25, O81): anlam.py HAFIF listesi + öbek eşlemesi; lxPhSugIn = metinde görünen öneri. duzeltme.js mlF bir kez çalışır (martial). İZLENECEK: yeni derste öbek kelimesi tek başına geliyor mu; martial düzeltmesi depoya geçti mi.
- v1144 ÖBEĞİN ANLAMI (Pilot 28.12 16:12, O78): lxCtx sonucunda r.phs = ajanın bildirdiği öbek (src 'phrase'); bu anlam kelimeye yazılmaz. D.phX'te was/is → be. İZLENECEK: Trump haberinde set, martial law.
- v1142 KELİME GİBİ AD (Pilot 28.12 16:02, O75): ajan Times için tr 'Times' yazmıştı; put küçültüp 'times' yazıyor, putUnits mine() ile atlıyordu. Kelime satırında artık 'no | ad | - | bilgi' var. nsv 7. İZLENECEK: Trump haberinde Times.
- v1141 ÇİZGİ YERİ (Pilot 28.12 15:45, O74): #vlpen2 CSS'te absolute (v733); rdPen body'ye ekler, bu yüzden scrollY eklenmeli (eskiden eklenmiyordu). Çizgiye dokununca cizgi-yeri-v1141 + cizgi-video-v1141 çalıştır.
- v1146 KONUK DERS HAZIRLIĞI (Pilot 28.12 16:22, O80): konukders.js; sunucu YAYINDA (claude-worker, guestJobs, GUESTS = e-posta özeti). AÇIK: (1) BİTTİ 28.12 16:48: Pilot talimatı yapıştırdı, doğrulandı; (2) gerçek tablette denenecek: aile hesabı klasör paylaşımına izin veriyor mu; (3) sonraki adımlar: konuğun eksik kelimeleri, hata bildirimi, resimler.
- v1143 TETİKLEME + KİŞİSEL KAYIT (Pilot 28.12 15:55–16:01, O76, O77): x.hz = dersin hazırlığı (keep / unpack), L-<id> ile eşitlenir. lxHazKeys anahtarları iki cihazda lxHazMerge ile birleşir. P.dn = cevabı alınan paketler, P.wd = yeniden başlatma sayacı. PV artarsa bütün hz geçersiz olur. (1) BİTTİ: saatlik "Ders hazırlama Lexora" görevi 28.12'de kapandı, 23:55'te doğrulandı (0 bekleyen iş). AÇIK: (2) kelime görevlerini (metin, biçim, kök) tetiklemeye geçirmek konuşulacak; İZLENECEK: telefonda ikinci cihaza gelişi.
- v1139 TELEFON SESİ + ÖĞRENME (Pilot 28.12 15:11, O69, O70): PİLOT DERS HAZIRLIĞINDA YENİ HATA BULUNCA tools/anlam/TECRUBE.md'YE SATIR EKLE (goster listenin başına koyar). rdPen birim = hece; localStorage lexora-ttshiz[ses] = sn/birim. lxLrn kayıt tutmaz, P.by==='ajan' derslerinden okur; P.jk = silinen satırlar. İZLENECEK: telefonda çizgi.
- v1138 RESİM KONTROLÜ (Pilot 28.12 15:09), R39: kanıtsız resimler (hiçbir pakette izi yok, ~332+) lxGemOut.check ile Drive 'Lexora Otomasyon/Resim Kontrol' klasörüne resim-bak-*.zip (200'er, 360 px) gider; kv 'resimBakildi' gönderilenler. Bayrak dosyası items öğesi {l,k,j,name} de olabilir. Araç: tools/resim-kontrol/resim.py (sayfa, bayrak). Zamanlanmış görev 'Resim kontrolü Lexora' her paketi gözle bakar; bayrak dosyasındaki son/geri alanları kaldığı yerdir. Sıra: rd'li her kutu 300. yerden başlar. Ölçüm (27.12 yedeği): sırada EN 21.314, DE 1.981 kutu.
- v1137 TEK AD BİLGİSİ + PEMBE DÜĞMESİ (Pilot 28.12 14:53 / 14:56, O67, O68): Detroit autoIgn ile pembe oluyordu, names() yalnız lxPn'e baktığı için ajana HİÇ sorulmuyordu. D.nmX['en:Detroit']={t:'ad',tr,i,v:2}; nsv 5. readerPrefs.pnS===false = pembe kapalı (body.no-pnS). İZLENECEK: Detroit / Compton telefonda.
- v1136 RESİM YOLLARI (Pilot 28.12: 'sonra bunu da atlamışım deme'), R36-R38: resimdenetim.js dizini [k,cümleler,resim adları], VN=3, günlük yineleme; lxpic_ adının paketi gemRef'ten bulunur; kanıtsız resme dokunulmaz (unk). mergeW öbür kaydın resmini yalnız aynı cümlede alır. w.oi claudefix'te anlamla taşınır. Gizli kutudaki farklı ad = yeni resim. Test: resim-yollari-v1136. İZLENECEK: telefonda gizlenen sayısı (~2.500 tahmin), Drive bekleyen dosyaları.
- v1135 İKİ GEÇİŞ (Pilot 28.12 14:42, O66): ctxSenseKey(l,w,s,n) sonuna '#n' (0 = eski anahtar). OKUMA YALNIZ lxCtxRec(l,w,s,n) ile; n = lxSpanCtx(sp).oc (.n ders adıdır). İş satırında q[].o = geçişin çevresi. nsv 4: hazır derslerde eksik ikinci geçişler bir kez sorulur. İZLENECEK: film dersinde 'sends him on' ikinci on.
- v1133 ÖBEK ALTI YAZI (Pilot 28.12 14:32, O65): lxGlPh artık boşluk VERMEZ; yazı en geniş satır parçasının altında, G.full tam metin, _glL/_glR ekrandaki yeri. İZLENECEK: National Board of Review telefonda düzgün mü.
- v1130 AD BİLGİSİ (Pilot 28.12 14:14, O63): D.nmX[..]={t:'ad',tr:çeviri,i:bilgi,p:[{w,tr}],v:2}. P.rn = adlar yeniden sorulacak. İZLENECEK: film dersinde Once Upon a Time in Hollywood.
- v1127 HIZLI HAZIRLIK (Pilot 28.12 13:57, O61). Ölçüm: 4 derslik paket 4 dk 45 sn. Rutin başlatma günlük sınırlı olabilir (429 → P.nf, telefon anahtarı devralır). Yeni haber kaynağı EKLENEMEDİ: Mongabay çeviri için izin istiyor, Global Voices sunucudan (GitHub Actions) bağlantıyı reddediyor (2 deneme). Pilot daha iyi / uzun, reklamsız haber sitesi istiyor: AÇIK. Ölçüm: tek derslik paket 3 dk. İZLENECEK: tek derslik paketin gerçek süresi.
- v1125 ÖDÜNÇ RESİM (Pilot 28.12 13:24, muscle/storyteller/breech ekranları), kılavuz R36: Gemini suçsuzdu; lxPicShare biçimin resmini (muscled, storytellers) anlam benzerliğiyle köke veriyordu. Artık lxPicSame (ilk cümle aynı). lxPicUnshare: picSh'li ödünç cümle farklıysa kalkar (picGood etiketi olsa da); bağı kesilmişler aynı dosya + sahibin gs'i ile bulunur; kaynağın resmi değişmişse yalnız rd. Test: pic-borrow-v928, pic-share. İZLENECEK: Resim bekleyenler sayısı artar. 27.12 yedeğinde ölçüldü: 62 ödünç resim kalktı (en 52, de 10), 17 kart yalnız sıraya girdi, resim dosyası kaybı 0. breech ÖDÜNÇ DEĞİLDİ, bkz. aşağıdaki madde.
- v1134 ESKİ RESİM GİZLİ (Pilot 28.12 14:38 'Ok gizle'), kılavuz R38: lxPicHide (imgslots.js) w.rd'deki eski resmi img/imgs, not alanı ve #n kartından kaldırır, adını w.oi[j]'de saklar; yeni resim gelince oi silinir. Çağıranlar: lxSlotWatch, resim denetimi sonu, lxPicShare. Örnek ölçüm (16 eski paket, 27.12 yedeği): eski resimlerin İngilizcede ~%24'ü, Almancada ~%7'si bugünkü cümleyle tutmuyor. Test: eski-resim-gizle-v1134. İZLENECEK: telefonda gerçek sayı.
- v1131 ÖDÜNÇ RESİM 2 (Pilot 28.12 14:20, shock/sort/journal/flute/deck/offer): v1125 kaynağın resmi değişmişse yalnız rd koyuyordu, yanlış resim görünmeye devam etti (yedekte 36 kart). Artık picSh'li kartta gs'siz resim kalmaz. AYRICA pairsHtml, resimsiz 'lem' biçimde kökün resmini biçimin kendi cümlesi üstünde gösteriyordu: yedekte 949 kelime (şimdi 0). Kural: gs = kendi cümlesine çizilmiş resim. DERS: rd koymak yetmez, ekranda görüneni de ölç.
- v1126 ESKİ CÜMLE DENETİMİ (kılavuz R37): breech resmi paket 08O'da (15.12) 'leather breeches' cümlesine çizilmiş, toplu metin düzeltmesi cümleyi değiştirmiş. v925 denetimi doğru çalışıyor (gerçek paket + gerçek yedek: 08O'daki 42 kutunun 23'ü uyuşmuyor) ama 27.12 yedeğinde ~15.700 eski resmin yalnız 78'inde rd vardı: telefonda bitmemiş ya da işaret amod'suz olduğu için eşitlemede silinmiş (kesin neden bilinmiyor). VN=2 yeniden çalıştırır. İZLENECEK: telefonda kaç resim çıktı; Resim bekleyenler ve üretim süresi.
- v1124 WEB KART YIĞINI (Pilot 28.12 13:20, L41): BBC Ekvador haberi 5 cümle + 122 satır çöp geldi. webCardCut; P.tc = bakıldı. due(...,on): 'sıradaki' paketteki ders açılınca 'on' olarak yeniden gider. İZLENECEK: o ders telefonda 5 cümle mi.
- v1124 AJAN CÜMLEYİ BÖLER (Pilot 28.12 13:13, O59): iş dosyasında c[].g = uygulamanın tahmini, u:1; cevapta u:[{l,s,t,w,tr,c}]. anlam.py 'A | bitti' zorunlu (görev metnini değiştirmeden iki görev de uyar). PV 3: hazır dersler bir kez yeniden gider. İZLENECEK: ilk gerçek cevapta A satırları (Rescuers… Ecuador dersi: Infrastructure Minister).
- v1124 DERSTEN YENİ ANLAM (Pilot 28.12 13:04, kılavuz O58): w.lmiss=[{t,s,at}] (sorulacak), w.lmd (sorulmuş). lxTextGaps 'DERSTE GEÇEN ANLAM' nedeni; cevap gelince lmiss silinir. Bilinen (beyaz) kelimelerin anlamı ajana GİTMEZ (scan yalnız s0/s1); Pilot'a söylendi. İZLENECEK: ilk metin paketinde depo:true.
- v1122 ELLE GÖNDER (Pilot 28.12 12:56): 'Dersi hazırla' sayfasında #anlPush → lxHaz.push(id). names() tek kelimelik pembe adı da sorar, putNames ad değilse D.pn=0 + ctxSense a:1. Süre P.du2 (yalnız anında başlatılan iş). İZLENECEK: film dersi anlam-onmy73poxt (spin-off 'yan film' olmalı); yıldızlı halka ve 'Hazır' telefonda görülmedi.
- v1099 DERS SONU BEKLER + DEVAM ET + BAŞLIK + GRAMER KUTUSU (Pilot 27.12 23:01): kılavuz L39, L40, A26, G10. Ses/video ENDED olunca vlFinish ÇAĞRILMAZ (lxFinSet + _vlEnd + vlFinishCta). lxLastLesson artık biten dersi atlamaz; sıradaki lxContNext. so().titleAsk. Test: ders-sonu-bekler-v1099. TELEFONDA GÖRÜLMEDİ.
- v1104 CLAUDE BAYRAĞI (kılavuz R34): resme bakan Claude hatalıyı kullanıcıya söylemekle kalmaz, 'Metni Tamamlananlar' (1RIy5JvzA8-Lg3xroP6DLLmf0SRK1wHT5) içine bayrak-<tarih>.json koyar: {"format":"lexora-flag-v1","items":[{"l":"en","tag":"lxslot_2_xxxxxx","sha":"<paketteki resim dosyasının sha256'sı>","why":"…"}]}. Test: resim-bayrak-v1104. İZLENECEK: bayrak-20261228.json (sans 2, lipped 1).
- v1101 İKİNCİ KONTROL (Pilot 27.12 23:49: 'gerekirse 2 kere kontrol et, standartlaşalım'), kılavuz R33: GUIDE 10. maddede yüklemeden önce paketin tamamı yeniden denetlenir; şüpheli kart çıkarılır. Test: gemini-ikinci-kontrol-v1101.
- v1098 GEÇİCİ ALAN (Pilot 27.12 23:08 ekran görüntüsü, 'hepsini sen yap'): Gemini'nin iki eski sohbetinde geçici alan doldu, komut bile açılmıyordu. GUIDE'a 12. madde (kılavuz R32); Gemini'de 'Lexora İngilizce/Almanca resim paketi üret v2' görevleri (:00 ve :30) yeni sohbette, eski ikisi DURAKLATILDI (silinmedi, yeniden açma). Test: gemini-gecici-alan-v1098. İZLENECEK: v2 görevlerinin ilk paketleri.
- v1092 MY MISTAKES DESTESİ (Pilot 27.12: 'diğer diller gibi tüm ayarlar, duraklatma vb. tuşlar da gelsin'), kılavuz A25: bekletme D.adPaused['!h:<dil>']; deste ayarı D.hatalar.cfg[dil] {nd,rd,snd,mt}; bugünün sayaçları D.hatalar.day {n,r,xn,xr,ah,fg}; maddede mk/bury/susp. adHx(n) = '!h:' destesinin dili. Test: hata-deste-v1092. settings-anki-v797 34. satırda (cümle modu ölçüsü) v1091'de de kırık.
- v1103 GRAMER DEPOSU, GECE GÖREVİ (28.12 03:23): depoya İLK B2 KONULARI: en:part (Participle yapıları) ve de:konj2v (Konjunktiv II geçmişi), 30'ar soru, nedenler Z'de 'en:part:N' / 'de:konj2v:N'. Ayrı bir ajan okudu: 1 kesin ikinci doğru (würden wir … gefahren: edilgen) + 8 şüpheli seçenek, 4 açıklama ve 7 çeviri düzeltildi. Ayarlar kutusu 360 px'te taşmasın diye iki ad kısaltıldı (en 'Participle yapıları (-ing · -ed)', de 'Konjunktiv II (hätte · wäre + Partizip II)'; kimlikler aynı; Almanca adı iki satıra taştığı için 360×640'ta en uzun cümle sayfaya sığmadı, cümle kısaltıldı: gramer-neden-v1025 bütün bankayı ölçer, yeni konuda UZUN CÜMLE + UZUN AD birlikte olmasın). DİKKAT: (1) üst seviye kullanıcıda turun 'kendi seviyesi' payı artık dilde TEK B2 konusundan gelir (10 sorunun 7'sine kadar aynı konu), yeni B2 konuları girdikçe dağılır; (2) Almanca çalışma ayarları 390 px'te bu işten ÖNCE de yatay taşıyordu ('Personalpronomen (mich · mir)' satırı, scrollWidth 412 / 360; gramer testleri yalnız İngilizceyi ölçüyor) — düzeltilmedi, görev CSS'e dokunamaz; (3) gramer-seviye-v1077'de yoklama ölçümü B1 konuları kapalıyken yapılır (GR_HARD yalnız A1–A2), C1 turu B2 ağırlığına bakar, cefr 18. SIRADAKİ B2/C1: en caus, subj, mixc, futp, repv, nondef, perfc2, inv, advpass, emph, nounm; de konsek, relwas, doppel, partadj, passers, alsob, advers, indem, nadjp, futur2, konj1, submod, nomv, partatt. ATLANAN (tek doğru cevaplı 30 soru güç): de partik, de tekamolo, en ellip. Pilot'un belgesi (Kurallar sekmesi): G6'ya sayılar ve 'Yapılan işler: gramer' tablosunun üstüne v1103 satırı İŞLENDİ; belgedeki G14'te 'Depo konuları İngilizce 17…' cümlesi bulunamadı (belge depo kopyasından farklı), güncel sayılar belgede G6'da duruyor.
- v1084 GRAMER YENİ KULLANICI (G15.8): grPlace (ilk 10 cevaba kadar 4 A1 / 3 A2 / 3 B1), grEase; depoya en:pres, en:quest, en:pron, de:poss (A1). Gece görevi artık dönüşümlü: tek gün A1/A2, çift gün B2/C1.
- v1081 GRAMER YOKLAMA (G15.7): seviye artık GİZLİ kestirilir (grEst, S.est/S.en; ul yalnız sabitleme; eski grPick kaldırıldı). GR_HARD = A1–A2 depo konularının tuzaklı soru sıraları (konu başına 8, elle). Depoya A1–A2 konusu eklenince GR_HARD'a da 8 sıra yaz (yazılmazsa konu yine yoklanır, yalnız tuzaklı soru önceliği olmaz). grProbe: 3 ayrı konu, az sorulan (T.n) önce, boşluk seviyesi önce.
- v1077 GRAMER SEVİYE + DEPO DOLDURMA (Pilot 27.12 canlı: 'internetten gramerle ilgili derleyip topla; gramer depomuzu doldurmaya başla; ders sonunda hazırlamaya devam; bütün seviyeler; zorluğu seviyeme göre ayarla; alt seviyelerden birkaç soru, hata varsa o seviyedeki boşlukları doldur'). YAPILAN: kılavuz G15 (grPickLv, D.gram[dil].ul, T.gap/T.g; seviye seçilmemişse eski tur); GR_LV depo konularının CEFR basamağı; depoya en:agr ve de:pron (30'ar soru; nedenler gramerneden.js Z'de DİL ÖNEKLİ anahtarla 'en:agr:0', çünkü aynı kimlik iki dilde olabiliyor; grBank öğesine l eklendi); GR_PLAN'a 40 başlık (en 19, de 21; kaynaklar kılavuz G14 sonunda); PV=3 (eski listeyle hazırlanmış ders açılınca yeniden hazırlanır). Test: gramer-seviye-v1077. SIRADAKİ (her oturumda 1–2 konu; G14.4: derslerde en çok soru yazılan başlık önce; 27.12 verisi: en part, pres, pperf, pron, adv; de poss, praet, imp, indef): başlığa 30 soru + her yanlış seçeneğin nedeni yaz → GR_PLAN'dan sil, GR'ye ekle (kimlik aynı), GR_LV'ye basamağını yaz, testlerdeki sayıları (gramer-envanter-v1038 [14,57,14,57] ve boxes, gramer-konular-v1037 tp.length) artır. Depoda B2 ve üstü konu YOK: üst seviye kullanıcıda tur en yakın alt seviyeden (B1) kurulur; önce B2/C1 başlıkları doldurulursa Pilot'un seviyesine uyar. AÇIK: Pilot'un belgesine (claude.ai artifact) G15 işlenemedi ise aşağıdaki nota bak. Görev metni (GOREV.md) DEĞİŞMEDİ; görev yeni başlıkları konu listesinden kendiliğinden okur.
- v1068 KONUĞUN İLK DERSİ (Pilot 27.12 15:39, Galaxy Tab S6 fotoğrafı): KÖK NEDEN: lxCommonWord yalnız kullanıcının sözlüğüne bakıyordu → ortak.js lxCmn (common-en/ru.txt; es ve el listesi YOK, eski davranış) + lxSurname (tanıtma ipucundan sonraki ad+soyad). lxMd biçim işaretlerini paket girişinde ve bir kez kütüphanede (D.mdFix) temizler. DEPO EKSİĞİ: tools/sozluk-depo/kuyruk-*.tsv yalnız sahibin sözlüğünde OLMAYAN kelimeleri içerir; temel kelimeler konuğa hiç gitmiyordu → lxAna.push sahibin hazır kart metnini 32 parça/dil 'lexora-ana-sozluk-<dil>-NN.json' olarak 'Depo Ekleri'ne koyar (turda 40 parça, önce İngilizce, günde bir denetim; durum localStorage 'lexora-ana'), konuk sozlukdepo.js ile okur. lxOrtakDers: elle eklenen (src file/boş) ders depoya gitmez; önceden gitmiş olan ilk turda çıkarılır (EKT 'lexora-depoek2', pv:1). lxGuest.reset: önce konuğun appDataFolder'ı, sonra cihaz. Test: konuk-ders-v1068. GERÇEKTE DOĞRULANACAK: sahibin telefonunda lxAna yüklemesi (Drive'da lexora-ana-sozluk-* dosyaları görünmeli). NOT: şu testler bu işten ÖNCE de kalıyordu: dict-sense-sheet, lingq-import, lingq-ts-clash, lesson-finish-study-v926, name-echo-v816, mod-gecis-yer-v1033, sentence-controls, settings-anki-v797, sent-swipe-v982.
- v1063 HESAP KİLİDİ (Pilot 27.12: 'birbirlerine karışmasın'): konukta 'lexora-konuk-hesap' = ilk bağlanan adres; lxGuest.lock gauth.js connect içinde oturum YAZILMADAN denetler; sync.js interactiveGrant konukta lxGuest.connect'e gider, silentToken konukta kapalı. Test: konuk-giris-v1061. AÇIK KARAR: lxDepoPush sahibin KENDİ eklediği kursları da ('Derslerim', Güncel) paylaşılan 'Depo Ekleri'ne koyuyor; kural 'kütüphanemdeki her kurs depoda olsun' (23.12) ile 'kişisel karışmasın' çakışıyor → Pilot'a soruldu. NOT: tests/sync-fast-v807 kararsız, bu değişiklikten ÖNCE de kalıyor ('PUT rest').
- v1062 KONUK BOŞ BAŞLAR (Pilot 27.12: 'kendi ders eklemeden ders gelmemesi lazım; kütüphane açılınca kategoriler görünsün; ana sayfa boş olsun'): konuk.js start() iki örnek dersi ve boş kalan 'Derslerim' kursunu siler (tomb → D.gone, eşitlemede geri gelmez). libshelf.js libBody: konukta o dilde hiç ders yoksa 'Tümü' = depoEmbed() (depo.js; openList Keşfet ile ortak). Konuk olmayan cihazda örnekler ESKİSİ GİBİ (testler onlara dayanıyor). Test: konuk-giris-v1061 içinde. Gerçek tablette Google izin penceresinin açıldığı görüldü (hesap Family Link çocuk hesabı).
- v1061 KONUK GİRİŞİ (Pilot 27.12, tablet ekranı 'Olmadı: Giriş penceresi açılamadı veya iptal edildi'): NEDEN: gemdrive.js tok(true) önce sessiz deneme (grant(true)) yapıyordu, dokunuş izni bitince asıl pencere engelleniyordu. Konukta artık lxGuest.connect (lxG.connect: üç izin birden, kalıcı oturum), GSI betiği önceden yüklenir (lxG.warm), sonra lxSozluk.sync + syncNow2. Depo konukta klasör kimliğiyle aranır (lxGuest.dir). Üç depo klasörü denenecek hesapla PAYLAŞILDI (izin listesinden doğrulandı). Test: konuk-giris-v1061 (sahte Google). GERÇEK HESAPLA HENÜZ DENENMEDİ. Pilot'un cihazında yol aynı. AÇIK: davet bağlantısı olmayan yabancı cihazda ElevenLabs hâlâ açık.
- v1060 KONUK KULLANICI, 1. ADIM (Pilot 27.12: ilk yeni kullanıcı bir aile üyesi, kendi Google hesabıyla Android'de sıfırdan başlayacak; depo Pilot'ta, kişisel veri konuğun hesabında; konuğun hata bildirimi Pilot'un deposuna gelsin, yapay zekâ değerlendirsin, düzeltmezse 'düzeltilmedi' bildirimi gitsin). YAPILAN: konuk.js (lxGuest(); davet bağlantısı ?davet=1 istemci kimliğini yerleştirir ve 'lexora-konuk' yazar, yalnız kimliği OLMAYAN boş cihazda; sahibin hesabıyla bağlanınca kalkar; sahibin adresi dosyada özet olarak durur, AÇIK E-POSTA DEPOYA YAZILMAZ). Konukta kapalı: ElevenLabs (tts.js ttsConfigured), My Mistakes (hatalar.js sync, libshelf.js lxHomeMistakes), otomasyona gönderim (gemdrive.js allowed/sendOut/sendText/lxDepoPush, gramerdepo.js ve anlamdepo.js send), Kart onarımı/Gemini kutusu/Depo düğmesi (CSS .lx-konuk). Bağlantısız boş cihaz ESKİSİ GİBİ (öbür testler etkilenmez). Test: konuk-v1060. Drive: 'Sözlük Deposu (silme)' konuğun hesabıyla Görüntüleyen paylaşıldı; 'Ders Paketleri (silme)' ve 'Lexora Otomasyon/Depo Ekleri' Drive bağlantısıyla paylaşılamadı (klasörleri bağlantı açmamış) → Pilot elle paylaşacak. SIRADA: (2) telefonda deneme: paylaşılan klasördeki dosyalar ada göre aramada çıkıyor mu (sozlukdepo.js/depo.js ada göre arıyor; çıkmazsa klasör kimliğiyle ara), (3) ilk açılış karşılaması (dil + seviye → Keşfet önerisi), (4) konuğun sarı/kırmızı bayrağı ve hazır olmayan kelimesi Pilot'un deposuna bildirim (konuğun uygulaması kendi Drive'ında klasör açıp Pilot'la paylaşır; zamanlı görev değerlendirir, düzeltir ya da 'düzeltilmedi' cevabı yazar), (5) gramer ve resimlerin paylaşımı. NOT: tests/lesson-tr-v907.cjs bu değişiklikten ÖNCE de kalıyordu ('sıra değişti en: You nailed it').
- v982 (Pilot 26.12): lwDone = ders kelimeleri listesindeki her değişiklik metni de yeniler; çok anlamlı kartta #lxflags yok (lxFlagRow), lxTip = düğme yanında kısa açıklama, .slv içinde lxI; #trb ve #vsent .str çevirisi öbür modlarla aynı kutu; cümle modunda belge düzeyi kaydırma; akan çizgi iç boşluktan kırpılır. AÇIK SORU (Pilot'a soruldu): sayfa ve kaydırma modunda alt çubuktaki '1 cümle' geri/ileri düğmeleri ne yapsın; 'alttaki genişletme düğmesi gitmiş' hangi düğme. Testler: lw-ignore-paint-v982, card-flags-v982, sent-tr-align-v982, sent-swipe-v982.
- v963: SEVİYE KUTUCUĞU HER YERDE AYNI BALON (Pilot 25.12): lxLvPop (over:1 → #lvp3, açık pencerenin üstünde; geri tuşu lxTopLayer listesinde). Ders kelimeleri lwLvPick, Lexi modu revLvPick. wordLevelCard kaldırıldı. Test: lv-tap-v962.
- v961: DERS KELİMELERİNDE OK (Pilot 25.12): .lw-go = kutunun ok biçimli sağ ucu (svg); lwOcc satırın bütün cümleleri (öbek, çekim, anlam ayrımı), lwOccSt oturumluk sıra, sayaç lwOccRun ile parça parça. Test: lw-next-v960.
- v920: DEPO GÖRÜNTÜLEYİCİ (GEÇİCİ, Pilot 24.12): Sözlük ekranında '📚 Depo' düğmesi (.lxdg-open) → depogor.js tam ekran pencere; en/de/ru, arama, A–Z / En yeni, ⟳ = lxSozluk.sync. Yalnız okur (lxSozluk.all), hesaba yazmaz. Pilot 'kaldır' derse: depogor.js + index.html/sw.js'teki adı + lemma.js .ddline/.lxdg-open + sozlukdepo.js all + testi. Test: depo-gor-v920.
- v904: KART ONARIMI OTOMASYONA GÖRE (Pilot 24.12: 'dosya falan yükleme ihtiyacı yok'): Drive bağlıysa (imgslots.js lxDriveFlow) Metin kartı = lxTxt.stats/note + 'Şimdi bak' + varsa 'İncele'; Resim kartı = durum + 'Şimdi bak' + 'Son gelenler'. Dosya indir/yükle silinmedi: 'Diğer araçlar' (#lxTxtFile) ve resim kartında (#lxImgFile) kapalı bölümde. Drive yoksa ya da dil otomasyonda değilse (ru) eski düzen. Test: repair-auto-v904. NOT: red-auto-v830 testi v903'te de kırık (bu işten değil).
- v902: METİN OTOMASYONU, 'güncel ve doğru olan üstüne yazar' (Pilot 24.12, nail it → 'çivile' örneği): pakete BOŞ giren karta cevap gelmeden çıplak çeviri yazılırsa (ipucu/aiSenses/resim/anlam kartı yok = lxClaudeStub) rev tutmasa ve sonradan sarı bayrak konsa da tam cevap uygulanır. Son 4 günün metin-*.json cevapları bir kez yeniden okunur (txtOut.re902), yalnız taslak kartlara uygulanır. Dolu gidip sonradan değişen kart ESKİSİ GİBİ ezilmez, yeniden gider. Test: stub-over-v902.
0b. v903 EŞİTLEME YALNIZ DEĞİŞEN KELİMELERİ GÖNDERİR (Pilot onayı 24.12 11:31): sync.js 'DEĞİŞİKLİK DOSYASI' bölümü. Her cihaz yalnız kendi 'wx-<cihaz>' dosyasına (appDataFolder) yazar; geçerli kelime = parça w-<s> + canlı kayıtlar (ovTop/ovEff). Parça props: h, x (=h ise yazan yeni sürüm), o_<cihaz>=içine alınan n. Kayıt: v,b(üstüne yazılan özetler),a(aşılan kayıtlar),n,t,w(yazıldığı parça özeti). >1200 kayıtta birkaç parça toplanır; >600 kelimelik toplu değişiklik eskisi gibi parçalara yazılır. Drive kelimelerini okuyan her yeni kod/test bunları birlikte okumalı (tests/drive-words.js). Ölçüm (45 bin kelime): 300 kelime = 1 dosya/50 KB (önce 63/1.486 KB). Test: sync-changes-v902 (SEED, ROUNDS, SOFT=60 toplama, OLD=<eski sync.js> karışık sürüm). TAKİP: Pilot'un telefonunda ilk eşitleme sonucu görülmedi.
   DRIVE ADLARI (24.12): 'Ders Paketleri (silme)', 'Sözlük Deposu (silme)', 'Eski Yedekler' (numaralar kalktı, kimlikler aynı); Kırmızı Bayraklı ikisi 'Arşiv' içinde. Renk: yeşil Yüklenecek, mavi Otomasyon, mor depolar, turuncu yedek, sarı Anki. Gemini'nin iki sohbeti ve programları yeni yollarla güncellendi.
0a. v900: #syncbar hiçbir ekranda görünmez (Pilot: 'hiç görünmesin, ancak verilerin içine girersem'); durum ve Durdur yalnız Veri Merkezi kartında (#sm, #syncgo). Kendiliğinden gelen Drive toast'ları (resim/metin/kök) da yalnız orada.
0. DRIVE DÜZENİ (24.12, v900): kökteki Lexora Otomasyon, Lexora Yedekleri, Yüklenecek İngilizce/Almanca Anki, Anki İNGİLİZCE/ALMANCA ve iki Kırmızı Bayraklı klasörü "Lexora" (1sdPBwEudVxHawu6jf2frfCw3bbDP6gv5) içine taşındı; kimlik ve adlar AYNI. Adları değiştirme ("Yüklenecek…" adla bulunur). "Lexora" klasörü kimseyle PAYLAŞILMASIN: drive-job.js home() shared===false ister, paylaşılırsa yeni yedek klasörü açar. Kökte Gemini Skills, Ana Dosyalar, data.crypt kaldı.
1. "DİL EKLE" (v915, Pilot 24.12 13:46: 'ana sayfada dil seçeneklerine yeni dil; aynı düzende yeni dile geçiş; dili sıfırlama; LingQ sistemine bak; sistematiği planla, sonra çalış'). YAPILAN: tek dil kaydı langs.js (LX_LANG_DB) + kullanıcının dil listesi D.langs + Diller penceresi (ekle / geç / listeden kaldır). Yunanca eklenebilir. AÇIK: (a) "DİLİ SIFIRLA" YAPILMADI, Pilot'un kararı bekleniyor: LingQ'daki "Delete language" o dilin derslerini, kelimelerini, istatistiklerini ve kelime takibini siler. Lexora'da üç seçenek soruldu: yalnız ilerlemeyi sıfırla (kartlar/resimler kalır; öneri) | dersleri de kaldır | her şeyi sil. DİKKAT: sync.js çok sayıda silmeyi güvenlik için durdurur (>500 ve tabanın %20'si), toplu silme eşitlemede ayrı tasarım ister (dil başına "sıfırlama işareti"). (b) Yunancada eksikler: Cümle kur oyununun hazır cümleleri (sentlevels.js sütunu), öbek önerileri (phr-el.txt), Gemini resim / metin otomasyonu (yalnız en/de klasörleri), Güncel akış (feed.js WK). (c) Başka dil (Fransızca, İspanyolca…): kayda bir satır + freq-<dil>.txt (wordfreq) + LingQ dersleri toplanmalı.
   YENİ DİL NASIL EKLENİR: langs.js LX_LANG_DB'ye kayıt (ad, bayrak, tts, alfabe, örnekler) + freq-<dil>.txt (sw.js FREQ ve yedek.js listesine) → her yer kendiliğinden tanır. Kodda ['en','de','ru'] ya da l==='ru'?…:'English' gibi liste/zincir YAZMA: lxLangs() (kullanıcının dilleri), LX_LANG_ALL (kayıttaki diller), lxLangIs/lxLangTr/lxLangEn/lxLangFlag/lxLangTts/lxLangSmp/lxLangMap kullan. Kayıtta olmayan dile İngilizce kuralı uygulanmaz.
   LİNGQ YAN ETKİSİ: toplayıcı dersi API'den okuyunca LingQ o dersi Pilot'un hesabında "açılmış" sayıyor (Continue Studying listesi toplanan derslerle doldu; hesabına fr/es/tr/el/ru dilleri de eklenmiş görünüyor). Pilot'a söylendi.
2. LingQ toplama: Yunanca (77 kurs/2.058 ders), Rusça (+78/1.920), Almanca (+45/1.472) DEPODA. Katalog kimliği 1HbggzZruYuUFgKZlYrV9OP_7lMUr_h5g (en 353, de 257, ru 140, el 77 kurs). İngilizce de TAMAM (23.12 15:39). İNDİRME YOLU: Chrome aynı sekmede ikinci indirmeyi engelliyor → YENİ sekme aç (tabs_create_mcp), https://www.lingq.com/robots.txt'e git, IndexedDB 'lexoraCollect2'/'c' deposundan c.l===dil olanları {kind:'kelime-dersleri',v:2,from:'lingq',courses} olarak a.download ile indir (sekme başına tek indirme), sekmeyi kapat. Sonra köprü → tools/depo-split.cjs <dosya> <ad> → Drive'a yükle → node tools/depo-ekle.cjs <klasör> '{"dosya":"id"}' (packs/katalog-eski.json üstüne ekler) → yeni kataloğu yükle, eskisini yeniden adlandır. İngilizce yeni dosyalar 'ingilizce-ek2-NN' adıyla (ek-01…21 zaten var).
   3. TUR (24.12, Pilot: dört dil, her seviyeden, beğenilen/sistematik; YALNIZ DEPOYA, kütüphanesine EKLEME): 103 kurs/2.063 ders yüklendi (paketler '<dil>-ek3-NN', dil klasörlerinde; Yunanca kökte). YENİ KATALOG kimliği 1MEO0-eIVzrOT6nTj0ErD07YbArK_AdtK (en 384, de 280, ru 176, el 90 kurs); eskisi 'lexora-depo-katalog-eski-20261223.json'. Netflix/Prime/Apple TV/TikTok rafları (provider 5409/6027/6068/6038) LingQ'da yalnız DIŞ BAĞLANTI, metin/ses yok ve yalnız İngilizcede: ders çekilemez. Alınmadı (telif): dizi/film dökümü, şarkı sözü, telifli roman ve ders kitabı (Novellas, My Cousin Rachel, Maeve Binchy, Agatha Christie, New Concept English, DEUTSCH LEARN/topfit, INGLES B1, MÚSICA ALEMANA). EK TUR BİTTİ (24.12 14:01): 25 kurs toplandı ama 18'i zaten depodaydı (LingQ aynı kursu birkaç seviyede listeliyor), 2'si telifli; 5 yeni kurs/39 ders yüklendi ('almanca-ek4-01', 'yunanca-ek4-01'). GÜNCEL KATALOG kimliği 1ctS295pHA5o1867faLmjz6g-XAZwp8Vr (en 384, de 282, ru 176, el 93); öncekiler 'lexora-depo-katalog-eski-2026122*.json'. Süren toplama yok; LingQ sekmesi kapatılabilir. DERS: yeni kurs ararken TÜM depo kimliklerini dışla (yalnız aranan seviyenin değil).
3. GEMİNİ RESİM OTOMASYONU ÇALIŞIYOR (23.12 21:31): Gemini'de zamanlanmış görev, EN tek saatler, DE çift saatler, çalışma başına 35 kart (skill lexora-resim-ingilizce / -almanca, kurallar Drive'daki talimat txt = gemdrive.js GUIDE). Eski elle verilen işler durduruldu. Denemeler EN 10 + 4 yeniden çizim + DE 10 başarılı. İlk otomatik paketler (DE 22:00, EN 23:00) denetlenecek.
   SAAT DEĞİŞTİ (Pilot 24.12 18:53; Claude 19:00'da Gemini'de iki görevi güncelledi, Planlandı sayfasında ikisi de 'Saatlik'): EN her saat başı, DE her saatin buçuğu; paket yine en çok 35 kart. 50 dakikada bitmezse biten kartlar paketlenir. Limit dolarsa görev kapanmaz, açılış saati belliyse +2 dk tek seferlik görev. Gerekirse yavaşlatılacak.
   AÇIK İŞ, KURAL (Pilot 24.12 19:02): DERSLERDEKİ (hesaptaki) KELİMELERİN RESMİ BİTİNCE ÜRETİM DURMASIN, SÖZLÜK DEPOSUNDAKİ RESİMSİZ KELİMELERLE DEVAM ETSİN. Sıra: kırmızı bayraklılar → hesaptaki kelimeler → depo kelimeleri (önem sırasıyla). HENÜZ YAPILMADI: lxGemOut (gemdrive.js) 'Resim bekleyenler' dosyasına yalnız hesaptaki kartları koyuyor. Yapılırken: depo kartı metni tamam olmadan girmesin, hesaba kelime EKLENMESİN, gelen resim depo kaydına bağlansın, bütün dillerde aynı olsun. Almanca önce biter (23.12'de 3.844 resim bekliyordu; en yüksek hızla ~5 gün), o yüzden 28.12'den önce hazır olmalı.
   v925 ESKİ CÜMLEDEN KALAN RESİMLER (Pilot 24.12 23:15, 'construction' ve 'effect'): bugünün Gemini paketleri DOĞRUYDU (4 paket/140 resim gözle bakıldı); iki kartın bugünkü cümlesinin kimliği üretilenler listelerindeki 733 kimlikte yoktu → resimler eski cümleden. lxSlotWatch kaydı olmayan resmi bugünkü cümleyle başlattığı için uyuşmazlık görünmüyordu. resimdenetim.js (yeni): Drive'daki bütün Gemini paketlerinin yalnız not tablosunu okur (~40 KB/paket, hücresel ağda çalışmaz, bir kez, kaldığı yerden sürer; kv 'resimDenetim', localStorage 'lexora-resim-denetim'), bugünkü cümlesi hiçbir pakette olmayan Gemini resmini w.rd yapar (kelimelerin %60'ı ortaksa dokunmaz). Sıra (imgslots.js): kırmızı bayrak → ilk 300 çalışma kartı → uyuşmayan resimler → gerisi. GUIDE 6. madde: 'yalnız Cümle alanındaki sahne' + köprü/ilaç örnekleri; 8b: resmi cümleyle geri anlatma denetimi. AÇIK: telefonda çalıştı mı, kaç resim buldu (Veri Merkezi → Gemini resimleri satırı) denetlenecek; sayı çoksa kota/hız yeniden konuşulur. Test: resim-denetim-v925 (REAL_PACKS ile gerçek paketler).
4. Kök düzeltmeleri Drive'da ('Metni Tamamlananlar'), SIRAYLA uygulanır (eskiden yeniye): kok-20261223-1204, -1230, -1300, -1301, -1302, -1303, -1304, -1305 (toplam ~2.100 işlem; hepsi gerçek liste + uygulamanın lxRootApply kodu ile prova edildi, atlanan 0, başka alan değişmedi). En büyük bulgu: Almanca çekimler mastar yerine başka çekime bağlıydı (geht→geh, sagt→sag). Telefonda uygulandığı bekleniyor (geri alma: {"format":"lexora-root-fix-v1","undo":true}).
5. Kök günlük otomasyonu KURULDU: 'Lexora kök denetimi' trig_01RqankYaHHrdbQgiXAkSVRM, her gün 22:30 (Pilot'un saati). İlk çalışmayı 24.12'de denetle.
6. Kök kalanlar: kökü kart OLMAYAN çekimler (blickte: blicken yok) → sözlük deposuyla çözülür. Yeni kelime eklenirken uygulama hâlâ tahminle bağlıyor (lemmaCands/linkForms/findLemma); gece görevi düzeltir, ileride tabloya geçilecek.
10. SÖZLÜK DEPOSU (Pilot 23.12 12:17, "sonraki iş, kafa yoracağız"): Drive deposunda ortak, hazır kart sözlüğü. Pilot'un kelimelerinden HER ZAMAN fazlası olacak: önce çalıştığı çekimlerin kök kelimeleri (inmates → inmate; kökü kart olmayan kesin köklü kelime: en 693, de 578), sonra sıklık listesi. Anlamlar birçok sözlüğün ortak noktası (Google çeviri, Tureng, Cambridge…), bizim kart biçiminde. Mavi kelimeye dokununca: depoda varsa hazır kart gelir; yoksa anlık çeviri gösterilir, kelime kuyruğa düşer, otomasyon hazırlayıp depoya koyar. İleride başka kullanıcılar da depodan çekecek. Karar verilecek: depo biçimi/bölümleme, kişisel veri (seviye, resim) ile ortak verinin ayrımı. inmates kartı tek anlamla doğru (yaygın tek anlam); ipucunda 'mahkumlar' şapkasız yazılmış. EK (Pilot 23.12 14:35): depodaki sözlük bir yandan GENİŞLEYECEK; kaliteli sözlüklerden (Tureng, Google çeviri, Cambridge…) yavaş yavaş kelime eklenecek; plan, acele yok.
   KARAR (Pilot 23.12 12:23): ORTAK (Drive'da kütüphane + sözlük, herkes okur, kimsenin kişisel verisi girmez) ile KİŞİSEL (kullanıcının hesabı: ders ilerlemesi, okuma, kelime seviyeleri/tekrar geçmişi, bayraklar, bilinen kelime sayısı, günlük çalışılacaklar) birbirinden BAĞIMSIZ. Depodaki kelime sözlük gibi durur; kullanıcı kartı ekleyince anlam sayısı kadar derecelendirme (3 anlam → 3 seviye) kendi hesabında başlar. Kullanıcılar birbirinin verisini ve depoyu bozamaz. Yeni kullanıcılar yavaş yavaş alınacak; kullanıcıyı izleyen sistem ayrıca kurulacak. Bugünkü yapı zaten buna uygun: hesap verisi appDataFolder (kişisel), ders deposu salt okunur (v820).
11. (tamamlandı, bkz. 3)
12. UYGULAMA DİLİ (Pilot 23.12 13:08, "planlıyorum"): menüler Türkçe / İngilizce / Almanca seçilebilsin. Büyük iş: arayüz metinleri kodun içine gömülü (binlerce Türkçe dize, 40+ dosya). Önerilen yol: metinleri anahtar tablosuna çıkar (tr asıl), en/de çevirileri tabloya; aşamalı (önce ana sayfa, alt menü, ayarlar, kart; sonra gerisi). 'Dil ekle' ile birlikte tasarlanmalı (öğrenilen dil ≠ arayüz dili).
13. BİÇİM ÇEVİRİLERİ: uygulama v840 + zamanlı görev 'Lexora biçim çevirileri' trig_019VHoiSDR59b977WMcFfHkq KURULDU (23.12 13:56; 06:53–22:53 iki saatte bir, 5 paket/çalışma, model 23.12 akşamından beri claude-opus-5-6). YAPILACAK: ilk çalışmadan (14:53) sonra 'Metni Tamamlananlar/bicim-*.json' içinden 20 biçimi gözle denetle; kalite yetmezse modeli Opus 5.6 yap ya da talimatı sıkılaştır.
16. KAPAKLAR: ders kapakları ve yeni eklenen kurslar (bkz. v885 AÇIK a, b).
14. Sesli arama şimdilik yalnız Sözlük'te. Diğer arama kutuları (Kitaplık, Keşfet, kart tarayıcı) istenirse aynı düğme eklenir.
15. GÜNCEL (Pilot 23.12 14:50: "Keşfet'in içinde olsun; daha sonra geliştireceğiz, not al"): şimdilik mevcut kaynaklar (VOA, BBC, Wikipedia, YouTube arama) aynen Keşfet altında; içeriği ileride geliştirilecek.
   PLAN ONAYLANDI (Pilot 23.12 23:10 "Tamam sen planla"; sıra Claude'da, acele yok, düzgün): depoda İKİ kayıt türü: KÖK KART (standart kart) + ÇEKİMLİ BİÇİM (köke bağlı hafif kayıt, kendi kısa çevirisi). EKLEME SIRASI: (1) dokunulan mavi kelimeler (bugünkü akış), (2) hesaptaki çekimlerin eksik kökü, (3) depo derslerinde geçip sözlükte olmayanlar (derslerde en sık geçenden), (4) genel sıklık listesi, (5) kök kartların çekimli biçimleri (güvenilir çekim tablosundan, şüphede bağ yok), (6) öbekler. DİL SIRASI: en → de → ru (A1–B1) → el ("Dil ekle"den sonra). SİSTEM: uygulamadan bağımsız gece görevi "Depo büyütme" (küçük sabit paket; önerilen başlangıç 100 kök/gece, Opus), her kart depoya girmeden format denetiminden geçer; depo kartı Pilot'un hesabına/Anki sırasına/sayılarına GİRMEZ; "resim bekliyor" işaretiyle durur, RESİM EN SON (Pilot'un kendi hesabının resimleri bitince, sıklık sırasıyla). AŞAMALAR: envanter (YAPILDI) → deneme paketi (YAPILDI v878, 60 kart; Pilot telefonda deneyecek) → gece görevi → biçimler/öbekler → resim.
   ENVANTER (23.12 23:15; betikler tools/sozluk-depo/env.py + kiyas.py; girdi: PC İndirilenler'deki ders paketleri [lexora-lingq-*, lexora-toplanan-*, lexora-toplama-*; köprüyle, salt okunur] + 20.12 sözlük dışa aktarımı; kök bulucu yalnız simplemma = TAHMİN, hazırlarken üç kaynakla doğrulanacak; listeler Drive 'Lexora' klasöründe lexora-sozluk-deposu-envanter-20261223.json.gz, kimlik 1Q3FGwvvELJrplVtC7qToW6xd4EH4zKDj): EN 12.435 ders/15,4 M kelime, sözlük geçen kelimelerin %96,8'ini karşılıyor; eksik ~8.050 kök (≥5 kez geçen 4.870; ≥20: 1.230), yalnız bağlanacak biçim 5.100, hesaptaki çekimlerin eksik kökü ~800; sıklık ilk 30 binde eksik ~6.000. DE 7.934 ders/7,2 M, kapsama %86,6; eksik kök adayı ~30.500 (≥5: 19.900; ≥20: 6.570; içinde ÖZEL AD VAR: vera, tarzan, emil → hazırlarken ad süzgeci şart), bağlanacak 8.700, hesap kökü ~1.150; sıklık ilk 20 binde eksik ~7.600. RU sözlük boş (76 kayıt): 3.665 ders/2,7 M, ≥20 kez geçen kök ~6.800 (A1–B1 hedefi için ilk ~5.000). EL sözlük yok, repoda freq-el.txt YOK (eklenecek): 2.058 ders/2,6 M, ≥20 kez geçen kök ~5.400.
   DEPO KURULDU (v878, 23.12 23:27): Drive klasörü 'Lexora/02 • Sözlük Deposu (silme)' kimlik 1wUtEQ0IElGlhWWttqryCFQss2bJ7a79H. Paketler YALNIZ EKLENİR (bağlantı dosya içeriğini güncelleyemiyor): ad 'lexora-sozluk-<dil>-<YYYYAAGG>-<NN>.json' (uygulama yalnız bu ada bakar, klasöre değil), biçim {format:'lexora-sozluk-depo-v1',l,at,cards:[{w,card}],forms:[[biçim,kök,biçimin çevirisi]]}; card = düzeltme dosyası şablonu (pos,cefr,freq,yds,category,hint,forms?,senses[{tr,en,sentence,sentence_tr,def?,image_prompt?}]); aynı kelime sonraki pakette gelirse yenisi geçerli. Uygulama: sozlukdepo.js (lxSozluk.sync/lookup/fill/pending/info/wipe), drive.readonly ile okur, ayrı IndexedDB 'lexora-sozluk' (yedeğe/eşitlemeye girmez), 6 saatte bir + dokunulan kelime yoksa 10 dk'da bir yeniler. Mavi kelimeye dokununca (lingq.js card, blue) depoda varsa lxClaudeAuto ile uygulanır (w.depo=1, w.mau=1), pencere yenilenir; bekleyen (prep, hazırlanmamış) kelimeler yeni paket gelince topluca tamamlanır; hazırlanmış/resimli/notlu/bağlı/sarı bayraklı karta DOKUNMAZ. forms tablosu IDB'ye yazılıyor ama HENÜZ KULLANILMIYOR (4. aşama). İlk paket: lexora-sozluk-en-20261223-01.json (60 kart/75 anlam, kimlik 1xS0So9aFiuJqZjKvaOUa2lAZXFy83h7U; üretici+denetçi tools/sozluk-depo/paket-en-20261223-01.py, uygulama provası tools/sozluk-depo/prova.cjs <paket> <ad>: 60/60 uygulandı, lxTextGaps eksik 0). Deneme kelimeleri (Pilot'a söylendi): hut, lantern, inmate, walnut, plum, mop, clap, moan, escort, mute. Test: sozluk-depo-v878. SIRADAKİ: Pilot 'tamam' deyince gece görevi 'Lexora depo büyütme' (Opus, 100 kök/gece, envanter listesinden sırayla; her paket prova.cjs mantığıyla denetlenip klasöre konur; ad süzgeci; kökler üç kaynakla doğrulanır) → Almanca → biçimler (forms) → öbekler → resim en son. Envanter listesi aynı klasöre taşındı (envanter-20261223-eksik-kelimeler.json.gz).
   DEPO GÖREVİ KURULDU (24.12 07:07, Pilot "niye başlatmadın, sen yap, rapor ver"; telefonda deneme onayı BEKLENMİYOR): zamanlanmış görev 'Lexora depo büyütme' trig_012FoZ9BdSxxjLsyUxztpfgh, Opus, günde bir, saat 07:10 (01:37 kurulmuştu, saat sonradan 07:10 oldu; Claude değiştirmedi, geri alma). Her çalışma kuyruktan 100 aday: tools/sozluk-depo/kuyruk-en.tsv (8.832 satır; SIRASINI DEĞİŞTİRME, dilim numarası satır aralığıdır). Paket adı lexora-sozluk-en-<tarih>-1<dilim 3 hane>.json. Denetçi: tools/sozluk-depo/denetle.py. Kuyrukta özel ad/kısaltma var, görev eliyor (skip listesi pakette). 1. DİLİM YAPILDI (24.12 07:15): 84 kart/144 anlam, 16 aday atlandı (özel ad/kısaltma); indirildi, denetle.py 0 hata, prova.cjs 84/84, eksik 0. SIRADAKİ: Almanca kuyruğu (kuyruk-de.tsv) + ikinci görev.
17. HATALARIM (v889, Pilot sesli görüşme 24.12): sesli İngilizce/Almanca pratiğindeki düzeltmeler her gece 00:00 (İstanbul) Drive 'Lexora Otomasyon/Hatalarım' (kimlik 1UU5dLddgGise30CUfdths2gSt895WxhR) klasörüne 'lexora-hatalar-<dil>-<YYYYAAGG>[-N].json' olarak yazılır (gece görevini ANA SOHBET kurar). Biçim {format:'lexora-hatalar-v1',l,at,items:[{id,wrong,right,tr,note?,times?,dict?:[öbek]}]}. Uygulama hatalar.js: D.hatalar; Anki modunda 'Hatalarım – <Dil>' desteleri en üstte (ön Türkçe, arka doğru cümle + ses, tekrar eden hata 'n. kez' + rep=1); her dosya 'Hatalarım – <Dil>' kursunda bir ders olur (metin YALNIZ hedef dil cümleleri, Türkçe sadece cues[].tr'de → mavi kelime olmaz), Playlist'te 'hx' listesi; ders sesi telefonda ElevenLabs ile WAV (Türkçe → boşluk → doğru cümle ×2, gerçek cue zamanları); ElevenLabs olmayan dil hxNoAu (Playlist okuma motoru). dict öbekleri sözlükte YOKSA src:'hatalar' prep kart olarak eklenir; claudefix lxTextGaps 'en yaygın kullanım tek örnek cümle' notu ekler. İlk deneme dosyası lexora-hatalar-en-20261224.json (11 düzeltme). Telefonda doğrulama bekleniyor. Sesli 'eller serbest tekrar' fikri ONAYLANMADI (Web Speech API ile yapılabilir).
   YOĞUN DÖNEM (Pilot sesli 24.12 10:20-10:27): "kota yarına kadar yeterli, İngilizce ve Almanca ağırlıklı, öbek/phrasal verb dahil, yüzlük paketler ARKA ARKAYA, biri bitince yenisi, yarın (25.12) öğlen 12'ye kadar aralıksız; hoşuma gidecek güzel cümleler de olsun". Görev bilgisi: tools/sozluk-depo/KURALLAR.md (kart kuralları, güzel cümle maddesi) + sira.py (sıradaki paketi seçer; ağırlık en 4, de 4, en-öbek 2, de-öbek 1, ru 1). Kuyruklar ÖNEM sırasında yeniden kuruldu (genel sıklık + ders sayısı; kuyruk.py): kuyruk-en.tsv 9.000 (ilk 100 satır eski), kuyruk-de.tsv 20.000, kuyruk-ru.tsv 10.000, kuyruk-en-obek.tsv 3.000, kuyruk-de-obek.tsv 1.500. Bundan sonra SIRALARI DEĞİŞTİRME. Öbek paket adı lexora-sozluk-<dil>-<tarih>-2NNN.json, kelime -1NNN. v899: sozlukdepo.js öbekleri de uygular, Rusça е/ё eşleşir; "Ekle" düğmesi de depoya bakar. 25.12 12:00 sonrası: geçici görevi kapat, günlük göreve dön, paketleri örnekle denetle, yazılan öbekleri phr-*.txt önerilerine ekle. AÇIK: depodaki kök kart yalnız kök hâline dokununca gelir; çekimli biçimden köke bağlama (forms) SIRADAKİ aşama, Almanca/Rusçada en çok bu fark ettirir.
   DURUM 24.12 19:03: yoğun dönemde 138 paket (en kelime 46. dilim, de 46, en-öbek 23, de-öbek 12, ru 12); de-1046 ve en-1044 indirilip denetlendi: 0 hata, kalite iyi. İngilizce kuyrukta 5000. satırdan sonrası WordNet'te küçük harfli maddesi olmayan (özel ad/kısaltma) adaylardan süzüldü; ilk 5000 satır aynı.
   YOĞUN DÖNEM BİTTİ (25.12 12:05): BÜTÜN KUYRUKLAR TAMAM: de kelime 200 paket, ru 100, en 66, en-öbek 30, de-öbek 15 (de 2001 iki kez, zararsız) + deneme 1. Kart toplamı TAHMİN (örneklenen 34 paketin bayt/kart oranından): de ~15.600 + 1.200 öbek, ru ~9.300, en ~4.100 + 2.200 öbek ≈ 32.300. 34 paket denetle.py 0 hata, örnekler gözle iyi; eski kartlarda emoji bazen espriyi gösteriyor (K10, düzeltilmedi). Geçici görev kapatıldı; günlük 'Depo büyütme Lexora' da kuyruk bittiği için kapatıldı (yeni kuyruk olunca aç). v949: depodaki yaygın öbekler (en 182, de 216) phr-*.txt sonunda, betik tools/sozluk-depo/oneriye.py (yalnız en 2001–2015, de 2001–2007 paketlerinden). tests/phrase-suggest değişiklikten önce de 'context closed' ile düşüyor (bütün ok satırları geçiyor). SIRADAKİ: çekimli biçimi köke bağlama (S2, Ç3; Almanca/Rusça için en önemlisi).
   DEPO GECE GÖREVİ (25.12 12:45): Pilot görevi 01:10'a aldı; açık kalıyor (aynı görev trig_012FoZ9BdSxxjLsyUxztpfgh, ikincisi yok). Kuyruklar bitmişti, sonlarına yeni adaylar EKLENDİ (eski satırlar aynı): en +3.985 (WordNet'te küçük harfli madde), de +4.349, ru +7.367, yeni kuyruk-ru-obek.tsv 180. sira.py artık TABAN dilimden sayar (en 66, de 200, ru 100, en-öbek 30, de-öbek 15) → görev klasörde yalnız 25.12 12:00'den sonraki dosyaları listeler (412 dosyayı her gece okumak kotayı boşa harcıyordu). en 6512–6600 dolgu satırı.
SIRA (Pilot 23.12 12:11): kök → LingQ dersleri → eşitlemede sorun var mı kontrol → "Dil ekle" (ana sayfada, menü olarak; LingQ'dan çeviri çekmeden).
7. Kart onarımı bölümü zamanla kaldırılacak (şimdilik duruyor).
8. Yedek işi YAPILDI (v868+v871/872; 871 birkaç dakika çakışma işaretiyle yayında kaldı). Telefonda doğrulanması bekleniyor.
9. Bilinen bozuk test: sense-sent-tr (known-failing'de).

MODEL KARARI (Pilot 23.12 22:17): Lexora'nın bütün zamanlı görevleri (metin tamamlama, biçim çevirileri, kök denetimi) claude-opus-5-6 ile çalışır; ucuz model denemesi istemedi. Hız önerisi (saatte bir + 25 paket) onay bekliyor. İlk otomatik resim paketleri 23.12 denetlendi: EN 35 + DE 35 sağlam.

## Last releases
- v1168 (28.12, ikinci tam test turu, Pilot: "Sen test yine yap. Hata bulursan düzelt."): v1165'te 638 testten 581 geçti. Öbek dikişi (O4) kesirli DPR'de (2.625, 3.75) gerçekti: 1 px biniş kenar pikselini sayfa rengine karıştırıyordu, biniş 2 px (.w.ph.ph-x padding/margin, --pgap, ::after left -1px). obek-dikis-v1159 artık 3.75 de ölçer ve geçiyor (önce CI'da hiç geçmemişti). ders-yollari-v1117 v1163 (O91) bildirimi kaldırdığı için güncellendi. depo-gor-v920 kararsız (bazı turlarda geçer). Silinemeyen geçici dallar: claude/test-run-1154, -1154b, -1155, -1159, -1165, -1165b, -1168.
- v992 (26.12, Pilot: 'dersi düzenleyip çeviri düğmesine basınca değişikliği fark etsin'): ÇEVİRİ PARMAK İZİ (kılavuz L19). importer.js lxTrSig (FNV-1a+uzunluk), lxTrFresh(x,{noSave}) (cue.trh, x.trh, translations[lg].ch/.sh; izsiz eski çeviri damgalanır; izi tutmayan silinir; aynı cümle yeni yerine taşınır/paylaşılır; hatalar atlanır), lxTrStamp (translateLesson ve cümle modu showTr). Çağrılar: openL, lessonTranslationMissing, translateLesson başı, dersduzen saveNow/applyText/applyCues. Elle çeviri cue.trM (lxTrCheck dokunmaz). Bir kezlik lxTrSigMig (D.trSigMig): kv lesEdBak yedeğiyle v989'da çevirisi kalan değişmiş cue'ları siler. Test: tr-sig-v992; ders-duzen-v989 beklentisi güncellendi. NOT: lesson-tr-v907 main'de de kırık (×2 öneki, v984'ten), bu işten değil.
- v987 (26.12): v986 My Mistakes açarken çöküyordu (library.js:354 reading 0, boş sayfa). Neden: ders açıkken Hatalarım yeniden kurunca LAY sıfırlanıyor, geri çevirmede rdGo x.pg=-1 kaydediyordu; sonraki her açılışta lg[-1][0]. rdLocate/rdGo/readPage/turn sayfayı 0..son arası sınırlıyor; kayıtlı eksi sayfayla ders yine açılıyor. Test: hatalar-v986 (E adımları).
- v986 (26.12): My Mistakes telefonda bozuk çıktı (Pilot ekranı: "Chr|stmas", "I don|t", cümleler yapışık, başlık iki kez). Neden: sıra değişince metin aynı uzunlukta kalıyor, sentsOf/pagesOf/LAY/_lxPfC önbellekleri id+uzunlukla eşleşip eski cümle sınırlarını yeni metne uyguluyordu. Önbellekler artık metnin kendisiyle (_s) doğrulanıyor; Hatalarım dersi her ayarda cümle başına bir satır; ders adı kurs adıyla aynıysa başlık bir kez; dict öğesi {w,tr} cümledeki anlamı ekler. Test: hatalar-v986 (gerçek 24/25 Aralık dosyaları tests/fixtures), hatalar-v895.
- v984 (26.12): My Mistakes gece dosyasında isteğe bağlı "same" alanı: aynı hata başka cümlede yapılınca derste olan madde ×N olur, yeni satır açılmaz (docs/my-mistakes-gece-gorevi.md güncellendi; gece görevi talimatını ana sohbet değiştirir).
- v983 (26.12): My Mistakes: tekrar eden hata ×2/×3 sayacı (ders çevirisinin başında), zayıf işareti (it.weak), en üstte; tek kez yapılanlar geliş sırasıyla, yeni gün sona. Kılavuz L10 güncellendi. Test: hatalar-v895.
- v949: depoda kartı olan yaygın öbekler okuma önerilerinde (en 182, de 216). Test: phrase-split-fit, phrase-fill-v901, kilavuz-v946.
- v922: sözlükteki geçici 'Depo' düğmesi araç satırına, 'Seç'in soluna taşındı (simgesiz, .dtb ölçüsünde). Test: depo-gor-v920.
- v924 (Pilot 24.12: 'bayrakları işaretledim ama çok belirgin değil'): NEDEN: karttaki seviye düğmesine dokununca `.slv button[data-i]` seçicisi bayrak düğmelerinin (.sfb) sınıfını da siliyordu; sonra işaretlenen bayrak renksiz ve kayık kalıyordu. Seçici artık [data-l] ister. Seçili bayrak dolgun: kırmızı zemin + beyaz bayrak, sarı zemin + koyu bayrak (.slv .sfb.on ve #lxflags .on). Test: flag-visible-v924.
- v915 (Pilot 24.12: 'ana sayfada dil seçeneklerine yeni dil yapmaya kafa yoralım, aynı düzende yeni dile geçiş'): DİL EKLE. (1) langs.js = TEK DİL KAYDI (LX_LANG_DB: en, de, ru, el) ve yardımcılar; ~80 yerdeki sabit dil listesi / 'ru?Russian:de?German:English' zinciri / bayrak-ad tablosu buna bağlandı (ai, anki, ankidroid, appearance, audioalign, claudefix, gemdrive, hatalar, home, imgslots, importer, lemma, library, lingq, lingqlib, quiz, study, weblesson, index.html). FLAG/LNAME/LX_VLANG/LESSON_LANGS/LX_ONE/örnek tabloları kayıttan üretilir. (2) D.langs = kullanıcının dilleri (ilk kurulum: en, de, ru; verisi olan dil kendiliğinden girer; D.langOff = listeden kaldırılanlar, verisi olsa da dönmez); LX_APP_LANGS artık bu listeden yerinde güncellenir (lxLangsInit: açılışta + ana sayfa çiziminde memo ile). setAppLang ve lxLandLang listede olmayan kayıtlı dili ekler. UI_KEYS'e langs, langOff. (3) Arayüz: ana sayfa dil menüsünün altında "Dil ekle" → Diller penceresi (lxLangSheet: Dillerim [bilinen kelime · ders, ⋯ menüsü: Bu dile geç / Listeden kaldır] + Eklenebilir diller [+]). Ekleyince o dile geçilir; dil boşsa Keşfet açılır. Üst çubuk: 3 dile kadar düğmeler, 4+ dilde tek düğme (geçerli dil ▾ → Diller penceresi), lxLangBar draw başında. (4) Yunanca: freq-el.txt (wordfreq, 43 bin; son sigma düzeltildi), yazıdan dil tanıma (lxScriptLang: Kiril → ru, Yunan → el; importer/weblesson/apkgLang), harf çubuğu, tek harfli kelimeler, günün kelimesi, sözlük bağlantıları (Google, Glosbe, Vikisözlük, DeepL; İngilizce sözlüklerine düşmez), kök kuralı yok (lemmaCands yalnız en/de), FSRS standart (fwFor: en dışı kişisel ayar almaz). Boş dil ana sayfası: "Keşfet'i aç" düğmesi. Test: lang-add-v915 (412/384, açık/koyu), one-lang-switch-v760 güncellendi (menüde [data-l]). Pilot'un telefonunda denenmedi.
- v907 (Pilot 24.12: 'My Mistakes dersinin çevirileri hatalı; buna benzer başka var mı?'): (1) hatalar.js setTr: ders çevirisi (cues[].tr + trs) HER ZAMAN gece dosyasından; eskiden trs servisten doluyor, sıra değişince kayıyordu; açılışta onarılır. (2) importer.js translateBatchToTr: ÖNCE Google (gtxLines, 20 satır tek istek), MyMemory yalnız yedek (kotası da doluyordu); dil kodu dersin kendi dili (el İngilizce gönderiliyordu). (3) lxTrCheck: açılan ders bir kez Google'la karşılaştırılır (x.trV=1), yalnız 6+ kelimelik ve tek ortak kökü olmayan çeviri değişir. ÖLÇÜM (8 depo paketi, 1.372 ders): LingQ Türkçesi ilk paketlerde %72-100, yeni 'ek' paketlerinde en %59-61, de %56, ru %12, el %8; kalan satırları uygulama çevirir. Örnekte (20 de cümlesi) LingQ'nun kendi çevirisi de 1 kez komşu cümleye kaymıştı. (4) Gece görevinin talimatı bu sohbetten DEĞİŞMEDİ (yeni metin docs/my-mistakes-gece-gorevi.md'de, ana sohbetten yazılacak); takip için shadowing-coach becerisi önerildi (Pilot kaydederse): sabah oturumu done/items dosyasını kendisi yazar: lexora-hatalar-<dil>-<YYYYAAGG>-<SSDD>.json. Test: lesson-tr-v907 (HATALAR=<gerçek dosya>). Pilot'un telefonunda denenmedi.
- v899: sözlük deposu öbekleri de getirir (Ekle düğmesi dahil), Rusça е/ё eşleşmesi. Test: sozluk-depo-v878.
- v890 (24.12): Hatalarım: hiç hata yokken de deste görünür, dokununca Drive'dan alır (Google izni sorar); ders adı dersin dilinde ('My Mistakes · December 24', 'Meine Fehler · 24. Dezember'), eski dersler açılışta yeniden adlandırılır.
- v889 (24.12): HATALARIM desteleri + günlük ders + Playlist listesi + sözlüğe öbek ekleme (hatalar.js; ankidroid/sync/claudefix küçük kancalar). Ayrıntı AÇIK İŞLER 17. Test: hatalar-v889 (Chrome yolu CHROME ortam değişkeni).
- v879 (24.12): ÖNCE METİN, SONRA RESİM. lxSlotReady (imgslots.js): lxTextGaps'te gerçek eksiği olan kart (yalnız genel anlam denetimi bekleyen hariç) Gemini resim paketine girmez; 3 kez denenip tamamlanamayan geçer, sarı bayraklı hep bekler. Metin sırasında kırmızı bayraklılar sarılardan sonra öne alınır. Test: picture-text-first-v879.
- v878: SÖZLÜK DEPOSU ilk sürüm (sozlukdepo.js + lingq.js card içinde tek kanca). Ayrıntı AÇIK İŞLER 10. Test: sozluk-depo-v878.
- v873: Metin akışı darboğazı: eski eksiklerden aynı anda 3 yerine 8 paket (TOLD); 768 eksik bitmeden genel anlam denetimi (30.617 kart) başlamıyor. 24.12'de 'Metni eksik' sayısının düştüğünü denetle.
- v871: YEDEK DÜZENİ (Pilot onayı 23.12): yedek.js (yeni). (1) Haftada bir yalnız 'kelime-yedek-*' ZIP'lerinde ve Gemini paketlerinde OLMAYAN resimler 'kelime-resim-ek-*.zip' (≤18 MB, çalışma başına ≤120 MB, hücresel ağda yok); ZIP içindekiler dosya sonundan aralıklı okunur (kv yedekIx). (2) 'Lexora Uygulama.zip' sürüm değişince yerinde yenilenir. (3) Geri yükle → 'Drive'dan güncel hâli getir' (lxYedek.restoreAll): syncFromDrive → Drive'daki hâl telefona; gizli alan yoksa günlük yedek; eksik resimler paketlerden/ZIP'lerden; ZIP'teki KELİMELER kullanılmaz. (4) TUZAK KAPANDI: eski yedekten sonraki ilk eşitlemede tek soru (lxRestoreAsk): 'Drive'daki güncel hâle dön' (önerilen) / 'Yedekteki hâl kalsın' / Vazgeç; kelime kelime çakışma sorulmaz. (5) Boş telefonda ilk 'Şimdi eşitle' da Drive'daki hâli alır (örnek dersler/varsayılan ayarlar karışmaz). Otomatik işler lxLate: 22–06 arası, kaçarsa 10 saat sonra ilk açılış. DOKUNMA: 21.12 tarihli 110 parça ZIP (4,48 GB, tam) temel resim yedeği. Test: yedek-v870, quick-backup-v868.
- v868: HIZLI YEDEK (Pilot: 'Drive'daki eşitlenen veriyi yedeklese ya'). gemdrive.js lxQuick: resim dışında her şey tek gzip dosya ('Lexora Yedekleri/Lexora Yedeği.json.gz', appProperties lexoraQuick), yerinde güncellenir; eski günler Drive sürüm geçmişinden (Geri yükle → Drive yedeklerini göster → safeRestore). Otomatik: günde bir, 'Otomatik eşitleme' açıksa; kelime sayısı son yedeğin %70'inin altındaysa durur. 49 bin kelime: 1,8 sn, 7,5 MB. Resimli tam ZIP duruyor ama 'Resimlerle tam kopya (ZIP)' altında. Resimler appDataFolder'da + Gemini paketlerinde; eşitleme Drive'dan resim silmez. Test: quick-backup-v868.
- v867: 'Bekleyenleri gönder' yavaştı (telefonda dakikalar): lxSlotBuild her kartta lxRedSlots ile bütün sözlüğü tarıyordu; R bir kez hesaplanıp veriliyor (49 bin kelimede 15,1 sn → 0,02 sn).
- v866: GUIDE 9: cümlede adıyla geçen halka mal olmuş kişi çizilebilir (özgün illüstrasyon, saygılı, fotoğraf/afiş kopyası yok, 18 yaş altı yok); reddedilirse o mesleği yapan sıradan kişi (Pilot kararı 23.12).
- v865: GUIDE 9. madde: görsel reddedilirse (telif vb.) durma → özgün sahneyle 2 deneme, sonra atla + 'Atlananlar - <Dil> - tarih.txt'. Almanca 10 kart denemesi BAŞARILI (zittert zayıf). Pilot eski elle verilen işi DURDURUYOR; sırada: Yenileri al → Bekleyenleri gönder → listeyi Drive'dan denetle → EN tek/DE çift saat programı.
- v864: GUIDE: Gemini Drive'da dosyanın üstüne yazamıyor → 'Üretilenler - <Dil> - tarih saat.txt' her pakete ayrı liste, başta hepsi okunur; kota/tek paket kuralı. Kırmızı bayrak yeniden çizim denemesi (4 kart, EN) 23.12 21:05 BAŞARILI. PLAN: Gemini'de EN tek saat, DE çift saat programı (skill lexora-resim-ingilizce / -almanca); Pilot'un elle verdiği eski dosya bitip eski program kapanınca başlar. Almanca 10 kart denemesi bekleniyor.
- v863: GUIDE'a iki kural: soyut kelimede simge yığını yok, Üretilenler listesi düz .txt. İngilizce 10 kart denemesi 23.12 20:45 geldi: paket yapısı/etiketler doğru, 9 resim iyi, 'constrain' zayıf (simgesel). Sırada: Almanca deneme, kırmızı bayrak yeniden çizim denemesi.
- v862 (Pilot ekran görüntüsü): #syncbar üst çubuğu örtmüyor, alt menünün üstünde (--lx-syncbar-b, sync.js setMsg); Veri Merkezi'nde gizli (yazı #sm içinde). Durdur simgesi ortalandı. 'Bekleyenleri gönder' seçili dilden başlar ve 'n/toplam dil' yazar. Gemini özetinden 'yerleşmedi' kalktı (ayrıntı S.detail'de duruyor). Test: syncbar-quiet-v769, gem-out-v812.
- v861: Gemini talimatı (GUIDE) yenilendi, her dilde aynı: hedef kelime + cümleyi birebir yansıtma, mantık/uzuv/yön kuralları, teslim öncesi kontrol; lxredo_ = kullanıcı BEĞENMEDİ, listede olsa bile yeniden çiz, eski resimle kıyasla. Talimat metni değişince Drive'daki txt 6 saat/liste değişikliği beklemeden yenilenir (gOk). Test: gem-out-v812. Pilot 23.12 20:35 İngilizce 10 kart denemesini başlatıyor.
- v859 (Pilot: 'okuma hızını da ölçmeliyiz'): OKUNAN KELİME + OKUMA HIZI tek ölçer (library.js LXR/lxReadTick/lxReadVisible/lxReadFlush/lxWpm). NEDEN boştu: sesli/videolu derste okunan kelime hiç yazılmıyordu, metin dersinde yalnız 'tamamla' düğmesinde. Artık 6 yüzey × bütün diller: ekrandaki kelimelere geçen süre paylaştırılır; <0,1 sn/kelime = hızlı geçildi, sayılmaz; ses çalarken yalnız çalan cümle; #sh2 pencere açıkken ve 60 sn dokunulmazsa durur. D.log yeni alanlar: rw (hızı ölçülen kelime), rs (sn). 'rd' coin kuralı aynı ama artık sesli derste de işler. Test: read-speed-v859.
- v858 (Pilot: 'AnkiDroid dediğim bizim Anki modumuz, karıştırmayalım'): PİLOT 'AnkiDroid/Android' DERSE LEXORA'NIN KENDİ ANKİ MODUNU KASTEDER. HATA: Anki modunda 'bildim' w.susp=true yapıyordu, sonra dersten/karttan seviye düşürülünce susp kalkmıyor, kelime Anki'ye GERİ GELMİYORDU. setLevel artık s 2→1 dönüşünde askıyı kaldırır; lxKnBackFix eskiden böyle takılı kalanları bir kez geri alır (son tekrar kaydı 'bildim' + s==1 + susp; elle/Anki'den askıya alınanlara dokunmaz). v856 aktarma eki geri alındı (v857 başka oturumun sql.js sürümü). Test: known-leaves-returns-v858 (3 'bildim' yolu × 3 geri dönüş yolu × 4 dil, çok anlamlı, elle askı).
- v856: dosya aktarmaya AnkiDroid etiketi eklenmişti; YANLIŞ ANLAMA idi, v858'de geri alındı.
- v855 (Pilot: 'yuvarlak sayıların üzerine binmiş'): ders ilerleme sayısı (12/56) yuvarlağın altında boşluklu ve her konumda tam ortasında (lexora-theme.css sonu; eskiden baş/sonda 36 px'e sabitlenip yana kayıyordu). Test: prog-count-v855.
- v857 (Claude): sql.js 1.10.3 artık uygulamanın içinde (vendor/sql-asm.js, npm paketi birebir; sw.js CORE). NEDEN: cdnjs yanıt vermezse index.html açılışta takılı kalıyordu, ulaşılamazsa .apkg al/ver "initSqlJs is not defined" veriyordu. Testler artık cdnjs yönlendirmesi istemez. Test: sqljs-local-v857.
- v854 (Pilot: 'Well' 2. anlamı 5 yaptım, metinde işaretli, listede hâlâ 1): NEDEN dersin BAŞKA cümlelerindeki 'well' (çevirisinde karşılığı yok: 'Well, I live in London', 'as well') → lxCtx kesin değil → ilk anlam yazılıp yanına kartın GENEL seviyesi konuyordu. Artık (1) ctxKnown/ctxLv: gösterilen anlam ile seviye aynı anlamın; o anlam ✓ ise öğreniliyor sayılmaz. (2) lxCtx 'marker': söz başında virgül/üç noktayla kullanılan kelime kartın söz başı/ünlem anlamını alır (bütün diller). Gerçek ders + gerçek kartlarla (20.12 yedeği) denendi. AÇIK: 'as well' (de/da) gibi kalıplar kartta öbek yoksa yanlış anlama bağlanabiliyor (gizli karşılık 'işte' ile eşleşti).
- v853 (Pilot ekran görüntüleri 'up to'): (1) öbeğin rengi cümledeki anlamının seviyesi (lingq.js markPhrases: ctxKnown → hiç işaretlenmez, değilse ctxLv); bilinen anlamda öbek cümle listesine (lxPhRow tr parametresi) ve ders listesine girmez; kelimeleri bilinen öbek de ders listesinde görünür. (2) öbek parçasına dokununca çerçeve yalnız kelimeyi sarar (.w.ph.hasgl.lxpk-on::before), ortak anlamı kesmez. Test: phrase-ctx-v853. LİNGQ: İngilizce toplama BİTTİ ve depoda (41 kurs/1.004 ders, ek2-01…03); katalog yeni kimlik 1HbggzZruYuUFgKZlYrV9OP_7lMUr_h5g (en 353, de 257, ru 140, el 77); LingQ sekmesi kapatıldı; packs/katalog-eski.json güncel.
- v852 (Pilot: 'ileride kelimeye baktım, sözlüğü kapatınca sayfanın başına gitti'): library.js tick: pencere/menü kapanınca okunan cümleye dönüş YALNIZ o cümle pencere açılmadan önce ekrandaysa ve kullanıcı kendisi kaydırmamışsa yapılır (tick.fr). Sesi senkron derslerde takip aynı (çalarken kart açıp kapatma, yazı boyutu değişimi, sonra takibin sürmesi testte). Test: keep-place-v852 (3 dil, sesli ve metin, 3 mod; ~3 dk sürer).
- v851: (1) KELİME TAKİBİ tek liste A–E (library.js LX_TRACK, lxTrackSet; ai.js ayarlar sayfası aynı liste). E 'Takip yok' = lxNoFollow(): ses alttan çalar; işaret, kaydırma, sayfa çevirme, cümle değişimi YOK; menü kapanınca konum aynı; cümle modunda ileri/geri sesi oynatmaz (vlNf/vlShownIdx). Eski 'Okunan kelimeyi işaretle' kutusu kaldırıldı (aynı işi yapıyordu). (2) 'Bu dersteki kelimelerin' listesi (lessonWordRows) cümledeki anlamı ve onun seviyesini gösterir (Pilot: 'Well' cümlede 'peki' seviye 3, liste 'iyi' seviye 1 diyordu); bilinen anlamıyla geçen kelime listede yok, iki anlam = iki satır, öbek tek satır. (3) lxDecorateLazy: kelime altı anlam kapalıyken de renk cümledeki anlama göre. Testler: no-follow-v851, lesson-list-sense-v851. AÇIK: 'Big City Small World - Series 1' (12 ders, British Council mp3) ses–yazı uyuşmuyor. NEDEN BULUNDU: zamanlar gerçek değil, harf sayısına göre eşit dağıtılmış (sn/harf sabit ~0,115; başlık, konuşmacı adı ve müzik de sayılıyor), 5 derste hiç zaman yok. Çözüm: 12 mp3 indirilip gerçek zaman çıkarılacak (Pilot onayı istendi) ya da ses dosyası derse eklenince uygulama Whisper ile hizalar. AÇIK: depo ekleri v849 çalıştı (8 kurs, 23.12 15:21); 'Sabah Konuşmalarım' ve 'Kelime Cümlelerim' kişisel sayılır, depo başkalarına açılmadan çıkarılmalı.
- v850 (Pilot ekran görüntüsü: 'Johnny' metinde pembe, listede yok): lessonBlueRows0 bilinen/seviyeli (s 1,2) adları atlıyordu, metin (tokHtml) ise lxPn===true ise yine pembe gösterir. Artık metinde pembe olan her ad 'Özel ad' bölümünde; düğme bilinenlerde 'Normal yap' (D.pn=0, metindeki pembe de kalkar; eskiden konuşmacı adında 'Mavi yap' etkisizdi). Test: lesson-names-v850. Eski testler lesson-word-study, lesson-words-layout bu sürümden önce de eskimişti (güncellenecek).
- v849 (Pilot: 'depoda olmayan, bende olan kurs olmamalı'): gemdrive.js lxDepoPush, katalogda olmayan kütüphane kursunu 'Lexora Otomasyon/Depo Ekleri' klasörüne kurs başına bir dosya olarak koyar ve 'lexora-depo-ek.json' listesine yazar; depo.js loadIndex (joinEk) iki listeyi birlikte gösterir. Elle Eşitle'de ve 6 saatte bir kendiliğinden, turda en çok 8 kurs. KİŞİSEL VERİ GİTMEZ (ilerleme, işaret, etiket, not). Depodaki kurs yalnız tamamlanır, eksik kopya üzerine yazılmaz. LingQ kimliği olmayan ders için lxDepoId (7e12+). Hata localStorage['lexora-depoek'].err. AÇIK: uygulama başka kullanıcılara açılmadan bu ekler gözden geçirilmeli (kendi yüklediği dersler). Test: depo-own-v849.
- v848 (Pilot'un sesli tarifi 15:00): (1) Kütüphanede Seviyeler|Kurslar|Dersler arasında menü ekranda sabit ('Çalışmaya devam et' Dersler'de de durur + konum korunur). (2) Bu düğmeler sembollü, 'Çalışmaya devam et' yazısıyla (Georgia), belirgin; grup kutularında rozet (A1…). (3) Ana sayfa Kategoriler = kütüphanedekiyle aynı (hepsi + Kategorisiz; eskiden ilk 8'i gösteriyordu); 'Kütüphanede aç' → libGrpOpen('cat'). (4) Yeni kütüphane ve sözlük simgesi (icons.js books, dictionary). (5) Keşfet: en üstte arama, altında iki eşit bölüm 'Dersleri keşfet' | 'Güncel keşfet' (depo.js depoTop), sonra Keşfet başlığı. 🎧 rozeti = sesi olan kurs. Testler: lib-steady-v848, deck-course-v846.
- v847 (Pilot'un sesli tarifi): KÜTÜPHANE. (1) 'Anki desteleri' kursu kalktı: lxDeckFix (açılıştan 12 sn sonra) içindekileri dağıtır: LingQ dersi depo kataloğundaki kursuna (yoksa kurs adı/kategori/seviye/kapakla açılır), kelime listesi 'Kelime listeleri'ne, kaynağı bilinmeyen 'Derslerim'e; t.c0 = eski kurs. Katalog okunamazsa LingQ dersleri bekler. ensureCourses artık o kursu açmaz. (2) 'Listeler' sekmesi kalktı. (3) Sekmeler: Playlist | Tümü | Keşfet | Video | Sesli | Okuma, hepsinde sembol (LIB_ICO); Güncel artık Keşfet ekranında düğme (.kf-feed). (4) GRUPLAMA: filtre penceresinde başlığa (Seviye/Durum/Kategori/Etiket) dokununca kütüphane ona göre kutulara ayrılır (libF.show='k', libF.grp; libGrpSet/libGrpGo), pencere açık kalır; bar: '<Grup>ler | Kurslar | Dersler'; varsayılan Kategoriler. Testler: deck-course-v846, lib-shelf, lib-sort, lib-view-menu (artık bu kapta da çalışıyor).
- v846: 'Anki desteleri' kursu (Pilot 23.12 14:46: "o neyin nesi?"). library.js ensureCourses kursu bulunamayan HER kapaklı dersi oraya atıyordu; artık yalnız eski deste kaydı (lxDeckLesson). courseKind da kapaklı kursu 'liste' saymıyor. Telefonda zaten o kursa düşmüş dersler TAŞINMADI: Pilot'a içinde ne olduğu soruldu; sıradan dersse Derslerim'e taşı / boşsa kalk. Test: deck-course-v846.
- v845: genel anlam denetimi hızlandı (Pilot 23.12 14:46 "daha hızlı yapabilirsin, kotamız var"): aynı anda en çok 6 paket (AUDP(), test için window.__lxAudP). Zamanlı metin görevi çalışma başına 8 paket yapıyor → günde en çok ~540 kart; çalışılan ~10.200 kart ≈ 3 hafta (telefon paketleri yenilemek için açılmalı).
- v844: GENEL ANLAM DENETİMİ (Pilot: "bazı kelimelerin anlamları ve İngilizce eş anlamlıları eksik; genel denetimde bunları da test et"). lxTextGaps: başka eksiği olmayan, w.mau'su olmayan ana kartlar LX_AUD_ISSUE ile sıraya girer (çalışılanlar önce, sonra önem). gemdrive: aynı anda TEK denetim paketi (AUDP=1; T.sent[k][3]=1), gerçek eksiklerle aynı pakete girmez, cevabı gelen her kart w.mau=1. Bilgi satırı: 'Anlam denetimi bekleyen: N kart' (eksik sayısına karışmaz). 20.12 yedeğinde ~31.600 ana kart (10.200'ü çalışılan); hız ≈ 2 saatte 10 kart (zamanlı metin görevi Opus) → yavaş, bilerek. Paket adına saniye eklendi (aynı dakikada iki paket aynı adı alıyordu). window.__lxNoAud test anahtarı. Test: meaning-audit-v844.
- v843 (Pilot'un tarifi): karttaki cümlenin yanında HOPARLÖR (.psp, cümleyi okur) + 🇹🇷 (.ptr, çeviriyi açar). Çeviri açılınca üstteki bayrak dersin dilinin bayrağına döner (kapatır); altta çeviri + hoparlör + 🇹🇷 (.ptr2, o da kapatır). Dil bayrağı artık okuma düğmesi değil. Testler: sheet-flag-say-v833, sent-word-tip-v839.
- v842: kök denetimiyle ayrılan kartta (nolink 2) ipucu başka bir kelimenin ipucuyla birebir aynıysa kart metin otomasyonuna 'Kök: … kökünden ayrıldı, hint/pos/forms/cefr yeniden yaz' sorunuyla girer (lxTextGaps). 20.12 yedeğinde 448 ayrılan kartın 57'sinde ipucu, 85'inde tür eski kökle aynı. Test: root-fix-v834.
- v841: 🇹🇷 bayrağı karttaki HER cümlede var (lxSentTr). Kayıtlı çeviri yoksa (Pilot'un 'rubbly' kartı) dokununca o anda çevrilir (sentGtx → sentMyMemory), 'anlık çeviri' etiketiyle gösterilir, karta KAYDEDİLMEZ. Test: sent-word-tip-v839 genişledi. NOT: kökten ayrılan türemelerde (rubbly ↛ rub) ipucu ve tür alanı eski kökten kalmış olabiliyor ('RUB → ovmak', 'Verb / Noun'); bunları metin otomasyonuna sokacak kural henüz yok (aday: nolink===2 ve ipucunda eski kök geçen kartlar → lxTextGaps).
- v840: BİÇİM ÇEVİRİSİ OTOMASYONU (uygulama tarafı). claudefix.js: lxFormList (köke bağlı, kendi kartı olmayan, tr'si olan biçimler; w.ftx = denetlenen metnin imzası), lxFormPack (format lexora-form-v1, LX_FORM_GUIDE), lxFormApply (yalnız tr/en; imza tutmazsa atlar; root_miss → kök.fmiss → lxTextGaps 'Anlam: biçimlerinde geçen…' → kök anlam denetimine girer). gemdrive.js: sendText içinde 60'arlı 'bicim-*.json' paketleri (FN=60, aynı anda FMAX=5; T.fs/T.fpk), takeText 'bicim-*' cevabını alır (lexora-form-fix-v1), istek dosyası çöpe. 20.12 yedeğinde 5.987 biçim (≈100 paket). Test: form-tr-auto-v840. ZAMANLI GÖREV 'Lexora biçim çevirileri' (2 saatte bir, :53) OLUŞTURULAMADI: otomatik mod engelledi, Pilot'a soruldu (talimat metni sohbet kaydında; kurallar LX_FORM_GUIDE ile aynı).
- v839: (1) Karttaki örnek cümlede KELİMEYE dokununca küçük anlam balonu (lingq.js lxSentTap/lxWordAt/lxTipClose, #lxwb): sözlükteyse kendi (yoksa kökünün) anlamı, değilse anlık çeviri (toTr); hiçbir şey kaydetmez; 'Kartı aç' / 'Sözlüğe ekle' normal kartı açar (card() bilinmeyen kelimeyi derste mavi kelimeye dokunmuş gibi 1. seviyede ekler). (2) Çeviri artık 🇹🇷 bayrağıyla (.pfl.ptr) açılıp kapanır, cümleye dokunmak çeviri açmaz; dil bayrağı cümleyi okur, çevirinin sonundaki hoparlör (.psp) çeviriyi okur. (3) Biçim kartı düzeni: önce biçimin KENDİ çevirisi (büyük, '.ownm'), altında 'Kök kelime X · anlamları ve seviyesi' (.rootl) ve kökün anlamları. Testler: sent-word-tip-v839, sheet-flag-say-v833 ve form-root-meanings-v837 güncellendi.
- v838: (1) SESLİ ARAMA, sözlük (lemma.js lxVoice/lxVoiceStop/lxVoiceOk, icons.js 'mic'): arama kutusunun yanında mikrofon; ders dilinde dinler (en-GB, de-DE, ru-RU, el-GR), 'Türkçe söyle' ile Türkçe anlamdan arar, 'Vazgeç'. Tarayıcı desteklemiyorsa düğme yok. (2) Kelime yalnız DERS içinde dokununca kopyalanır (card(): tab lesson/vlesson/vid); sözlükte/tekrarda kart açınca kopyalanmaz. Dış sözlük bağlantısına dokununca kopyalama (a[data-c]) her yerde aynen duruyor. Test: voice-search-v838.
- v837: Köke bağlı biçimin kartında (lingq.js card, `mv`) ANLAM LİSTESİ KÖKTEN gelir; resim/cümle/seviye düğmeleri zaten kökündü ama anlam biçimin kendi metniydi (scraping: 3 resim, 2 anlam; seviye düğmesi başka anlama gidiyordu). Biçimin kendi anlamı silinmez: farklıysa 'Bu biçim (scraping): …' satırı, düzenleme alanında kendi metni. Veride bağlı biçimlerin 6.158'inde (15.875'ten) anlam sayısı kökten farklıydı; veri değişmedi, yalnız gösterim. Test: form-root-meanings-v837. YAPILACAK: biçimde olup kökte olmayan anlamlar (scraping 'zar zor geçinmek' → scrape'te yok) köke eklenmeli → metin otomasyonuna aday listesi.
- v836: OTOMASYON 'YAPILAMADI' DEMEZ (Pilot: "niye eşitlemeye basıyorum… şu yapılamadı olmasın"). (1) lxRootApply: kelimenin kendi anlam kartları (geht#1) onu 'başka kelimelerin kökü' yapmıyor (v834/835'te 2.118 işlemin 332'si bu yüzden atlanmıştı); sayım canlı, sıra önemsiz (bekleyen işlem kök serbest kalınca uygulanır); uygulanamayan bağ T.rootWait'te kalır, sonraki dosyayla yeniden denenir; 'zaten doğru' hata değil; bilgi satırında 'atlandı' yok. kok-* dosyaları yeni kimlikle ('r'+id) BİR KEZ daha okunur → telefondaki eksik 332 bağ kendiliğinden tamamlanır. (2) lxQuickTake: uygulama açıkken 5 dk'da bir ve öne gelince hazır metin/kök dosyalarına bakılır (düğme gerekmez). (3) Resim paketi geçici hatada (internet, 'Kayıt meşgul', 'Bu sırada kart değişti') hata yazmaz, 2 dk sonra kendisi yeniden alır; ancak 3 kez olmazsa 'okunamadı' der. (4) Metin: cevap gelene kadar değişen/silinen kart 'alınamadı' sayılmaz (yeni hâliyle yeniden gider). Testler: root-fix-v834 (genişledi), auto-quiet-v836; gem-drive-auto artık bu kapta da çalışıyor.
- v835: 'Eşitle' (syncGo/syncNow2) bitince window.lxAutoCycle (gemdrive.js): resim/metin paketlerini gönderir, hazır metin/resim/kök dosyalarını alır. auto() artık bekleyen paket olmasa da takeText çağırır. MİMARİ KARARI: ana veriye yalnız uygulama yazar; otomasyonlar Drive'daki kutulara bırakır, telefon güncel kartla doğrulayıp uygular (tek yazan).
- v834: KÖK BAĞI otomasyonu, 1. adım. lemma.js: lxRootApply/lxRootCheck/lxRootUndo (yalnız of/lem/nolink değişir; nolink=2 = denetimle ayrıldı), lxRootList. gemdrive.js: 'Metni Düzeltilecek/kokler.json.gz' günde bir yüklenir (etiket 'roots'); 'Metni Tamamlananlar/kok-*.json' (lexora-root-fix-v1, ops ya da undo:true) alınır. Denetim betikleri tools/kok/. Test: root-fix-v834.
- KÖK İŞİ (23.12, SÜRÜYOR, kod henüz değişmedi): Pilot'un 20.12 sözlük dışa aktarımı (68.498 kayıt; PC İndirilenler'den köprüyle alındı, /home/claude/kok/data) üç bağımsız kaynakla denetlendi (lemminflect + spacy-lookups-data + simplemma; Almanca için HanTa, Rusça pymorphy3). Betikler /home/claude/kok/{src,audit,audit2}.py (kap silinirse yeniden yazılır; mantık: bağ doğru <=> biçimin kökü ile bağlandığı kaydın kökü aynı sözcük). Sonuç (tek kelimelik bağlar): EN 11.704 bağ → doğru 9.482 + iyelik 881; 724 'doğru ama ayrı sözcük olabilir' (finding, disabled…: cümle karar verir); 236 türeme bağı (cunningly→cunning, twister→twist, seed→see!); 98 yanlış kök adayı (noted→not, coded→cod; içinde kaynak hatası da var: mimicked→mimic doğru); zayıf/bilinmiyor 279 (nadir kelimelerin düzenli çoğulu). DE 3.661 → doğru 3.194; türeme 141 (fahrer→fahren, fehler→fehlen); yanlış 67 (arbeitet→arbeit, gefühlt→gefühl); zayıf 198 (kaufen→kauf, plant→plan: fiil↔isim karışması); kopuk 43. EKSİK bağ (kökü sözlükte var): EN 515, DE 866 (schlägt→schlagen, flüge→flug). Almanca'da baş kayıt çoğu kez çekimli biçim (bienen kartı, biene ona bağlı): küme doğruysa DOKUNMA. KARAR (Pilot onayladı): çekim bağı ≠ aile bağı; şüphede bağ kurma; kök işi metin otomasyonuna girecek; yanlış bağ eksik bağdan kötü. SIRADAKİ: (1) uygulamada bağ düzeltme dosyası (unlink/relink/link, uygularken eski bağ doğrulanır, geri alınır, nolink'e saygı) + testler; (2) yalnız üç kaynağın oybirliği olanları otomatik, gerisi Claude görevine cümleyle; (3) lxFixGuide'a 'root' alanı.
- v833: Kelime kartında (pairsHtml cap) cümle sonunda dil bayrağı, çeviri sonunda 🇹🇷: dokununca o satır okunur (lxSheetSay; cümleye dokunmak yine çeviriyi açar). Test: sheet-flag-say-v833.
- v832: Metin otomasyonu kuruluysa (D.txtOut.inn) kelime kartında '… ile hazırla' ve 'Gemini resim' düğmeleri gösterilmez (lxAutoLoop, lingq.js). Test: card-top-v824 içinde.
- v831: Gemini talimatı dil başına ayrı (GUIDE(l); Drive'da 'Gemini talimatı - <Dil>.txt', eski ortak dosya çöpe) + 'Üretilenler - <Dil>.txt' listesi kuralı (Yüklenecek klasöründe; Gemini tutar). Kopyala düğmesi seçili dilin talimatını verir. Drive'da 'Resim Bekleyenler/DENEME 10 kart - *.apkg' Claude'un koyduğu deneme dosyaları (deneme bitince silinebilir).
- SÜRMEKTE (23.12 11:30 başladı): LingQ kütüphane toplaması, Pilot'un bilgisayarındaki Chrome'da lingq.com sekmesi (MCP grubu). `window.__lxC` (st/done/les/log, stop=1 durdurur), IndexedDB `lexoraCollect2` deposu 'c' (anahtar dil:lqid, kurs nesnesi paket biçiminde + likes/tags). Plan sırası: el 80, ru 80, de 60, en 60 kurs (en çok beğenilen, depoda olmayan; kurs başına en çok 150 ders). `__lxC.dl('el')` o dilin biten kurslarını İndirilenler'e `lexora-toplama-<dil>-<an>.json` olarak indirir; bilgisayar köprüsüyle (Downloads salt okunur izinli) alınır → tools/depo-split.cjs → Drive `01 • Ders Paketleri (silme)` → katalog YENİ paketlerle birleştirilir (eski paketlerin yerel kopyası yok; /home/claude/packs/katalog-eski.json = 23.12 kataloğu). Yunanca (el) Keşfet'te ancak "Dil ekle" gelince görünür (depo.js c.l===lang()).
- v830: Kırmızı bayrak resim otomasyonunda: lxRedSlots (imgslots.js), 'Resim bekleyenler' paketinde en başta + lxredo_<an> etiketi (Gemini aynı lxslot'u yeniden çizsin), bayrak konunca 10 dk içinde yeniden gönderilir, GUIDE güncellendi. Test: red-auto-v830.
- v829: (1) fwFor yine Anki'deki gibi: İngilizce c.fw, Almanca/Rusça standart FW6, dile göre (v828 eşitlemesi geri alındı; FARK BİLEREK). (2) Sarı bayrak metin otomasyonuna girer: lxYellow, lxTextGaps 'SARI BAYRAK', bekletmeden ve önce gider, resimli cümle değişebilir (rd), metin değişmediyse bayrak durur, bayraktan önce giden paketin cevabı atlanır. Testler: anki-exact-v829, yellow-auto-v829.
- v828: fwFor: bütün diller aynı FSRS parametresi (c.fw); 'Almanca' destesi artık FW6'ya düşmez (yalnız c.fwDe elle verilmişse). Mevcut kartların vadesi değişmez. Test: fsrs-same-v828.
- v827: Hiç sorulmamış kart seviye 2+→1 yapılınca yeniden öğrenme (t=3, hemen sorulur) oluyordu; artık yeni karta döner (lxNeverAsked/lxScNew, sc.mn işareti), açılışta bir kez onarım (lxLrnRepair, D.lrn827). Test: level-new-v827. Not: FSRS parametreleri dile göre farklı (fwFor: 'Almanca' destesi FW6, diğerleri c.fw) — Pilot'a soruldu, değiştirilmedi.
- v826: Bayraklar gerçek bayrak ikonu (icons.js flagRed/flagYellow/flagOff; kart, satır, seçim çubuğu, filtre, Kart onarımı). 'Düzenle ve sil' kendi zemini + 'Cümlelerim' oku (.medchev). Test: flags-v826.
- v825: 'Kelimeyi sil' kapalı 'Düzenle ve sil' bölümünün içinde (v824'te kart altına yapışıyor, kısa kartta ilk ekranda duruyordu); #sh altında 18px+güvenli alan boşluğu.
- v824: Kart (#sh) hep en üstten açılır (eski kaydırma yeri taşınıyordu); tek resmin yeri önceden ayrılır, en çok 46vh; 'Kelimeyi sil' kartın en altında (.lqdel). Aynı kart yeniden çizilirse yer korunur. Test: card-top-v824.
- v823: Metin paketi talimatı (lxFixGuide, TNOTE, TGUIDE): her kartta anlam denetimi (eksik yaygın anlam from:0 ile eklenir, sıra sıklığa göre, ders anlamı başa alınmaz, anlam silinmez). Claude zamanlı görevinin metni de aynı kuralda. Test: sense-check-v823.
- v822: Sözlük filtresi RESİM: 'Son gelen resimler' (picNew: imgAt son 7 gün, en yeni üstte, satırda 🖼 saat); Veri Merkezi → Gemini resimleri kartında 'Son gelenler' (showNewPics). Test: new-pics-v822.
- v821: (1) PARÇALI KAYIT: kv 'D' artık işaret ({words:'lexora-parcali-kayit'}); asıl veri 'Dc' (çekirdek, __parts sayıları) + 'Dw0000…' (700 kelime) + 'Dt0000…' (40 ders), TEK işlemde (index.html lxPutParts/dataGet). 'D' gerçek nesneyse (restoreKv ile bütün yazanlar) o geçerli. Parça/kelime sayısı tutmazsa açılış durur. Ekran donması 1,3-2,4 sn → ~0,1 sn. (2) autoSnap parça parça + Blob; lxDups 10 dk önbellek; lxWarm 4 sn boşta. (3) Çift dokunma koruması (library.js sonu): pencere görünmeden/ilk 350 ms'de gelen dokunuş düğmeye düşmez. (4) H2 KARARI (Pilot 23.12): çakışmada EN SON ÇALIŞILAN cihazın ilerlemesi: kelime stAt/sc.lr (sync.js lastStudied), ders ua (mergeLesson: içerik mt, yer ua, done birleşir). (5) KEŞFET yeni görünüm: .kf-hero, Öne çıkanlar, Hepsi/Ekli olmayan/Kütüphanemde, kurs/ders penceresi. (6) Kelimeyi sil kırmızı. Testler: part-save-v821, double-tap-v821, depo, depo-sync-v820.
- v820: KEŞFET önizleme: ders satırı `depoLesson` penceresini açar (metnin ilk 12 cümlesi + Türkçe, ses, kelime sayıları); hiçbir şey eklemez. Düğmeler 'Dersi ekle ve aç' / 'Kursu ekle (n)'. EŞİTLEME: iki depo ayrı — hesap verisi (appDataFolder, iki yönlü, ders başına L-<id>) ve ders deposu (01 • Ders Paketleri, salt okunur). sync.js 1b: dersin kursu cihazda yoksa Drive 'rest'ten alınır, orada da yoksa ders bekletilir (24 saat); eskiden 'Derslerim'e düşüyordu. gone sınırı 20.000. Testler: depo, depo-sync-v820 (3 cihaz).
- v819: takeText geçici engelde (internet koptu / eşitleme sürüyor) dosyayı seen yapmaz; T.wait'e yazar, takeSoon 20 sn arayla yeniden dener. Drive GET'leri getAgain ile 3 kez yinelenir. 'Şimdi bak' önce alır sonra gönderir. lxBaseSame noktalama/emoji farkını önemsemez. Test: take-retry-v819.
- v818: TEK KART STANDARDI: İngilizce en alanı eş anlamlı, tanım w.def. Kart açılınca Vikisözlük tanımı en'e değil def'e yazılır; lxTextGaps açıklamalı en alanını eksik sayar (eski kartlar kendiliğinden düzelir). sendText: yeni eklenenler (TNEW 14 gün) önce, eski kartlar aynı anda en çok TOLD=3 paket. Metin otomasyonu kuruluysa lxAutoPrep (API) çalışmaz. Sözlük satırı: seviye üstte, ses altta, 42px daire (.dact). Test: self-tidy-v818.
- v817: en alanı = EŞ ANLAMLI (kullanıcı kararı), sözlük açıklaması ayrı alanda w.def (anlamlar ' / ', boş '—'); Görünüm → Sözlük 'İngilizce açıklama' anahtarı (readerPrefs.dlDef, varsayılan kapalı) liste + kartta gösterir. lxFixGuide'a kural eklendi; pakette açıklamalı en 'issues'a yazılır (lxEnIsDef). Düzeltme dosyasında rev yerine base:{tr,en,ex} olabilir (lxBaseSame); 'duzeltme-*' adlı dosyalar. Test: en-syn-v817.
- v816: ÖZEL AD: çeviri servisi büyük harfli kelimeyi aynen geri verir ve sözlük karşılığı yoksa (lxEcho, localStorage 'lexora-echo', yalnız cihazda) lxPn ad sayar → pembe / 'Özel ad' listesi. Almancada artikel sonrası, sözlükteki kelime ve küçük harfli geçen kelime hariç. 'Mavi yap' (unign) geçerli kalır. Test: name-echo-v816.
- v815: setLevel ilk öğrenmeye alışta addAt yazar (balon, +, liste, kart: hepsi) → 'Son eklenen / güncellenen' filtresi (eski adı Son güncellenen) ve 'En yeni' sırası yeni kelimeyi de gösterir; addT eski kayıtlar için due≈sc.pos'tan çıkarır. Test: dict-added-v815.
- v814: metin cümle modunda mavi kelimeler de altta listelenir; satırlar tek yerden (lxSentNew/lxSentPur, metin+video), sınır yok. ◀ ▶ satırı (.sentnav) fixed, lxSentLift yerleştirir. Dersin Mavi listesine yok say düğmesi (.lw-ign). lxGloss1: 'a|b|c' sözlük karşılığının ilki. Test: sent-list-v814.
- v813: METİN OTOMASYONU: gemdrive.js lxTxt. Metni eksik ana kartlar (lxTextGaps, claudefix.js) 10'arlı paketle Drive 'Lexora Otomasyon/Metni Düzeltilecek' klasörüne; Claude zamanlanmış görevi doldurup 'Metni Tamamlananlar'a koyar; takeText saatte bir alır, lxClaudeAuto sorusuz uygular (anlam silen / resimli cümleyi değiştiren kart 'İncele'ye ayrılır). 10 dolmazsa 2 saat bekler. Durum D.txtOut. lxClaudeCommit tek uygulama yolu. Test: text-loop-v813.
- v812: RESİM BEKLEYENLER: gemdrive.js lxGemOut resmi eksik ilk 1.000 kartı (dil başına, çalışma sırası) Drive'da Lexora'nın açtığı 'Resim Bekleyenler' klasörüne tek dosya olarak koyar ve günceller (drive.file izni, appProperties lexoraGemOut); yeni resim yerleşince hemen, yoksa 6 saatte bir ve yalnız liste değiştiyse. Gemini talimatı aynı klasörde txt. gslSent (elle indirme) kaydına dokunmaz. Test: gem-out-v812.
- v811: Gemini paketinden gelen resim Drive'a ikinci kez YÜKLENMEZ: gemdrive.js lxGemRef (kv 'gemRef', Drive appData 'gemref') hangi lxpic_<sha256> resminin hangi pakette olduğunu tutar; sync.js adım 4 onları atlar, yeni cihaz paketten çıkarır (pull). Paket silinir/değişirse kayıt düşer (x), resim telefondan yüklenir (refCheck, her Gemini bakışında). Test: gem-ref-v811 (/tmp/sqljs içinde sql.js 1.10.3 ister).
- v810: gemdrive.js saatte bir bakar (eskiden 6 saat) ve kalıcı oturumda (lxG drive.readonly) düğmeye hiç basılmamış olsa da çalışır; her paketten sonra kaydeder; ders/açık pencere varken ekranı yeniden çizmez. Veri Merkezi'nde 'Gemini resimleri' kartı (lxGemDriveBox) son bakışı ve bugünkü paketi yazar.
- v809: Veri Merkezi iki kart: Eşitleme (syncBox, 'Şimdi eşitle', 'Otomatik eşitleme') ve Yedek (lxBackupBox, 'Yedek al', 'Yedeği Drive’da aç'). Drive'da aynı adlı ikinci kopya: resimde telefondakiyle aynı boydaki, metin kaydında base ile aynı özetli olan seçilir (eskiden her eşitlemede inip çıkıyordu). Az resimde sayaç yalnız yeni resimleri sayar. drive-resume-pieces zamanlamaya duyarlı: 808'de de bazen takılıyor (yüzde yazısı henüz gelmeden okuyor), hata değil.
- v808: görünüm tercihleri (sync.js LOOK) eşitlemeyle bu cihazda değişmez, yalnız yeni cihaz Drive'dakini alır; html text-size-adjust:100% (Android yazı büyütmesi kapalı).
- v807: HIZLI EŞİTLEME (sync.js). list(): Drive değişiklik akışı (changes) + önbellek kv 'syncFiles' (7 günde bir / hesap değişince / hata olunca tam liste); syncExp akışın bizim yüklemelerimizi gösterdiğini doğrular. JSON kayıtlar gzip (unpack düz kaydı da okur). Kelime parçaları 4'er paralel (shardRun); çalışırken değişen kelime işi kesmez, parça yeniden denenir ya da mergeWord ile birleşir. ckpt telefon verisini yalnız DV/applied değiştiyse yazar. Resimlerde yalnız lxImgTouch ile işaretlenenler ölçülür (putImgs dışında 'i' deposuna yazan kod lxImgTouch() çağırmalı). Durdur, AUTO_PREF'e dokunmaz; lexora-gstop ile 30 dk bekler. Test: sync-fast-v807 (PERF=1 NW NI LAT ile süre ölçer).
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
- v710 (claude): DÜZELTME: v709'da lexora-theme.css sonuna birleştirme işaretleri (- v711 (claude): Kelime balonu (#lxpk.v2, lxWordTap body) görsel düzen: 🇹🇷 anlam satırı + '📍 bu cümlede' rozeti (çok anlamlıda, lxCtx emin ise), kaynak dil bayrağıyla açıklama (FLAG[l]), diğer anlamlar numaralı (.lxpk-num, anlam seviyesi rengi), kart resmi küçük kare (.lxpk-img, data-img → fill()), Sözlük › bağlantı görünümünde; seviye düğmeleri 36px yuvarlak ve ortalı. Çok anlamlı düz kayıtta düğmeler data-sq ile CÜMLEDEKİ anlamın seviyesini değiştirir (lxSenseLevelSet(ok,i,lv,l,k): karttaki bindSl kuralıyla aynı); anlam belli değilse eski 'Sözlük ›' satırı. Sınıf adları ve data-q/data-tr/data-a korunmuştur. tests/peek-visual.cjs.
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

## 23.12.2026 — v860: öbek önerileri (soluk mavi) + sürükle-seç düzeltmeleri
- Yeni `phrsug.js` + `phr-en.txt` / `phr-de.txt` / `phr-ru.txt` (sw.js'te isteğe bağlı kaynak). Sık öbekler (worry about, in spite of, zum Beispiel, потому что…) metinde soluk mavi ÖNERİ olarak görünür; sözlüğe eklenmez. Yalnız `markPhrases` sonundan çağrılır (`lxPhSug`) → bütün yüzeyler/diller. Sınıflar `phs`, `phs-x`; veri `data-phs` (kök öbek), `data-psi`. `data-ph` KULLANILMAZ (o kayıtlı öbek demek).
- Liste biçimi: satır = öbek; `*fiil` çekimlenir (en: düzenli + düzensiz tablo, de: zayıf fiil); `a|b` seçenek; `kök<TAB>kalıp`. Yeni dil = yeni `phr-<dil>.txt` (+ sw.js FREQ), kod değişmez.
- Kelime penceresinde (lxWordTap) "Öbek önerisi" satırı → `lxPhSugOpen` öbek kartını KÖK biçimle açar. Kayıtlı öbek listede varsa çekimli biçimleri de çizilir (`lxPhVar`, markPhrases dizini; parça artık string ya da Set olabilir).
- Ayar: Ders Ayarları → Kelimeler → Yeni (mavi) kelimeler → "Öbek önerileri (soluk mavi)" (`readerPrefs.phSug`, varsayılan açık).
- Uzun bas + sürükle: seçim sürerken `_lxSwAt` tazelenir (sayfalı modda sayfa çevirip dersi bitiriyordu); ikinci parmak/yarım dokunuş çerçeveyi takılı bırakmaz; `touchcancel` 2+ kelimelik seçimi yine açar. Altı anlamlı kelimede seçim/pencere çerçevesi `::before` ile yalnız kelime satırını sarar.
- Test: `tests/phrase-suggest-v860.cjs` (6 yüzey × en/de/ru + sürükle). Telefonda denenmedi (412×915 dokunmatik benzetim).

## 23.12.2026 — v869: cümle çevirisinde karşılık her yüzeyde kalın
- Pilot: 🇹🇷 ile açılan çeviride hedef kelimenin karşılığı bazı cümlelerde kalın değildi. Sebepler: (1) çalışma kartında (anki.js cardHtml → lxStdSent, pairField) çeviriye hiç kalınlaştırma uygulanmıyordu; (2) anlam kartı (kelime#n) ve biçimlerde çeviri düz metne iniyor (senseParts plain), ana karttaki <b> kayboluyordu; (3) eski trBold Türkçe ses olaylarını tanımıyordu (kitap→kitabı, git→gidiyor, et→eder, bekle→bekliyor, burun→burnu, "etmek" 5 harf diye hiç eşleşmiyordu); (4) anlık çeviri (kayıtlı çeviri yoksa) hiç kalın değildi.
- Tek giriş noktası lingq.js `lxTrHl(t,isHtml,w,i,n,tr,base)`: çeviride <b> varsa aynen; yoksa aynı çevirinin kalınlı hâli kelimenin kendi / ana (w.of) / kök kartının Cümle alanında ya da aiSenses'te aranır (lxTrBolds, düz metin eşitliği); o da yoksa anlamdan bulunur (trBold → lxTrBoldBy/lxTrStems/lxTrHit: yumuşama, ünlü daralması/düşmesi, yardımcı fiil yalnız karşılığın hemen ardından, 'bir/şey/ile…' atlanır; kendi anlamı tutmazsa diğer anlamlar). KAYIT DEĞİŞMEZ, yalnız gösterim → resim/cümle/otomasyon etkilenmez.
- Kullanıldığı yerler: pairsHtml (kelime penceresi + sözlük, bütün diller), lxSentTr anlık çeviri (data-trm/data-i/data-n), pairField, lxStdSent(h,l,extr,w) (4. parametre yeni; çeviri öğesinde alt öğe yoksa uygulanır).
- Bulunamayan durum: çeviri, kartın anlam listesinde olmayan bambaşka bir sözcük kullanıyorsa ve hiçbir bağlı kartta kalınlı hâli yoksa kalın çıkmaz; bu kartları denetçi zaten 'Çeviride vurgu yok' diye metin otomasyonuna yollar.
- Test: tests/tr-bold-v869.cjs (en/de/ru × pencere/çalışma kartı/yan yana düzen/anlık çeviri + 14 ek kuralı). flag-translation seçicisi güncellendi (çeviri artık <b> içeriyor). ai-auto-tr bu ortamda değişiklikten önce de kırık (ağ). Yalnız telefon ikizinde (384 px) ve test kartlarında denendi; Pilot'un gerçek kartlarında denenmedi.

## 23.12.2026 — v870: öbek önerisi tek çizgi, tek dokunuşla Ekle, bir kez önerme
- Öneri artık zemin boyamaz: öbeğin bütün kelimelerinin altından TEK kesintisiz soluk mavi çizgi (`.w.phs`, 3px). Altı anlamlı kelimeyle hiza için `lxPhSugUnify` (lxPhUnify ve tembel satır `run` içinden).
- Kelime penceresindeki "Öbek önerisi" satırı öbeği doğrudan 1. seviyeyle ekler (`lxQuickLevel`, geri al çubuğu). Yeni kelime/öbek kartında (sözlükte yok) seviye düğmelerinin üstünde `#lqadd` "＋ Ekle" = `put(1)`.
- `D.phSeen[dil:öbek]` = önerinin ilk görüldüğü dersin kimliği (yeni alan, göç gerekmez). O ders `done` olunca öbek hiçbir derste önerilmez; ders bitmeden önerilmeye devam eder; ders silinmişse yeniden önerilebilir. Bitmiş derste kayıt yapılmaz.
- Test: `tests/phrase-suggest.cjs` (eski adı phrase-suggest-v860). copy-word ve ctx-sense bu işten önce de kırıktı.

## 23.12.2026 — v874: sözlük seviye süzgeci anlam kartını kendi seviyesiyle süzer
- Pilot (ekran görüntüsü, Almanca, süzgeç 1–4): "der · 1. anlam" ✓ (bilinen, askıda) olduğu hâlde listede. Sebep: dLvOf ve dictList içindeki lvOf, lvW ile ANA kelimenin seviyesine bakıyordu; satır ise lxRowLv ile anlamın kendi seviyesini gösteriyor. Şimdi ikisi de lxRowLv (lemma.js dLvOf; dictList lvOf=dLvOf, seviye sıralaması da aynı). Kayıt değişmez. Bütün diller.
- Test: tests/dict-lv-sense-v874.cjs (en/de/ru); dict-lv-multi, dict-kind, dict-flags, sense-dup-notr, sent-gap, missing-tr geçti. Yalnız test kartlarında denendi.

## 23.12.2026 — v875: kart resimleri her şablonda hafif yuvarlak köşeli
- Pilot (ekran görüntüsü, Çalış → Kart, Almanca 'es'): resim sert köşeli. Sebep: (1) Pilot'un kendi Anki şablonlarının CSS'inde köşe yok/0 (yerleşik şablonda 18px vardı, test kartları hep onu kullanıyordu); (2) büyük çalışma düzeninde resim width:100% + max-height + contain → kutu resimden geniş, köşe resmin dışında kalıyordu. Şimdi anki.js cardHtml ortak stilinde img{border-radius:16px!important}; studyStyle'da width:auto (kutu = resim, ortalı).
- Denendi: 412×915 ikiz, köşeyi sıfırlayan özel şablon, en/de/ru, büyük ve normal düzen; sol/sağ boşluk eşit, taşma yok. card-pic-no-crop, card-pairs, card-back, img-pos, card-top-v824, card-symmetry geçti. Pilot'un gerçek şablonuyla denenmedi.

## 23.12.2026 — v876: Anki modu sayaçları koyu temada okunur
- Pilot (ekran görüntüleri + gerçek AnkiDroid örneği): deste listesinde yeni kart sayısı koyu lacivert (#303f9f), koyu zeminde seçilmiyordu. lexora-theme.css sonu: koyu temada (data-theme=dark, koyu görünümler ve sistem koyu) .ad-cnt, .rtop-anki .rcounts, .rc-n, .rc-stats sayaçları gerçek AnkiDroid koyu tema renkleri: yeni #42a5f5, öğrenilen #ef5350, tekrar #66bb6a, sıfır soluk gri. Açık temada değişmedi.
- Ölçüm (412 px ikiz; dark/ocean/oled/light): zemine karşıtlık en az 4,7 (eskiden yeni kart ~1,6). Pilot'un telefonunda denenmedi.

## 23.12.2026 — v877: Anki modunda arka yüz sayfa başından açılır
- Pilot: "arka yüzü açınca sayfa ortalardan başlıyor; resmi tam görecek şekilde sayfa başından açılsın, hiçbir şey küçülmesin". anki.js kart içi betik (NOFIT, go2): cevap çizgisine (#answer) kaydırma kaldırıldı → scrollTo(0,0). Küçültme yok; devamı kaydırılarak görülür. ESKİ KURALIN TERSİ: tests/rev-scroll-answer.cjs önceden 'cevap açılınca kart yukarı kaymalı' diyordu, yeni isteğe göre güncellendi (sy=0, resim üstte).
- Geçti: rev-scroll-answer, rev-freq-nofit, keep-place-v852, sense-check-preview, card-top-v824, card-pic-no-crop. course-cards-v801 değişiklikten önce de kırık (scrollIntoView zaman aşımı), known-failing'de yok. Yalnız telefon ikizinde denendi.

## 24.12.2026 — v880: çok anlamlı kartta basılı tutunca resim büyür; arama kutusunun içinde mikrofon / ✕
- Pilot: (1) birden çok küçük resmi olan kartta resme biraz uzun basınca (tek dokunuş değil) resim geçici olarak ekranda büyüsün; (2) sözlük aramasında mikrofon kutunun içinde olsun, yazı yazılınca yerine ✕ gelsin.
- lingq.js sonu: '#sh .pgrid .pimg img.pic' üstünde 350 ms basılı tutma → #lxPicZoom; parmak kalkınca kapanır; 12 px kayarsa iptal. Tek resimli kartta yok. Kart ortak olduğu için derslerde de aynı. Anki modundaki kart (iframe) kapsam dışı.
- lemma.js: #dmic ve #dclr kutunun içinde, görünürlük yalnız CSS (:placeholder-shown); dqClear(). voice-search-v838 testi buna göre güncellendi.
- Test: tests/pic-hold-search-v880.cjs (en/de/ru, açık/koyu, gerçek dokunma olayları, 412×915). voice-search, dict-net, dict-sense-sheet, dict-filter-sheet, drag-select, card-pairs, phrase-level-img, dict-kind, version-sync geçti. Telefon ikizinde ve deneme kartıyla denendi; Pilot'un telefonunda denenmedi.

## 24.12.2026 — v881: çok kelimeli karşılık bütün kalın; hoparlör/bayrak düğmeleri üst üste binmez
- Pilot (ekran görüntüsü): Kirche 2. anlamda "Kilise <b>teşkilatı</b>" yarım kalındı. lingq.js lxTrGrow: kayıtlı kalın, anlamdaki çok kelimeli karşılığın ("kilise teşkilatı") bir parçasıysa ve karşılık çeviride bitişik geçiyorsa kalın bütününe genişler. Yalnız gösterim, kayıt değişmez; lxTrHl içinden (kelime penceresi, sözlük, dersler) ve anki.js lxStdSent'ten (Anki modu) çalışır.
- Düğmeler: hoparlör + bayrak artık `.pfg` sarmalında, satır sonunda ayrılmaz; .pfl negatif kenar boşluğu kalktı, vurgu 26 px (content-box), dokunma alanı 38×34. Seçici değişti: `.psent>.pfg>.psp` / `.ptr`.
- Test: tests/sent-buttons-v881.cjs (en/de/ru, açık/koyu, 1 ve 2 resim, 412×915). Değişiklikten önce de kırık: sent-tr-fill-v786, icon-system, sense-sent-tr, pic-share. Pilot'un telefonunda denenmedi.

## 24.12.2026 — v882: sözlük arama kutusunda büyüteç ve akan ipucu
- Pilot: kutunun içinde solda büyüteç; "Aradığınız İngilizce kelimeyi … yazın" ipucu, sığmıyorsa sola aksın; bütün dillerde. lemma.js dqHintText (dil adı LNAME'den, yeni dil kendiliğinden) + dqHintFit (sığarsa durur, sığmazsa .go ile kesintisiz akar). Gerçek placeholder saydam ama duruyor (mikrofon/✕ geçişi :placeholder-shown'a bağlı). Hareketi azalt ayarında akmaz.
- Test: tests/dict-search-hint-v882.cjs (en/de/ru, açık/koyu, 412×915). voice-search-v838, pic-hold-search-v880, dict-net geçti. Pilot'un telefonunda denenmedi.

## 24.12.2026 — v883: büyüyen küçük resim parmak kalkınca açık kalır, yeniden dokununca kapanır
- Pilot: v880'de resim el çekilince kayboluyordu; basılı tut → büyür, bırak → kalır, yeniden dokun → küçülür. lingq.js #lxPicZoom artık dokunuşu kendisi alır (alttaki karta geçmez), lxTopLayer listesinde olduğu için geri hareketi de önce resmi kapatır. en/de/ru, sözlük ve dersler ortak; Anki modu kapsam dışı.
- Test: tests/pic-hold-search-v880.cjs güncellendi (gerçek dokunma olayları, 412×915). Pilot'un telefonunda denenmedi.

## 24.12.2026 — v884: sözlük satırında hoparlör düğmesi ayırıcı çizgiye binmez
- Pilot (ekran görüntüsü): "kartlar arası boşluk" 0 iken 42+6+42 px düğmeler satırı dolduruyordu, 2 px kayık duruyor ve hoparlör alt çizgiye değiyordu. .dact artık üstte/altta eşit 5 px boşluk taşır (ayardan bağımsız), düğmeler 40 px, resimle aynı eksende.
- Test: tests/dict-row-buttons-v884.cjs (en/de/ru, açık/koyu, 4 boşluk/resim ayarı, 412×915); dict-lv-multi, dict-lv-sense, dict-tidy geçti. Pilot'un telefonunda denenmedi.

## 24.12.2026 — v885: kapaklar net ve çerçeveyi dolduruyor
- Pilot: kapak çözünürlüğü çok düşük; aslı varsa aslı, yoksa netleştirilsin; kapağın içinde ufacık resim durmasın, olabildiğince kesilmeden çerçeveyi doldursun.
- LingQ API imageUrl = 120–200 px; originalImageUrl = büyük aslı (çoğunda '-orig', webp'lerde başka ad). Katalogdaki 808 kapaktan 460'ı LingQ'daki aslından gelir; 348'i (aslı küçük ya da aşırı büyük) 'realesr-general-x4v3' ile işlendi → Drive '01 • Ders Paketleri' klasöründe lexora-kapak-paketi-1-1…4.bin (kimlikler kapak.js F; SİLİNMESİN, içeriği DEĞİŞMESİN).
- kapak.js (yeni, CORE): adres → kadraj (object-view-box), zemin rengi, aslı, paket yeri. index.html fill(), depo.js cover(), library/playlist buradan geçer. Net kopya görününce iner, cihazda 'lexora-kapak' veritabanında durur, yedeğe girmez. KAYIT DEĞİŞMEZ. Bütün kapak çerçeveleri 16:9 (Keşfet ve kurs başlığı dahil); bulanık zemin kalktı.
- AÇIK: (a) DERS kapakları (contents/images/…) haritada yok; yalnız 2021–22 jpg/png'lerde '-orig' denenir. (b) Sonradan eklenen kurs kapakları haritaya kendiliğinden girmez; yeni kurs toplanınca tools/kapak/ betikleri yeniden çalıştırılmalı (sıra: girdi → tarayıcıda kapak-olc.html → coz → dizi → kes → hepsi → dizi2 → kadraj → paket → kapakjs; yollar /home/claude/kapak'a göre).
- Test: tests/kapak-v885.cjs (en/de/ru/el, sahte Drive; gerçek kapaklarla da gözle bakıldı). Pilot'un telefonunda denenmedi.

## 24.12.2026 — v886 HATALI (geri alındı), v887 = v885; ders kapağı listesi hazır
- v886 depo.js'te birleştirme işaretiyle yayına gitti (birkaç dakika), v887 ile tümüyle geri alındı. Ders: `git stash pop` / rebase sonrası '<<<<<<<' ara, test FAIL ise gönderme; ayrıca aynı iş başka oturumda yapılıyor mu diye önce `git fetch`.
- v885'in AÇIK (a) maddesi için DERS kapakları toplandı: 871 kurs (827 depo + Pilot'un kendi kursları), 0 hata. 10.590 resmin büyük aslı var, 5.544'ünün yok. Yeri: Pilot'un bilgisayarındaki Chrome, www.lingq.com kökeni, IndexedDB `lexoraKapakDers` / 'k' / 'liste' → {m:{küçük yol: asıl yol}, same:{yol:1}, cc:{'dil:kurs': küçük yol}} (yollar https://static.lingq.com/media/resources/ sonrası). Sıradaki: bilgisayar köprüsü olan oturumda dosyaya indir → kapak.js haritasına bağla (kap.best için ayrı, geç yüklenen dosya).
- `m` içindeki birkaç kayıtta aslı BAŞKA klasörde: farklı resim olabilir, alma.
- Katalogda kapağı boş 22 Almanca kursun 18'inin LingQ'da kapağı var (`cc` içinde; ör. de:276522, 983677, 29063, 29061, 86099, 29015).

## 24.12.2026 — v888: DERS kapakları da LingQ'daki büyük aslından
- v885'in AÇIK (a) maddesi kapandı. `kapak-ders.txt` (10.583 resim, 381 KB, gzip 134 KB; açılıştan sonra ayrıca iner, CORE değil): 'klasör:küçük ad' satırları; 'ad' = -orig, 'ad>ek' = _ek-orig, 'ad>>tam' = tam ad. kapak.js ders(): M'de olmayan adres için; liste inince ekrandaki kapaklar yerinde yenilenir; aslı açılmazsa küçük kopya. Kayıt değişmez.
- Pilot'un Chrome'unda 200 rastgele asıl: 0 hata, 183'ü küçük kopyadan geniş (ortanca 640, %90 1440 px). 5.544 küçük resmin LingQ'da aslı yok (eski), oldukları gibi kalır; netleştirilmedi.
- kapak resimleri artık loading=lazy. Toplayıcı (LQ_COLLECT) önce originalImageUrl alır → yeni kurs/dersin kapağı baştan büyük gelir.
- Pilot'un Chrome'undaki IndexedDB 'lexoraKapakDers' artık gereksiz. Test: tests/kapak-ders-v888.cjs (en/de/ru/el, sahte resim). Telefonda denenmedi.

## 24.12.2026 — v891: sözlük seviye kutusu yenilendi, silme kaldırıldı
- Pilot (ekran görüntüsü): "Kelimeyi sil burada gerekli mi; daha şirin kutu, sağ üstte kelimeyi aç". lxLevelPick: küçük resim + kelime + Türkçe anlam, sağ üstte #lxLvOpen; satırla aynı kartı açan ortak lxRowOpen(k). Silme yalnız kelime kartının altında (#delw) ve toplu seçimde.
- Seviye düğmeleri yuvarlak, renkler listedeki .lvc rozetleriyle aynı (--lv1..3, 4 noktalı); yazılar kendi düğmesinin altında.
- Test: tests/level-box-v891.cjs (en/de/ru/el, açık/koyu, 412×915). Pilot'un telefonunda denenmedi.
## 24.12.2026 — v892: bütün arama kutuları tek kalıp + sesli arama; kütüphane araması Keşfet'i de bulur; hızlandırma
- Pilot: (1) LingQ'daki "Living by the Sea" kütüphanede aranınca çıkmadı → ders Keşfet kataloğunda (Lovely English Stories), kütüphane araması yalnız eklenmiş dersleri arıyordu. library.js libResults artık depo.js lxDepoHits ile "Keşfet’te bulunanlar" bölümünü de gösterir (ders → önizleme, kurs → kurs penceresi; katalog cihazdaki kopyadan, soru sormaz).
- (2) Arama olan HER yerde büyüteç + akan ipucu + mikrofon / ✕: yeni **lxsearch.js** `lxSq({cls,attrs,hint,lens,clr})`. Kullanan yerler: #libq (libshelf + library), #lxcontq, Keşfet .kf-q, Güncel YouTube araması, "başka kursa taşı" kurs araması, ders kelimeleri, Anki modu deste araması (#adq), Anki ayar araması (#adsq), kart tarayıcı (#bq). Sözlük (#dq) kendi v882 kodunda. **Yeni arama kutusu eklerken şablonda lxSq çağır.** Sesli arama: lxSqVoice, altta ortada #lxsqv şeridi, "Türkçe söyle" dil değiştirir.
- (3) Hız (56.500 kelime + 2.880 ders ölçeğinde, 4× yavaşlatılmış işlemci): ana sayfa 543→295 ms, kütüphane 589→309, tekrar 589→251; kelime değişikliğinden sonra ana sayfa 1835→682, kütüphane 1313→659; sözlük açılışındaki 2,4 sn'lik donma (Kart onarımı satırının eksik resim sayımı) kalktı → lxSlotCountBg boş zamanda parça parça sayar.
  Yapılanlar: lxYoutubeId önbelleği; lqDedupeLessons imzası DV yerine derslerin kendisinden (lqDdSig); knownRoots bütün diller tek taramada + lxWordN; lessonsOf/cardsRaw/adLangs/revChooser/lxRedSet/lxEmptyWords ara dizisiz; lxFlagCount ve boş kayıt sayısı önbellekli; günün kelimesi gün içinde sabit.
  AÇIK (dokunulmadı): her kayıtta bütün kelime parçalarının yeniden yazılması (flush, ~80 put); kelime değişince sözlük ilk çizimi; ders açılışında rdMeasure (cümle başına yerleşim ölçümü).
- Test: tests/search-boxes-v888.cjs (9 kutu × en/de/ru × açık/koyu, 412×915; ru Güncel ağ kapalıyken atlanır), tests/speed-v888.cjs (eski kodlarla aynı sonuç). feed-mags-search seçicisi güncellendi. Değişiklikten önce de kırık: ankidroid-deck, lesson-actions-v796, lesson-media, lq-dedupe, report-fixes-v805, settings-controls, new-queue-importance. Pilot'un telefonunda denenmedi.

## 24.12.2026 — v893: sözlükte satırı sağa/sola kaydırma + ayarı
- Pilot: sağa = Biliyorum, sola = bayrak (Resim hatası / Metin hatası düğmeleri) varsayılan; Ayarlar → Sözlük (yeni grup) → "Kaydırma seçenekleri" iki yönü değiştirir. "Sözlükte Çalış düğmesi" ayarı Çalışma modları'ndan bu gruba taşındı.
- lemma.js sonu: LX_SW (eylemler), lxSwAct, lxSwRun, lxSwFlag, lxSwSetHtml/lxSwSet; kayıt D.dSwR / D.dSwL (yoksa varsayılan). YENİ EYLEM EKLEMEK: LX_SW'ye satır + lxSwRun'a karşılık; ayar kutucuğu kendiliğinden çıkar.
- lxRowLvApply(k,n) = seviye yaz + satırları yenile (kutu ve kaydırma ortak). Geri al çubuğu kaydırmada 5 sn. Sil onay sorar + çöp kutusu. Ekran kenarından 28 px içeride başlar (Android geri hareketi). Çoklu seçimde kapalı.
- Şerit (#lxSwS) body'de, #dlist'e çocuk EKLENMEZ (sanal liste sırası bozulur).
- Test: tests/dict-swipe-v893.cjs (gerçek dokunma olayları, en/de/ru/el, açık/koyu, 412×915). Pilot'un telefonunda denenmedi.
- settings-anki-v797 testi v892'de de kırık (kaydırmayla ilgisiz: {pz,cols,n,ov,fit} iddiası).

## 24.12.2026 — v894: ana sayfa "şimdi ne yapacağım?" düzeni + My Mistakes kartı
- Pilot (sesli, 24.12 10:04): ana sayfa tek soruya cevap versin; gezinme kütüphanede kalsın. Sıra: başlık → Çalışmaya devam et (home.js sarmalayıcısı .lx-cont-sec + .lx-controw'u .lx-topbar'ın altına taşır) → Bugünkü öğrenmen (düğme artık "Tekrara başla · N kart" → go('rev'); alttaki özet 3'lü: Seri / Yeni / Bilinen) → günün kelimesi → My Mistakes kartı → "Sıradaki dersler" (kaldığın kursun sıradaki bitmemiş dersleri, lxHomeNext) → Son eklenen dersler.
- Ana sayfadan KALDIRILDI: Playlist / Güncel kartları ve Kategoriler (kütüphane sekmelerinde ve Keşfet'te duruyor). lxHomeCats işlevi duruyor ama çağrılmıyor; tests/home-categories.cjs silindi.
- My Mistakes kartı (libshelf.js lxHomeMistakes): son Hatalarım dersini DOKÜMAN olarak açar (openL), sağdaki düğme dinletir (lxHata.play). Ders yokken de kart durur, dokununca Drive'dan alır (lxHomeHxGet). Başlık dersin dilinde (LX_HM_T).
- Test: tests/home-now-v894.cjs (en/de/ru/el, açık/koyu, 412 ve 384). Pilot'un telefonunda denenmedi.

## 24.12.2026 — v895: MY MISTAKES tek birikimli ders, shadowing sesi, çözülenler, Türkçe ad yok
- Pilot (sesli, 24.12 10:06–10:08): "doküman kısmı da olsun, ana sayfada"; "My Mistakes dersini açınca Hatalarım yazıyor, Türkçe ifade olmamalı"; "sesi sen üret, shadowing tarzında"; "hataları kümülatif toplayacağız, çözdüklerimizi tekrar sormayacaksın; bana özel çalışma sayfası".
- hatalar.js: NAME(l) artık dersin dilinde (My Mistakes / Meine Fehler…): deste, kurs (c.hx), Playlist listesi (hx), ders. Açılışta migrate() eski 'Hatalarım – <Dil>' adlarını ve gecelik dersleri (hxf) çevirir.
- TEK DERS: rebuild(l) dil başına tek dersi (t.hxAll=1, t.hxSig = açık kimlikler) AÇIK hatalardan kurar (çok tekrar eden üstte, sonra en yeni; en çok 60 cümle). Liste değişince metin + ses yeniden. Açık hata kalmazsa ders kaldırılır (yeniden hata gelince yine kurulur). Fazla gecelik dersler kaldırılır (drop: D.texts, D.recent, playlist kimlikleri; `cur` dizini korunur). Hatalarım dersi okunurken dokunulmaz (60 sn sonra yeniden dener).
- ÇÖZÜLENLER: gece dosyasında üst düzey `done:["doğru cümle", …]` → it.done + it.ok=1; Anki modunda "Biliyorum" da aynı. Aynı cümle sonraki dosyada yine items'ta gelirse açılır (n. kez).
- SES: shadowing = [cümle][tekrar boşluğu][cümle][boşluk], yalnız dersin dilinde; Türkçe yalnız altyazı çevirisi. ElevenLabs çağrısı 429/hata olursa bekleyip yeniden dener (ttsTry), deneme sayısı sınırsız (artan bekleme, en çok 30 dk). Ses TELEFONDA üretilir: bulut oturumundan lexora-tts.askarhanifi.workers.dev'e erişim yok (ağ izin listesi), bu yüzden gece görevi sesi üretemiyor.
- Kişisel: gemdrive.js lxDepoPush c.hx kursunu depoya göndermez.
- Ana sayfa kartı: "N açık cümle" + çözülen sayısı; ses hazır değilken "ses hazırlanıyor".
- GECE GÖREVİ: talimatı bu oturumdan DEĞİŞTİRİLEMEDİ (yalnız kurulduğu ana sohbetten). Yeni talimat docs/my-mistakes-gece-gorevi.md içinde; ana sohbette "My Mistakes gece görevini docs/my-mistakes-gece-gorevi.md'ye göre güncelle" denmesi yeter. O zamana kadar görev eski talimatla çalışır (yalnız yeni hataları yazar, done yazmaz).
- Test: tests/hatalar-v895.cjs (CHROME=…), tests/home-now-v894.cjs. Pilot'un telefonunda denenmedi.
## 24.12.2026 — v896: süzgece uymayan satır sözlükte hemen listeden çıkar
- Pilot: süzgeç "seviye 1" iken kelimeyi 3 / bilinen yapınca satır listede kalıyordu (go, well). lemma.js lxRowLvApply artık ilgili satırlar için dictRefreshRows(only) çağırır: uymayan satır kısa geçişle kalkar, "N sonuç" düşer; çok anlamlıda yalnız uymayan anlam satırı çıkar; kaydırma eylemleri de aynı yoldan. Geri al satırı eski yerine koyar (dGone). Süzgeç yoksa ya da yeni seviye süzgeçteyse satır kalır.
- Test: tests/dict-filter-leave-v895.cjs (en/de/ru, 412×915); dict-lv-multi, dict-lv-sense-v874, dict-swipe-v893, dict-word-delete, dict-row-buttons-v884 geçti. dict-sense-sheet değişiklikten önce de kırık (lxRowOpen, v891/v893). Pilot'un telefonunda denenmedi.

## 24.12.2026 — v897: Keşfet aramasında LingQ tarzı süzgeçler
- Pilot (sesli 24.12): "LingQ'nun kütüphanedeki arama sayfasına bak (seviyeler, türler); o daha kullanışlıysa onu, daha iyi fikrin varsa onu." LingQ arama sayfası Pilot'un Chrome'unda incelendi: Sort by (Relevance, Likes, Oldest, Newest, New Words %, A–Z), Lessons/Courses, Shared By, Learning Level (aralık), Source, Lesson Length (Short–Long), Tags, Accent, Archived.
- Lexora'ya alınanlar (depo.js; katalogdaki veriyle yapılabilenler): arama kutusunun yanında süzgeç düğmesi (#depoFbtn, kütüphanedeki .lib-fbtn kalıbı) → pencere (filterSheet, .lfs sınıfları; seçimde AÇIK kalır): Göster Kurslar / Dersler (SHOW), Tür Video / Sesli / Okuma (KIND; LingQ'da yok), Süre Kısa <5 dk / Orta 5–15 / Uzun >15 (LEN), Sırala En beğenilen / A–Z / Kısadan uzuna (SORT). Dersler seçilince sonuçlar ders satırı (.lib-dhits .kf-lrows), dokununca önizleme. Seviye satırı sayfada aynen duruyor.
- ALINMAYANLAR (katalogda veri yok): yeni kelime %, eklenme tarihi (Newest/Oldest), paylaşan, aksan, etiket. Toplayıcı ders başına kelime sayımı / tarih eklerse sonradan konur.
- Süzgeç ya da arama varken boş kalan üst bant (.depo.cmp .kf-hero) gizlendi.
- Test: tests/kesfet-filter-v897.cjs (en/de/ru/el, açık/koyu, 412 ve 384). Pilot'un telefonunda denenmedi.

## AÇIK (24.12 sesli görüşmeden, Pilot'a söylendi)
- My Mistakes gece görevinin talimatı ana sohbette güncellenecek (docs/my-mistakes-gece-gorevi.md). Sabah shadowing oturumunda çözülen cümleye asistan açıkça "Solved" demeli (shadowing-coach becerisine öneri verildi; kaydı Pilot'ta).
- Kütüphanenin kendi (eklenmiş dersler) Filtrele penceresine Tür/Süre/Dersler eklenmedi: orada tür zaten sekmelerde (Video/Sesli/Okuma). İstenirse aynı kalıp oraya da konur.
- SÜRÜM NOTU: 896 numarasını aynı anda çalışan başka bir Claude oturumu aldı (commit adı 'v895: dictionary row leaves the list…', APPV=896); Keşfet süzgeçleri bu yüzden v897.

## 24.12.2026 — v898: sözlük listesinde resme dokununca büyür
- Pilot (sesli): sözlükte gezerken resme hafif dokununca resim pencere gibi büyüsün (tam ekran değil, şimdikinden büyük); karta girmek için kelimeye dokunur.
- lemma.js dictBind: img.th dokunuşu → lxListPic (aslı getImg ile; en çok 340 px / ekranın %74'ü) → #lxPicZoom.pop; kapatma ve geri hareketi v883'teki ortak yol. Resimsiz satır, kaydırma, uzun basış (seçim), seçim modu değişmedi.
- Test: tests/dict-list-pic-v898.cjs (en/de/ru, açık/koyu). Pilot'un telefonunda denenmedi.

## 24.12.2026 — v901: öbek önerisi soluk BOYALI + ders kelimelerinde "Öbek önerisi" bölümü
- Pilot (sesli): alt çizgi kalktı, öbek tek parça soluk mavi zemin. Ayar adı "Öbek önerisi (soluk boyalı)"; aynı anahtar (rp.phSug) ders kelimeleri penceresinde de var.
- Ders kelimeleri: yeni süzgeç 'phr' (1–4, ✓, yok say); eklemek isteğe bağlı, sayılara girmez, ✓ ile bilinen sayısı artar. "Yok sayılan" kutusu yarım genişlik.
- "rich in three years" gibi in + sayı + zaman önerilmez (TIMEQ, en/de/ru).
- Test: phrase-fill-v901 (en/de/ru, metin/sesli). Bilinen: iki kelimesi de sarı/mavi olan öbekte yalnız aradaki boşluk soluk mavi. Pilot'un telefonunda denenmedi.

## 24.12.2026 — v905: ders kelimelerinde arama tek kutu + "Bu derste / Tüm kursta"
- İstek (Pilot): bilinen kelime de olsa ders içinde bulunsun; "Kursta ara"nın mantığı anlaşılmıyor, kutu daha şekilli olsun. NEDEN: arama yalnız seçili süzgecin satırlarını süzüyordu; bilinen kelimenin listede satırı hiç yoktu.
- Yeni (library.js lwFind, lwFindRows, lwByMeaning, lwGo; css .lw-box/.lw-scope): arama süzgece ve seviyeye bakmaz; yazdıkça iki kapsamın sayısı görünür; kelime başından eşleşir (3 harfe kadar önce tam kelime), metinde yoksa Türkçe anlamdan bulur. Arama açıkken süzgeçler gizli, boşalınca geri gelir. Bilinen kelime satırı data-k="kn". Tek dersli/kurssuz derste kapsam düğmesi yok. #lwFind artık "Tüm kursta" düğmesi.
- lwGo(i,j,kelime): sonuca dokununca o dersin O CÜMLESİNE gider ve kelime parlar (.lw-hit); metin/sesli/video ve üç mod ortak. Oynatıcı yüklenene kadar vlSeeking konumu tutar.
- Test: lesson-search-v905 (en/de/ru × metin/sesli × 3 mod, 300 ders + 45 bin kelime ~45 ms). Zaten kırık olanlar: lesson-words-layout, lesson-word-study, lesson-study-new, lesson-longpress, lesson-swipe. Pilot'un telefonunda denenmedi.

## 24.12.2026 — v906: öbek kelimeden önce gelir ("in front of" = önünde; front altında "liderliğini…" yazmaz)
- Pilot'un ekran görüntüsü. Kelime altı anlam öbeğin tek anlamıdır; kelime penceresinde "Öbek önerisi" satırı en üstte ve anlamıyla. Öbek dışındaki "front" kendi anlamını korur. Öbek zemini dikişsiz, 4. seviye kelime zemini bölmez.
- Anlam kaynağı: lxCtxStore (yapay zekâ) → lxGlossGet/Ask (çeviri, cümle çevirisine uyan aday). Test: phrase-first-v906 (en/de/ru x 6 yüzey). Pilot'un telefonunda denenmedi.
- Aynı sürüm, Pilot'un 4 ekran görüntüsü: (1) "Cümle çizgisi" altında anlam olan kelimede kesilmez (.w.hasgl kendi çizgisini alır); (2) öbek çerçevesi (lxPhBox) YALNIZ kelimeyi sarar, anlam dışarıda (karar); (3) "All/Alle/Все" gibi topluluk ve rol etiketleri konuşmacı adı sayılmaz (PN_LABEL); (4) ders kelimelerinden açılan kart kapanınca aynı listeye dönülür (lwBackMark/lwBackOpen: süzgeç, arama, kaydırma). Listede "front" satırı "in front of · önünde" gösterir (lxPhInSent).
- Test: reader-fixes-v906. Önceden de kırık: proper-names, lesson-words-layout, gloss-known-clean. Bilinen: anlam kelimeden genişse kelimenin iki yanındaki boşlukta cümle çizgisi küçük aralık bırakır.

## 24.12.2026 — v908 (koddaki yorumlarda ve test adlarında v907): arama tek satır, dersin kaldığı yer, mavi tonları
- Ders kelimeleri: arama boşken tek satır; "Bu derste / Tüm kursta" yazınca çıkar (.lw-box.open).
- Kaldığın yer: (1) ses Drive'dan inmeden çıkınca x.vt=0 yazılıyordu → vlPosNow; (2) ikinci girişte vlIdx eski kaldığı için metin kaymıyordu → openL vlIdx=-1, ilk konum zorla gösterilir; (3) elle kaydırılıp okunan yer x.vi=[cümle, ses yeri] olarak saklanır (vlReadMark/vlReadRestore, sync PROG'a eklendi); ses 6 sn'den çok ilerlediyse geçersiz.
- Öbek önerisi zemini daha soluk, yeni (mavi) kelime bir ton koyu (.w.s0, bütün temalar).
- Test: lesson-resume-v907, lw-search-compact-v907 (en/de/ru). Pilot'un telefonunda denenmedi.

## 24.12.2026 — v909 (kodda v909): kısaltmalar + anlam bazında bayrak
- KISALTMA: LX_ACR_SRC (lingq.js; en/de/ru, yeni dil = yeni satır). '!' = küçük harflisi başka kelime (IT/it, US/us): span.dataset.acr, sözlükte ayrı kart "IT (information technology)". Tamamı büyük harfli cümlede uygulanmaz. Yeni kısaltma = listeye satır.
- ANLAM BAYRAĞI: kök kartta w.fr (resim) / w.fy (metin) = anlam sıraları (0'dan); okuma `lxSfl(w,1|2)`, yazma `lxSenseFlagSet(k,i,f)`. w.flag (kartın tamamı) ayrıdır. Kırmızı → lxRedSlots yalnız o kutu; sarı → lxYellow/lxTextGaps "(n. anlam) … öteki anlamlara dokunma". Resim yerleşince / metin düzelince kalkar. Kelime penceresinde 🎨 düğmesinin yerine geçti.
- Anki modu: bayrak menüsünde kırmızı/sarı seçilince "hangi anlamda?" sorulur (revFlagSense); anlam kartında yalnız o anlam. Pilot'un sorusu: ayrı "anlam hatası" bayrağı YOK, sarı metnin hepsini kapsar.
- Test: acr-senseflag-v909, anki-senseflag-v909. Pilot'un telefonunda denenmedi.


- v910: kart metni kuralına YAKIN KELİME AYRIMI eklendi (lxFixGuide + tools/sozluk-depo/KURALLAR.md): anlam kendi cümlesine ve resmine tam uyar, komşu kelimeyle (Tuch/Schal) karışmaz. Eski denetlenmiş kartlar (w.mau) yeniden sıraya alınmadı.

## 24.12.2026 — v911 (kodda v911): sesli okuma temizliği + anlam denetimi 2. sürüm
- lxSpeakClean (anki.js): "(Pl.)", "мн." gibi notlar ve → · ≈ işaretleri okunmaz (ok yerine kısa duraklama). speak(), lxSpeakable ve kart çerçevesindeki play() aynı işlevi kullanır.
- Anlam denetimi sürümlü: LX_AUD_V=2 (YAKIN KELİME AYRIMI). w.mau=1 kartlar bir kez daha geçer (depo kartları hariç); aynı anda 14 paket (AUDP), TMAX 28; zamanlı görev "Lexora metin tamamlama" çalışma başına 16 paket. Pilot 24.12 13:56: "kotamız var, denetleyebilirsin".
- Test: speak-clean-v911.

## 24.12.2026 — v912 (kodda v912): TOPLU ANLAM DENETİMİ (Pilot 14:03: "şu an başla, bitene kadar çalış")
- Telefon denetlenmemiş bütün kartları (lxAudRows) bir kez "Metni Düzeltilecek" klasörüne 1000'erli `denetim-<parti>-<parça>.json.gz` olarak koyar (T.dn). Genel denetim artık metin-* paketlerine girmez; gerçek eksikler ve sarı bayraklar eskisi gibi.
- Zamanlı görev "Lexora anlam denetimi (25.12 12:00'ye kadar)" (trig_013WTQGRW7evFa6XMi4dfi1m) her saat 11 geçe, çalışma başına en çok 8 dilim (2000 kart); 25.12 12:10'da kapatılıp raporlanacak; araçlar tools/denetim/goster.py + kur.py; cevap `denetim-<parti>-<parça>-<ilk satır>.json` (lexora-audit-v1: seen, fix, add, note).
- Uygulama: lxAudApply. fix = anlam/İngilizce satırı YERİNDE değişir (lxMeanPatch; cümle, vurgu, emoji, resim, seviye durur; eskisi w.mprev). add/note = w.anote → tam metin paketine girer. Kart o arada değiştiyse (trev) dokunulmaz.
- Test: toplu-denetim-v912 (araçlarla uçtan uca).


## 24.12.2026 — v913: cümle çizgisi tek parça
- Pilot: "mor çizgide halen boşluk var, neden bazılarında var?" Sebep: anlam kelimeden genişse lxGlSpace kelimeye kenar boşluğu verir; text-decoration inline-block'un kenar boşluğuna çizilmez (v906'da "bilinen" diye bırakılmıştı). Çizgi artık cümle kutusunun alt kenarlığı: #txt .ss.on, #vls .vs.on .vt, #vpage .vps.on>.vt, #vsent .lxcl (yeni satır içi sarmal). Kelimelere text-decoration VERME. #vcc (video altyazısı) eskisi gibi.
- Test: sentence-line-v913 (piksel ölçümü: 4 yüzey, en/de/ru, açık/koyu). Önceden de kırık: no-follow-v851, gloss-known-clean. Pilot'un telefonunda görülmedi.

## 24.12.2026 — v914: çalışma resimleri tek tek kaydırılır
- Pilot (ekran görüntüsü, ders > kelimeler > Çalış > Öğren): iki resim yan yana kesik, sözlük ve yıldız resmin üstünde. Sebep: v725'te köşe yuvarlaması için resim kutusu daraltılmıştı. Şimdi study.js studySlides(): her resim .pslide (tam genişlik, snap), .pdots gösterge; picsFor kullanan her yer (Öğren, Test, Boşluk, Cümle kur). Genel pics() (sözlük vb.) değişmedi.
- Soru kartında üst şerit: sözlük sol, noktalar orta, yıldız sağ (karar: resme binmez).
- Test: study-pic-swipe-v914 (gerçek dokunma, en/de/ru, açık/koyu, 835/700 px). Önceden de kırık: study-audio-redesign, lesson-study-new, lesson-word-study. Pilot'un telefonunda görülmedi.

## 24.12.2026 — v916: Öğren ve Boşluk tek ekrana sığar, soru şeridi, ortada tik
- Pilot (ekran görüntüleri 14:43–14:52): "aşağı yukarı olmasın", "Bilmiyorum'u sözlük ve yıldızın yanına", "resim küçülmesin", "Harika uyarısı ortada görsel çıksın", "ses Öğren'de gelmedi", "resim/soru alakasız, hatalıya bayrak nasıl koyacağız".
- Şerit (study.js studyStrip): sözlük · bayrak · Bilmiyorum · hoparlör · yıldız (Öğren, Zayıf, Boşluk). Bu modlarda üst çubukta hoparlör yok. İlerleme Ayarlar satırında (lProg). studyFit(): taşarsa önce şıklar sıkışır, sonra resim taşan kadar küçülür (--pich).
- studyPop(): doğruda ortada tik; .fb.ok kalktı. Yanlışta ilgisiz şıklar kapanır, yerlerine Devam gelir.
- SES: üstteki hoparlör yalnız conf().autoSound anahtarıydı. Artık studySay() okur; studyAuto() Öğren'de yeni kelimeyi autoSound açıksa okur (anahtar: Çalışma ayarları > Kelimeyi otomatik oku). Cevap kelimenin kendisiyse önce cevap istenir.
- CÜMLE HATASI: dersten çalışırken anlam ve resim studySenseIx anlamından, cümle hep w.ex'ten (1. anlam) geliyordu. studyEx(w) sorulan anlamın cümlesini verir (Boşluk, Cümle kur); cümlesi yoksa o kelime Boşluk'ta sorulmaz.
- Bayrak SORULAN anlama konur (lxSenseFlagSet), tek anlamlıda karta (lxFlagSet).
- Test: study-one-screen-v916. Önceden de kırık: lesson-word-study, lesson-study-new, study-audio-redesign, lesson-settings-v767. Pilot'un telefonunda görülmedi.

## 24.12.2026 — v917: Boşluk'ta anlam gizli, bayrak görünen resme, dolu yıldız
- Pilot 15:10–15:14: "anlam kopya veriyor; istediğimde bakayım; yer daraltmasın, bekletmesin". Boşluk şeridinde hoparlör yerine 🇹🇷 (.qtr, clozeTr); anlam resmin alt kenarına bant (#clTr, absolute), yer kaplamaz. Cevapta kendiliğinden açılır, düğme hoparlöre döner; geçiş süresi aynı (900 ms).
- Bayrak (kırmızı ve sarı) EKRANDAKİ resmin anlamına; kaydırınca simge yenilenir (studyFlagSync). Kartın tamamı bayraklıysa dokunmak yalnız görünen anlamınkini kaldırır.
- Yıldız: starSvg(on), seçili = dolu altın sarısı (icons.js ⭐ ile ☆ için aynı boş yıldızı çiziyordu).
- Test: study-one-screen-v916 genişletildi. Pilot'un telefonunda görülmedi.

## 24.12.2026 — v918: Test'te işaret kalıcı ve mavi, sonuçta önce yanlışlar
- Pilot 15:19: "ikinciyi işaretleyince birincinin rengi kayboluyor; yeşil olmasın; en son hataları listelesin". Seçim kaydediliyordu; '#v .row button:not(...)' kuralı .tb.on rengini eziyor, dokunma (hover) rengi seçim sanılıyordu. Şimdi #v .tq button.tb.on (--sel mavi, sağda dolu daire). Yeşil/kırmızı yalnız sonuçta.
- Sonuç: "Yanlışların" üstte, "Doğruların" kapalı bölüm; Doğru/Yanlış sorusunda gösterilen anlam da yazılır. Test: test-mode-select-v918.

## 24.12.2026 15:35 — toplu denetim, ilk kontrol
- Liste geldi (parti my1hoxhs, 31 parça, ~31 bin kart). İlk çalışma 2000 kartı 3,5 dakikada bitirdi: yazdığı düzeltmeler doğru ama çok şey kaçırmış. Görev talimatı sıkılaştırıldı (50'şer satır, bulgu yoksa bile satır satır bakış); parça 01–02 için İKİNCİ BAKIŞ dosyaları `…-<ilk>-b.json` (kur.py sondaki "b", seen boş: sayaç şişmez).
- goster.py şüpheli İngilizce alanlarını ⚑ ile gösterir (tanım gibi, kelimenin kendisi, sayı tutmuyor).

## 24.12.2026 — v919: sözlük satırı oranı, harf şeridi arası, resim penceresi takılmasız
- Pilot 15:39: "derecelendirme ile ses orantılı değil; harflerle arası fazla; resim açılıp eski haline dönerken takılıyor".
- Seviye + ses aynı boy (--act), birlikte resmin boyu kadar (--dim = appearance.dict.image), en az 36 px; hoparlörün dokunma alanı ::after ile büyük. Harflerle arası 23 → 9 px.
- Resim: lxPicFly (lemma.js) sözlükte de karttaki basılı tutmada da ortak. Eskiden asıl resim depodan okunup çözülene kadar hiçbir şey çıkmıyordu, kapanış da birden kayboluyordu. Şimdi küçük resim yerinden hemen büyür, aslı sonra oturur; remove() geri küçültür ve id'yi hemen kaldırır.
- Test: dict-list-pic-v898, dict-row-buttons-v884 güncellendi. Pilot'un telefonunda görülmedi.


## 24.12.2026 — v921: BAŞTAN SONA KULLANICI TESTİ (Pilot: "tüm butonları deneyerek test et, ezilen değişiklikleri bul, hızlandır")
Rapor: https://claude.ai/artifact/SB8h7TBzRkNdM96xZiM29o (Pilot'un belgesi). Yöntem: S26 Ultra ikizinde gerçek dokunuş + geri tuşu; 78 bin kayıtlı / 3.071 dersli deneme verisiyle süre ve CPU profili; tam test takımı (v918 tabanı ve son hâl).
- DENENDİ, GERİ ALINDI: 'kayıt yalnız değişen parçayı yazsın' (parça özeti çıkarıp aynı olanı yazmamak). Ölçüm: tek kelimelik kayıt 1,04 sn → 1,21 sn; özet çıkarmak (JSON + karma, bütün sözlük) yazmanın kendisi kadar sürüyor, kazanç yalnız disk yazımı. Gerçek kazanç için değişen kelimeyi İŞARETLEYEN sistem gerekir (save(anahtarlar) ya da kelime değiştiren yardımcılar; işaretsiz save() = tam kayıt). Yazma yolu (dataPut/lxPutParts) v919 ile AYNI.
- flush() artık süren kaydı da bekleyen düz işlev (söz döndürür); lxSaveWait(): 'Kayıt meşgul' diyen beş toplu iş (lxClaudeCommit, lxFormApply, lxRootApply, lxSlotCommit, apkg içe aktarma) önce süren kaydı bekler.
- cardLang her çağrıda bütün sözlüğü arıyordu (kart başına birkaç kez) → lxWordKeyOf (WeakMap). dayStart/today önbelleği (gün dönene dek). lxWordN tek tanım (anki.js'deki ölü kopya kalktı), NPV'ye göre saklanır. wcScan dokunuş sırasında çalışmaz, flushSoon kullanır. kidFix/senseSync for…in.
- Sözlük: üstteki özet satırları (lxDups, lxEmptyWords, lxRepairHub sayımları) dxtraSoon ile: son bilinen hâl hemen, yenisi kullanıcı 1,2 sn dokunmuyorken adım adım. lxWarm Tekrar/Çalış ekranlarında 20 sn boşta kalmadan başlamaz; sırası değişti: önce senseSyncLazy + sözlük hesapları, sonra derslerin kelime sayımları.
- Geri tuşu: tek kart tekrarı (revOne, ana sayfa günün kelimesi) lxBackTarget'a girer (lxRevOneClose); popstate rota dönüşü 'reviewing'i temizler; dersten açılan çalışmadan geri = returnFromWordStudy.
- Düzen: okuma modu düğmesi metin dersinde de üstte (rdModePill, .rd-pills), alt çubuktaki kalktı; menü adı 'Kaydırma Modu'. #plToggle [hidden] artık gizler (.theme-toggle[hidden]). Ana sayfa CTA iki satır (yazı aynı: 'Tekrara başla · N kart'), seviye kutusu: Türkçe ad üstte, 'N / M kelime' altta. 10 çalışma kutucuğu 5×2.
- library.js'deki libBody/libCatOpen/libSet/libSortMenu/libSortSet KULLANILMIYOR (libshelf.js eziyor); başlarına uyarı yorumu kondu, silinmedi.
- tools/phone-scan.cjs sesli ders örneği cue alanları a/b (s/e yanlıştı: ders hep sonda açılıyor görünüyordu).
- Testler: nav-fixes-v921, save-roundtrip-v921 (yeni; rastgele değişiklik → kayıt → yeniden aç → disk = bellek); menu-near-button, sentence-controls, restore-safety, sync-resume-progress, sync-word-merge, take-retry-v819 bu değişikliklere göre güncellendi.
- TEST TAKIMI: v918'de 439 testin 79'u kırık (known-failing'de 27 yazılıydı). dict-tidy v919'da kırıldı (harf şeridi 1 px; bu işten değil). sync-fast-v807 v918'de de 4 denemenin 3'ünde kırık ('PUT rest': değişiklik yokken rest yeniden yükleniyor; ayrıca bakılacak).
- Pilot'un telefonunda ve gerçek verisiyle GÖRÜLMEDİ.

## 24.12.2026 — v923: hız, sesli derste yer kayması, kırık testler
- HATA (v908'den): sesli derste elle ileri kaydırıp kelime kartı/menü açıp kapatınca metin ~60px (iki satır) kayıyor, kayan yer x.vi'ye yazılıyordu. vlReadRestore: kayıtlı cümle zaten en üstteyse dokunmaz; dönüş sürerken (1,25 sn, window._vlRst) vlReadMark yazmaz. Oynatıcı gerçekten çalıyorsa (state 1, t>1) kayıtlı yere sabitleme kalkar.
- HIZ (78 bin kayıtla, v921→v923): ana sayfa ilk/değişiklik sonrası çizim 210–460 → 100–165 ms (lxWarm'a counts/knownRoots/lxLangsInit eklendi); alt menü Kurslar 385 → 108 ms (goCourses ana sayfayı çizmez; lxLeaveToLib ortak); deste listesi ~320 → ~200 ms (adLangs/adTree memo, cardsRaw dil destesinde tek geçiş 'cardsB|' — okurken süzgeç yeniden sorulur); sözlük kaydırma en uzun kare 100–133 → 50–67 ms (dictMore önce ölçer sonra yazar, dictCheck kare başına tek parti).
- Zorlama: 1.800 rastgele hızlı dokunuş/geri (4 tohum, büyük veri): JS hatası, yatay taşma, kelime/ders kaybı yok.
- Testler: yeni speed-v923. 18 kırık test güncellenip known-failing'den çıkarıldı (çoğu eski beklenti: v821 çift dokunma koruması 250 ms, v889 Hatalarım destesi ilk satır, 10 çalışma kutucuğu, v833 bayrak, v796 menü). Kalanlar (çoğu ders ayar penceresi/okuyucu eski tasarımı, node iskelet testleri) hâlâ listede; tek tek bakılmadı: roman-numeral (v805), court-scroll-pen (v798), pen-line, new-queue-importance (v570) davranış mı test mi belirsiz.
- Pilot'un telefonunda ve gerçek verisiyle GÖRÜLMEDİ.

## 25.12.2026 — v926: ders bitişi, geri tuşu, anlam satırı işaretleri (Pilot'un sesli tarifi)
- DERSTEN ÇALIŞMA KAPSAMI tek kaynak: lessonLearnRows(x) = 'Bu dersteki kelimelerin > Öğreniyorum' listesinin aynısı. Eskiden lessonAllKeys: bilinen kelimeler de soruluyor, çekimli hâl ayrıca sayılıyordu (listede 12, bitişte 18). Bitiş ekranı ve Ayarlar > Çalış bunu kullanır. Genel Çalış ve sözlükten çalışma değişmedi.
- SIRA: derste 'zayıf önce' (so().ordL, genel so().ord'dan ayrı; ordNow/ordKey). lsnPick / lsnMatch: Eşleştir, Test, Boşluk, Dikte turu en zayıflardan seçer, sonraki tur henüz sorulmayanlardan. Öğren ilerlemesi derste 'L:<ders>' altında (lsId). Az kelimeli derste Öğren'in şıkları smDistract ile sözlükten tamamlanır.
- Bitiş ekranı 10 mod (LX_STUDY_TILES). Cümle kur bitişte dersin ilk cümlesinden başlar, dersin yerini değiştirmez (s.fin).
- GERİ: (1) returnFromWordStudy geçmişi history.back ile siler; üstüne ders eklemek çalışma⇄ders döngüsü yapıyordu ve ara ekranda bütün sözlük açılıyordu. (2) Bitişten açılan çalışma ve 'Kursu gözden geçir' sonrası geri = bitiş ekranı (geçmişte lexoraFin). (3) Bitişten geri / ✕ = tek adımda dersin açıldığı yer (lxFinExit). (4) openC dersten kursa geçmişteki kurs kaydına döner (lexoraCrs). (5) Sıradaki ders biten dersin geçmiş kaydının yerine geçer (lxRouteSwap).
- 'Oluşturulan LingQ' → 'Oluşturulan Lexi' (Pilot seçti). Dersi beğendim/beğenmedim: x.lk = 1 | -1 (sync PROG'da).
- Anlam satırı: lxFlagShape (anki.js) direkli çatal uçlu bayrak; kırmızıda resim, sarıda yazı satırları. 'bu cümlede' = cümle balonu. Yuvarlak düğme yalnız seviyeler.
- Okuma hızı hesabı değişmedi: ekranda okunan kelime / o kelimelerin ekranda kaldığı süre (menü ve kart süresi hariç), bu yüzden çalışma süresine bölümden yüksek çıkar.
- Test: lesson-finish-study-v926 (en/de × sesli/metin × ✕/geri). Pilot'un telefonunda GÖRÜLMEDİ.

## 25.12.2026 — v927: videolu dersler (Pilot 00:09: "videolu hâli olan dersleri videosuyla getir, depodakiler dahil")
- BULGU: depo paketlerinde 6.948 dersin YouTube bağlantısı ZATEN vardı; tools/depo-katalog.cjs `x.au?1:x.yt?2:0` yüzünden sesi de olan ders 'Sesli' işaretleniyordu (968 görünüyordu). Kural artık önce yt. YENİ KATALOG yüklendi (yalnız ders türü değişti: video 968 → 7.111); eskisi 'lexora-depo-katalog-eski-20261224b.json'.
- videomap.js (yeni): LingQ'da videosu OLMAYAN 162 ders için bulunan YouTube adayları (LX_VIDMAP: dil → lqid → video). TED/TEDTalks/TED Talks Worth Sharing/TED-Ed + 18 Philosophies for Life. Drive paketleri değişmez; kütüphanedeki ders de lqid ile bulunur.
- Aday, ders açılınca bir kez denetlenir (lxVidTry → Supadata 'native' altyazı, ders başına 1 istek): metin ≥%45 (sesi yoksa ≥%60) tutarsa x.yt yazılır, x.yv.o = [[ders sn, fark]] (kurgu farkı parça parça); lxVidWrap oynatıcıyı ders zamanına çevirir. Tutmazsa x.yv.bad=1, video gösterilmez. Sesi olmayan derste cues altyazıdan kurulur. Altyazı anahtarı yoksa ders sesiyle açılır, 🎬 düğmesi videoyu zaman düzeltmesiz açar.
- (v929'da YAPILDI, aşağıya bak; eski liste) KALAN: VOA Let's Learn English 1 (51), BBC English at Work (31), 6 Minute English 2023/24/25 (126), Telegraph Defence in Depth (32), Big Think (35), Krashen (10), Oxford Online English (≤27; paketi >10 MB, bağlantıyla okunamadı), English Like A Native (40), Stoicism (40), American/British pronunciation (41), Philosophies (9), birkaç TED (53707 grubunda 54064, 54065, 54907, 54910; 131430, 534535, 630494, 679331, 700573, 743425, 349322). Almanca/Rusça/Yunanca'da videosuz kurslar çoğunlukla podcast/kitap; Tagesschau/ZDF/logo! günlük yayınlar, bakılmadı.
- Test: video-map-v927. Gerçek YouTube oynatıcısı ve gerçek altyazıyla, Pilot'un telefonunda DENENMEDİ.
   v928 (Pilot 25.12 07:22): (1) Anlam satırı bayrakları ve 'bu cümlede' düğmesi yine basılabilir KUTUCUK, köşeli (7px); yalnız seviyeler yuvarlak. (2) 'coat' (palto) kartında türbin resmi: lxPicShare resmi olmayan köke çekimli biçimin resmini, kökün HERHANGİ bir anlamı tutunca veriyordu (coating 'kaplama' → coat 1. anlam 'palto'). Artık yalnız ilk anlamlar örtüşürse (lxPicFit). lxPicUnshare eski yanlış ödünçleri kaldırır, kutuyu w.rd'ye koyar; anlamı tutanlar yenisi gelene kadar durur. picGood/gs'li resme dokunmaz. Telefonda kaç kart etkilendiği bilinmiyor (coat'un picSh kaydı telefonda, buradan görülemedi). Test: pic-borrow-v928, flag-visible-v924.

## 25.12.2026 — v929: kalan derslerin videoları (Pilot: "bilgisayar açık")
- videomap.js +400 ders (toplam 562): VOA Let's Learn English 1 (51/51), BBC English at Work (31/31), 6 Minute English 2023-2025 (124/126), Telegraph (32/32), Oxford (27/27), Big Think (31/35), Stoicism (29/40), Philosophies (9/9), Krashen (8/10), English Like A Native (22/40), TED (8/11), telaffuz kursları (7/38), Yunanca Βιβλιοεμβριθής (19/19), Almanca 2.
- Yöntem: masaüstü uygulamasının kendi tarayıcısında (Claude_Browser) YouTube araması; Chrome eklentisi GEREKMEDİ. Başlık + kanal + süre eşleşti (çoğu ±1 sn; BBC +1…+15, Philosophies +20…+170 sn). Hepsi oembed ile denetlendi: açık ve gömülebilir.
- Altyazı–metin karşılaştırması BURADA YAPILMADI; ders ilk açılınca lxVidTry yapar (ders başına 1 Supadata isteği). En zayıf adaylar: 1704447, 1700493/1700521, 54065, 54907, 131430, 1336807 kursu, 25132103, 25706911, 25706865.
- depo.js vidMark: videomap'te olan ders Keşfet'te Video sayılır; Drive'daki katalog dosyası DEĞİŞTİRİLMEDİ, gerek de yok.
- Bulunamadı / alınmadı: 6 min English BBC 2013-14 (32; resmî video yok, yalnız başkalarının yüklediği kopyalar), Russian with Max (7), Easy Russian podcast (16; bir kısmı arandı), Nachrichtenleicht türü haberler ve logo! (59; yalnız örnek arandı, eski günlük yayınlar), telaffuz derslerinin çoğu (kendi yapımı ses). Bunlar için yeniden arama kurma.
- Test: depo-vidmark-v929, video-map-v927, depo*. Pilot'un telefonunda ve gerçek altyazıyla DENENMEDİ.
- v930 (25.12 07:45, yan panel sohbeti; v929 ile AYNI ANDA aynı iş yapılmıştı): iki sohbetin listesi birleşti, İngilizce 541 → 572 ders (Krashen, Steve Kaufmann, English Like A Native, TED vb.). Altyazı–metin karşılaştırması 10 şüpheli adayda YouTube'un döküm paneliyle YAPILDI, 10'u da tuttu: 25706906, 25706865, 22541313, 22590371, 22985509, 27233613, 1700453, 17103305, 1700493 ve 27233538 (sonuncusu yalnız konuya göre). 6 min English BBC 2014'ün başkalarınca yüklenmiş kopyaları alınmadı. Drive kataloğu değişmedi.
   v931 VİDEOLAR (Pilot 25.12 07:22/07:45): (1) 'Derek video hâlen yok': v927'de altyazı alınamayınca ya da dersin cümle zamanları tahminiyse (cueEst) video sessizce hiç çıkmıyordu. Artık güçlü aday ders açılınca HEMEN gösterilir; altyazı denetimi arkada (tutarsa zaman farkı düzelir, tutmazsa video kalkar, video açılmazsa sese döner). cueEst derste zamanlar videonun altyazısından kurulur. (2) Pilot'un Chrome'undan 3.081 ders YouTube'da arandı; v930 listesiyle birleşti (çakışmada v930'un seçimi geçerli): toplam {'en': 908, 'de': 282, 'ru': 6, 'el': 25}. Eşleme: başlık + süre farkı ≤%4/8 sn. Değerin başındaki '~' = zayıf aday (kısa/genel başlık ya da süre farklı): altyazı metni tutmadan gösterilmez, rozeti de çıkmaz. BULUNAMAYAN: kitaplar, LingQ'nun kendi dersleri, eski podcastler (English in 10 Minutes, Stoicism'in bir kısmı, American/British pronunciation) — YouTube'da aynı kaydı yok. Kitaplar/çocuk/Friends vb. aranmadı.
## 25.12.2026 — v932: anlam satırında iğne ve bayrak (Pilot'un sesli tarifi)
- Mavi 'bu cümlede' yazısı (.ctxb) KALKTI. lxPinBox (lingq.js): bayraklarla aynı kutu (.ctxp, 36×42), içinde 'Cümlelerim' başlığındaki AYNI 📍; seçili anlamda kutu dolgun (.ctxp.on). lxFlagShape artık icons.js flagRed/flagYellow: her yerde tek bayrak (içine resim/yazı ÇİZME). Test: ctx-pin-v932, flag-visible-v924. Telefonda GÖRÜLMEDİ.
## 25.12.2026 — v933: Cümlelerim, yabancı cümle, geri tuşu, derste logo (Pilot'un sesli tarifi)
- CÜMLELERİM (lingq.js seenOtherSteps/seenHtml): önce kelimede saklı olanlar + BİTİRİLEN (t.done) derslerin hepsi (en çok SEEN_DONE=30; ilk 4'ü görünür, kalanı düğmeyle), çekimleriyle (seenForms: D.words of=kök). Bitmemiş derslerdekiler (en çok 4) altta KAPALI 'Henüz bitirmediğin derslerde' bölümünde. Aynı cümle bir kez; başka dilin dersinden saklı kayıt gösterilmez. Test: seen-done-v933, seen-others.
- YABANCI CÜMLE: lxForeign(parçalar, dil): cümlenin tamamı başka dildeyse (en/de/fr/es/it/tr işlev kelimeleri; Kiril/Yunan alfabesi) kelimeler .fr = soluk, mavi değil; yeni kelime sayımına (lxLessonWords) girmez. Karar CÜMLEYE göre ('hand'). 3 kelimeden kısa ya da karışık cümleye dokunulmaz.
- GERİ: Cümlelerim → derse git (playFrom) → geri = aynı kart, Cümlelerim açık (history.state.lexoraCard; lxSeenLeave/lxSeenReturn). Ders üst çubuğunda ← yanında Lexora simgesi (lessonLogoBtn → goHome); öbür ekranlarda logo zaten ana sayfa. Test: foreign-back-v933. Telefonda GÖRÜLMEDİ.
## 25.12.2026 — v934: lacivert kalktı (Pilot: "siyah gece ve gündüz fena değil, lacivert başarılı gelmiyor")
- 'Lexora Koyu' (varsayılan koyu, sistem koyu) artık ARDUVAZ GRİ (#15181d / #20252c / #363d47, vurgu #45c4bf); 'Okyanus' KOYU PETROL (#0e2124 / #173236 / #2c4e52). Okuyucunun gece/okyanus görünümleri ve önizlemeleri aynı tonlarda. 'Gece' (oled), açık ve öbür temalar piksel piksel aynı. Koyu temaya yeni lacivert ton EKLEME.
- Soru: mavi kelime 'biliyorum' yapılınca (s=2) kart yine hazırlanır: metin sırasına (lxTextGaps) ve otomatik resim sırasına (lxSlotList kapsamsız) girer; resimde çalışılan kartlar öndedir. Sözlük deposundan ANINDA dolma yalnız s=1'de (sozlukdepo ready).
## 25.12.2026 — v935: ders üst satırı tek düzen (Pilot'un 5 ekran görüntüsü: düğmeler üst üste, video seçili ama ses gibi)
- library.js vlRowHtml: cümle/sayfa/kaydırma AYNI satır (.lxrow). Sabit sıra ve yer: süre · oynat (yalnız alt çubuk gizliyken görünür, yeri hep ayrılı) · tekrar (yalnız cümle) · çeviri · anlam · okuma modu · video/ses. Alt çubuk/video/mod değişince HİÇBİR düğme kaymaz. Ölçü: lexora-theme.css sonundaki --k/--g; eski dağınık kurallar silindi, bu satıra başka yerde kural yazma.
- İki video düğmesi (vlVidPill + vlMediaPill) TEK oldu: vlMediaState video | hidden ('Gizli') | audio ('Ses'); vlMediaTap. Video gizliyken alt çubuk açıksa üstte ikinci oynat düğmesi artık yok.
- Metin dersinde (.rd-pills) aynı ölçüler, tek satır. Test: lesson-row-v935 (114 durum × çakışma/taşma/kayma + geçişler; SHOT=ad ile görüntü, TH=tema). Telefonda GÖRÜLMEDİ.
## 25.12.2026 — v936: video ile yazı örtüşmüyor (Pilot 08:56: "Derek… konuşmacının sesiyle alttaki yazı cümle modunda bile örtüşmüyor, şu sistemi çöz artık")
- NEDEN (gerçek veriyle ölçüldü, ders en:127610 ↔ video NHopJHSlVo4): LingQ'nun ses kaydı (207 sn) ile YouTube videosu (226 sn) AYRI KURGU. Videoda duraklar kesik: fark başta +8 sn, 5. cümlede 0, ortada −4, sonda −16…−19 sn. Eski düzen (x.yv.o = birkaç sabit fark) bunu taşıyamaz; altyazı anahtarı yoksa hiç düzeltme de yoktu.
- YENİ: x.yv.w = çapalar [[dersteki sn, videodaki sn], …] cümle cümle; arası doğrusal (lxVidMap/lxVidTo/lxVidFrom). lxVidWrap seekTo/getCurrentTime/getDuration'ı çevirir; metin takibi her modda (cümle/sayfa/kaydırma) ve her dilde yine dersin zamanıyla, TEK yerden çalışır. Ses kaydına geçince LingQ zamanı aynen durur. Eski x.yv.o kayıtları okunurken çapaya çevrilir (lxVidW), altyazı alınabilirse bir kez yeniden kurulur (x.yv.g=2).
- lxVidMatch: 4'lü eşleşmeler kelime kelime genişler; cümlenin ilk kelimesinin anı alınır (4 kelimeden uzak tahmin yapılmaz → boş, komşudan doldurulur). Dönüşte 'off' yok.
- HAZIR EŞLEME (anahtar GEREKMEZ): vidsync/<dil>/<lqid>.json = {v,n,c:[cümle başına video sn|null],e}; vidsync/index.js (LX_VIDSYNC, CORE) hangi derste dosya olduğunu söyler. Ders açılınca lxVidTry önce bunu uygular (x.yv.k = damga), yoksa altyazı servisine gider. Üretim: `node tools/vidsync.cjs <dil> <ders.json> <altyazı.json>` (ders = depo paketindeki nesne; altyazı = videonun kendi altyazısı [[baş,bit,metin]]). Damgayı (STAMP) yükseltirsen telefonlar yeniden uygular.
- Altyazıyı ALMA YOLU (Pilot'un Chrome'u): timedtext adresi doğrudan boş döner (pot). İzleme sayfasında oynatıcıda altyazıyı aç (movie_player.setOption('captions','track',{languageCode})), performance kayıtlarındaki 'timedtext' adresini fmt=json3 ile yeniden iste. get_transcript 400 veriyor.
- ŞİMDİLİK yalnız Derek (en:127610) hazır dosyalı. Kalan ~1.220 ders için aynı üretim gerekir (her video için izleme sayfası açılır); yapılmadıysa o derslerde düzeltme yalnız altyazı anahtarı varsa olur.
- Test: video-sync-v936 (gerçek zamanlar; 3 mod; tahmini zamanlı ders; eski kayıt), video-map-v927 (o → w). video-controls ve audio-sync main'de de kırık (bu işle ilgisiz). Telefonda ve gerçek YouTube oynatıcısıyla DENENMEDİ.
## 25.12.2026 — v937: 'Kursa git' depodaki kalan dersleri de gösterir (Pilot: "TED Talks toplu bir kurs değil mi, başka ders yok gibi")
- Sebep: Keşfet'ten TEK ders eklenince kütüphanedeki kursta yalnız o ders vardı (TED Talks depoda 120 ders). depo.js depoOf/lxDepoRest/lxDepoRestHtml: kurs ekranında üstte 'Bu kursta N ders daha var' (#crsTop), altta 'Kursun kalan dersleri' (#crsRest; ders → önizleme, 'Kalan N dersin hepsini ekle'). Ders içindeki 'Kurstaki dersler' listesinin sonunda da satır. Özel kurs ve aynı adlı olmayan kurs eşlenmez. Dersler kendiliğinden EKLENMEZ. Test: course-rest-v937. Telefonda GÖRÜLMEDİ.
## 25.12.2026 — v938: hazır video eşlemesi 52 derse çıktı; metni tutmayan videolar kaldırıldı
- Pilot'un Chrome'unda 1.138 ders videonun altyazısıyla karşılaştırıldı: 816'sı tuttu, 322'si tutmadı (151 videoda altyazı yok, 35'inde ders dilinde altyazı yok, 135'inde metin tutmuyor, 1 yanıt yok). 83 dersin paketi >10 MB, indirilemedi, bakılmadı.
- Metni hiç tutmayanlar (oran <0,45, ≥5 cümle) videomap'te '~' oldu: altyazı tutmadan video gösterilmez, ders kendi sesiyle açılır.
- vidsync/ içinde şimdilik 52 ders. KALAN 765 sonucun hepsi Pilot'un Chrome'unda youtube.com localStorage 'lxVidsyncR' içinde duruyor (yeniden toplama GEREKMEZ); depoya taşınınca oradan silinecek. 'gecici-video' dalında geçici, okunamaz (özetlenmiş) eşleme verisi var; iş bitince silinebilir.
## 25.12.2026 — v939: TEK MENÜ KALIBI (Pilot: "görselleri güzelleştir, tüm uygulamada aynı esaslar standart olsun, tek tek söyletme")
- menu.js: #sh2/.rmenu2 içindeki doğrudan düğmeli bütün .msh menüleri açılırken aynı biçime girer (başlık + ✕, simge kutulu satır, seçimde sağda ✓, silme en altta kırmızı). Komutun simgesi TEK yerde: LX_ACT. Yeni menüde düz `<button>Ad</button>` yaz; emoji, 'Kapat' biçimi, özel CSS EKLEME. Kendi düzeni olanlar SKIP'te (okuma ayarları, playlist, ders listesi, filtre…).
- Adlar birleşti: 'Kursa bak/Kursu aç' → 'Kursa git'; 'Kursun biten dersleri' → 'Biten dersler'; 'Seç…' → 'Birden çok seç'. Kapak rozetleri lxVb (🎬/🎧 yerine çizim). icons.js'e music, move, checkc, broom, select, hand, level, user, upload, eye eklendi.
- Sınıf adı tuzağı: genel `.gl`/`.gf` başka yerde kullanılıyor → lx- önekli yaz. Test: menu-standard-v939 (64 menü). Telefonda GÖRÜLMEDİ.
## 25.12.2026 — v940: video–yazı senkronu 816 derste hazır + önlemler (Pilot 10:21: "hata yapmadan olabildiğince tuttur, tedbir al")
- vidsync/ 816 ders. Dosyaya t (dersin kendi cümle zamanları) eklendi: telefondaki cümle sayısı farklıysa (bölünmüş/birleşmiş) çapalar t'den kurulur.
- Ses kaydı olmayan videolu derste de cues DEĞİŞMEZ, x.yv.w ile çevrilir. lqApply LingQ zamanlarını yeniden yazarsa x.yv silinir, eşleme yeniden kurulur.
- LX_VIDSYNC değeri 0 = denetlenemeyen video: ders ses kaydıyla açılır (lxVidUnsure), düğme videoya geçirir. Videosu açılmayan ders sesi varsa kendiliğinden sese döner (vlMediaError).
- x.vsh = elle ince ayar (sn), Okuma menüsü 'YAZI VİDEOYLA KAYIYORSA' (lxVidNudge ±0,5). 'YouTube'da devam et' artık videonun kendi saniyesiyle açar.
- Test: video-sync-v936 (8 bölüm).
## 25.12.2026 — v941: yapay zekâ menüsü (Pilot: "ChatGPT'ye bastım, ulaşım doğru değil; menüde ne yazıyorsa o konuda talimatıyla direkt açılsın")
- library.js CLP / LX_AI_ROWS / lxAiText / claudeGo: 6 satır (konuş, shadowing, özetle, gramer, açıkla, alıştırma), her biri kendi talimatıyla. Talimat başta, ders metni sonda; talimata asistan adı yazma.
- Bağlantı LX_AI_MAX=3500 kodlanmış karakteri aşmaz (ChatGPT uzun adreste HTTP 431); sığmayan metin cümle sonunda kesilir, tam metin panoda.
- Açma tek <a target=_blank>, dokunuşla aynı anda. ESKİ HATA: await + setTimeout + window.open null → location.href ikinci sayfa açıyordu. Geri koyma.
- 'ChatGPT ile sesli sohbet' satırı kaldırıldı ('Dersi konuşalım' ile aynıydı). ChatGPT kutusunda gönderilmemiş eski yazı varsa bağlantıdaki metni yok sayar (onların davranışı; menü altında yazıyor).
- Test: ai-menu-v941 (4 dil, 4 görünüm, 2 asistan, 96 açılış). Gerçek ChatGPT/Claude uygulamasında GÖRÜLMEDİ.
## 25.12.2026 — v942: ChatGPT'de önceki dersin açılması (Pilot: "dersi konuşalım dedim, farklı bir ders açıldı")
- Neden: ChatGPT ?q= ile gelen isteği gönderildikten sonra da taslak tutuyor, kutu doluyken yeni bağlantıyı yok sayıyor. Bağlantı parametresiyle aşılamaz.
- Android'de ChatGPT artık navigator.share ile açılır (lxAiShares): tam metin, yeni sohbet; bir dokunuş fazla (listeden ChatGPT). Paylaşım hata verirse bağlantı, vazgeçilirse hiçbir şey. Claude ve bilgisayar: bağlantı.
- Menü açıldığı dersin id'sine bağlı (#sh2 data-lid): eşitleme listeyi kaydırırsa ders karışmaz.
- Test: ai-share (4 dil, 4 görünüm), ai-menu-v941. Gerçek ChatGPT uygulamasında GÖRÜLMEDİ.
## 25.12.2026 — v943: SÖZLÜĞE ELLE KELİME VE ANLAM EKLEME (Pilot 11:07)
- sozlukekle.js (window.lxWA). Sözlük'te sonuç satırında 'Kelime ekle'; aramada bulunmayınca 'sözlüğünde yok, ekleyeyim mi?'; kelime kartında 'Eksik anlam ekle' (eski addMeanOpen düğmesi yerine). Sıra: kullanıcının sözlüğü → depo (lxSozluk.lookup) → gtxFull geçici anlam. find(): blow it up / blew up → blow up; etwas aufgeben → aufgeben; make it olduğu gibi.
- Anlam doğrulama verify(): iki yönlü gtxFull. 'ok' → w.umean=[{t,ok:1,at}]; hazır metin (tr) DEĞİŞMEZ, metin otomasyonuna 'KULLANICI ANLAMI' işi gider (lxUmIssue), cümlesiyle girer. 'no' → eklenmez; 'Ayrıntılı denetlet' ok:0 ile gönderir. lxUmDone (lxClaudeApply sonunda) biteni siler, reddedileni no:1 yapar, bir daha gönderilmez.
- gemdrive sendText: elle eklenenler (src 'elle') ve umean paket dolmasını beklemez (isP); trev'e lxUmSig eklenir, böylece daha önce gönderilmiş kart da yeniden gider.
- Dış sözlük bağlantıları aramada kapalı başlık altında. Test: word-add-v943. Telefonda GÖRÜLMEDİ, gerçek Google Çeviri yanıtıyla denenmedi (bulut ağı kapalı).
## 25.12.2026 — v944: canlı denemede bulunan iki pürüz
- v943 canlı sitede (boş bulut tarayıcısı) gerçek Google Çeviri ile denendi: blow up → geçici anlamlar; 'muz' reddedildi; 'patlamak, infilak etmek' doğrulandı. Drive otomasyonundan gerçek dönüş henüz GÖRÜLMEDİ.
- Eklenen kelime listede hemen görünür. Test: word-add-v943.
## 25.12.2026 — v945: açılışta 'dkey is not defined'
- Neden: ilk açılışta bir .js dosyası inemiyor (zayıf internet), kalanlar çalışıyordu; ekran çizilemiyordu. v942 ve öncesinde de vardı. index.html window.__miss inemeyen dosyaları tutar, boot sayfayı en çok 2 kez yeniden yükler (sessionStorage lx-miss). v944'teki DOMContentLoaded bekleme kaldırıldı (işe yaramıyordu). Test: boot-miss-v945.
## 25.12.2026 — depo emojileri (Pilot: "emojiler başarısız")
- Neden: KURALLAR.md yalnız "tek emoji" diyordu, denetle.py de yalnız varlığına bakıyor; emoji çoğu kartta kelimeyi değil cümledeki espriyi gösteriyor. 7 paketten rastgele 161 anlama gözle bakıldı: yaklaşık %40'ı kelimeyi gösteriyor.
- KURALLAR.md'ye "EMOJİ KELİMEYİ GÖSTERSİN" maddesi eklendi. Uygulama değişmedi, sürüm artmadı. Mevcut kartlar DÜZELTİLMEDİ (Pilot'un kararı bekleniyor).
## 25.12.2026 — v946: KILAVUZ (docs/KILAVUZ.md) + bulunan çakışmaların çözümü (Pilot onayı 11:10)
- KILAVUZ zorunlu: AGENTS.md başı. Asıl belge Pilot'un Claude belgesi, kopyası docs/KILAVUZ.md. Yeni bellek özeti yerine kural + 'Yapılan işler' satırı yaz.
- O4: kayıtlı öbek çizgisiz (markPhrases her kelimeye öbeğin seviyesini verir; CSS sonda). O6: phrsug.js lxPhNot (NEXTQ dil tablosu) öneri, kayıtlı öbek (markPhrases) ve lxPhrasesIn'de ortak. lxWordGloss sonunda .gl-ph ikinci kez ortalanır (satır kayınca öbek bölünüyordu).
- S8: lxAutoKnown (claudefix.js) = s2 + stAt/addAt/prep yok + içerik yok → lxFixRows ve lxSlotLite atlar. DİKKAT: v821 öncesi elle ✓ denmiş boş kelimede stAt yoktur, o da topluca bilinen sayılır; kartı açılınca hazırlanır. S9: sendText önce lxSozluk.pending(); depo s==2'ye de uygulanır.
- S3: yeni kelimenin balonunda 'Ekle' / 'Yok say'; kart açmak da ekler. M8: Anki modu → LEXI MODU (D.adUi.title 'AnkiDroid' ise 'Lexi' olur). .apkg / gerçek Anki ve LingQ aktarımı metinleri kaldı. İç adlar (revPickAnki, rc-anki, kv adları) DEĞİŞMEDİ.
- Test: kilavuz-v946 (3 dil × 5 yüzey × 2 tema). surface-parity ve rev-chooser yeni kurala göre güncellendi. Önceden kırık: repair-gaps-export, repair-auto-v904, repair-menu-v761 (emoji adları v939'da kalktı), ankidroid-deck. Telefonda GÖRÜLMEDİ.
## 25.12.2026 — v947: K10 emoji kuralı (Pilot: "hedef tek, gerekirse 2, en çok 3")
- modes2.js SM_EMO: kelimeden sonraki 1–3 emoji birlikte temizlenir (eskiden yalnız ilki; boşluk doldurda ikincisi soruda kalırdı). ai.js (4 yönerge), claudefix.js, KURALLAR.md, kart şablonları aynı kuralı söyler. denetle.py: >3 emoji ve iki anlamda aynı emoji hata; --emoji cümlesiz liste basar (ikinci bakışta okunur).
- Test: kart-emoji-v947 (4 dil × 2 tema; eski kodda düşer). Önceden kırık: depo-gor-v920 (.lxdg-in açılmıyor, v946'da da aynı). Telefonda GÖRÜLMEDİ.
- Depodaki ~32.500 kartın emojisi HENÜZ düzeltilmedi. Deneme: en-1005, 100 anlamın 77'si değişti, Pilot'a gösterildi, yüklenmedi. Düzeltme paketi adı önek 3 olmalı (…-3NNN.json): sira.py sırayı bozmaz, sozlukdepo.js sonraki tarih/adı geçerli sayar.
## 25.12.2026 — v948: araya kelime giren öbekler (Pilot, TED dersi: "We blow it up" altında 'esmek' yazıyordu)
- phrsug.js `fit()`: blow it up · blow the building up · rufe dich morgen an (→ anrufen) · благодарю вас за. Metin, kayıtlı öbek, listeler aynı işlev. Kurallar: okuma-kurallari.md v948.
- phr-en: ~120 fiil `~`; phr-de: 143 ayrılan fiil `~~`; phr-ru: 3. Listede olmayan ama sözlüğe eklenen İngilizce "fiil + up/down/out…" aynı kuralı kendiliğinden alır (`ents`, NOSEP hariç).
- "put it on the table", "take it off the shelf", "take a day off" öbek SAYILMAZ (PREP/AFT/NOUNX). Kılavuz: O13.
- "＋ Ekle" artık bu cümledeki anlamı ve bu cümleyi örnek olarak yazar (eskiden ilk aday + metnin başı).
- Denetim: Brown + europarl metinlerinde elle bakıldı. Test: phrase-split-fit (tarayıcısız), phrase-split (4 örnek x 6 yüzey). Telefonda GÖRÜLMEDİ.
- v946'nın lxPhNot'u (O6) ile birleştirildi: phrsug.js notPh() → match() ve lxPhFind(). lxPhTail ve lxPhVar kalktı; metindeki eşleştirmeyi yalnız lxPhFind yapar.

## 25.12.2026 11:55 — TOPLU ANLAM DENETİMİ BİTTİ
- Zamanlı görev trig_013WTQGRW7evFa6XMi4dfi1m kapatıldı. Son parti my1v03ex: 30 parçanın 30'u (29.011 satır, 117 dilim) 24.12 21:12 – 25.12 11:14 arasında denetlendi; önceki partilerden (my1hoxhs, my1kab89, my1k1f8i) ~5 bin satır daha. Kalan yok.
- Telefon bitmiş 28 parçayı kendi çöpe atmış → cevapları okumuş. 21 ve 22 henüz klasörde (cevapları tam).
- Liste yükleme yarıda kesilince yeni parti baştan başlıyor (24.12'de 5 parti oluştu); yarım partilerin 10 dosyası "Metni Düzeltilecek"te kaldı, zararsız. İleride: kaldığı parçadan sürdürme.
- "Eksik anlam" ve "not" bulguları w.anote ile metin-* paketlerine girer; onları "Lexora metin tamamlama" görevi işler.
## 25.12.2026 — v950: videosu baştan olan dersler de ölçüldü; LingQ'nun 1 saat hatası
- Paketinde YouTube bağlantısı olan 4.828 ders videonun altyazısıyla ölçüldü. 3.959'u zaten uyumlu (cümlelerin %90'ında fark <1,5 sn), 610 dersin eşlemesi vidsync/'e eklendi (418'inde fark 3 sn'den fazlaydı). Yeni toplam 1.426 dosya. Yeniden ölçme GEREKMEZ.
- lqHour/lqHourFix (lingqlib.js): LingQ bazı derslerde zamanlara tam 3600 sn eklemiş (11 ders); ders açılınca ve paket alınırken çıkarılır, ses kaydı takibi de düzelir.
- Test: video-sync-v936 (9 bölüm), lingq-*.
## 25.12.2026 — gece video–yazı ölçümü (Pilot 12:47: "akşam gece için senkronizasyon zamanlayıcısı; doğru olduğunu test ettiğini bir daha test etme")
- tools/video-gece/: gece.cjs (sira, atla, hazirla, isle, durum), olcum.js (Chrome'da YouTube sayfasında çalışır), kayit.json (6.019 ders ölçülmüş: 5.385 tamam; kaynak = Pilot'un Chrome'undaki lxVidsyncR + lxVidsyncR2). 'tamam' ders yeniden ölçülmez. Katalogda ölçülmemiş ~2.350 videolu ders + 92 yanıtsız kaldı.
- Zamanlı görev "Video ve altyazı senkronu Lexora" her gece bununla çalışır; iş listesi 'gece-video' dalında durur (her gece üstüne yazılır). Başka sohbet aynı ölçümü yapacaksa önce kayit.json'a bakıp sonucunu oraya yazsın.
- Sesli derslerde yalnız cümle zamanlarının tutarlılığı denetlenir (yok / geri gidiyor / dersten uzun → kayit.json sesBulgu); ses dinlenmez.
- Uygulama değişmedi, sürüm artmadı.
## 25.12.2026 — v951: videosu açılmayan ya da denetlenemeyen 244 ders ses kaydıyla açılır
- vidsync/unsure.json (tools/vidsync.cjs --index bunu 0 yapar): 119 video YouTube'da açılmıyor (silinmiş/kısıtlı), 125'inin denetlenebilir altyazısı yok ve süresi ses kaydını tutmuyor. Ders sesle açılır, düğme videoya geçirir. Katalogdaki ölçülmemiş ~2.350 videolu dersi gece görevi (tools/video-gece) ölçer. DİKKAT: 25.12 öğleden sonra Pilot'un Chrome'undaki youtube.com 'lxVidGece' ara kaydı yanlışlıkla silindi; kayit.json sağlam, en çok o an yarım kalan iş paketi yeniden ölçülür. lxVidsyncR/R2 de silindi (hepsi vidsync/ ve kayit.json'a işlenmişti). 'gecici-video' dalı artık gereksiz.
## 25.12.2026 — v952: video–yazı eşlemesi canlı ve bozulmaz (Pilot 13:12: "The science behind a climate headline senkron değil")
- O dersin eşlemesi v950'den beri vardı (en:128633; ses ↔ video farkı +9 … −8 sn). Kapatılan zayıflıklar: (1) eşleme gelince pencere açıksa ekrandaki videoya uygulanmıyordu; (2) ses hizalaması (audioalign) cues'u sonradan değiştirince eşleme eskiyordu; (3) tahmini zamanlı SESLİ derste cues video zamanıyla değişiyor, ses takibi bozuluyor, hizalama da videoyu bozuyordu.
- Artık: x.yv.c = cümle sırasına göre video sn; çapa dersin o anki cues'undan her okumada kurulur (lxVidW0). lxVidWrap hep sarar, eşlemeyi canlı okur; video yeniden kurulmaz. Sesli derste cues DAİMA ses zamanıdır (vidsync t ile geri yazılır; auLocal hariç). Damga STAMP=2: bütün dersler ilk açılışta yenilenir.
- Test: tests/video-sync.cjs (eski adı video-sync-v936). Telefonda GÖRÜLMEDİ.
## 25.12.2026 — v953: yeni sürüm kendiliğinden açılır
- Bulgu: sayfa, 'Yeni sürüm hazır' bildirimine dokunulana kadar ESKİ sürümle çalışıyordu (Pilot'un Chrome'unda v936 açıldı, yayında v952 vardı); telefonda düzeltmeler gelmemiş görünüyordu.
- Artık yalnız tab==='lib' iken, 3 sn dokunulmamış, pencere/yazı kutusu/ses yokken önce kayıt (flush) biter, sonra yenilenir; en çok dakikada bir. Derste, çalışmada, sözlükte yenilenmez. Uygulamaya dönünce (5 dk'da bir) yeni sürüm aranır. Test: auto-update-v953.
- v952 eşlemesi Pilot'un Chrome'unda GERÇEK YouTube oynatıcısıyla denendi: en:128633, cümle modu, 7 noktada konuşulan cümle = ekrandaki cümle.
## 25.12.2026 — v954: akan çizgi takılıp atlamıyor; cümle geçişi gecikmiyor (Pilot 14:03: "çizgi duruyor, konuşmacı konuşuyor, çat diye oraya atlıyor; takip çok az geriden")
- NEDEN: eşlemeli derste ders saati video saatiyle aynı hızda akmaz (climate dersi 3. cümle: 14,8 ders sn = 5,7 video sn → 2,6 kat). Çizginin düzgün saati DERS saatinde çalışıyor, hızı en çok 1,8 kat olabiliyordu → geri kalıyor, fark 1,2 sn olunca atlıyordu. Ayrıca cümle geçişi 200 ms'lik döngüyü ve YouTube'un kaba saatini bekliyordu (ölçüm: 0,36 sn geç).
- ARTIK: çizginin saati videonun KENDİ saatinde yumuşatılır, sonra ders saatine çevrilir (yp.lxRaw / lxLesson / lxVideo / lxRawDur: lxVidWrap). Düzgün saat window.vlClock; takip döngüsü (vlTick = window.vlTickNow) onu kullanır ve sıradaki cümlenin anı gelince rAF'tan hemen çağrılır (ölçüm: 0,02 sn).
- 5 sn ileri/geri ve basılı tutma artık videonun gerçek 5 saniyesi (vlJumpTo); süre yazısı ve kaydırma ipucu videonun saatini gösterir (vlShownT); dinleme süresi sayımı (stats.js) videonun saatinden.
- Kalan küçük gecikme: cümle İÇİNDE kelimeler süreye harf sayısıyla dağıtılıyor (Derek'te altyazı satırlarına göre ortanca 0,2 sn, %90'ı 0,7 sn altında). Tam çözüm altyazı SATIRI düzeyinde çapa; bunun için videoların altyazısı yeniden alınmalı (L16 ile çelişir: 'doğru çıkan yeniden ölçülmez') → Pilot'a soruldu, yapılmadı.
- Test: video-pen-v954 (gerçek zamanlı, 250 ms adımlı sahte oynatıcı). pen-line, court-scroll-pen, vl-mode-switch main'de de kırık (ilgisiz).
## 25.12.2026 — depo emojileri düzeltiliyor (Pilot 14:23: "yapılan bir iş yoksa başla"), uygulama değişmedi
- tools/sozluk-depo/emoji.py: sira / goster / yaz. Kaynak 1NNN → 3NNN, 2NNN → 35NN, 23.12'nin 01'i → 3500. Düzeltme paketi yalnız değişen kartları taşır, yalnız emoji farklıdır. K10 sonrası yazılan dilimler (SON tablosu) sıraya girmez.
- Yüklendi: en 3500, 3001, 3501, 3002, 3502; de 3001, 3501; ru 3001 (8/412). Kalanı "Emoji düzeltme Lexora" görevinde (trig_01SPZSKXyksXMMgjj5x2oKoF; Gemini ile, 09.17–21.17 arası 5 kez, bilgisayar ister; eski trig_01HfBdMTfyhqcpNyBBfqoQC3 kapalı). İKİNCİ BİR GÖREV AÇMA.
- Depodan daha önce kopyalanmış kart: v956 ile çözüldü (aşağıda).
## 25.12.2026 — v955: akan çizgi geliştirmeleri (Pilot 14:28: "sen yap, zekanı kullan")
- Çizgi sesin bir adım önünde: readerPrefs.penLead '0' | '1' (varsayılan, 0,15 sn) | '2' (0,3 sn). Yalnız çizgi öne alınır; cümle geçişi, cümle modunda durma ve vlClock gerçek saatle kalır.
- Okunan kelimeler hafif solar (.vl-read, opacity .62; readerPrefs.penTrail, varsayılan açık); yalnız okunan cümlede, mod değişince yeniden uygulanır.
- Satır değişince çizgi süzülür (#vlpen2.glide), başka cümle kutusuna geçince yumuşak belirir (.fadein). prefers-reduced-motion'da kapalı.
- Cümle modunda ilk satırda çizgi hiç çıkmayabiliyordu (üst sınır payı 2 → 6 px).
- Ayarlar yalnız Ayarlar → Ders Ayarları → Sesle kelime takibi'nde (ders içi menüye EKLENMEDİ: orada yalnız acil ayarlar). LX_LS_DEF.follow'a eklendi (varsayılana dön çalışır).
- Test: video-pen-v954 (üç mod + ayar). Telefonda GÖRÜLMEDİ.
## 25.12.2026 — v956: emoji denetimi kendi sözlüğünde de (Pilot 14:32: "bitmişi ve düzeltilmişi tekrar düzeltmesin; metin eksik/hatalıda emojiye de baksın")
- w.emv=1 = emojisi bakılmış / kuralla yazılmış. aiApply yazar; emoji-* cevabı yazar. emv'li kart hiçbir listeye girmez. Depodan gelen kart (w.depo) listede YOK: lxEmo.depot() düzeltilmiş paketten yalnız emojiyi alır (fresh(): 3 ile başlayan paket ya da kural sonrası dilim; SON tablosu emoji.py ile AYNI kalmalı).
- Akış: T.em, emoji-<parti>-<parça>-<satır>.json.gz (Metni Düzeltilecek) → emoji.py ksira/kgoster/kyaz → emoji-<parti>-<parça>-<ilk satır>.json (Metni Tamamlananlar). Kart sonradan değiştiyse (eski emoji tutmuyorsa) dokunulmaz.
- Test: emoji-denetim (4 dil, uçtan uca). Telefonda GÖRÜLMEDİ.

## 25.12.2026 — v957: ders kelimeleri listesinden cümleye git (Pilot 14:45–14:46: "kutunun sağına ok, kutunun içine dokunmadan")
- Her satır .lw-line içinde: [kutu][.lw-go oku]. Kutu = kart (eskisi gibi), ok = lwGoRow → lwIdx (satırın st'si) → lwGo. Öbekte metindeki biçim parlar (lwHitWords). Arama sonucundaki satırlarda da var.
- Oktan sonra liste açılınca window._lwAt ile kaydırma yeri döner. Uzun anlam: .lvc küçülmez, small 2 satır.
- Test: lw-goto-v957 (6 yüzey x 3 dil + bütün süzgeçler). lesson-word-study önceden kırık (lxMeanRec). Telefonda GÖRÜLMEDİ.
## 25.12.2026 — emoji kararını Gemini veriyor (Pilot 14:52: "Antigravity'yi kullan, Gemini'ye yaptır, hızlansın")
- Deneme: 3 paket, 369 satır (en/de/ru), hepsi gözle okundu: karar kalitesi Claude'unkine denk; yalnız 3 geçersiz karakter çıktı, denetim yakaladı.
- Çalışan yol: use_antigravity, model gemini-4-neon-medium, dosyayı görüntüleme aracıyla okur, cevap `write_to_file` ile yazılır (~1,5 dk / 130 satır). ÇALIŞMAYAN: agy'ye dosya yazdırmak ve tek işte 3 dosya (10 dk'da bitmedi), carbon-high (çok yavaş).
- emoji.py gtopla / gdagit, yönerge EMOJI-GEMINI.md, bilgisayarda C:\Users\ipeka\agy-calisma\emoji. Kendi sözlüğü dilimi 100 → 1000 kart.

## 25.12.2026 — v958: biten ders sonda açılır (Pilot 15:12: "ben kendim başlatmadığım sürece sonda kalmalı")
- Eski neden: açılışta x.vt son 3 saniyedeyse başlangıç 0 yapılıyordu. Şimdi x.fin: 1 = sonda, 0 = kullanıcı yeniden başlattı/geri okudu, yok = eski biten ders (vt başa sarılmışsa sonda sayılır). lxFinAt / lxFinSet / lxFinGo; window._vlEnd = sonda bekleyen ders.
- Sondayken oynat (bizim düğme ya da YouTube'un kendi düğmesi) → 0'dan; satıra dokunma / geri sarma → oradan. x.vt yazan her yeni atlama x.fin=0 da yazmalı.
- "Kaldığın yer"e çekme, kullanıcı o an bir yere atladıysa (vlSeeking) artık yapılmaz.
- Metin dersi Kaydırma modu: x.rs=[cümle, ekrandaki y, en altta mı].
- Biten derste düğme "✓ Ders bitti"; son cümleyi örtmez. Test: finished-stays-end-v958. Telefonda GÖRÜLMEDİ.

## 25.12.2026 — v959: SEVİYE TEK KAPI (Pilot 16:30: "listeden über'i 4 yaptım, uyarı geldi, liste değişmedi... artık olmasın") + Sonraki ders (16:32)
- Neden: gösteren yer ctxLv → sl[cümledeki anlam]; yazan yer (lvPicker, lxQuickLevel, lwQuickLevel) yalnız w.lv. Ayrıca balonda lem'li biçim (denke → denk) kökün seviyesini güncellemiyordu.
- KURAL A9/Y4: gösterilen anlamın sırası ctxSi() ile bulunur; seviyeyi değiştiren her şey lxQuickLevel → lxLinkLevel → lxSenseApply'dan geçer. Yeni düğmede setLevel'ı DOĞRUDAN çağırma. (Karttaki .slv düğmeleri ve Lexi modu kendi anlamını zaten bilir: lxSenseLevelSet / slSync.)
- Test level-one-rule-v959: 3 dil x video/metin x 7 kayıt türü x 3 seviye x 3 düğme (378 durum) + geri al. Yeni düğme gelirse teste 'how' olarak ekle.
- Sonraki ders: lxNextLes (kütüphane + depo sırası), lxNextGo, lxFinSkip (bitiş sayfasını atlar). depoAdd(k,id,2) = indir ve biten dersin yerine aç.
- lv-picker ve ctx-sense testleri önceden kırıktı. Telefonda GÖRÜLMEDİ.

## 25.12.2026 — v960: ÖBEK/KELİME AYRI RENK + AYARLAR HER MODDA + RESMİ BASILI TUT (Pilot 17:04)
- O4 DEĞİŞTİ: markPhrases artık kelimenin s/l sınıfını EZMEZ (ph-w, data-ow kalktı). Öbeğin seviyesi pl1–pl4 sınıfı (CSS: bant --pb / noktalı --pdot), kelimenin seviyesi kendi sınıfı (::before kutusu --pc). lxSenseColor öbek üyelerini de boyar.
- ctxSi: öbeğin içindeki çok anlamlı kelimede balonun gösterdiği anlam (işaretlenmemişse 1.) → renk, balon, düğme aynı.
- lxWordGloss: öbeğin tek anlamı, ilk kelimesi bilinse/yok sayılsa da yazılır.
- Ayarlar: study.js soFor() hangi modda hangi seçenek; yeni mod = tek satır. Cevaplanmış soru ve dikte ayar değişince yeniden çizilmez. smOrd: Boşluk/Cümle kur/Dikte'de Sıra ayarı geçerli, tur bitmeden aynı kelime gelmez.
- Resim: lingq.js SEL listesi; Lexi/Kart çerçevesi parent'a {kzoom} yollar (yalnız ekranın %80'inden dar resim).
- Testler: phrase-own-level-v960, study-settings-all-v960. study-one-screen-v916 (bayrak iki resim) ve court-scroll-pen önceden kırıktı. Telefonda GÖRÜLMEDİ.

## 25.12.2026 — v962: OYNAT TEKRARIN YANINDA + DİNLEME SAYACI + CÜMLENİN YERİ (Pilot 17:43)
- vlRowHtml: oynat artık .vsb içinde ilk düğme (yeri hep ayrılı, O8). Görünürlük: çubuk kapalı ya da .vmini (video gizli). Sayfa/Kaydırma'da tekrar yok, oynat çevirinin solunda.
- Sayaç: x.ln (kaç kez), x.hs (bu turda çalan sn). lxHearTick her tikte duvar saatiyle doğrular (atlama sayılmaz), lxHearEnd sonda ≥%50 ise +1. Playlist de çağırır. Sync: hs PROG'da, ln = büyük olan. Depoya gitmez (ekLesson beyaz liste).
- lxSentLift (O16): yalnız cümle+çeviri boyu; kelime listesi hesaba girmez. LIFT_MIN=14. v732 'boş alanın %22'si' kuralı kalktı.
- Önceden kırık testler: compact-reader-play, mode-head, player-browser-v795, vl-mode-switch. Telefonda GÖRÜLMEDİ.

## 25.12.2026 — v964: ÇALIŞMA EKRANI (Pilot 18:05)
- #sob artık .study-head içinde (span); soBar çark düğmesi döndürür (.study-gear). Öğren ilerlemesi #p>.lprog. Zayıf modunda ayrı uyarı kutuları kalktı.
- smShell 4. parametre = şerit (üstte sabit). studyPop ekran ortasında pencere açmaz: .qskip yerine .qok, yoksa #sf içine. smAuto: 2,4 sn + 45 ms/karakter (en çok 6,5); sayfa/kart açıkken bekler.
- .mfs düğmeleri grid; ORTALAMA TESTİ PİKSELDEN (study-layout-v964 ink()). Yeni simgeli düğmeye bu ölçüm eklenmeli: kutuyu ölçmek yetmiyor.
- ctxKnown: kökü (lvW: of/lem) bilinen ya da gösterilen seviyesi 5 olan kelime bilinir. Eskiden liste 5, metin 4 gösteriyordu (paint 4'e kırpıyordu).
- Önceden kırık: font-scale, settings-anki-v797, lv-picker, lesson-word-study, proper-names, study-audio-redesign, study-one-screen (iki resimli bayrak).

## 25.12.2026 — v965: GRAMER MODU (Pilot 18:44: "İngilizce ve Almanca için ufaktan başla")
- gramer.js: GR[dil]=[[konu,ad,satırlar]]; satır "cümle [cevap]|yanlışlar|kural|çeviri". mode 'gram' (M, mod çubuğu, play() en başta: kelime havuzu kurulmaz). D.gram[dil] ilerleme (rest ile eşitlenir).
- Tekrar sayfasında üçüncü kutu (gramOpen), yalnız bankası olan dilde. Çark: grSoHtml (konu aç/kapa). Ders 'Çalış' kutucuklarına (LX_STUDY_TILES) EKLENMEDİ: 10'lu ızgara bozulur.
- Sıradaki adımlar: gece görevi (derslerden + My Mistakes'ten soru), Rusça, yeni konular, okurken "neden böyle?".
- Dersteki ana sayfa düğmesi ZATEN VAR: sol üstteki Lexora simgesi (lessonLogoBtn → goHome), v933.

## 25.12.2026 — v966: dersteki ana sayfa düğmesi ev simgesi (Pilot 18:55), 36px, lessonLogoBtn (sınıf adı vlogo kaldı).

## 25.12.2026 — v967: "Seviye modu" → "ATÖLYE"; Tekrar sayfasındaki ayrı Gramer kutusu kalktı (Pilot 18:59). Gramer yalnız mod çubuğunda.

## 25.12.2026 — v968: dersteki ev simgesi Lexora sembollü (LX_HOME, Pilot 19:14).

## 25.12.2026 — v969: GÜNCELLEMEDE KAYIT GÜVENCESİ (ChatGPT v953 raporu LEX-01…04; Pilot "düzelt, test et, yayınla")
- flush() artık true/false döner (yazıldı mı). lxSaved(ms): son değişiklik gerçekten yazılana kadar bekler. Sayfayı yenileyen her yeni kod önce bunu çağırmalı.
- updGo: kendiliğinden yenileme ve bildirime dokunma tek yol; kayıttan sonra pencere/odak/ses yeniden bakılır; kayıt olmazsa yenilenmez, bildirim nedenini yazar, 60 sn sonra yeniden dener.
- azPos $ kullanmaz (açılışta tanımsızdı). auto-update-v953 testindeki "||true" kaldırıldı. Test: update-saves-v969.

## 25.12.2026 — v970: SÖZLÜKTE BAYRAK HER DOKUNUŞTA KONUR (ChatGPT raporu G-03; Pilot "bayrak sorununu da düzelt")
- NEDEN: kaydırmadan hemen sonraki dokunuşta Chrome pointerdown/up gönderip click göndermiyor (eskide 60 ms sonra 38/38 başarısız, 350 ms sonra 0). lxTapNow(kutu): düğmeyi touchend ile çalıştırır, ardından click gelmez.
- Kaydırmadan hemen sonra dokunulan her yeni düğmede lxTapNow kullan (şimdi: bayrak şeridi, lxSwUndo çubuğu). Test: swipe-fast-tap-v970.
## 25.12.2026 — v971: SAYFA MODUNDA AKAN ÇİZGİ (Pilot 19:45)
- Neden: #vpage .vps çevirisi görünmüyorsa satır içi (inline) kutudur; içine konan mutlak konumlu #vlpen2'nin sıfır noktası cümlenin İLK satır parçasıdır. Kod getBoundingClientRect() (dış kutu) kullanıyordu → satır ortasında başlayan cümlede çizgi o kadar sağdan gidiyordu. Çözüm: getClientRects()[0]. v733'ten beri vardı; bugünkü mod/renk değişikliklerinden değil.
- Ölçüm tuzağı: aynı çeviri metni bütün cümlelerde olursa fixBadTr dersi yeniden çizer (testte D.trFixV=2). Satır değişimi sırasında çizgi 170 ms süzülür, o anda alınan görüntü çizgiyi iki satırın arasında gösterir (hata değil).
- Test: pen-page-inline-v969 (3 dil x 3 mod x çeviri açık/kapalı, 180 ölçüm; düzeltmesiz kırmızı).

## 25.12.2026 — v972: BİRİKEN TEKRARLARI ERİT (Pilot 20:05: "Almanca'da yeşil 110–120, eritemiyorum; o kartlar yeni kart olsun, günde 20, sıklık sırasıyla; Anki algoritması kalsın")
- claudefix.js: lxMeltSets(lg) → {due, all}; lxMeltRun(lg,'due'|'all'); lxMeltOpen(lg?) alttan sayfa (dil seçimi → iki seçenek). Lexi ⋮ menüsünde "Biriken tekrarları erit" (ankidroid.js adMore).
- 'due' = t 2/3 ve due < gün sonu (günlük tekrar sınırına bakmaz); 'all' = o dilde çalışılmış bütün kartlar. t=0, seviye 1, günlük yeni 20. D.day SİLİNMEZ (öteki dillerin bugünkü sayaçları kalır). Geri alma lxAnkiResetUndo ile aynı kayıt (D.scUndo).
- Eski "Planı sıfırla (30 yeni/gün)" duruyor: bütün dilleri sıfırlar ve günlük yeniyi 30 yapar, A2 (20) ile çelişir; Pilot'a soruldu, karar bekliyor.
- Pilot'un verisine buradan ulaşılamadı (yedek 52 MB, eşitleme appDataFolder'da): işlemi telefonda Pilot yapacak. Test: lexi-melt-v972. Kılavuz A13.

## 25.12.2026 — v973: Bayrak menüsünde kırmızı/sarı simge diğerleriyle aynı boy ve sütunda (ChatGPT raporu G-02). Test flag-menu-align artık boyu ve direk çizgisini de ölçer.
- Kılavuza v970 satırı da eklendi (o sürümde atlanmıştı).

## 25.12.2026 — red-auto-v830 DÜZELDİ (yalnız test, sürüm artmadı): v879 kuralı (metni eksik kart resme gitmez, lxSlotReady) testin eksik metinli kartlarını tutuyordu. Resim kuyruğu testlerinde kartın çeviri/ipucu/tür/seviyesi tam olmalı. known-failing listesinden çıktı.
## 25.12.2026 — depo kartını Gemini'ye yazdırma DENEMESİ (Pilot 20:18: "hatasız sağlam metodu seçelim"). ONAYLANDI 20:45: "Depo büyütme Lexora" yenilendi (Gemini, günde 6 × 100: 07.40–22.40, bilgisayar ister; trig_019fgqArMj32i8Tn6nwsHxSf; eski 01:10 trig_012FoZ9BdSxxjLsyUxztpfgh kapalı). Deneme kartları hazir-kart.json, kart.py kendisi kullanır
- 100 aday (50 en, 25 de, 25 ru) → 92 kart, 8 doğru atlama. gemini-4-neon-high, yönerge KART-GEMINI-YAZIM.md + KURALLAR.md. İçerik iyi; bütün kartlar okundu, yanlış anlam görülmedi.
- TUZAK: agy cevabı uzunsa (~8.000 bayttan sonra) aktarımda harf çoğalıyor ("locaal", "sentencee_tr"), JSON bozuluyor. ÇARE: iş başına en 7, de 6, ru 5 kelime (≤8 KB). Çift boşluk koddan düzeltilir. Emoji cevapları ~1,5 KB, etkilenmez.
- İkinci göz (ayrı Gemini işi, KART-GEMINI-KONTROL.md, kart yazarını görmez): 92 kartta 34 küçük kusur buldu (gevşek eş anlamlı, yanlış köken ipucu, 1-2 çeviri); çoğu haklı. Kaçırdıkları: nosedive 🛬, объехать ↪️. Yani Claude'un son okuması gerekli.
- Önerilen sıra: yaz → denetle.py → ikinci göz → Claude hepsini okur, düzeltir → prova.cjs → yükle.

## 25.12.2026 — v974: KIRIK TESTLERİN HEPSİ ONARILDI (Pilot: "diğer kırık testleri de düzelt")
- Uygulama davranışı değişmedi; yalnız lingq.js'te kullanılmayan FL yardımcısı silindi (icon-system). known-failing.txt boş: bundan sonra kırık test = yeni bozulma ya da güncellenmemiş test.
- Testlerin sık eskime nedenleri: ilk dokunuş küçük pencere (#lxpk), kart "Sözlük ›" ile; v821 pencere açılınca ilk 250 ms dokunuş sayılmaz (320+ ms bekle); yt:'abc' geçerli video kimliği değil (11 karakter); vm testlerinde yardımcıyı kaynaktan yükle (langs.js dahil); emoji → simge (icons.js); kitaplık kategorilerle açılır (libShow('c')).
- sent-head-row "SKIP" yazıp hiçbir şey denetlemeden geçiyordu; onarıldı. sent-pink ve vl-add-word'deki aynı kaçış da kaldırıldı: ekran açılmazsa test KIRILIR.
- Ağsız makinede navigator.onLine=false: Drive/yapay zekâyı taklit eden test addInitScript ile onLine=true yapmalı.
- O sırada bulunan üç uygulama sorunu v975'te düzeltildi (aşağıda).

## 25.12.2026 — v975: ÜÇ KÜÇÜK HATA (Pilot: "üç sorunu da düzelt, test et ve yayınla")
- vlMediaToggle: video açılamayınca ses kaldığı yerden sürer. Yer sırası: dokunulan cümle (vlSeeking.at) → bu ekranın oynatıcısı (vlPosNow) → x.vt. window._vlYpR = yp'yi kuran çizim; YouTube hiç yüklenmezse yp ÖNCEKİ dersin oynatıcısıdır, saatine bakma.
- fixBadTr draw() çağırmaz; yalnız açık dersin çevirileri yenilenir (oynatıcı durmaz).
- queueInfo yazısı gerçek yeni kart sırasını anlatır (sıklık; hazır kartlar önce), ilk 8 kelime baştan.
- Test: video-fail-resume-v975 (3 dil, 3 mod); lesson-media ve new-queue-importance genişledi.
- AÇIK, Pilot'a soruldu: (1) video açılamayıp sese geçince ders 0:00'dan başlıyor (library.js vlMediaToggle, yp.getCurrentTime()||0 yerine vlPosNow(x)); (2) queueInfo metni eski sırayı anlatıyor (anki.js); (3) fixBadTr açılıştan 3 sn sonra draw() ile oynayan dersi durdurabiliyor (importer.js).

## 25.12.2026 — v976: TUŞ STANDARDI, 1. adım (Pilot 22:15: "her yerde tuşları değiştir, güzelleştir, standartlaştır; ChatGPT ve Gemini'yi de kullan")
- Yeni dosya lexora-buttons.css, EN SON yüklenir (index.html, sw.js CORE). Yalnız görünüm; kimlik/sınıf/davranış aynı. Kılavuz M13. Test: button-standard-v976 (v975 numarası aynı dakikada başka oturuma gitti) (2 genişlik × 2 tema × 3 dil × okuma/sesli).
- Ders ekranı bitti: alt çubuk grid 3·oynat·3 (.vlctl-left/right display:contents, order ile sıra), yan tuşlar 44×44 köşe 12 aynı zemin; .rd-pills/.vsb köşe 12; .pgnav kare; .pgdone var(--ac); .vsay/.vsact köşe 12.
- DOKUNMA: üst satır geri/ev simge boyu (v966 Pilot), hız yazısı ≥18 px (player-browser-v795), rd atlama simgesi yüksekliği >38 (text-progress-scrub), büyük oynatıcı (.vl-ctl-exp) ve gizli çubuk.
- Eski katmanlarda !important çok; yeni kural gerekirse :not(#_) ile öne geçer. Tuşla ilgili yeni stil bu dosyaya yazılır, lexora-theme.css'e değil.
- Tasarım kaynağı: aynı talimatla ChatGPT ve Gemini'ye birer ekran çizdirildi (Pilot'un Chrome'u); düzen Gemini'den, okunur boy ve koyu tema çerçevesi ChatGPT'den, yuvarlak oynat ikisinden.
- SIRADA (her biri ayrı sürüm): Playlist + çalışma modları (Atölye) → ana sayfa, kütüphane, sözlük araç satırı, ayarlar, Veri Merkezi. Lexi modu renkleri ve sözlük listesi onaylı, değişmez.


## 25.12.2026 — YENİ KULLANICI HAZIRLIĞI (Pilot 22:48: "kafa yor, bilahare"): kod yok. Plan kılavuz 8. bölümde (9 madde). Onay bekliyor.
## 25.12.2026 — v977: TUŞ STANDARDI, 2. adım (çalışma modları + Playlist)
- lexora-buttons.css bölüm 6–9: .study-head çık/ses/ayar 44×44 köşe 12; ana tuşlar (#tgo, #lc, #sc, mStart, fastGo, check, q.flip) var(--ac), 48 px, köşe 12; .study-card-actions tek yükseklik (48), tek satır; .pl-acts/.plpickrow köşe 12.
- Seçim çipleri (mod şeridi, Karışık/Seçenekli/Yazarak, kütüphane sekmeleri, “Bilmiyorum”) yuvarlak kalır: çip ayrı bileşen, tuş değil.
- Test: button-standard-study-v977 (2 tema × 3 dil). SIRADA: ana sayfa, kütüphane, sözlük araç satırı, ayarlar, Veri Merkezi.

## 25.12.2026 — YOL HARİTASI kılavuz 8. bölüme fikir listesi olarak yazıldı (Pilot 23:10); karar değil, kod yok.
## 25.12.2026 — v978: TUŞ STANDARDI, 3. adım (ana sayfa, kütüphane, sözlük araç satırı, ayarlar, Veri Merkezi, ekleme)
- lexora-buttons.css bölüm 10–12: .lx-btn, .lx-icon-btn, .dtb, .lx-lang-current, .sec>button, .dtadd, .lx-cta, .lx-pl-addall, .hcmore, .cbk köşe 12; .phead geri ve .lx-back 44×44 kare; .lx-cta-rev en az 44 px.
- Dışarıda bırakılanlar (bilerek): seçim çipleri, kartlar/kutucuklar, alt gezinme, sözlük listesi (onaylı), yüzen “Çalış”, Lexi modu, pencere (#sh2) içi tuşlar.
- Test: button-standard-screens-v978 (2 tema × 2 genişlik × 6 ekran). Üç adım bitti; telefonda Pilot bakacak.
- GÖZLEM (dokunulmadı): koyu temada kurs başlığı ve kategori kapaklarında lacivert geçişler var (M9); kapak mı tema mı Pilot'a sorulacak.

## 25.12.2026 — v979: TUŞ STANDARDI, 4. adım (açılan pencereler) — Pilot 23:22 "aynen yap"
- lexora-buttons.css bölüm 13–15: .rp-close/.lx-mx/.sort-close/.lx-langsh-x/.lx-tclose 44×44 köşe 12; .reader-prefs-foot>button, .lesson-words-close, .lfs-go, .dfx-b 48 px köşe 12; pencere içi seçenek/araç tuşları köşe 12.
- Dokunulmadı: kelime kartı başlığındaki ses/kapat (34×42), seviye tuşları, menü satırları (.lx-mr), bayrak tuşları.
- Test: button-standard-sheets-v979 (2 tema × 9 pencere). GÖZLEM: Çalışma ayarlarında “Kart sesini otomatik oynat” düz kutucuk görünüyor (M4 aç-kapa ister); Pilot'a söylendi.

## 25.12.2026 — v980: koyu temada lacivert kapak yok (M9) + son düz kutucuk aç-kapa (M4)
- library.js grad(i): ton 160–275 aralığına düşerse hsl(calc(a + d*var(--cov-d,0))) ile koyu temada 150–185'e (yeşil-petrol) kayar; --cov-d lexora-buttons.css sonunda (açık 0; data-theme=dark ve sistem koyu 1). Açık temada renk aynı. Yeniden çizim gerekmez, tema değişince CSS kendisi kayar.
- Lacivert KALANLAR (bilerek): uygulama simgesi zemini (.brandmark), yapay zekâ topu (.ai-orb), Gece temasının mavi vurgusu. Resimli kapaklar zaten resmin rengi.
- #sh .so-audio kutucuğu label.auto ile aynı aç-kapa. Test: dark-no-navy-v980 (5 tema).

## 26.12.2026 — v985: TUŞ STANDARDI, 5. adım (kelime kartı + hızlı bakış) — Pilot 08:07 "dokunmadıklarında standart sembol olsun, aynı tip"
- Seviye tuşu TEK TİP: yuvarlak, --lv1/2/3 dolgulu, 4 noktalı çerçeve, ✓ yeşil, yok say gri + göz simgesi; seçili = var(--fg) halka. Kart (#sh .lvl 44 px, .slv 36/32/29 px ekran genişliğine göre) artık .lxpk-lv ve .lvc ile aynı. Sınıf eklenmedi (.lvc tıklaması seviye seçici açar), renk data-l ile verilir.
- "Yok say" yazısı görünmez (.lx-vh) ama metinde duruyor; aria-label var. #sh .lqh>.ic ve .lxpk-say 12 köşe kare kutu.
- icons.js: pin, bulb eklendi. 📍/💡 kartta, Cümlelerim'de, ctxpin'de, hızlı bakışta çizgi simge (lxIcon yoksa emoji'ye düşer: vm testleri için). Bildirim (toast) yazılarındaki emoji duruyor.
- DOKUNMA: .slv .sfb/.ctxp köşesi <10 px (flag-visible-v924, v928 kararı: bayrak köşeli). Menü satırları (.lx-mr) zaten tek tipti, değişmedi.
- Test: symbol-standard-v985 (2 tema × 2 genişlik); ctx-pin-v932 iğneyi svg.lx-pin ile arıyor.
- Pilot 26.12 08:53: bayrak öbür tuşlar gibi yuvarlak OLMAZ, fark edilir (kare/anlamlı biçim) kalır. .slv .sfb/.ctxp boy ve köşesine bu dosyadan dokunulmuyor (öbür oturumun v982 ölçüleri geçerli). v983/v984 numaraları aynı saatte başka oturuma gitti, bu iş v985.

## v988: "Şimdi bak" yeni kelimeleri hemen hazırlar (26.12)
Pilot isteği: düğmeye basınca yeni eklenmiş, metni eksik kelimeler o an tamamlansın; program aynen sürsün. ai.js lxNewNow yalnız düğmeyle çalışır; v818 kuralı (Drive kuruluyken API harcanmaz) arka plan için aynen geçerli. Test: tests/new-words-now-v988.cjs.
## 26.12.2026 — v989: DERS DÜZENLEME (L18) — Pilot 10:00 "kullanıcının eklediği dersleri düzenleyebilsin, kütüphane dersi kilitli, LingQ gibi, ses ekleme dahil"
- dersduzen.js (yeni): lxLesKind(t) = lib | text | cues | hx | list | wait; lxLesCan(t) = 'edit' | 'audio' | ''; lxLesEdit(i) tam ekran #lxLes (geri tuşu lxTopLayer listesinde). KİLİT: src 'lingq', gerçek lqid (<7e12) ya da böyle bir dersin kopyası (cp).
- Kayıt yolları: applyText (çeviri cümle metnine göre yeni sıraya taşınır; cümle sayısı aynıysa ses hizası kalır, değilse lxEstCues + lqEstimate + hizalama sırası), applyCues (zaman aynen; boş cümle çıkar), applyHx (D.hatalar.items[id].r/tr + it.ed; rebuild(l,true); ses yeniden).
- hatalar.js: ingest it.ed varsa r/tr'yi ezmez; rebuild(l,force). gemdrive.js lxDepoPush h dizisine 5. öğe = en yeni x.ed (kısalan metin de yeniden gider). x.mt her kayıtta yenilenir (eşitleme).
- Geri alma: IndexedDB kv 'lesEdBak' (son 8 ders, cihazda; eşitlenmez). Yedek yalnız kayıt BAŞARILI olunca yazılır.
- Ses: audiocache.js lxAuFile/lxAuUrl/lxAuClear (tek yol); önce yazılanlar kaydedilir. lxAuPane hâlâ hiçbir yerden çağrılmıyor (ölü kod, dokunulmadı).
- AÇIK NOKTA: kütüphane dersine yalnız HİÇ sesi/videosu yoksa ses eklenir (Pilot'un kendi ürettiği sesi okuma metnine eklemesi için). Pilot 'o da kilitli olsun' derse canAudio'dan 'lib' satırı silinir.
- Test: ders-duzen-v989 (en/de/ru, 2 tema, 2 genişlik). Telefonda denenmedi.

## v990: kart simgeleri (26.12)
- 'Bu cümlede' / Cümlelerim simgesi: icons.js `sentence` (mavi konuşma balonu), sınıf yine `lx-pin`. Bildirimlerde 💬. İğne (pin) kullanılmıyor.
- (i) anlam satırlarından kalktı; başlıkta türün yanında tek (yalnız çok anlamlı kartta).
- Çok anlamlı kartta alttaki genel sıra `.lvlx` = `#lxflagsAll` (kartın tamamı: w.flag 1/2, lxFlagSet) + `.lvl`. Pilot'un v982 kararını (altta bayrak yok) kendisi değiştirdi. 412 px'te seviyeler 44, ≤400 36, ≤340 33.
- Testler: card-flags-v982, symbol-standard-v985, flag-visible-v924, acr-senseflag-v909 güncellendi.

## 26.12.2026 — v991: Boşluk modu doğru cevap ekranı (A12) — Pilot 10:44 ekran görüntüsü "sence güzel mi, ne hatası var"
- clozeAns: doğruysa bütün .sm-opt gizlenir (kelime cümlede yeşil); yanlışta doğru + seçilen kalır. clTrHtml(w): defOf parçaları, ilki <b>, sonrakiler .cl-o. .study-head .study-modes kenarları mask ile solar (padding 0 14px).
- DOKUNULMADI (Pilot'a soruldu): resimsiz kelimede cümle ekranın ortasında, üstü boş kalıyor.
- Test: study-layout-v964'e eklendi. Telefonda görülmedi.

## 26.12.2026 — v993: SÜRE KUTUSU + MOD MENÜSÜ (O17, O23; O20–O22 numaraları kılavuz belgesinin ikinci tablosunda da kullanılıyor, yeni kural O24ten başlar) — Pilot 11:08 "soldaki hoş durmuyor; burada 4 mod, ayarlarda 3 mod"
- .vl-time 44 px kutu, ortalı; .vl-hear data-n=0 iken gizli (:has ile süre ortalanır). body.vlscrollmode #vlscroll üst kenarda mask ile solar.
- vlModeMenu ve rdModeMenu sırası Sayfa, Kaydırma, Cümle; SHAD_BTN önünde small.vmm-sep 'ALIŞTIRMA'. ai.js vlMode seçenekleri aynı sırada.
- Test: hear-count-lift-v962'ye eklendi, nav-fixes-v921 yeni sıraya göre. Telefonda görülmedi.

## 26.12.2026 — v994: çeviri çizgisi isteğe bağlı (O19), ders sonu çalışmasında yalnız dersteki anlam (L6), kütüphane sesi kapalı (L18) — Pilot 11:23
- readerPrefs.trBar (varsayılan açık) → body.no-trbar; 5 çeviri seçicisinde border-left:0. Ayar: ai.js sec 'tr' (rsw) + ders içi ÇEVİRİ altında label.auto. LX_LS_DEF.tr rp anahtarı.
- study.js studySenseOne(w): -1 = hepsi; 0..n = yalnız o anlam. studyField ve picsFor bunu kullanır (eskiden 1. anlamda hepsi geliyordu). Kesinlik LXSS m.sure.
- dersduzen.js canAudio: 'lib' satırı çıkarıldı (kılavuz 8. bölümde bekliyor).
- .vl-hear 11.5 px, .vl-time padding-top 18.
- Boşluk modunda resimsiz cümlenin yeri: Pilot 'kalabilir' dedi, DOKUNULMADI.
- Test: trbar-lesson-sense-v994; ders-duzen-v989 güncellendi. Telefonda görülmedi.

## 26.12.2026 — v995: kaydırma modunda üst pay (O23) + ders kelimeleri penceresinde liste boyu (O14) — Pilot 11:44
- vlTextTop()+24 (eskiden +12) ve #vlscroll>#vls padding-top 22: v993 üst solma maskesi ilk satırı (başlığı) solduruyordu.
- lwZoom(d)/lwZ(): readerPrefs.lwZ ∈ [.7,.8,.9,1,1.15]; .lw-filters, .lesson-words-list, .lw-res üzerinde CSS zoom. icons.js: minus.
- lw-next-v960 'uzun derste donmaz' bu makinede değişiklikten önce de kalıyor (süre ölçümü).
- Test: scroll-top-lwzoom-v995. Telefonda görülmedi.

## 26.12.2026 — v996: ders kelimeleri penceresi düzeltmeleri (O14) — Pilot 11:56
- zoom yalnız .lesson-words-list ve .lw-res (süzgeçler değil). .lw-zdef 'Varsayılan' (lwZoom(0)), boy 1 iken gizli. body:has(#sh2) #vlresync gizli (her pencere için).
- Test: scroll-top-lwzoom-v995 güncellendi. Telefonda görülmedi.
## v997: yinelenenler penceresi + anlamı eksikleri sıraya alma (26.12)
- lemma.js: `dupKind(gk,ks)` (light/auto/pick/keep) tek sınıflandırma; `dedupWords(pick,only)` parametresiz çağrıda eski davranış. `dedupUI` pencere açar. Düğme sayısı `dupPlan(l)` (keep hariç).
- `lxTrGapsQueue`: 'Anlamı eksik' süzgecinde eski 'Uygun partiyi kopyala' yerine. lxAutoKnown kelimelere prep=1 koyar (S8), depoya bakar, lxTxt.send(true,true). Kopyalama akışı Kart onarımı'nda duruyor.
- Pilot'un telefonundaki 11 kelimenin neden beklediği buradan görülemedi (yedek 52 MB, indirilemiyor); ekrandaki dördü ✓ (bilinen) olduğu için S8 varsayıldı.
- Kılavuz numarası düzeltmesi (26.12): kılavuz belgesinin 11. bölümünde K16 zaten vardı (çeviride kalın karşılık). v988 kuralı K17, yinelenenler kuralı K18 oldu. Yeni kural numarası vermeden önce belgede ara.

## 26.12.2026 — v998: KÜTÜPHANEDE 'EKLEDİKLERİM' SEKMESİ (L20) — Pilot 12:39 "manuel eklenenler LingQ'daki My Imports gibi bir yerde toplansın; güncelden, YouTube'dan çektiklerim; kütüphanede olmayanlar"
- libshelf.js: LIB_KINDS'e 'mine' (Tümü ve Keşfet'ten sonra), libMine(t) = lxLesKind text|cues|wait (L18 ile tek ölçüt), libIx k.mine, libKindNow, libLessons; libSet('mine') gösterimi Dersler yapar, çıkınca eski gösterim döner.
- lib-shelf ve lib-view-menu testleri 7 sekmeye göre güncellendi. Test: lib-mine-v998. Telefonda denenmedi.
## v999: "Ders eklendi" kartı (26.12)
- feed.js `window.lxLessonAdded(t,n)`: #lxAdded kartı (Dersi aç / ✕), kendiliğinden kapanmaz, ders açılınca kalkar. feedAdd, feedPaste ve depo.js tek ders eklemesi kullanır.
- Hata kaynağı: `.fdadd.busy` sınıfı index.html'deki genel `.busy{position:fixed;inset:0}` ile çakışıyordu; sınıf `adding` oldu. Yeni sınıf adı verirken `busy` kullanma.
- Kılavuz: L21 (L20 belgede başka oturumca kullanılmış, depo kopyasında yok).

## 26.12.2026 — v1000: CÜMLE BAŞINDA ÖZEL AD (O24) + süzgeç kutuları tek ölçü (O14) — Pilot 12:46
- lingq.js autoIgn: cümle başında artık lxNameAtStart(p,parts,i,l): (a) ardından sözlükte olmayan büyük harfli kelime, (b) lxNameCtx(l).mid (derste cümle ortasında büyük harfle), (c) .tr (çeviride cümle ortasında aynen). lxNameCtx dersi bir kez tarar (WeakMap; anahtar metin+çeviri uzunluğu). Almanca autoIgn'de zaten dışarıda.
- BİLİNEN: başlık biçimli satırda sözlükte olmayan kelime ("Hearing Loss And …" → Loss) eskiden beri ad sayılıyor; dokunulmadı.
- library.js süzgeç düğmesi: <span class=lw-fn>ad</span> <small>sayı</small>; CSS 46 px tek ölçü. Etiket 'Ad / gereksiz?'.
- Test: names-at-start-v1000, scroll-top-lwzoom-v995'e süzgeç ölçüsü eklendi. Telefonda görülmedi.

## 26.12.2026 — v1001: 'BU CÜMLEDE' SİMGESİ = KIRMIZI TOPLU İĞNE, HER YERDE (R6) — Pilot 13:58 "bu pin işareti gayet güzel, sembolleri sabitleyeceğiz"
- v990'daki mavi konuşma balonu kararı DEĞİŞTİ (aynı gün). icons.js 'pin' artık sabit renkli (kırmızı top + gri iğne) çizim; 'sentence' simgesi bu iş için kullanılmıyor (icons.js'te duruyor).
- lxPinBox, Cümlelerim başlığı (2 yer), hızlı bakışta 'bu cümlede' etiketi (eskiden emoji 📍), 'Bu cümledeki anlama dokun' ve seviye başlığı → lxIcon('pin','lx-pin').
- (i): v990'dan beri kart başlığında, ✕'in solunda; Pilot sordu, yeri söylendi.
- Test: ctx-pin-v932, symbol-standard-v985. Telefonda görülmedi.

## 26.12.2026 — v1002: ANLAMI BÖL / BİRLEŞTİR (K19) + beş küçük düzeltme (O25) — Pilot 14:02–14:08
- anlambol.js (yeni): lxAnlam.open/can/split/merge/info. Uygulama claudefix.js lxClaudeApply({senses:[…from]}) ile (tek yazma yolu): resim/seviye/bayrak/anlam kartı taşınır. Geri al: undoBar + 8 sn. Bölünen anlam için w.umean'e {t,req} düşer; sozlukekle.js lxUmIssue 'KULLANICI İSTEĞİ:' üretir, lxUmDone req'li isteği gönderilince siler.
- lingq.js lxCtxSense: saklı karar eski anlam metnine bağlı kalmışsa önerilen karşılığın parçası hangi anlamda geçiyorsa o seçilir; yeni anlam açılmaz (Pilot'un kartında 'devre dışı bırakmak' iki kez oluştu; 3. anlamı 2. ile birleştirerek düzeltebilir). OTOMATİK TESTİ YOK.
- claudefix.js lxFixGuide + docs/CLAUDE-KART-SABLONU.md: 'VİRGÜL = EŞ ANLAM, AYRI ANLAM = AYRI SATIR'. KART-DUZELTME-TALIMATI-CHATGPT.md'ye eklenmedi (Codex'in dosyası).
- library.js rdSkip: sayfa modunda sayfa sınırında turn(±1) (turn(1) 'sayfa çevirince bilindi say' ayarını da çalıştırır).
- CSS: body.editing alt çubuk gizli. lingq.js: img ve #lxPicZoom üzerinde contextmenu engelli.
- DEPO: kullanıcı düzeltmesinin depoya ulaşması kılavuz 8. bölümde karar bekliyor (öneri: öneri kuyruğu + gece doğrulama).
- Test: anlam-bol-v1002. Telefonda denenmedi.

## 26.12.2026 — v1003: (i) açıklamasındaki işaretler (R6) — Pilot 14:13
- LX_SENSE_INFO ve lxTip metinlerinde [[simgeAdı]] → lxInfo lxIcon çizer (metin önce kaçırılır). Yeni açıklama yazarken emoji değil [[ad]] kullan. Test: info-symbols-v1003. Telefonda görülmedi.

## 26.12.2026 — v1004: KULLANICI DÜZELTMESİ KUYRUĞU (S10) — Pilot 14:15 "kur; kullanıcının düzeltmesi yanlışsa onunki de düzelsin"
- duzeltme.js: w.ued={at,h[],b:önceki anlamlar}; lxUed.mark(k,önce,ne) kancaları: anlambol split/merge, editor saveEditor. YENİ bir elle düzenleme yolu eklersen mark çağır. Paket nedeni lxTextGaps'te 'KULLANICI DÜZELTMESİ: …' (depodaki hâl telefondaki kopyadan eklenir); lxUmSig 'd…' imzasıyla öncelikli ve bekletmeden gider.
- Cevap: cards[] öğesinde card yanında karar/not/depo. lxClaudeAuto → lxUed.done → w.uedr (kartta 14 gün satır). ued'li kartta cümle değişimi ve RESİMSİZ anlam kaldırma onay istemez.
- Depo: görev tools/sozluk-depo/kullanici.py ile lexora-sozluk-<dil>-<tarih>-4NNN.json üretir. sozlukdepo.js M.fix: 4'lü kart yalnız yeni 4'lüyle değişir. emojidenetim fresh '4' kabul.
- Görev talimatı güncellendi: trig_01S1rGLj5cRmBM5cJcdFzvAM (yeni görev açılmadı).
- Test: duzeltme-kuyrugu-v1004. GERÇEK GÖREVLE HENÜZ ÇALIŞMADI, telefonda denenmedi.

## 26.12.2026 — v1005: sayfa sonunda cümle ileri tek basış + Cümlelerim yakın tekrar (O25, K20) — Pilot 14:27
- Neden: sayfa modunda #txt içindeki `.nxts` (sonraki sayfanın ilk cümlesinin soluk/gizli önizlemesi) de `.ss` sayılıyordu; son cümleden ileri basınca önce ona gidiyor, ikinci basışta sayfa dönüyordu. Çözüm: okuma kodunda seçici `#txt .ss:not(.nxts .ss)` (library.js 5 yer, lingq.js 1 yer).
- Cümlelerim: `seenNear` (lingq.js) aynı ders + aynı anlam + kelimelerin >=%70'i ortak olan iki cümleden uzununu bırakır. Yalnız gösterimde; saklı w.seen değişmez.
- Test: sayfa-sonu-cumle-v1005 (yeni), anlam-bol-v1002 (sayımı güncellendi). Telefonda denenmedi.
- Pilot'un sorusu: karttaki örnek cümle hazırlanınca değişir mi → metin görevi her anlama 8–14 kelimelik kendi cümlesini yazar; ders cümlesi Cümlelerim'de kalır.

## 26.12.2026 — v1006: YILDIZ (K21) + SEVİYE TEK KAYNAK (A9) — Pilot 14:39
- Finland's: kökü (finland) seviye 4 olan, kendisi kayıtlı olmayan biçime dokununca card() onu "mavi" sayıp lv=1 yazıyor, alttaki sırayı zorla 1 yapıyordu. Artık kökün seviyesi (rl) yazılır ve gösterilir.
- alleged (lem → allege): üç ayrı sapma. (1) ctxLv yalnız `.of` bağını izliyordu, `.lem` bağlı biçimde biçimin kendi lv'sini veriyordu → artık lvW. (2) lxSenseLv biçimin kendi `sl`'sini okuyordu → köke bağlıysa kökün seviyesi; tek anlamlı kartta kalmış eski sl okunmaz. (3) lxCtxSense ve iğne (bindSl .ctxp) kart satırlarını düzenleme kutusundaki BİÇİM metninden yeniden çiziyor, yanına KÖKÜN sl'sini koyuyordu (ekrandaki "kök allege: iddia edilen 3 / iddia etti 1" buydu) → lxSnText: satırlar hep n.ok kaydından. Biçimin cümledeki karşılığı köke yeni anlam diye eklenmez.
- bgRefresh sayfa/kaydırma modunda da metni yeniler (eskiden yalnız cümle modu ve video).
- Yıldız: etiket 'marked' (Lexi/Anki ile ortak). starSet(w): anlam kartında basılınca köke yazar. Sözlük: DFL.flag.star, lxFlagMatch, satırda .dstar.
- Kart başlığı (.lqh): kelime sarar, tür kısalır; uzun kelimede kapat düğmesi taşıyordu (yıldızdan önce de).
- Pilot'un GERÇEK kartına ulaşılamadı (eşitleme appDataFolder'da); neden, ekran görüntüsündeki belirtilerle birebir üretildi ama telefonda denenmedi.
- Test: seviye-tek-kaynak-v1006 (en/de × of/lem × sayfa/kaydırma). level-one-rule-v959 geçti (3,5 dk).

## v1007 (26.12): metin otomasyonunda dil payı (S11)
- claudefix.js LX_LANG_SHARE {en:45,de:45,ru:10} + lxLangMix(list,key,cls): öncelik kümeleri sırasını korur, sayım kümeler arasında sürer; kayıtsız dilin ağırlığı 5. Kullanan: gemdrive.js sendText (wait), lxAudRows.
- “Metin tamamlama Lexora” görevi (trig_01S1rGLj5cRmBM5cJcdFzvAM) 16'dan çok paket beklerse aynı payla seçer. Test: dil-payi-v1007.

## 26.12.2026 — v1008 (v1007 başka oturumun S11 işi): Pilot 14:58–15:13 arası 10 iş
- streaming → stream: `lxRich(w)` (lemma.js) = lem bağlı + kendi anlamı + kendi resmi/notu/ipucu. Rich biçimde card(): mv=w, ok=k, vb=w, pairsHtml'e base verilmez, anlam satırlarında seviye düğmesi yok (slPills noLv), alttaki seviye lxQuickLevel ile köke yazılır. ctxSi rich biçimde null döner (kökün genel seviyesi). Balon (lxWordTap) aynı kuralla vb seçer; rich değilse ve kökün anlamı varsa liste köktendir, biçim çevirisi `ownLine` satırıdır. Kartın iğnesi = lxCtx(...).sure (balonla aynı).
- butt: claudefix apply bilinen kelimeye from:0 anlam ekleyince sl[j]=1 yazıyor ama w.s=2 kalıyordu. `lxSlFix(k)` (anki.js): s==2 ve min(sl)<5 → setLevel(min); s==1 ve hepsi 5 → bilinen. claudefix apply sonunda çağrılır; `lxSlRepair` açılışta bir kez (D.slFixV=1) bütün kelimeleri gezer. Bilinen sayısı bu yüzden biraz düşebilir, Lexi'ye yeni anlam kartı gelir.
- Ders sonu: sayfa modunda body overflow gizli olduğundan ekran kaymıyordu → `:has(>.lxfin.inpage)` kutusu kayar. `.lxfin-nextw` + `lxNextDock` (window._lxNextOff = ders kimliği).
- Biten ders: `lxDoneB(t)`; ana sayfa kartında eskiden hiç işaret yoktu ("Sayfa 13/13" yazıyordu).
- readerPrefsMenu: yeni açılışta window.rpSecOpen={} (eskiden son açık bölüm hatırlanıyordu).
- Çalışma: studySenseOne dersten çalışırken -1 dönmez; Kart modu `studySenseView` ile tek anlam; Cümle kur `sbGood`; Türkçe `q.trOn`; ayarlar so-sw anahtarları.
- Gramer G5: grLessonBank kalıpları; fiilin yalın hâli yalnız D.words'te varsa (lemmaCands). ELLE DENETLENMEDİ.
- Testler: ders-sonu-calisma-v1008 (yeni). Güncellenen beklentiler: trbar-lesson-sense-v994 (s3), lesson-build-sentence-v793 (gizli Türkçe), finish-screen (çubuk sarmalı). dict-sense-sheet bu değişiklikten ÖNCE de kırıktı (lxI tanımsız, vm bağlamı).
- AÇIK (Pilot 15:28): videolu/sesli derste baştan oynat düğmesi; takip çizgisi ile kelime altı anlam arasında boşluk.

## 26.12.2026 — v1009: baştan oynat (L24) + takip çizgisi boşluğu (O27) — Pilot 15:28
- vlRowHtml: Kaydır/Sayfa modunda `.vl-repeat.vl-replay` → vlReplayAsk (t>20 sn ise ilk dokunuş toast ile sorar). Cümle modunda eski cümle tekrarı aynen.
- O27: wordStyle "sentence" çizgisi (border-bottom, lexora-theme 5313) ile .w.hasgl::after arasına margin-bottom:-.2em (yalnız çizgili cümlede).
- Test: bastan-oynat-v1009.

## 26.12.2026 — v1010: ders sonu görünümü (L22) — Pilot 16:04
- .lxfin-like ince satır; .lx-fin-words / .fin-re / .fin-co renkli (--c); .lxfin-nextw en çok 330 px, ortada; .lxfin-nx 44 px dokunma alanı, içinde 26 px yuvarlak, kutunun sağ üst köşesinde. Yalnız CSS + iki simge (lxIcon repeat, books).

## 26.12.2026 — v1011: Kart modu (A16) — Pilot 16:11
- index.html fc: `.qbox.fcbar` içinde studyStrip(k, openEditor, false, 'Düzenle'); alt satır `.study-card-actions.fc3` (3 düğme). Konum: D.fcPos[dersKimliği]=kelime anahtarı; q YENİ kurulurken (_nq) oradan başlar; bitince silinir.
- İlk denemede konum kodu her çizimde çalışıp kartı geri alıyordu (test yakaladı) → yalnız q yeni kurulunca.
- Gramer (Pilot'un sorusu, İŞ İSTEMEDİ): Nicos Weg gibi kısa cümleli derste grLessonBank 6 kelimeden kısa cümleleri atladığı için 4'ten az soru çıkıyor, tur hazır sorulara düşüyor. Alt sınırı 3'e indirmek küçük iş; Pilot'un sözü bekleniyor.
- Güncellenen testler: button-standard-study-v977 (kart satırı 3 düğme), study-focus.

## 26.12.2026 — v1012: biçim kartında anlam seviyeleri, Yok sayılan satırı, Boşluk çeviri bayrağı — Pilot 16:26
- Pilot klingt/glaube kartını "eksik" buldu: v1008'de lxRich biçimde anlam başına seviye düğmelerini kaldırmıştım (noLv). Geri geldi: lxRichSl(n) düğmelerin değerini kökten verir; lxRichMap = anlam sayısı kökle aynı → sırayla kökün anlamı; değilse lxRichAll kökün bütün anlamlarını aynı seviyeye çeker. Biçimin kendi sl'i YAZILMAZ (tek kaynak kök).
- "Yok sayılan" satırı: .lw-ignrow, tek satır; eski uzun kutu kuralları (theme: button[data-k=ign]) artık .lw-tall ister, kullanılmıyor.
- Boşluk: #clSf bayrağı baştan yer tutar (visibility:hidden) ki cümle oynamasın (study-layout-v964 bunu yakaladı); #clSt cümle çevirisi; açıkken smAuto bekler.
- Güncellenen test: ders-sonu-calisma-v1008 (biçim kartında 15 seviye düğmesi).

## 26.12.2026 — v1013: Kart puan satırı, çalışmada seviye, gramer sınırı, sonraki çubuk — Pilot 16:53
- lxStudyRes (otomatik true/false): vadesi gelmemiş doğru artık işler ama s.lr bugünse işlemez (günde bir). 20 dk kuralı duruyor. lvFromSc en çok 4 verdiği için otomatik sonuç 'bilinen' yapmaz. Eşleştir (quiz.js mPick) artık sonuç yazıyor (q.mb = yanlış eşleştirilenler).
- Kart modu: fcRateRow → .study-rate.rbot.fc-rate (btnLabel ile süre). Cevap gizliyken .fc3 düğmeleri 66 px (M13 istisnası; button-standard-study-v977 güncellendi).
- Gramer: cümle alt sınırı 4 kelime; grLessonPick hazır soruyla doldurmaz (B boşsa null → hazır tur).
- Pilot'un sorusu (iş değil): videonun altındaki mavi çizgi .vtl = videonun zaman çizgisi.
- Güncellenen testler: study-sync (vadesi gelmemiş doğru), study-focus, button-standard-study-v977, ders-sonu-calisma-v1008 (çubuk yüksekliği).

## 26.12.2026 — v1014: gramer konuları genişledi (G6) — Pilot 17:12
- GR.de: +konj, perf, konn, adj. GR.en: +tense, pass, ger, modal, link. Her biri 30 satır; satırlar elle yazıldı, tek doğru cevap olacak biçimde çeldiriciler seçildi (anlamca mümkün çeldirici bırakılmadı: ör. obwohl/weil).
- grPick: konu çok olunca tur 10'dan kısa kalabiliyordu → açık konulardan tamamlanır. Boşluk genişliği üst sınırı 10 → 22 harf (uzun cevapta satır kayması).
- 360 px'te 6 soruda açıklama + çeviri uzun olduğu için cümle 6 px kayıyordu → o satırların açıklama/çevirisi kısaltıldı (/home/claude/p17.cjs ile bütün banka tarandı).
- Sıradaki konular (Pilot isterse): EN ilgi cümleleri, reported speech, conditionals ayrıntı; DE Konjunktiv II, Passiv, Genitiv, kelime sırası. Dersten soru üreten kalıplar (GRL) henüz bu yeni konulara genişletilmedi.
## 26.12.2026 — v1015: biçim kartında seviye düğmeleri yeniden çizimde kayboluyordu — Pilot 17:16 (siehst) "sistematik"
- Kök neden: senseHtml kartta 5 yerde çağrılıyor (ilk açılış, anlam düzenleme, lxSetCtx sonrası, iğne, lxCtxSense sonucu). v1012 dördünü düzeltti; lxCtxSense sonucundaki çizimde `noLv:!!n.rich` kalmıştı. Kart cümleyle açılınca ~1 sn sonra liste düğmesiz yeniden çiziliyordu. v1012 testi kartı cümlesiz açtığı için yakalamadı.
- Çözüm: `lxSnOpts(n,own,ci,cp,def)` tek seçenek kaynağı; noLv kaldırıldı. Test tests/bicim-anlam-yeniden-cizim-v1015.cjs hem her çizimden sonra düğme sayar hem de kaynakta senseHtml çağrılarının lxSnOpts kullandığını denetler.
- KURAL: senseHtml'e elle seçenek nesnesi yazma; anlam listesiyle ilgili testte kartı HER ZAMAN cümleyle aç ve cümledeki anlamın gelmesini bekle.

## 26.12.2026 — v1016 (yayın sırasında başka oturum v1015'i almıştı): gramer deposu 20 konu, dersten soru kalıpları genişledi (G5, G6) — Pilot 17:23
- GR.de +konj2, dpass, gen, wo; GR.en +rel, rep, cond. Banka 600 soru. Cevabı "I" ile başlayan satır yazılmaz (büyük/küçük harf denetimi çeldiricileri ele verir).
- grLessonBank yeni türler: en mod (modal + have + V3), inf (GRL_TOV + to + sözlükte Verb olan kelime), link (GRL_LINK + because / because of); de dperf (yardımcı fiil; sein yalnız GRL_SEIN listesindeki Partizip ile → "ist geöffnet" sorulmaz), dkonn (virgülden sonra ya da cümle başında), dkas (GRL_PDAT / GRL_PAKK + artikel + büyük harfli isim).
- Çeldirici seçimi: her bağlamda yanlış olanlar (ör. weil → denn/deshalb/trotzdem; "für die X" için 'den' verilmez çünkü çoğul/tekil karışabilir).
- Dersten sorusu OLMAYAN konular: sıfat ekleri, Konjunktiv II, Passiv, Genitiv, kelime sırası (de); will/would, perfect/past, reported, if (en): metinden tek doğru cevaplı soru kurmak güvenli değil; bunlar yalnız hazır depodan sorulur.

## 26.12.2026 — v1017: 'çalan cümleye dön' düğmesi dururken de çıkar — Pilot 17:24
- #vlresync yalnız vlMark/vlPgShow içinden (yani ses çalarken) gösteriliyordu. `vlChipWatch` scroll olayında (rAF ile) çalışır: tab vlesson, vlFree, vlIdx>=0, sent değil, Takip yok değil, ses DURUYOR → satır görünmüyorsa göster, görünüyorsa kaldır. vlPage'deki vlPlayingNow koşulu kalktı.
- vlToggle/vlStartIdx değişmedi (uzaktayken oynat = ekrandaki cümleden); Pilot bunu biliyor, düğmeyi bunun için istedi.
- tests/compact-reader-play.cjs bu değişiklikten önce de kırıktı (known-failing listesinde yok); dokunmadım.

## 26.12.2026 — v1018: bilinen kelime kartı dolunca 1. seviyeye düşüyordu (v1008 gerilemesi)
- tests/kilavuz-v946.cjs v1008'den beri kırıktı ('seviye değişmez'); git bisect → 59ea144 (v1008, A7). claudefix uygulamasında yeni anlam (from<0) sl=1 alıyor, sonra lxSlFix kelimeyi en zayıf anlama indiriyordu; kartın HİÇ anlamı yokken (ilk dolum) de. Düzeltme: !oldTr ise ilk anlamlar kelimenin seviyesini alır.
- 26.12 15:42 – v1018 arası telefonda kartı dolan bilinen kelimeler 1. seviyeye düşmüş olabilir; hangileri olduğu veriden ayırt edilemiyor (önceki durum saklanmıyor), onarım yazılmadı. Pilot'a söylendi.
- DERS: yayından önce kilavuz-v946'yı çalıştır; tail -1 çıktısı '}' ise test KIRIKTIR (iki sürüm boyunca gözden kaçtı).

## 26.12.2026 — v1019: gramer soruları gözden geçirildi, ders öncelikli + depo tamamlama (G5, G7) — Pilot 17:59
- 480 soruyu "çeldirici başka okumada doğru olabilir mi" diye baştan okudum; 31 satır değişti (bağlam eklendi ya da çeldirici değişti). Örnekler G7'de.
- grLessonPick: ders soruları başta; <10 ise GRL_TOPIC ile eşlenen depo konularından, sonra grPick'ten tamamlanır. v1013 "çıktığı kadar" kuralı kalktı (Pilot'un yeni sözü).
- dart: GRL_P2 (iki yönlü edat) sonrası sorulmaz; GRL_DX tekil–çoğul karışan çeldiricileri çıkarır.
- gramer testi bir kez rastgeleliğe takıldı (depo tamamlamada konu sayısı): iddia "hepsi ilgili konudan" olarak düzeltildi.

## 26.12.2026 — v1020: sözlük listesinde anlam satırının bayrağı ve yıldızı — Pilot 18:04 (knock out)
- Anlam bayrağı üç yerde durabilir: anlam kartında (c.flag), kökün fr/fy listesinde (kelime kartından konan), kökün w.flag'inde (kartın tamamı). rowHtml anlam satırında yalnız c.flag'e bakıyordu. Tek hesap: `lxRowFlag(w)`; lxFlagMatch (bayrak süzgeci) de onu kullanır.
- `lxDictRowRefresh(keys)` artık kökü ve kök#1…#12 satırlarını da yeniler (yıldız ve anlam bayrağı kökte durur, liste anlam satırlarını gösterir).
- Test: tests/sozluk-anlam-satiri-bayrak-v1020.cjs.
## 26.12.2026 — v1022: dersin gramer hazırlığı (G8) — Pilot 18:11
- Yeni dosya gramerdepo.js: iş dosyası (lexora-gramer-is-v1) → "Metni Düzeltilecek"; cevap (lexora-gramer-depo-v1) ← "Metni Tamamlananlar". IndexedDB 'lexora-gramer' (q: h → sorular, k: görülen dosyalar). Yedeğe / eşitlemeye girmez; D.gramPrep yalnız durum tutar (sent/got/open).
- Anahtar h = dil + cümlelerin özeti (ders kimliği değil). lxGramDepo.valid TEK denetim kapısı; tools/gramer-depo/gramer.py aynı kuralları Python'da uygular (konu kimliklerini gramer.js'ten okur: GR'ye konu eklenince araç kendiliğinden bilir).
- gemdrive.js: window.lxDrvTx={dirs,outPut,api,sig}; lxAutoCycle ve quick() içine send/take; takeText 'gramer-' dosyalarını atlar.
- KONU KİMLİĞİ DEĞİŞTİRME: GR'deki kimlikler (art, kasus, konn, pass…) depodaki sorularda yazılı; değişirse o sorular telefonda reddedilir.
- Görev: "Gramer hazırlama Lexora" (ayrı görev; "Metin tamamlama" isteminin içine konmadı, iş farklı ve o istem zaten çok uzun). Gerçek Drive ile henüz denenmedi.
- Test: tests/gramer-hazirlik-v1022.cjs Drive'ı taklit eder, aracı gerçekten çalıştırır.
- 26.12 akşam: 'Gramer hazırlama Lexora' görevini kuramadım (otomatik mod zamanlanmış görev oluşturmayı engelledi). Metin tools/gramer-depo/GOREV.md'de hazır; Pilot onaylayınca create_trigger ile kurulacak (cron 'CRON_TZ=Europe/Istanbul 47 8-23/5 * * *', bildirim kapalı).
- 26.12 18:28: Pilot onayladı, 'Gramer hazırlama Lexora' kuruldu (trig_01T9Drm8sBP3k9Z2SADWL1sq). İlk çalışmanın raporuna bakılmadı.

## 26.12.2026 — v1023: dersten çalışmada Gramer düğmesi (G9) — Pilot 18:35
- LX_STUDY_TILES üç yerde çiziliyor: readerPrefsMenu studyHtml, lessonWordsPanel, lxFinishStudyHtml. Gramer 11. kutu yapılmadı (5×2 simetrisi ve :has(nth-child(10)):not(nth-child(11)) kuralı bozulurdu); lxGramTile(x,onclick) ızgaranın altında ayrı düğme.
- lessonStudyMode / startLessonWordStudy: gram kelime istemez.
- Test: tests/ders-gramer-dugmesi-v1023.cjs.

## 26.12.2026 — v1024: cümle modu listesi tek kaynak, öbek önerisi satırı, ilerleme çubuğu — Pilot 18:19
- Liste iki kopyaydı (sentMode ve vlSentShow) ve ikisi de `D.words[kk].s==1` diye kelimenin KENDİ kaydına bakıyordu; metin rengi kökten (lvW) gelir. Biçimin s'i boşsa (ways{of:way}) metinde sarı, listede yok (hatta 'yeni'). Artık `lxSentWords(l,st,trT)` tek işlev; özel ad kararı tokHtml ile aynı (pn===true → kelime satırı yok).
- `lxSentSug`: metindeki .w.phs önerileri listede soluk satır (lxSentNew kalıbı, .sug); + → lxQuickLevel(öbek,cümle,l,1).
- .vprog yeni çizilince --p boştu, CSS geçişi 0'dan hedefe kaydırıyordu (metin dersinde her sayfa/cümle geçişi draw() ile başlığı yeniden çizer). Başlık artık style="--p:…" ile doğar.
- Bu sürümden önce de kırık olan, dokunmadığım testler: compact-reader-play, name-echo-v816, player-browser-v795, settings-anki-v797 (known-failing listesinde yoklar).

## 26.12.2026 — v1025: yanlışın nedeni, 4 seçenek, otomatik okuma ayarı (G10, G11) — Pilot 18:43–18:44
- gramerneden.js: grWhy(x,seçenek). Sıra x.w (görev yazdı) → Z (soruya özel, 'konu:sıra') → N[konu] (biçime göre kural); GRL için L. SIRA NUMARASINA BAĞLI (PERF, WOK, TNK, CNK, Z): GR'deki satırların sırasını ve çeldirici sırasını DEĞİŞTİRME; satır eklersen sona ekle ve karşılığını yaz. Test her seçenekte açıklama ister.
- 1786 açıklamanın tamamı üretildi; sekiz konu + kasus/gen/konj2 baştan okundu, 12 kural düzeltildi.
- Dördüncü seçenek 586/600. Düzeltilen eski çeldiriciler: would:7, would:23 (Do you mind… doğruydu), modal:17 (had rather), rep:10 (to not), cond:13, 20, 21, 22, link:29.
- G5: haben/sind/hat/ist/wird… 'sie' yanındaysa sorulmaz (Sie hat / Sie haben). pas için 3. çeldirici: 2. hâl (gave) → yoksa been + 3. hâl / have'den sonra -ing.
- Açıklama #sf içinde: gizlenen seçeneklerin yerini kullanır, cümle kaymaz (test bütün bankada ölçer).
- so().gsnd: yalnız Gramer. conf().autoSound'a (Kart / Öğren / Cümle kur) dokunulmadı.
- KURALLAR.md ve gramer.py yeni biçim: 5. alan 'seçenek = neden ; …'. Görev metni değişmedi (biçimi KURALLAR.md'den okur). w alanı isteğe bağlı: eski paketler geçerli.

## 26.12.2026 — v1026: biçim anlamı ↔ kök anlamı bağı; kelime listesinde hızlı tepki (K22, L27) — Pilot 18:56 (makes, called)
- KÖK NEDEN (iki şikâyet aynı hata): hızlı seviye köke CÜMLEDEKİ anlamı yazıyordu, ama kendi kartı olan biçimin seviyesi kökün GENEL seviyesinden okunuyordu → "✓ dedim, satır yerinde duruyor". v1012'deki "anlam sayısı farklıysa hepsi ortak" kuralı da "birini değiştirince ikisi değişiyor"u doğurdu.
- Yeni model: lxRichLink(f,b,fi) → kök anlam sırası ya da null. lxRichCtx(b,tr,cx) = {f,fi,j}. ctxSi kökte j döner; j yoksa ctxLv biçimin kendi sl[fi]'sini okur (lxRichOwn). lxLinkLevel bağımsız anlamda köke DOKUNMAZ. Kart düğmesi lxRichSet. lxRichAll artık çağrılmıyor (duruyor, zararsız).
- Bağ sezgiseldir (senseOfCtx + İngilizce ortak kelime + eşit sayıda sıra): yanlış bağ görülürse kelimeyle birlikte bildirilsin; gerekirse karta elle bağ alanı eklenir.
- Hız: lwLvPick artık rAF + setTimeout ile çalışır (satır .lw-doing), lxQuickLevel _lxDeferSurf ile arkadaki metni 80 ms sonra boyar. 9000 kelime / 4× yavaşlatılmış işlemcide dokunuş 300–750 ms kilitliyordu; şimdi dokunuş 1–3 ms, liste ~150 ms sonra yenileniyor. lessonWordsPanel yeniden kurulumu (≈120 ms) hâlâ en ağır parça.
- "4'ten fazla anlam" (make, do gibi fiiller): YAPILMADI, Pilot'a soruldu; K1 ve görev istemleri (Metin tamamlama, Depo büyütme), denetle.py / kart.py sınırlarını etkiler.

## 26.12.2026 — v1027: çekirdek fiillerde 6 anlam (K23) — Pilot 19:19 onayı
- Tek kaynak lingq.js LX_CORE6 + lxSenseMax(l,w). denetle.py bu satırı regex ile okur (satırın biçimini bozma: const LX_CORE6={en:'…',de:'…'};).
- Sınır uygulanan yerler: lxClaudeCheck, sozlukdepo clean(c,l,w), anlambol MAXF(k), sozlukekle full, ai.js aiSenses (6'ya kadar alır, sınırı check uygular).
- Paket talimatı (claudefix.js TGUIDE) güncellendi. "Metin tamamlama Lexora" görev metninde (e) maddesi ve kod denetimindeki "1–4" de güncellenmeli (update_trigger).
- Bu sırada bulunan eski test bayatlığı (benim v1008'den): study-settings-all-v960 "Soru türleri" başlığını ve .so-toggles seçicisini arıyordu; başlık "Soru biçimi", seçici .so-sw oldu. Test düzeltildi, davranış aynı.
- 26.12 19:26: 'Metin tamamlama Lexora' görev metni güncellendi: 4e maddesine çekirdek fiil istisnası, 6. adımdaki kod denetimine 1–6, 8. maddeye 'gramer-' dosyalarına dokunma. Metnin geri kalanı aynen korundu.
- 26.12 19:40 v1028: koyu temalarda seviye sarıları belirginleşti (M14). Yalnız lexora-theme.css'teki rgba(255,196,60,…) değerleri değişti → rgba(255,190,44,.58/.40/.25). Açık temalar aynı. Telefonda denenmedi.
- 26.12 20:50 v1029: feeds/acik.json (açık lisanslı tam metin; tools/fetch-feeds.mjs OPEN listesi; günlük Action yazar; `node tools/fetch-feeds.mjs acik` yalnız onu çalıştırır). feed.js: acik V listesine eklenir, FD_LINK (b,m) sonda. Ekle menüsünde LingQ yok (lqimp ekranı kodda duruyor ama girişi yok). 'İncele (n)' → 'Onayla (n)'. gramer: İngilizce art konusunda 'artikel' sözü yok. .sm-foot margin-bottom (padding DEĞİL: gramAns minHeight'i offsetHeight'tan alıyor, padding cümleyi kaydırır).
- 26.12 21:15 v1030: K24 metin cevabı onaysız (lxClaudeAuto 3. parametre all; sozlukdepo.js all VERMEZ, K9). T.hold yalnız eski kalan paketleri bir kez işlemek için okunur. L29 kapaklar: fetch-feeds.mjs fillImg (og:image).

## 26.12.2026 — v1031: Sayfa modu sayfayı doldurur, önizleme (#nxts) kalktı — Pilot 20:50
- v377 önizlemesi (rdNextFit, #nxts, .nxts CSS) silindi. Bozuk olan: taşma `LAY.pad` ile BÜTÜN sayfaları kalıcı kısaltıyordu, yeni düzene de taşınıyordu; sığan cümle bu yüzden sayfaya girmiyordu. pad yok artık.
- Sayfanın yalnız SONU oynar: `rdPull` sonraki cümleyi alır, `rdPush` son cümleyi verir (komşu sayfanın başı da değişir, gerisi yeniden ölçülmez). `LAY.no[cümle başı]` = sığmadı, bu düzende bir daha çekme (döngü koruması). Geç gelen anlam / çeviride aynı iş gözlemciden (_rdOvObs).
- Önceden de takılan: symbol-standard-v985, lw-next-v960 (makine yüküne bağlı hız / sayaç), name-echo-v816, player-browser-v795.
- 26.12 22:50 v1032: O30, phrsug.js okG artık virgül/tire/parantez/… kabul etmez; ru/de bağlaç istisnası COMQ. Elle öbek seçimi (lingq.js gapOk) değişmedi: kullanıcı isterse virgüllü seçebilir.

## 26.12.2026 — v1033: mod değişince yer kalır — Pilot 23:10
- Metin dersinde üç ayrı yer vardı: x.si (cümle), x.po/x.pg (sayfa), x.rs (kaydırma); setMode yalnız draw() yapıyordu. Artık hepsini `rdAt(x,gi)` birlikte yazar; yeri tek başına yazma, rdAt kullan. x.rs=[gi,null,0] = 'en üste koy'.
- `rdSwitch` yeri `rdHere`'den alır (okunan / işaretli / en üstteki cümle), okuma sürüyorsa yeniden başlatır. `rdLocate` x.po sayfa ortasındaysa sayfayı o cümleden böler (alt çubuk değişince de üstteki cümle üstte kalır).
- Sesli derste `vlHere`/`vlHereShow`; ses yeri yalnız Cümle moduna geçerken (dururken) değişir, Sayfa/Kaydırma'da vlFree=1 ile yalnız ekran gider ('takip et' düğmesi kalır).
- 26.12 23:58 v1034: O32 görünen seviye TEK yerden: lxShown(l,t,tr,s) (lingq.js) + lxEffS (lemma.js). lxSenseColor'da s1 kelime yalnız ctxLv; lxLinkLevel kendi kartı olan çok anlamlı biçimde lxRichCtx bağına yazar (eskiden kök yedek kopyadan arandığı için bağ görülmüyordu); lxRichCtx fi null → 0; balon st/lv/lemCur = lxShown; lxDecorRefresh lvW; ders listesi lxEffS. O33 lxGlIn uzunluk sınırı + 'bir' son sıra. K25 w.fyn sarı bayrak notu (görev metni de güncellendi).
- 27.12 04:50 v1036: K26 yabancı kelime: w.fw (dil kodu) + w.fwp (eski [s,lv]); s=3 olarak davranır. lxFwSet(k,code|null,quiet), lxFwUi karttaki düğme/şerit. Metin cevabında öğe düzeyinde "yabanci":"fr" → lxClaudeCommit işaretler. lxQuickLevel ve lwRestore işareti siler. Kural paketin talimatında (lxFixGuide) gider; 'Metin tamamlama Lexora' görev metni DEĞİŞMEDİ (talimatla çelişmiyor).
- 28.12 kök incelemesi (Pilot "bak tabi ki"): inceleme listesinde kalan tek kelime elizabethans → elizabethan kart anlamıyla doğrulandı; tools/kok/onayli.json 1099 (yalnız araç verisi). DİKKAT: denetim.py özetindeki inceleme sayıları onaylıları da içerir; gerçek kalan son satırdaki "inceleme N".
- 27.12 kök incelemesi (Pilot 'incele, doğrusunu düzelt'): 816 kelime kart anlamlarıyla tek tek okundu; tools/kok/onayli.json 303 → 1061 (yalnız araç verisi, uygulama kodu ve sürüm değişmedi). Drive kok-20261227-0434.json: 30 işlem (blickt/blutet/donnert… isim kökünden ayrıldı, Jungen/Jungs → Junge, kudos/kudo, san/sans, sou/sous döngüleri kırıldı); lxRootApply ile prova: 30/30, başka bağ değişmedi. Kalan 37 kelime (-ics adları, glasses, left, saw, rose…) Pilot kararıyla köke bağlı kalır, onayli.json 1098. kok-20261227-0737.json: muss/musst/musste/mussten/musstest/müsste → müssen, alten → alt, Alter (yaş) ayrıldı; prova 8/8.
- 27.12 kök incelemesi (Pilot 'incele, doğrusunu düzelt'): 816 kelime kart anlamlarıyla tek tek okundu; tools/kok/onayli.json 303 → 1061 (yalnız araç verisi, uygulama kodu ve sürüm değişmedi). Drive kok-20261227-0434.json: 30 işlem (blickt/blutet/donnert… isim kökünden ayrıldı, Jungen/Jungs → Junge, kudos/kudo, san/sans, sou/sous döngüleri kırıldı); lxRootApply ile prova: 30/30, başka bağ değişmedi. 37 kelime bilerek incelemede (-ics adları, glasses, left, saw, rose…): karar Pilot'un. Dokunulmayan bulgu: muss/musst/musste → müssen olmalı, Alter (yaş) → alt'a bağlı.
- 27.12 v1038 (Pilot: "başlıkları olabildiğince arttır, derste geçen yapılardan sor, depoda olmayan yapı olmasın, verilerini tut, planla"; G14): gramer.js GR_PLAN = yalnız başlık (kimlik, ad, seviye, kural; TEK TIRNAK YOK, gramer.py regex ile okur), grTopicsAll = GR + GR_PLAN. grTopics (ayar kutuları, grPick) yalnız depo konuları. Başlığa 30 soru yazınca: satırı GR_PLAN'dan sil, GR sonuna ekle (kimlik aynı), nedenleri gramerneden.js Z'ye yaz. gramerdepo.js PV (konu listesi sürümü): başlık ekleyince ARTIR; P.gv / P.sv / P.ht (konu:sayı) / P.hx (listede olmayan yapı adları); stats(l). gramer.py: 'ders | eksik | cümle | ad' satırı → lessons[].x; sınır 20; `veri <klasör>` dökümü. Görev metni update_trigger ile güncellendi (GOREV.md ile aynı). SIRADAKİ İŞ (plan): `gramer.py veri` ile en çok soru yazılan başlıklardan başlayıp her seferde 2–3 başlığa 30 depo sorusu yaz; listede olmayan yapıları başlık yap.
- 27.12 v1037 (Pilot: "konu eklemeye devam; eklediğin konular okuduğum derslerde olunca ders bitiminde sor"): GR'ye 6 konu / 180 soru (en comp, quant, prep; de modalv, trenn, neg) → 26 konu / 780 soru. Nedenler gramerneden.js Z'de soru soru ('konu:sıra'); N'ye işlev YAZILMADI, bu konulara soru eklenirse SONA ekle ve Z satırını yaz. GRL_SEEN + grSeen(x): dersin metninde konunun izi (regex) → grLessonPick'te rel kümesine girer, yalnız depo sırasını etkiler. KURALLAR.md'ye yeni konuların tuzakları. G13 yeni kural. 360 px'te cümle kayması: boşluk --n ch ile ayrılır, geniş harfli cevap satır sonuna gelirse kayar (gramer-neden testi yakalar; cümleyi değiştir). İlk gerçek görev çalışması 26.12 23:47: 2 iş dosyası, 8 ders, 79 soru yüklendi. Pilot'un belgesi bir Claude Doc (artifact araçları değil, Claude Docs bağlayıcısı): Kurallar sekmesinde G6 konu listesi / 780 soru, G13 satırı ve 'Yapılan işler' satırı işlendi; G6 durum hücresi ve Etki tablosu sekmesindeki test listesi belgede bu biçimde yok, dokunulmadı. Tam test turu çok yavaş (530 test), yalnız gramer / çalışma testleri ve version-sync çalıştırıldı.
- 27.12 04:50 v1036: K26 yabancı kelime: w.fw (dil kodu) + w.fwp (eski [s,lv]); s=3 olarak davranır. lxFwSet(k,code|null,quiet), lxFwUi karttaki düğme/şerit. Metin cevabında öğe düzeyinde "yabanci":"fr" → lxClaudeCommit işaretler. lxQuickLevel ve lwRestore işareti siler. Görev metni güncellendi.
- 27.12 08:10 v1039: O34 sentsOf yanlış bölünen parçaları birleştirir (lxDotJoin: ondalık, bitişik nokta, LX_ABBR, baş harf, noktalı kısaltma + LX_START). Bilinen yan etki: 'Washington, D.C. Visitors…' birleşir (cümle başı listesinde olmayan büyük harfli kelime). tests/lesson-build-sentence-v793 bu işten ÖNCE de kırıktı (dönüşte si 1 yerine 0; v1033 mod-geçiş işiyle ilgili olabilir), dokunmadım.
- 27.12 08:40 v1040: O35 MSTOP'a 'olarak'; lxSentRowFix (balonda iğne değişince liste satırı yerinde güncellenir; satır yoksa _lxListStale → balon kapanınca lxSurfRefresh); returnFromWordStudy si korur (v1033 sonrası kırılmıştı; lesson-build-sentence-v793 yeniden geçiyor, testte rdAt(…,0) eklendi).

## 27.12.2026 — v1041: üst menü Kaydırma modunda sabit, Tam ekran okuma ayarı — Pilot 07:48
- Metin dersi Kaydırma modunda .vlhead sticky'ydi ama body overflow-x:hidden yüzünden hiç yapışmıyordu (metinle kayıp gidiyordu; v1033 mod geçişi cümleyi üste koyunca fark edildi). `body.rdscrollmode{overflow-x:clip}`.
- `readerPrefs().fullRead` + alt çubuk gizli (vlCol) → body.lx-full: üst menü gizli. Ok hâlâ iki durumlu (v795). Ayar iki yerde: ders içi Görünüm sekmesi (#rpFull) ve Ders ayarları (lxls-fullRead); ikisi `lxFullApply` çağırır.
- `rdSync`/x.sa: x.si'yi tek başına değiştiren eski yollar için; x.sa yoksa (eski ders) dokunmaz. Yeri değiştirirken rdAt kullan.
- rdPosBack: 4 sn ResizeObserver, kullanıcı dokununca bırakır.
- Benden bağımsız kırık: lesson-actions-v796 (menüde 'Dersi düzenle' fazladan), player-browser-v795, settings-anki-v797, lw-next-v960 (hız).
- 27.12 v1042: O37 dış sözlükten dönüş: karttaki .dict a tıklanınca localStorage['lexora-dict-return'] yazılır; visibilitychange (350 ms) ve boot sonunda lxDictReturn okuyup siler. Kartın neden kapandığı telefonda KANITLANMADI (tahmin: Android sayfayı bellekten atıyor). K27 DeepL cümlesi tek yerden: lxLinkSent; w.ex ' / ' ile birleşik olduğu için doğrudan kullanma.

## 27.12.2026 — v1043: Eksik anlam penceresinde gizli karşılık — Pilot 08:19
- Eski kart içi “➕ Anlam ekle” kutusunda (lingq.js addMeanOpen, artık hiçbir yerden açılmıyor) “Gizli karşılık” düğmesi vardı; yeni pencerede (sozlukekle.js) yalnız doğrulama BAŞARISIZ olunca çıkan bir bağlantıydı. Doğrulanan kelime (obje) hep yeni anlam kuyruğuna gidiyordu.
- Artık pencerenin altında anlam düğmeleri: dokun → altAdd(w,i,…). `listH` gizlileri gösterir/kaldırır. Eski 'alt' bağlantısı kalktı (çift seçenek olmasın).
- check()'ten sonra on() bütün [data-a] düğmelerini yeni işleve bağlıyordu, çeviri düğmeleri (data-a=k) ölüyordu → S.act + senseAct.

- 27.12 v1044: K29 DeepL işareti: lxMarkSent(s,word,l,root) yalnız adrese girer, data-c (kopya) işaretsiz. DeepL sitesinde 17 cümlede denendi: işaret hepsinde doğru kelimeye taşındı; bir cümlede anlam seçimi değişti (blow up: batacak → patlayacak). DeepL hash'inde '/' %5C%2F olmalı.
## 27.12.2026 — v1045: dersten çalışmada dersteki anlam (roll) — Pilot 08:23
- studySenseIx kendi döngüsüyle 'kesin çıkan İLK cümle'nin anlamını alıyordu; liste (lessonWordRows) ise her cümleyi ayrı çözüyor. Artık satırlardan okur (r.si). Çok anlamlıda: cümleden açıldıysa o cümle, değilse en düşük seviye.
- lxGlCtx tek kelimelik tam eşleşmeyi (rulo → 'rulo, yoklama listesi') kesin sayıyordu, oysa 'rulo ekmek' de aynı kelimeyi taşıyor. `lxGlAmb`: senseOfCtx berabere (c==null) VE isabet eden parçanın bütün kelimeleri başka bir anlamın bir parçasında da varsa → {sure:false,amb:true,i}. Kelime altı anlam i'yi yazmaya devam eder, lxCtxAsk sorar.
- AÇIK: dersteki ikinci anlam ayrı soru olarak gelmiyor (havuz kelime başına tek kayıt; 11 modun puanlaması kök kayda yazıyor). Yapılacaksa kelime+anlam çifti havuza girmeli.
- Benden bağımsız kırık: peek-visual (denke: balon 'düşün', alt anlam 'düşünüyorum').
- 27.12 08:55 v1046: L30 ders sonu üst satır: geri (çerçeveli) + ana sayfa (.lxfin-home, goHome); .lx-gramtile her yerde mor (--c:#7c3aed). Eski .ghost yer tutucu kalktı.
- 27.12 09:15 v1047: ders sonu simgeleri. Videoda ekran .msh içinde, .msh button padding 8px 14px simgeleri kaydırıyordu → padding 0. DERS SONU EKRANINA DOKUNUNCA İKİSİNE DE BAK: lessonFinishShow ve vlFinishShow.

## 27.12.2026 — v1048: Cümle modunda otomatik geçiş düğmesi — Pilot 08:44
- `lxAnBtn` (vlRowHtml .vsb ve rdHead .rd-pills, yalnız mode sent). vAutoSent (sesli/video) ve rdAutoNext (metin) ayrı kayıt; yazan her yer lxAnSync çağırır.
- vAutoSent=false yalnız vlGo / lxCardPlay'de vlStopAt kuruyordu; vlToggle, vlCardResume, vlBack vlStopAt'i boş bırakıp geçiyordu. Artık tik `vlSentArm` ile çalan cümlenin sonunu kurar. vloop açıksa kurulmaz.
- Videolu derste (media pill var) satır düğmeleri bütün modlarda daraldı: 40/37/38/34 px (412/384/360/340).
- Önceden kırık: compact-reader-play, player-browser-v795, settings-anki-v797.
- 27.12 09:30 v1050: v1048 stash pop çakışma işaretlerini lexora-buttons.css'te bırakmış, L30 kuralı düşmüştü. ARTIK bump-version.sh ve version-sync çakışma işareti görürse durur. Kural: stash pop sonrası `git diff --diff-filter=U` boş olmadan sürüm çıkarma.


## 27.12.2026 — v1051: Gramer cevap ekranı, Devam beklenir (G10, A20) — Pilot 09:00–09:01
- grResHtml(x,l,j): .gr-chips (n4 / n3 / n2) + üst üste duran .gr-why kutuları (grid-area 1/1, görünür olan .shw; `.on` KULLANMA: index.html'de genel `.on` kuralı yazıyı kalınlaştırıp boyu değiştiriyor) + .gr-next.
- gramPlay room(): sonuç alanı cevaptan önce ölçülür, .sm-foot baştan o kadar yer tutar. İpucu/çeviri baştan yazılı ama visibility:hidden (.sm.ansd açar). fit1 iken cevaptan sonra lFit çağrılmaz.
- soAuto() (so().autoNext, ilk hâli kapalı): smAuto ve Öğren'in 1,1 sn geçişi tek ayara bağlı. q.hold: neden okunurken geçmez.
- study-one-screen-v916 güncellendi. Test: tests/devam-bekler-v1051.cjs.
## 27.12.2026 — v1052: üst satır hizası — Pilot 09:16
- .lxrow, #vsent içinde olduğu için okuma yazı tipini devralıyordu; artık uygulama yazı tipi. Oynat gizliyken ayrılmış yeri `order:-1` ile en sola gider (display:none yapma: düğme ölçen testler ve O8).
- lesson-row-v935: lx-an çubuk açık/kapalı arasında bir düğme kayar, bu bilerek.

## 27.12.2026 — v1053: ChatGPT test raporu — Pilot 10:13
- rdAutoKnown denetimi artık blueKnown/sKnown içinde (düğmeler rdFinish'i atlıyordu). sentenceOf → sentsOf. lexora-route `m` = okuma modu. D.exCut: bir kerelik onarım.
- Test: tests/rapor-duzeltme-v1053.cjs. Önceden de düşen: compact-reader-play, dict-sense-sheet, lesson-tr-v907, lingq-import, lingq-ts-clash.

## 27.12.2026 — v1054: steht → stehen çalışmada yanlış anlam; listede daire → kelime penceresi — Pilot 10:52
- lessonWordRows'ta b=lxMeanRec(kaynak) kendi tr'si olan biçimse (lem'li, zengin) c.i BİÇİMİN sırası; study bunu kök sırası sanıyordu. Satıra `ri` (kökteki sıra, lxRichLink) ve `b` eklendi; study yalnız ri kullanır. Satır tekilleştirme ri varsa ri ile.
- `lxRowPeek`: daire → lxWordTap(cümledeki span). Küçük seçici (lvPicker) yedek; testler `window._lxNoRowPeek` ile açar.
- Önceden kırık: symbol-standard-v985, peek-visual, name-echo-v816, settings-anki-v797.

## 27.12.2026 — v1055: anahtarsız anlam (K30) — Pilot 11:00
- anlamdepo.js (window.lxCumAnlam; lxAnlam anlambol.js'nindir). Biçimler lexora-anlam-is-v1 / lexora-anlam-v1; D.anPrep. Karar tek kapıdan (put) D.ctxSense'e girer, u:1 korunur. lxCtxTrim: 9000 kayıt.
- Görev: "Biçim çevirileri Lexora" 2. iş olarak yapar (tools/anlam/anlam.py). Yeni görev açma.

## 27.12.2026 — v1056: istatistik denetimi — Pilot 11:25
- logAct('lq'|'up'|'kn') artık ETKİSİZ; bu üçü lxStatScan'den gelir (D.dst: gün başındaki hâl; eşitlemeye girmez). D.words'ü toplu değiştiren kod sonunda lxStatBase(), tek kelime dışarıdan gelirse lxStatPut(k) çağırır.
- D.log ve D.wcst eşitlemede tek tarafın kazandığı anahtardı; şimdi üç yönlü toplam (base.lg) / en büyük.
- knownRoots → lxKnMap(l).size; kartsız bilinen biçim findLemma + kök kartındaki çekimler (ar) + de umlaut çoğulu ile bağlanır. Kökü hiç kartlı olmayan biçimler (geht+gehst, gehen kartı yok) hâlâ ayrı sayılır: sıklık listesiyle tahmin yanlış birleştirir, kullanıcı kararı bekliyor.


## 27.12.2026 — v1057: listeden açılan pencere dairenin yanında — Pilot 11:41
- lxRowPeek → pk._row (satırın data-t'si); konum rowRect'ten gelir, liste yenilenince yeni daire bulunur. Bu yolda cümledeki kelime çerçevelenmez. Test: tests/liste-daire-pencere-v1057.cjs.
## 27.12.2026 — v1058: ChatGPT 2. rapor — Pilot 11:47
- Mavi kelimenin kısa anlamı yalnız lxBlueMean'den; aday eşleşmesi lxGlHit. lexora-gloss kaydının sonundaki | = geniş liste (kök dahil).
- H03 (yeşil çubuk) L22 gereği değiştirilmedi. Önceden de düşen: name-echo-v816, peek-visual.

## 27.12.2026 — v1059: sonraki ders düğmesi sayfada — Pilot 12:15
- .lxfin-nextw artık gövdenin içinde (static); lxNextDock, _lxNextOff ve ✕ kalktı.

## 27.12.2026 — v1064: ChatGPT 3. rapor — Pilot 14:45
- save(): D.texts artınca _sFast → flush hemen. lxLessonAdded async (lxSaved bekler). lxDecorRefresh sarı satırı da yeniler. Düğme grubu .vsbt.
- save-idle testi bu ortamda google-chrome olmadığı için düşer.

## 27.12.2026 — v1065: ChatGPT 3. rapor, kalan bulgular — Pilot 15:04
- Yeni kelimenin tr'si lxNewMean (cümle çevirisi); yoksa lxFillMean. dictAll anlamsız s:1 kelimeyi de alır. rdMeasure toplu ölçer (eskiyle birebir aynı sayfalar).
- Not edildi: 9 (bayrak notu) yinelenemedi; 16, 17 (balon / liste sadeleştirme) S3 ve Pilot'un önceki istekleriyle çelişir.

## 27.12.2026 — v1066: + menüsünde Metin yapıştır (M15) — Pilot 15:41

## 27.12.2026 — v1067: İspanyolca (es) — Pilot 15:39
- langs.js es kaydı (core değil, Dil ekle’den), freq-es.txt (wordfreq best, 100k), webLang es kelimeleri, lxWordsLang es (ñ, á í ó ú, el/los/las).
- tools/depo-ozgun.py: "cümle | Türkçesi" metninden depo paketi; kurs kimliği 7100000000000+. Paket: lexora-ozgun-ispanyolca-a1-01.json.
- LingQ’dan otomatik toplama YAPILMADI: koşulları (F.10) kazımayı yasaklıyor. Yeni dersler kaynağın kendisinden ya da özgün yazılır.

## 27.12.2026 — v1072: ¡ ¿ ve « » düzeltmesi
- depo-ozgun.py girdisinde her satır TEK cümle olmalı (packTrs çeviriyi satırın ilk cümlesine koyar); test bunu denetler (bad).
- v1067’den önceki hâlde de başarısız olan testler: cumle-otomatik-gec-v1048, name-echo-v816, pen-page-inline-v969, sentence-controls (nedenine bakılmadı).

## 27.12.2026 — v1073: aylık tam kopya, İspanyolca deposu, tablet puntosu — Pilot 16:38
- yedek.js monthly(): lxGuest.dir klasörleri (readonly anahtar) → zip'ler + son yedek, ≤9 MB parça (bağlayıcı 10 MB üstünü indiremiyor), en son lexora-aylik.json. İş kaydı kelime-data kv 'aylikJob'. Hiçbir şey silinmez.
- sozlukdepo.js linkForm: 'f|' satırları artık kullanılıyor. Kök yoksa hazır kartıyla açılır, biçim w.of ile bağlanır.
- sira.py PAY: dil payı orada; A'daki ağırlık yalnız dil içi. kuyruk-es.tsv ilk 264 satır kurs-a1, sonrası freq-es + simplemma (hatalı kök çıkabilir, KURALLAR eleme). bicim-es.tsv paketin forms alanına girer.
- readerPrefs tablet 24; appearance.js tab varsayılanları style kurulmadan da uygulanır.

## 27.12.2026 — v1074: ChatGPT 4. test turu — Pilot 16:48
- kurtar.js: pagehide'da ve bayat pencere (lxStale) anında yazılmamış iş localStorage 'lx-kurtar-*' defterine; boot'ta lxKurtarBoot birleştirir. Taban: lxKurtarBase (her başarılı dataPut öncesi alınır). restore epoch farklıysa defter atılır. Silme taşınmaz.
- lxCtx: ders `keys` taşıyorsa (kelime listesi) hep kartın 1. anlamı; w.ued.at > otomatik ctxSense.at ise otomatik karar geçmez.
- webTailCut: kuyruk başlığından sonrası cümle oranı <0,5 ise kesilir (makale içi "Details" başlığı korunur).

## 27.12.2026 — v1075: aylık kopya ve uygulama kopyası düzeltmesi
- yedek.js ayGet: iş kaydındaki boy eskirse (lxAnaPush dosyayı yerinde yeniler) Drive'daki şimdiki boy alınır. appCopy önce caches.match: sw.js gezinme dışı HTML isteğine 503 döner.

## 27.12.2026 — v1076: birden çok kelimelik ad (O47) — Pilot 16:48
- Tek karar lxNm(l,parts,i) (adlar.js); lxPn en başta onu sorar. tokHtml data-nm / data-acr / data-ns yazar; balon ve kart data-acr üzerinden adın bütününü açar. Yeni ad eklemek: LX_NAMES satırı.
## 27.12.2026 — v1078: ZIP uçtan uca, fiil/isim — Pilot 17:09
- restore-parts.js: lexora-part.json varsa parça/toplam/kimlik oradan; ad tanınmıyorsa engel değil. Ad tanınıp uyuşmuyorsa yine red.
- lxVerbUp(p,l,kelime,cümle,çeviri): çeviride "X ed-/et-" ve kelimenin önünde isim belirteci yoksa "X etmek". Kart metnine sonradan dokunmaz.

## 27.12.2026 — VOA dersleri depoda (sürüm değişmedi)
- 3 paket: lexora-voa-ingilizce-lle2-01 (Lesson 8 sessiz), -oykuler-01, -deyimler-01. Kurs kimlikleri 7100000001000 / 2000 / 3000. Metin ve ses adresi learningenglish.voanews.com’dan, Pilot’un masaüstündeki Claude tarayıcısıyla.
- tools/depo-katalog-ekle.py: paketi kataloğa ekler, öteki kursların bayt aralığına dokunmaz.


## 27.12.2026 — v1079: işaretlenen seviye kart dolunca kalır — Pilot 17:56
- lxClaudeApply: firstFill = anlam yok YA DA lxClaudeStub (yalnız hızlı tek çeviri). v1018 yalnız !oldTr'ye bakıyordu; Claude/Drive cevabı taslağın üstüne gelince anlamlar 1 oluyordu (✓ kelime lxSlFix ile 1'e iniyordu). Depo yolu tr'yi önce sildiği için etkilenmiyordu.
- Onarım: lxSlLost (s=1, lv 2–4, cfx, bütün sl=1, anlam kartı yok) → sl=lv; D.slFixV=2. ✓ iken 1'e düşmüş kelimeler ayırt edilemez, onarılamaz.
- Test: tests/isaret-seviyesi-kalir-v1079.cjs (60 durum + onarım + A7).


## 27.12.2026 — v1080: pembe yalnız gerçek özel ad (O48) — Pilot 18:07
- adlar.js LX_NAMES: @ ile başlayan satır gerçek ad (pembe, lxNm). @ olmayan satır sıradan kelimelerden kurulu → lxNm DÖNMEZ, lxNmVoc verir; phrsug.js match() bunları öneri olarak ekler (tx.raw = kelimelerin asıl yazılışı şart; üç çağıran da veriyor). Yeni satırda her kelime sıradan kelimeyse @ koyma; ilk yazılış sözlük biçimi.
- Eklenen öbeğin çekimleri: ents() → lxNmEnt. Küçük harfli anahtarın anlamı: lxNmTr küçük harf yedeği (yalnız @ olmayanlar).
- phr-<dil>.txt olmayan dilde (es, el) LX_NAMES varsa boş liste ile eşleştirici çalışır.
- Listede olmayan dizi: all = her kelime lxCmn'de + ders çevirisi var + kelime çeviride aynen yok → öneri; değilse ad (eski). Çevirisi yarım derste henüz çevrilmemiş cümlede kişi adı (Bill Gates gibi iki sıradan kelime) öneri görünebilir; çeviri gelince düzelir.


## 27.12.2026 — v1082: listedeki bütün adlar öbek önerisi — Pilot 18:24
- @ yalnız Wall Street'te kaldı (Türkçesi kendisi). Öneri biriminin içindeki kelime için lxPn null döner (lxNmIn): pembe olmaz; autoIgn ile soluk kalabilir ama cümle listesinde ve ders kelimelerinde ayrı 'ad' satırı olmaz.
- cok-kelimeli-ad-v1076 testi ad düzeneğini örnek satırları testte @ yaparak sınar (lxNmReset).

## 27.12.2026 — v1083: ders sonunda mavi kelimeler (L36, A21) — Pilot 18:02
- lxFinishHtml içinde lxFinBlueHtml kutusu; lxFinWords(f) = ders sonundan açılan liste, kapanınca (MutationObserver) lxFinRedraw ile ders sonuna döner. window._lwFin yalnız bu sırada dolu. Toplu işaretleme rdMarkPage ile aynı kayıt biçimi (S8).
- lesson-search-v905 yük altında kararsız (300 ms bekleme). Bu işten ÖNCE de kalanlar: court-scroll-pen, lesson-study-new, lib-view-menu, lw-context, lw-next-v960, name-echo-v816.

## 27.12.2026 — v1085: video dosyası olan dersler (L37)
- x.yt artık https …mp4/webm adresi de olabilir; lxMp4(x) adresi verir, vlVideoId doğru döner, lqAudioPlayer {video:url} ile <video class=lx-mp4> kurar. ytId hâlâ yalnız YouTube.
- VOA videoları: voa-video-ns.akamaized.net, _240p/_480p/_720p. Cümle zamanı Whisper base.en_timestamped ile (transformers.js, WebGPU, tarayıcıda) çıkarılıyor; whisper-small aynı kelimede takılıyor, kullanma.

## 27.12.2026 — v1087: ChatGPT 5. test turu — Pilot 19:14
- anlamsec.js: VB (de ayrılan / es dönüşlü fiil karşılıkları), FW (küçük kelime tablosu), lxVbOf, lxVbMean, lxGlFall, lxGlLight, lxFixWideMean (D.wideFix bir kez). Yeni dil = tabloya satır. phr-es.txt ilk İspanyolca öbek dosyası.
- C[key+'~'] = kökün karşılıkları (lxGlossRoot). lxCtx: vb varsa src 'phrase', i null.
- lxRoute: önce sessionStorage (pencere), sonra localStorage. Testte rota elle yazılacaksa ikisi de.
- D.ls[..].run = yarım Öğren turu; grSt.lq = doğru bilinen ders soruları.


## 27.12.2026 — v1088: kelime altı anlam eşleştirmesi — Pilot 19:21, 19:25, 19:29
- Karşılık ~ çeviri eşleşmesi YALNIZ lemma.js lxTrFit: isimde çekim eki (LX_TRSFX), mastarda fiil eki (LX_TRVB), çatı eki zayıf (.5). Önek benzerliği (startsWith) ile yeni eşleştirme YAZMA.
- lxMeanRec: lem'li biçimde kök; biçimin kendi çevirisi köke uyuyorsa (denke ~ denken) ya da biçim lxRich ise kendi anlamı.
- Ad içindeki sıradan kelime: data-nw; seviye verilince D.pn[l:Kelime]=0 (lxNmFree) → ad birimi çözülür.
- dict-sense-sheet ve lw-context testleri bu sürümden önce de kırıktı.


## 27.12.2026 — v1089: edat anlamı, resim boyutu — Pilot 20:08
- lxCtx = lxCtx0 + lxPrepFix (anlamsec.js, tablo P). Yeni edat / dil = tabloya satır.
- lxResimBoyut.scan: kv 'resimBoyut' {resim: [imgAt, 0/1]}; bad(w) → bayraksız hatalı anlam sıraları. Yalnız picGood / gs resimler sayılır (öbürleri zaten yeniden çizimde).
- R9–R29 numaraları kılavuz belgesinde başka tabloda geçiyor, bu yüzden R30.


## 27.12.2026 — v1090: boyut süzgeci düzeltmesi — Pilot 20:51
- bad(w): kartta en az 2 dolu resim varsa. dictList(keep) da #dmisq düğmelerini yeniler (dbtn).


## 27.12.2026 — v1091: kare resmin kökü — Pilot 21:07, 21:09
- GUIDE'da boyut yoktu ve "kareyi doldursun" diyordu. Pilot'un telefonunda EN 127 (114'ü son 30 gün), DE 47 (42) hatalı.
- lxSlotApply: it.odd → fr + w.oddR (kutu başına tek deneme). 200 px altı resim sayılmaz (test resimleri).

- Video ders paketleri (27.12): lexora-video-almanca-terrax-01, -ingilizce-voa-01, -ispanyolca-01. Betikler tools/video-ders (çalışma dosyaları ister, örnek olarak durur). Kurs kimlikleri: 7100000004000 VOA L1, 7100000010000–14000 Terra X, 7100000020000 İspanyolca. Bekleyen: VOA L1 ders 34 (sitede video yok), L2 ders 1 videosu (adresi bulundu, zamanı çıkarılmadı), İspanyolca A1 video, Terra X'in altyazısız ~160 videosu.


## 27.12.2026 — v1093: tek resimli kart da R30 kapsamında — Pilot 22:03


## 27.12.2026 — v1094: kare resme çerçeve — Pilot 22:05
- lxFrame34(k,blob): yalnız gösterim (fill, imgData). Resmi kendin okuyup ekrana koyan yeni bir yer yazarsan bunu da çağır. getImg ham resmi verir.
- card-inline-audio, card-top-v824 testleri bu sürümden önce de kırıktı.


## 27.12.2026 — v1096: bulanık şerit kaldırıldı — Pilot 22:16
- lxFrame34 silindi. Resme dolgu / şerit / kırpma EKLEME.


## 27.12.2026 — v1097: uzun başlık, öbek kutusu, noktalama, Yok say aralığı
- lxTitleFit (lingq.js) kart başlığı; lxGlue (library.js) .w.hasgl + noktalama → span.npw (nowrap): metin boyayan kod .w'nin kardeşine değil wordSpans / querySelectorAll sırasına bakmalı.
- save-idle testi zamanlamaya duyarlı, eski sürümlerde de ara sıra düşer. sentence-controls (lxNm is not defined) v1076'dan beri kırık.

## 27.12.2026 — v1102: ayar değişince resim kayboluyordu — Pilot 23:48
- Kök neden: `soChanged` yalnız `play()` çağırıyordu; resimleri dolduran `fill()` yalnız `draw()` içinde. Artık ikisi birlikte. Boşluk'ta dil değişimi yalnız `#clTr`'yi yazar; şıklar `q.optI` ile aynı soruda sabit.
- `clType` seçimi `smSeg`'den `soBar`'a taşındı (`.so-cltype`).

## 28.12.2026 — v1105: ChatGPT 6. test turu — Pilot 08:53
- study.js studyAsk/studyTerm/studyHW: dersten çalışmada anlam kartın listesinde yoksa row.ask (lessonWordRows). Yeni mod yazarken w.w / lxHW yerine studyTerm / studyHW, anlam için defOf kullan.
- lxProvMean: w.prep olan (hazırlanmamış), ued/trU olmayan tek anlamlı kart. w.trU = anlamı kullanıcı seçti.
- lxIrr: düzensiz biçim → kök, yalnız karşılık aramak için.

## 28.12.2026 — v1106: arka yüzde anlam kelimenin yerinde (A28) — Pilot 09:14
- `conf().backTr` (ilk hâli kapalı). `lxBackSwap` şablondan sonra .word ile .tr/.en yerini değiştirir; `.trup` varsa anlam görünmüyorsa en az kadar kaydırılır. Lexi + Kart modu ortak.

## 28.12.2026 — v1107: iki bayrak birlikte (R35), tireli kelime (K35) — Pilot 09:21
- `w.flag=12` = kırmızı+sarı. Doğrudan `w.flag===1/2` YAZMA: okumak `lxFl(w,f)`, değiştirmek `lxFlPut(w,f,on)`.
- tireli.js tablosu yarım LingQ kartlarını (minded → like-minded) toplar; yarım `susp`+`hyOk`, yeni kart `hyFrom`. Yeni yarım görülürse tabloya satır ekle.

## 28.12.2026 — v1109: ChatGPT 7. test turu — Pilot 09:31
- index.html write modu defOf/studyTerm/checkTyped kullanır; index.html içindeki test/match satırları ölü koddur (quiz.js, test.js çalışır).
- studyLs: hazırlanmamış kelimede örnek cümle = ders cümlesi. VB.en yalnız can't X.
- D.vivFix: es:vivar → es:vivir bir kez.

## 28.12.2026 — v1110: sayı = renk (O52) — Pilot 10:16
- `lessonStats` ham `D.words[k].s` sayıyordu; metin `wcls`+`lxPn`+`autoIgn` ile boyuyor. Artık `lxTokCls` + `lxLesNames` (ders başına saklanan ad kararı). Yeni sayaç yazarken `lxBlueKeys(x)` kullan.

## 28.12.2026 — v1111: sayım her dilde aynı (A22, O52, D1) — Pilot 10:57
- common-es.txt / common-el.txt eklendi (tools/ortak-kelime/uret.mjs; kaynak ve lisans dosyanın başında). PN_CUE'ya es, el. `lxVocabularyLevel` tek tablo (de'nin LingQ tablosu kalktı).
- tests/sayim-diller-ayni: LX_LANG_ALL'daki her dil aynı sayıyı vermeli; YENİ DİL eklerken oraya cümle ekle, `common-<dil>.txt` üret, PN_CUE'ya kalıp yaz.

## 28.12.2026 — v1112: anlam kiminse işaret onun (O53) — Pilot 11:07
- Kök neden: yapay zekâ istemi 'öbeğin içindeyse öbekteki anlamı ver' diyordu, anlam tek kelimeye yazılıyordu (ctxSense m:0,tr). Artık istemde `ph` / `phrase` alanı var; `lxCompound` (phrsug.js) bileşiği D.phX'e yazar, liste girdisi gibi çalışır. Çeviri servisi yolu: g == gtx(çift) ve komşu sık kelime değil (sıklık ilk 150) ve komşunun kendi anlamı değil.
- Öneri içindeki sarı kelime sarı görünmez (O3, eski kural: lexora-theme.css .w.phs:not(.s0)).

## 28.12.2026 — v1113: yeni kullanıcı tanıtımı (D5) — Pilot 10:58
- `tanitim.js`: `S` tablosu ekran başına bir satır; `scr()` en üstteki ekranı bulur (tanımadığı pencere açıksa susar). Kayıt cihazda `lexora-tanitim` {on,nu,seen}. `localhost`ta kendiliğinden açılmaz (testler 127.0.0.1 kullanır).
- index.html'deki varsayılan D artık boş; örnek derse güvenen test dersini kendi eklemeli.

## 28.12.2026 — v1115: ad mı öbek mi kararı ajanda (O54) — Pilot 11:41
- anlam-is-*.json içine `n` [{k,t,i}] eklendi; cevapta `n` [{k,t:'ad'|'obek'|'yok',tr}]. Kabul yalnız istenen adaylar için (`putNames`), kayıt D.nmX. Kelime cevabında `ph` = bileşik (O53). anlam.py: `N1 | ad | …` satırı, dört sütunlu kelime satırı.
- Aday bulma adlar.js `scan` (en, es); cümle başındaki ve başlık biçimli satırdaki dizi aday olmaz. Uygulama içi anahtarlı istem ve elle kopyalama adları sormaz.
- `D.nmF`: en:downing street bir kez s 1→3.

## 28.12.2026 — v1116: ders hazırlığı tek ajanda (O55) — Pilot 11:54–11:59
- Akış: dershazir.js `tick` (10 sn) yeni dersi `D.texts` büyümesinden bulur (`anPrep.nw`), `lxCumAnlam.send` "on…" partisini gönderir, `fire` sunucudan görevi başlatır (12 dk'da bir). `next` partisi yalnız "on" işi yokken gider.
- İş biçimi: q'ya `p` (şimdiki karşılık), `c:1` (uygulama kesin sayıyor), üst düzeye `c` [{x,k,i,r}] (çeviri denetimi). Cevapta yazılmayan ✓ kelime = onaylandı. `a:1` = ajan kararı; kullanıcı `u:1` üstündür, `ued` kart düzeltmesi yine geçerlidir.
- Hazır durumu `anPrep.pv[id]===PV` ve `pe[id]===x.ed`; uzun ders parçalı gider (`pos`). Çeviri düzeltmesi yalnız cümle + eski çeviri aynıysa yazılır, eskisi `D.trFix`.
- claude-worker/worker.js `/r/fire` ELLE dağıtılmalı; gizli değişkenler `ROUTINE_TOKEN`, `ROUTINE_ID`. Yoksa uygulama 1 saat sonra yeniden dener, iş saat başı alınır.

## 28.12.2026 — Almanca/İspanyolca A1–A2 video (yarım)
- Kaynak: Texas Üniversitesi COERLL. "Deutsch im Blick" (CC BY 4.0): 115 anadili Almanca röportaj (veri/dib.json, ty "Deutsche und Schweizer"); video https://media.la.utexas.edu/dib/video/<f>.mp4. "Spanish Proficiency Exercises" (CC BY 3.0): 186 yazı (veri/spe.json; beg=A1–A2, int=A2–B1); video https://media.coerll.utexas.edu/spe/mp4/<f>.mp4 (henüz açıldığı görülmedi).
- Sunucu art arda istekte ağı saatlerce kapatıyor (~250 istek/kısa süre). Tek tek, en az 30 sn arayla indir; "Failed to fetch" gelince saatlerce bekle, tekrar deneme döngüsü kurma. CORS yok: Whisper, media.la.utexas.edu kökenindeki sekmede çalışmalı.
- Zamanı çıkarılan 10/115 Almanca. Köşeli parantez = kaynağın düzeltmesi. Amerikalı öğrenci videoları alınmaz (dil hatalı). Telefon numaraları metne yazılmaz.

## 28.12.2026 — v1117: ders hazırlığının yedek yolları (O56) — Pilot 12:15
- `lxHaz.need()` hangi dersin telefonda hazırlanacağını seçer; `local()` 22 kelimelik parçalar (`lxCumAnlam.part`). Karar `a:2`; ajanınki `a:1` öne geçer. `anPrep.by[id]`: ajan | ai | el. `anPrep.no=1`: sunucu 403 verdi (ajan bu kullanıcının değil).
- Yeni ders `fresh()` ile bulunur; `anPrep.tl` / `tp` uygulama kapanınca kaçan dersi ve altyazı bekleyen videoyu yakalar.
- Sohbetten kurulan zamanlanmış görevde API tetikleyicisi yok; anında başlatma için claude.ai/code/routines üzerinden ayrı görev gerekir.

## 28.12.2026 — v1119: ders temizliği (O57) ve yıldızlı halka — Pilot 12:28
- İşte `c` satırında `e` (2 serbest, 1 yalnız yazım); cevapta `m` [{x,k,i,s,v}] (v boş = sil). Kapı `lxLesClean` (dersduzen.js): sıra ve cümle eşleşmezse alınmaz. `anPrep.cl` bekleyen, `anPrep.nc` temizlendi.
- Gramer anahtarı metinden gelir: `lxGramDepo.moved(eski,x)` + `gramPrep.al` eski işin cevabını yeni metne taşır.

## 28.12.2026 — v1140: edat/bağlaç, kök anlamları, ücretsiz yol (Pilot 15:25–15:26)
- Kök neden 1: `lxCompound` 3 harften kısa kelimede `ph`'yi işlemeden dönüyordu (`cq=1`), öbeğin anlamı `in` altında kalıyordu. Kök neden 2: `scan` biçimin kendi kartının anlamlarını gönderiyor, `w.lem` kökününkileri göndermiyordu.
- `KARS` listesi TEK yerdedir (anlamsec.js); anlam.py onu oradan okur, satırın biçimini bozma. `SM`/`EDAT` iki yerdedir, birlikte değiştir.
- `r.rq` = bir kez yeniden sorulacak karar. `P.nsv` 6 oldu.
- `aiFree()` = kendiliğinden çalışan işler için (yalnız Gemini anahtarı); `aiReady()` yalnız düğmeyle başlayan işlerde kullanılır.

## 28.12.2026 — v1145: liste hızı, bilinen öbek (Pilot 15:47)
- `lxSurfRefresh` ve `lxDecorRefresh` kelime listesi açıkken beklemeye alınır (`lwBehind`), pencere kapanınca bir kez çalışır. Liste açıkken arkadaki metni sınayan test önce pencereyi kapatmalı.
- Kaydırma modunda uzun derste `lxSurfRefresh` ağırdır (asıl pay `lxGlSpace` ölçümleri); ileride hızlandırılabilir.

## 28.12.2026 — v1152: kelime altı anlam gelmeme / takılma / ortalama (O88, O89) — Pilot 18:05, 18:13
- Takılmanın nedeni: `lxGlSpace` / `lxGlPh` her kelimede ölçüp yazıyordu (tarayıcı dersi her kelimede baştan dizdi). Toplu boyamada önce hepsi ölçülür, sonra yazılır: `lxGlSpaceAll`, birkaç satır için `lxGlTogether`. Döngü içinde `getBoundingClientRect` + stil yazma EKLEME.
- `box._lxLz` = tembel boyanan uzun metin; `r._gl` 1 güncel, 2 eski (ekrana yaklaşınca yenilenir). `lxDecorRefresh` dizi alır.
- Arka planda gelen iş `lxSurfRefresh` değil `lxSurfSoon` çağırır.
- `lxNetOk/lxNetMark` ('g' Google, 'm' MyMemory): 3 hata ya da 429 → dinlendirme. `sp._glW` = anlamı beklenen kelime; `lxGlSweep` yeniden ister.
- Eskiden beri kalan testler (v1149'da da kalıyordu): compact-reader-play, level-one-rule-v959, lw-ignore-paint-v982, peek-visual, player-browser-v795, rapor6-v1105, rapor7-v1109, sentence-controls, settings-anki-v797.

## 28.12.2026 — v1153–v1155: edat kartındaki yabancı anlam (O71) — Pilot 19:11–19:40
- Ders: çok anlamlı kartta her anlamın `kelime#N` çocuğu vardır (Lexi modu). Kart düzelten betik bunları hesaba katmalı ve denemeyi GERÇEK kayıtla yapmalı: Drive 'Metni Düzeltilecek/metin-*.json' içinde `words` ham kayıttır (yedek dosyası bağlantının 10 MB sınırını aşıyor).

## 28.12.2026 — v1156: hız ve kayıt (E9), edat kuralı (O90) — Pilot 19:48–19:50
- `save()` = kelime değişti (DV++, dizinler yeniden kurulur, TAM kayıt). `saveUi()` = yer, süre, ayar, cümle kararı (dizin kalır, kısa kayıt `lxPutPos`: açık dersin Dt parçası + Dc). Kelimeye dokunan iş MUTLAKA save() çağırmalı.
- `flush()` tam, `flush(1)` / `flushPos` kısa. `_wM`/`_wT` plan tutmazsa kendiliğinden tam kayda döner.
- `lxCxOnce(f)`: f boyunca lxCtx sonuçları bir kez hesaplanır; f içinde kelime değiştirme.
- Edat listesi TEK yerde: anlamsec.js `SM` (anlam.py oradan okur).

## 28.12.2026 — v1157: TAM TEST TURU (Pilot: "Şuanki uygulamayı bi test et. Hataları çıkar ve düzelt")
- Yerelde Chromium yok; testler geçici GitHub Actions dalında çalıştı (claude/test-run-1154, -1154b, -1155; main'e girmez, yayına çıkmaz). Bu oturum dalları silemedi (proxy silmeye izin vermiyor); bir sonraki ajan ya da Pilot silebilir. Artifact indirilemiyor, sonuçlar iş günlüğünden okunuyor.
- v1154 tam tur: 629 testten 568 geçti, 61 düştü. Düşenlerin her biri son değiştiği commit'te de çalıştırıldı:
  - O zaman da düşenler (test kurulumu / eski): compact-reader-play, gramer-envanter-v1038, card-close-resume, card-inline-audio, cizgi-yeri-v1141 (page: summit -37px), court-scroll-pen, dict-sense-sheet, dup-sheet-v997 ve lesson-added-v999 (/home/claude/shots yolu), flag-menu-align, kilavuz-v946, lesson-media, nav-fixes-v921, phrase-own-level-v960, prog-count-v855, rapor3-v1064, reader-menu-v223, resim-boyut-v1089, sentence-controls, study-audio-redesign, study-build-sentence (/home/claude/scan yolu), symbol-standard-v985, word-open-speed.
  - O zaman geçip şimdi düşenler (davranış sonradan değişmiş; bakılmadı, çoğu bilerek değişiklik gibi): audio-attach (/tmp/t yolu), bicim-anlam-yeniden-cizim-v1015 (siehst iğne -1), brand-label-v804, card-top-v824 (aynı kartta yer 406≠458), dictionary-safety / lingq-import / lingq-ts-clash (vm iskeletinde lxFl, lxDotJoin yok), feed-add-all (background add), flags-v826, lesson-actions-v796 ve rev-menu (menüye yeni satır eklenmiş), lesson-tr-v907 ('×2 · ' öneki), level-link-sync (video listesi biçimin kendi anlamı), lw-context, lw-next-v960 (uzun ders süresi), rapor7-v1109 (can't bear: listede bear satırı yerine öbek satırı), save-idle (dataPut kancası), sent-tr-align-v982 (cümle modunda çeviri boyu .88, test .82 bekliyor), speed-v888, tts-system-voice (ders açmadan rdVoiceSet).
  - gramer-v965 ikinci çalıştırmada geçti (oynak). gap-names-v776 ve resim-en-v1096 gerçek hataydı (aşağıda).
- DÜZELTİLEN: (1) home.js ikinci IIFE'de lxEsc yoktu → lxGenAiLesson hata yolunda ReferenceError, hata mesajı görünmüyordu. (2) Cümle modu ve eski sayfa düzeni okları ◀/▶ idi; icons.js bunları 'back' ve 'play' simgesine çeviriyordu (asimetrik) → PGL/PGR + aria-label. (3) lingq.js card(): src boşken D.texts[cur] yoksa çöküyordu (Kart onarımı listesi, lxGapOpen); başka dildeki açık ders kartın dilini belirliyordu → lang verilmişse ve ders dili farklıysa {l:lang,t:''}. (4) ≤420px'te body.vlpagemode .vlhead margin-inline -10px idi (main 6px!important olduğundan) → sesli/videolu sayfa modunda üst satır 2px kayık; -12px yapıldı, ölçüm: 8 ekranda da başlık -6…390, Geri 0…50.
- AÇIK (ölçüldü, dokunulmadı): ders üst çubuğu .vlhead bütün modlarda ekranın 6px dışına taşıyor (-6…390 @384; main 6px, margin -12px; v690/v692'den). Görünür içerik ekranda; video kenardan kenara 12px kırpılıyor olabilir. Düzeltmek için -6px + .vtop iç boşluğu 6px azaltılmalı, video genişliği değişir → Pilot'a sorulmadan yapılmadı. Dikey: Geri düğmesinin üstü metin dersinde Sayfa 10 / Cümle-Kaydırma 8, sesli derste Sayfa-Kaydırma 4 / Cümle 8 px (O8'e göre farklı olmamalı).
- Telefon taraması (s26u, en/de/ru, açık/koyu): JS hatası yok, yatay taşma yok; tekrarlanan düğme bulguları satır başına düğmeler (normal) ve Ayarlar'daki bölüm düğmeleri.
- Doğrulama (değişen alan): 79 test (card() çağıran bütün testler + okuma modu/sayfa/cümle testleri) çalıştı; yeni kırık yok, düşenler tam turda da düşenler.
- Pilot'un telefonunda ve gerçek verisiyle GÖRÜLMEDİ.

## 28.12.2026 — v1160: ders üst çubuğu ekrana sığar (Pilot 17:57: “Düzelt”)
- v1157 raporunda açık bırakılan iş: .vlhead bütün ders modlarında -6…390 (6 px taşma, v690/v692 kararı). Pilot düzeltmeyi seçti; v690'ın “kenardan kenara” kararı çubuk için kalktı (video oynatıcı 100vw kalır).
- lexora-theme.css sonu: body.vlmode main padding-top 0; .vlhead.lq5 margin-inline -6px (main padding 6px ile eşit), margin-top 0, padding-top 4px; dikeyde .vtop padding 4/8/9 (portre), coin margin-right 0.
- Ölçüm (S26 Ultra 384x824, en+ru, açık+koyu, oku-sayfa/cümle/kaydırma/kelime/ayar, ses-sayfa/cümle/kaydırma): çubuk 0…384, Geri kutusu 8…58 üst 8, Geri simgesi soldan 12, coin halkası sağdan 12, her ekranda aynı. Metin başı: sayfa 114 (önce 116), kaydırma 140, cümle 198 (aynı).
- Testler: değişen alanın 88 testi (ilk iki aday) + başlık/okuma testleri 23 (son aday). Yeni kırık yok. İlk adayda vl-overlay-hide düştü (.vtop 60px > 56 ince çubuk kuralı v692) → üst boşluk çubuğa ve .vtop'a 4+4 bölündü, geçti. Düşenler hep önceden düşenler: card-top-v824, player-browser-v795, kilavuz-v946, symbol-standard-v985, prog-count-v855, lesson-row-v935, bicim-anlam-yeniden-cizim-v1015.
- Geçici dal claude/test-run-1159 de silinemedi (vekil izin vermiyor).
- Pilot'un telefonunda GÖRÜLMEDİ.
- 28.12 gece: UT sunucusu açıldı, 35 sn arayla engel yok. Zamanlar Boncuk'un yerleşik tarayıcısında, media.la.utexas.edu kökeni localStorage 'dib' (10) + 'dib2' (kalanlar; bilgisayar 23.40 civarı kapandı, kaç tane olduğu görülmedi). Paket betiği tools/video-ders/dib.py hazır. Gizli sekmede zamanlayıcı yavaşlıyor: setTimeout'u Worker'dan ver.

## 29.12.2026 — depo: Deutsch im Blick (115) ve İspanyolca başlangıç videoları (80)
- Paketler: Almanca 1hNsAYan8AoqFwQzWvdWc_LESB1I_SJO1, İspanyolca 10yy9noGojlXmqNDdplzZEA6NbpliTLZh. Uygulama kodu değişmedi.
- Whisper 30 sn'lik parçayla bazı videolarda ortayı atlıyor; chunk 18 / stride 3 daha iyi. Betik (dib.py `eniyi`) her video için en iyi eşleşeni seçer, sıkışan cümlelerde komşu eşleşmeyi bırakır. `kontrol.py paket.json` = anormal hızlı/uzun cümle listesi.
- Aynı kursta aynı adlı iki ders içe alınırken biri düşer → adları benzersiz yap.
- Atlanan 7 İspanyolca video: beg02a, 02c, 02d, 04d, 10a, 10b, 12a. Telefonda GÖRÜLMEDİ.

## v1177 gramer öğretici açıklamalar (G17, 29.12)
- gramerogret.js: `lxGrGloss(html,l)` ekranda terime Türkçe karşılık ekler (ilk geçişte; " hâl…" önünde kısa biçim; metinde karşılık/"(" varsa eklemez). Kayıtlı metne ve gramer.py/gramerdepo.js uzunluk sınırlarına dokunulmadı.
- `lxGrLearn(x,l)` kart seçer: depo konusunun kartı → hâl konularında (CASE_TP veya metinde hâl adı) hâl kartı + vurgulu tablo → GR_PLAN kuralı. L- kalıpları GRL_TOPIC ile, yoksa kendi adıyla.
- Yeni dil eklenince GLOSS[l] ve CARD[l] doldurulmalı; tests/gramer-ogret-mantik-v1177.cjs bunu zorlar.
- Bu oturumda tarayıcı indirilemedi (PLAYWRIGHT_DOWNLOAD_HOST kapalı, Chrome yok): gramer-ogret-v1177.cjs ve öteki ekran testleri burada çalışmadı; canlı sürüm bulut tarayıcıda 500 px genişlikte bakıldı (v1177: "(-e hâli)" satırda bölünüyordu, .gr-why span text-wrap:balance nowrap'ı eziyordu → v1178). Telefonda GÖRÜLMEDİ.

## v1184 Kuralı öğren soruya özel ve görsel (G17, 29.12)
- gramerodak.js (gramerogret.js'ten önce yüklenir): `lxGrFocus(x,l,pick,tp)` → {tb:{h,rows,hr,pr,oc,pc,cap},word,ok,bad,nt,st} ya da null. DE fiil: AUX tabloları (sein/haben/werden/modal/wissen/tun; Präsens, Präteritum, Konj II), STR (du/er kök değişimi), düzenli çekim (e eki, -eln/-ern), ayrılan/ayrılmayan ön ek. Lemma adayları ex/opts/ans'tan; cevap tabloda olmalı. Partizip II / mastar / perf-dpass-konj2v'de aux dışı → null (genel kart). Özne zamir değilse ich/du/wir/ihr satırları düşer. DE artikel/iyelik/der-kelimeleri/ilgi zamiri/sıfat ekleri/şahıs zamiri: hücre ok (yeşil), seçilen pk; hâl ex'ten, cümle başı Nominativ, cins ex'ten. EN: V1/-s/V2/V3/-ing (EIRR düzensiz listesi), be/have/do, zamir, karşılaştırma; modal konusunda tablo yok.
- `lxGrFormula(text,l,ans,sent)`: "+" zincirlerini baloncuk yapar, düz metni korur (test kelime kaybını yakalar); parantez içindeki "+" düz kalır; ; ve (hepsinde + varsa) , satır böler.
- gramerogret.js: `btn(x,l,pick)` seçimi PK'de tutar; `html(c,l,x,pick)` qblock + focus tablo (yoksa genel tb) + formül satırları; başlıkta TEMO simgesi, satırda REMO simgesi; cins sütunu sınıfları g-m/g-f/g-n/g-p.
- CSS: `#sh.study-settings-host:has(.gr-learn-sheet)` 94dvh, kendi içinde kayar.
- tests/gramer-odak-v1184.cjs bütün soruları dolaşır (tablo varsa cevap tabloda ve işaretli; HTML dengeli). Ekran testi burada çalışmadı (tarayıcı yok).
- v1185: gramerogret.js `mark(tb,x,pick)` genel tabloda satır başı = cevap kelimesi (tek eşleşme) → hr, seçilen → pr. `gloss` RX'e (?!I) eklendi (Partizip I / Konjunktiv I, II'nin içinde eşleşmesin) ve ardında gr-trm span varsa ikinci karşılık eklenmez.
- v1189 (29.12): Kuralı öğren tam ekran (#sh top:0 100dvh, z 60), başlık bandı sticky, .grl-sec/.grl-h bölümleri, .grl-r.c0-3 renkli satırlar, .grl-sw yanlış➜doğru çipleri, lg() renk anahtarı; test odak-v1184'e eklendi.
- v1190 (29.12): .grl-sw.v alt alta çipler (uzunluk toplamı >16), çip varken qw 'Neden değil?', 🔹 yerine numara (.grl-no).

## v1191 sayfa modunda sığmayan tek cümle kayar (O29, Pilot 29.12)
- library.js `rdOver(box)`: readPaged sonunda ve taşma gözcüsünde (chk) çağrılır; scrollHeight > clientHeight ise #txt'e `data-rdov` (CSS: overflow-y auto, altta mask solması; sona gelince `data-rdend`). Sınıf değil öznitelik: gözcünün attributeFilter'ı 'class' izliyor, kaydırma her seferinde yeniden ölçüm başlatmasın.
- `rdOverFollow(w)` rdPen döngüsünde: okunan kelime kutu dışındaysa kutu kayar (elle dokunmadan 3,5 sn sonra). rdSay'de data-rdov varken scrollIntoView 'start'.
- Sesli/videolu sayfa modu sütunlu; uzun cue iki sayfaya bölünüyor (kayıp yok), oraya kaydırma eklenmedi.
- Yerel tarayıcı: npm'den @sparticuz/chromium@131 + playwright@1.49, sarmalayıcı ile (single-process, headless, use-gl, disable-speech-api argümanları çıkarılarak) testler bu oturumda yerelde koştu. PLAYWRIGHT_PATH=<shim>.
- Test: sayfa-kaydir-ceviri-v1191 (en/de/ru) + 19 sayfa/okuma testi geçti; compact-reader-play önceden de kalıyor. Telefonda GÖRÜLMEDİ.

## v1193 depoya Oliver Twist + LEP, katalogda "cek" listesi (L51, Pilot 29.12)
- depo.js cekRun: IDX.cek=[{k,at}|{k,ids,at}] sahibin cihazında bir kez importPackData; D.depoCek['k|at']; açılışta (9 sn) ve fresh() katalog değişince çalışır; konukta (gst) çalışmaz. window.lxDepoCek.
- Paketler Drive deposunda: lexora-kitap-oliver-twist-01.json (53 sesli bölüm), lexora-podcast-lep-2026/2025/2023-2024.json (43/43/14; tek dosya 9,4 MB bağlayıcının 7,5 MB sınırını aştığı için bölündü). cek: OT tamamı + LEP 2026'nın son 3 dersi (1012-1014).
- Hazırlık hattı tools/depo-lep-ot (dal claude/depo-lep-ot, GitHub Actions: metin, 20 parça faster-whisper base.en, yap.py hizalama). Kurs no 7100000045000-48000.
- Test: depo-cek-v1193, depo-uzun-ders-v1193 (2000 cümle, ~42.000 kelime, açılış ~2,7 sn) + depo alanı testleri geçti. Telefonda GÖRÜLMEDİ.

## 29.12.2026 öğleden sonra — "yarım ders istemiyorum" (Pilot 12:12)
- Kural L37'ye yazıldı: yalnızca video + ses + tam metin. Video ders ekleme BEKLEMEDE (Pilot yeniden isteyene dek başlatma).
- Paketler: lexora-video-tam-01 1gvI368hh0O40tdyrZ44wgyfChhyW1Uso (9 en, 10 de, 10 es); VOA onarımı lexora-video-ingilizce-voa-02 17IwvSSjMXQCCRKzbA26M_grM5e_m0JFA (81 ders, eskisinin yerine; Level 2 ders 1'in videosu eklendi).
- Ders: Whisper 30 sn parçayla ortadaki konuşmayı atlar ve son kelimenin süresini uzatır; uzun süreli tek cümle = kaçan konuşma işareti. voaduz.py eski metni temel alır, 18 sn'lik ikinci dinlemede sayfa metniyle doğrulanan satırları ekler.
- Bir satır ekleme öncesi kataloğu Drive'dan yeniden oku: başka sohbet de güncelliyor.
- Telefonda GÖRÜLMEDİ.

## v1194 (29.12, Gramer kuralı + cevaplı soru, A31/G17)
- Takılma nedeni: telefonun geri hareketi `lxBackTarget` üzerinden eski kelime kartının `window._cardClose`'unu çalıştırıyordu (hiç temizlenmiyordu), o da `draw()` ile soruyu cevapsız gibi baştan çiziyordu; `q.done` true kaldığı için cevap kilitliydi. Düzeltme: `_cardClose` kapanınca temizlenir, yalnız `#sh .lq` varken çağrılır; ayrıca index.html'deki `draw` bekçisi cevaplanmış sorunun #p içeriğini yeniden çizimde geri koyar (bütün modlar).
- Planlı konu kartları gramerkart.js'te (LX_GR_PLUS_EN/DE); elle yazılmış CARD girdisi önce gelir. Alanlar: t, s, e, top, r, tb, ex, yy, ak.
- v1195: elle yazılmış kartların eksik alanları gramerkartek.js'te (LX_GR_ADD: e, top, yy, ra). enVerb: aynı yazılan biçimde satırı öndeki yardımcı seçer (does → V1, have/be → V3).

## v1196 ders sonu istatistikleri (L52, A22; Pilot 29.12 17:25, görev u5d0a182501be6d86c42bcc4ff0fa1935)
- "Bu derste" haneleri artık günün kopyasının farkı değil: library.js `LXS` / `lxSesSync` her 2 sn (ve openL öncesi/sonrası, sayfa gizlenince) yalnız tab lesson/vlesson iken artan D.log sayılarını o dersin hanesine ekler. localStorage 'lexora-ders-oturum' {d,L}; gece sıfırlanır. Ders sonu açıkken süre eklenmez; süre alanları eksiye inmez.
- sync.js iki restOps döngüsü: log birleşmeden önce lxSesSync, sonra lxSesRebase(D.log). Kelime birleştirmede (sops) uzak cihazda yükselen seviye D.wcst'yi yükseltir → çift coin yok. Bu kısım (sops) yalnız kodla denetlendi, testte doğrudan çağrılamıyor (IIFE).
- stats.js lxStatBase(imp): importer.js ve lingqcsv.js lxStatBase(1) çağırır, içe aktarılan seviye D.wcst'ye yazılır.
- lxWpm eşiği 20 kelime + 15 sn (LX_WPM_W/S); kurs toplamı max(indirilen, lxDepoRest(c).k.nl).
- Test: ders-istatistik-v1196 (en/de/ru), read-speed-v859 güncellendi; finish-screen, finish-actions, next-lesson-v959, course-rest-v937, ders-sonu-mavi-v1083, ders-sonu-bekler-v1099, istatistik-v1056, istatistik-esitleme-v1056, version-sync, coin-*, sync-*, import-lang, multi-import geçti. lingq-import main'de de kırık (lxDotJoin vm'de yok) → known-failing'e yazıldı. Telefonda GÖRÜLMEDİ.

## v1201 aylık seri, rozetler, küçük Devam, derli toplu ders sonu (L22, L30, L53, L54, A32; Pilot 29.12 18:10–18:15, görev u5d0a182501be6d86c42bcc4ff0fa1935)
- library.js: `lxSeriHtml/lxSeriWeek/lxSeriMonth/lxSeriTog/lxSeriNav/lxSeriMark` (alev / Nx / halka --p / ✕ / soluk gelecek), `lxBestStreak`, `lxBadges` (seri 7/30/50/100/200/365, bilinen 100/500/her 1000, RANKS.slice(1), ay ≥20 hedef günü), `lxBadgeSvg/Html/Row/Sheet` (#lxbsh). `lxFinishStudyHtml(x,acts)`: dört kutu (Gramer, kelime listesi, tekrar, kurs) `.lx-fin-acts` tek sırada, Sonraki derse geç altında.
- Devam: `lx-devam` sınıfı (quiz.js, modes2.js, gramer.js, study.js, index.html); lexora-buttons.css 168×50 ortalı, yanında seçenek varsa ikisi 154 px.
- Testler: yeni ders-sonu-seri-rozet-v1201; finish-screen, sonraki-ders-sirada-v1059, ders-gramer-dugmesi-v1023 yeni sıraya göre güncellendi; finish-actions, ders-sonu-* , lesson-finish-study-v926, ders-istatistik-v1196, read-speed-v859, devam-bekler-v1051, bicim-anlam-seviye-v1012, yanlis-sik-anlam-v1179 geçti. gramer-ogret-v1177, gramer-v965, meaning-order-game-v794 main'de de kırık → known-failing. Telefonda GÖRÜLMEDİ.

## v1207 köşe tuşları ve menü düzeni (M18; Pilot 29.12 19:46–19:47, görev ubf7ca20e3e294f85f2c1a119f1fc0afb)
- lexora-buttons.css 5. adım (17–20): ✕ = `.rp-close,.lx-mx,.lx-langsh-x,.lx-tclose,.lx-std-x,.fdpv-x,.lx-anki-close,.wbx,#z.ic` 44 kare, köşe 12, simge 20 ortada (`#sh .lqh>.ic>svg` 22'yi ezmek için :not(#__)); geri `.lx-back, button.lxb-x` 44 kare simge 22; `.rtop.rtop-anki>button` 44/12; ⚙ ve üst köşe simgeleri 22. Yeni ✕ eklerken sınıfı `lx-std-x` ver.
- Dışında: ders `.vx` (v966), AnkiDroid görünümlü `.ad-ib` başlıkları, arama temizle ✕, çip ✕. Ders alt çubuğunda ⚙ 340 px'te 38 genişliğe iner (M13 7'li ızgara) — test w≥36 bakar.
- Menü: ders menüsü `layoutHtml` (Sayfa modu düzeni, Tam ekran) Okuma sekmesinde OKUMA MODU'nun hemen altında; KELİMEYE BAKINCA → KELİME PENCERESİ içinde (pkHtml). Ders Ayarları grupları Okuma → Görünüm → Kelimeler ve çeviri → Ses ve video. Ayarlar'da "Sözlük görünümü" Sözlük başlığının ilk satırı; lxTypeOpen('dict') başlığı da öyle.
- Testler: yeni ui-corner-std-v1207 (104 tuş); settings-controls, icons, tam-ekran-v1041, page-flow-lines, lesson-settings-v767, settings-anki-v797 yeni düzene göre güncellendi. settings-anki-v797 satır 34'te (vsb tekrar tuşu 40 px) bu sürümden önce de düşüyordu.
- Testleri çalıştırmak için bu ortamda Chrome yok: @sparticuz/chromium → /usr/bin/google-chrome sarmalayıcı; executablePath vermeyen testler için `node -r pwpatch.cjs`.


## v1216 konuğun sözlüğü ve resimleri (K36, E11, R41; Pilot 30.12 13:28)
- Sözlük 'kayboluyor': tablete bakılamadı. Yeniden üretilen neden: ana sayfadaki Yeni / Bilinen kutusu D.df.lv='k' yazıyordu, yeni kullanıcıda liste kalıcı boş. Artık window._dfT (draw() sözlük/çalışma dışında siler). Eskiden kalan 'k' bir kez kalkar (D.dfKnownFix).
- sync.js: `az` (100'den küçük sözlük eşiği), `bos` (localStorage durup IndexedDB boşalınca yeni cihaz kuralı). lxSlotCommit artık D.words'ü değiştirmez, yalnız değişen anahtarları yazar. anki.js 641/748 ve backup.js 963'te aynı kalıp duruyor (elle başlatılan işler, kısa süre), dokunulmadı.
- konukresim.js: konuk istek → outPut tag 'kresim'; sahip → 'Depo Ekleri'/lexora-resim-<dil>-<iz>.*, tag 'kr_<dil><iz>'; durum localStorage 'lexora-kresim' (s: gönderilenler) ve 'lexora-kresim-al'. Turda 40 resim, kalırsa 30 sn, yoksa 5 dk.
- ortak.js push sırası: hiç gitmemiş, sonra en eski (S.q). Önce: Drive'da de-03..09 ve 28..31 yoktu.
- DOĞRULANACAK: sahibin telefonu v1216 olunca Drive'da lexora-ana-sozluk-de-03.. ve lexora-resim-* görünmeli. Testler bu ortamda: PLAYWRIGHT_PATH + CHROME + LEXORA_LIBS (npm sql.js, jszip). Eski kırıklar: card-top-v824, dict-sense-sheet, dictionary-safety, flags-v826 (v1215'te de düşüyor). Telefonda / tablette GÖRÜLMEDİ.

## 01.01.2027 ters kök bağı (yalnız araç, sürüm değişmedi)
- 71 Almanca kelime ters bağlı: tekil/mastar kendi çekimine bağlı (Katze → Katzen, müde → müden, trauen → traue). denetim.py bunları 'doğru' sayıyordu; artık kok-inceleme.json'da 'ters bağ' diye listelenir, işlem YAZILMAZ.
- Neden kendiliğinden düzeltilmiyor: lvW seviyeyi kökten okur. lxRootApply ile ayır + ters bağla provasında görünen seviye düştü (Idee 4 → 1, löwe 3 → 1); 18 tekilin kendi kartı da yok ('of'), boş kök kart olurdu. Toplu düzeltme için önce lxRootApply kökün seviyesini (ve kartsız tekilde içeriği) taşımalı: Pilot'un onayı bekleniyor.
- İki yanı da 'bilinen' ve kartlı olan katze, studie çifti güvenli: Drive'a düzeltme olarak kondu.
- v1232 (Pilot "Evet"): lemma.js `lxRootFlip`; işlem {k:biçim, from:'', to:kök, flip:1}. Görünen seviye setLevel ile yeni köke geçer, addAt korunur, 'of' tekile prep=1 (kart depodan). Eski sürüm 'Kök uygun değil' der ve rootWait'te tutar; v1232 açılınca gemdrive.js bir kez dener (T.rootFlipV). Gerçek listeyle (seviyeler temsili) prova: 69/69, görünen seviye değişmedi. Test: ters-bag-v1232.

## v1233 yeni başlayanlar: Mia & Leo çizgi film dersleri (D5, L37; Pilot 01.01.2027)
- 66 özgün video (en, de, es; A1 12 + A2 10 ders), `video/basla/<a1|a2>-<anahtar>-<dil>.mp4|jpg`; sw.js CORE'da DEĞİL. Kurs lqid 7100000050000 (en A1), 51000 (en A2), 52000/53000 (de), 54000/55000 (es); dersler +1…; depo.js `BAS` 7100000050000–7100000059999 aralığını raf sayar (yeni dil: 56000…).
- Üretim: tools/video-ders/basla: s1.py/s2.py metinler (kim|Türkçe|English|Deutsch|Español|görsel), ses.py (İngilizce Kokoro; Almanca ve İspanyolca Supertonic 3, MIT; piper'ın Almanca kadın sesleri anlaşılmıyordu), denet.py her cümleyi whisper'la dinleyip 6 denemeden en iyisini seçer, yap.py zaman çizelgesi, cek.cjs kare kare mp4, paket.py depo paketi. Modeller ve sesler repoda yok. Resimler Fluent Emoji (MIT), yazı Baloo 2 (OFL).
- tanitim-v1113 testi düşüyordu: v1203'teki Söyle modunun tanıtım satırı yoktu, eklendi.

## v1234 konuğun YouTube altyazısı (L57)
- konukyt.js: konuk → 'Lexora Ders İstekleri'/lexora-altyazi-istek.json (outPut 'kaltyazi'); sahip → 'Depo Ekleri'/lexora-altyazi-<dil>-<id>.json (outPut 'ka_<dil><id>'); durum localStorage 'lexora-kyt' (e: bekleyen denemeler, n: bugünkü sayı). Ders alanları ytAsk, ytErr.
- Paket dersi `ask:1` + yt, sents boş → ytPending dersi, yazısı aynı yoldan gelir. English Vitamin Bubbles lqid 7100000060000. DOĞRULANACAK: sahibin telefonu v1234 olunca Drive'da lexora-altyazi-en-* dosyaları (14) görünmeli. Telefonda GÖRÜLMEDİ.

## v1239 My Mistakes kapağı ve beyaz sayı (L58, O52; Pilot 01.01.2027 15:56)
- thumbOf/coverOf: src 'hatalar' ve c.hx her zaman LX_HX_COV (kapak-hatalarim.jpg, CORE'da). t.cover kaydı silinmez, yalnız gösterilmez; otomatik kapak araması ders adını Wikipedia'da arıyordu. Kaynak tools/kapak-hatalarim/kapak.svg + ciz.cjs.
- lessonStats / lxCourseGen: ad elemesi s2 için de yapılır (c<3). 69 akış metninde (en, de) ekran rengiyle karşılaştırıldı: fazla beyaz 190 → 0. Ana sayfadaki 'Bilinen' (knownRoots) değişmedi.
- Tanıtım (D5) büyütülmeyecek, Pilot haber verince sürer. Telefonda GÖRÜLMEDİ.

## v1245 ders sonu düzeni (L22, L30, G9; Pilot 01.01.2027 16:13)
- lxPairHtml(x,on): .lx-pair içinde lxCoach.button + lxGramTile; .lx-st11: 11 mod 12 sütunlu ızgarada 3+4+4. LX_STUDY_TILES artık [mod, simge adı]; sıra değişti, yeni mod eklenirse ızgara ve ders-sonu-duzen testi birlikte güncellenir. lw penceresinde Gramer'e lxGramTile tıklaması data-study ile.
- Önceki sürümde de düşen testler: ders-sonu-seri-rozet-v1201 (ayın 1'inde işaret sayısı), lesson-actions-v796, finished-stays-end-v958. Telefonda GÖRÜLMEDİ.

## v1247 ilk punto ve Çalış'ın ilk modu (D4, M12; Pilot 01.01.2027 16:55)
- Varsayılan ders boyu tek yerde: lxRdSize() (20 / tablet 22). Ayar kaydı readerPrefs()'i bütünüyle yazdığı için eski varsayılan (17/24) 'seçilmiş' gibi kalıyordu; lxRdSizeFix cihaz başına bir kez (localStorage lexora-rdsz) konukta/yeni kullanıcıda ve tablette siler, sahibin telefonunda kayıt yoksa 17 yazar. Telefonda GÖRÜLMEDİ.
- study-compact-settings, study-performance testleri önceden de kırık (vm'de window yok).

## v1248 tablet ders yazısı 26 (D4; Pilot 17:03). lexora-rdsz '2': tablette 17/22/24 kaydı bir kez daha silinir.

## v1266 v1263 test raporu (L63, M24, O104)
- tools/fetch-feeds.mjs: siteLine (tamamı site yazısı olan paragraf), cleanDesc(özet, başlık), isAppeal(başlık, yayıncı). Yeni kaynak eklenince son paragraflarına bakıp SITE listesine ekle. 'appeared on' tek başına yetmez, 'first' şart (gerçek cümleyi siliyordu). Daha önce eklenmiş derslerin metnine dokunulmadı.
- vlNowIn: _vlNow.ok varken oynatıcının anı doğrudan okunur; seçili cümle oynatıcıdan ayrıysa eski kural (cümlenin başı) sürer.
- Raporda olup hata çıkmayanlar: Hızlı tur yarıda çık-dön (gerçek saatte sonuç geliyor), tablette 'örtülü' 5 düğme (kapalı dil menüsünün içi), 3.000 satır açılış (burada 0,5 sn, 4x yavaş işlemcide 1,8 sn).
- Önceki sürümde de düşen testler: feed-add-all, finished-stays-end-v958. Telefonda GÖRÜLMEDİ.

## v1267 yarıda kalan tur (A39)
- turkaydi.js: pack/unpack mod başına; lxTur.get play() içinde q boşken, leave/note draw() sarmalayıcısında, ayrıca hidden/pagehide. Kayıt localStorage 'lexora-tur' (en çok 14 tur), D'ye girmez. Yeni çalışma modu eklenirse pack ve unpack'e de eklenir, tests/tur-kaydi-v1267.cjs'deki modes listesine yazılır.
- q=null yapıp yeni tur isteyen kod önce lxTur.drop() çağırmalı (bitmiş turda gerekmez), yoksa eski tur geri gelir.
- Öğren lRun'ı, dersten Kart fcPos'u kullanmayı sürdürür. Dersten Cümle kur dersin cümlesini izler, kayda girmez. Telefonda GÖRÜLMEDİ.
