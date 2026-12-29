# 29.12: dil başına 10 tam ders (video + ses + metin). python3 on.py
import json,re,time,hashlib,html
import spe,dib
src=open('de.py',encoding='utf8').read();i=src.index('def tm');j=src.index('T={');exec(src[i:j],globals())
X=json.load(open('en10.json'))+json.load(open('off.json'));T=json.load(open('tx10.json'))
DE=["Darum ist Tanzen","Autarke","Magdeburg","Welche Bedeutung","Eingeschr","Anatomie","Dinosaurier","Woher kommt die Ges","Einfluss","Angkor - Z"]
D=[ # İngilizce
('How does turbulence occur on aircrafts and is it dangerous.','How does turbulence occur on aircraft, and is it dangerous?'),('[rumble] ',''),('esp. their','especially their'),('air turbulences occur','air turbulence occurs'),
('foodstore','food stall'),('sushi Off they set','sushi. Off they set'),
('Taking better photos made simple These are Mary and Paul They','Taking better photos made simple. These are Mary and Paul. They'),("Mary know's","Mary knows"),('some other photos','some of her photos'),('litterally mean ','literally means '),('us reflect the','us reflects the'),('lens capture ','lens captures '),("That's what form ","That's what forms "),('important one are','important ones are'),('sensivity','sensitivity'),('It control ','It controls '),("lens When","lens. When"),('Mary want ','Mary wants '),('she need ','she needs '),('Mary draw ','Mary draws '),('ratio", specify','ratio", specifies'),('spit second','split second'),('lenght','length'),('more light enter ','more light enters '),('car drive to the photo','car drives through the photo'),('it just apear','it just appears'),('Mary move ','Mary moves '),('when using long exposure time,','when using long exposure times,'),('Mary only need ','Mary only needs '),('car come out','car comes out'),('"ISO", come into','"ISO", comes into'),('the photo "skin type", and determine','the photo\'s "skin type", and determines'),('camera react ','camera reacts '),('the photo as something call "noise"','the photo has something called "noise"'),('Mary specify ','Mary specifies '),('camera figure ','camera figures '),('the perfect settings for','the perfect setting for'),('photographer react to prevail light conditions, use average values, and accept','photographer reacts to prevailing light conditions, uses average values, and accepts'),
('Neptun.','Neptune.'),('Fueled by nuclear fission, the Sun and its light','Fueled by nuclear fission, the Sun emits light'),('comets are believed to come from.','comets are believed to come from,'),('vacation But','vacation. But'),('hidden in depths','hidden in the depths'),
('stay calm while flying','stay calm when flying'),('girlfriend again But','girlfriend again. But'),('forehead Soon','forehead. Soon'),('body We sense','body. We sense'),('concious','conscious'),('dialate saliva','dilate, saliva'),("supply he can't","supply, he can't"),('stomach He shakes','stomach. He shakes'),('halt Dizzyness','halt. Dizziness'),('change them Before','change them. Before'),('to take off.','to takeoff.'),
('Everyday, she','Every day, she'),('therefore need to only to briefly','therefore only needs to briefly'),('The fairs are','The fares are'),('NFC service and','NFC surface and'),('principle sights','principal sights'),
('explained simply Every','explained simply. Every'),('experiences:... ...doctor','experiences: doctor'),('get an better','get a better'),('-\u00ad‐','–'),('accessable','accessible'),('stored in places... ... that','stored in places that'),('together... ... by','together by'),
('He‘s','He\'s'),('it‘s waaaaay','it\'s way'),
('Weil sie langsam sind','Weil sie so langsam sind'),('jetzt alle Kerzen Licht','jetzt alle Kerzen ihr Licht'),('der erste und letzte Buchstabe','der erste und der letzte Buchstabe'),('flächendenkend','flächendeckend'),
('Seit Herbst 1910 Jahr tobte','Seit Herbst 1910 tobte'),]
used=set()
def dz(t):
    t=t.replace('\u00ad','')
    for a,b in D:
        a=a.replace('\u00ad','')
        if a in t:used.add(a);t=t.replace(a,b)
    return re.sub(r'\s+',' ',t).strip()
def ders(x,ek=()):
    c=cues(x['srt'])
    # düzeltmeler altyazı sınırını aşabilir: önce cümle kur, düzelt, sonra yeniden böl
    s=[]
    for a,b,t in sents(c):
        t=dz(t);p=re.split(r'(?<=[a-zäöüß)“"][.!?])\s+(?=[A-ZÄÖÜ„"])',t);n=sum(map(len,p));y=a
        for q in p:e=y+(b-a)*len(q)/n;s.append([round(y,2),round(e,2),q]);y=e
    # "..." ile bölünen cümleyi birleştir
    o=[]
    for q in s:
        if o and (o[-1][2].endswith('...') or q[2].startswith('...') or (q[2][0].islower() and not re.search(r'[.!?]["”]?$',o[-1][2]))):o[-1][1]=q[1];o[-1][2]=(o[-1][2]+' '+q[2]);o[-1][2]=dz(o[-1][2])
        else:o.append(q)
    return o
