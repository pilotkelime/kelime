import json,glob,cv2,numpy as np,os,re
from PIL import Image
B='https://static.lingq.com/media/resources/'
D=json.load(open('olcu.json'));K=json.load(open('k.json'));KU={v[0]:int(i) for i,v in K.items()}
L=json.load(open('/home/claude/kelime/tools/kapak-dizi2.json'))
H='0cf62ef2 ddb45a21 300439bf b0fd4441 bd961d9f 3c4d1db1 6845ca59 bcd37354 e9b92e84 ba5b2f91 4e258c81 22914231'.split()
P={}
for h,S in zip(H,L):
  im=Image.open(glob.glob(f'/tmp/claude-tool-results/*/*{h}.png')[0]).convert('RGB');assert im.size==(1200,990)
  for u,x,y,w,hh in S:P[u]=im.crop((x,y,x+w,y+hh))
face=cv2.CascadeClassifier(cv2.data.haarcascades+'haarcascade_frontalface_default.xml')
A=16/9
def an(im):
  a=np.asarray(im.convert('RGB')).astype(np.float32);k=(24000/(a.shape[0]*a.shape[1]))**.5
  a=cv2.resize(a,None,fx=k,fy=k,interpolation=cv2.INTER_AREA) if k<1 else a
  H,W=a.shape[:2]
  # düz kenar bantları (siyah/beyaz/tek renk satır ve sütunlar) atılır
  def trim(ax):
    n=a.shape[ax];g=lambda i:a[i] if ax==0 else a[:,i]
    def side(r):
      c=g(r[0]).reshape(-1,3).mean(0);m=0
      if not(c.max()<26):return 0
      for i in r:
        v=g(i).reshape(-1,3)
        if np.abs(v-c).max(1).mean()<9 and np.percentile(np.abs(v-c).max(1),97)<40:m+=1
        else:break
      return m
    return side(range(n)),side(range(n-1,-1,-1))
  t,b=trim(0);l,r=trim(1)
  if t+b>H*.75 or min(t,b)<H*.04:t=b=0
  if l+r>W*.75 or min(l,r)<W*.04:l=r=0
  if t:t+=1;b+=1
  if l:l+=1;r+=1
  s=a[t:H-b,l:W-r];h,w=s.shape[:2]
  y=cv2.cvtColor(s,cv2.COLOR_RGB2GRAY);e=cv2.magnitude(cv2.Sobel(y,5,1,0),cv2.Sobel(y,5,0,1));e=np.minimum(e,260)
  F=cv2.resize(y,None,fx=3,fy=3,interpolation=cv2.INTER_CUBIC).clip(0,255).astype(np.uint8);fs=[]
  for (x,yy,fw,fh) in face.detectMultiScale(F,1.08,7,minSize=(48,48)):fs.append((x/3,yy/3,fw/3,fh/3))
  for x,yy,fw,fh in fs:e[int(max(0,yy-fh*.25)):int(yy+fh*1.1),int(x):int(x+fw)]+=260
  ex=[0,0,0,0];col=None;mode='c'
  if w/h<A:
    row=e.sum(1);need=w/A
    uni=lambda c:np.percentile(np.abs(c-np.median(c,0)).max(1),94)<14
    if uni(s[:,0]) and uni(s[:,-1]) and np.abs(np.median(s[:,0],0)-np.median(s[:,-1],0)).max()<26:
      act=np.where((e>45).sum(1)>max(1,w*.012))[0]
      y0,y1=(act[0],act[-1]+1) if len(act) else (0,h);m=(y1-y0)*.09+1;y0=max(0,y0-m);y1=min(h,y1+m)
      ac=np.where((e>45).sum(0)>max(1,h*.012))[0];cw=(ac[-1]-ac[0]+1) if len(ac) else w;mx=max(need,cw/(.52*A))
      if y1-y0>mx:
        n=int(round(mx));q=np.concatenate([[0],np.cumsum(row)]);y0=max(range(int(y0),max(int(y0)+1,int(y1)-n+1)),key=lambda o:(q[min(h,o+n)]-q[o])/(q[-1]+1e-6)-.12*abs((o+n/2)/h-.45)-(.08*row[o]/(row.max()+1e-6) if o else 0));y1=min(h,y0+n)
      if y1-y0<need-1e-6:c=(y0+y1)/2;y0=max(0,min(h-need,c-need/2));y1=y0+need
      else:mode='f';col=[np.median(s[:,0],0),np.median(s[:,-1],0)]
    else:
      n=int(round(need));cs=np.concatenate([[0],np.cumsum(row)]);tot=cs[-1]+1e-6;best=None
      for o in range(h-n+1):
        v=(cs[o+n]-cs[o])/tot-.10*abs((o+n/2)/h-.45)
        # satır (yazı) ortasından kesme cezası
        if o>0:v-=.10*row[o]/(row.max()+1e-6)
        if o+n<h:v-=.10*row[o+n-1]/(row.max()+1e-6)
        if best is None or v>best[0]:best=(v,o)
      y0=best[1];y1=y0+n
    ins=[(t+y0)/H,r/W,(H-t-y1)/H,l/W]
  else:
    cc=e.sum(0);n=int(round(h*A));n=min(n,w);cs=np.concatenate([[0],np.cumsum(cc)]);tot=cs[-1]+1e-6
    o=max(range(w-n+1),key=lambda o:(cs[o+n]-cs[o])/tot-.10*abs((o+n/2)/w-.5));ins=[t/H,(W-l-o-n)/W,b/H,(l+o)/W]
  return [max(0,round(v*100,1)) for v in ins],mode,col
def son(im,ins,mode,col,S=(320,180)):
  W,H=im.size;t,r,b,l=[v/100 for v in ins];c=im.crop((round(l*W),round(t*H),round(W-r*W),round(H-b*H)))
  if mode=='c':return c.resize(S,Image.LANCZOS)
  o=Image.new('RGB',S,tuple(int(v) for v in col[0]));o.paste(tuple(int(v) for v in col[1]),(S[0]//2,0,*S));k=S[1]/c.height;c=c.resize((min(S[0],round(c.width*k)),S[1]),Image.LANCZOS);o.paste(c,((S[0]-c.width)//2,0));return o
if __name__=='__main__':
  R={};T=[]
  for s,o,w,h in D:
    im=Image.open(f'n/{KU[o]:03}.png') if o in KU else P[o]
    ins,m,col=an(im);R[s]=dict(o=o,w=w,h=h,i=ins,m=m,c=[('%02x%02x%02x'%tuple(int(v) for v in x)) for x in col] if col else None,k=KU.get(o))
    T.append(son(im,ins,m,col))
  json.dump(R,open('kadraj.json','w'))
  for p in range(0,len(T),110):
    S=Image.new('RGB',(11*145,10*83),'magenta')
    for j,x in enumerate(T[p:p+110]):S.paste(x.resize((142,80),Image.LANCZOS),((j%11)*145,(j//11)*83))
    S.save(f'on-{p//110}.png')
  print(len(R),sum(r['m']=='f' for r in R.values()))
