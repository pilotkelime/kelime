import json,re
B='https://static.lingq.com/media/resources/'
T=open('t.txt').read().split();T=dict(zip(T[::2],T[1::2]));X=json.load(open('x.json'))
dflt='1329630 1017887 1081617 21193 24436 31853 24365 31899 24290 26731 29303 21080 23925 20933 21086 21168 20931 2067232 285960'.split()
out=[];seen=set()
for c in json.load(open('kat.json'))['courses']:
  i=str(c['lqid']);s=c['cover']
  if not s:
    print('kapaksız',c['l'],i,c['n']);continue
  if '.' not in s.rsplit('/',1)[-1] or not s.startswith(B):print('tuhaf',i,s);continue
  s=s[len(B):];d,f=s.rsplit('/',1);b,e=f.rsplit('.',1);seen.add(i)
  if i in X:o=X[i];o=d+o if o[0]=='/' else o
  elif i in T:
    h=T[i];h=h if '.' in h else h+'-orig.webp';o=d+'/'+re.sub(r'_[0-9A-Za-z]+$','',b)+'_'+h
  elif i in dflt:o=d+'/default-course-content.webp'
  else:o=d+'/'+b+'-orig.'+e
  out.append([s,o])
print(len(out),'bilinmeyen kimlik',[k for k in {**T,**X} if k not in seen])
u={};[u.setdefault(s,o) for s,o in out];json.dump([[s,o] for s,o in u.items()],open('/home/claude/kelime/tools/kapak-girdi.json','w'),separators=(',',':'));print(len(u))
