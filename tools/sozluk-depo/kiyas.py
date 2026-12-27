import json,gzip,sys,pickle,collections,re
import simplemma
SOZ,PKL,REPO,OUT=sys.argv[1:5]
res=pickle.load(open(PKL,'rb'))
d=json.load(gzip.open(SOZ))['words']
have=collections.defaultdict(set); mainc=collections.defaultdict(set); forms=collections.defaultdict(dict)
for k,w in d.items():
    l=w.get('l') or k.split(':')[0]; t=(w.get('w') or k.split(':',1)[1]).lower().replace('’',"'")
    t=re.sub(r'^(der|die|das)\s+','',t) if l=='de' else t
    t=t.split(',')[0].strip()
    have[l].add(t); have[l].add(k.split(':',1)[1].lower())
    if w.get('of'): forms[l][t]=str(w['of']).split(':')[-1].lower()
    else: mainc[l].add(t); mainc[l].add(k.split(':',1)[1].lower())
def freq(l):
    try: return {w.strip().lower():i for i,w in reversed(list(enumerate(open(f'{REPO}/freq-{l}.txt',encoding='utf8'))))}
    except Exception: return {}
rep={}; lists={}
for l in ('en','de','ru','el','es'):
    R=res[l]; cnt,low,df,cf=R['cnt'],R['low'],R['df'],R['cf']; F=freq(l)
    total=sum(cnt.values()); H=have[l]
    def lem(t):
        try: return simplemma.lemmatize(t,lang=l).lower()
        except Exception: return t
    cov=sum(c for t,c in cnt.items() if t in H)
    miss=[]; noise=0
    for t,c in cnt.items():
        if t in H: continue
        if len(t)<2 or df[t]<2: noise+=1; continue
        if l!='de' and low[t]*2<c: noise+=1; continue      # çoğunlukla büyük harfle: özel ad
        L=lem(t)
        if F and t not in F and L not in F: noise+=1; continue
        if l=='de' and low[t]==0 and t not in F and L not in F: noise+=1; continue
        miss.append((t,c,df[t],cf[t],L))
    # kök durumu
    rootneed=collections.defaultdict(lambda:[0,0,[]])
    formonly=0; formonly_tok=0
    for t,c,dfi,cfi,L in miss:
        if L in mainc[l] or L in H: formonly+=1; formonly_tok+=c
        else:
            e=rootneed[L]; e[0]+=c; e[1]=max(e[1],dfi); e[2].append(t)
    # hesaptaki çekimlerin eksik kökü (kök kaydı sözlükte yok)
    own=set()
    for t in H:
        if ' ' in t or '-' in t: continue
        L=lem(t)
        if L!=t and L not in H and (not F or L in F): own.add(L)
    # sıklık listesi
    fl={}
    for n in (5000,10000,20000,30000,50000):
        s=set()
        for w,i in F.items():
            if i<n and w.isalpha() and len(w)>1:
                L=lem(w)
                if w not in H and L not in H: s.add(L)
        fl[n]=len(s)
    roots=sorted(rootneed.items(),key=lambda x:-x[1][0])
    rep[l]=dict(dersler=R['nles'],kurslar=R['ncourse'],gecen_kelime=total,farkli=len(cnt),sozlukte=len(H),ana_kart=len(mainc[l]),
        kapsama=round(100*cov/total,2),eksik_bicim=len(miss),eksik_gecis=sum(m[1] for m in miss),
        yalniz_baglanacak=formonly,yeni_kok=len(roots),yeni_kok_gecis=sum(r[1][0] for r in roots),
        kok5=sum(1 for r in roots if r[1][0]>=5),kok20=sum(1 for r in roots if r[1][0]>=20),kok100=sum(1 for r in roots if r[1][0]>=100),
        hesap_eksik_kok=len(own),siklik=fl,gurultu=noise,ornek=[(r[0],r[1][0],r[1][2][:4]) for r in roots[:60]],ornek_orta=[(r[0],r[1][0]) for r in roots[2000:2030]])
    lists[l]=dict(roots=[(r[0],r[1][0],r[1][1],r[1][2]) for r in roots],own=sorted(own),formonly=[(m[0],m[4],m[1]) for m in miss if m[4] in H])
json.dump(rep,open(OUT+'/rapor.json','w'),ensure_ascii=False,indent=1)
json.dump(lists,open(OUT+'/listeler.json','w'),ensure_ascii=False)
for l,r in rep.items():
    print(l,{k:v for k,v in r.items() if k not in('ornek','ornek_orta')}); print(' ',r['ornek'][:60]); print(' ',r['ornek_orta'])
