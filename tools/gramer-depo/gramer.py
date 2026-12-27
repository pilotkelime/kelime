#!/usr/bin/env python3
"""Dersin gramer hazırlığı aracı (kılavuz G8). "Gramer hazırlama Lexora" görevi kullanır.

  python3 gramer.py sira  <is-adlari.txt> <cevap-adlari.txt>      → cevabı olmayan iş dosyalarının adları (eskiden yeniye)
  python3 gramer.py goster <gramer-is-X.json> <klasör>             → klasör/dersler.txt: konu listesi + numaralı cümleler
  python3 gramer.py paket <gramer-is-X.json> <sorular.txt> <klasör> → klasör/gramer-X.json + klasör/kontrol.txt ; "N hata"
  python3 gramer.py veri  <cevap dosyalarının klasörü>              → konu başına ders / soru, hiç soru yazılmamış başlıklar, listede olmayan yapılar (G14)

İş dosyası (telefon yazar):  {"format":"lexora-gramer-is-v1","batch":X,"lessons":[{"h","l","n","s":[cümleler]}]}
Cevap (bu araç yazar):       {"format":"lexora-gramer-depo-v1","batch":X,"at":"YYYY-AA-GG","lessons":[{"h","l","q":[{"si","tp","pre","ans","post","opts","w","ex"}]}]}
İşteki HER ders cevapta yer alır (sorusu olmasa da q:[]): telefon dersi "bakıldı" sayar, yeniden göndermez.
Denetim telefondaki lxGramDepo.valid ile aynıdır; burada geçmeyen soru telefonda da saklanmaz.
"""
import sys, os, re, json, datetime
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
KELIME = re.compile(r"[^\W\d_]+(?:['’][^\W\d_]+)*", re.U)

def konular():
    """gramer.js içindeki depo konuları: {'de': {kimlik: ad}, 'en': {...}}"""
    s = open(os.path.join(KOK, 'gramer.js'), encoding='utf-8').read().split('const GR_N=')[0]
    i = s.index('const GR={'); en = s.index('\nen:[[', i)
    out = {'de': {}, 'en': {}}
    for m in re.finditer(r"\['([a-z0-9]+)','([^']+)',`", s[i:]):
        out['de' if i + m.start() < en else 'en'][m.group(1)] = m.group(2)
    for l, ms in plan().items():
        for k, ad, lv, kural in ms: out[l].setdefault(k, ad)
    return out

def plan():
    """gramer.js GR_PLAN: depoda sorusu olmayan başlıklar {'de': [(kimlik, ad, seviye, kural)], 'en': [...]}"""
    s = open(os.path.join(KOK, 'gramer.js'), encoding='utf-8').read(); out = {'de': [], 'en': []}
    if 'const GR_PLAN={' not in s: return out
    b = s[s.index('const GR_PLAN={'):]; b = b[:b.index('\nfunction grTopicsAll')]; d = b.index('\nde:[')
    for m in re.finditer(r"\['([a-z0-9]+)','([^']+)','([ABC][12])','([^']*)'\]", b):
        out['de' if m.start() > d else 'en'].append(m.groups())
    return out

def oku(p):
    j = json.load(open(p, encoding='utf-8-sig'))
    if j.get('format') != 'lexora-gramer-is-v1' or not isinstance(j.get('lessons'), list):
        sys.exit('İş dosyası değil: ' + p)
    return j

def kucuk(x): return x.lower()
def buyuk_mu(x): return x[0] != x[0].lower()

def sira(a, b):
    isler = [x.strip() for x in open(a, encoding='utf-8') if x.strip()]
    cevap = {x.strip() for x in open(b, encoding='utf-8') if x.strip()}
    n = 0
    for ad in sorted(isler):
        m = re.fullmatch(r'gramer-is-([a-z0-9]+)\.json', ad)
        if m and ('gramer-%s.json' % m.group(1)) not in cevap:
            print(ad); n += 1
    if not n: print('bitti')

def goster(isp, klasor):
    j = oku(isp); K = konular(); os.makedirs(klasor, exist_ok=True); L = []; PL = plan()
    for l in sorted({d.get('l') for d in j['lessons']} & set(PL)):
        if PL[l]:
            L.append('=== BAŞLIKLARIN KURALI · dil %s (depoda sorusu olmayan başlıklar; soru yine dersin cümlesinden yazılır)' % l)
            L += ['%s = %s · %s · %s' % x for x in PL[l]]; L.append('')
    for no, d in enumerate(j['lessons'], 1):
        l = d.get('l'); L.append('=== DERS %d · dil %s · %s' % (no, l, d.get('n') or ''))
        if l not in K:
            L.append('(bu dil için konu yok: soru yazma)'); continue
        L.append('Konular: ' + ' ; '.join('%s = %s' % kv for kv in K[l].items()))
        for si, s in enumerate(d.get('s') or []):
            if s and len(KELIME.findall(s)) >= 4: L.append('%d\t%s' % (si, s))
        L.append('')
    p = os.path.join(klasor, 'dersler.txt'); open(p, 'w', encoding='utf-8').write('\n'.join(L) + '\n'); print(p)

