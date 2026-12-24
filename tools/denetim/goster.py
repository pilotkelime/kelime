#!/usr/bin/env python3
"""Toplu anlam denetimi: bir parçanın satırlarını kısa biçimde gösterir. Kullanım: goster.py <denetim-x-NN.json.gz> <ilk> <son>
Satır sonundaki ⚑: makinenin şüphelendiği yer (en: tanım gibi, kelimenin kendisi ya da anlam sayısı tutmuyor). Yalnız ipucudur; karar okuyanındır."""
import sys,json,gzip,re
b=open(sys.argv[1],'rb').read();j=json.loads(gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b)
a,z=int(sys.argv[2]),int(sys.argv[3])
cut=lambda s,n:s if len(s)<=n else s[:n-1]+'…'
def flag(l,w,pos,tr,en):
    if re.search('proper',pos,re.I):return ''
    F=[];S=[x.strip() for x in re.split(r'\s+/\s+|\n',en) if x.strip()];n=len([x for x in re.split(r'\s+/\s+|\n',tr) if x.strip()])
    if not S:F.append('en boş')
    elif len(S)!=n:F.append(f'en {len(S)} anlam, tr {n}')
    for x in S:
        x=x.split(' · ')[0]
        if l=='en' and any(y.strip().lower()==w.lower() for y in x.split(',')):F.append('en kelimenin kendisi')
        if ' ' not in w and any(len(y.split())>3 for y in x.split(',')):F.append('en tanım gibi')
    return '  ⚑ '+', '.join(dict.fromkeys(F)) if F else ''
for i,r in enumerate(j['rows'][a-1:z],a):
    k,_,w,pos,tr,en,ex,extr=(list(r)+['']*8)[:8]
    print(f"{i}|{k[:2]}|{w}|{pos}|{tr}|{cut(en,90)}|{cut(ex,200)}|{cut(extr,170)}{flag(k[:2],w,pos,tr,en)}")
