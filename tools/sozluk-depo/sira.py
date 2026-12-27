# Sıradaki paketi seçer. python3 sira.py <klasördeki dosya adları, satır satır metin dosyası>  → JSON {ad, l, tur, dilim, adaylar}
import re,sys,json,datetime,os
B=os.path.dirname(os.path.abspath(__file__))
# akış: (dil, tür, ad öneki, ağırlık, taban). Taban = 25.12.2026'da bitmiş dilim sayısı: klasörde yalnız yeni dosyalara bakmak yeter
A=[('en','kelime','1',2,66),('de','kelime','1',2,200),('es','kelime','1',2,0),('ru','kelime','1',2,100),('ru','obek','2',1,0),('en','obek','2',1,30),('de','obek','2',1,15)]
# DİL PAYI (Pilot 27.12.2026): önce payına göre en geride kalan dil, sonra o dilin akışı seçilir; bir akış ya da dil bitince payı ötekilere kalır.
# A'daki ağırlık yalnız aynı dilin kelime ve öbek akışını dengeler, dil payını değiştirmez.
PAY={'en':40,'de':40,'es':15,'ru':5}
names=open(sys.argv[1],encoding='utf8').read().split(); dil={}; aday=[]
for l,t,p,w,b0 in A:
    ks=[int(m.group(1)) for n in names for m in[re.fullmatch(r'lexora-sozluk-'+l+r'-\d{8}-'+p+r'(\d{3})\.json',n)] if m]
    k=max(ks+[b0])+1; dil[l]=dil.get(l,0)+k-1-b0; q=[x.rstrip('\n') for x in open(f"{B}/kuyruk-{l}{'-obek' if t=='obek' else ''}.tsv",encoding='utf8')][(k-1)*100:k*100]
    if q: aday.append(((k-1-b0)/w,l,t,p,k,q))
if not aday: print(json.dumps({'bitti':True})); sys.exit()
_,l,t,p,k,q=min(aday,key=lambda x:(dil[x[1]]/PAY[x[1]],x[0])); at=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3)))
print(json.dumps({'ad':f"lexora-sozluk-{l}-{at:%Y%m%d}-{p}{k:03d}.json",'l':l,'tur':t,'dilim':k,'adaylar':q},ensure_ascii=False,indent=0))
