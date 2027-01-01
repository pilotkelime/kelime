# Doğrulanmış KULLANICI DÜZELTMESİ paketleri (kılavuz S10). "Metin tamamlama Lexora" görevi kullanır.
# python3 kullanici.py <depodaki dosya adları, satır satır metin> <çıktı klasörü> <cevap.json> [cevap.json …]
#   cevap = "Metni Tamamlananlar"a yüklenen lexora-claude-fix-v1 dosyası; içinden yalnız "depo": true yazan kartlar alınır.
#   Her dil için lexora-sozluk-<dil>-<YYYYAAGG>-4NNN.json üretir (4 = düzeltme; NNN o dildeki en büyük numara + 1).
#   Kartta "from", "drop", "lemma" kalmaz: depo kartı kişisel bilgi taşımaz. Kısa cümle gibi denetçi hatalarını paketin İÇİNDE düzelt, sonra denetle.py'yi yeniden çalıştır; 0 hata olmadan yükleme.
import sys,re,json,os,subprocess,datetime
B=os.path.dirname(os.path.abspath(__file__)); K=('pos','cefr','freq','yds','category','hint','forms','bolundu'); S=('tr','en','sentence','sentence_tr','def','image_prompt')
def kart(c): return {**{k:c[k] for k in K if c.get(k) not in(None,'')},'senses':[{k:s[k] for k in S if s.get(k) not in(None,'')} for s in c['senses']]}
def main(adlar,out,*cevap):
    names=open(adlar,encoding='utf8').read().split(); os.makedirs(out,exist_ok=True); L={}
    for f in cevap:
        for x in json.load(open(f,encoding='utf8')).get('cards',[]):
            if x.get('depo') is not True: continue
            l,w=x['key'].split(':',1); w=(x['card'].get('lemma') or w).strip()
            if '#' in w or l not in('en','de','ru','el','es'): continue
            L.setdefault(l,{})[w]={'w':w,'card':kart(x['card'])}
    if not L: print('depoya gidecek düzeltme yok'); return
    at=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3))); kotu=0
    for l,C in sorted(L.items()):
        n=max([int(m.group(1)) for a in names for m in[re.fullmatch(r'lexora-sozluk-'+l+r'-\d{8}-4(\d{3})\.json',a)] if m]+[0])+1
        p=f'{out}/lexora-sozluk-{l}-{at:%Y%m%d}-4{n:03d}.json'
        json.dump({'format':'lexora-sozluk-depo-v1','l':l,'at':f'{at:%Y-%m-%d}','cards':list(C.values()),'forms':[]},open(p,'w',encoding='utf8'),ensure_ascii=False,indent=1)
        r=subprocess.run([sys.executable,f'{B}/denetle.py',p],capture_output=True,text=True); print(p); print(r.stdout.strip()); kotu|=r.returncode
    sys.exit(1 if kotu else 0)
if __name__=='__main__': main(*sys.argv[1:])
