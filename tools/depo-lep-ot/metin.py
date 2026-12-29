# LEP bölüm dökümleri (teacherluke.co.uk resmî PDF) -> düz metin. Geçici araç (depo LEP/Oliver Twist, 29.12.2026).
import json,subprocess,os,sys
I=json.load(open('tools/depo-lep-ot/isler.json'))['items'];os.makedirs('tools/depo-lep-ot/ham/lep/txt',exist_ok=True)
for x in I:
    if 'pdf' not in x:continue
    out=[]
    for j,u in enumerate(x['pdf']):
        f='/tmp/%s-%d.pdf'%(x['id'],j)
        subprocess.run(['curl','-sSL','--retry','3','-A','Mozilla/5.0','-o',f,u])
        r=subprocess.run(['pdftotext','-enc','UTF-8',f,'-'],capture_output=True,text=True)
        out.append(r.stdout);print(x['id'],j,os.path.getsize(f) if os.path.exists(f) else 0,len(r.stdout.split()),flush=True)
    open('tools/depo-lep-ot/ham/lep/txt/%s.txt'%x['id'],'w').write('\n\f\n'.join(out))
