import json,re,time,hashlib
from esk import cum,V
src=open('de.py').read();ns={};exec(src[:src.index('T={')].replace("if 1: D=json.load(open('de0.json'))['de'];F={}","F={}").split("def tit")[0].replace("for i,w in enumerate","for i,w in []and enumerate"),ns)
cues,sents=ns['cues'],ns['sents']
R=[('llamadas Domus','llamadas domus'),('las insulae','las ínsulas'),('Cada insula','Cada ínsula'),('los llamados Tabernet','las llamadas tabernae'),('se llevaba a la escalera','se llevaba la escalera'),('2 a 4 pisos','dos a cuatro pisos'),
('una trácega oxígeno de un 0,13%','una traza de oxígeno de un 0,13%'),('de la arrederación','de la radiación'),('Entonces, es Marte habitable.','Entonces, ¿es Marte habitable?'),('Marte Primitivo','Marte primitivo'),
('estamos aquí y como la mayoría','estamos aquí y, como la mayoría,'),('Entre más sabemos mejor podemos','Entre más sabemos, mejor podemos'),('nuestro gar dulce hogar','nuestro hogar, dulce hogar'),
('¿La Tierra?',None),('los plataformas petrolíferas en el Tamar','las plataformas petrolíferas en alta mar'),('los vientos océanos','los vientos oceánicos'),('Mediendo','Midiendo'),('como el niño','como El Niño'),('evitan marejadas','eviten marejadas'),('derramios de petróleo cuando ocurre','derrames de petróleo cuando ocurren'),
('Sarfrider','Surfrider'),('100 reifel','100 torres Eiffel'),('Protegamos el océano, cambiamos','Protejamos el océano, cambiemos'),('100 mil mamíferos','100.000 mamíferos'),
('los niveles del mar sube','el nivel del mar sube'),('terminen los océanos','termine en los océanos'),('puede subir a 1.2 metros','puede subir a 1,2 metros'),('otros están trabajando','otras están trabajando'),('pero, escucha, es mejor','pero, escucha: es mejor'),
('la orientación de la tierra','la orientación de la Tierra'),('Nuestras sociedades industri han cambiado a nuestros alrededores','Nuestras sociedades industriales han cambiado nuestros alrededores'),('gases de efecti invernadero','gases de efecto invernadero'),('la tierra se está calentando','la Tierra se está calentando'),
('será mejor que buscas un paraguas','será mejor que busques un paraguas'),('Un cielo lleno de truenos, nubes oscuras,','¿Un cielo lleno de truenos y nubes oscuras?'),('¿Un cielo lleno de truenos y nubes oscuras? será','¿Un cielo lleno de truenos y nubes oscuras? Será'),('se enfrien a la tierra protegiéndola','enfrían la Tierra protegiéndola'),('la calientan como','la calientan como'),('recibe la tierra','recibe la Tierra'),('lubosos','nubosos'),('Ha!','¡Ja!'),
('un grado a Fahrenheit','un grado Fahrenheit'),('5 grados podrían','Cinco grados podrían'),('gases invernadero','gases de efecto invernadero'),('Para darte un ejemplo, alguna vez has usado ropa negra en la playa, no es buena idea.','Para darte un ejemplo, ¿alguna vez has usado ropa negra en la playa? No es buena idea.'),('para ti o la tierra','para ti ni para la Tierra'),('Glacieres que se enc, cambio','Glaciares que se encogen, cambios'),('buscar remedio ya','buscar remedio, ¡ya!'),
('capa de osono','capa de ozono'),('partículas de aerosol, aerosoles, son diminutos y son poderosos','partículas de aerosol. Los aerosoles son diminutos y son poderosos'),
('rojo amarillo y verde','rojo, amarillo y verde'),('conchas ni siquiera','conchas, ni siquiera'),('barachoques','parachoques'),('pellets de plásticos','pellets de plástico'),('Los pelets','Los pellets'),('los Pélix de plástico','los pellets de plástico'),('los pelez de plástico y se obliga','los pellets de plástico y para que se obligue'),('South Rider Foundation','Surfrider Foundation'),('porta-contenedor','portacontenedores'),
('contribuyen aproximadamente','aportan aproximadamente'),('de dulce extra del hielo que se derrite, puede también','El agua dulce extra del hielo que se derrite puede también'),
('la misión AM','la misión AAM'),('La misión AM','La misión AAM'),('la EFEA','la FAA'),
('¿Alguna vez estás preguntado','¿Alguna vez te has preguntado'),('¿Quién podría hacer más','Quizá haga más'),('Quizá haga más de lo que piensas?','Quizá haga más de lo que piensas.'),('no se ayudan a hacer','nos ayudan a hacer'),('el ánimo de la atmósfera y cómo responde las','la dinámica de la atmósfera y cómo responde a las'),('la sonda de luz','la onda de luz'),('mirar la tierra del espacio','mirar la Tierra desde el espacio'),('Para estudios los vientos','Para estudiar los vientos'),('los zonos de microondas','los hornos de microondas'),('esas zonas de luz','esas ondas de luz'),('lo cual provocan','lo cual provoca'),('RAPIS-K','RapidScat'),('Raviskat','RapidScat'),('Rápizcat','RapidScat'),('Rápiz Cat','RapidScat'),('el máximo partido','el máximo partido'),('lo ponemos todos juntos','lo ponemos todo junto'),
('Barshtow','Barstow'),('del Die Sen','del DSN'),('recorridos sin presentaciones','recorridos y presentaciones'),('señales de radioexternas','señales de radio externas'),('No te vayas de la tierra','No te vayas de la Tierra'),(', visita go.nasa.gov/about_dsn','.'),
('Subtítulos realizados por la comunidad de Amara.org',''),(' del Niño',' de El Niño')]
SEL=[('WIKITONGUES- Azariah','Azariah, de Honduras',2),('WIKITONGUES- Regina','Regina, de Puerto Rico',2),('NASA Misión a la Tierra','Misión a la Tierra',3),('Las Nubes','Las nubes',3),('La Tierra Tiene Fiebre','La Tierra tiene fiebre',3),('Los Sospechosos','Los sospechosos de siempre',3),('Los Vientos Oceánicos','Los vientos oceánicos',3),('La botella','La botella de plástico',3),('NASA Me llamo','Me llamo Aerosol',3),('¿Es Marte','¿Es Marte habitable?',3),('Aumento del Nivel','El aumento del nivel del mar',3),('Hielo de','El hielo de Groenlandia',3),('La vida cotidiana','La vida cotidiana en la antigua Roma',4),('¿Qué es la Red','¿Qué es la Red de Espacio Profundo?',4),('El Niño','El Niño',4),('Contaminación de grán','Gránulos de plástico en el océano',4),('RapidScat','Midiendo vientos desde el espacio',4),('Manual de','El espacio aéreo del futuro',4)]
def fx(s):
    for a,b in R:
        if a in s:
            if b is None: return ''
            s=s.replace(a,b)
    return re.sub(r'\s+',' ',s).strip()
