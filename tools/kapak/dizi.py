import json,rectpack
D=json.load(open('olcu.json'));I=[]
for d in D:
  w,h=d[2],d[3]
  if max(w,h)<520 or w<360:I.append([d[1],w,h])
  elif max(w,h)>3100:
    k=min(800/w,980/h);I.append([d[1],round(w*k),round(h*k)])
p=rectpack.newPacker(rotation=False)
for i,(u,w,h) in enumerate(I):p.add_rect(w+2,h+2,i)
p.add_bin(1200,990,count=float('inf'));p.pack()
L=[[] for _ in p]
for b,x,y,w,h,i in p.rect_list():L[b].append([I[i][0],x,y,w-2,h-2])
assert sum(map(len,L))==len(I);print(len(I),len(L),[len(x) for x in L])
json.dump(L,open('/home/claude/kelime/tools/kapak-dizi.json','w'),separators=(',',':'))
