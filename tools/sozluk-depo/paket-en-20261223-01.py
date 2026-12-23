import json,re,sys
# (kelime, tür, cefr, sıklık, yds, konu, ipucu, biçimler, [(tr, en, cümle, çeviri)])
C=[
("keeper","Noun","B2",2,False,"İş","keep (tutmak, bakmak) + <b>-er</b> → bakan kişi: bekçi","",[
 ("bekçi, bakıcı","guard, caretaker, warden","The zoo <b>keeper</b> 🦁 fed the lions early every morning.","Hayvanat bahçesi <b>bakıcısı</b> her sabah erkenden aslanları besledi.")]),
("escort","Verb / Noun","B2",2,True,"Güvenlik","<b>eskort</b> araç: konvoya eşlik eden araç","escort – escorted – escorted",[
 ("eşlik etmek, refakat etmek","accompany, guide, usher","Two police officers will <b>escort</b> 🚓 the president to the airport.","İki polis memuru başkana havaalanına kadar <b>eşlik edecek</b>."),
 ("koruma, refakatçi","guard, bodyguard, convoy","The minister arrived at the hotel with an armed <b>escort</b> 💂 behind him.","Bakan otele arkasında silahlı bir <b>korumayla</b> geldi.")]),
("herald","Verb / Noun","C1",1,True,"Edebiyat","<b>haber</b> gibi oku: herald = haberci, haber vermek","herald – heralded – heralded",[
 ("müjdelemek, habercisi olmak","announce, signal, foreshadow","The first white flowers <b>herald</b> 🌼 the start of spring in our village.","İlk beyaz çiçekler köyümüzde baharın başlangıcını <b>müjdeler</b>."),
 ("haberci, ulak","messenger, announcer","A <b>herald</b> 📯 on a horse read the king's letter to the crowd.","At üstündeki bir <b>ulak</b> kralın mektubunu kalabalığa okudu.")]),
("correlation","Noun","C1",2,True,"Bilim","co- (birlikte) + <b>relation</b> (ilişki) → karşılıklı ilişki","",[
 ("bağıntı, karşılıklı ilişki","connection, link, relationship","The doctor's chart shows a clear <b>correlation</b> 📈 between smoking and lung disease.","Doktorun grafiği sigara ile akciğer hastalığı arasında açık bir <b>bağıntı</b> gösteriyor.")]),
("hut","Noun","B1",2,False,"Günlük","<b>hut</b> ≈ kulü<b>be</b>: küçük, basit ev; Pizza Hut = pizza kulübesi","",[
 ("kulübe","cabin, shack, shed","The shepherd slept in a small wooden <b>hut</b> 🛖 on the mountain.","Çoban dağdaki küçük ahşap bir <b>kulübede</b> uyudu.")]),
("chronicle","Noun / Verb","C1",1,True,"Edebiyat","<b>kronik</b>, kronoloji: zaman sırasıyla yazılan kayıt","chronicle – chronicled – chronicled",[
 ("tarihsel kayıt, vakayiname","record, history, annals","The monk wrote a <b>chronicle</b> 📜 of every war in the kingdom.","Keşiş krallıktaki her savaşın bir <b>vakayinamesini</b> yazdı."),
 ("kaydetmek, sırasıyla anlatmak","record, document, narrate","Her photos <b>chronicle</b> 📷 the slow building of the new bridge.","Fotoğrafları yeni köprünün yavaş yavaş yapılışını <b>kaydediyor</b>.")]),
("clone","Noun / Verb","B2",2,False,"Bilim","<b>klon</b>: Dolly koyun, birebir kopya","clone – cloned – cloned",[
 ("klon, birebir kopya","copy, duplicate, replica","The sheep in the laboratory is a <b>clone</b> 🐑 of its mother.","Laboratuvardaki koyun annesinin bir <b>klonu</b>."),
 ("klonlamak, kopyalamak","copy, duplicate, replicate","Scientists want to <b>clone</b> 🧬 the rare tree to save it.","Bilim insanları nadir ağacı kurtarmak için onu <b>klonlamak</b> istiyor.")]),
("commentator","Noun","B2",2,False,"Medya","comment (yorum) + <b>-ator</b> → yorum yapan: spiker, yorumcu","",[
 ("yorumcu, maç spikeri","announcer, reporter, analyst","The football <b>commentator</b> 🎙️ shouted loudly when the team scored a goal.","Takım gol atınca futbol <b>spikeri</b> yüksek sesle bağırdı.")]),
("disappoint","Verb","B1",3,True,"Duygu","dis- (olumsuz) + <b>appoint</b> → beklentiyi boşa çıkarmak","disappoint – disappointed – disappointed",[
 ("hayal kırıklığına uğratmak","let down, fail, upset","I studied all night because I did not want to <b>disappoint</b> 😞 my teacher.","Öğretmenimi <b>hayal kırıklığına uğratmak</b> istemediğim için bütün gece çalıştım.")]),
("brewery","Noun","B2",1,False,"Yiyecek-İçecek","brew (bira yapmak) + <b>-ery</b> (yer) → bira fabrikası","",[
 ("bira fabrikası","beer factory, brewhouse","Workers at the old <b>brewery</b> 🍺 fill thousands of bottles each day.","Eski <b>bira fabrikasındaki</b> işçiler her gün binlerce şişe dolduruyor.")]),
("mute","Adjective / Verb","B2",2,False,"Günlük","kumandadaki <b>MUTE</b> tuşu: sesi kapatır","mute – muted – muted",[
 ("sessiz, dilsiz","silent, speechless, voiceless","The frightened boy stood <b>mute</b> 🤐 in front of the angry headmaster.","Korkmuş çocuk öfkeli müdürün önünde <b>sessiz</b> durdu."),
 ("sesini kapatmak, kısmak","silence, turn off, quieten","Please <b>mute</b> 🔇 your microphone while the teacher is speaking online.","Öğretmen çevrim içi konuşurken lütfen mikrofonunun <b>sesini kapat</b>.")]),
("grenade","Noun","B2",1,False,"Askerî","<b>granat</b> ≈ nar: nar gibi parçalanan el bombası","",[
 ("el bombası","hand bomb, explosive","The soldier threw a <b>grenade</b> 💣 into the empty enemy bunker.","Asker boş düşman sığınağına bir <b>el bombası</b> attı.")]),
("lender","Noun","B2",2,True,"Ekonomi","lend (ödünç vermek) + <b>-er</b> → borç veren","",[
 ("borç veren, kredi veren","creditor, loaner, bank","The <b>lender</b> 🏦 gave the young couple money to buy a house.","<b>Kredi veren kurum</b> genç çifte ev almaları için para verdi.")]),
("query","Noun / Verb","B2",2,True,"İletişim","<b>question</b> ile aynı kök: que- → soru, sorgu","query – queried – queried",[
 ("soru, sorgu","question, inquiry, request","The customer sent a <b>query</b> ❓ about her missing parcel by email.","Müşteri kayıp kolisi hakkında e-postayla bir <b>soru</b> gönderdi."),
 ("sorgulamak, şüpheyle sormak","question, challenge, doubt","The accountant decided to <b>query</b> 🧾 the strange number on the bill.","Muhasebeci faturadaki tuhaf rakamı <b>sorgulamaya</b> karar verdi.")]),
("gale","Noun","B2",1,False,"Doğa","<b>gale</b> ≈ <b>gel</b>iyor fırtına: çok sert rüzgâr","",[
 ("sert rüzgâr, fırtına","strong wind, storm, squall","A fierce <b>gale</b> 🌬️ blew the roof off the small beach house.","Sert bir <b>fırtına</b> küçük sahil evinin çatısını uçurdu.")]),
("militant","Noun / Adjective","B2",2,True,"Siyaset","<b>militan</b>: Türkçedeki militan ile aynı","",[
 ("militan","fighter, extremist, activist","A masked <b>militant</b> 🥷 attacked the police station with a gun.","Maskeli bir <b>militan</b> karakola silahla saldırdı."),
 ("saldırgan, mücadeleci","aggressive, combative, radical","The <b>militant</b> ✊ workers blocked the factory gate for three days.","<b>Mücadeleci</b> işçiler fabrika kapısını üç gün boyunca kapattı.")]),
("pavilion","Noun","B2",1,False,"Mimari","<b>pavyon</b> ile aynı kökten: sergi yapısı, köşk","",[
 ("köşk, sergi pavyonu","summerhouse, kiosk, exhibition hall","The band played music in the white <b>pavilion</b> 🎪 in the park.","Bando parktaki beyaz <b>köşkte</b> müzik çaldı.")]),
("foreman","Noun","B2",1,False,"İş","fore (ön) + <b>man</b> (adam) → işçilerin önündeki adam: ustabaşı","foreman – foremen",[
 ("ustabaşı, formen","supervisor, overseer, boss","The <b>foreman</b> 👷 told the builders where to put the bricks.","<b>Ustabaşı</b> inşaat işçilerine tuğlaları nereye koyacaklarını söyledi.")]),
("organizer","Noun","B2",2,False,"İş","organize + <b>-er</b> → organize eden: düzenleyici","",[
 ("düzenleyici, organizatör","planner, coordinator, arranger","The concert <b>organizer</b> 📋 checked every ticket at the front door.","Konser <b>organizatörü</b> ön kapıda her bileti kontrol etti.")]),
("convict","Verb / Noun","C1",2,True,"Hukuk","<b>convince</b> (ikna etmek) ile aynı kök: suçu kanıtlanıp mahkûm edilen","convict – convicted – convicted",[
 ("mahkûm etmek, suçlu bulmak","sentence, condemn, find guilty","The jury may <b>convict</b> ⚖️ the thief after watching the camera video.","Jüri kamera görüntüsünü izledikten sonra hırsızı <b>mahkûm edebilir</b>."),
 ("mahkûm, hükümlü","prisoner, inmate, criminal","The escaped <b>convict</b> ⛓️ hid in a barn until the police came.","Kaçak <b>mahkûm</b> polis gelene kadar bir ahırda saklandı.")]),
("follower","Noun","B1",3,False,"Sosyal","follow (takip etmek) + <b>-er</b> → takipçi","",[
 ("takipçi, mürit","supporter, fan, disciple","Each new <b>follower</b> 📱 on her page gets a thank-you message.","Sayfasındaki her yeni <b>takipçi</b> bir teşekkür mesajı alıyor.")]),
("glitter","Verb / Noun","B2",1,False,"Günlük","<b>gl-</b> ışık sesi: glow, gleam, glitter → parıldamak","glitter – glittered – glittered",[
 ("parıldamak, ışıldamak","sparkle, shine, twinkle","The stars <b>glitter</b> ✨ above the quiet lake on cold winter nights.","Soğuk kış gecelerinde yıldızlar sessiz gölün üzerinde <b>parıldar</b>."),
 ("sim, pul","sparkles, sequins","The little girl put pink <b>glitter</b> 🎨 on her birthday card.","Küçük kız doğum günü kartına pembe <b>sim</b> sürdü.")]),
("mango","Noun","A2",2,False,"Yiyecek-İçecek","<b>mango</b>: Türkçedeki mango ile aynı","mango – mangoes",[
 ("mango","tropical fruit","She cut a sweet yellow <b>mango</b> 🥭 into slices for breakfast.","Kahvaltı için tatlı, sarı bir <b>mangoyu</b> dilimledi.")]),
("walnut","Noun","B1",2,False,"Yiyecek-İçecek","<b>wal</b>l + <b>nut</b>: duvar gibi sert kabuklu yemiş → ceviz","",[
 ("ceviz","nut","Grandpa cracked a <b>walnut</b> 🌰 with a stone under the old tree.","Dedem yaşlı ağacın altında taşla bir <b>ceviz</b> kırdı.")]),
("impairment","Noun","C1",2,True,"Sağlık","impair (bozmak) + <b>-ment</b> → bozukluk, yetersizlik","",[
 ("bozukluk, yetersizlik, engel","disability, damage, weakness","His hearing <b>impairment</b> 🦻 means he needs a small device in his ear.","İşitme <b>bozukluğu</b> yüzünden kulağında küçük bir cihaza ihtiyacı var.")]),
("plum","Noun","B1",2,False,"Yiyecek-İçecek","<b>plum</b> ≈ e<b>rik</b>: mor, sulu meyve; plumcake = erikli kek","",[
 ("erik","fruit","He picked a ripe purple <b>plum</b> 🍑 from the tree in the garden.","Bahçedeki ağaçtan olgun, mor bir <b>erik</b> kopardı.")]),
("clap","Verb / Noun","B1",2,False,"Hareket","<b>klap</b>: iki elin çarpma sesi → alkış","clap – clapped – clapped",[
 ("alkışlamak, el çırpmak","applaud, cheer","The children <b>clap</b> 👏 their hands when the clown falls down.","Palyaço yere düşünce çocuklar <b>el çırpıyor</b>."),
 ("gürleme, şaklama","bang, crack, boom","A loud <b>clap</b> ⚡ of thunder woke the baby in the night.","Gece yüksek bir gök <b>gürlemesi</b> bebeği uyandırdı.")]),
("inmate","Noun","C1",2,True,"Hukuk","<b>in</b> (içeride) + <b>mate</b> (arkadaş) → içerideki: mahkûm","",[
 ("mahkûm, tutuklu","prisoner, convict, detainee","Each <b>inmate</b> 🔒 in the prison wears an orange uniform all day.","Hapishanedeki her <b>mahkûm</b> bütün gün turuncu üniforma giyer.")]),
("flirt","Verb / Noun","B2",2,False,"Sosyal","<b>flört</b>: Türkçedeki flört ile aynı","flirt – flirted – flirted",[
 ("flört etmek, kur yapmak","tease, chat up, court","He likes to <b>flirt</b> 😉 with the waitress whenever he orders coffee.","Ne zaman kahve ısmarlasa garson kızla <b>flört etmeyi</b> sever."),
 ("flörtöz kişi","tease, charmer","Everyone at the party knew Tom was a <b>flirt</b> 💘 who winked at everybody.","Partideki herkes Tom'un herkese göz kırpan bir <b>flörtöz</b> olduğunu biliyordu.")]),
("stocking","Noun","B1",1,False,"Giyim","<b>sock</b> (çorap) gibi düşün: stocking = uzun kadın çorabı","",[
 ("uzun çorap, kadın çorabı","hose, sock, tights","The child hung a red <b>stocking</b> 🧦 by the fireplace for presents.","Çocuk hediyeler için şöminenin yanına kırmızı bir <b>çorap</b> astı.")]),
("contestant","Noun","B2",2,False,"Medya","contest (yarışma) + <b>-ant</b> (yapan kişi) → yarışmacı","",[
 ("yarışmacı","competitor, participant, player","The last <b>contestant</b> 🎤 sang a song and won the big prize.","Son <b>yarışmacı</b> bir şarkı söyledi ve büyük ödülü kazandı.")]),
("cleanse","Verb","B2",1,True,"Sağlık","<b>clean</b> (temiz) + -se → iyice temizlemek, arındırmak","cleanse – cleansed – cleansed",[
 ("temizlemek, arındırmak","clean, purify, wash","The nurse used warm water to <b>cleanse</b> 🧼 the cut on his knee.","Hemşire dizindeki kesiği <b>temizlemek</b> için ılık su kullandı.")]),
("mermaid","Noun","B1",1,False,"Edebiyat","mer (deniz, <b>mar</b>ina) + <b>maid</b> (kız) → deniz kızı","",[
 ("deniz kızı","sea maiden, siren","In the story, a <b>mermaid</b> 🧜 saves the sailor from the deep sea.","Hikâyede bir <b>deniz kızı</b> denizciyi derin denizden kurtarır.")]),
("antibody","Noun","C1",2,True,"Sağlık","<b>anti</b> (karşı) + <b>body</b> (cisim) → mikroba karşı cisim: antikor","antibody – antibodies",[
 ("antikor","immune protein","After the vaccine, a blood test found the <b>antibody</b> 🩸 against the virus.","Aşıdan sonra kan testi virüse karşı <b>antikoru</b> buldu.")]),
("extremist","Noun","C1",2,True,"Siyaset","extreme (aşırı) + <b>-ist</b> → aşırılık yanlısı","",[
 ("aşırılık yanlısı, radikal","radical, fanatic, militant","Police arrested an <b>extremist</b> 🚨 who planned to burn the parliament building.","Polis meclis binasını yakmayı planlayan bir <b>aşırılık yanlısını</b> tutukladı.")]),
("motorway","Noun","B1",2,False,"Ulaşım","<b>motor</b> + <b>way</b> (yol) → motorlu taşıt yolu: otoyol","",[
 ("otoyol, otoban","highway, freeway, expressway","Trucks drive fast on the <b>motorway</b> 🛣️ between the two big cities.","Kamyonlar iki büyük şehir arasındaki <b>otoyolda</b> hızlı gider.")]),
("facade","Noun","C1",1,True,"Mimari","<b>face</b> (yüz) → binanın yüzü: cephe; mecazen sahte görünüş","",[
 ("ön cephe","front, exterior, frontage","Workers painted the <b>facade</b> 🏛️ of the old theatre bright white.","İşçiler eski tiyatronun <b>ön cephesini</b> parlak beyaza boyadı."),
 ("sahte görünüş, maske","mask, pretence, show","His smile was only a <b>facade</b> 🎭 hiding how sad he felt.","Gülümsemesi, ne kadar üzgün olduğunu gizleyen bir <b>maskeydi</b> yalnızca.")]),
("sentinel","Noun","C1",1,False,"Askerî","<b>sense</b> (sezmek) kökünden: tehlikeyi sezen nöbetçi","",[
 ("nöbetçi, gözcü","guard, sentry, watchman","A lone <b>sentinel</b> 💂 stood at the castle gate all night.","Yalnız bir <b>nöbetçi</b> bütün gece kale kapısında durdu.")]),
("mop","Noun / Verb","B1",1,False,"Ev","<b>mop</b>: Türkçede de mop → saplı paspas","mop – mopped – mopped",[
 ("saplı paspas","floor cleaner, swab","She took a wet <b>mop</b> 🧹 and a bucket to the kitchen.","Islak bir <b>paspas</b> ve bir kova alıp mutfağa gitti."),
 ("paspaslamak, silmek","wipe, clean, wash","Please <b>mop</b> 🪣 the bathroom floor after the children finish their bath.","Çocuklar banyolarını bitirince lütfen banyo zeminini <b>paspasla</b>.")]),
("lash","Noun / Verb","B2",1,False,"Günlük","eye<b>lash</b> = kirpik; lash = kırbaç gibi ince ve uzun","lash – lashed – lashed",[
 ("kirpik","eyelash","A tiny <b>lash</b> 👁️ fell from her eye onto her cheek.","Gözünden yanağına minik bir <b>kirpik</b> düştü."),
 ("kırbaçlamak, şiddetle vurmak","whip, beat, strike","Huge waves <b>lash</b> 🌊 the rocks below the lighthouse during the storm.","Fırtınada dev dalgalar deniz fenerinin altındaki kayaları <b>kırbaçlıyor</b>.")]),
("lessen","Verb","B2",1,True,"Genel","<b>less</b> (daha az) + -en (yapmak) → azaltmak","lessen – lessened – lessened",[
 ("azaltmak, hafifletmek","reduce, decrease, ease","This cream will <b>lessen</b> 🧴 the pain of the burn on your hand.","Bu krem elindeki yanığın acısını <b>azaltacak</b>.")]),
("moan","Verb / Noun","B2",2,False,"Duygu","<b>mooo-an</b>: acıyla çıkan uzun ses → inlemek","moan – moaned – moaned",[
 ("inlemek","groan, whimper, wail","The injured player began to <b>moan</b> 😖 and held his broken leg.","Sakatlanan oyuncu <b>inlemeye</b> başladı ve kırık bacağını tuttu."),
 ("sızlanmak, yakınmak","complain, grumble, whine","My brother will <b>moan</b> 😩 about his homework every single evening.","Kardeşim her akşam ödevinden <b>sızlanır</b>.")]),
("smoker","Noun","B1",2,False,"Sağlık","smoke (sigara içmek) + <b>-er</b> → sigara içen","",[
 ("sigara içen kişi, tiryaki","tobacco user","The <b>smoker</b> 🚬 stood outside the café in the cold rain.","<b>Sigara içen adam</b> soğuk yağmurda kafenin dışında durdu.")]),
("coyote","Noun","B2",1,False,"Hayvanlar","<b>koyot</b>: Amerika'nın çakalı, çizgi filmdeki Coyote","",[
 ("çakal, kır kurdu","prairie wolf","A hungry <b>coyote</b> 🐺 howled at the moon in the desert.","Aç bir <b>çakal</b> çölde aya karşı uludu.")]),
("handshake","Noun","B1",2,False,"Sosyal","<b>hand</b> (el) + <b>shake</b> (sallamak) → el sıkışma","",[
 ("el sıkışma, tokalaşma","greeting, grip","The two leaders ended the meeting with a firm <b>handshake</b> 🤝 and a smile.","İki lider toplantıyı sıkı bir <b>tokalaşma</b> ve gülümsemeyle bitirdi.")]),
("countenance","Noun","C2",1,False,"Edebiyat","<b>count</b> gibi sayılacak yüz hatları: yüz ifadesi, çehre","",[
 ("yüz ifadesi, çehre","face, expression, look","The old judge had a calm <b>countenance</b> 😌 even during loud arguments.","Yaşlı yargıcın gürültülü tartışmalarda bile sakin bir <b>yüz ifadesi</b> vardı.")]),
("goblin","Noun","B2",1,False,"Edebiyat","<b>goblin</b>: masallardaki çirkin, yaramaz cüce → cin","",[
 ("cin, gulyabani","imp, gnome, sprite","In the fairy tale, a green <b>goblin</b> 👺 steals gold from the miners.","Masalda yeşil bir <b>cin</b> madencilerden altın çalar.")]),
("elf","Noun","B1",1,False,"Edebiyat","<b>elf</b>: sivri kulaklı masal varlığı (Yüzüklerin Efendisi)","elf – elves",[
 ("elf, orman perisi","fairy, sprite, pixie","An <b>elf</b> 🧝 with pointed ears helped Santa wrap the presents.","Sivri kulaklı bir <b>elf</b> Noel Baba'ya hediyeleri paketlemede yardım etti.")]),
("lantern","Noun","B1",2,False,"Günlük","<b>lamba</b> ile aynı aile: elde taşınan fener","",[
 ("fener","lamp, light, torch","She carried a small <b>lantern</b> 🏮 through the dark garden at night.","Gece karanlık bahçede küçük bir <b>fener</b> taşıdı.")]),
("dormitory","Noun","B1",2,False,"Eğitim","<b>dorm</b> ≈ uyumak (Fransızca dormir): uyunan yer → yurt","dormitory – dormitories",[
 ("yurt, yatakhane","dorm, residence hall","Four students share one room in the university <b>dormitory</b> 🛏️ near the library.","Kütüphanenin yanındaki üniversite <b>yurdunda</b> dört öğrenci bir odayı paylaşıyor.")]),
("inquire","Verb","B2",2,True,"İletişim","<b>in</b> + <b>quire</b> (question kökü) → soruşturmak, sormak","inquire – inquired – inquired",[
 ("sormak, bilgi istemek","ask, question, enquire","She called the station to <b>inquire</b> 📞 about the last train home.","Eve giden son treni <b>sormak</b> için istasyonu aradı.")]),
("haste","Noun","B2",1,True,"Zaman","<b>has</b>ta gibi telaş: acele; hasty = aceleci","",[
 ("acele, telaş","hurry, rush, speed","In his <b>haste</b> 🏃 to catch the bus, he forgot his bag.","Otobüse yetişme <b>telaşıyla</b> çantasını unuttu.")]),
("hearth","Noun","C1",1,False,"Ev","<b>heat</b> (ısı) + <b>earth</b> (zemin) → ateşin yandığı yer: ocak","",[
 ("ocak, şömine önü","fireplace, fireside","The cat slept on the warm stones of the <b>hearth</b> 🔥 all evening.","Kedi bütün akşam <b>ocağın</b> sıcak taşlarının üstünde uyudu.")]),
("heave","Verb","C1",1,False,"Hareket","<b>heavy</b> (ağır) ile aynı kök: ağır şeyi güçle kaldırmak","heave – heaved – heaved",[
 ("güçlükle kaldırmak, çekmek","lift, haul, pull","Three men had to <b>heave</b> 💪 the piano up the narrow stairs.","Üç adam piyanoyu dar merdivenden yukarı <b>güçlükle kaldırmak</b> zorunda kaldı.")]),
("eagerness","Noun","B2",1,False,"Duygu","eager (hevesli) + <b>-ness</b> → heves, şevk","",[
 ("heves, şevk, isteklilik","enthusiasm, keenness, zeal","The puppy showed its <b>eagerness</b> 🐶 by jumping at the door before walks.","Yavru köpek yürüyüşten önce kapıya zıplayarak <b>hevesini</b> gösterdi.")]),
("indignation","Noun","C1",1,True,"Duygu","in- (değil) + <b>dign</b> (dignity: onur) → haksızlığa duyulan öfke","",[
 ("haklı öfke, infial","anger, outrage, resentment","The fans shouted with <b>indignation</b> 😠 when the referee cancelled the goal.","Hakem golü iptal edince taraftarlar <b>öfkeyle</b> bağırdı.")]),
("mania","Noun","C1",1,True,"Psikoloji","<b>mani</b>, manyak: aşırı düşkünlük, çılgınlık","",[
 ("aşırı düşkünlük, çılgınlık","obsession, craze, passion","His <b>mania</b> 🧸 for collecting toy cars filled three whole rooms.","Oyuncak araba biriktirme <b>çılgınlığı</b> üç odayı tamamen doldurdu.")]),
("conjecture","Noun / Verb","C2",1,True,"Bilim","con- + <b>ject</b> (atmak: project) → ortaya fikir atmak: tahmin","conjecture – conjectured – conjectured",[
 ("tahmin, varsayım","guess, speculation, assumption","Without any footprints, the detective's idea was only a <b>conjecture</b> 🕵️ about the thief.","Hiç ayak izi olmadığından dedektifin fikri hırsız hakkında yalnızca bir <b>tahmindi</b>.")]),
("magistrate","Noun","C1",1,True,"Hukuk","<b>master</b> / majeste kökü: küçük davalara bakan yargıç","",[
 ("sulh hâkimi, yargıç","judge, justice","The <b>magistrate</b> 👨‍⚖️ ordered the driver to pay a small fine.","<b>Sulh hâkimi</b> sürücüye küçük bir para cezası ödemesini emretti.")]),
("crimson","Adjective / Noun","C1",1,False,"Renkler","<b>kırmız</b> ile aynı kökten (kermes böceği): koyu kırmızı","",[
 ("koyu kırmızı, kızıl","deep red, scarlet, ruby","The queen wore a long <b>crimson</b> 👗 dress to the winter ball.","Kraliçe kış balosuna uzun, <b>koyu kırmızı</b> bir elbise giydi.")]),
]
EMO=re.compile(r'^\s?[\u2600-\u27bf\U0001F000-\U0001FAFF\u2300-\u23ff\u2b00-\u2bff]')
cards=[];bad=[]
for w,pos,cefr,fr,yds,cat,hint,forms,S in C:
    ss=[]
    for tr,en,sen,sentr in S:
        plain=re.sub(r'<[^>]+>','',sen); plain=re.sub(r'[^\w\s\'-]','',plain); n=len(plain.split())
        m=re.search(r'<b>([^<]+)</b>(.{0,3})',sen)
        if not m or m.group(1)!=w: bad.append((w,'hedef kelime aynen değil',sen))
        elif not EMO.match(m.group(2)): bad.append((w,'emoji yok',sen))
        if not 8<=n<=14: bad.append((w,'uzunluk %d'%n,sen))
        if '<b>' not in sentr: bad.append((w,'çeviride kalın yok',sentr))
        if len([x for x in en.split(',') if x.strip()])>4 or any(len(x.split())>3 for x in en.split(',')): bad.append((w,'en açıklama gibi',en))
        ss.append(dict(tr=tr,en=en,sentence=sen,sentence_tr=sentr))
    if '<b>' not in hint: bad.append((w,'ipucu kalın yok',hint))
    c=dict(pos=pos,cefr=cefr,freq=fr,yds=yds,category=cat,hint=hint,senses=ss)
    if forms: c['forms']=forms
    cards.append(dict(w=w,card=c))
ws=[c['w'] for c in cards]; assert len(ws)==len(set(ws))
for b in bad: print(b)
print(len(cards),'kart',sum(len(c['card']['senses']) for c in cards),'anlam',len(bad),'sorun')
if not bad:
    json.dump(dict(format='lexora-sozluk-depo-v1',l='en',at='2026-12-23',cards=cards,forms=[]),open(sys.argv[1],'w',encoding='utf8'),ensure_ascii=False,indent=0)
