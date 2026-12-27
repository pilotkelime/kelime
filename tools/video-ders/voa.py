import json,re,time,hashlib,sys
from duz import *
V=json.load(open(sys.argv[1]));O=V['out'];H={x['n']:x for x in json.load(open('../voa/ham.json'))};N={x[0]:x for x in json.load(open('de0.json'))['n']}
L2=json.load(open('../voa/lexora-voa-ingilizce-lle2-01.json'))['courses'][0]
seen=[]
def les(cid,n,name,k,L,cover,au=None,lvl=2):
    r=O.get(k)
    if not r or 'w' not in r: return None
    S,pg=full(r['w'],L,r['dur']);c=[sum(s[3]==i for s in S) for i in (0,1,2)];seen.append((k,len(S),c,round(r['dur'])))
    o={'lqid':cid+n,'n':name,'lvl':lvl,'tags':['VOA'],'sents':[[s[2]] for s in S],'ts':[[s[0],s[1]] for s in S],'yt':r['v'],'dur':round(r['dur'])}
    if cover:o['cover']=cover
    return o
A=[]
for n in range(1,53):
    t=re.sub(r'\s+',' ',N[n][1]).replace('’',"'");tv=V['tv'].get(str(n),{}) if 'tv' in V else {}
    x=les(7100000004000,n,t,f'1-{n}',V['pg'][str(n)],tv.get('im') or N[n][3],lvl=1 if n<=26 else 2)
    if x:A.append(x)
B=[]
for q in L2['lessons']:
    n=q['lqid']-7100000001000;x=les(7100000001000,n,q['n'],f'2-{n}',q['t'].split('\n'),H.get(n,{}).get('im'),lvl=3)
    if x:B.append(x)
    else: print('L2 video yok:',n);B.append(q)
C=[{'l':'en','n':"VOA Video - Let's Learn English - Level 1",'lqid':7100000004000,'lvl':1,'cat':'Temel Kurslar','cover':A[0].get('cover',''),'desc':"Anna'nın Washington hikâyesi: başlangıç için videolu dersler. Kaynak: learningenglish.voanews.com (kamu malı).",'src':'lexora','lessons':A},
   {**{k:v for k,v in L2.items() if k!='lessons'},'lessons':B}]
C[1]['desc']="Anna'nın hikâyesiyle videolu konuşma dersleri. Kaynak: learningenglish.voanews.com (kamu malı)."
b=json.dumps({'kind':'kelime-dersleri','v':2,'from':'lexora','at':int(time.time()*1000),'courses':C},ensure_ascii=False,separators=(',',':')).encode();open('lexora-video-ingilizce-voa-01.json','wb').write(b)
print(len(A),len(B),len(b),hashlib.sha256(b).hexdigest())
for s in seen: print(*s,end=' | ')
