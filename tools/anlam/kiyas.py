#!/usr/bin/env python3
"""Lexora'nın kendi kararı ile yapay zekânın kararını gerçek derslerde karşılaştırır (kılavuz O82). Lexora'nın yeni kural öğrenmesi buradan başlar.
  1) Drive'dan aynı partinin iş (anlam-is-X.json, çöptekiler de olur) ve cevap (anlam-X.json) dosyalarını bir klasöre indir. DERS METNİ REPOYA KONMAZ (repo herkese açık).
  2) python3 kiyas.py hazirla <klasör> <R.json>
  3) repo kökünde python3 -m http.server 8123 ; node tools/anlam/olc.cjs <R.json> <O.json>        (uygulamanın şu anki kodu karar verir)
  4) python3 kiyas.py puan <R.json> <O.json> <ayrilan.txt>
Ayrılanlarda tekrar eden kalıp: anlamsec.js lxRule tablosuna kural; yerleşik öbek: phr-<dil>.txt'ye satır; yapay zekânın hatası: TECRUBE.md'ye satır. Kural yazıldıktan sonra hiç bakılmamış derslerle de ölç."""
import sys, os, re, json, glob, collections
def ek(x):
    x = (x or '').lower(); o = {re.sub(r'\([^)]*\)', '', q).strip() for q in re.split(r'[,;/]', x)} | set(re.findall(r'\((-[^)]+)\)', x))
    o = {re.sub(r'^-d[ae]ki$|^-da$|^… günü$|^yılında$|^tarihinde$', '-de', q.replace('mak', 'mek').replace('acak', 'ecek')) for q in o if q}
    if 'üzerinde' in o or 'üstünde' in o: o |= {'üzerinde', 'üstünde'}
    return {q for q in o if q}
def main():
    if len(sys.argv) < 4: sys.exit(__doc__)
    if sys.argv[1] == 'hazirla':
        I, A, R = {}, {}, []
        for f in glob.glob(os.path.join(sys.argv[2], '*.json')):
            j = json.load(open(f, encoding='utf-8')); (I if 's' in j else A)[j['batch']] = j
        for b in I:
            if b not in A: continue
            a = {x['k']: x for x in A[b].get('q', [])}
            for q in I[b]['q']:
                s = I[b]['s'][q['i']]; R.append({'b': b, 'no': I[b]['q'].index(q) + 1, 'k': q['k'], 'l': s['l'], 'w': q['w'], 's': s['s'], 'tr': s.get('tr', ''), 'n': int((q['k'].split('#') + ['0'])[1] or 0) if q['k'].split('#')[-1].isdigit() and '#' in q['k'] else 0, 'p': q.get('p', ''), 'c': q.get('c', 0), 'T': q.get('T', []), 'r': a.get(q['k'])})
        json.dump(R, open(sys.argv[3], 'w', encoding='utf-8'), ensure_ascii=False); print(len(R), 'kelime'); return
    R, O = (json.load(open(p, encoding='utf-8')) for p in sys.argv[2:4]); C = collections.Counter(); bad = []
    for r, o in zip(R, O):
        a = r['r']
        if not r['T'] or not a and not r['c']: continue
        g = a.get('tr') if a else r['p']; ph = a and a.get('ph'); ok = bool(ek(o['part']) & ek(g)) or bool(ph and (o['src'] == 'phrase' or o['g'])) or bool(a and not ph and a.get('m') and o['i'] == a['m'] - 1)
        t = 'öbek' if ph else 'kelime'; C[t, ok] += 1
        if not ok: bad.append('%s | %s | Lexora: %s (%s) | yapay zekâ: %s%s | %s = %s' % (r['l'], r['w'], o['part'], o['src'], g, ' [%s]' % ph if ph else '', r['s'][:140], r['tr'][:120]))
    n = sum(C.values()); k = sum(v for (t, x), v in C.items() if x); print('aynı karar: %d / %d (%%%.1f)' % (k, n, 100 * k / max(1, n)), dict(C))
    if len(sys.argv) > 4: open(sys.argv[4], 'w', encoding='utf-8').write('\n'.join(sorted(bad)))
main()
