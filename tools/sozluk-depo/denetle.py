# Sözlük deposu paket denetçisi: python3 denetle.py <paket.json> [dil]. Hata varsa listeler ve 1 ile çıkar.
import json,re,sys
P=json.load(open(sys.argv[1],encoding='utf8')); l=P.get('l'); bad=[]
POS={'Noun','Verb','Adjective','Adverb','Phrase','Phrasal verb','Idiom','Preposition','Pronoun','Conjunction','Interjection'}
EMO=re.compile(r'^\s?[\u2600-\u27bf\U0001F000-\U0001FAFF\u2300-\u23ff\u2b00-\u2bff]')
if P.get('format')!='lexora-sozluk-depo-v1' or l not in('en','de','ru','el') or not isinstance(P.get('cards'),list): bad.append(('-','biçim/dil/cards'))
ws=[]
for x in P.get('cards',[]):
    w=x.get('w'); c=x.get('card') or {}; ws.append(w)
    if not w or w!=w.strip() or re.search(r'[#:<>]',w): bad.append((w,'kelime')); continue
    S=c.get('senses') or []
    if not 1<=len(S)<=4: bad.append((w,'anlam sayısı'))
    if not all(p.strip() in POS for p in str(c.get('pos','')).split('/')): bad.append((w,'pos '+str(c.get('pos'))))
    if not re.fullmatch(r'[ABC][12]',str(c.get('cefr',''))): bad.append((w,'cefr'))
    if c.get('freq') not in(1,2,3): bad.append((w,'freq'))
    if not isinstance(c.get('yds'),bool): bad.append((w,'yds'))
    if '<b>' not in str(c.get('hint','')) or len(c.get('hint',''))>160: bad.append((w,'ipucu'))
    if not str(c.get('category','')).strip(): bad.append((w,'konu'))
    trs=set()
    for s in S:
        for f in('tr','en','sentence','sentence_tr'):
            if not str(s.get(f,'')).strip() or '\n' in str(s.get(f,'')): bad.append((w,f+' boş'))
        sen=str(s.get('sentence','')); plain=re.sub(r'[^\w\s\'-]','',re.sub(r'<[^>]+>','',sen)); n=len(plain.split())
        m=re.search(r'<b>([^<]+)</b>(.{0,3})',sen)
        if not m or m.group(1).lower()!=w.lower(): bad.append((w,'hedef kelime cümlede aynen kalın değil: '+sen))
        elif not EMO.match(m.group(2)): bad.append((w,'kalın kelimeden sonra emoji yok: '+sen))
        if sen.count('<b>')!=1: bad.append((w,'cümlede birden çok kalın'))
        if not 8<=n<=14: bad.append((w,'cümle %d kelime'%n))
        if not re.search(r'<b>[^<]+</b>',str(s.get('sentence_tr',''))): bad.append((w,'çeviride kalın yok'))
        en=str(s.get('en','')); parts=[p.strip() for p in re.split(r'[,·]',en) if p.strip()]
        if any(len(p.split())>4 for p in parts) or re.search(r'\b(who|that|which|someone|something)\b',en) or len(parts)>6: bad.append((w,'en açıklama gibi: '+en))
        if l=='en' and w.lower() in [p.lower() for p in parts]: bad.append((w,'en kelimenin kendisi'))
        if l!='en' and ' · ' not in en: bad.append((w,'en içinde " · " ve o dilde eş anlamlı yok'))
        if s.get('tr') in trs: bad.append((w,'aynı tr iki anlamda'))
        trs.add(s.get('tr'))
if len(ws)!=len(set(x.lower() for x in ws if x)): bad.append(('-','aynı kelime iki kez'))
for x in P.get('forms',[]):
    if not(isinstance(x,list) and len(x)==3 and all(isinstance(y,str) and y.strip() for y in x)): bad.append((str(x),'forms satırı'))
for b in bad: print('HATA',*b)
print(len(P.get('cards',[])),'kart',sum(len((x.get('card') or {}).get('senses',[])) for x in P.get('cards',[])),'anlam',len(bad),'hata'); sys.exit(1 if bad else 0)
