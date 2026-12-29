# Oliver Twist ve LEP depo paketlerini kurar (resmî metin + kelime zamanları). Geçici araç (29.12.2026).
# Kullanım: yap.py <whisper çıktı klasörü> <çıktı klasörü>
import json,re,sys,os,time,hashlib,difflib,html,collections
D=os.path.dirname(os.path.abspath(__file__))
def words(w):
    o=[]
    for t,a,b in w:
        if re.search(r'[♪\[\]�]',t) or not t.strip(): continue
        if o and not t.startswith(' '): o[-1][0]+=t;o[-1][2]=b;continue
        o.append([t.strip(),a,b])
    for n in range(1,8):
        r=[];i=0
        while i<len(o):
            k=1;key=[x[0].lower() for x in o[i:i+n]]
            while len(key)==n and [x[0].lower() for x in o[i+k*n:i+(k+1)*n]]==key:k+=1
            if k>2: r+=o[i:i+n];i+=k*n
            else: r.append(o[i]);i+=1
        o=r
    return o
WD,OUT=sys.argv[1],sys.argv[2];os.makedirs(OUT,exist_ok=True)
J=json.load(open(os.path.join(D,'isler.json')));IT={x['id']:x for x in J['items']}
nz=lambda w:re.sub(r"[^a-z0-9]",'',w.lower().replace('’',"'"))
AB=r'\b(Mr|Mrs|Ms|Dr|St|Mt|Jr|Sr|vs|etc|e\.g|i\.e|No|Esq)\.$'
def bol(t):
    o=[];c=''
    for p in re.split(r'(?<=[.!?…])(?:["”’)\]]*)\s+(?=["“‘(\[]?[A-Z0-9])',t):
        c=(c+' '+p).strip()
        if re.search(AB,c) or (len(c.split())<2 and not re.search(r'[?!.]["”’]?$',c)):continue
        o.append(c);c=''
    if c:o.append(c)
    r=[]
    for s in o:
        while len(s.split())>40:
            w=s.split();ks=[i for i in range(8,len(w)-6) if re.search(r'[,;:]["”’]?$',w[i])]
            if not ks:break
            k=min(ks,key=lambda i:(0 if w[i].endswith((';',':')) else 1,abs(i-min(24,len(w)//2))));r.append(' '.join(w[:k+1]));s=' '.join(w[k+1:])
        w=s.split()
        while len(w)>60:r.append(' '.join(w[:40]));w=w[40:]
        r.append(' '.join(w))
    return [s for s in r if nz(s)]
def capala(S,w):
    W=[x for x in words(w) if nz(x[0])];a=[];own=[]
    for i,s in enumerate(S):
        for y in s.split():
            if nz(y):a.append(nz(y));own.append(i)
    T=[None]*len(a);B=[nz(x[0]) for x in W]
    # 1) kaba çapa: bütün metin x bütün ses (autojunk hızlı), 4+ kelimelik eşleşmeler; 2) çapalar arası ince hizalama
    an=[g for g in difflib.SequenceMatcher(None,a,B,autojunk=True).get_matching_blocks() if g.size>=4]
    pa=pb=0
    for g in an+[None]:
        ga,gb=(g.a,g.b) if g else (len(a),len(B))
        if ga-pa>0 and gb-pb>0 and ga-pa<20000 and gb-pb<30000:
            for h in difflib.SequenceMatcher(None,a[pa:ga],B[pb:gb],autojunk=False).get_matching_blocks():
                for k in range(h.size):T[pa+h.a+k]=(W[pb+h.b+k][1],W[pb+h.b+k][2])
        if g:
            for k in range(g.size):T[g.a+k]=(W[g.b+k][1],W[g.b+k][2])
            pa,pb=g.a+g.size,g.b+g.size
    # baştaki ve sondaki eşleşmesiz bölüm (çalışma kâğıdı, kelime listesi) atılır
    M=[i for i,t in enumerate(T) if t];keep=set(range(len(S)))
    if M:
        ok_=[1 if t else 0 for t in T];c=[0]
        for v in ok_:c.append(c[-1]+v)
        de=lambda i:c[min(len(T),i+60)]-c[i]>=36
        f=next((i for i in M if de(i)),M[0]);l=next((i for i in reversed(M) if c[i+1]-c[max(0,i-59)]>=36),M[-1])
        lo,hi=own[f],own[l];keep={i for i in range(len(S)) if lo<=i<=hi}
    return a,own,T,keep,W
def hizala(S,w,dur):
    a,own,T,keep,W=capala(S,w)
    S2=[S[i] for i in sorted(keep)]
    if len(S2)!=len(S):return hizala(S2,w,dur)
    ok=sum(t is not None for t in T)/max(1,len(T))
    for _ in range(60):
        kn=[(-1,(0,0))]+[(i,t) for i,t in enumerate(T) if t]+[(len(T),(dur,dur))];s=0
        for (i,t),(j,u) in zip(kn,kn[1:]):
            if j-i>1 and u[0]-t[1]<.12*(j-i-1) or u[0]<t[1]-.01:
                if i>=0 and T[i]:T[i]=None;s+=1
                if j<len(T) and T[j]:T[j]=None;s+=1
        if not s:break
    kn=[(-1,(0,W[0][1] if W else 0))]+[(i,t) for i,t in enumerate(T) if t]+[(len(T),(dur,dur))]
    for (i,t),(j,u) in zip(kn,kn[1:]):
        for k in range(i+1,j):
            q=(u[0]-t[1])/(j-i-1);T[k]=(t[1]+q*(k-i-1),t[1]+q*(k-i))
    ts=[];G={}
    for k,i in enumerate(own):G.setdefault(i,[]).append(T[k])
    for i in range(len(S)):
        z=G.get(i)
        ts.append([z[0][0],z[-1][1]] if z else [ts[-1][1] if ts else 0]*2)
    for i in range(1,len(ts)):ts[i][0]=max(ts[i][0],ts[i-1][0]+.05)
    return [[round(x,2),round(max(y,x+.4),2)] for x,y in ts],ok,len(a)/max(1,len(W)),S
def para(lines):
    P=[];c=[]
    for l in lines:
        l=l.strip()
        if not l:
            if c:P.append(c);c=[]
            continue
        c.append(l)
    if c:P.append(c)
    o=[]
    for p in P:
        t=''
        for l in p:t=(t[:-1]+l) if t.endswith('-') and re.match(r'[a-z]',l) else (t+' '+l).strip()
        o.append(re.sub(r'\s+',' ',t))
    return o
EMO=re.compile('[\U0001F000-\U0001FFFF\u2600-\u27BF\u2B00-\u2BFF\uFE0F\u200B\u200D\u20E3\u2190-\u21FF\u2300-\u23FF]')
rep=[]
def ders(id,S,lqid,n,lvl,extra):
    p=os.path.join(WD,id+'.json')
    if not os.path.exists(p):rep.append((id,'ses yok'));return None
    R=json.load(open(p));ts,ok,oran,S=hizala(S,R['w'],R['dur'])
    if not ((ok>=.6 and .35<oran<1.6) or (ok>=.85 and .15<=oran<1.6)):rep.append((id,n[:50],round(ok,2),round(oran,2),'alınmadı'));return None
    rep.append((id,n[:50],round(ok,2),round(oran,2)))
    return {'lqid':lqid,'n':n,'lvl':lvl,'tags':[],'sents':[[s] for s in S],'ts':ts,'au':IT[id]['au'],'dur':round(R['dur']),**extra}
def paket(ad,C):
    b=json.dumps({'kind':'kelime-dersleri','v':2,'from':'lexora','at':int(time.time()*1000),'courses':C},ensure_ascii=False,separators=(',',':')).encode()
    open(os.path.join(OUT,ad),'wb').write(b);print(ad,len(b),hashlib.sha256(b).hexdigest(),[(c['n'],len(c['lessons'])) for c in C])
# --- Oliver Twist
G=open(os.path.join(D,'ham','pg730.txt'),encoding='utf8').read().replace('\r','')
G=G[G.index('*** START'):G.index('*** END')];G=G.replace('_','')
ix=[m.start() for m in re.finditer(r'(?m)^ *CHAPTER [IVXL]+\.\s*$',G)];assert len(ix)==53,len(ix)
rom=lambda s:sum({'I':1,'V':5,'X':10,'L':50}[c]*(-1 if i+1<len(s) and {'I':1,'V':5,'X':10,'L':50}[c]<{'I':1,'V':5,'X':10,'L':50}[s[i+1]] else 1) for i,c in enumerate(s))
OL=[];OB=7100000035000;cov='https://www.gutenberg.org/cache/epub/730/pg730.cover.medium.jpg'
for j,s0 in enumerate(ix):
    blk=G[s0:ix[j+1] if j+1<len(ix) else len(G)].split('\n');hd=blk[0].strip();k=1;tl=[]
    while k<len(blk) and not blk[k].strip():k+=1
    while k<len(blk) and blk[k].strip():tl.append(blk[k].strip());k+=1
    title=' '.join(tl).rstrip('.');no=rom(hd.split()[1].rstrip('.'))
    tit=title[:1]+title[1:].lower();tit=re.sub(r'\b(oliver|twist|noah|nancy|fagin|mr|mrs|bumble|sikes|monks|brownlow|grimwig|maylie|rose|losberne|fang|sowerberry|claypole|dawkins|bates|corney|london|jew|chertsey|giles|brittles|harry|charlotte|dick|toby|crackit|barney|bill|dodger|leeford|agnes)\b',lambda m:m[1].capitalize(),tit)
    body=[x for x in para(blk[k:]) if x.strip()]
    S=bol('Chapter %d. %s.'%(no,tit))+[s for p in body for s in bol(p)]
    L=ders('ot%02d'%no,S,OB+no,'Chapter %d: %s'%(no,tit),6,{'cover':cov})
    if L:OL.append(L)
OC={'l':'en','n':'Oliver Twist - Charles Dickens','lqid':OB,'lvl':6,'cat':'Kitaplar','cover':cov,'desc':"Charles Dickens'ın romanı, 53 bölüm, sesli. Metin: Project Gutenberg; ses: LibriVox, Peter John Keeble (kamu malı).",'src':'lexora','lessons':OL}
paket('lexora-kitap-oliver-twist-01.json',[OC])
# --- LEP
CH=open(os.path.join(D,'ham','lep','rss.xml'),encoding='utf8').read()
m=re.search(r'<itunes:image href="([^"]+)"',CH);LCOV=m[1] if m else ''
gr=collections.OrderedDict([('2026',(7100000034000,"Luke's English Podcast 2026")),('2025',(7100000036000,"Luke's English Podcast 2025")),('eski',(7100000037000,"Luke's English Podcast 2023-2024"))])
by={k:[] for k in gr}
LE=[x for x in J['items'] if x['id'].startswith('lep')]
for x in sorted(LE,key=lambda x:int(x['id'][3:]),reverse=True):
    tx=open(os.path.join(D,'ham','lep','txt',x['id']+'.txt'),encoding='utf8').read().replace('\f','\n')
    ln=[l.rstrip() for l in tx.split('\n')];cnt=collections.Counter(l.strip() for l in ln if l.strip())
    ln=[l for l in ln if not re.fullmatch(r'\s*\d{1,3}\s*',l) and not (cnt[l.strip()]>=3 and len(l.strip())<140) and not re.search(r'teacherluke\.co\.uk\s*$',l.strip()) and not (len(l.strip())<90 and re.search(r'(?i)episode\s+transcript|^transcript$',l.strip())) and not (l.strip() and ln and l.strip()==next((q.strip() for q in ln if q.strip()),''))]
    nt=re.sub(r'[^a-z0-9]','',html.unescape(x['t']).lower());ln=[l for l in ln if not (len(re.sub(r'[^a-z0-9]','',l.lower()))>10 and re.sub(r'[^a-z0-9]','',l.lower()) in nt)]
    S=[s for p in para(ln) for s in bol(p)]
    t=html.unescape(EMO.sub('',x['t'])).strip();t=re.sub(r'\s+',' ',t)
    mm=re.search(r'\[(\d{3,4})\]',t) or re.match(r'(\d{3,4})\.\s',t)
    if mm:t=mm[1]+'. '+re.sub(r'\s+',' ',(t[:mm.start()]+t[mm.end():]).replace(mm[1]+'. ','')).strip(' -|/')
    y=re.search(r'\b(20\d\d)\b',x['date']);yy=y[1] if y and y[1] in ('2025','2026') else 'eski'
    by[yy].append((x,S,t))
LC=[]
for k,(base,nm) in gr.items():
    les=[]
    for i,(x,S,t) in enumerate(sorted(by[k],key=lambda q:int(q[0]['id'][3:]),reverse=True)):
        L=ders(x['id'],S,base+len(les)+1,t,5,{'cover':x.get('img') or LCOV})
        if L:les.append(L)
    yil={'2026':'2026','2025':'2025','eski':'2023-2024'}[k]
    if les:LC.append({'l':'en','n':nm,'lqid':base,'lvl':5,'cat':'Podcast','cover':LCOV,'desc':"Luke Thompson'ın İngilizce öğrenenler için podcast'i, %s bölümleri. Ses ve döküm: teacherluke.co.uk (resmî, ücretsiz yayın)."%yil,'src':'lexora','lessons':les})
paket('lexora-podcast-lep-01.json',LC)
json.dump(rep,open(os.path.join(OUT,'rapor.json'),'w'),ensure_ascii=False,indent=0)
print('alınmayan',[r for r in rep if r[-1] in('alınmadı','ses yok')])
