import json,re,time,hashlib,html,sys
import dib
SAY={w:str(i) for i,w in enumerate('cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte'.split())};SAY.update({'un':'1','una':'1','+':'más','-':'menos','=':'igual','x':'por'})
def nz(w):
    w=w.lower();w=w if w in SAY else re.sub(r'[^a-záéíóúüñ0-9]','',w);return SAY.get(w,w)
dib.nz=nz
def ayir(W):
    o=[]
    for t,a,b in W:
        p=re.findall(r'\d+|[+=x-]',t) if re.fullmatch(r'[\s\d+=x.,-]*\d[\s\d+=x.,-]*',t) and re.search(r'\d[x+=-]\d',t) else [t.strip()]
        n=len(p);o+=[[' '+y,a+(b-a)*i/n,a+(b-a)*(i+1)/n] for i,y in enumerate(p)] if n>1 else [[t,a,b]]
    return o
V=json.load(open('spe.json'))
KO={1:'Objetos',2:'Contar hasta diez',3:'Los colores',4:'Sumas y restas',5:'Lo que me gusta hacer',6:'El trabajo de mis padres',7:'Cómo son las personas',8:'Presentarse',9:'Así soy yo',10:'Los días de la semana',11:'Qué estudio y dónde',12:'Los números ordinales',13:'Mi familia',14:'En común con otros',15:'Mi día típico'}
DUZ=[('Y� dos', 'Y dos'), ('aqu� en', 'aquí en'), ('eme, (skips ene), o', 'eme, o'), ('ma7ntilde;ana', 'mañana'), ('toda la manana', 'toda la mañana'), (', mas tiene las', ', pero tiene las'), ('mas o menos', 'más o menos'), ('bibilioteca', 'biblioteca'), ('recojer unos libros', 'recoger unos libros.'), ('antes de mi tiene.. me', 'antes de mí me'), ('con con las', 'con las'), ('en una en una carrera en una carrera', 'en una carrera'), ('dieciseis', 'dieciséis'), ('veintiseis', 'veintiséis'), ('el cardinal', 'el cardenal'), ('punto de visto', 'punto de vista'), ('en que el trabajaba', 'en que él trabajaba'), ('Latino América', 'Latinoamérica'), ('fierro corrobado', 'fierro corrugado'), ('El quiere que', 'Él quiere que'), ('creyó un programa', 'creó un programa'), ('Todo estos', 'Todos estos'), ('para medir Esta', 'para medir. Esta'), ("¡'Es todo!", '¡Es todo!'), ('Sol P..', 'Sol.'), ('José G..', 'José.'), ('Patricia R.,', 'Patricia,'), ('Tenemos la cucharita es', 'Tenemos la cucharita, es'), ('una-una taza', 'una taza'), ('Es de, mide', 'Mide'), ('"luchón.', '"luchón".'), ('algún partido de futbol', 'algún partido de fútbol'), ('depende del país', 'dependiendo del país'), ('doce—el dos', 'doce, el dos'), ('Tejas', 'Texas'), ('el pri-, el número', 'el número'), ('pongámoslo hasta el doceavo', 'pongámoslo, hasta el doceavo'), ('hasta el-,', ''), ('Bueno, bye!', 'Bueno, ¡bye!'), ('nos gusta mucho las manualidades', 'nos gustan mucho las manualidades'), ('que me gustan hacer', 'que me gusta hacer'), ('una, es una muchacha', 'una muchacha'), ('Y… unos', 'Y unos'), ('Y…unos', 'Y unos'), ('en…en Quito', 'en Quito'), ('de la manclúa', 'de la Moncloa'), ('etc. Decía', 'etc. Decía'), (' Adios.', ' Adiós.'), ('de donde soy, les pregunto de donde son', 'de dónde soy, les pregunto de dónde son')]
def temiz(t):
    t=html.unescape(t).replace('¶',' ').replace('“','"').replace('”','"').replace('’',"'")
    t=re.sub(r'\s+',' ',t)
    for a,b in DUZ:t=t.replace(a,b)
    t=re.sub(r'\[[^\]]*\]|\([^)]*\)','',t);t=re.sub(r'(?:(?<=\s)|^)-\s*(?=[A-ZÁÉÍÓÚ¿¡])','',t);t=re.sub(r'\s+',' ',t);t=re.sub(r'\s+([.,!?;:])',r'\1',t);return t.strip()