def v480(x):
    u=[d[-1] for d in x['dv'] if '480p.vp9.webm' in d[-1] and 'fmp4' not in d[-1]]
    return (u or [x['u'].split('?')[0]])[0].replace("'",'%27')
def L(cid,i,n,lv,s,yt,dur,tag,cover=''):
    o={'lqid':cid+i,'n':n,'lvl':lv,'tags':[tag],'sents':[[q[2]] for q in s],'ts':[[q[0],q[1]] for q in s],'yt':yt,'dur':round(dur)}
    if cover:o['cover']=cover
    return o
C=[]
EN=[(11,'The Offside Rule'),(4,'The Solar System'),(1,'The Real Way to Eat Sushi'),(0,'What Is Airplane Turbulence?'),(5,'How to Stay Calm While Flying'),(2,'How to Take Better Photos'),(3,'What Is Labor Day?'),(7,'What Is NFC?'),(9,'What Is Open Data?')]
cid=7100000040000;l=[L(cid,k,n,3,ders(X[i]),v480(X[i]),X[i]['d'],'simpleshow',X[i]['th'].split('?')[0]) for k,(i,n) in enumerate(EN,1)]
C.append({'l':'en','n':'Short English Videos','lqid':cid,'lvl':3,'cat':'Bilim ve Teknoloji','cover':l[0].get('cover',''),'desc':'Günlük konuları üç dakikada anlatan çizimli videolar. Kaynak: simpleshow foundation, Wikimedia Commons (CC BY 3.0, CC BY-SA 3.0/4.0).','src':'lexora','lessons':l})
cid=7100000041000;l=[]
for k,w in enumerate([DE[z] for z in (0,8,1,5,2,3,4,6,7,9)],1):
    x=next(t for t in T if t['t'].startswith(w));l.append(L(cid,k,re.sub(r'(\s*\(CC[^)]*\))?\.webm$','',x['t']),3 if k<7 else 4,ders(x),v480(x),x['d'],'Terra X',(x['th'] or '').split('?')[0]))
C.append({'l':'de','n':'Terra X: Mensch, Tier und Geschichte','lqid':cid,'lvl':3,'cat':'Bilim ve Teknoloji','cover':l[0]['cover'],'desc':'İnsan, doğa ve tarih üzerine kısa belgesel videolar. Kaynak: ZDF/Terra X, Wikimedia Commons (CC BY 4.0, CC BY-SA 4.0).','src':'lexora','lessons':l})
O=json.load(open('int.json'));cid=7100000034000;l=[]
AD={'int01ex':'Presentar a una persona','int02ex':'La hora','int03ex':'Los días de entre semana','int03b':'Un día perfecto (José, Venezuela)','int04ex':'Las estaciones del año','int06ex':'Platillos típicos','int07ex':'Tomar un taxi','int09ex':'Ir de compras','int10ex':'Viajar en tren por España','int11ex':'Un concierto'}
SD=[('trabajan ls semana','trabajan la semana'),('De esta maner el comer se convierte en experiencia','De esta manera el comer se convierte en una experiencia'),("'",'"')]
for k,(f,n) in enumerate(AD.items(),1):
    t=spe.V['o'][f]['es'];t=spe.temiz(t)
    for a,b in SD:t=t.replace(a,b)
    S=spe.bol(t);ts,ok=dib.hizala(S,spe.ayir(O[f]['w']),O[f]['dur']);print(f,round(ok,2),end=' ')
    l.append(L(cid,k,n,3,[[a,b,s] for (a,b),s in zip(ts,S)],f'https://media.coerll.utexas.edu/spe/mp4/{f}.mp4',O[f]['dur'],'Español de verdad'))
C.append({'l':'es','n':'Español de verdad: vida diaria','lqid':cid,'lvl':3,'cat':'Temel Kurslar','cover':'','desc':'Günlük hayattan kısa İspanyolca videolar. Kaynak: Spanish Proficiency Exercises, COERLL, The University of Texas at Austin (CC BY 3.0).','src':'lexora','lessons':l})
b=json.dumps({'kind':'kelime-dersleri','v':2,'from':'lexora','at':int(time.time()*1000),'courses':C},ensure_ascii=False,separators=(',',':')).encode();open('lexora-video-tam-01.json','wb').write(b);print('\n',[len(c['lessons']) for c in C],len(b),hashlib.sha256(b).hexdigest())
print('kullanılmayan',[a for a,_ in D if a.replace('\u00ad','') not in used])
