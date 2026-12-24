import json;from sr import *
K=json.load(open('k.json'));m=load('g')
for i,(u,w,h) in K.items():
  im=Image.open(f'k/{int(i):03}.png').convert('RGB')
  y=run(m,im) if max(w,h)<700 else im
  k=min(1,1100/max(y.size));y=y.resize((round(y.width*k),round(y.height*k)),Image.LANCZOS) if k<1 else y;y.save(f'n/{int(i):03}.png')
print('bitti',len(K))
