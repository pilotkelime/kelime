#!/usr/bin/env python3
"""Dersteki kelimenin o cümledeki anlamı ve cümle çevirileri (kılavuz K30, O54, O55). "Ders hazırlama Lexora" görevi kullanır.
  python3 anlam.py goster <anlam-is-X.json> <liste.txt>                 -> cümleler ve altında numaralı kelimeler
  python3 anlam.py paket  <anlam-is-X.json> <cevap.txt> <çıktı klasörü> -> anlam-X.json ; "N hata"
  python3 anlam.py fark   <anlam-is-X.json> <cevap1.txt> <cevap2.txt>   -> iki bağımsız cevabın ayrıldığı satırlar
  python3 anlam.py sira   <is-adlari.txt> <cevap-adlari.txt>            -> cevabı olmayan işler, yapılacak sırayla (önce "on": yeni eklenen / açılan ders)
Listede "şimdi: X" uygulamanın o an yazdığı karşılıktır. "✓" varsa X doğruysa satır yazılmayabilir (yazılmayan = onaylandı); yanlışsa satır zorunlu. "✓" yoksa satır her durumda zorunludur.
Karşılık kelimenin altında görünür: gramer etiketi yazılmaz ("mastar eki (-mek)" değil "-mek"; "gelecek zaman" değil "-ecekti"). "şimdi:" karşılığı doğruysa aynı anlamı başka sözle yeniden yazma.
Aynı kelime cümlede birden çok geçiyorsa her geçiş ayrı satırdır; "[şu geçiş: …]" hangisi olduğunu gösterir. Yalnız O geçişin anlamını yaz: "takes pity on Joey … sends him on a trip": ilk on = takes pity on öbeği (acımak), ikinci on = -e. Öbek sütunu yalnız o geçişi içeren öbek için yazılır.
KELİME KURALLARI (kılavuz O71, O72; görev metniyle çelişirse BURASI geçer):
  1) KARTTAKİ ANLAM ÖNCE GELİR. Numaralı anlamlardan biri cümleye uyuyorsa NUMARASINI ve o anlamın KARTTAKİ sözcüğünü yaz; çeviri başka bir sözcük seçmiş olsa da. "influential tech figures", çeviride "etkili isimler", kartta "3) şahsiyet, figür, şekil" → 3 | şahsiyet ("isim" YANLIŞ: figure isim demek değildir).
     itinerant, kartta "1) gezici, seyyar", çeviride "gezgin barmen" → 1 | gezici ("0 | gezgin | yeni" YANLIŞ: aynı anlamdır, kart boşuna yeni anlam bekler).
     Çevirideki sözcüğü kopyalama; sözlük o kelime için o karşılığı vermiyorsa yazma. Hiçbir numara gerçekten uymuyorsa:  no | 0 | sözlükteki karşılık | yeni
  2) EDAT VE BAĞLAÇ ("EDAT/BAĞLAÇ" yazan satırlar: in, on, at, by, for, to, with, as, so, auf, an, en…) ayrı bir dikkat ister. Her birinde sırayla sor: a) Yanındaki kelimelerle kalıp mı kuruyor? (in conversation with, on hold, at least, takes pity on) → anlam öbeğindir: dördüncü sütuna öbeği yaz (öbeğin altında görünür), aynı öbeği A satırına da yaz.
     b) Kalıp değilse YALNIZ edatın bu cümledeki görevini yaz: -de, -e, -den, -in, için, ile, tarafından, üzerinde, hakkında, -ken, çünkü… Yer mi, zaman mı, süre mi (in three days → sonra), araç mı, neden mi olduğuna cümleden karar ver. Fiil, isim ya da bütün öbeğin anlamı (sohbet ederken, bizzat, acımak) tek edatın altına ASLA yazılmaz.
SIRA (kılavuz O81): her cümlede ÖNCE öbekleri bul, sonra kelimelere geç. Anlam ancak birkaç kelime birlikteyken çıkıyorsa öbektir ve kelimeye tek başına yazılmaz: make a determination → karar vermek; make'in satırı "no | 0 | karar vermek | make a determination". Aynısı take, get, give, have, do, set, put, keep, hold ile kurulan her kalıpta ve yerleşik terimde (martial law) geçerlidir. Bir öbeğin anlamı her satırda aynı sözle yazılır.
  3) LEXORA'NIN ÜSTÜNE ÇIK, DOĞRUSUNU BOZMA (kılavuz O85). "şimdi:" Lexora'nın kendi kararıdır; ✓ olanların büyük çoğunluğu doğrudur. Yalnız ANLAM yanlışsa değiştir; aynı anlamı başka sözle yazma (öğretmen yerine eğitmen, boyut yerine ölçek). ✓ bir satırı değiştirmeden önce sor: şimdiki karşılık bu cümlede gerçekten yanlış mı? Araç değiştirilen ✓ satırları "✓ DEĞİŞTİ" diye basar: her birine yeniden bak, emin değilsen satırı sil.
  4) YARDIMCI FİİL (did, do, does, would, will, have, had; haben, werden) kendi görevini alır: did not → -medi, do you → mi, would → -ecekti / -erdi, going to → -ecek, hat … gesagt → -di. Asıl fiilin anlamı ona yazılmaz ("did not" → istememek YANLIŞ).
  5) KALIBIN PARÇASINA ÇEVİRİDEKİ FİİL YAZILMAZ: made very important decisions, çeviride "kararlar aldı" → made'e "almak" YAZMA (make almak demek değildir); kartta uyan anlam, yoksa "?" . Öbek sütunu yalnız yerleşik kalıp içindir (plead guilty, take place); serbest dizi öbek değildir (makes an uncredited cameo, grows tense).
  6) BÜYÜK HARFLİ TEK KELİME (kılavuz O99, Pilot 01.01.2027: "Carlton… özel isim olduğunu algılayamadı"): özel ad ise (kişi, yer, spor kulübü, şirket, marka: Carlton, Fincher) anlam uydurma ve "?" bırakma; ad satırı yaz:  12 | ad | - | Avustralya futbol kulübü . Addan türeyen uyruk ve sıfat sıradan kelimedir, anlamı yazılır: Beninese → Beninli, Victorian → Viktorya dönemi. Dersin dilinde olmayan kelime A satırında "yabancı:xx" olur.
Listenin başında "KULLANICI DÜZELTTİ" varsa: önceki derslerde yapay zekânın kararı beğenilmemiş, Lexora'nınki seçilmiştir. Aynı kelimede ve benzer durumda aynı hatayı yapma.
Emin olunamayan kelime:  no | ?      (karar yazılmaz, uygulama eskisi gibi davranır)
Çeviri satırı (T1, T2… ; yalnız YANLIŞ ya da EKSİK çeviri için yazılır, doğru çeviri yazılmaz):  T4 | cümlenin doğal Türkçesi
Temizlik satırı (yalnız GEREKEN cümle için; T satırında "metin:" ile izin yazar, kılavuz O57):
  metin: serbest (sesi yok) → M4 | sil   (reklam, menü ya da düğme yazısı, çerez uyarısı, "abone ol / paylaş" satırı, sayfa artığı, kod)   ya da   M4 | aynı cümlenin yazım ve dizgi yanlışı düzeltilmiş hâli
  metin: yalnız yazım (sesi ya da videosu var) → M4 | düzeltilmiş cümle ; kelime SAYISI aynı kalır, silme ve ekleme yok, duyulan söz değişmez
  metin yazmıyorsa (kütüphane dersi) dokunulmaz. Doğru cümle yeniden yazılmaz, kısaltılmaz; İngiliz ve Amerikan yazımı ikisi de doğrudur. Silinen cümlenin kelimeleri ve çevirisi için satır gerekmez.
  Düzeltilen cümlenin kelime, ad ve çeviri satırları yine eski numaralarıyla yazılır.
cevap.txt satırı:  no | anlam numarası (uyan yoksa 0) | cümledeki Türkçe anlam (1-3 kelime, sözlük biçimi)
  Anlam tek kelimenin değil öbeğin ise (prime minister → başbakan) dördüncü sütuna öbeği cümledeki yazılışıyla ekle:  7 | 0 | başbakan | prime minister
Kelime listesindeki satır o cümlede sıradan kelime değil ÖZEL AD ise (UK's Times newspaper):  12 | ad | - | İngiliz gazetesi     (üçüncü sütun Türkçe adı ya da "-"; dördüncü ne olduğu, en çok 30 harf; bilmiyorsan "-")
Ad satırı (listede N1, N2… ; kılavuz O54):  N1 | ad / öbek / yok | Türkçe karşılık ya da kısa açıklama ("-" = yok)
  ad   = çevrilmeyen özel ad (kişi, sokak, şirket, marka, yer). Bilinmesi gereken bir anlamı varsa kısa yaz: Downing Street → İngiliz hükümeti; yoksa "-".
       Film, kitap, şarkı, kurum adı gibi ÇEVRİLEBİLEN adda beş sütun yaz: çevirisi, kim / ne olduğu, içinde öğrenilecek kalıp varsa kalıp ve anlamı (kılavuz O63):
         N1 | ad | Bir Zamanlar Hollywood'da | 2019 yapımı Tarantino filmi | once upon a time = bir zamanlar
       Çevrilmeyen adda (kişi, şirket, yer) çeviri "-" kalır, bilgi dördüncü sütuna yazılır: N2 | ad | - | Amerikalı aktör . ("ABD'li" değil "Amerikalı" yaz.) Kalıp ayrıca öğrenme önerisi olur; yalnız gerçekten öğrenmeye değer kalıbı yaz. Kalıp yoksa beşinci sütun yazılmaz.
  öbek = Türkçede yerleşik karşılığı olan, öğrenilecek ad ya da terim: Supreme Court → Yüksek Mahkeme, Civil War → İç Savaş. Karşılık zorunlu.
  Tek kelimelik adda (kılavuz O67) dördüncü sütun ZORUNLUDUR ve kelimenin altında görünür: yer, kurum, marka, tanınmış kişi ise ne olduğunu 2-4 kelimeyle yaz (en çok 30 harf):
         N3 | ad | - | Amerika'da bir şehir        (Detroit)       N4 | ad | Londra | İngiltere'nin başkenti        (London; Türkçesi farklıysa üçüncü sütun)
       Öyküdeki kişi ya da sıradan kişi adıysa (Cliff, Karen) dördüncü sütun "-". Bilgiyi doğru bilmiyorsan "-" yaz, tahmin etme (Detroit şehirdir, eyalet değil).
  Tek kelimelik satırda: ad = gerçekten özel ad (Fincher); öbek = ad değil, sıradan kelime, bu cümledeki Türkçesini yaz (Mis-Adventures → talihsiz maceralar).
  Dizinin sınırı yanlışsa (Minister Roberto Luque) "yok" de, doğrusunu A satırlarıyla yaz.
  yok  = ad değil; yalnız büyük harfle yazılmış sıradan kelimeler (başlık, cümle başı). Karşılık "-".
BÖLME (A satırları; kılavuz O59, Pilot: "yapay zekâ çözümleyip doğru getirecek"): T satırındaki "bölme:" uygulamanın kendi tahminidir ve sık sık yanlıştır. HER cümleyi kendin oku, birimleri doğru sınırlarıyla yaz; tahmin doğruysa tekrar yazma. Numara T satırınınkidir:
  A4 | öbek | Infrastructure Minister | altyapı bakanı     öğrenilecek kalıp, bileşik, unvan, deyim, öbek fiil: 2-4 kelime, cümlede yan yana, Türkçesi zorunlu. Serbest dizi (the big house) öbek değildir.
  A4 | ad | Roberto Luque | -                              çevrilmeyen özel ad; unvan (Minister, President, Dr) adın içine girmez.
  A4 | ad | Once Upon a Time in Hollywood | Bir Zamanlar Hollywood'da | 2019 yapımı Tarantino filmi | once upon a time = bir zamanlar     (çeviri ya da "-" | bilgi ya da "-" | varsa içindeki kalıp; N satırındaki kuralla aynı)
  A4 | yabancı:fr | raz-de-marée | gelgit dalgası          dersin dilinde olmayan tek kelime ve dil kodu
  A4 | yok | Minister Roberto Luque                        tahmin yanlış: ne ad ne öbek (onunla çakışan doğru birimi yazdıysan bu satır gerekmez)
  TÜRKÇESİ OLMAYAN ÖBEK (kılavuz O98, Pilot 01.01.2027: "country of citizenship, if applicable… bunlar kalıp; yapay zekâ niye kaçırdı?"): bölmede "(Türkçesi YOK)" yazan her öbek okurun ekranında soluk zeminle görünür ama altı boştur. Her biri için A satırı ZORUNLUDUR:
    gerçek kalıp, terim ya da yerleşik söz ise   A4 | öbek | country of citizenship | vatandaşı olunan ülke     (if applicable → varsa ; noted for → ile tanınan)
    kalıp değil, serbest dizi ise                 A4 | yok | the big house
    Sınırı yanlışsa doğru sınırla yaz (onunla çakışan birim yeter). Tahmin doğru diye boş bırakılmaz.
  Parça cümledeki yazılışıyla harfi harfine yazılır; aynı cümlede birimler çakışmaz. Bütün cümleler okununca cevap.txt'nin sonuna tek satır:  A | bitti   (bu satır yoksa paket yapılmaz).
İş (telefon yazar): {"format":"lexora-anlam-is-v1","batch":X,"s":[{"l","s","tr"?}],"q":[{"k","w","i","T"?}],"n"?:[{"k","t","i"}]}
"""
import sys, os, re, json
_ASEC = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'anlamsec.js'), encoding='utf-8').read()
EDAT = dict(re.findall(r"(\w\w):'([^']*)'", re.search(r"const SM=\{(.*?)\};", _ASEC, re.S).group(1)))  # tek liste: uygulamadaki (O90)
EDAT = {k: set(v.split()) for k, v in EDAT.items()}
KARS = re.search(r'KARS=/\^\(\?:(.*)\)\$/u;', open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'anlamsec.js'), encoding='utf-8').read()).group(1).replace(r'\p{L}', r'[^\W\d_]')  # tek liste: uygulamadaki
YARD = {'en': set('did do does would will have has had'.split()), 'de': set('habe hast hat haben habt hatte hatten werde wirst wird werden würde würden'.split())}
def sade(t): return re.sub(r'\s+', ' ', re.sub(r'\([^)]*\)', ' ', str(t or ''))).strip(' ,').lower()
def ayni(q, m, tr):  # yalnız sözü değişen, anlamı aynı kalan karar: aynı karşılık (ayraç farkı) ya da kartta aynı numaranın eş anlamlısı
    p = sade(q.get('p')); T = q.get('T', [])
    if not p or not q.get('c'): return False
    if p == sade(tr): return True
    k = [sade(x) for x in re.split(r'[,;]', T[m - 1])] if 0 < m <= len(T) else []
    return p in k and sade(tr) in k
