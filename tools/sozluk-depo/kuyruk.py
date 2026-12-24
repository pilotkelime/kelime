# Kelime kuyruklarını ÖNEM sırasına dizer (genel sıklık + derslerde geçme). python3 kuyruk.py <listeler.json> <sayim.pkl> <sozluk.json.gz> <repo>
import json,gzip,sys,pickle,re,math,collections
import simplemma
from HanTa import HanoverTagger as ht
import pymorphy3
LST,PKL,SOZ,REPO=sys.argv[1:5]
L=json.load(open(LST)); res=pickle.load(open(PKL,'rb')); d=json.load(gzip.open(SOZ))['words']
OUT=REPO+'/tools/sozluk-depo/'
have=collections.defaultdict(set)
for k,w in d.items():
    l=k.split(':')[0]
    for t in (k.split(':',1)[1],w.get('w') or ''):
        t=t.lower().replace('’',"'"); t=re.sub(r'^(der|die|das)\s+','',t) if l=='de' else t; have[l].add(t.split(',')[0].strip())
de=ht.HanoverTagger('morphmodel_ger.pgz'); ru=pymorphy3.MorphAnalyzer()
def isname(l,w):
    if l=='de':
        c=de.tag_word(w[:1].upper()+w[1:]); lo=de.tag_word(w)
        return bool(c) and c[0][0]=='NE' and not(lo and lo[0][0][:2] in('VV','AD'))
    if l=='ru':
        p=ru.parse(w)[0].tag; return any(g in p for g in('Name','Surn','Patr','Geox','Orgn','Trad','Abbr')) or 'UNKN' in p
    return False
def lem(l,w):
    if l=='ru': return ru.parse(w)[0].normal_form
    return simplemma.lemmatize(w,lang=l).lower()
for l in('en','de','ru'):
    F={}
    for i,w in enumerate(open(f'{REPO}/freq-{l}.txt',encoding='utf8')): F.setdefault(w.strip().lower(),i)
    cnt=res[l]['cnt']; tot=sum(cnt.values()); lc=collections.Counter(); fr={}; forms=collections.defaultdict(list)
    H=have[l]; cand=set()
    for w,i in F.items():
        if i<60000 and w.isalpha() and (len(w)>1 or l=='ru'):
            r=lem(l,w); fr[r]=min(fr.get(r,9e9),i)
            if w not in H and r not in H: cand.add(r)
    for r,c,df,fs in L[l]['roots']:
        if c<5 or df<3: continue
        r2=lem(l,r)
        if r2 in H: continue
        cand.add(r2); lc[r2]+=c
        for f in fs[:4]:
            if f not in forms[r2]: forms[r2].append(f)
    # Rusça: sözlük boş, ders sayısı bütün biçimlerden
    if l=='ru':
        lc=collections.Counter()
        for t,c in cnt.items():
            if c>=2 and t.isalpha(): lc[lem(l,t)]+=c
    rows=[]; names=0
    for r in cand:
        if len(r)<(1 if l=='ru' else 3) or not r.isalpha(): continue
        if l=='ru' and (not re.fullmatch('[а-яё]+',r) or (len(r)==1 and r not in 'авикосуя')): continue
        if isname(l,r): names+=1; continue
        rk=fr.get(r,F.get(r,120000)); pm=lc[r]*1e6/tot
        rows.append((math.log10(rk+100)-0.45*math.log10(pm+0.1),r,lc[r],rk,forms[r][:4]))
    rows.sort(); keep=[]
    if l=='en':   # ilk dilim zaten işlendi: ilk 100 satır yerinde kalır
        keep=open(OUT+'kuyruk-en.tsv',encoding='utf8').read().split('\n')[:100]
        done={x.split('\t')[0] for x in keep}|{'keeper','escort'}|set(json.load(open(sys.argv[5]))) 
        rows=[r for r in rows if r[1] not in done]
    lim={'en':8900,'de':20000,'ru':10000}[l]; rows=rows[:lim]
    open(OUT+f'kuyruk-{l}.tsv','w',encoding='utf8').write('\n'.join(keep+[f"{r}\t{'ders' if c else 'siklik'}\t{c}\t{' '.join(f)}" for _,r,c,rk,f in rows])+'\n')
    print(l,len(rows),'ad elendi',names); 
    for a in(0,1000,3000,8000): print('  ',a,' '.join(r[1] for r in rows[a:a+45]))
