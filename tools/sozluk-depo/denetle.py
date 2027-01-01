# Sözlük deposu paket denetçisi: python3 denetle.py <paket.json> [dil]. Hata varsa listeler ve 1 ile çıkar.
import json,re,sys
P=json.load(open(sys.argv[1],encoding='utf8')); l=P.get('l'); bad=[]; liste=[]
POS={'Noun','Verb','Adjective','Adverb','Phrase','Phrasal verb','Idiom','Preposition','Pronoun','Conjunction','Interjection'}
E1=r'[\u2600-\u27bf\U0001F000-\U0001FAFF\u2300-\u23ff\u2b00-\u2bff]\ufe0f?'
EMO=re.compile(r'\s?((?:'+E1+r'\s?)+)') # KILAVUZ K10: 1–3 emoji
if P.get('format')!='lexora-sozluk-depo-v1' or l not in('en','de','ru','el','es') or not isinstance(P.get('cards'),list): bad.append(('-','biçim/dil/cards'))
# Anlam sınırı: 4; yalnız çekirdek fiillerde 6 (kılavuz K23). Liste uygulamadaki tek kaynaktan okunur (lingq.js LX_CORE6).
try:
    import os
    _m=re.search(r"const LX_CORE6=\{en:'([^']*)',de:'([^']*)'\}",open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','lingq.js'),encoding='utf8').read())
    CORE6={'en':set(_m.group(1).split()),'de':set(_m.group(2).split())}
except Exception:
    CORE6={}
# K39: bir satırda iki ayrı anlam olmaz (parantez dışında noktalı virgül ya da satır ortasında tür notu); lingq.js lxMixed ile aynı kural
TAG=re.compile(r'\((?:sıfat|isim|ad|fiil|eylem|zarf|edat|bağlaç|ünlem|zamir)\)',re.I)
dolu=lambda t: re.search(r'\w',re.sub(r'\([^)]*\)','',t))
def karisik(t): return sum(1 for p in re.sub(r'\([^)]*\)',' ',t).split(';') if dolu(p))>1 or any(dolu(t[:m.start()]) and dolu(t[m.end():]) for m in TAG.finditer(t))
ws=[]
for x in P.get('cards',[]):
    w=x.get('w'); c=x.get('card') or {}; ws.append(w)
    if not w or w!=w.strip() or re.search(r'[#:<>]',w): bad.append((w,'kelime')); continue
    S=c.get('senses') or []
    if not 1<=len(S)<=(6 if str(w).lower() in CORE6.get(l,()) else 5 if c.get('bolundu') is True else 4): bad.append((w,'anlam sayısı'))
    if not all(p.strip() in POS for p in str(c.get('pos','')).split('/')): bad.append((w,'pos '+str(c.get('pos'))))
    if not re.fullmatch(r'[ABC][12]',str(c.get('cefr',''))): bad.append((w,'cefr'))
    if c.get('freq') not in(1,2,3): bad.append((w,'freq'))
    if not isinstance(c.get('yds'),bool): bad.append((w,'yds'))
    if '<b>' not in str(c.get('hint','')) or len(c.get('hint',''))>160: bad.append((w,'ipucu'))
    if not str(c.get('category','')).strip(): bad.append((w,'konu'))
    trs=set(); ems=set()
    for s in S:
        for f in('tr','en','sentence','sentence_tr'):
            if not str(s.get(f,'')).strip() or '\n' in str(s.get(f,'')): bad.append((w,f+' boş'))
        sen=str(s.get('sentence','')); plain=re.sub(r'[^\w\s\'-]','',re.sub(r'<[^>]+>','',sen)); n=len(plain.split())
        m=re.search(r'<b>([^<]+)</b>(.{0,20})',sen); em=EMO.match(m.group(2)) if m else None; es=re.findall(E1,em.group(1)) if em else []
        if not m or m.group(1).lower()!=w.lower(): bad.append((w,'hedef kelime cümlede aynen kalın değil: '+sen))
        elif not em: bad.append((w,'kalın kelimeden sonra emoji yok: '+sen))
        if len(es)>3: bad.append((w,'3\'ten çok emoji: '+sen))
        if es and tuple(es) in ems: bad.append((w,'iki anlamda aynı emoji: '+sen))
        ems.add(tuple(es)); liste.append(f"{w} | {s.get('tr')} | {''.join(es)}")
        if sen.count('<b>')!=1: bad.append((w,'cümlede birden çok kalın'))
        if not 8<=n<=14: bad.append((w,'cümle %d kelime'%n))
        if not re.search(r'<b>[^<]+</b>',str(s.get('sentence_tr',''))): bad.append((w,'çeviride kalın yok'))
        en=str(s.get('en','')); parts=[p.strip() for p in re.split(r'[,·]',en) if p.strip()]
        if any(len(p.split())>4 for p in parts) or re.search(r'\b(who|that|which|someone|something)\b',en) or len(parts)>6: bad.append((w,'en açıklama gibi: '+en))
        if l=='en' and w.lower() in [p.lower() for p in parts]: bad.append((w,'en kelimenin kendisi'))
        if l!='en' and ' · ' not in en: bad.append((w,'en içinde " · " ve o dilde eş anlamlı yok'))
        if karisik(str(s.get('tr',''))): bad.append((w,'iki ayrı anlam tek satırda (K39): '+str(s.get('tr'))))
        if s.get('tr') in trs: bad.append((w,'aynı tr iki anlamda'))
        trs.add(s.get('tr'))
if len(ws)!=len(set(x.lower() for x in ws if x)): bad.append(('-','aynı kelime iki kez'))
for x in P.get('forms',[]):
    if not(isinstance(x,list) and len(x)==3 and all(isinstance(y,str) and y.strip() for y in x)): bad.append((str(x),'forms satırı'))
if '--emoji' in sys.argv: print('\n'.join(liste)) # cümlesiz bakış: emoji tek başına bu anlamı düşündürüyor mu?
for b in bad: print('HATA',*b)
print(len(P.get('cards',[])),'kart',sum(len((x.get('card') or {}).get('senses',[])) for x in P.get('cards',[])),'anlam',len(bad),'hata'); sys.exit(1 if bad else 0)
