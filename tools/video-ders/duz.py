import re,difflib
ABR=re.compile(r'\b(Mr|Mrs|Ms|Dr|St|U\.S|D\.C|a\.m|p\.m|Prof|vs|No)\.$')
nr=lambda w:re.sub(r"[^a-z0-9']",'',w.lower().replace('’',"'"))
def words(w):
    o=[]
    for t,a,b in w:
        t=t.strip()
        if not t or re.search(r'[♪\[\]�*]|^\(.*\)$',t): continue
        if o and (re.match(r"^[-,.'’?!%]",t) and not re.match(r'^-\s',t)) and len(t)<12: o[-1][0]+=t;o[-1][2]=b or a;continue
        o.append([t,a,b if b is not None else a+.3])
    # takılma: aynı kelime öbeği art arda >3 kez → 2'de bırak
    for n in range(1,9):
        r=[];i=0
        while i<len(o):
            k=1
            while [nr(x[0]) for x in o[i+k*n:i+(k+1)*n]]==[nr(x[0]) for x in o[i:i+n]] and len(o[i+k*n:i+(k+1)*n])==n:k+=1
            if k>3: r+=o[i:i+2*n];i+=k*n
            else: r.append(o[i]);i+=1
        o=r
    return o
def split(s):
    out=[];cur=''
    for p in re.split(r'(?<=[.!?…])["”]?\s+',s):
        cur=(cur+' '+p).strip()
        if ABR.search(cur): continue
        out.append(cur);cur=''
    if cur: out.append(cur)
    return out
def page(L,stop=r'^(Listening Quiz|New Words?|Practice|Writing|Comments|Learning Strategy|Speaking|Conversation\b|Words in|Grammar|Free Materials|Quiz|Activities|_{3,}|Download|Pronunciation|Now you)'):
    out=[];names=set()
    for l in L:
        l=re.sub(r'[\u200b\ufeff]','',l).replace('’',"'").replace('“','"').replace('”','"').strip()
        m=re.match(r"^([A-Z][\w.' &]{0,28}?)\s*(?:\([^)]*\))?\s*:\s*(.*)$",l)
        if m: names.add(m[1]);l=m[2]
        l=re.sub(r'\([^)]*\)|\[[^\]]*\]','',l);l=re.sub(r'\s+',' ',l).strip()
        for s in split(l):
            if len(s.split())>=2: out.append(s)
    return out,names
def merge(w,pg):
    W=words(w);N=[nr(x[0]) for x in W];used=[None]*len(W);C=[]
    for s in dict.fromkeys(pg):
        q=[nr(x) for x in s.split() if nr(x)];m=len(q)
        if m<2: continue
        for i in range(len(W)):
            if N[i]!=q[0] and not(m>3 and i+1<len(N) and N[i+1]==q[1]): continue
            best=max(((difflib.SequenceMatcher(None,q,N[i:i+k],autojunk=False).ratio(),-abs(k-m),k) for k in range(max(1,m-2),m+3) if i+k<=len(N)),default=None)
            if best and best[0]>=(.99 if m<3 else .74 if m<6 else .68): C.append((best[0]*min(m,12)**.5,best[0],i,best[2],s))
    C.sort(key=lambda c:-c[0]);S=[]
    for _,r,i,k,s in C:
        if all(u is None for u in used[i:i+k]):
            for j in range(i,i+k): used[j]=1
            S.append([W[i][1],W[i+k-1][2],s,1])
    i=0
    while i<len(W):
        if used[i]: i+=1;continue
        j=i;t=[]
        while j<len(W) and not used[j]:
            t.append(W[j][0]);j+=1
            if re.search(r'[.?!]["”]?$',W[j-1][0]) and not ABR.search(W[j-1][0]): break
            if j<len(W) and W[j][1]-W[j-1][2]>2.5: break
        x=' '.join(t);S.append([W[i][1],W[j-1][2],x,0]);i=j
    S.sort(key=lambda s:s[0]);return S
