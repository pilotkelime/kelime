# Depodaki hazır kartların emojisini düzeltir (KILAVUZ K10). Yalnız hedef kelimeden sonraki emoji değişir; cümle, anlam, çeviri aynen kalır.
#   python3 emoji.py sira <adlar.txt> [n]             → düzeltmesi olmayan sıradaki n kaynak paket ve yazılacak düzeltme adı
#   python3 emoji.py goster <paket.json>…             → cümlesiz liste: no|kelime|anlam|şimdiki emoji
#   python3 emoji.py yaz <paket.json> <degisen.txt> <çıktı.json>   → degisen.txt satırı: "no emoji" (yalnız değişenler). Çıktı yalnız değişen kartları taşır.
# Pilot'un KENDİ sözlüğü (telefon "Metni Düzeltilecek" klasörüne emoji-<parti>-<parça>-<satır>.json.gz koyar; cevap "Metni Tamamlananlar" klasörüne):
#   python3 emoji.py ksira <liste adları.txt> <cevap adları.txt> [n]    → bakılmamış sıradaki n dilim (1000 kart): liste adı, ilk satır, cevap adı
#   python3 emoji.py kgoster <liste.json.gz> <ilk satır>                → no|dil|kelime|anlam|şimdiki emoji
#   python3 emoji.py kyaz <liste.json.gz> <ilk satır> <degisen.txt> <çıktı klasörü>
# GEMINI İLE TOPLU (Pilot 25.12: "Antigravity ile Gemini'ye yaptır, hızlansın"). Yönerge: EMOJI-GEMINI.md. Karar Gemini'nin, denetim Claude'un.
#   isler.txt satırları:  depo <paket.json> <düzeltme adı>   ya da   kendi <liste.json.gz> <ilk satır>
#   python3 emoji.py gtopla <isler.txt> <iş klasörü>     → is-001.txt… (150 satırlık dosyalar, tek sıra numarası) + harita.json
#   python3 emoji.py gdagit <iş klasörü> <çıktı klasörü> → is-001.out.txt… cevaplarını denetler, sorun yoksa bütün çıktı dosyalarını yazar.
#       Sorunlu satır için <iş klasörü>/duzelt.txt'ye "no emoji" yaz (Gemini'nin cevabını geçersiz kılar; "no =" eskisini korur) ve yeniden çalıştır.
# Ad: kaynak 1NNN (kelime) → 3NNN, kaynak 2NNN (öbek) → 35NN, 23.12 deneme paketi (01) → 3500. Uygulama sonraki paketi geçerli sayar; sira.py bu adları saymaz.
import sys,re,json,os,datetime,gzip
E1='(?:[\u2600-\u27bf\u2300-\u23ff\u2b00-\u2bff\U0001F000-\U0001FAFF]\ufe0f?)'
R=re.compile('(<b>[^<]+</b>)(\\s?)('+E1+'(?:\\s?'+E1+')*)'); ADET=re.compile(E1)
SON={'en':(66,30),'de':(200,15),'ru':(100,0)} # bu dilimlerden sonrası K10 ile yazıldı, düzeltme istemez
def hedef(l,no):
    if len(no)==2: return 3500
    p,k=no[0],int(no[1:]); return 3000+k if p=='1' and k<=SON[l][0] else 3500+k if p=='2' and k<=SON[l][1] else None
def satirlar(P):
    n=0
    for x in P['cards']:
        for s in x['card']['senses']:
            n+=1; m=R.search(s['sentence']); yield n,x,s,m
DIL=1000
def liste(f): b=open(f,'rb').read(); return json.loads(gzip.decompress(b) if b[:2]==b'\x1f\x8b' else b)
def ksatir(j,ilk):
    n=0
    for i,(k,w,tr,em) in enumerate(j['rows'][ilk-1:ilk-1+DIL]):
        for t,e in zip(tr,em): n+=1; yield n,i,k,w,t,e
