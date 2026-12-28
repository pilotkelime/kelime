#!/usr/bin/env python3
"""Lexora resim kontrolü (kılavuz R33, R34, R39). Yalnız okur ve sayfa çizer; kararı resme bakan verir.
  resim.py sayfa <paket.apkg | resim-bak-*.zip> ... <çıktı klasörü>
      Her paketten 12'şer resimlik sayfalar (sayfa-NN.jpg) ve liste.json çizer. Her resmin altında: numara, [kelime], anlam, cümle.
      Çıktı "SORUN" satırları: boş resim, aynı resmin iki kartta olması, dik olmayan resim, etiketsiz kart.
      R40: fotoğraf gibi (fotogerçekçi) ya da 3B görüntü gibi resim HATALIDIR, bayraklanır; üslup farkı sayılmaz. Doğrusu elle çizilmiş, konturlu kitap illüstrasyonu.
  resim.py bayrak <çıktı klasörü> <hatali.txt> <bayrak-....json> [--son <createdTime>] [--geri <createdTime>]
      hatali.txt satırı: "numara | neden". Bayrak dosyasını yazar (hatalı yoksa items boş).
"""
import sys,json,re,zipfile,sqlite3,hashlib,io,os,tempfile,textwrap,html
def strip(x): return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',x))).strip()
def ac(p):
    z=zipfile.ZipFile(p);N=z.namelist()
    if 'liste.json' in N:
        return [dict(l=x['l'],k=x['k'],j=x['j'],name=x['name'],w=x['w'],tr=x['tr'],ex=strip(x['ex']),img=z.read(x['f']),tag='') for x in json.loads(z.read('liste.json'))['items']]
    raw=lambda n:z.read(n)
    if 'collection.anki21b' in N:
        import zstandard as Z
        d=lambda b:Z.ZstdDecompressor().stream_reader(io.BytesIO(b)).read()
        db=d(raw('collection.anki21b'));m=d(raw('media'));names=[];i=0
        def vi(b,i):
            r=s=0
            while 1:
                c=b[i];i+=1;r|=(c&127)<<s;s+=7
                if c<128:return r,i
        while i<len(m):
            t,i=vi(m,i);n,i=vi(m,i);e=m[i:i+n];i+=n;_,q=vi(e,0);n2,q=vi(e,q);names.append(e[q:q+n2].decode())
        media={n:str(i) for i,n in enumerate(names)};get=lambda n:(lambda b:d(b) if b[:4]==b'\x28\xb5\x2f\xfd' else b)(raw(n))
    else:
        db=raw('collection.anki21' if 'collection.anki21' in N else 'collection.anki2');media={v:k for k,v in json.loads(raw('media')).items()};get=raw
    f=tempfile.NamedTemporaryFile(delete=False);f.write(db);f.close();c=sqlite3.connect(f.name);out=[]
    try:
        M={str(k):[x['name'] for x in sorted(v['flds'],key=lambda x:x['ord'])] for k,v in json.loads(c.execute('select models from col').fetchone()[0] or '{}').items()}
    except Exception: M={}
    if not M:
        for a,b in c.execute('select ntid,name from fields order by ntid,ord'): M.setdefault(str(a),[]).append(b)
    for mid,fl,tags in c.execute('select mid,flds,tags from notes order by id'):
        F=dict(zip(M.get(str(mid),[]),fl.split('\x1f')));V=fl.split('\x1f');T=re.search(r'lxslot_\d+_[0-9a-z]{6}(?![0-9a-z])',tags)
        w=strip(re.split(r'<div',F.get('Kelime',V[0]))[0]);ex=strip(re.sub(r'<b>',' ',F.get('Cümle','') or ' '.join(V[2:3]))).split('🇹🇷')[0]
        tr=strip(F.get('Türkçe','') or F.get('Anlam',''))[:60]
        for n in re.findall(r'<img[^>]+src=["\']?([^"\'> ]+)',fl) or ['']:
            n=html.unescape(n);b=get(media[n]) if n in media else b''
            out.append(dict(w=w,tr=tr,ex=ex,img=b,tag=T[0] if T else '',sha=hashlib.sha256(b).hexdigest()))
    os.unlink(f.name);return out
def sayfa(ps,out):
    from PIL import Image,ImageDraw,ImageFont
    os.makedirs(out,exist_ok=True);F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',15);L=[];seen={}
    for p in ps:
        l='de' if re.search('almanca',os.path.basename(p),re.I) else 'ru' if re.search('rus',os.path.basename(p),re.I) else 'el' if re.search('yunan',os.path.basename(p),re.I) else 'es' if re.search('ispanyol',os.path.basename(p),re.I) else 'en'
        for x in ac(p): x.setdefault('l',l);x['paket']=os.path.basename(p);L.append(x)
    for i,x in enumerate(L,1):
        x['no']=i
        if not x['img']: print('SORUN',i,x['w'],'resim yok');continue
        h=hashlib.sha256(x['img']).hexdigest()
        if h in seen: print('SORUN',i,x['w'],'aynı resim:',seen[h])
        seen[h]=i
        if not x['tag'] and not x.get('name'): print('SORUN',i,x['w'],'etiket yok')
    W,H,T,C=300,400,104,4
    for a in range(0,len(L),12):
        G=L[a:a+12];S=Image.new('RGB',(C*W,-(-len(G)//C)*(H+T)),'white');d=ImageDraw.Draw(S)
        for q,x in enumerate(G):
            X,Y=q%C*W,q//C*(H+T)
            if x['img']:
                m=Image.open(io.BytesIO(x['img'])).convert('RGB');r=m.width/m.height/.75
                if not x.get('name') and not .85<r<1.18: print('SORUN',x['no'],x['w'],'boyut',m.size)
                m.thumbnail((W-6,H));S.paste(m,(X+3,Y))
            d.multiline_text((X+4,Y+H+2),'\n'.join(textwrap.wrap(f"{x['no']} [{x['w']}] {x['tr']} · {x['ex']}",35)[:5]),fill='black',font=F,spacing=2)
        S.save(f'{out}/sayfa-{a//12+1:02d}.jpg',quality=82)
    json.dump([{k:v for k,v in x.items() if k!='img'} for x in L],open(f'{out}/liste.json','w'),ensure_ascii=False)
    print(len(L),'resim',-(-len(L)//12),'sayfa')
def bayrak(out,bad,dst,o):
    L={x['no']:x for x in json.load(open(f'{out}/liste.json'))};I=[]
    for s in open(bad,encoding='utf8'):
        if not s.strip(): continue
        n,why=(s.split('|',1)+[''])[:2];x=L[int(n)]
        if x.get('name'): I.append(dict(l=x['l'],k=x['k'],j=x['j'],name=x['name'],w=x['w'],why=why.strip()))
        elif x['tag']: I.append(dict(l=x['l'],tag=x['tag'],sha=x['sha'],w=x['w'],why=why.strip()))
        else: print('ETİKETSİZ, bayrak konamaz:',x['no'],x['w'])
    json.dump(dict(format='lexora-flag-v1',items=I,bakilan=len(L),**o),open(dst,'w'),ensure_ascii=False);print(len(I),'bayrak',dst)
if __name__=='__main__':
    a=sys.argv[1:]
    if a[:1]==['sayfa']: sayfa(a[1:-1],a[-1])
    elif a[:1]==['bayrak']:
        o={}
        for f in('son','geri'):
            if '--'+f in a: i=a.index('--'+f);o[f]=a[i+1];del a[i:i+2]
        bayrak(*a[1:4],o)
    else: print(__doc__)
