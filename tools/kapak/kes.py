import json,glob,os
from PIL import Image
L=json.load(open('/home/claude/kelime/tools/kapak-dizi.json'))
H='b61fd4a6 b3b41154 fdd02955 33f0c884 d5f08e99 4b50c87a 3852bd68 4d7c4ed3 285d344c 3df5b37d 2ab78592 3f9ea309 dcb23dfa a70b8733 8de83a67 e4684474 45b4d90b 4778995b d1685f6c d742bfd8 0fee5cee c27fd143 e39f734a cbbd2dda d4e9c4f1 00967f3a 2936fd11 2c4f38db'.split()
os.makedirs('k',exist_ok=True);idx={};n=0
for h,S in zip(H,L):
  im=Image.open(glob.glob(f'/tmp/claude-tool-results/*/*{h}.png')[0]).convert('RGB');assert im.size==(1200,990),(h,im.size)
  for u,x,y,w,hh in S:
    im.crop((x,y,x+w,y+hh)).save(f'k/{n:03}.png');idx[n]=[u,w,hh];n+=1
json.dump(idx,open('k.json','w'));print(n)