def paket(isp, sorup, klasor):
    j = oku(isp); K = konular(); hata = []; uyari = []; D = j['lessons']; Q = [[] for _ in D]; X = [[] for _ in D]; gorulen = set()
    for n, ln in enumerate(open(sorup, encoding='utf-8'), 1):
        ln = ln.strip()
        if not ln or ln.startswith('#'): continue
        def h(m): hata.append('satır %d: %s → %s' % (n, m, ln[:90]))
        P = [x.strip() for x in ln.split(' | ')]
        # "ders no | eksik | cümle no | yapının adı": konu listesinde karşılığı olmayan yapı (G14). Soru değildir; veri olarak saklanır
        if len(P) == 4 and P[1] == 'eksik':
            try: dn, si = int(P[0]), int(P[2])
            except ValueError: h('eksik satırında ders no / cümle no sayı değil'); continue
            if not 1 <= dn <= len(D) or not 0 <= si < len(D[dn - 1].get('s') or []): h('eksik satırında ders no / cümle no yok'); continue
            ad = ' '.join(P[3].split())
            if not 3 <= len(ad) <= 60 or re.search(r'[<>|\[\]]', ad): h('yapının adı 3–60 karakter olmalı'); continue
            if len(X[dn - 1]) < 6 and ad.lower() not in {x['n'].lower() for x in X[dn - 1]}: X[dn - 1].append({'si': si, 'n': ad})
            continue
        if len(P) != 6: h('6 alan olmalı'); continue
        try: dn, si = int(P[0]), int(P[1])
        except ValueError: h('ders no / cümle no sayı değil'); continue
        if not 1 <= dn <= len(D): h('ders no yok'); continue
        d = D[dn - 1]; l = d.get('l'); S = d.get('s') or []
        if l not in K: h('bu dil için konu yok'); continue
        if not 0 <= si < len(S) or not S[si]: h('cümle no yok'); continue
        s = S[si]; tp = P[2]; m = re.findall(r'\[([^\]]*)\]', P[3])
        if tp not in K[l]: h('konu kimliği yok (%s)' % ', '.join(K[l])); continue
        if len(m) != 1 or P[3].count('[') != 1 or P[3].count(']') != 1: h('cümlede tam bir [cevap] olmalı'); continue
        i = P[3].index('['); pre = P[3][:i]; ans = m[0]; post = P[3][P[3].index(']') + 1:]
        if pre + ans + post != s: h('cümle dersteki cümleyle aynı değil (olması gereken: %s)' % s); continue
        if len(KELIME.findall(s)) < 4: h('cümle 4 kelimeden kısa'); continue
        if '[' in s or ']' in s or '|' in s: h('cümlede [ ] | var, soru kurulamaz'); continue
        if not ans.strip() or ans != ans.strip() or len(ans) > 40: h('cevap boş, kenarında boşluk var ya da 40 karakterden uzun'); continue
        if len(ans.split()) > 4: h('cevap 4 kelimeden uzun'); continue
        # "seçenek = neden ; seçenek = neden ; seçenek = neden" (v1025, G10/G11)
        C = [x.strip().split(' = ', 1) for x in P[4].split(' ; ')]
        if any(len(c) != 2 for c in C): h('her yanlış seçenek "seçenek = neden" biçiminde olmalı, aralarında " ; "'); continue
        O = [c[0].strip() for c in C]; W = [' '.join(c[1].split()) for c in C]
        if any(not 8 <= len(w) <= 120 or w[-1] not in '.!?)…' for w in W): h('neden 8–120 karakter olmalı ve nokta ile bitmeli'); continue
        if not 2 <= len(O) <= 3 or any(not o or len(o) > 40 for o in O): h('2 ya da 3 yanlış seçenek olmalı'); continue
        if len({kucuk(o) for o in O}) != len(O) or any(kucuk(o) == kucuk(ans) for o in O): h('seçenekler birbirinden ve cevaptan farklı olmalı'); continue
        if any(buyuk_mu(o) != buyuk_mu(ans) for o in O): h('büyük/küçük harf cevapla aynı olmalı'); continue
        ex = ' '.join(P[5].split())
        if not 12 <= len(ex) <= 150 or ex[-1] not in '.!?)…': h('açıklama 12–150 karakter olmalı ve nokta ile bitmeli'); continue
        if (dn, si) in gorulen: h('bu cümleden zaten soru var'); continue
        if len(Q[dn - 1]) >= 20: h('bir dersten en çok 20 soru'); continue
        if sum(1 for q in Q[dn - 1] if q['tp'] == tp) >= 4: h('aynı konudan en çok 4 soru'); continue
        gorulen.add((dn, si)); Q[dn - 1].append({'si': si, 'tp': tp, 'pre': pre, 'ans': ans, 'post': post, 'opts': O, 'w': W, 'ex': ex})
        if len(O) < 3: uyari.append('satır %d: 4 seçenek yok (3 yanlış yazılabiliyorsa yaz)' % n)
    for x in hata: print(x)
    for x in uyari: print('uyarı · ' + x)
    print('%d hata' % len(hata))
    if hata: sys.exit(1)
    os.makedirs(klasor, exist_ok=True); b = j.get('batch') or re.sub(r'^gramer-is-|\.json$', '', os.path.basename(isp))
    out = {'format': 'lexora-gramer-depo-v1', 'batch': b, 'at': datetime.date.today().isoformat(),
           'lessons': [dict({'h': d.get('h'), 'l': d.get('l'), 'q': Q[i]}, **({'x': X[i]} if X[i] else {})) for i, d in enumerate(D)]}
    p = os.path.join(klasor, 'gramer-%s.json' % b); json.dump(out, open(p, 'w', encoding='utf-8'), ensure_ascii=False)
    T = []
    for i, d in enumerate(D):
        T.append('=== DERS %d · %s · %d soru' % (i + 1, d.get('n') or '', len(Q[i])))
        for q in Q[i]:
            T.append('[%s] %s' % (K[d['l']][q['tp']], q['pre'] + '【' + q['ans'] + '】' + q['post']))
            for o, w in zip(q['opts'], q['w']): T.append('     ✗ ' + q['pre'] + o + q['post']); T.append('         neden: ' + w)
            T.append('     kural: ' + q['ex'])
        for x in X[i]: T.append('[LİSTEDE OLMAYAN YAPI] %s · örnek: %s' % (x['n'], (D[i].get('s') or [])[x['si']]))
        T.append('')
    open(os.path.join(klasor, 'kontrol.txt'), 'w', encoding='utf-8').write('\n'.join(T) + '\n')
    print(p); print('%d ders, %d soru' % (len(D), sum(len(x) for x in Q)))