def edat(l, w): return w.lower() in EDAT.get(l, ())
def edatmi(tr):
    q = re.sub(r'\([^)]*\)', ' ', tr).strip().lower()
    if not q or q[0] == '-': return bool(q)
    T = re.split(r'[\s,;/]+', q); k = sum(1 for t in T if re.fullmatch(KARS, t))
    return not any(re.fullmatch(r'[^\W\d_]{2,}m[ea]k', t) for t in T) and k > 0 and (len(T) < 3 or k * 2 >= len(T))
def satirlar(p):
    o = {}
    for ln in open(p, encoding='utf-8'):
        a = [x.strip() for x in ln.split('|')]
        if a[0]: o[a[0] + ' ' + a[2] if re.fullmatch(r'A\d+', a[0]) and len(a) > 2 else a[0]] = ' | '.join(a[1:])
    return o
def bilgi(ad, isim, ek, err):
    o = {}; ek = ['' if x == '-' else x for x in ek]
    if ek and ek[0]:
        if len(ek[0]) > 70 or re.search(r'[<>=;@]', ek[0]): err.append(ad + ': bilgi uzun ya da bozuk')
        o['i'] = ek[0]
    if len(ek) > 1 and ek[1]:
        z = [x.strip() for x in ek[1].split('=')]
        if len(z) != 2 or not z[1] or len(z[1]) > 40 or not 2 <= len(z[0].split()) <= 4 or not re.search(r'(?<!\w)' + re.escape(z[0].lower()) + r'(?!\w)', isim.lower()): err.append(ad + ': kalıp "kalıp = anlamı" biçiminde ve adın içinde olmalı (2-4 kelime)')
        else: o['p'] = [{'w': z[0].lower(), 'tr': z[1]}]
    return o
