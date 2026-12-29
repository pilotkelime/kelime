# VOA derslerini yeniden dinleme sonuçlarıyla tamamlar: her ders için boşluğu en az olan sürüm seçilir
import json,re,time,hashlib,sys
from duz import *
V=json.load(open('voa4.json'));Y=json.load(open(sys.argv[1]));P=json.load(open('lexora-video-ingilizce-voa-01.json'))
P2={q['lqid']-7100000001000:q for q in json.load(open('../voa/lexora-voa-ingilizce-lle2-01.json'))['courses'][0]['lessons']}
n_=lambda s:re.sub(r'[^a-z0-9 ]','',s.lower().replace('’',"'")).strip()
def temizle(S):
    S=[list(s) for s in S]
    for x in S:x[1]=min(x[1],x[0]+len(x[2].split())*.75+1.6)
    S=sorted([list(s) for s in S],key=lambda s:(s[0],s[1]));o=[]
    for s in S:
        if o and s[0]<o[-1][1]-.6:
            # üst üste: sesten doğrulanan (1) kalsın, tahmini (2) gitsin
            a,b=o[-1],s
            if n_(a[2])==n_(b[2]) or a[3]==2 or b[3]==2:
                if a[3]==2 and b[3]!=2:o[-1]=b
                elif b[3]==2 or n_(a[2])==n_(b[2]):pass
                else:o.append(b)
                continue
        o.append(s)
    for x in o:x[1]=min(x[1],x[0]+len(x[2].split())*.75+1.6)
    for i in range(1,len(o)):
        o[i][0]=max(o[i][0],o[i-1][0]+.05);o[i-1][1]=min(o[i-1][1],max(o[i][0],o[i-1][0]+.4))
    return o
def bosluk(S,w,dur):
    """boşlukta konuşulan kelime sayısı"""
    W=[x for x in words(w) if x[1]<dur-.8];n=0
    for x in W:
        if not any(s[0]-.4<=x[1]<=s[1]+.4 for s in S):n+=1
    return n
def birles(A,B):
    # A'nın boşluklarına B'de duyulan satırları koy
    o=[list(x) for x in A];ek=[]
    for b in B:
        if any(b[0]<a[1]-.2 and b[1]>a[0]+.2 for a in o):continue
        near=[a for a in o if abs(a[0]-b[0])<14]
        if any(n_(a[2])==n_(b[2]) and (min(abs(a[0]-b[1]),abs(b[0]-a[1]))<3 or abs(a[0]-b[0])<8) for a in near) and len(n_(b[2]).split())>2:continue
        if any(n_(b[2]) in n_(a[2]) and min(abs(a[0]-b[1]),abs(b[0]-a[1]))<2 for a in near):continue
        o.append(list(b));ek.append(b)
    return temizle(o),ek
def kur(k,L):
    R=[]
    for r in (V['out'].get(k),Y.get(k)):
        if r and 'w' in r:S=temizle(full(r['w'],L,r['dur'])[0]);R.append((sum(b[0]-a[1]>14 for a,b in zip(S,S[1:])),max([b[0]-a[1] for a,b in zip(S,S[1:])]),S,r))
    return min(R,key=lambda q:(q[0],q[1])),[(q[0],round(q[1]),len(q[2])) for q in R]
