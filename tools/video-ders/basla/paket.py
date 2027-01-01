import json,time,glob,os,subprocess,sys
from s1 import A1
from s2 import A2
B='https://pilotkelime.github.io/kelime/video/basla/'
CN={'en':('A1 Mia & Leo: First Steps','A2 Mia & Leo: New Adventures'),'de':('A1 Mia & Leo: Erste Schritte','A2 Mia & Leo: Neue Abenteuer'),'es':('A1 Mia & Leo: Primeros pasos','A2 Mia & Leo: Nuevas aventuras')}
DS=('Yeni başlayanlar için kısa, eğlenceli çizgi film dersleri. İlk ders Lexora’nın nasıl kullanıldığını gösterir. Her derste Mia, Leo, kedi Pixel ve robot Bip var; sonunda sıra sende: cümleyi sen söylersin.','A1’i bitirenler için biraz daha uzun cümleli, eğlenceli çizgi film dersleri: pazar, tren, doktor, yetenek yarışması ve daha fazlası.')
ID=7100000050000;C=[];DL=(sys.argv[1] if len(sys.argv)>1 else 'en,de,es').split(',');os.makedirs('yay',exist_ok=True);R=[]
for li,l in enumerate(('en','de','es')):
    if l not in DL:continue
    for v,X in enumerate((A1,A2)):
        base=ID+(li*2+v)*1000;L=[]
        for i,d in enumerate(X):
            n=f'a{v+1}-{d[0]}-{l}';J=json.load(open(f'out/{n}.json'));K=[x for x in J['lines'] if x['kw'] and len(x['cast'])>1 and x['em']] or [x for x in J['lines'] if x['ph']=='card'] or J['lines']
            k=max(K,key=lambda x:(len(x['cast'])>2,len(x['em'])>1,x['a']<J['dur']*.7));ct=round((k['a']+k['b'])/2,1);R.append(f'{n}@{ct}')
            L.append(dict(lqid=base+1+i,n=f'{i+1:02d} {J["title"]}',lvl=v+1,tags=['Yeni başlayanlar','Video'],sents=[[x['t'],x['tr']] for x in J['lines']],ts=[[x['a'],x['b']] for x in J['lines']],yt=B+n+'.mp4',dur=round(J['dur']),cover=B+n+'.jpg'))
        C.append(dict(l=l,n=CN[l][v],lqid=base,lvl=v+1,cat='Temel Kurslar',cover=L[1 if v==0 else 5]['cover'],desc=DS[v],src='lexora',lessons=L))
json.dump(dict(kind='kelime-dersleri',v=2,**{'from':'lexora'},at=int(time.time()*1000),courses=C),open('paket.json','w'),ensure_ascii=False,separators=(',',':'))
open('kapak.txt','w').write(' '.join(R));print([(c['n'],len(c['lessons'])) for c in C],sum(l['dur'] for c in C for l in c['lessons'])//60)
