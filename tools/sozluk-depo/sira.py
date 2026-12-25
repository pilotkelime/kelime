# Sıradaki paketi seçer. python3 sira.py <klasördeki dosya adları, satır satır metin dosyası>  → JSON {ad, l, tur, dilim, adaylar}
import re,sys,json,datetime,os
B=os.path.dirname(os.path.abspath(__file__))
# akış: (dil, tür, ad öneki, ağırlık, taban). Taban = 25.12.2026'da bitmiş dilim sayısı: klasörde yalnız yeni dosyalara bakmak yeter
A=[('en','kelime','1',2,66),('de','kelime','1',2,200),('ru','kelime','1',2,100),('ru','obek','2',1,0),('en','obek','2',1,30),('de','obek','2',1,15)]
names=open(sys.argv[1],encoding='utf8').read().split(); best=None
for l,t,p,w,b0 in A:
    ks=[int(m.group(1)) for n in names for m in[re.fullmatch(r'lexora-sozluk-'+l+r'-\d{8}-'+p+r'(\d{3})\.json',n)] if m]
    k=max(ks+[b0])+1; q=[x.rstrip('\n') for x in open(f"{B}/kuyruk-{l}{'-obek' if t=='obek' else ''}.tsv",encoding='utf8')][(k-1)*100:k*100]
    if q and (best is None or (k-1-b0)/w<best[0]): best=((k-1-b0)/w,l,t,p,k,q)
if not best: print(json.dumps({'bitti':True})); sys.exit()
_,l,t,p,k,q=best; at=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3)))
print(json.dumps({'ad':f"lexora-sozluk-{l}-{at:%Y%m%d}-{p}{k:03d}.json",'l':l,'tur':t,'dilim':k,'adaylar':q},ensure_ascii=False,indent=0))
