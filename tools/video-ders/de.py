import json,re,time,hashlib
if 1: D=json.load(open('de0.json'))['de'];F={}
for i,w in enumerate(open('/home/claude/kelime/freq-de.txt',encoding='utf8')): F.setdefault(w.split()[0].lower() if w.split() else '',i)
def tm(s): h,m,x=s.replace(',','.').split(':');return int(h)*3600+int(m)*60+float(x)
def cues(s):
    o=[]
    for b in re.split(r'\n\s*\n',s.replace('\r','').strip()):
        m=re.search(r'([\d:]+[,.]\d+)\s*-->\s*([\d:]+[,.]\d+)[^\n]*\n(.*)',b,re.S)
        if m:
            t=re.sub(r'\s+',' ',re.sub(r'\[[^\]]*(?:[Mm]usik|…)[^\]]*\]|<[^>]+>|\{[^}]*\}|\[\[|\]\]','',m[3])).strip()
            if t:o.append([tm(m[1]),tm(m[2]),t])
    return o
def sents(cs):
    out=[];cur=None
    for a,b,t in cs:
        if cur and a-cur[1]>4: out.append(cur);cur=None
        cur=[cur[0],b,(cur[2]+' '+t)] if cur else [a,b,t]
        if re.search(r'[.!?…]["“”»«)]*$',t) and not re.search(r'\b(ca|Dr|St|bzw|Chr|\d{1,2})\.$',t) or len(cur[2].split())>32: out.append(cur);cur=None
    if cur: out.append(cur)
    # tek altyazıda iki cümle: süreyi harfe göre böl
    r=[]
    for a,b,t in out:
        p=re.split(r'(?<=[a-zäöüß)“"][.!?])\s+(?=[A-ZÄÖÜ„"])',t);n=sum(map(len,p));x=a
        for q in p: e=x+(b-a)*len(q)/n;r.append([round(x,2),round(e,2),q]);x=e
    return r
def tit(n):
    n=re.sub(r'\.(webm|ogv)$','',n);n=re.sub(r'\s*\((CC|ZDF|Terra)[^)]*\)?','',n,flags=re.I);n=re.sub(r'\s*(CC BY 4\.0|Terra X( plus)?|720p.*)','',n);return n.strip(' –-(')
T={'hayvan':('Terra X: Tiere und Pflanzen','Bilim ve Teknoloji','Hayvanlar ve bitkiler üzerine kısa belgesel videolar.'),'doga':('Terra X: Erde, Wetter und Weltall','Bilim ve Teknoloji','Dünya, hava ve uzay üzerine kısa belgesel videolar.'),'tarih':('Terra X: Geschichte und Alltag','Tarih ve Politika','Roma’dan Berlin’e tarih ve günlük hayat üzerine kısa belgesel videolar.'),'teknik':('Terra X: Technik, Mensch und Gesellschaft','Bilim ve Teknoloji','Teknik, insan ve toplum üzerine kısa belgesel videolar.')}
C=[];G={k:[] for k in ['kolay',*T]}
T={'kolay':('Terra X: Leichter Einstieg','Bilim ve Teknoloji','Serinin en kolay videoları: hayvanlar, doğa, şehirler ve günlük teknik.'),**T}
for x in D:
    s=sents(cues(x['srt']));w=[y.lower() for q in s for y in re.findall(r"[A-Za-zÄÖÜäöüß]+",q[2])]
    if len(s)<4 or x['d']<20: print('atlandı',x['n'],len(s));continue
    h=sum(F.get(y,99999)>4000 for y in w)/len(w)*100+len(w)/len(s)
    G['kolay' if h<36.5 else x['k']].append((h,tit(x['n']),s,x))
for ci,k in enumerate(G):
    n,cat,ds=T[k];L=sorted(G[k],key=lambda z:z[0]);les=[];cid=7100000010000+ci*1000;lv=3 if k=='kolay' else 4
    for i,(h,t,s,x) in enumerate(L,1):
        les.append({'lqid':cid+i,'n':t,'lvl':lv,'tags':['Terra X'],'sents':[[q[2]] for q in s],'ts':[[q[0],q[1]] for q in s],'yt':x['v'].split('?')[0].replace("'",'%27'),'dur':round(x['d']),'cover':x['th'].split('?')[0]})
    lic=sorted({z[3]['lic'] for z in L});print(n,len(les),lic,les[0]['yt'])
    C.append({'l':'de','n':n,'lqid':cid,'lvl':lv,'cat':cat,'cover':les[0]['cover'],'desc':ds+' Kaynak: ZDF/Terra X, Wikimedia Commons ('+', '.join(lic)+').','src':'lexora','lessons':les})
b=json.dumps({'kind':'kelime-dersleri','v':2,'from':'lexora','at':int(time.time()*1000),'courses':C},ensure_ascii=False,separators=(',',':')).encode();open('lexora-video-almanca-terrax-01.json','wb').write(b);print(len(b),hashlib.sha256(b).hexdigest())
for c in C: print(c['n'],[z['n'] for z in c['lessons']]);
for q in C[0]['lessons'][0]['sents'][:12]: print(q)
bad=[(z['n'],q[0]) for c in C for z in c['lessons'] for q in z['sents'] if not re.search(r'[.!?…]["“”»«)]*$',q[0]) or len(q[0].split())>30];print(len(bad),bad[:25])
