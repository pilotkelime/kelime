import json,re,time,hashlib,html,sys,difflib
from esk import words
P=[x for x in json.load(open('dib.json'))['P'] if 'Deutsche' in x['ty']]
EKLE={'das','Ich','ich','sie','Geburtstag','schaffen','Es','nach','ist'}
SIL={'[...und der Welt]','[Sound of Music.]'}
def temiz(t):
    t=html.unescape(t).replace('`ne',"'ne").replace('‘',"'").replace('’',"'").replace('meistestens','meistens').replace('Frühstuck','Frühstück').replace('letzen ','letzten ').replace('schaue\'','schaue').replace("gucke'","gucke")
    for s in SIL:t=t.replace(s,'')
    t=re.sub(r'\[([^\]]*)\]',lambda m:m[1] if m[1].strip('. ') in EKLE else '',t)
    t=t.replace('(her)um','herum').replace('(nach)','').replace("‘ivory' ",'').replace("eine Reise?)","eine Reise?").replace('gemacht haben? Oder eine der schönsten?)','gemacht haben? Oder eine der schönsten?').replace('1.  und das 2.','1. und das 2.')
    t=re.sub(r'\(?\d{3,4}\)?(?:[- ]\d{2,4}){2,}','…',t)
    t=re.sub(r'\s+([.,!?;:])',r'\1',re.sub(r'\s+',' ',t)).strip()
    return t[:1].upper()+t[1:]
def bol(t):
    o=[];c=''
    for p in re.split(r'(?<=[.!?…])\s+(?=[A-ZÄÖÜ„"\'])',t):
        c=(c+' '+p).strip()
        if re.search(r'\b(\d{1,2}|ca|bzw|Dr|z\.B)\.$',c) or len(c.split())<2 and not re.search(r'[?!.]$',c): continue
        o.append(c);c=''
    if c:o.append(c)
    r=[]
    for s in o:
        while len(s.split())>26:
            w=s.split();ks=[i for i in range(8,len(w)-5) if w[i].endswith((',',';'))]
            if not ks:break
            k=min(ks,key=lambda i:abs(i-min(18,len(w)//2)));r.append(' '.join(w[:k+1]));s=' '.join(w[k+1:])
        r.append(s)
    return r
nz=lambda w:re.sub(r'[^a-zäöüß0-9]','',w.lower())
def hizala(S,w,dur):
    W=[x for x in words(w) if nz(x[0])];a=[];own=[]
    for i,s in enumerate(S):
        for y in s.split():
            if nz(y):a.append(nz(y));own.append(i)
    T=[None]*len(a)
    for g in difflib.SequenceMatcher(None,a,[nz(x[0]) for x in W],autojunk=False).get_matching_blocks():
        for k in range(g.size):T[g.a+k]=(W[g.b+k][1],W[g.b+k][2])
    ok=sum(t is not None for t in T)/max(1,len(T))
    # boşlukları komşudan doldur
    kn=[(-1,(0,W[0][1] if W else 0))]+[(i,t) for i,t in enumerate(T) if t]+[(len(T),(dur,dur))]
    for (i,t),(j,u) in zip(kn,kn[1:]):
        for k in range(i+1,j):
            q=(u[0]-t[1])/(j-i-1);T[k]=(t[1]+q*(k-i-1),t[1]+q*(k-i))
    ts=[]
    for i in range(len(S)):
        z=[T[k] for k in range(len(a)) if own[k]==i]
        ts.append([z[0][0],z[-1][1]] if z else [ts[-1][1] if ts else 0]*2)
    for i in range(1,len(ts)):ts[i][0]=max(ts[i][0],ts[i-1][0]+.05)
    return [[round(x,2),round(max(y,x+.4),2)] for x,y in ts],ok
KN={1:'Kennenlernen',2:'Studium',3:'Alltag und Essen',4:'Freizeit',5:'Familie und Feste',6:'Reisen',7:'Gesundheit',8:'Beziehungen und Zukunft',9:'Politik',10:'Kultur'}
if __name__=='__main__':
    O={}
    for f in sys.argv[1:]:
        for k,r in json.load(open(f)).items():
            if isinstance(r,list):O[k]={'dur':r[0],'w':r[1]}
            elif 'w' in r:O[k]=r
    G=[(7100000030000,'Deutsch im Blick 1: Kennenlernen',1,[1]),(7100000031000,'Deutsch im Blick 2: Alltag, Freizeit, Familie',2,[2,3,4,5]),(7100000032000,'Deutsch im Blick 3: Reisen, Leben, Kultur',3,[6,7,8,9,10])]
    C=[];low=[]
    for cid,n,lv,ks in G:
        les=[]
        for x in P:
            if x['k'] not in ks or x['f'] not in O:continue
            S=[s for _,t in x['de'] for s in bol(temiz(t)) if nz(s)];ts,ok=hizala(S,O[x['f']]['w'],O[x['f']]['dur'])
            if ok<.6:low.append((x['f'],round(ok,2)))
            i=[y['f'] for y in P].index(x['f'])+1
            su=html.unescape(x['su']).replace('Mein Lieblings','Mein Lieblings')
            les.append({'lqid':cid+i,'n':f"{x['who']}: {su}",'lvl':lv,'tags':[KN[x['k']]],'sents':[[s] for s in S],'ts':ts,'yt':f"https://media.la.utexas.edu/dib/video/{x['f']}.mp4",'dur':round(O[x['f']]['dur'])})
        if les:C.append({'l':'de','n':n,'lqid':cid,'lvl':lv,'cat':'Temel Kurslar','cover':'','desc':'Almanlarla kısa, gerçek sohbetler. Kaynak: Deutsch im Blick, COERLL, The University of Texas at Austin (CC BY 4.0).','src':'lexora','lessons':les})
        print(n,len(les))
    b=json.dumps({'kind':'kelime-dersleri','v':2,'from':'lexora','at':int(time.time()*1000),'courses':C},ensure_ascii=False,separators=(',',':')).encode();open('lexora-video-almanca-imblick-01.json','wb').write(b);print(len(b),hashlib.sha256(b).hexdigest(),'düşük eşleşme',low)
    for c in C:
        for l in c['lessons'][:2]:
            print('##',l['n']);[print(t,s[0]) for t,s in zip(l['ts'],l['sents'])]
    al=[s[0] for c in C for l in c['lessons'] for s in l['sents']];print(len(al),[s for s in al if re.search(r'[\[\]()]|\d{4,}',s)][:20],max(len(s.split()) for s in al))
