import json,re,difflib,sys
src=open('de.py').read();i=src.index('def tm');j=src.index('T={');exec(src[i:j],globals())
nz=lambda w:re.sub(r"[^a-z0-9äöüß]",'',w.lower())
O=json.load(open('v5.json'));X=json.load(open('en10.json'));T=json.load(open('tx10.json'))
W=["Darum ist Tanzen","Autarke","Magdeburg","Welche Bedeutung","Eingeschr","Anatomie","Dinosaurier","Woher kommt die Ges","Einfluss","Geschichte des Berl"]
for k in O:
  if k[0] not in 'ED':continue
  x=X[int(k[1:])] if k[0]=='E' else next(t for t in T if t['t'].startswith(W[int(k[1:])]))
  a=[y for q in cues(x['srt']) for y in q[2].split() if nz(y)];w=[]
  for t,b,c in O[k]['w']:
    if w and not t.startswith(' '):w[-1][0]+=t
    else:w.append([t.strip(),b])
  w=[z for z in w if nz(z[0])]
  sm=difflib.SequenceMatcher(None,[nz(y) for y in a],[nz(z[0]) for z in w],autojunk=False);print('##',k,x['t'],round(sm.ratio(),2))
  for g,i1,i2,j1,j2 in sm.get_opcodes():
    if g!='equal':print('   ',round(w[min(j1,len(w)-1)][1]),'ALT:',' '.join(a[i1:i2])[:160],'| SES:',' '.join(z[0] for z in w[j1:j2])[:160],'| önce',' '.join(a[max(0,i1-2):i1]))
