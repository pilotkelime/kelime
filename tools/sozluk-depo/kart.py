# Depo kartını Gemini'ye yazdırma aracı (Pilot 25.12.2026). Sıra: bol → Gemini yazar → birlestir → ikinci Gemini denetler → Claude okur → paket → yükle.
#   python3 kart.py bol <sira.json> <klasör>      → k-01.txt… (küçük işler: uzun cevap aktarımda bozuluyor) ve isler.json. hazir-kart.json'da kartı olan aday yazdırılmaz.
#   python3 kart.py birlestir <klasör>            → k-NN.out.txt cevaplarını denetler; bozuk işleri "YENİDEN k-NN" diye listeler; sorun yoksa kartlar.json, kontrol.txt, r-01.txt… yazar
#   python3 kart.py paket <klasör> <çıktı klasörü> → duzelt.jsonl'i uygular, denetle.py'yi çalıştırır, paketi sira.py'nin adıyla yazar
#   duzelt.jsonl satırları: {"w":"presage","f":"hint","v":"…"} · {"w":"presage","s":2,"f":"en","v":"…"} (s: 1'den başlayan anlam) · {"w":"…","s":3,"sil":true} · {"w":"…","atla":"neden"}
import sys,json,re,os,subprocess,glob
B=os.path.dirname(os.path.abspath(__file__)); BOY={'en':7,'de':6,'ru':5,'es':6}; SINIR=7800
KA={'pos','cefr','freq','yds','category','hint','forms','senses'}; SA={'tr','en','def','sentence','sentence_tr','image_prompt'}
duz=lambda s:re.sub(r'  +',' ',s).strip() if isinstance(s,str) else s
def hazir():
    f=f'{B}/hazir-kart.json'; return json.load(open(f,encoding='utf8')) if os.path.exists(f) else {}
def goster(C):
    o=[]
    for x in C:
        c=x['card']; o.append(f"■ {x['w']} [{c.get('pos')} {c.get('cefr')} f{c.get('freq')} {'yds' if c.get('yds') else '-'} {c.get('category')}] {c.get('forms','')} | ipucu: {c.get('hint')}")
        for i,s in enumerate(c.get('senses',[]),1): o.append(f"  {i}. {s.get('tr')} | {s.get('en')} | {s.get('def')} | {s.get('sentence')} | {s.get('sentence_tr')}")
    return '\n'.join(o)+'\n'
def bol(sira,kl):
    J=json.load(open(sira,encoding='utf8'))
    if J.get('bitti'): print('bitti'); return
    os.makedirs(kl,exist_ok=True); H=hazir(); l=J['l']; A=[a for a in J['adaylar'] if a.strip()]; yeni=[a for a in A if f"{l}:{a.split(chr(9))[0]}" not in H]; I=[]
    for n,i in enumerate(range(0,len(yeni),BOY[l]),1):
        p=yeni[i:i+BOY[l]]; ad=f'k-{n:02d}'; I.append([ad,p]); open(f'{kl}/{ad}.txt','w',encoding='utf8').write(f"language: {l}\ntype: {'phrase' if J['tur']=='obek' else 'word'}\n"+'\n'.join(p)+'\n')
    json.dump({**J,'isler':I},open(f'{kl}/isler.json','w',encoding='utf8'),ensure_ascii=False); print(J['ad'],J['tur'],len(A),'aday',len(A)-len(yeni),'hazır',len(I),'iş')
# Çekimli biçim → kök (bicim-<dil>.tsv: biçim, kök, çevirisi). Kökü bu pakette olanlar pakete girer; uygulama tengo'ya dokununca tener kartını getirir.
def bicim(l,C):
    f=f'{B}/bicim-{l}.tsv'; W={w.lower() for w in C}
    return [r for r in (x.rstrip('\n').split('\t') for x in open(f,encoding='utf8')) if len(r)==3 and r[1] in W and r[0] not in W] if os.path.exists(f) else []
