#!/usr/bin/env python3
"""Gece düzeltmesi (kılavuz O92): yakın tarihli hazır derslerde YALNIZ şüpheli kararlar yeniden okunur; ders baştan okunmaz (az kredi), doğru olana dokunulmaz.
  1) Aynı partinin iş (anlam-is-X.json, çöptekiler de) ve cevap (anlam-X.json) dosyaları bir klasörde.
  2) python3 kiyas.py hazirla <klasör> <R.json> ; node tools/anlam/olc.cjs <R.json> <O.json>   (repo kökü, sunucu 8123)
  3) python3 gece.py sec <klasör> <R.json> <O.json> <liste.txt> [en çok satır, 100]
  4) Listeyi oku; YALNIZ gerçekten yanlış olanı duzelt.txt'ye yaz (boş dosya geçerlidir):
       X#12 | 2 | reddetmek                       parti#no | kart anlamının numarası (uyan yoksa 0) | karşılık
       X#12 | 0 | karar vermek | make a decision  anlam öbeğinse dördüncü sütuna öbek; kartta anlam varken 0 yazıyorsan "yeni"
       X#T4 | cümlenin doğru Türkçesi             yalnız yanlış ya da eksik çeviri
     Aynı anlamın başka sözle yazılışı düzeltme DEĞİLDİR. Emin değilsen satır yazma.
  5) python3 gece.py paket <klasör> <duzelt.txt> <çıktı klasörü> <YYYYAAGG>   -> anlam-geceYYYYAAGG.json ; "N hata"
Telefon düzeltmeyi, kendisindeki karar "o" ile aynıysa ve kullanıcı elle seçmediyse uygular."""
import sys, os, re, json, glob, subprocess, tempfile, collections
low = lambda x: str(x or '').replace('I', 'ı').replace('İ', 'i').lower().strip()
def oku(d):
    I, A = {}, {}
    for f in glob.glob(os.path.join(d, '*.json')):
        j = json.load(open(f, encoding='utf-8'))
        if j.get('gece'): continue
        if 's' in j: I[j['batch']] = j
        elif 'q' in j: A[j['batch']] = j
    return {b: (I[b], A[b]) for b in I if b in A}
def cev(I, A):  # cümle -> düzeltilmiş çeviri
    o = {}
    for c in A.get('c', []): o[c['s']] = c['tr']
    return [o.get(s['s'], s.get('tr', '')) for s in I['s']]
def gecer(v, t):
    W = re.findall(r'\w{3,}', re.sub(r'(mek|mak)\b', '', low(v))) or [low(v)]
    return any(w[:max(3, len(w) - 3)][:5] in low(t) for w in W)