def degisen(f,bad):
    Y={}
    for r in open(f,encoding='utf8'):
        r=r.strip()
        if not r: continue
        m=re.fullmatch(r'(\d+)\s+(\S+)',r)
        if not m or not re.fullmatch(E1+'{1,3}',m.group(2)) or '\u200d' in m.group(2): bad.append('satır: '+r); continue
        if int(m.group(1)) in Y: bad.append('iki kez: '+r)
        Y[int(m.group(1))]=m.group(2)
    return Y
def oku(isler):
    for r in open(isler,encoding='utf8'):
        p=r.split()
        if not p: continue
        if p[0]=='depo':
            P=json.load(open(p[1],encoding='utf8')); yield p,[(P['l'],x['w'],s['tr'],m.group(3) if m else '—') for _,x,s,m in satirlar(P)]
        else: yield p,[(k[:2],w+'#'+str(i),t,e) for _,i,k,w,t,e in ksatir(liste(p[1]),int(p[2]))]
def gtopla(isler,kl):
    os.makedirs(kl,exist_ok=True); no=0; S=[]; H=[]
    for p,L in oku(isler):
        H.append({'is':p,'ilk':no+1,'n':len(L)})
        for l,w,t,e in L: no+=1; S.append((no,l,re.sub(r'#\d+$','',w),t.replace('|','/').replace('\n',' '),e,w))
    B=[];i=0
    while i<len(S):
        j=min(i+150,len(S))
        while j<len(S) and S[j][5]==S[j-1][5]: j+=1 # kelime iki dosyaya bölünmez
        ad=f'is-{len(B)+1:03d}'; open(f'{kl}/{ad}.txt','w',encoding='utf8').write('\n'.join('|'.join(map(str,x[:5])) for x in S[i:j])+'\n'); B.append([ad,S[i][0],S[j-1][0]]); i=j
    json.dump({'isler':H,'dosyalar':B,'satir':S},open(f'{kl}/harita.json','w',encoding='utf8'),ensure_ascii=False); print(len(H),'iş',no,'satır',len(B),'dosya')