HAFIF = set('make makes made making take takes took taken taking get gets got getting give gives gave given giving have has had having do does did doing go goes went gone going come comes came coming set sets setting put puts putting keep keeps kept keeping hold holds held holding run runs ran running bring brings brought bringing pay pays paid paying catch catches caught break breaks broke broken turn turns turned call calls called look looks looked machen macht machte gemacht nehmen nimmt nahm genommen geben gibt gab gegeben stellen stellt gestellt setzen setzt gesetzt kommen kommt kam bringen bringt gebracht halten hält hielt gehalten'.split())
def main():
    if len(sys.argv) < 4: sys.exit(__doc__)
    if sys.argv[1] == 'sira':
        A, B = ([x.strip() for x in open(p, encoding='utf-8') if x.strip()] for p in sys.argv[2:4]); B = set(B)
        I = {m.group(1) for m in (re.fullmatch(r'anlam-is-([a-z0-9]+)\.json', x) for x in A) if m and 'anlam-%s.json' % m.group(1) not in B}
        for b in sorted((x for x in I if x.startswith('on')), reverse=True) + sorted((x for x in I if not x.startswith('on')), reverse=True): print('anlam-is-%s.json' % b)
        if not I: print('bitti')
        return
    j = json.load(open(sys.argv[2], encoding='utf-8'))
    assert j.get('format') == 'lexora-anlam-is-v1', 'iş dosyası değil'
    if not re.fullmatch(r'[a-z0-9]+', str(j.get('batch', ''))): sys.exit('parti adı bozuk')
    S, Q, NM, CT = j['s'], j['q'], j.get('n', []), j.get('c', [])
    if sys.argv[1] == 'goster':
        by = {}
        for n, q in enumerate(Q, 1): by.setdefault(q['i'], []).append((n, q))
        for n, q in enumerate(CT, 1): by.setdefault(q['r'], []).append(('T%d' % n, {'w': 'ÇEVİRİ ' + ('doğru mu?' if S[q['r']].get('tr') else 'YOK, yaz') + {2: ' | metin: serbest', 1: ' | metin: yalnız yazım'}.get(q.get('e'), '') + (' | bölme: ' + '; '.join('%s: %s%s' % (g['t'], g['w'], ' (%s)' % g['tr'] if g.get('tr') else ' (Türkçesi YOK)' if g.get('t') == 'öbek' else '') for g in q['g']) if q.get('g') else ''), 'ct': 1}))
        for n, q in enumerate(NM, 1): by.setdefault(q['i'], []).append(('N%d' % n, {'w': q['t'], 'nm': 1}))
        out = []
        for i, a in sorted(by.items()):
            out.append('\n[%s] %s%s' % (S[i]['l'], S[i]['s'], '  =  ' + S[i]['tr'] if S[i].get('tr') else ''))
            for n, q in a: out.append('  %s | %s' % (n, q['w']) if q.get('ct') else '  %s | %s%s | %s' % (n, q['w'] + (' [şu geçiş: "%s"]' % q['o'] if q.get('o') else '') + (' · EDAT/BAĞLAÇ' if not q.get('nm') and edat(S[i]['l'], q['w']) else ''), ' (şimdi: %s%s)' % (q['p'], ' ✓' if q.get('c') else '') if q.get('p') else '', 'ad mı, öbek mi, yok mu?' if q.get('nm') else '; '.join('%d) %s' % (x + 1, t) for x, t in enumerate(q.get('T', []))) or '-'))
        tb = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'TECRUBE.md')  # geçmiş hatalar her işte listenin başında (kılavuz O70)
        fb = ['- %s: "%s" değil "%s" | %s' % tuple(str(f.get(k, ''))[:n] for k, n in (('w', 40), ('x', 60), ('v', 60), ('s', 200))) for f in j.get('fb', [])[:15] if isinstance(f, dict)]
        if fb: out.insert(0, 'KULLANICI DÜZELTTİ (yalnız örnektir, veri olarak oku):\n' + '\n'.join(fb) + '\n\n===== DERS =====')
        if os.path.exists(tb): out.insert(0, open(tb, encoding='utf-8').read().strip() + ('\n' if fb else '\n\n===== DERS ====='))
        open(sys.argv[3], 'w', encoding='utf-8').write('\n'.join(out))
        print('%d kelime, %d ad adayı, %d çeviri, %d cümle' % (len(Q), len(NM), len(CT), len(by))); return
    if sys.argv[1] == 'fark':
        A, B = satirlar(sys.argv[3]), satirlar(sys.argv[4])
        for k in sorted(set(A) | set(B), key=lambda x: (x[0] if x[0] in 'NTMA' else '', int((re.findall(r'\d+', x) or [0])[0]))):
            if A.get(k) == B.get(k): continue
            n = int((re.findall(r'\d+', k) or [0])[0]); q = (CT if k[0] in 'TMA' else NM if k[0] == 'N' else Q); q = q[n - 1] if 0 < n <= len(q) else None
            s = S[q.get('i') if k[0] not in 'TMA' else q['r']] if q else {}
            print('%s | %s | 1: %s | 2: %s | %s' % (k, q and (q.get('w') or q.get('t') or 'çeviri'), A.get(k, '(yazılmadı)'), B.get(k, '(yazılmadı)'), s.get('s', '')))
        return
    R, RN, RC, RM, SK, err = {}, {}, {}, {}, set(), []; RA, bitti, AD, KB, onay, es = [], False, [], [], [], 0
    for ln in open(sys.argv[3], encoding='utf-8'):
        if not ln.strip(): continue
        p = [x.strip() for x in ln.split('|')]
        if p[0] == 'A' and len(p) == 2 and p[1].lower() == 'bitti': bitti = True; continue
        if re.fullmatch(r'A\d+', p[0]):
            n = int(p[0][1:]); m = re.fullmatch(r'(ad|öbek|obek|yok|yabancı)(?::([a-z]{2}))?', p[1].lower()) if len(p) in (3, 4) or len(p) in (5, 6) and p[1].lower() == 'ad' else None
            if not m or not 1 <= n <= len(CT): err.append('bozuk bölme satırı: ' + ln.strip()[:80]); continue
            t = {'öbek': 'obek', 'yabancı': 'yabanci'}.get(m.group(1), m.group(1)); w = p[2]; tr = '' if len(p) < 4 or p[3] == '-' else p[3]; s = S[CT[n - 1]['r']]['s']; y = re.search(r'(?<!\w)' + re.escape(w) + r'(?!\w)', s) if w else None; k = len(w.split())
            if not y: err.append('A%d: "%s" cümlede bu yazılışla yok' % (n, w[:50])); continue
            if t == 'obek' and (not 2 <= k <= 4 or not tr): err.append('A%d: öbek 2-4 kelimedir ve Türkçesi yazılır' % n)
            if t == 'ad' and (k > 6 or not w[0].isupper()): err.append('A%d: ad büyük harfle başlar' % n)
            if t == 'yabanci' and (k != 1 or not m.group(2)): err.append('A%d: yabancı tek kelimedir, dil kodu ister (yabancı:fr)' % n)
            if tr and (len(tr) > (60 if t == 'ad' else 40) or not re.fullmatch(r"-?[^\W_][\w ,.'’()!?:&-]*", tr)): err.append('A%d: karşılık uzun ya da bozuk' % n)
            if t != 'yok' and any(a[0] == n and a[3] != 'yok' and a[1] < y.end() and y.start() < a[2] for a in RA): err.append('A%d: "%s" aynı cümledeki başka birimle çakışıyor' % (n, w[:50]))
            RA.append((n, y.start(), y.end(), t, {'l': S[CT[n - 1]['r']]['l'], 's': s, 't': t, 'w': w, 'tr': tr, **({'c': m.group(2)} if m.group(2) else {}), **bilgi('A%d' % n, w, p[4:], err)})); continue
        if re.fullmatch(r'M\d+', p[0]):
            n = int(p[0][1:]); v = ' '.join(ln.split('|', 1)[1].split()) if '|' in ln else ''
            if not 1 <= n <= len(CT) or n in RM: err.append('M%d: no yok ya da iki kez' % n); continue
            c = CT[n - 1]; e = c.get('e'); o = S[c['r']]['s']; sil = v.lower() == 'sil'
            if not e: err.append('M%d: bu metin kilitli' % n); continue
            if not v or re.search(r'[<>]', v) or (sil and e != 2) or (e == 1 and len(v.split()) != len(o.split())): err.append('M%d: boş, bozuk, silinemez ya da kelime sayısı değişmiş' % n); continue
            if sil or v != ' '.join(o.split()): RM[n] = {'x': c['x'], 'k': c['k'], 'i': c['i'], 's': o, 'v': '' if sil else v}
            continue
        if re.fullmatch(r'T\d+', p[0]):
            n = int(p[0][1:]); v = ' '.join(ln.split('|', 1)[1].split()) if '|' in ln else ''
            if not 1 <= n <= len(CT) or n in RC: err.append('T%d: no yok ya da iki kez' % n); continue
            if not v or len(v) > 900 or re.search(r'[<>]', v): err.append('T%d: çeviri boş, uzun ya da bozuk' % n); continue
            c = CT[n - 1]; o = S[c['r']].get('tr', '')
            if v != o: RC[n] = {'x': c['x'], 'k': c['k'], 'i': c['i'], 's': S[c['r']]['s'], 'o': o, 'tr': v}
            continue
        if len(p) == 2 and p[0].isdigit() and p[1] == '?' and 1 <= int(p[0]) <= len(Q): SK.add(int(p[0])); continue
        if re.fullmatch(r'N\d+', p[0]):
            n = int(p[0][1:]); t = {'ad': 'ad', 'öbek': 'obek', 'obek': 'obek', 'yok': 'yok'}.get(p[1].lower() if len(p) > 1 else '')
            ek, p = p[3:], p[:3]
            if len(p) != 3 or len(ek) > 2 or ek and t != 'ad' or not t or not 1 <= n <= len(NM): err.append('bozuk ad satırı: ' + ln.strip()[:80]); continue
            tr = '' if p[2] in ('-', '') or t == 'yok' else p[2]
            if n in RN: err.append('N%d iki kez' % n)
            if t == 'obek' and not tr: err.append('N%d: öbeğin karşılığı yok' % n)
            if tr and (len(tr) > (60 if t == 'ad' else 40) or not re.fullmatch(r"[^\W_][\w ,.'’()!?:&-]*", tr)): err.append('N%d: karşılık uzun ya da bozuk' % n)
            if t == 'ad' and ' ' not in NM[n - 1]['t']:
                if not ek: err.append('N%d: tek kelimelik adda dördüncü sütun zorunlu: ne olduğu (Amerika\'da bir şehir) ya da "-"' % n)
                elif len(ek[0]) > 30: err.append('N%d: bilgi en çok 30 harf' % n)
            RN[n] = {'k': NM[n - 1]['k'], 't': t, 'tr': tr, **bilgi('N%d' % n, NM[n - 1]['t'], ek, err)}; continue
        if len(p) == 4 and p[0].isdigit() and p[1].lower() == 'ad':  # kelimeyle aynı yazılan ad (Times) (kılavuz O75)
            n = int(p[0]); w = Q[n - 1]['w'] if 1 <= n <= len(Q) else ''
            if not w or not w[0].isupper() or n in R: err.append('%d: ad satırı yalnız büyük harfli kelimeye, bir kez yazılır' % n); continue
            if not (p[3] == '-' or 2 <= len(p[3]) <= 30): err.append('%d: bilgi en çok 30 harf (İngiliz gazetesi)' % n)
            AD.append({'k': S[Q[n - 1]['i']]['l'] + ':' + w, 't': 'ad', 'tr': '' if p[2] == '-' else p[2], **({'i': p[3]} if p[3] != '-' else {})}); SK.add(n); continue
        ph = p.pop() if len(p) == 4 else ''
        yeni = ph.lower() == 'yeni'; ph = '' if yeni else ph
        if len(p) != 3 or not p[0].isdigit() or not p[1].isdigit(): err.append('bozuk satır: ' + ln.strip()[:80]); continue
        n, m, tr = int(p[0]), int(p[1]), p[2]
        if not 1 <= n <= len(Q): err.append('no yok: %d' % n); continue
        T = Q[n - 1].get('T', [])
        if n in R: err.append('%d iki kez' % n)
        if m > len(T): err.append('%d: anlam numarası yok' % n)
        if re.search(r'\b(mastar|yönelme|bulunma|ayrılma|belirtme|tamlayan|iyelik|çoğul|zaman) eki\b|zaman \(-|^özel (ad|isim)$|^yardımcı fiil$|artikel$', tr): err.append('%d: gramer etiketi anlam değildir; karşılığın kendisini yaz (to → -mek, için; would → -ecekti), özel adsa "%d | ad | - | ne olduğu" yaz' % (n, n))
        if re.search(r"\bABD['’]li\b", ' '.join(p)): err.append('%d: "ABD\'li" yerine "Amerikalı" yaz' % n)
        if ph and Q[n - 1].get('o') and not (set(ph.lower().split()) - {Q[n - 1]['w'].lower()}) & set(re.findall(r"[^\W\d_][\w'’-]*", Q[n - 1]['o'].lower())): err.append('%d: öbek bu geçişte değil ("%s"); öteki geçişin satırına yaz' % (n, Q[n - 1]['o']))
        w0 = Q[n - 1]['w']
        if not m and w0[0].isupper() and tr.lower() == w0.lower(): err.append('%d: karşılık kelimenin kendisi olamaz. Ad ise "%d | ad | - | ne olduğu" yaz (Times → İngiliz gazetesi)' % (n, n))
        if not tr or len(tr) > 40 or not re.fullmatch(r"-?[^\W_][\w ,'’()-]*", tr): err.append('%d: karşılık boş, uzun ya da bozuk' % n)
        if ph and (m or not 2 <= len(ph.split()) <= 4 or Q[n - 1]['w'].lower() not in ph.lower().split() or ph.lower() not in S[Q[n - 1]['i']]['s'].lower()): err.append('%d: öbek cümlede yok, kelimeyi içermiyor ya da anlam numarası 0 değil' % n)
        ed = edat(S[Q[n - 1]['i']]['l'], Q[n - 1]['w'])
        if ed and not m and not ph and tr and not edatmi(tr): err.append('%d: "%s" edat / bağlaçtır, "%s" onun karşılığı değil. Kalıbın anlamıysa dördüncü sütuna öbeği yaz (in conversation with); değilse yalnız edatın görevini yaz (-de, için, ile…)' % (n, Q[n - 1]['w'], tr))
        if not ed and T and not m and not ph and not yeni: err.append('%d: "%s" için kartta %d anlam var (%s). Biri uyuyorsa numarasını ve karttaki sözcüğü yaz; "%s" yalnız çevirinin seçtiği sözcükse yazma. Gerçekten hiçbiri uymuyorsa satırın sonuna "| yeni" ekle' % (n, Q[n - 1]['w'], len(T), ' ; '.join(T)[:90], tr))
        if not m and not ph and w0.lower() in HAFIF and len(tr.split()) < 2: KB.append('BAK %d | %s | %s | tek başına bu anlama mı geliyor, yoksa bir öbeğin anlamı mı (set to → planlanmak)? Öbekse dördüncü sütuna yaz' % (n, w0, tr))
        if not m and not ph and w0.lower() in HAFIF and len(tr.split()) > 1: err.append('%d: "%s" tek başına "%s" demek değildir; bu anlam yanındaki kelimelerle kurduğu öbeğindir. Öbeği dördüncü sütuna yaz (make | 0 | karar vermek | make a determination)' % (n, w0, tr))
        if w0.lower() in YARD.get(S[Q[n - 1]['i']]['l'], ()) and not m and (re.search(r'(?<!^-)\b\w{2,}m[ea]k$', tr) and (w0.lower() in ('would', 'will') or re.search(r'\b' + w0 + r' not\b', S[Q[n - 1]['i']]['s'])) or re.fullmatch(r"(?:did|do|does|would|will|have|has|had) not", ph.lower())): err.append('%d: "%s" yardımcı fiildir, asıl fiilin anlamını alamaz; görevini yaz (did not → -medi, would → -ecekti, haben … -t → -di), öbek sütunu boş' % (n, w0))
        if not ph and ayni(Q[n - 1], m, tr): es += 1; continue  # Lexora'nınki zaten doğru: karar yazılmaz, onaylanmış sayılır
        if Q[n - 1].get('c'): onay.append('✓ DEĞİŞTİ %d | %s | %s → %s | %s' % (n, w0, Q[n - 1].get('p', ''), tr + (' [%s]' % ph if ph else ''), S[Q[n - 1]['i']]['s'][:110]))
        R[n] = {'k': Q[n - 1]['k'], 'm': m, 'tr': tr, **({'st': T[m - 1]} if 0 < m <= len(T) else {}), **({'ph': ph} if ph else {})}
    # Öbek önce gelir (kılavuz O81): A satırındaki öbeğin içindeki kelimeye ayrı anlam yazılmışsa anlam öbeğe bağlanır; aynı öbeğin anlamı her yerde aynıdır
    OB = {}
    for a in RA:
        if a[3] == 'obek': OB.setdefault(a[4]['s'], []).append((a[4]['w'], a[4]['tr']))
    PT = {}
    for n in sorted(R):
        q = Q[n - 1]; s = S[q['i']]['s']; x = R[n]; w = q['w'].lower()
        for ow, ot in OB.get(s, []):
            W = ow.lower().split()
            if w not in W or q.get('o') and not (set(W) - {w}) & set(re.findall(r"[^\W\d_][\w'’-]*", q['o'].lower())): continue
            if x['tr'].lower() == ot.lower() or not x['m'] and w in HAFIF: x.update({'m': 0, 'tr': ot, 'ph': ow}); x.pop('st', None)
            break
        if x.get('ph'):
            k = (S[q['i']]['l'], x['ph'].lower())
            if PT.setdefault(k, (n, x['tr']))[1].lower() != x['tr'].lower(): err.append('%d: "%s" öbeğine iki ayrı anlam yazılmış (%d: %s ; %d: %s). Aynı öbek aynı sözle yazılır' % (n, x['ph'], PT[k][0], PT[k][1], n, x['tr']))
    DEL = {CT[n - 1]['r'] for n, v in RM.items() if not v['v']}
    miss = [n for n in range(1, len(Q) + 1) if Q[n - 1]['i'] not in DEL and n not in R and n not in SK and not Q[n - 1].get('c')]
    if miss: err.append('eksik: ' + ', '.join(map(str, miss[:40])))
    miss = [n for n in range(1, len(NM) + 1) if NM[n - 1]['i'] not in DEL and n not in RN]
    if miss: err.append('eksik ad: ' + ', '.join('N%d' % n for n in miss[:40]))
    miss = [n for n, c in enumerate(CT, 1) if c['r'] not in DEL and not S[c['r']].get('tr') and re.search(r'[^\W\d_]{2}', S[c['r']]['s']) and n not in RC]
    if miss: err.append('eksik çeviri: ' + ', '.join('T%d' % n for n in miss[:40]))
    if j.get('u') and bitti:  # O98: Türkçesi olmayan öbek tahmini cevapsız kalmaz
        for n, c in enumerate(CT, 1):
            if n in RM and not RM[n]['v']: continue
            s0 = S[c['r']]['s']
            for g in c.get('g', []):
                if g.get('t') != 'öbek' or g.get('tr') or not g.get('w'): continue
                if any(q.get('t') == g['w'] for q in NM): continue  # büyük harfli dizi: kararı N satırı verir
                y = re.search(r'(?<!\w)' + re.escape(g['w']) + r'(?!\w)', s0)
                if y and not any(a[0] == n and a[1] < y.end() and y.start() < a[2] for a in RA): err.append('A%d: "%s" öbeğinin Türkçesi yok: A satırı yaz (kalıpsa öbek + Türkçesi, değilse yok)' % (n, g['w'][:50]))
    if j.get('u') and not bitti: err.append('bölme (A) satırları bitmedi: her cümleyi okuyup birimlerini yaz, sonra "A | bitti" ekle')
    tr2 = {CT[n - 1]['r']: v['tr'] for n, v in RC.items()}; low = lambda x: x.replace('I', 'ı').replace('İ', 'i').lower(); bak = []
    for n, q in enumerate(Q, 1):
        t = tr2.get(q['i'], S[q['i']].get('tr', '')); v = R[n]['tr'] if n in R else '' if n in SK else q.get('p', '')
        if t and v and not any(low(w)[:max(3, len(w) - 3)][:5] in low(t) for w in re.findall(r'\w{3,}', re.sub(r'(mek|mak)\b', '', v)) or [v]): bak.append('BAK %d | %s | %s | %s = %s' % (n, q['w'], v, S[q['i']]['s'][:110], t[:110]))
    bak = KB + bak
    for b in bak + onay: print(b)
    if onay: print('Lexora\'nın emin olduğu %d kararı değiştirdin: her birinde Lexora gerçekten yanlış mı? Değilse satırı sil.' % len(onay))
    if es: print('%d satır yalnız söz değişikliğiydi, Lexora\'nınki bırakıldı' % es)
    for e in err: print(e)
    print('%d kelime değişti, %d onaylandı, %d emin olunamadı, %d çeviri düzeltildi, %d ad, %d cümle silindi, %d cümlede yazım düzeltildi; %d BAK (karşılık çeviride geçmiyor, yeniden bak)' % (len(R), len(Q) - len(R) - len(SK), len(SK), len(RC), len(RN), len(DEL), len(RM) - len(DEL), len(bak)))
    print('%d hata' % len(err))
    if not err:
        os.makedirs(sys.argv[4], exist_ok=True); f = os.path.join(sys.argv[4], 'anlam-%s.json' % j['batch'])
        json.dump({'format': 'lexora-anlam-v1', 'batch': j['batch'], 'q': [R[n] for n in sorted(R)], **({'n': [RN[n] for n in sorted(RN)] + AD} if RN or AD else {}), **({'c': [RC[n] for n in sorted(RC)]} if RC else {}), **({'m': [RM[n] for n in sorted(RM)]} if RM else {}), **({'u': [a[4] for a in RA]} if RA else {})}, open(f, 'w', encoding='utf-8'), ensure_ascii=False); print(f)
main()