def main():
    if len(sys.argv) < 6: sys.exit(__doc__)
    P = oku(sys.argv[2])
    if sys.argv[1] == 'sec':
        R, O = (json.load(open(p, encoding='utf-8')) for p in sys.argv[3:5]); mx = int(sys.argv[6]) if len(sys.argv) > 6 else 100; T = {b: cev(*P[b]) for b in P}; Z = []; G = collections.defaultdict(set)
        for r in R:
            if r['r'] and not r['r'].get('ph') and r['T']: G[r['b'], low(r['w'])].add((r['r'].get('m') or 0, low(r['r']['tr'])))
        for r, o in zip(R, O):
            if r['b'] not in P: continue
            I, A = P[r['b']]; q = I['q'][r['no'] - 1]
            if any(m.get('s') == r['s'] and not m.get('v') for m in A.get('m', [])): continue  # silinen satır
            t = T[r['b']][q['i']]; a = r['r']; v = a['tr'] if a else (r['p'] if r['c'] else ''); ph = a and a.get('ph'); n = 0; ned = []
            if not v:
                if r['w'][:1].isupper() or not t: continue  # özel ad; karar bilerek boş
                n += 3; ned.append('karar yok')
            elif not ph:
                E = lambda x: re.sub(r'^-(?:d[ae]ki|da)$|^… günü$', '-de', low(x).replace('mak', 'mek').replace('acak', 'ecek')); same = E(o['part']) == E(v) or bool(a and a.get('m') and o['i'] == a['m'] - 1)
                var = not t or v.startswith('-') or gecer(v, t)  # yapay zekânın kararı çeviride görünüyorsa şüpheli değildir
                if not same and a and o['src'] in ('kural', 'tr') and (v.startswith('-') or not var): n += 2; ned.append('Lexora ayrı')
                if not var: n += (2 if o['part'] and gecer(o['part'], t) and not same else 1) if a else 1; ned.append('çeviride yok')
                if a and not a.get('m') and r['T'] and not v.startswith('-') and len(r['w']) > 3: n += 2; ned.append('karttan değil: aynı anlam kartta var mı')
                if len(G[r['b'], low(r['w'])]) > 1 and n: n += 1; ned.append('derste iki ayrı anlam')
            if n >= 2: Z.append((-n, r['b'], r['no'], '%s#%d | %s | karar: %s%s | Lexora: %s | kart: %s | %s  =  %s | %s' % (r['b'], r['no'], r['w'] + (' ["%s"]' % q['o'] if q.get('o') else ''), v or '-', ' [%s]' % ph if ph else '', o['part'], '; '.join('%d) %s' % (i + 1, x) for i, x in enumerate(r['T']))[:140] or '-', r['s'][:220], t[:220], ', '.join(ned))))
        for b, (I, A) in P.items():
            for n, c in enumerate(I.get('c', []), 1):
                s, t = I['s'][c['r']]['s'], T[b][c['r']]
                if len(s) < 12 or any(m.get('s') == s and not m.get('v') for m in A.get('m', [])): continue
                x, y = set(re.findall(r'\d{2,}', s)), set(re.findall(r'\d{2,}', t)); k = 'çeviri yok' if not t else 'sayı tutmuyor' if x and y and not x & y else 'uzunluk tutmuyor' if len(s) > 40 and not .3 < len(t) / len(s) < 2.6 else 'çevrilmemiş' if low(s) == low(t) and len(s.split()) > 3 else ''
                if k: Z.append((-4, b, n, '%s#T%d | ÇEVİRİ | %s  =  %s | %s' % (b, n, s[:300], t[:300] or '-', k)))
        Z.sort(); open(sys.argv[5], 'w', encoding='utf-8').write('\n'.join(z[3] for z in sorted(Z[:mx], key=lambda z: (z[1], z[2])))); print('%d ders işi, %d kelime, %d şüpheli satır (listede %d)' % (len(P), len(R), len(Z), min(mx, len(Z)))); return
    Q, C, X, err, seen = [], [], set(), [], set(); arac = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'anlam.py')
    for ln in open(sys.argv[3], encoding='utf-8'):
        if not ln.strip(): continue
        p = [x.strip() for x in ln.strip().split('|')]; m = re.fullmatch(r'([a-z0-9]+)#(T?)(\d+)', p[0])
        if not m or m.group(1) not in P or p[0] in seen: err.append('bozuk ya da iki kez: ' + ln.strip()[:80]); continue
        seen.add(p[0]); b, n = m.group(1), int(m.group(3)); I, A = P[b]; L = I.get('c', []) if m.group(2) else I['q']
        if not 1 <= n <= len(L): err.append(p[0] + ': no yok'); continue
        # aynı kurallar: anlam.py bu tek satırı denetler
        with tempfile.TemporaryDirectory() as d:
            f, g = os.path.join(d, 'is.json'), os.path.join(d, 'c.txt'); json.dump({**I, 'u': 0}, open(f, 'w', encoding='utf-8'), ensure_ascii=False); open(g, 'w', encoding='utf-8').write(' | '.join([m.group(2) + str(n)] + p[1:]) + '\n')
            out = subprocess.run([sys.executable, '-B', arac, 'paket', f, g, d], capture_output=True, text=True).stdout.splitlines()
        e = [x for x in out if re.match(r'%s%d(?::| iki)|bozuk' % (m.group(2), n), x)]
        if e: err += [p[0] + ' → ' + x for x in e]; continue
        if m.group(2):
            c = L[n - 1]; s = I['s'][c['r']]; o = cev(I, A)[c['r']]; v = ' '.join(ln.split('|', 1)[1].split())
            if v != o: C.append({'x': c['x'], 'k': c['k'], 'i': c['i'], 's': s['s'], 'o': o, 'tr': v}); X.add(c['x'])
            continue
        q = L[n - 1]; a = next((z for z in A['q'] if z['k'] == q['k']), None); mm, tr, ph = int(p[1]), p[2], p[3] if len(p) > 3 and p[3].lower() != 'yeni' else ''; o = a['tr'] if a else ''
        if a and low(o) == low(tr) and low(a.get('ph')) == low(ph): continue
        if not I.get('c'): err.append(p[0] + ': bu işte ders kimliği yok, düzeltilemez'); continue
        Q.append({'k': q['k'], 'm': mm, 'tr': tr, **({'st': q['T'][mm - 1]} if mm else {}), **({'ph': ph} if ph else {}), 'fx': 1, 'o': o}); X |= {c['x'] for c in I['c']}
    for e in err: print(e)
    print('%d kelime, %d çeviri düzeltmesi' % (len(Q), len(C))); print('%d hata' % len(err))
    if not err and (Q or C):
        os.makedirs(sys.argv[4], exist_ok=True); f = os.path.join(sys.argv[4], 'anlam-gece%s.json' % re.sub(r'\D', '', sys.argv[5])); json.dump({'format': 'lexora-anlam-v1', 'batch': 'gece' + re.sub(r'\D', '', sys.argv[5]), 'gece': 1, 'x': sorted(X), 'q': Q, **({'c': C} if C else {})}, open(f, 'w', encoding='utf-8'), ensure_ascii=False); print(f)
main()
