#!/usr/bin/env python3
# Özgün (Lexora için yazılmış) kursu depo paketine çevirir. Girdi: "# Ders adı" başlıkları, altında "cümle | Türkçesi" satırları.
# Kullanım: depo-ozgun.py dersler.txt <dil> <kurs no> "<kurs adı>" <seviye 1-6> "<açıklama>" çıktı.json   (kurs no: 7100000000000 ve üstü, dersler kurs no + sıra)
import sys,json,time
src,l,no,name,lvl,desc,out=sys.argv[1:8];no=int(no);L=[]
for n,s in enumerate(open(src,encoding='utf8'),1):
    s=s.strip()
    if not s: continue
    if s.startswith('# '): L.append({'lqid':no+len(L)+1,'n':s[2:],'lvl':int(lvl),'tags':['Lexora özgün'],'sents':[]});continue
    p=[x.strip() for x in s.split(' | ')]
    if len(p)!=2 or not all(p): sys.exit(f'satır {n}: "cümle | Türkçesi" biçiminde değil')
    L[-1]['sents'].append(p)
C={'l':l,'n':name,'lqid':no,'lvl':int(lvl),'cat':'Temel Kurslar','desc':desc,'src':'lexora','lessons':L}
json.dump({'kind':'kelime-dersleri','v':2,'from':'lexora','at':int(time.time()*1000),'courses':[C]},open(out,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print(len(L),'ders',sum(len(x['sents']) for x in L),'cümle')
