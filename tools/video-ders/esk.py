import json,re
V=json.load(open('es.json'))
def words(w):
    o=[]
    for t,a,b in w:
        if re.search(r'[♪\[\]�]',t) or not t.strip(): continue
        if o and not t.startswith(' '): o[-1][0]+=t;o[-1][2]=b;continue
        o.append([t.strip(),a,b])
    for n in range(1,8):
        r=[];i=0
        while i<len(o):
            k=1;key=[x[0].lower() for x in o[i:i+n]]
            while len(key)==n and [x[0].lower() for x in o[i+k*n:i+(k+1)*n]]==key:k+=1
            if k>2: r+=o[i:i+n];i+=k*n
            else: r.append(o[i]);i+=1
        o=r
    return o
def cum(w):
    W=words(w);S=[];c=[]
    for i,x in enumerate(W):
        c.append(x)
        if re.search(r'[.!?…]["”»]?$',x[0]) or (len(c)>=16 and x[0].endswith(',') and len(c)+sum(1 for _ in W[i+1:i+30])>40 and not any(re.search(r'[.!?]$',y[0]) for y in W[i+1:i+12])):
            S.append([c[0][1],c[-1][2],' '.join(y[0] for y in c)]);c=[]
    if c:S.append([c[0][1],c[-1][2],' '.join(y[0] for y in c)])
    return S
if __name__=='__main__':
    print(V['s'])
    for t,r in sorted(V['eo'].items(),key=lambda z:z[1].get('dur',0)):
        if 'w' not in r: print('!!',t,r);continue
        print('##',t,round(r['dur']))
        for a,b,s in cum(r['w']): print(f"{a:.0f}|{s}")