FIX=[(r'\bApp?artment','Apartment'),(r'\bapp?artment','apartment'),(r'\b(Katie|Cathy|Kati|Kaity)(?= Weaver|[.,!?]|$)','Caty'),(r'\bMarcia\b','Marsha'),(r'(\d) ,(\d{3})',r'\1\2'),(r'\b1,?400 Irving','1400 Irving'),(r'\bAna\b','Anna'),(r'\bProfessor Bott?\b','Professor Bot'),(r'\bcoworkers\b','co-workers'),(r'\s+([.,?!])',r'\1')]
def fx(s):
    for a,b in FIX:s=re.sub(a,b,s)
    return s
JUNK=re.compile(r"^(Embed share|by VOA|The (code|URL) has|No media source|Direct link|\d+ kbps|Note:|Let's Learn English Lesson|Download)",re.I)
def full(w,L,dur=9e9):
    pg,n=page([l for l in L if not JUNK.search(l)]);S=merge([x for x in w if x[1]<dur-.8],pg)
    # sayfada olup sesten çıkmayan cümleler: önceki ve sonraki komşusu arasındaki boşluğa
    P=[(i,x[0],len(s.split()),x) for i,s in enumerate(pg) for x in S if x[3] and x[2]==s and len(s.split())>=3]
    P.sort(key=lambda p:(p[1],p[0]));sc=[p[2] for p in P];pr=[-1]*len(P)
    for i in range(len(P)):
        for j in range(i):
            if P[j][0]<P[i][0] and P[j][1]<P[i][1]:
                g=sc[j]+P[i][2]-min(6,(P[i][1]-P[j][1])/20)
                if g>sc[i]: sc[i]=g;pr[i]=j
    pos={};i=max(range(len(P)),key=sc.__getitem__) if P else -1
    while i>=0: pos[P[i][0]]=P[i][3];i=pr[i]
    ks=sorted(pos);add=[]
    for a,b in zip(ks,ks[1:]):
        if b-a<2 or b-a>9: continue
        ms=[pg[i] for i in range(a+1,b) if not any(x[2]==pg[i] for x in S)]
        if not ms: continue
        t0,t1=pos[a][1],pos[b][0]
        inside=[x for x in S if not x[3] and x[0]>=t0-.05 and x[1]<=t1+.05]
        need=sum(len(m) for m in ms)/22
        if t1-t0<need*.45 or t1-t0>need*4+12: continue
        for x in inside: S.remove(x)
        tot=sum(map(len,ms));c=t0
        for m in ms: e=c+(t1-t0)*len(m)/tot;add.append([c,min(e,c+len(m)/9+1),m,2]);c=e
    S+=add;S.sort(key=lambda x:x[0]);o=[]
    for a,b,t,m in S:
        t=fx(re.sub(r'\([^)]*\)|^[-–.\s]+','',t).strip());t=re.sub(r'[.,]{2,}(?=\s|$)','.',t) if '...' not in t else t
        if not m and (t in('I','The','A','And','But','So') ): continue
        if not m and t.endswith(','): t=t[:-1]+'.'
        if not re.search(r'[A-Za-z]{2}|\b[AI]\b',t): continue
        if o and a-o[-1][0]<.25 and not m: continue
        a=max(a,o[-1][0]+.05) if o else a
        o.append([round(a,2),round(max(b,a+.4),2),t[0].upper()+t[1:],m])
    o=onar(o,pg)
    return o,pg

