#!/usr/bin/env python3
# Drive'a yüklenmiş yeni ders paketini kataloğa ekler; öteki kurslara dokunmaz.
# Kullanım: depo-katalog-ekle.py eski-katalog.json paket.json <paketin Drive kimliği> yeni-katalog.json
import sys,json,time,hashlib
kat,pak,pid,out=sys.argv[1:5];K=json.load(open(kat,encoding='utf8'));b=open(pak,'rb').read();n0=len(K['courses'])
i=b.index(b'"courses":[')+11;s=b.decode('utf8');dec=json.JSONDecoder();o=i;add=0
while b[o:o+1]!=b']':
    if b[o:o+1]==b',': o+=1
    C,ln=dec.raw_decode(b[o:].decode('utf8'));z=len(b[o:].decode('utf8')[:ln].encode());k=f"{C['l']}:{C['lqid']}";L=C['lessons']
    assert json.loads(b[o:o+z])['lqid']==C['lqid']
    K['courses']=[c for c in K['courses'] if c['k']!=k]
    K['courses'].append({'k':k,'l':C['l'],'n':C['n'][:140],'lqid':C['lqid'],'lvl':C.get('lvl') or 0,'cat':C.get('cat') or 'Diğer','cover':C.get('cover',''),'desc':C.get('desc','')[:160],'nl':len(L),'na':sum(1 for x in L if x.get('au') or x.get('yt')),'lk':0,'p':pid,'o':o,'z':z,'les':[[x['lqid'],x['n'][:90],round(x.get('dur') or 0),2 if x.get('yt') else 1 if x.get('au') else 0] for x in L]});add+=1;o+=z
K['at']=int(time.time()*1000);d=json.dumps(K,ensure_ascii=False,separators=(',',':')).encode();open(out,'wb').write(d)
print('eklenen',add,'| kurs',n0,'→',len(K['courses']),'|',len(d),hashlib.sha256(d).hexdigest())
