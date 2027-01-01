import sys,re,os,json,subprocess,numpy as np,soundfile as sf,unicodedata
from s1 import A1
from s2 import A2
from ses import soyle
FPS=12;AS=set(x[:-5] for x in os.listdir('em/package/assets'))
LI={'en':0,'de':1,'es':2}
def em(s):
    o=[];i=0;s=s.replace(' ','')
    while i<len(s):
        for n in range(min(12,len(s)-i),0,-1):
            c=s[i:i+n];k='-'.join('%x'%ord(x) for x in c);k2='-'.join('%x'%ord(x) for x in c if ord(x)!=0xfe0f);k3=k+'-fe0f'
            z=[q for q in (k,k2,k3) if q in AS]
            if z:o.append(z[0]);i+=n;break
        else:
            if ord(s[i]) not in (0xfe0f,0x200d):print('EMOJI YOK',repr(s[i]),hex(ord(s[i])))
            i+=1
    return o
PH={'en':('I have a small cat .'.split(),'cat','kedi'),'de':('Ich habe eine kleine Katze .'.split(),'Katze','kedi'),'es':('Tengo un gato muy pequeño .'.split(),'gato','kedi')}
def chime(ns,d=.16,g=.16,sr=24000):
    x=np.zeros(int(sr*(d*len(ns)+.6)))
    for i,f in enumerate(ns):
        t=np.arange(int(sr*.6))/sr;y=np.sin(2*np.pi*f*t)*np.exp(-6*t)+.3*np.sin(4*np.pi*f*t)*np.exp(-9*t);a=int(sr*d*i);x[a:a+len(y)]+=g*y
    return x
def kur(ders,l,lv):
    key,*ti,s=ders;sr=24000;t=2.6;L=[];au=[(0.1,chime([523,659,784,1047]))];bg='park';cast='M';E=[];es=0;ek=1.0 if lv==1 else 1.07
    for ln in s.strip().split('\n'):
        f=ln.split('|');w=f[0];tr=f[1];tx=f[2+LI[l]];v=f[5];kw=re.findall(r'\*([^*]+)\*',tx);tx=tx.replace('*','');ph='';ne=None
        for k in v.split():
            if k[0]=='#':bg=k[1:]
            elif k[0]=='@':cast=k[1:]
            elif k[0]=='!':ph=k[1:]
            elif k=='-':ne=[]
            else:ne=(ne or [])+em(k)
        yeni=ne is not None and ne!=E
        if ne is not None:E=ne
        if ph:E=[]
        c0=cast
        if w=='Y':cast='B'+''.join(c for c in cast if c!='B')[:2];E=[e for e in E if e!='1f3a4'];yeni=True
        if yeni and E:es=t;au.append((t+.05,chime([880],g=.05)))
        W,_=sf.read(soyle(l,w,tx,ek));d=len(W)/sr;a=t+.3;b=a+d
        end=b+(max(2.0,d*1.1)+.4 if w=='Y' else 1.0 if lv==1 else .8)
        au.append((a,W));L.append(dict(w=w,tr=tr,t=tx,bg=bg,cast=cast,em=list(E),es=es,st=t,a=round(a,3),b=round(b,3),end=end,kw=(kw[0][:1].upper()+kw[0][1:] if l=='de' and 0 else kw[0]) if kw else '',ph=ph));t=end;cast=c0
    au.append((t-.4,chime([784,1047,1319],g=.13)));t+=1.2;L[-1]['end']=t
    A=np.zeros(int(sr*t)+sr)
    for p,x in au:i=int(p*sr);A[i:i+len(x)]+=x
    A=A[:int(sr*t)];H=sr//FPS;sp=np.zeros_like(A)
    for p,x in au:
        i=int(p*sr)
        if len(x)>0 and any(abs(p-q['a'])<1e-3 for q in L):sp[i:i+len(x)]=x
    amp=[float(np.sqrt(np.mean(sp[i*H:(i+1)*H]**2))) for i in range(len(sp)//H)];m=np.percentile([q for q in amp if q>.005],90);amp=[round(min(1,q/m),2) for q in amp]
    n=f'{"a1" if lv==1 else "a2"}-{key}-{l}';p=PH[l]
    os.makedirs('out',exist_ok=True);sf.write(f'out/{n}.wav',np.clip(A,-1,1),sr)
    json.dump(dict(n=n,l=l,lv=lv,key=key,title=ti[LI[l]],badge={'en':'English','de':'Deutsch','es':'Español'}[l]+(' · A1' if lv==1 else ' · A2'),intro=2.6,fps=FPS,dur=t,lines=L,amp=amp,ph=dict(text=p[0],word=p[1],tr=p[2])),open(f'out/{n}.json','w'),ensure_ascii=False)
    return n,t
if __name__=='__main__':
    sec=sys.argv[1:];top=0
    for lv,X in((1,A1),(2,A2)):
        for d in X:
            for l in('en','de','es'):
                k=f'a{lv}-{d[0]}-{l}'
                if sec and not any(z in k for z in sec):continue
                n,t=kur(d,l,lv);top+=t;print(n,round(t,1),flush=True)
    print('toplam dk',round(top/60,1))
