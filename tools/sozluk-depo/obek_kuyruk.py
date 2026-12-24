# Öbek kuyruklarını kurar: python3 obek_kuyruk.py <depo klasörü> <repo> <sozluk.json.gz>
import json,re,sys,gzip
B,REPO,SOZ=sys.argv[1:4]; d=json.load(gzip.open(SOZ))['words']
PART=set('up out off down away back on over through along about around into after for with against by to of across apart ahead together in forward upon without'.split())
WEAK=set('be do it this that the and to is so i he she we you they'.split())
BADDE=re.compile(r'\b(sein|werden|wollen|müssen|können|haben müssen|ist|hat|bin|ich|du|er|wir|man|was|wer|Sie|der|das|dem|den|einem|einer|diese\w*)$|^(ich|du|er|wir|man|was|wer|das|der|die|und|oder|aber|nicht|etwas|es|dem|so|sehr|nur|auch|noch|zu|ja|Sie|nichts|ein|jetzt|wenn|dass)\b')
for l in('en','de'):
    H={re.sub(r'#\d+$','',k[3:]).lower().strip() for k in d if k.startswith(l+':')}
    M=[tuple(x) for x in json.load(open(f'{B}/obek-{l}.json'))]; C={m[0].lower():m[1] for m in M}
    sug=[]
    for x in open(f'{REPO}/phr-{l}.txt',encoding='utf8'):
        x=x.strip()
        if x and x[0]!='#': sug.append(' '.join(t.replace('*','').split('|')[0] for t in x.split('\t')[0].split()))
    if l=='de': sug=[x.strip() for x in open(f'{B}/de_elle.txt',encoding='utf8') if x.strip()]+sug
    sug.sort(key=lambda s:-C.get(s.lower(),0)) if l=='en' else None
    v=[];o=[]
    for w,c,df,p in M:
        t=w.split()
        if l=='en':
            if p=='verb':
                if t[0]=='be' or c<8: continue
                if len(t)==2 and t[1] not in PART and c<40: continue
                if len(t)==2 and t[0] in('do','live','work','walk','stand','sit','write','travel','play','sing') and t[1] in('in','at','to','on','with'): continue
                v.append(w)
            else:
                if t[0] in WEAK or c<12 or t[-1] in('it','that','this','the','a') : continue
                o.append(w)
        else:
            if c<5 or BADDE.search(w): continue
            if any(x[0].isupper() for x in t): (v if t[-1][0].islower() and t[-1].endswith('en') else o).append(w)
    out=[];seen=set(H)
    def add(w):
        if w.lower() in seen: return
        seen.add(w.lower()); out.append(w)
    for w in sug: add(w)
    n0=len(out); i=j=0
    while i<len(v) or j<len(o):
        for _ in range(2):
            if i<len(v): add(v[i]); i+=1
        if j<len(o): add(o[j]); j+=1
    out=out[:3000 if l=='en' else 1500]
    open(f'{REPO}/tools/sozluk-depo/kuyruk-{l}-obek.tsv','w',encoding='utf8').write(''.join(f"{w}\tobek\t{C.get(w.lower(),0)}\t\n" for w in out))
    print(l,len(out),'listeden',n0); 
    for a in(0,n0,n0+300,len(out)-40): print('  ',a,out[a:a+40])
