#!/usr/bin/env python3
"""Lexora kök bağı denetimi (v834).  Kullanım: python3 denetim.py kokler.json[.gz] cikti-klasoru
Girdi: uygulamanın Drive'a koyduğu güncel bağ listesi (format lexora-roots-v1) ya da eski sözlük dışa aktarımı (lexora-claude-v1).
Çıktı: kok-<tarih>.json (lexora-root-fix-v1; YALNIZ üç bağımsız kaynağın oybirliğiyle kesinleşen işlemler) ve kok-inceleme.json (emin olunamayanlar; uygulanmaz).
Kaynaklar (kaynak.py): İngilizce lemminflect + spaCy lookups + simplemma; Almanca spaCy lookups + simplemma + HanTa; Rusça pymorphy3 + spaCy + simplemma.
Kurulum: pip install simplemma lemminflect pymorphy3 pymorphy3-dicts-ru spacy-lookups-data HanTa
İlke: yanlış bağ, eksik bağdan kötüdür. Şüphede işlem yazılmaz."""
import sys,gzip,json,collections,re,os,datetime
import kaynak as src
def load(p):
    d=json.load(gzip.open(p,'rt',encoding='utf-8') if p.endswith('.gz') else open(p,encoding='utf-8'))
    if d.get('format')=='lexora-roots-v1': return {r[0]:dict(link=r[1],typ=r[2],nolink=r[3],s=r[4],own=r[5],w=r[6]) for r in d['rows']}
    W={}
    for k,w in d['words'].items():
        if '#' in k or w.get('sn') or ' ' in k.split(':',1)[1]: continue
        W[k]=dict(link=w.get('of') or w.get('lem') or '',typ=1 if w.get('of') else 2 if w.get('lem') else 0,nolink=w.get('nolink') or 0,s=w.get('s') or 0,own=1 if (w.get('note') or w.get('img') or w.get('imgs') or w.get('cfx')) else 0,w=w.get('w') or '')
    return W
SRC={'en':('lemminflect','spacy','simplemma'),'de':('spacy','simplemma','hanta'),'ru':('pymorphy','spacy','simplemma')}
memo={}
def info(l,f):
    """-> (sup: kök->kaynaklar, selfs: biçimin kendisini kök sayan kaynaklar, known)"""
    if (l,f) in memo: return memo[(l,f)]
    sup=collections.defaultdict(set);selfs=set();known=False
    if l=='en':
        for p,s in src.lemi(f).items():
            known=True
            for x in s:
                if x==f: selfs.add('lemminflect:'+p)
                else: sup[x].add('lemminflect')
        for nm,s in(('spacy',src.spacy_(l,f)),('simplemma',src.simpl(l,f))):
            if s: known=True
            for x in s:
                if x==f: selfs.add(nm)
                else: sup[x].add(nm)
    else:
        fs=(('spacy',src.spacy_(l,f)),('simplemma',src.simpl(l,f)),('hanta',src.hanta(f))) if l=='de' else (('pymorphy',src.pym(f)),('spacy',src.spacy_(l,f)),('simplemma',src.simpl(l,f)))
        g=f.replace('ё','е')
        for nm,s in fs:
            if s and nm!='hanta': known=True
            for x in s:
                x=x.replace('ё','е')
                if x==g: selfs.add(nm)
                else: sup[x].add(nm)
    memo[(l,f)]=(sup,selfs,known);return memo[(l,f)]
def lexeme(l,x):
    sup,selfs,known=info(l,x)
    strong={r for r,s in sup.items() if len(s)>=2 or 'lemminflect' in s or 'pymorphy' in s}
    s=set(strong)
    if selfs or not known or not strong: s.add(x)
    return s,strong,set(sup)-strong
def unanimous(l,f):
    """Üç kaynağın üçü de aynı tek kökü veriyor ve hiçbiri biçimin kendisini kök saymıyorsa o kök; değilse None."""
    sup,selfs,known=info(l,f)
    if selfs or not known: return None
    full=[r for r,s in sup.items() if all(n in s for n in SRC[l])]
    if len(full)!=1 or len(sup)!=1: return None
    r=full[0]
    rs,rself,rk=info(l,r)   # kökün kendisi de kök olarak bilinmeli
    if not rself and rk and rs: return None
    return r
def dist1(a,b):
    """yazım varyantı mı (vapour/vapor, organise/organize, sceptical/skeptical, centre/center): yalnız bilinen İngiliz/Amerikan kalıpları"""
    v=lambda x:x.replace('ou','o').replace('ise','ize').replace('isa','iza').replace('yse','yze').replace('ll','l').replace('re','er').replace('ae','e').replace('sk','sc').replace('ß','ss')
    return a!=b and v(a)==v(b)