def birlestir(kl):
    J=json.load(open(f'{kl}/isler.json',encoding='utf8')); l=J['l']; H=hazir(); C=[];S=[];bad={}
    for a in J['adaylar']:
        h=H.get(f"{l}:{a.split(chr(9))[0]}")
        if h: (S if 'skip' in h else C).append(h)
    for ad,p in J['isler']:
        f=f'{kl}/{ad}.out.txt'
        if not os.path.exists(f): bad[ad]='cevap yok'; continue
        ham=open(f,encoding='utf-8-sig').read(); R=[r.strip() for r in ham.splitlines() if r.strip() and not r.startswith('```')]; T=[]
        try: T=[json.loads(r) for r in R]
        except Exception as e: bad[ad]=f'bozuk JSON ({e})'; continue
        if len(T)!=len(p): bad[ad]=f'{len(p)} aday, {len(T)} satır'; continue
        if len(ham.encode())>SINIR: bad[ad]=f'cevap {len(ham.encode())} bayt: aktarımda harf bozulmuş olabilir; işi ikiye bölüp yeniden yaptır (k-NNa, k-NNb)'; continue
        for x in T:
            if 'skip' in x: continue
            c=x.get('card') or {}; fz=(set(c)-KA)|set().union(*[set(s)-SA for s in c.get('senses',[])] or [set()])
            ek=(KA-{'forms'}-set(c))|set().union(*[SA-set(s) for s in c.get('senses',[])] or [set()])
            if set(x)!={'w','card'} or fz or ek: bad[ad]=f"{x.get('w')}: alan adı bozuk ya da eksik {sorted(fz|ek)}"
        if ad in bad: continue
        for x in T: (S if 'skip' in x else C).append(x)
    if bad:
        for k,v in bad.items(): print('YENİDEN',k,v)
        sys.exit(1)
    for x in C:
        if 'forms' in x['card'] and not x['card']['forms']: del x['card']['forms']
        for k in list(x['card']):
            if k!='senses': x['card'][k]=duz(x['card'][k])
        for s in x['card']['senses']:
            for k in s: s[k]=duz(s[k])
    gor=set(); D=[]
    for x in C:
        k=x['w'].lower()
        if k in gor: S.append({'skip':x['w'],'why':'aynı kelime iki kez'}); continue
        gor.add(k); D.append(x)
    json.dump({'kart':D,'atla':S},open(f'{kl}/kartlar.json','w',encoding='utf8'),ensure_ascii=False); open(f'{kl}/kontrol.txt','w',encoding='utf8').write(goster(D)+'\nATLANAN: '+' ; '.join(f"{x['skip']} ({x.get('why')})" for x in S)+'\n')
    for n,i in enumerate(range(0,len(D),20),1): open(f'{kl}/r-{n:02d}.txt','w',encoding='utf8').write(f'language: {l}\n'+'\n'.join(json.dumps(x,ensure_ascii=False) for x in D[i:i+20])+'\n')
    print(len(D),'kart',len(S),'atlanan', len(range(0,len(D),20)),'denetim işi (r-NN)'); paket(kl,kl,True)
def paket(kl,out,dene=False):
    J=json.load(open(f'{kl}/isler.json',encoding='utf8')); K=json.load(open(f'{kl}/kartlar.json',encoding='utf8')); C={x['w']:x for x in K['kart']}; S=[x['skip'] for x in K['atla']]; bad=[]; sil={}
    if os.path.exists(f'{kl}/duzelt.jsonl'):
        for r in open(f'{kl}/duzelt.jsonl',encoding='utf8'):
            if not r.strip(): continue
            d=json.loads(r); x=C.get(d['w'])
            if not x: bad.append('böyle kart yok: '+d['w']); continue
            if 'atla' in d: S.append(d['w']); del C[d['w']]; continue
            if 's' in d and not 1<=d['s']<=len(x['card']['senses']): bad.append(f"{d['w']}: {d['s']}. anlam yok"); continue
            if d.get('sil'): sil.setdefault(d['w'],set()).add(d['s']); continue
            if d['f'] not in (SA if 's' in d else KA): bad.append(f"{d['w']}: alan {d['f']}"); continue
            (x['card']['senses'][d['s']-1] if 's' in d else x['card'])[d['f']]=d['v']
    for w,n in sil.items():
        if w in C: C[w]['card']['senses']=[s for i,s in enumerate(C[w]['card']['senses'],1) if i not in n]
    for b in bad: print('HATA',b)
    m=re.search(r'-(\d{4})(\d\d)(\d\d)-',J['ad']); f=os.path.join(out,'deneme-paket.json' if dene else J['ad']); os.makedirs(out,exist_ok=True)
    json.dump({'format':'lexora-sozluk-depo-v1','l':J['l'],'at':'-'.join(m.groups()),'cards':list(C.values()),'forms':bicim(J['l'],C),'skip':S},open(f,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
    if not dene: open(f'{kl}/kontrol.txt','w',encoding='utf8').write(goster(C.values()))
    r=subprocess.run([sys.executable,f'{B}/denetle.py',f],capture_output=True,text=True); print(r.stdout.strip()); print(f)
    if bad or (r.returncode and not dene): sys.exit(1)
if __name__=='__main__': {'bol':bol,'birlestir':birlestir,'paket':paket}[sys.argv[1]](*sys.argv[2:])
