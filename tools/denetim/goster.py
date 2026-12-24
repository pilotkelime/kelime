#!/usr/bin/env python3
"""Toplu anlam denetimi: bir parçanın satırlarını kısa biçimde gösterir. Kullanım: goster.py <denetim-x-NN.json.gz> <ilk> <son>"""
import sys,json,gzip
b=open(sys.argv[1],'rb').read();j=json.loads(gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b)
a,z=int(sys.argv[2]),int(sys.argv[3])
cut=lambda s,n:s if len(s)<=n else s[:n-1]+'…'
for i,r in enumerate(j['rows'][a-1:z],a):
    k,_,w,pos,tr,en,ex,extr=(list(r)+['']*8)[:8]
    print(f"{i}|{k[:2]}|{w}|{pos}|{tr}|{cut(en,90)}|{cut(ex,200)}|{cut(extr,170)}")
