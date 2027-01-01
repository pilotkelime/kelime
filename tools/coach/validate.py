"""Validate a Lexora coach response before creating it on Drive."""
import json
import re
import sys
import unicodedata

def require(condition, message):
    if not condition:
        raise ValueError(message)

def string(value, limit):
    return isinstance(value, str) and 0 < len(value.strip()) and len(value) <= limit and not re.search(r'[<>\x00-\x08]', value)

def norm(value):
    return ' '.join(re.findall(r'[^\W_]+', unicodedata.normalize('NFC', value).lower()))

def validate(job, reply):
    require(job['format']=='lexora-coach-job-1' and reply['format']=='lexora-coach-result-1', 'format')
    require(re.fullmatch('[a-f0-9]{32}',job['batch']) and job['batch']==reply['batch'], 'batch')
    require(job['language'] in ('en','de','ru') and reply['h']==job['h'] and re.fullmatch(job['language']+'-[a-z0-9]+',job['h']), 'lesson')
    require(0<len(job['sentences'])<=16, 'sentence count')
    src={s['i']:s['s'] for s in job['sentences']}
    require(len(src)==len(job['sentences']) and all(type(i) is int and i>=0 and string(s,320) for i,s in src.items()),'source')
    require(string(reply['audit'],750) and isinstance(reply['excluded'],list) and len(reply['excluded'])<=16,'audit')
    for e in reply['excluded']:
        require(src[e['i']]==e['evidence'] and string(e['answer'],40) and e['answer'] in e['evidence'] and string(e['reason'],300),'excluded')
    if job['author']=='Gemini':
        require(reply['reviewer']=='ChatGPT' and 'items' not in reply,'reviewer')
        require(isinstance(reply['checks'],list) and 0<len(reply['checks'])==len(job['items'])<=8,'coverage')
        for i,c in enumerate(reply['checks']):
            require(c['index']==i and type(c['ok']) is bool and string(c['reason'],300),'verdict')
    else:
        require(job['author']=='' and reply['author']=='ChatGPT' and 'reviewer' not in reply and 'checks' not in reply,'self review')
        require(3<=len(reply['items'])<=6,'count')
        seen=set()
        for q in reply['items']:
            require(q['kind'] in ('speak','cloze','detail','inference') and src[q['i']]==q['evidence'],'evidence')
            require(string(q['ask'],250) and string(q['answer'],320) and string(q['why'],350) and norm(q['ask']) not in seen,'question')
            seen.add(norm(q['ask']))
            if q['kind']=='speak':
                continue
            require(len(q['wrong'])==3 and all(string(t,160) for t in q['wrong']),'options')
            require(len({norm(t) for t in [q['answer'],*q['wrong']]}-{''})==4,'duplicate')
            if q['kind']=='cloze':
                require(q['ask'].count('____')==1 and q['ask'].replace('____',q['answer'])==q['evidence'],'cloze')
if __name__=='__main__':
    with open(sys.argv[1],encoding='utf-8-sig') as a,open(sys.argv[2],encoding='utf-8-sig') as b:
        validate(json.load(a),json.load(b))
    print('OK')
