import json,io,re
from PIL import Image
R=json.load(open('kadraj.json'));out={};blob=[];off=0;parts=[];MAX=4_600_000;cur=b'';seen={}
def key(s):return s
for s,r in R.items():
  i=[round(v) if abs(v-round(v))<.05 else v for v in r['i']]
  e=[' '.join(map(str,i)) if any(i) else 0,r['c'][0] if r['c'] else 0,0 if r['o']==s else r['o']]
  if r['k'] is not None:
    k=r['k']
    if k not in seen:
      im=Image.open(f'n/{k:03}.png').convert('RGB');b=io.BytesIO();im.save(b,'WEBP',quality=80,method=6);b=b.getvalue()
      if len(cur)+len(b)>MAX:parts.append(cur);cur=b''
      seen[k]=[len(parts)+1,len(cur),len(b)];cur+=b
    e+=seen[k]
  out[s]=e
parts.append(cur)
for n,p in enumerate(parts,1):open(f'lexora-kapak-paketi-1-{n}.bin','wb').write(p);print(n,len(p))
json.dump(out,open('kapak-harita.json','w'),separators=(',',':'));print(len(out),len(json.dumps(out)))