def veri(klasor):
    """Cevap dosyalarından (gramer-*.json) gramer verileri: konu başına ders / soru, hiç soru yazılmamış başlıklar, listede olmayan yapılar."""
    K = konular(); PL = {l: {x[0] for x in plan()[l]} for l in K}; S = {l: {} for l in K}; E = {l: {} for l in K}; N = {l: 0 for l in K}; gor = set()
    for f in sorted(os.listdir(klasor)):
        if not re.fullmatch(r'gramer-[a-z0-9]+\.json', f): continue
        try: j = json.load(open(os.path.join(klasor, f), encoding='utf-8-sig'))
        except Exception: continue
        for d in j.get('lessons') or []:
            l = d.get('l')
            if l not in K or d.get('h') in gor: continue
            gor.add(d.get('h')); N[l] += 1; c = {}
            for q in d.get('q') or []: c[q.get('tp')] = c.get(q.get('tp'), 0) + 1
            for k, v in c.items(): a = S[l].setdefault(k, [0, 0]); a[0] += 1; a[1] += v
            for x in d.get('x') or []: E[l][x.get('n')] = E[l].get(x.get('n'), 0) + 1
    for l in K:
        print('=== %s · %d ders · %d konu başlığı (%d tanesinin depoda sorusu yok)' % (l, N[l], len(K[l]), len(PL[l])))
        for k, (a, b) in sorted(S[l].items(), key=lambda x: -x[1][1]): print('  %-8s %3d ders %4d soru  %s%s' % (k, a, b, K[l].get(k, '?'), '  [depoda yok]' if k in PL[l] else ''))
        print('  hiç soru yazılmamış başlıklar: ' + (', '.join(k for k in K[l] if k not in S[l]) or '-'))
        print('  listede olmayan yapılar: ' + ('; '.join('%s ×%d' % kv for kv in sorted(E[l].items(), key=lambda x: -x[1])) or '-'))

if __name__ == '__main__':
    a = sys.argv[1:]
    if len(a) == 3 and a[0] == 'sira': sira(a[1], a[2])
    elif len(a) == 3 and a[0] == 'goster': goster(a[1], a[2])
    elif len(a) == 4 and a[0] == 'paket': paket(a[1], a[2], a[3])
    elif len(a) == 2 and a[0] == 'veri': veri(a[1])
    else: sys.exit(__doc__)