GAP={};V7=json.load(open('v7.json'));V8=json.load(open('v8.json'))
IYI=set(open('iyi.txt',encoding='utf8').read().split('\n'))
if __name__=='__main__':
    for ci,c in enumerate(P['courses']):
        for l in c['lessons']:
            n=l['lqid']-c['lqid'];k=f'{ci+1}-{n}'
            if k not in Y or 'w' not in Y[k]:continue
            L=V['pg'][str(n)] if ci==0 else P2[n]['t'].split('\n')
            old=V['out'].get(k);Q=[(q['w'],q['dur']) for q in (old,Y.get(k),V7.get(k),V8.get(k)) if q and 'w' in q];r=old or Y[k]
            S=temizle(full(Q[0][0],L,Q[0][1])[0])
            for w,du in Q[1:]:
                B=[x for x in temizle(full(w,L,du)[0]) if (x[3]==1 if any(w is q['w'] for q in (V7.get(k),V8.get(k)) if q) else x[3]!=0) or x[2] in IYI]
                if k in('1-14','1-16') and V8.get(k) and w is V8[k]['w']:continue
                S0=temizle(full(w,L,du)[0])
                if '-v' in sys.argv:
                    for x in S0:
                        if x[3]==0 and x[2] not in IYI and not any(a[0]-.5<=x[0]<=a[1]+.5 for a in S+B):print('   ?',k,round(x[0],1),x[2])
                S,ek=birles(S,B)
                if '-v' in sys.argv:
                    for e in ek:print('   +',k,round(e[0],1),e[2])
            A=''
            o=[]
            for x in S:
                t=x[2]
                if k=='1-9' and t=='Oh, hi, everyone!' and not(17<x[0]<20 or 177<x[0]<180):continue
                if k=='1-36' and x[0]>290 and t=='Now you try it.':continue
                if 'gonna shine in my back door' in t:continue
                if k=='1-11' and t.startswith('Marsha, before we get ice cream') and x[0]>60:continue
                if k=='1-2' and 41<x[0]<44:t='I am from a big city.'
                x=[x[0],x[1],t.replace('like "give out.','like "give out."').replace('if I you want','if you want').replace('2-2x',''),x[3]];o.append(x)
            if k=='1-11' and not any(39<x[0]<50 for x in o):o.append([40,46,'Marsha, before we get ice cream, I need to return three books to the library.',1])
            if k=='1-2':o.append([46,49,'Speak and say your city.',1])
            S=temizle(o)
            S=[x for x in S if not(x[3]==2 and len(n_(x[2]).split())>1 and any(y is not x and y[3]!=2 and n_(y[2])==n_(x[2]) and abs(y[0]-x[0])<25 for y in S))]
            S=[x for i,x in enumerate(S) if not(i+1<len(S) and n_(S[i+1][2])==n_(x[2]) and (S[i+1][0]-x[0]<.5 or len(n_(x[2]).split())>2 and 5<S[i+1][0]-x[0]<20 and not(k=='1-19' and x[0]<40)))]
            GAP[k]=[(round(a[1]),round(b[0])) for a,b in zip(S,S[1:]) if b[0]-a[1]>9.5];print(k,A,'→',len(S),'boşluk',GAP[k])
            for key in('au','t','cues'):l.pop(key,None)
            l['sents']=[[s[2]] for s in S];l['ts']=[[round(s[0],2),round(max(s[1],s[0]+.4),2)] for s in S];l['dur']=round(r['dur'])
            if k=='2-1':l['yt']='https://voa-video-ns.akamaized.net/pangeavideo/2021/02/7/7a/7a055fd0-0345-41e4-b24d-37df1736f3d1_480p.mp4'
    json.dump(P,open('voa_yeni.json','w'),ensure_ascii=False)
    json.dump(GAP,open('gap.json','w'))
    # ders 2-1'in son eli + kontrol
    P=json.load(open('voa_yeni.json'));l=P['courses'][1]['lessons'][0]
    o=[]
    for t,s in zip(l['ts'],l['sents']):
        x=s[0]
        if x=='Mark in Accounting.' and o and o[-1][1]=='Mark in Accounting.':x='Mark in Accounting?'
        if x in('Watch again if you.',):x='Watch again if you did not find all the words,';t=[284.6,290.9]
        if x=='Did you find all of the work words?' and t[0]>285:continue
        if x.startswith('Go to the VOA'):x='go to the VOA Learning English website to learn more.'
        if x=='Hello everyone!':t=[191,192.4]
        if x.startswith("We've been worrying"):t=[238.2,242.1]
        if x.startswith('Well, everyone has been'):t=[219.2,226]
        if x.startswith('Yes, Anna'):t=[218.6,219.1]
        if o and o[-1][1]==x and abs(o[-1][0][0]-t[0])<1:continue
        o.append([t,x])
    l['ts']=[a for a,_ in o];l['sents']=[[b] for _,b in o]
    if not l.get('cover'):l['cover']='https://gdb.voanews.com/'+P['courses'][1]['lessons'][0].get('im','') if l.get('im') else P['courses'][1].get('cover','')
    b=json.dumps({**P,'at':int(time.time()*1000)},ensure_ascii=False,separators=(',',':')).encode();open('lexora-video-ingilizce-voa-01b.json','wb').write(b)
    print(len(b),hashlib.sha256(b).hexdigest(),[len(c['lessons']) for c in P['courses']],'video',sum(1 for c in P['courses'] for x in c['lessons'] if x.get('yt')))
