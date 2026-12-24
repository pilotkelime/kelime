import json,re,glob,os,collections,gzip,pickle
import simplemma
from functools import lru_cache
D='/mnt/user-data/uploads/Downloads'; REPO='/home/claude/kelime'
LANGF={'en':['ingilizce','-en-'],'de':['almanca','-de-']}
TOK=re.compile(r"[^\W\d_]+(?:['’\-][^\W\d_]+)*|[.,;:!?]",re.U)
have=json.load(gzip.open(D+'/lexora-claude-sozluk-2026-12-20_13-38 (1).json.gz'))['words']
cand={'en':{}, 'de':{}}
for pos in('verb','noun','adj','adv'):
    for ln in open(f'x/wordnet/index.{pos}'):
        if ln[0]==' ': continue
        w=ln.split(' ',1)[0]
        if '_' in w and re.fullmatch(r"[a-z'_\-]+",w): cand['en'].setdefault(w.replace('_',' '),pos)
t=open('odenet.xml',encoding='utf8').read()
for m in re.finditer(r'<Lemma writtenForm="([^"]+)" partOfSpeech="(\w)"',t):
    w=m.group(1).strip()
    if ' ' in w and re.fullmatch(r"[A-Za-zÄÖÜäöüß \-]+",w) and len(w.split())<=5: cand['de'].setdefault(w,m.group(2))
for l in('en','de'):
    @lru_cache(None)
    def lm(t,l=l): return simplemma.lemmatize(t,lang=l).lower()
    idx=collections.defaultdict(list)
    for w,p in cand[l].items():
        tk=tuple((lm(x) if (p in('verb','v')) else x.lower()) for x in w.split()); idx[tk[0]].append((tk,w,p))
    cnt=collections.Counter(); les=collections.Counter(); seen=set()
    for f in sorted(glob.glob(D+'/*.json')):
        if not any(p in os.path.basename(f) for p in LANGF[l]): continue
        for C in json.load(open(f,encoding='utf8')).get('courses',[]):
            for L in C.get('lessons',[]):
                k=str(L.get('lqid') or (str(C.get('n'))+'/'+str(L.get('n'))))
                if k in seen: continue
                seen.add(k)
                txt=' . '.join((s[0] if isinstance(s,list) else str(s)) or '' for s in L['sents']) if L.get('sents') else (L.get('t') or '')
                T=[x.lower().replace('’',"'") for x in TOK.findall(txt)]; M=[lm(x) for x in T]; h=set()
                for i,(a,b) in enumerate(zip(T,M)):
                    for key in {a,b}:
                        for tk,w,p in idx.get(key,()):
                            n=len(tk); S=M if p in('verb','v') else T
                            if tuple(S[i:i+n])==tk: cnt[w]+=1; h.add(w)
                for w in h: les[w]+=1
    H={re.sub(r'#\d+$','',k[3:]).lower() for k in have if k.startswith(l+':')}
    sug={re.sub(r'\*','',x.split('\t')[0]).split('|')[0].lower() for x in open(f'{REPO}/phr-{l}.txt',encoding='utf8') if x.strip() and x[0]!='#'}
    out=[(w,c,les[w],cand[l][w]) for w,c in cnt.most_common() if w.lower() not in H and les[w]>=3]
    json.dump(out,open(f'../obek-{l}.json','w'),ensure_ascii=False)
    ms=[s for s in sug if s not in H]; json.dump(ms,open(f'../oneri-{l}.json','w'),ensure_ascii=False)
    print(l,len(cand[l]),'bulunan',len(cnt),'eksik',len(out),'öneri listesinde eksik',len(ms))
    v=[x for x in out if x[3] in('verb','v')]; print(' fiil',len(v),[x[0] for x in v[:160]]); print(' diğer',[x[0] for x in out if x not in v][:160]); print(' öneri',ms[:60])