CMD={'listen','speak','sure','yes','no','okay','ok','hi','hello','bye','awesome','oh','thanks','wow','great','right','really','well','sorry','please','and','but','so'}
def tk(t): return [nr(x) for x in t.split() if nr(x)]
def icinde(a,b): return any(b[i:i+len(a)]==a for i in range(len(b)-len(a)+1))
def onar(o,pg):
    P=[(tk(s),s) for s in pg];r=[]
    for i,(a,b,t,m) in enumerate(o):
        q=tk(t)
        if m==0 and q and not(len(q)==1 and q[0] in CMD):
            pv=r[-1] if r else None;nx=o[i+1] if i+1<len(o) else None
            if len(q)<=6 and pv and pv[3] and icinde(q,tk(pv[2])) and a-pv[1]<3: pv[1]=max(pv[1],b);continue
            if len(q)<=6 and nx and nx[3] and icinde(q,tk(nx[2])) and nx[0]-b<3: o[i+1]=[a,*nx[1:]];continue
            if len(q)>=3:
                c=[s for p,s in P if icinde(q,p) and len(p)<=len(q)*2.5+2]
                if c: r.append([a,b,fx(min(c,key=len)),1]);continue
        r.append([a,b,t,m])
    d=[]
    for x in r:
        if d and x[2]==d[-1][2] and x[0]-d[-1][0]<1.2: d[-1][1]=x[1];continue
        d.append(x)
    return d
DZ={'"a" and "a"?':'Is that A-N-A?','No. "a" and "an" "a".':'No. A-N-N-A.','"a "-N-A.':'A-N-N-A.','Speak and say':None,'Where are':None,'No. No. No. To have met and talked to someone.':'Know: to have met and talked to someone.','To have or keep an image or idea in your mind of something or someone from the past.':'Remember: to have or keep an image or idea in your mind of something or someone from the past.','Roommate roommate a person who shares a room apartment or house with someone else.':'Roommate: a person who shares a room, apartment or house with someone else.','Work work work the place where you do your job.':'Work: the place where you do your job.','I meet my new boss and my':'I meet my new boss and my co-workers.','But nervous. Caty Weaver.':'I am excited, but nervous.','The "g" at the end of the verb.':'Pronounce the "g" at the end of the verb.','The result sounds like':None,"No, I'm reading for my":"No, I'm reading for my show.",'It okay, Anna.':"It's okay, Anna.",'Make your voice louder for':'Make your voice louder.',"Amelia accepts Anna's apology by saying.":"Amelia accepts Anna's apology.",'Forecast Thank.':None,'Bye for a hug.':None,'So every':None,'You, phone.':None,'The city for walking.':None,'I need to return three':None,'Books to':None,'The house.':None,'Back home.':None,'Yes, I am going to tap':None,'Hello, Miss Weaver.':'Hello, Ms. Weaver.','Now you':'Now you try it.','Try it.':None,'Is to work.':None,'If a job.':None,'Hear you.':None,'Darkness, dark.':None,'My back door some day  Listen.':None,'Welcome to':None,'Roller coaster.':None,'It is 1150.':'It is 11:50.','$5 back.':None,'Hand ball.':None,'To do.':None,'The thermometer':None,'Says':None,'Coworker as sick.':None,'I started the car.':'I started the car.','Break, break.':'Brake! Brake!','Honestly, honestly.':None,'On a...':None,"And now I'm a National Park.":'And now I am at Nationals Park.','Tree house.':None,'Three house.':None,'Her, all right?':None,'Peanut butter banana pancakes.':None,"Let's eat breakfast for dinner dinner.":None,"Let's go":"Let's go!",'On a flip, on a.':None,'Our team made exactly what Miss Weaver wants.':'Our team made exactly what Ms. Weaver wants.','Bye mom!':'Bye, Mom!',"She mustn't":None,'So next time...':'Until next time!','Oh, God!':None,'Indian culture.':None,'I knew.':None,'Try ancient flamingo.':'Try again, Agent Flamingo.','For me, girl.':None,'I had to find out how to get around the':'I had to find out how to get around the city.','Of course I have to feed the birds.':'Of course, I have to feed the birds.',"It's very special coffee.":"It's very special coffee.",'I heard':None,'In sales.':None,'Around over at behind by four from in like through to near':'Around, over, at, behind, by, for, from, in, like, through, to, near.','Washington DC.':None,'Whoo.':None,'Ends.':None,'No, you try it.':'Now you try it.','Til next time.':'Until next time!','Till next time.':'Until next time!','Till next time!':'Until next time!','Mail room.':None,'Mail room?':None,'People watching.':None,'Okay, Anna, start the car.Started the car.':'Okay, Anna, start the car.','City.':None,'Donna!':None,'Honey.':None,'There.':None,'Bangladesh.':None,'Phew!* Until next time!':'Phew! Until next time!','Next time remember to check the right fore…':'Next time remember to check the right forecast.'}
_full=full
def full(w,L,dur=9e9):
    o,pg=_full(w,L,dur);r=[]
    for a,b,t,m in o:
        t=re.sub(r'([a-z!?.])\*+',r'\1',t);t=DZ.get(t,t)
        if t is None or not t.strip(): continue
        if r and r[-1][2]==t and a-r[-1][0]<1.5: continue
        r.append([a,b,t,m])
    return r,pg
