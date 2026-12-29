#!/bin/bash
# İnternetten ham malzeme: LEP RSS + bölüm sayfaları, Oliver Twist (Gutenberg) + LibriVox bilgisi. GitHub Actions'ta çalışır.
set -u
O=tools/depo-lep-ot/ham; mkdir -p $O/lep
UA='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36'
curl -sSL --max-time 60 -A "$UA" 'https://www.gutenberg.org/cache/epub/730/pg730.txt' -o $O/pg730.txt; ls -la $O/pg730.txt
curl -sSL --max-time 60 -A "$UA" 'https://librivox.org/api/feed/audiobooks/?title=%5EOliver%20Twist&format=json&extended=1' -o $O/librivox.json; ls -la $O/librivox.json
curl -sSL --max-time 60 'https://itunes.apple.com/lookup?id=312059190' -o $O/itunes.json; cat $O/itunes.json | head -c 2000; echo
FEED=$(python3 -c "import json;print(json.load(open('$O/itunes.json'))['results'][0]['feedUrl'])")
echo "feed $FEED"; curl -sSL --max-time 120 -A "$UA" "$FEED" -o $O/lep/rss.xml; ls -la $O/lep/rss.xml
python3 - <<'PY'
import re,html,json,subprocess
x=open('tools/depo-lep-ot/ham/lep/rss.xml',encoding='utf8',errors='replace').read()
items=re.findall(r'<item>(.*?)</item>',x,re.S);print('items',len(items))
L=[]
for it in items[:60]:
    g=lambda t:(re.search(r'<'+t+r'[^>]*>(.*?)</'+t+'>',it,re.S) or [None,''])[1]
    enc=re.search(r'<enclosure[^>]*url="([^"]+)"',it)
    L.append({'title':html.unescape(re.sub(r'<!\[CDATA\[|\]\]>','',g('title'))).strip(),'link':re.sub(r'<!\[CDATA\[|\]\]>','',g('link')).strip(),'au':enc and html.unescape(enc[1]),'dur':g('itunes:duration'),'date':g('pubDate'),'img':(re.search(r'<itunes:image href="([^"]+)"',it) or [None,''])[1]})
json.dump(L,open('tools/depo-lep-ot/ham/lep/items.json','w'),ensure_ascii=False,indent=0)
for i,e in enumerate(L[:45]):
    if e['link']:subprocess.run(['curl','-sSL','--max-time','60','-A','Mozilla/5.0 (X11; Linux x86_64) Chrome/124','-o',f'tools/depo-lep-ot/ham/lep/p{i:02d}.html',e['link']])
PY
ls -la $O/lep | head -60