def bol(t):
    o=[]
    for p in re.split(r'(?<=[.!?…])["»]?\s+(?=[A-ZÁÉÍÓÚÑ¿¡"0-9])',t):
        if o and re.search(r'\b(Sr|Sra|Dr|D\.F|EE\.UU|etc)\.$',o[-1]):o[-1]+=' '+p
        else:o.append(p)
    r=[]
    for s in o:
        while len(s.split())>24:
            w=s.split();ks=[i for i in range(6,len(w)-4) if w[i].endswith((',',';',':','...','…'))]
            if not ks:ks=[i-1 for i in range(8,len(w)-6) if w[i] in('y','pero','que','porque','entonces')]
            if not ks:break
            k=min(ks,key=lambda i:abs(i-min(16,len(w)//2)));r.append(' '.join(w[:k+1]));s=' '.join(w[k+1:])
        if s:r.append(s)
    return r
F=[(int(k[3:]),s) for k,t in sorted(V['T'].items()) if k.startswith('beg') for s in t['S']]
if __name__=='__main__':
    if len(sys.argv)<2:
        for n,s in F: print('##',s['f'],s['n'],s['o'],'|',' / '.join(bol(temiz(V['o'][s['f']]['es']))))
        print(len(F),' '.join(s['f'] for _,s in F))

    else:
        O={}
        for f in sys.argv[1:]:[O.setdefault(k,[]).append({**r,'w':ayir(r['w'])}) for k,r in json.load(open(f)).items() if 'w' in r]
        ATLA={'beg02a','beg02c','beg02d','beg04d','beg10a','beg10b','beg12a'}
        cid=7100000033000;les=[];low=[]
        for i,(n,s) in enumerate(F,1):
            f=s['f']
            if f not in O or f in ATLA:continue
            S=bol(temiz(V['o'][f]['es']))
            if len(S)==1:w=S[0].split();S=[' '.join(w[:len(w)//2]),' '.join(w[len(w)//2:])]
            (ts,ok),en=dib.eniyi(S,O[f])
            if ok<.75:low.append((f,round(ok,2)))
            kim='ejemplo' if f.endswith('ex') else s['n'].split()[0]+', '+re.split(r'[,.] ',s['o'])[0]
            les.append({'lqid':cid+i,'n':f'{KO[n]} ({kim})','lvl':1,'tags':[KO[n]],'sents':[[x] for x in S],'ts':ts,'yt':f'https://media.coerll.utexas.edu/spe/mp4/{f}.mp4','dur':round(en['dur'])})
        gor={}
        for l in les:
            gor[l['n']]=gor.get(l['n'],0)+1
            if gor[l['n']]>1:l['n']=l['n'][:-1]+f" {gor[l['n']]})"
        C=[{'l':'es','n':'Español de verdad: primeros temas','lqid':cid,'lvl':1,'cat':'Temel Kurslar','cover':'','desc':'İspanyolca konuşulan ülkelerden insanlarla kısa başlangıç videoları. Kaynak: Spanish Proficiency Exercises, COERLL, The University of Texas at Austin (CC BY 3.0).','src':'lexora','lessons':les}]
        b=json.dumps({'kind':'kelime-dersleri','v':2,'from':'lexora','at':int(time.time()*1000),'courses':C},ensure_ascii=False,separators=(',',':')).encode();open('lexora-video-ispanyolca-a1-01.json','wb').write(b);print(len(les),len(b),hashlib.sha256(b).hexdigest(),'düşük',low)