def gdagit(kl,out):
    J=json.load(open(f'{kl}/harita.json',encoding='utf8')); S={x[0]:x for x in J['satir']}; Y={}; bad=[]; os.makedirs(out,exist_ok=True)
    el={int(p[0]):p[1] for p in (r.split() for r in open(f'{kl}/duzelt.txt',encoding='utf8')) if len(p)==2} if os.path.exists(f'{kl}/duzelt.txt') else {}
    for ad,a,z in J['dosyalar']:
        f=f'{kl}/{ad}.out.txt'
        if not os.path.exists(f): bad.append(f'{ad}: cevap yok'); continue
        c=0
        for r in open(f,encoding='utf-8-sig'):
            m=re.match(r'\s*(\d+)[\s|]+(\S+)\s*$',r)
            if not m:
                if r.strip() and not r.startswith('```'): bad.append(f'{ad}: okunamadı: {r.strip()[:60]}')
                continue
            n=int(m[1])
            if not a<=n<=z: bad.append(f'{ad}: {n} bu dosyanın satırı değil'); continue
            c+=1; Y[n]=m[2]
        if c<(z-a+1)*.15: bad.append(f'{ad}: yalnız {c}/{z-a+1} satır değişmiş, cevap yarım olabilir; o dosyayı yeniden yaptır ya da gözle bak, doğruysa duzelt.txt\'ye "{a} =" yaz') if a not in el else None
    for n,e in el.items():
        if e=='=': Y.pop(n,None)
        else: Y[n]=e
    G={}
    for n,x in S.items():
        if n in Y and Y[n]!=x[4]:
            if x[4]=='—': Y.pop(n); continue
            if not re.fullmatch(E1+'{1,3}',Y[n]): bad.append(f'{n}|{x[2]}|{x[3]}|{x[4]} → {Y[n]}: geçersiz emoji')
        G.setdefault((x[1],x[5]) if '#' in x[5] else (x[1],x[2],next(i for i,h in enumerate(J['isler']) if h['ilk']<=n<h['ilk']+h['n'])),[]).append(n)
    for k,L in G.items():
        e=[tuple(ADET.findall(Y.get(n,S[n][4]))) for n in L]
        if len(set(e))<len(e) and any(n in Y for n in L): bad+=[f"{n}|{S[n][2]}|{S[n][3]}|{S[n][4]} → {Y.get(n,S[n][4])}: iki anlamda aynı emoji" for n in L]
    if bad: print('\n'.join(bad)); print(len(bad),'sorun'); sys.exit(1)
    D=[n for n in Y if n in S and Y[n]!=S[n][4]]
    # Claude'un satır satır okuyacağı liste: her satır, değişen de korunan da
    open(f'{kl}/kontrol.txt','w',encoding='utf8').write(''.join(f"{n}|{x[1]}|{x[2]}|{x[3]}|{x[4]}"+(f" → {Y[n]}" if n in Y and Y[n]!=x[4] else ' =')+'\n' for n,x in S.items()))
    for i,h in enumerate(J['isler']):
        t=f'{kl}/_d{i}.txt'; open(t,'w',encoding='utf8').write(''.join(f"{n-h['ilk']+1} {Y[n]}\n" for n in range(h['ilk'],h['ilk']+h['n']) if n in Y))
        p=h['is']; main(['yaz',p[1],t,os.path.join(out,os.path.basename(p[2]))] if p[0]=='depo' else ['kyaz',p[1],p[2],t,out])
    print('0 sorun',len(S),'satır',len(D),f'değişti. Yüklemeden önce {kl}/kontrol.txt baştan sona okunur; yanlış görülen satır duzelt.txt\'ye yazılıp gdagit yeniden çalıştırılır.')
