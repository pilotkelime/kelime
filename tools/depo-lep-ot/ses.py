# Ses -> kelime zamanları (faster-whisper). Geçici araç (depo LEP/Oliver Twist, 29.12.2026). Kullanım: ses.py <parça no>
import json,subprocess,os,sys,time
import numpy as np
from faster_whisper import WhisperModel
J=json.load(open('tools/depo-lep-ot/isler.json'));I={x['id']:x for x in J['items']};k=int(sys.argv[1])
m=WhisperModel('base.en',device='cpu',compute_type='int8',cpu_threads=4);os.makedirs('out',exist_ok=True)
for id in J['shards'][k]:
    x=I[id];t=time.time()
    for _ in range(4):
        r=subprocess.run(['curl','-sSL','--retry','4','-A','Mozilla/5.0','-o','/tmp/a.mp3',x['au']])
        if r.returncode==0 and os.path.getsize('/tmp/a.mp3')>100000:break
        time.sleep(20)
    try:
        A=np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i','/tmp/a.mp3','-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
        seg,info=m.transcribe(A,language='en',beam_size=1,word_timestamps=True,condition_on_previous_text=False,vad_filter=True)
        W=[[w.word,round(w.start,2),round(w.end,2)] for s in seg for w in (s.words or [])]
        json.dump({'dur':round(info.duration,2),'w':W},open('out/%s.json'%id,'w'),separators=(',',':'))
        print(id,round(info.duration),len(W),round(time.time()-t),flush=True)
    except Exception as e:print(id,'HATA',e,flush=True)
