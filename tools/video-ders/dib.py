import json,re,time,hashlib,html,sys,difflib
from esk import words
P=[x for x in json.load(open('dib.json'))['P'] if 'Deutsche' in x['ty']]
DUZ=[("Wahlbreite","Bandbreite"), ('Geburstage', 'Geburtstage'), ('Geburstag', 'Geburtstag'), ('Geburtstage bei deiner', 'Geburtstage in deiner'), ('Sind persönliche Beziehung für', 'Sind persönliche Beziehungen für'), ('Triffst du gern anderen', 'Triffst du gern andere'), ('Kanditaten', 'Kandidaten'), ('Das es intellektuell', 'Dass es intellektuell'), ('amerikanischen Freunden gesünder', 'amerikanischen Freunde gesünder'), ('3,5 und 7,', '3.500 und 7.000,'), ('Wieviele', 'Wie viele'), ('Wieviel', 'Wie viel'), ('Bauern aus, der Region', 'Bauern aus der Region'), ('möchte ich gerne ich möchte mehr', 'möchte ich gerne... ich möchte mehr'), ('um 8. Und viele', 'um 8. Und viele'), ('um dich über dich um die Welt', 'um dich über die Welt'), ('Gymnasium Lehrer', 'Gymnasiallehrer'), ('Gymnasiallehrerin zu sein', 'Gymnasiallehrerin zu sein'), ('gegessen- das', 'gegessen – das'), ('auch- ganz', 'auch – ganz'), ('Market -- das', 'Market – das'), ('Supermarkt -- die', 'Supermarkt – die'), ('gemacht habe war', 'gemacht habe, war'), ('mir ist wichtig, dass sie sehr', 'mir ist wichtig, dass sie sehr'), ('Reist Du', 'Reist du'), ('hast Du dort', 'hast du dort'), ('wild-life', 'Wildlife'), ('Und has du', 'Und hast du'), ('Telefonnumer?', 'Telefonnummer?'), ("Ich Geb'", "Ich geb'"), ('was du denn ganzen', 'was du den ganzen'), ('Was machst du in gern in', 'Was machst du gern in'), ('treffe ich mit einfach gern mit', 'treffe ich mich einfach gern mit'), ('verbuden', 'verbunden'), ('aber es schon schwierig', 'aber es ist schon schwierig'), ('Und wann gehst am', 'Und wann gehst du am'), ('kein langweiliges Hobbys', 'kein langweiliges Hobby'), ('den Coen Brothers, das sie', 'den Coen Brothers, dass sie'), ('einmal in Monat', 'einmal im Monat'), ('zu mittag?', 'zu Mittag?'), ('zuviel', 'zu viel'), ('in Grünbelt', 'im Greenbelt'), ('Oh, ja. ich stehe', 'Oh, ja. Ich stehe'), ('E- Bay', 'eBay'), ('Neun, eins, zwei, eins, fünf, sechs, sechs.', '…'), ('Die Vorwahl ist 512, und meine Nummer ist vier vier eins zwei null vier neun.', 'Die Vorwahl ist …'), ('Also auf Deutsch würde man wohl sagen vier einundvierzig, zwanzig neunundvierzig.', ''), ('John Steinbeck, East of Eden (Jenseits von Eden) und', 'John Steinbeck, East of Eden, Jenseits von Eden, und'), ('schon....insofern', 'schon... insofern'), ('Lubbock Texas', 'Lubbock, Texas'), ('Austin Texas', 'Austin, Texas'), ('Austin, Austin, Texas', 'Austin, Austin, Texas'), ('heissen Sie', 'heißen Sie'), ('Ich heisse', 'Ich heiße'), ('theoretisch--gibt', 'theoretisch – gibt'), ('gern…Ich', 'gern… Ich')]
EKLE={'das','Ich','ich','sie','Geburtstag','schaffen','Es','nach','ist'}
SIL={'[...und der Welt]','[Sound of Music.]'}
def temiz(t):
    t=html.unescape(t).replace('`ne',"'ne").replace('‘',"'").replace('’',"'").replace('meistestens','meistens').replace('Frühstuck','Frühstück').replace('letzen ','letzten ').replace('schaue\'','schaue').replace("gucke'","gucke")
    for s in SIL:t=t.replace(s,'')
    t=re.sub(r'\[([^\]]*)\]',lambda m:m[1] if m[1].strip('. ') in EKLE else '',t)
    t=t.replace('(her)um','herum').replace('(nach)','').replace("‘ivory' ",'').replace("eine Reise?)","eine Reise?").replace('gemacht haben? Oder eine der schönsten?)','gemacht haben? Oder eine der schönsten?').replace('1.  und das 2.','1. und das 2.')
    t=re.sub(r'\(?\d{3,4}\)?(?:[- ]\d{2,4}){2,}','…',t)
    for a,b in DUZ:t=t.replace(a,b)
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
    # sıkışan boşluk: komşu eşleşmeleri bırak, yer açılana dek
    for _ in range(4000):
        kn=[(-1,(0,0))]+[(i,t) for i,t in enumerate(T) if t]+[(len(T),(dur,dur))];s=0
        for (i,t),(j,u) in zip(kn,kn[1:]):
            if j-i>1 and u[0]-t[1]<.17*(j-i-1):
                if i>=0:T[i]=None;s=1
                if j<len(T):T[j]=None;s=1
                if s:break
        if not s:break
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
def eniyi(S,R):return max(((hizala(S,r['w'],r['dur']),r) for r in R),key=lambda q:q[0][1])
KN={1:'Kennenlernen',2:'Studium',3:'Alltag und Essen',4:'Freizeit',5:'Familie und Feste',6:'Reisen',7:'Gesundheit',8:'Beziehungen und Zukunft',9:'Politik',10:'Kultur'}
if __name__=='__main__':
    O={}
    for f in sys.argv[1:]:
        for k,r in json.load(open(f)).items():
            if isinstance(r,list):r={'dur':r[0],'w':r[1]}
            if 'w' in r:O.setdefault(k,[]).append(r)
    G=[(7100000030000,'Deutsch im Blick 1: Kennenlernen',1,[1]),(7100000031000,'Deutsch im Blick 2: Alltag, Freizeit, Familie',2,[2,3,4,5]),(7100000032000,'Deutsch im Blick 3: Reisen, Leben, Kultur',3,[6,7,8,9,10])]
    C=[];low=[]
    for cid,n,lv,ks in G:
        les=[]
        for x in P:
            if x['k'] not in ks or x['f'] not in O:continue
            S=[s for _,t in x['de'] for s in bol(temiz(t)) if nz(s)];(ts,ok),en=eniyi(S,O[x['f']])
            if ok<.75:low.append((x['f'],round(ok,2)))
            i=[y['f'] for y in P].index(x['f'])+1
            su=html.unescape(x['su']).replace('Mein Lieblings','Mein Lieblings')
            les.append({'lqid':cid+i,'n':f"{x['who']}: {su}",'lvl':lv,'tags':[KN[x['k']]],'sents':[[s] for s in S],'ts':ts,'yt':f"https://media.la.utexas.edu/dib/video/{x['f']}.mp4",'dur':round(en['dur'])})
        if les:C.append({'l':'de','n':n,'lqid':cid,'lvl':lv,'cat':'Temel Kurslar','cover':'','desc':'Almanlarla kısa, gerçek sohbetler. Kaynak: Deutsch im Blick, COERLL, The University of Texas at Austin (CC BY 4.0).','src':'lexora','lessons':les})
        print(n,len(les))
    b=json.dumps({'kind':'kelime-dersleri','v':2,'from':'lexora','at':int(time.time()*1000),'courses':C},ensure_ascii=False,separators=(',',':')).encode();open('lexora-video-almanca-imblick-01.json','wb').write(b);print(len(b),hashlib.sha256(b).hexdigest(),'düşük eşleşme',low)
    for c in C:
        for l in c['lessons'][:2]:
            print('##',l['n']);[print(t,s[0]) for t,s in zip(l['ts'],l['sents'])]
    al=[s[0] for c in C for l in c['lessons'] for s in l['sents']];print(len(al),[s for s in al if re.search(r'[\[\]()]|\d{4,}',s)][:20],max(len(s.split()) for s in al))