def main(a):
    if a[0]=='gtopla': return gtopla(a[1],a[2])
    if a[0]=='gdagit': return gdagit(a[1],a[2])
    if a[0]=='ksira':
        L=re.findall(r'(emoji-([a-z0-9]+)-(\d+)-(\d+)\.json\.gz)',open(a[1],encoding='utf8').read()); V=set(re.findall(r'(emoji-[a-z0-9]+-\d+-\d{4}\.json)(?!\.gz)',open(a[2],encoding='utf8').read()))
        yeni=max((x[1] for x in L),key=lambda b:int(b,36),default=None) # yalnız en yeni parti: eskisi yarım kalmış yüklemedir
        S=sorted((p,i,f,f'emoji-{b}-{p}-{i:04d}.json') for f,b,p,n in set(L) if b==yeni for i in range(1,int(n)+1,DIL)); S=[x for x in S if x[3] not in V]; print('kalan',len(S))
        for p,i,f,c in S[:int(a[3]) if len(a)>3 else 5]: print(f,i,'→',c)
        return
    if a[0]=='kgoster':
        for n,i,k,w,t,e in ksatir(liste(a[1]),int(a[2])): print(f"{n}|{k[:2]}|{w}|{t}|{e}")
        return
    if a[0]=='kyaz':
        j=liste(a[1]); ilk=int(a[2]); bad=[]; Y=degisen(a[3],bad); Q=j['rows'][ilk-1:ilk-1+DIL]; Z=[list(r[3]) for r in Q]; N=0
        for n,i,k,w,t,e in ksatir(j,ilk):
            N=n
            if n in Y: Z[i][[m for m,(x,q) in enumerate([(q[0],q) for q in ksatir(j,ilk) if q[1]==i]) if x==n][0]]=Y[n]
        bad+=[f'{n}: böyle bir satır yok' for n in Y if n>N]
        bad+=[r[1]+': iki anlamda aynı emoji' for r,z in zip(Q,Z) if z!=r[3] and len(set(z))<len(z)]
        for b in bad: print('HATA',b)
        if bad: sys.exit(1)
        o=os.path.join(a[4],f"emoji-{j['batch']}-{j['part']}-{ilk:04d}.json")
        json.dump({'format':'lexora-emoji-v1','batch':j['batch'],'part':j['part'],'from':ilk,'rows':[[r[0],r[3]]+([z] if z!=r[3] else []) for r,z in zip(Q,Z)]},open(o,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
        print(o,len(Q),'kart',N,'anlam',sum(z!=r[3] for r,z in zip(Q,Z)),'kart değişti · 0 hata'); return
    if a[0]=='sira':
        ad=re.findall(r'lexora-sozluk-(\w\w)-(\d{8})-(\d+)\.json',open(a[1],encoding='utf8').read()); var={(l,int(no)) for l,_,no in ad if no[0]=='3' and len(no)==4}; I=[]
        for l,d,no in ad:
            if (no[0] in'12' and len(no)==4 or no=='01') and l in SON:
                h=hedef(l,no)
                if h and (l,h) not in var: I.append((l,h,f'lexora-sozluk-{l}-{d}-{no}.json'))
        gor=set(); I=[x for x in sorted(I,key=lambda x:(x[1]%500 if x[1]<3500 else x[1]-3500,'en de ru'.split().index(x[0]),x[1],x[2])) if not((x[0],x[1]) in gor or gor.add((x[0],x[1])))]
        bug=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=3))).strftime('%Y%m%d'); print('kalan',len(I))
        for l,h,f in I[:int(a[2]) if len(a)>2 else 10]: print(f,'→',f'lexora-sozluk-{l}-{bug}-{h}.json')
    elif a[0]=='goster':
        for f in a[1:]:
            P=json.load(open(f,encoding='utf8')); print('##',P['l'],os.path.basename(f),len(P['cards']),'kart')
            for n,x,s,m in satirlar(P): print(f"{n}|{x['w']}|{s['tr']}|{m.group(3) if m else '—'}")
    elif a[0]=='yaz':
        P=json.load(open(a[1],encoding='utf8')); Y={}; bad=[]
        for r in open(a[2],encoding='utf8'):
            r=r.strip()
            if not r: continue
            m=re.fullmatch(r'(\d+)\s+(\S+)',r)
            if not m or not re.fullmatch(E1+'{1,3}',m.group(2)) or '\u200d' in m.group(2): bad.append('satır: '+r); continue
            if int(m.group(1)) in Y: bad.append('iki kez: '+r)
            Y[int(m.group(1))]=m.group(2)
        deg=set(); N=0; es=0
        for n,x,s,m in satirlar(P):
            N=n
            if n not in Y: continue
            if not m: bad.append(f"{n} {x['w']}: cümlede emoji yeri yok"); continue
            if Y[n]==m.group(3): es+=1; continue
            s['sentence']=s['sentence'][:m.end(1)]+' '+Y[n]+s['sentence'][m.end():]; deg.add(x['w'])
        bad+=[f'{n}: böyle bir satır yok' for n in Y if n>N]
        for x in P['cards']:
            e=[tuple(ADET.findall(m.group(3))) for s in x['card']['senses'] for m in[R.search(s['sentence'])] if m]
            if len(set(e))<len(e) and x['w'] in deg: bad.append(x['w']+': iki anlamda aynı emoji')
        for b in bad: print('HATA',b)
        if bad: sys.exit(1)
        json.dump({'format':P['format'],'l':P['l'],'cards':[x for x in P['cards'] if x['w'] in deg],'forms':[],'skip':[],'emoji':os.path.basename(a[1])},open(a[3],'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
        print(N,'anlam',len(Y)-es,'değişti',len(deg),'kart yazıldı · 0 hata')
main(sys.argv[1:])
