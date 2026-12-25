# Depoda kartı olan yaygın öbekleri okuma önerilerine (phr-<dil>.txt) ekler. python3 oneriye.py <repo> <paket.json ...>
import json,sys,re,collections
REPO=sys.argv[1]; cards={'en':{},'de':{}}
for f in sys.argv[2:]:
    j=json.load(open(f,encoding='utf8'))
    if j['l'] in cards:
        for c in j['cards']:
            if ' ' in c['w']: cards[j['l']][c['w']]=c['card']
ADV=set('up out off down away back apart along forward aside ahead'.split())
BAD=set('''go back|come out|go out|come back|come in|go in|get out|get back|go down|come down|go up|come up|look up|look back|look down|look out|look away|sit up|run out|walk away|move back|go along|come along|only if|so far|right away'''.split('|'))-{'look up','come up','go out','run out','go back','come back','right away','so far','look out','come out'}
# derste çoğu kez öbek olmayan ya da öğretmeye değmeyen dizilişler önerilmez
BAD|=set('out of|a lot|a little|a few|a bit|more than|very much|too much|in front|front door|way out|over here|in the way|as it is|in place|on the side|human being|new year|cup of tea|at work|at home|good afternoon|good night|ice cream|world war|for example|of course|thank you|go to bed|go to sleep|get up|in love|move up|fall down|beschäftigen sich mit|am Anfang'.split('|'))
marker='# Depodan (tools/sozluk-depo/oneriye.py): hazır kartı olan yaygın öbekler'
for l in('en','de'):
    p=f'{REPO}/phr-{l}.txt'; T=open(p,encoding='utf8').read().rstrip('\n'); T=T.split('\n'+marker)[0]
    have=set()
    for x in T.split('\n'):
        if x and x[0]!='#':
            have.add(x.split('\t')[0].replace('*','').replace('~','').lower()); have.add(re.sub(r'\s+',' ',' '.join(t.split('|')[0] for t in x.split('\t')[0].replace('*','').replace('~','').split())).lower())
    out=[]
    for w,c in cards[l].items():
        t=w.split(); pos=c['pos'].split('/')[0].strip(); forms=c.get('forms','')
        if (l=='de' and len(t)>2 and t[1]=='sich') or w.lower() in have or c['freq']<2 or len(t)>5 or w in BAD: continue
        if l=='en':
            verb='–' in forms and pos in('Phrasal verb','Idiom','Phrase','Verb')
            if pos=='Phrasal verb':
                if len(t)==2 and t[1] not in ADV: continue
            elif pos in('Noun','Adjective'): continue
            elif len(t)==2 and c['freq']<3: continue
            out.append(('*' if verb else '')+w)
        else:
            if pos in('Noun','Adjective'): continue
            if '–' in forms and t[-1][0].islower() and re.search(r'(en|ern|eln|un)$',t[-1]):
                if len(t)<3: 
                    if c['freq']<3: continue
                m=forms.split('–')[-1].strip().split(); pp=re.sub(r'[^\wäöüß]','',m[-1]) if m else ''
                out.append(w+'\t'+' '.join(t[:-1]+[t[-1]+('|'+pp if pp and pp!=t[-1] and pp.islower() else '')]))
            elif len(t)==2 and c['freq']<3 : continue
            else: out.append(w)
    open(p,'w',encoding='utf8').write(T+'\n'+marker+'\n'+'\n'.join(out)+'\n')
    print(l,'kart',len(cards[l]),'eklenen',len(out)); print(out[::9])
