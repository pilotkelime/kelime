import sys,re,json,difflib,unicodedata
from s1 import A1
from s2 import A2
import ses
l=sys.argv[1];I={'en':2,'de':3,'es':4}[l]
NUM={'en':'zero one two three four five six seven eight nine ten'.split(),'de':'null eins zwei drei vier fünf sechs sieben acht neun zehn'.split(),'es':'cero uno dos tres cuatro cinco seis siete ocho nueve diez'.split()}[l]
def n(t):
    t=re.sub(r'\d+',lambda m:NUM[int(m[0])] if int(m[0])<11 else m[0],t.lower());t=unicodedata.normalize('NFD',t);t=''.join(c for c in t if not unicodedata.combining(c));return re.sub(r'[^a-zß]','',t.replace('ß','ss'))
R={};B={}
for lv,X in((1,A1),(2,A2)):
  ek=1.0 if lv==1 else 1.07
  for d in X:
    for ln in d[-1].strip().split('\n'):
      f=ln.split('|');t=f[I].replace('*','');w='B' if f[0]=='Y' else f[0];best=(-1,0,'')
      for k in range(6):
        h=ses.dinle(ses.soyle(l,w,t,ek,k),l);r=difflib.SequenceMatcher(None,n(t),n(h),autojunk=False).ratio()
        if r>best[0]:best=(r,k,h)
        if r>.96:break
      if best[1]:B[f'{l}|{w}|{t}|{ek}']=best[1]
      if best[0]<.93:print(round(best[0],2),d[0],w,'|',t,'|',best[2],flush=True)
      json.dump(B,open(f'sec-{l}.json','w'),ensure_ascii=False)
print('BİTTİ',l,len(B),flush=True)
