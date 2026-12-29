import json,sys
d=json.load(open(sys.argv[1]));n=0
for c in d['courses']:
  for l in c['lessons']:
    n+=1
    for (a,b),s in zip(l['ts'],l['sents']):
      w=len(s[0].split());r=(b-a)/w
      if (r>1.6 and b-a>7) or r<.13 : print(l['n'],l['yt'][-26:],a,b,s[0][:70])
print(n)
