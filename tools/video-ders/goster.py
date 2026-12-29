import json,sys
for c in json.load(open(sys.argv[1]))['courses']:
    for i,l in enumerate(c['lessons']):
        if l['lqid']%1000 in range(int(sys.argv[2]),int(sys.argv[3])): print('##',l['n'],l['dur'],'|',' / '.join(s[0] for s in l['sents']))
