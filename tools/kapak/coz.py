import json,glob,collections
from PIL import Image
G=json.load(open('/home/claude/kelime/tools/kapak-girdi.json'))
im=Image.open(glob.glob('/tmp/claude-tool-results/*/*0rpdp9*.png')[0]).convert('RGB');s=1568/1600
v=[]
for i in range(len(G)*4):
  r,g,b=im.getpixel((int(((i%200)*8+4)*s),int(((i//200)*8+4)*s)));assert abs(b-85)<3,(i,r,g,b);v.append(r*256+g)
R=[v[i*4:i*4+4] for i in range(len(G))]
add='''collections/images/2021/10/21/1634838938_1c375bee.jpg 1634838938_6b306b78-orig.jpg 991 557
contents/images/2021/12/20/1176adfde7_lje4AuK.png 1176adfde7_lje4AuK-orig.png 512 285
collections/images/2009/02/07/Grennderung_Heft.jpg = 120 120
collections/images/2014/09/05/c3bfcc6a0a.jpg = 200 200
collections/images/2014/09/05/81ad81d8bc.jpg = 200 200
collections/images/2009/06/30/IMG_3907.JPG = 120 120
collections/images/2009/08/28/a4bb9c90c3.JPG = 120 120
collections/images/2012/06/12/49cec9afd6.jpg = 120 120
collections/images/2021/10/21/1634839632_60d5cef9.jpg 1634839632_60d5cef9-orig.jpg 434 237
collections/images/2021/10/21/1634839757_e3630ae7.jpg 1634839757_e3630ae7-orig.jpg 434 237
collections/images/2021/10/13/1634115074_73193e53.jpg 1634115074_73193e53-orig.jpg 1440 810
collections/images/2021/10/13/1634148441_57d0bc9a.jpg 1634148441_57d0bc9a-orig.jpg 434 237
collections/images/2023/11/22/1700689251_7ab95cb3.webp 1700689251_8b16a074-orig.webp 482 612
collections/images/2010/11/11/66e031debf.JPG = 120 120
collections/images/2021/12/03/1638504325_54ffc8ae.jpg 1638504325_54ffc8ae-orig.jpg 1200 628
collections/images/2010/09/09/0520a87424.JPG = 120 120
collections/images/2014/09/05/cc2ce1244a.jpg = 200 200
collections/images/2021/10/21/1634843706_c32da216.jpg 1634843706_c32da216-orig.jpg 434 237'''
for l in add.split('\n'):
  a,o,w,h=l.split();o=a if o=='=' else a.rsplit('/',1)[0]+'/'+o;G.append([a,o]);R.append([int(w),int(h)]*2)
D=[]
for (s_,o),(ow,oh,sw,sh) in zip(G,R):
  if ow*oh>=sw*sh and ow:D.append([s_,o,ow,oh])
  else:D.append([s_,s_,sw,sh])
  if not D[-1][2]:print('yok',s_,o)
small=[d for d in D if max(d[2],d[3])<520 or d[2]<360];big=[d for d in D if max(d[2],d[3])>2200]
print(len(D),'küçük',len(small),'alan',sum(d[2]*d[3] for d in small)/1e6,'büyük',len(big),'orig yok/küçük',sum(d[0]==d[1] for d in D))
print(collections.Counter(len([1 for d in small if d[2]<=k]) for k in (200,300,400)))
json.dump(D,open('olcu.json','w'))
