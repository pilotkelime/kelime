# Lexora kart şablonu ve Claude düzeltme dosyası (v550)

## Kart şablonu (her kelime)
- Üst satır (Etiketler alanı, aiApply yazar): ⭐ sıklık (1–3) · tür (pos) · seviye (cefr A1–C2) · YDS · konu (category) + 💡 hafıza ipucu.
- Kelime alanı: kelime; Almanca isim "der Tag, -e" (artikel + çoğul); fiil/düzensiz fiil çekimleri ikinci satırda (forms).
- Anlamlar (en fazla 4; yalnız çekirdek fiillerde en fazla 6: make, do, get, take, have, go, put, set, run, keep; machen, tun, gehen, nehmen, kommen, lassen, stehen, halten): **en sık kullanılan anlam 1. sırada**, sonra yaygın diğerleri. Nadir/argo/arkaik yok. **Bir satır = bir anlam (KILAVUZ K39):** iki ayrı anlam ya da iki ayrı tür (key: "anahtar" / "kilit, çok önemli") tek `tr` içine yazılmaz; `tr` içinde noktalı virgül ve satır ortasında "(sıfat)" gibi tür notu olmaz. 4 anlam doluyken karışık satır bölünürse kart 5 anlam olur ve `card.bolundu:true` yazılır; anlam silinmez.
- **Virgül = eş anlam, ayrı anlam = ayrı satır.** Anlamı farklı karşılıklar aynı anlamın içine virgülle yazılmaz (knock out: “bayıltmak” ve “devre dışı bırakmak” iki ayrı anlamdır). Denetim: virgüllü her karşılık o anlamın cümlesine oturmalı; oturmuyorsa ayrı anlamdır (KILAVUZ K19).
- Her anlam: tr (Türkçe, eş anlamlılar virgülle), en (İngilizce eş anlamlılar; Almanca kartta İngilizce karşılık),
  sentence (LX_SENT_RULE: 8–14 kelime, anlamı bağlamdan öğretir, diğer anlamlara uymaz, A2–B1 çevre kelime,
  tek çizilebilir sahne; hedef kelime aynen <b></b> içinde + hemen ardından kelimenin o anlamını gösteren 1 emoji (gerekirse 2, en çok 3), noktalama öncesi; KILAVUZ K10),
  sentence_tr (doğal Türkçe, karşılık <b></b>; dokununca açılır), resim (Gemini, o cümleye göre).
- hint: Türkçe ses benzerliği ya da ek/kök ayrımı, anahtar kısım <b></b>.

## Dışa aktarım: "Sözlük dosyasını indir" (Kart Onarımı)
`{format:'lexora-claude-v1', appv, at, models:{mid:{name,flds}}, words:{key:{rev, w,l,s,lv,tr,en,ex,extr,ar,pos,hint,cefr,category,tags,aiSenses,imgs,img,gs,gsh,rd,sl,alt,of,sn,susp,sck,sgk,note:{mid,f},seen}}}` (.json.gz)

## Düzeltme dosyası: "Claude düzeltme dosyasını yükle"
```
{"format":"lexora-claude-fix-v1","cards":[
 {"key":"de:arbeiten","rev":"<dışa aktarımdaki rev>","card":{
   "lemma":"arbeiten","forms":"arbeiten – arbeitet – arbeitete – hat gearbeitet","pos":"Verb","cefr":"A1","yds":false,"freq":3,
   "category":"Günlük","hint":"…<b>…</b>…",
   "senses":[{"tr":"çalışmak","en":"to work","sentence":"… <b>arbeitet</b> 💼.","sentence_tr":"… <b>çalışır</b>.","image_prompt":"…","from":0},
             {"tr":"işe yaramak","en":"to function","sentence":"…","sentence_tr":"…","image_prompt":"…","from":1}]}}]}
```
- `from`: eski anlam numarası (1'den), yeni anlam için 0. **Her eski anlam bir kez eşlenmeli** (silme yok), en fazla 4 anlam (çekirdek fiillerde 6).
- Yalnız ana kayıtlar (of olmayan). rev tutmazsa kart atlanır (dosyadan sonra değişmiş); v752: karta dışa aktarımdaki `trev` (yalnız metin izi) de yazılırsa, yalnız resmi/seviyesi değişen kart atlanmaz.
- Uygulama: aiApply şablonu; resim/sl/alt/gs/gsh/anlam kartları (key#n, sc ile) anlamıyla taşınır; yeni anlamın boş kutusu
  ara yerdeyse `lxslot_bos.png` yer tutucu; cümlesi değişen/boş kutular w.rd → Gemini resim paketi. D.revlog'a dokunulmaz.
- Geri alma: kv `claudeFixUndo` (son düzeltmenin önceki hâli).
