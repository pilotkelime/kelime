import json,os
o={}
for l in('en','de','es'):
    if os.path.exists(f'sec-{l}.json'):o.update(json.load(open(f'sec-{l}.json')))
json.dump(o,open('sec.json','w'),ensure_ascii=False);print(len(o))
