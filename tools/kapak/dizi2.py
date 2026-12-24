import json,rectpack
D=json.load(open('olcu.json'));K={v[0] for v in json.load(open('k.json')).values()};I=[]
for s,o,w,h in D:
  if o in K:continue
  k=(24000/(w*h))**.5;I.append([o,round(w*k),round(h*k)])
p=rectpack.newPacker(rotation=False)
for i,(u,w,h) in enumerate(I):p.add_rect(w+2,h+2,i)
p.add_bin(1200,990,count=float('inf'));p.pack()
L=[[] for _ in p]
for b,x,y,w,h,i in p.rect_list():L[b].append([I[i][0],x,y,w-2,h-2])
assert sum(map(len,L))==len(I);print(len(I),len(L));json.dump(L,open('/home/claude/kelime/tools/kapak-dizi.json','w'),separators=(',',':'))
