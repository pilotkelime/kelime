#!/usr/bin/env python3
"""Toplu anlam denetimi: bulguları cevap dosyasına çevirir ve denetler.
Kullanım: kur.py <parça.json.gz> <ilk> <son> <bulgular.txt> <çıktı klasörü> [b]
Sondaki b: İKİNCİ BAKIŞ; yalnız bulgular yazılır (seen boş), dosya adı -b ile biter.
Bulgular (satır başına bir bulgu; sorunsuz satır YAZILMAZ):
  12 tr: şal, boyun atkısı / bez      → bütün anlamlar, eski sırayla, ' / ' ile (sayı aynı kalmalı)
  12 en: shawl, scarf / cloth         → aynı kural
  15 + çalıştırmak, işletmek          → eksik yaygın anlam (en çok 3 satır)
  20 ? 2. anlam cümlesine uymuyor: …  → tek satırda düzelmeyen sorun, sıra yanlışlığı (en çok 220 harf)"""
import sys,json,gzip,re,os
p,a,z,bf,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4],sys.argv[5];B=sys.argv[6:7]==['b']
b=open(p,'rb').read();j=json.loads(gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b);R=j['rows'];z=min(z,len(R));err=[]
split=lambda s:[x.strip() for x in re.split(r'\s+/\s+|\n',s) if x.strip()]
fix,add,note={},{},{}
for n,l in enumerate(open(bf,encoding='utf8'),1):
    l=l.strip()
    if not l:continue
    m=re.match(r'(\d+)\s*(tr:|en:|\+|\?)\s*(.+)$',l)
    if not m:err.append(f'{n}. satır okunamadı: {l[:80]}');continue
    i,t,v=int(m[1]),m[2],m[3].strip()
    if not a<=i<=z:err.append(f'{n}. satır: {i} bu aralıkta değil');continue
    r=R[i-1];k,tv,w=r[0],r[1],r[2]
    if re.search(r'[<>{}]',v):err.append(f'{i} ({w}): < > {{ }} yazılamaz');continue
    if t in('tr:','en:'):
        S,o=split(v),split(re.sub(r'(?m)^\s*\d+[.)]\s*','',r[4]))
        if len(S)!=len(o):err.append(f'{i} ({w}): {t} {len(S)} anlam, kartta {len(o)}');continue
        if any(len(x)>120 for x in S):err.append(f'{i} ({w}): çok uzun');continue
        if t=='en:' and k[:2]=='en' and any(w.lower()==y.strip().lower() for x in S for y in x.split(',')):err.append(f'{i} ({w}): en kelimenin kendisi');continue
        fix.setdefault(i,{'key':k,'trev':tv})[t[:2]]=S
    elif t=='+':add.setdefault(i,{'key':k,'trev':tv,'t':[]})['t'].append(v)
    else:note[i]={'key':k,'trev':tv,'t':v[:220]}
for i in add:
    if len(add[i]['t'])>3:err.append(f'{i}: 3ten çok eksik anlam')
    if i in fix:note[i]={'key':add[i]['key'],'trev':add[i]['trev'],'t':'yaygın anlam eksik: '+'; '.join(add[i]['t'])+' | karşılık: '+'; '.join(f"{q} → {' / '.join(fix[i][q])}" for q in('tr','en') if q in fix[i])}
for i in list(note):
    if i in add:add.pop(i)
    if i in fix:fix.pop(i)
if err:print('\n'.join(err));print(f'{len(err)} hata');sys.exit(1)
o={'format':'lexora-audit-v1','batch':j['batch'],'part':j['part'],'from':a,'to':z,'seen':[] if B else [[r[0],r[1]] for r in R[a-1:z]],'fix':list(fix.values()),'add':list(add.values()),'note':list(note.values())}
f=os.path.join(out,f"denetim-{j['batch']}-{j['part']}-{a:04d}{'-b' if B else ''}.json");open(f,'w',encoding='utf8').write(json.dumps(o,ensure_ascii=False,separators=(',',':')))
print(f"0 hata | {f} | satır {z-a+1} | düzeltme {len(fix)} | eksik anlam {len(add)} | not {len(note)}")
