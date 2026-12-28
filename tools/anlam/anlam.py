#!/usr/bin/env python3
"""Dersteki kelimenin o cümledeki anlamı (kılavuz K30). "Biçim çevirileri Lexora" görevi kullanır.
  python3 anlam.py goster <anlam-is-X.json> <liste.txt>                 -> cümleler ve altında numaralı kelimeler
  python3 anlam.py paket  <anlam-is-X.json> <cevap.txt> <çıktı klasörü> -> anlam-X.json ; "N hata"
cevap.txt satırı:  no | anlam numarası (uyan yoksa 0) | cümledeki Türkçe anlam (1-3 kelime, sözlük biçimi)
  Anlam tek kelimenin değil öbeğin ise (prime minister → başbakan) dördüncü sütuna öbeği cümledeki yazılışıyla ekle:  7 | 0 | başbakan | prime minister
Ad satırı (listede N1, N2… ; kılavuz O54):  N1 | ad / öbek / yok | Türkçe karşılık ya da kısa açıklama ("-" = yok)
  ad   = çevrilmeyen özel ad (kişi, sokak, şirket, marka, yer). Bilinmesi gereken bir anlamı varsa kısa yaz: Downing Street → İngiliz hükümeti; yoksa "-".
  öbek = Türkçede yerleşik karşılığı olan, öğrenilecek ad ya da terim: Supreme Court → Yüksek Mahkeme, Civil War → İç Savaş. Karşılık zorunlu.
  yok  = ad değil; yalnız büyük harfle yazılmış sıradan kelimeler (başlık, cümle başı). Karşılık "-".
İş (telefon yazar): {"format":"lexora-anlam-is-v1","batch":X,"s":[{"l","s","tr"?}],"q":[{"k","w","i","T"?}],"n"?:[{"k","t","i"}]}
"""
import sys, os, re, json
def main():
    if len(sys.argv) < 4: sys.exit(__doc__)
    j = json.load(open(sys.argv[2], encoding='utf-8'))
    assert j.get('format') == 'lexora-anlam-is-v1', 'iş dosyası değil'
    if not re.fullmatch(r'[a-z0-9]+', str(j.get('batch', ''))): sys.exit('parti adı bozuk')
    S, Q, NM = j['s'], j['q'], j.get('n', [])
    if sys.argv[1] == 'goster':
        by = {}
        for n, q in enumerate(Q, 1): by.setdefault(q['i'], []).append((n, q))
        for n, q in enumerate(NM, 1): by.setdefault(q['i'], []).append(('N%d' % n, {'w': q['t'], 'nm': 1}))
        out = []
        for i, a in by.items():
            out.append('\n[%s] %s%s' % (S[i]['l'], S[i]['s'], '  =  ' + S[i]['tr'] if S[i].get('tr') else ''))
            for n, q in a: out.append('  %s | %s | %s' % (n, q['w'], 'ad mı, öbek mi, yok mu?' if q.get('nm') else '; '.join('%d) %s' % (x + 1, t) for x, t in enumerate(q.get('T', []))) or '-'))
        open(sys.argv[3], 'w', encoding='utf-8').write('\n'.join(out))
        print('%d kelime, %d ad adayı, %d cümle' % (len(Q), len(NM), len(by))); return
    R, RN, err = {}, {}, []
    for ln in open(sys.argv[3], encoding='utf-8'):
        if not ln.strip(): continue
        p = [x.strip() for x in ln.split('|')]
        if re.fullmatch(r'N\d+', p[0]):
            n = int(p[0][1:]); t = {'ad': 'ad', 'öbek': 'obek', 'obek': 'obek', 'yok': 'yok'}.get(p[1].lower() if len(p) > 1 else '')
            if len(p) != 3 or not t or not 1 <= n <= len(NM): err.append('bozuk ad satırı: ' + ln.strip()[:80]); continue
            tr = '' if p[2] in ('-', '') or t == 'yok' else p[2]
            if n in RN: err.append('N%d iki kez' % n)
            if t == 'obek' and not tr: err.append('N%d: öbeğin karşılığı yok' % n)
            if tr and (len(tr) > 40 or not re.fullmatch(r"[^\W_][\w ,.'’()-]*", tr)): err.append('N%d: karşılık uzun ya da bozuk' % n)
            RN[n] = {'k': NM[n - 1]['k'], 't': t, 'tr': tr}; continue
        ph = p.pop() if len(p) == 4 else ''
        if len(p) != 3 or not p[0].isdigit() or not p[1].isdigit(): err.append('bozuk satır: ' + ln.strip()[:80]); continue
        n, m, tr = int(p[0]), int(p[1]), p[2]
        if not 1 <= n <= len(Q): err.append('no yok: %d' % n); continue
        T = Q[n - 1].get('T', [])
        if n in R: err.append('%d iki kez' % n)
        if m > len(T): err.append('%d: anlam numarası yok' % n)
        if not tr or len(tr) > 40 or not re.fullmatch(r"[^\W_][\w ,'’()-]*", tr): err.append('%d: karşılık boş, uzun ya da bozuk' % n)
        if ph and (m or not 2 <= len(ph.split()) <= 4 or Q[n - 1]['w'].lower() not in ph.lower().split() or ph.lower() not in S[Q[n - 1]['i']]['s'].lower()): err.append('%d: öbek cümlede yok, kelimeyi içermiyor ya da anlam numarası 0 değil' % n)
        R[n] = {'k': Q[n - 1]['k'], 'm': m, 'tr': tr, **({'st': T[m - 1]} if 0 < m <= len(T) else {}), **({'ph': ph} if ph else {})}
    miss = [n for n in range(1, len(Q) + 1) if n not in R]
    if miss: err.append('eksik: ' + ', '.join(map(str, miss[:40])))
    miss = [n for n in range(1, len(NM) + 1) if n not in RN]
    if miss: err.append('eksik ad: ' + ', '.join('N%d' % n for n in miss[:40]))
    for e in err: print(e)
    print('%d hata' % len(err))
    if not err:
        os.makedirs(sys.argv[4], exist_ok=True); f = os.path.join(sys.argv[4], 'anlam-%s.json' % j['batch'])
        json.dump({'format': 'lexora-anlam-v1', 'batch': j['batch'], 'q': [R[n] for n in sorted(R)], **({'n': [RN[n] for n in sorted(RN)]} if RN else {})}, open(f, 'w', encoding='utf-8'), ensure_ascii=False); print(f)
main()
