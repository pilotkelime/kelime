import json,gzip,re,sys,glob,os,collections,pickle
D=sys.argv[1]; OUT=sys.argv[2]
LANGF={'en':['ingilizce','-en-'],'de':['almanca','-de-'],'ru':['rusca','-ru-'],'el':['-el-'],'es':['ispanyolca','-es-']}
TOK=re.compile(r"[^\W\d_]+(?:['’\-][^\W\d_]+)*",re.U)
res={}
for l,pats in LANGF.items():
    files=[f for f in sorted(glob.glob(D+'/*.json')) if any(p in os.path.basename(f) for p in pats)]
    seen=set(); cnt=collections.Counter(); low=collections.Counter(); df=collections.Counter(); cf=collections.defaultdict(set); nles=0; ncourse=set()
    for f in files:
        try: P=json.load(open(f,encoding='utf8'))
        except Exception as e: print('ATLA',f,e); continue
        for C in P.get('courses',[]):
            if C.get('l') and C['l']!=l: continue
            ck=str(C.get('lqid') or C.get('n'))
            for L in C.get('lessons',[]):
                k=str(L.get('lqid') or (ck+'/'+str(L.get('n'))))
                if k in seen: continue
                seen.add(k)
                if L.get('sents'): txt=' \n'.join((s[0] if isinstance(s,list) else str(s)) or '' for s in L['sents'])
                else: txt=L.get('t') or ''
                if not txt: continue
                nles+=1; ncourse.add(ck); here=set()
                for m in TOK.finditer(txt):
                    t=m.group(0).replace('’',"'"); tl=t.lower()
                    cnt[tl]+=1
                    if t==tl: low[tl]+=1
                    here.add(tl)
                for tl in here: df[tl]+=1; 
                for tl in here:
                    s=cf[tl]
                    if len(s)<6: s.add(ck)
    res[l]=dict(cnt=cnt,low=low,df=df,cf={k:len(v) for k,v in cf.items()},nles=nles,ncourse=len(ncourse),files=len(files))
    print(l,'dosya',len(files),'kurs',len(ncourse),'ders',nles,'kelime',sum(cnt.values()),'farklı',len(cnt),flush=True)
pickle.dump(res,open(OUT,'wb'))