les=[];cid=7100000020000;used=set()
for i,(p,n,lv) in enumerate(SEL,1):
    x=next(x for x in V['ep'] if x['t'].startswith(p));S=sents(cues(x['srt'])) if x.get('srt') else cum(V['eo'][x['t']]['w'])
    o=[]
    for a,b,t in S:
        t=fx(t)
        if not t: continue
        t=t[0].upper()+t[1:] if o and re.search(r'[.!?…]$',o[-1][2]) else t
        a=max(a,o[-1][0]+.05) if o else a;o.append([round(a,2),round(max(b,a+.4),2),t])
    les.append({'lqid':cid+i,'n':n,'lvl':lv,'tags':['Video'],'sents':[[s[2]] for s in o],'ts':[[s[0],s[1]] for s in o],'yt':x['v'].split('?')[0].replace("'",'%27'),'dur':round(x['d']),'cover':(x.get('th') or '').split('?')[0]})
    print(n,lv,x['lic'],len(o),max(len(s[2].split()) for s in o),les[-1]['yt'][-40:])
C={'l':'es','n':'Vídeos cortos en español','lqid':cid,'lvl':3,'cat':'Bilim ve Teknoloji','cover':les[2]['cover'],'desc':'NASA, Terra X, WMO, Surfrider ve Wikitongues’tan kısa İspanyolca videolar (kamu malı ve CC BY, Wikimedia Commons).','src':'lexora','lessons':les}
b=json.dumps({'kind':'kelime-dersleri','v':2,'from':'lexora','at':int(time.time()*1000),'courses':[C]},ensure_ascii=False,separators=(',',':')).encode();open('lexora-video-ispanyolca-01.json','wb').write(b);print(len(b),hashlib.sha256(b).hexdigest())
for l in (les[0],les[1],les[14],les[16],les[3]): print('##',l['n'],[s[0] for s in l['sents']][:9])