def regular_en(r0,f):
    """f, r0'ın KURALLI çekimi mi (ünsüz ikizleme kuralı dahil)? cod→coded kurallı değildir (codded olurdu); program→programmed kurallıdır."""
    V='aeiou';out={r0+'s',r0+'es'};cvc=len(r0)>=3 and r0[-1] not in V+'wxy' and r0[-2] in V and r0[-3] not in V
    mono=sum(1 for i,c in enumerate(r0) if c in V and (i==0 or r0[i-1] not in V))<=1
    if r0.endswith('e'): out|={r0+'d',r0[:-1]+'ing',r0+'r',r0+'st'}
    elif r0.endswith('y') and len(r0)>1 and r0[-2] not in V: out|={r0[:-1]+'ies',r0[:-1]+'ied',r0+'ing',r0[:-1]+'ier',r0[:-1]+'iest'}
    else:
        if cvc: out|={r0+r0[-1]+'ed',r0+r0[-1]+'ing',r0+r0[-1]+'er',r0+r0[-1]+'est'}
        if not (cvc and mono): out|={r0+'ed',r0+'ing',r0+'er',r0+'est'}
    return f in out
# 23.12.2026'da gözle bakıldı: eş sesli ya da kök kartı başka anlamda (armer 'yoksul' ↛ Arm 'kol'); araç bunlara dokunmaz
ELLE={'de:'+x for x in 'planet weiteres weitere weiterer weiteste meinte gemeint blättert linker linke cooles coole dritte freundet frischt schmerzt spritzte denen nähere armer armes klappe strecke verstand vertraut vertraute wacht wache das'.split()}|{'en:programmed'}
def valid_root(W,k,rk):
    r=W.get(rk);return bool(r) and rk!=k and not r['link'] and r['s']!=3