TEK=set("listen speak yes no oh okay ok thanks hello hi awesome what sure anna sorry great why yeah right bye good ashley hey remember please wow pete woohoo ooh really surprise nothing stop taxi hmm yay marsha well help exactly interesting yummy ouch penelope answer nervous whoo huh cat a-n-n-a jonathan amelia kelly mom".split())
SARKI=re.compile(r"this land (is|was)|my land|redwood forest|gulf stream|every (breath|move|bond|step) you|I'll be watching you|ribbon of highway",re.I)
_f2=full
def full(w,L,dur=9e9):
    o,pg=_f2(w,L,dur);r=[]
    for a,b,t,m in o:
        t=re.sub(r'(?<=[a-z][.!?])(?=[A-Z])',' ',t).replace('Time. C.','Time.').replace('"*','"')
        if SARKI.search(t): continue
        q=tk(t)
        if m==0 and len(q)==1 and q[0] not in TEK: continue
        if not re.search(r'[.!?…"\-:,]$',t): t+='.'
        p=split(t)
        if len(p)>1 and len(q)>12:
            n=sum(map(len,p));x=a
            for y in p: e=x+(b-a)*len(y)/n;r.append([round(x,2),round(e,2),y,m]);x=e
        else: r.append([a,b,t,m])
    return r,pg
DZ.update({'I give out.':None,'Miss Leaver.':None,'Uh, hype places.':'Uh, high places.','You can leave, but then you.':None,'United States brings together barbecue lovers from all over the country.':'The United States brings together barbecue lovers from all over the country.','On one.':None,'Kave uses this when he says.':'Kave uses this when he says:',"And you know that it'm ready.":None,'Afraid of beef.':None,'I am.':'I am.','For example, when we were little girls tells us when.':'For example, "when we were little girls" tells us when.','And even though, can signal an adverb, they will match you to the perfect trainer.':'They will match you to the perfect trainer.','Out there.':None,'In this weaver.':None,'Your movie.':None,'Can or.':None,'This was.':None,'The word "talk" is usually used for conversations between two or more people and in formal situations such as between friends or family.':'The word "talk" is usually used for conversations between two or more people and in informal situations, such as between friends or family.','Speak is usually used for one-way communication such as presentations, formal situations such as a boss speaking with her workers to talk about language ability and in polite requests.':'"Speak" is usually used for one-way communication such as presentations, in formal situations such as a boss speaking with her workers, to talk about language ability, and in polite requests.','The environment.':None,'One of a kind pieces.':None,'On the stuff.':None,'And I know.':'I do.','Super power!':None,'Super power.':None,'Of people.':None,'Evil on his lecture.':None,'No. Barracutas?':'No. Barracudas?','No. Caranas?':'No. Piranhas?','Five block area.':None,'We learned.':None,'Oh, fine.':None})
