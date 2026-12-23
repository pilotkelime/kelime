# Bağımsız kaynaklar: her biri biçim -> olası kökler (küçük harf) kümesi döndürür. Sözlükte yoksa boş küme (tahmin yok).
import json,gzip,os,re,functools
import spacy_lookups_data,simplemma,lemminflect
D=os.path.dirname(spacy_lookups_data.__file__)+'/data/'
def J(n):
    p=D+n
    return json.load(gzip.open(p,'rt',encoding='utf-8')) if p.endswith('.gz') else json.load(open(p,encoding='utf-8'))
SP={}
for l in('en','de','ru'):
    for n in(l+'_lemma_lookup.json',l+'_lemma_lookup.json.gz'):
        if os.path.exists(D+n): SP[l]=J(n);break
EXC=J('en_lemma_exc.json') if os.path.exists(D+'en_lemma_exc.json') else {}
IDX=J('en_lemma_index.json') if os.path.exists(D+'en_lemma_index.json') else {}
ENLEM=set()
for pos,ws in IDX.items(): ENLEM|=set(ws)
def spacy_(l,w):
    out=set();t=SP.get(l,{})
    for x in(w,w.lower(),w.capitalize()):
        if x in t: out.add(t[x].lower())
    return out
def simpl(l,w):
    out=set()
    for x in ((w,w.capitalize()) if l=='de' else (w,)):
        try:
            if simplemma.is_known(x,lang=l): out.add(simplemma.lemmatize(x,lang=l).lower())
        except Exception: pass
    return out
def lemi(w):
    r=lemminflect.getAllLemmas(w)  # yalnız sözlükte olanlar
    return {p:set(x.lower() for x in v) for p,v in r.items()}
_h=None
def hanta(w):
    global _h
    if _h is None:
        from HanTa import HanoverTagger as ht;_h=ht.HanoverTagger('morphmodel_ger.pgz')
    out=set()
    for x in (w,w.capitalize()):
        try:
            for lem,pos in [(a[0],a[1]) for a in [_h.analyze(x)]]: out.add(lem.lower())
        except Exception: pass
    return out
_m=None
def pym(w):
    global _m
    if _m is None:
        import pymorphy3;_m=pymorphy3.MorphAnalyzer()
    return set(p.normal_form.replace('ё','е') for p in _m.parse(w) if p.is_known)