def main(inp,out,skip=()):
    W=load(inp);ops=[];rev=[];late=[];st=collections.Counter()
    kids=collections.Counter(w['link'] for w in W.values() if w['link'])
    for k,w in W.items():
        l,f=k.split(':',1)
        if k in ELLE: continue
        if l not in SRC or ' ' in f or not re.fullmatch(r"[^\W\d_]+(?:[-’'][^\W\d_]+)*",f): continue
        if w['nolink']==1: st['elle ayrılmış (dokunulmadı)']+=1;continue
        link=w['link']
        if link:
            if ' ' in link.split(':',1)[1]: st['kökü öbek (dokunulmadı)']+=1;continue
            if link not in W:
                u=unanimous(l,f);to=l+':'+u if u and valid_root(W,k,l+':'+u) and not kids[k] else ''
                ops.append(dict(k=k,**{'from':link},to=to,why='kopuk bağ',gone=1));st['kopuk bağ onarıldı']+=1;continue
            r0=link.split(':',1)[1]
            if re.fullmatch(re.escape(r0)+"[’']s",f): st['doğru (iyelik)']+=1;continue
            # Ters bağ (Katze→Katzen, müde→müden): üç kaynak da KÖKÜ bu kelimenin çekimi sayıyor. İşlem YAZILMAZ: seviye kökten okunur, çevirince kelimenin eski seviyesi görünür (4 → 1)
            if unanimous(l,r0)==f: rev.append(dict(k=k,link=link,why='ters bağ'));st['ters bağ (inceleme)']+=1;continue
            if ' ' in r0 or r0.startswith('-') or r0.endswith('-'): rev.append(dict(k=k,link=link,why='kök öbek/ek'));st['inceleme']+=1;continue
            a,astrong,aweak=lexeme(l,f);b,bstrong,bweak=lexeme(l,r0)
            sup,selfs,known=info(l,f);rk_=info(l,r0)[2]
            if not known and not rk_: st['bilinmeyen kelime (dokunulmadı)']+=1;continue
            # Aynı sözcüğün başka ÇEKİMİNE bağlı (geht→geh, sagt→sag): üç kaynak da tek başka kökte birleşiyor, o kök kart ve serbest → köke bağla
            full=[t for t,x in sup.items() if len(x)==3]
            if a&b and r0 not in sup and len(full)==1 and full[0]!=f and l+':'+full[0] in W and k not in ELLE:
                if not kids[k]: late.append(dict(k=k,**{'from':link},to=l+':'+full[0],why='yanlış kök'));continue
                rev.append(dict(k=k,link=link,why='çekime bağlı ama başkalarının kökü',oneri=full[0]));st['inceleme']+=1;continue
            if a&b:
                lexical=[x for x in selfs if x.startswith('lemminflect:')] if l=='en' else []
                if lexical and r0 in astrong: rev.append(dict(k=k,link=link,why='ayrı sözcük olabilir',pos=lexical));st['doğru ama ayrı sözcük olabilir (inceleme)']+=1
                else: st['doğru']+=1
                continue
            selfn=len([x for x in selfs if not x.startswith('lemminflect:')])+(1 if any(x.startswith('lemminflect:') for x in selfs) else 0)
            weak=bool((a|aweak)&(b|bweak))
            # Ters/türeme bağ (kaufen→kauf, start→star, wiener→wien): biçim en az iki kaynakta kendi başına kök ve hiçbir kaynak onu bu köke bağlamıyor
            if weak and selfn>=2 and r0 not in sup and not dist1(f,r0):
                ops.append(dict(k=k,**{'from':link},to='',why='türeme (çekim değil)'));st['türeme bağı → ayrı kelime']+=1;continue
            u=unanimous(l,f)
            # Zayıf örtüşme (park "parken"in emir kipi sayılıyor) ama üç kaynak da tek başka kökte birleşiyor: ikinci turda, ayırmalardan sonra bağlanır
            if weak and u and r0 not in sup and not kids[k] and not (l=='en' and regular_en(r0,f)):
                late.append(dict(k=k,**{'from':link},to=l+':'+u,why='yanlış kök'));continue
            if weak: rev.append(dict(k=k,link=link,why='zayıf destek'));st['zayıf (inceleme)']+=1;continue
            if u and l=='en' and regular_en(r0,f) and any(x in ('lemminflect:VERB',) for x in info(l,r0)[1]):
                rev.append(dict(k=k,link=link,why='iki kök de olabilir',oneri=u));st['iki kök de olabilir (inceleme)']+=1;continue
            if u and valid_root(W,k,l+':'+u) and not kids[k]:
                ops.append(dict(k=k,**{'from':link},to=l+':'+u,why='yanlış kök'));st['yanlış kök → doğru köke']+=1;continue
            if not sup and known and selfn>=2 and info(l,r0)[2] and dist1(f,r0): rev.append(dict(k=k,link=link,why='yazım varyantı olabilir'));st['yazım varyantı (inceleme)']+=1;continue
            if not sup and known and selfn>=2 and info(l,r0)[2]:
                ops.append(dict(k=k,**{'from':link},to='',why='türeme (çekim değil)'));st['türeme bağı → ayrı kelime']+=1;continue
            rev.append(dict(k=k,link=link,why='kök tutmuyor, kaynaklar oybirliğinde değil',sup={x:sorted(s) for x,s in sup.items()}));st['inceleme']+=1
        elif w['s'] in (1,2) and not w['nolink'] and not kids[k]:
            u=unanimous(l,f)
            if u and valid_root(W,k,l+':'+u):
                ops.append(dict(k=k,**{'from':''},to=l+':'+u,why='eksik bağ'));st['eksik bağ kuruldu']+=1
    # İkinci tur: önce ayırmalar uygulanmış sayılır (telefon da sırayla uygular), sonra kökü artık serbest olanlar bağlanır
    for o in ops:
        if not o['to']: W[o['k']]['link']=''
    for o in late:
        if valid_root(W,o['k'],o['to']): ops.append(o);st['yanlış kök → doğru köke']+=1
        else: rev.append(dict(k=o['k'],link=o['from'],why='doğru kök kart değil ya da bağlı',oneri=o['to']));st['inceleme']+=1
    # onayli.json: gözle incelenip doğru bulunan bağlar {kelime: kök}; bağ sonradan değişirse kelime yeniden incelemeye düşer
    onay=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'onayli.json'),encoding='utf-8'))
    n=len(rev);rev=[x for x in rev if onay.get(x['k'])!=x['link']];st['elle onaylı (incelemeden düştü)']=n-len(rev)
    ops.sort(key=lambda o:1 if o['to'] else 0)
    if skip:
        done=set()
        for fn in skip:
            done|={x['k'] for x in json.load(open(fn,encoding='utf-8'))['ops']}
        ops=[o for o in ops if o['k'] not in done]
    os.makedirs(out,exist_ok=True);d=datetime.datetime.now().strftime('%Y%m%d-%H%M')
    json.dump({'format':'lexora-root-fix-v1','at':d,'ops':[{'k':o['k'],'from':o['from'],'to':o['to'],**({'gone':1} if o.get('gone') else {})} for o in ops]},open(os.path.join(out,'kok-%s.json'%d),'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
    json.dump({'ops':ops,'inceleme':rev,'ozet':st},open(os.path.join(out,'kok-inceleme.json'),'w',encoding='utf-8'),ensure_ascii=False,indent=0)
    for a,b in st.most_common(): print('%6d  %s'%(b,a))
    print('işlem',len(ops),'inceleme',len(rev));return ops
if __name__=='__main__': main(sys.argv[1],sys.argv[2],sys.argv[3:])
