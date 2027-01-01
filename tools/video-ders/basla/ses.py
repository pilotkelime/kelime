import sherpa_onnx as so, numpy as np, soundfile as sf, hashlib, os, subprocess, sys, json, glob
_m={}
def kok(lang):
    d='kokoro-multi-lang-v1_0';k='kok'+lang
    if k not in _m:
        c=so.OfflineTtsKokoroModelConfig(model=d+'/model.onnx',voices=d+'/voices.bin',tokens=d+'/tokens.txt',data_dir=d+'/espeak-ng-data',dict_dir=d+'/dict',lexicon=(d+'/lexicon-us-en.txt,'+d+'/lexicon-zh.txt') if lang=='en' else '',lang=lang if lang!='en' else '')
        _m[k]=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=c,num_threads=2)))
    return _m[k]
def pip(d):
    if d not in _m:
        o=glob.glob(d+'/*.onnx')[0]
        _m[d]=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=so.OfflineTtsVitsModelConfig(model=o,tokens=d+'/tokens.txt',data_dir=d+'/espeak-ng-data'),num_threads=2)))
    return _m[d]
SPD={'en':.82,'de':.86,'es':.86}
P='vits-piper-'
# (motor, konuşmacı, hız, perde)
V={'en':{'M':('kok',3,.86,1.06),'L':('kok',18,.86,1.05),'B':('kok',16,.86,1.14),'A':('kok',9,.86,.95),'D':('kok',17,.88,1)},
'de':{'M':('sup',1,1,1.05),'L':('sup',8,1,1.12),'B':('sup',9,1,1.2),'A':('sup',2,.97,.96),'D':('sup',7,1,1)},
'es':{'M':('sup',1,1,1.05),'L':('sup',8,1,1.12),'B':('sup',9,1,1.2),'A':('sup',2,.97,.96),'D':('sup',7,1,1)}}
SEC=json.load(open('sec.json')) if os.path.exists('sec.json') else {}
def supg(t,l,sid,sp):
    if 'sup' not in _m:_m['sup']=subprocess.Popen(['/home/claude/v2/bin/python','sup.py'],stdin=subprocess.PIPE,stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,text=True)
    P=_m['sup'];o='/tmp/_s%d.wav'%os.getpid();P.stdin.write(json.dumps(dict(t=t,l=l,sid=sid,sp=sp,o=o))+'\n');P.stdin.flush()
    assert P.stdout.readline().startswith(o);return sf.read(o,dtype='float32')
def soyle(l,who,t,ek=1.0,deneme=None):
    who='B' if who=='Y' else who;m,sid,h,p=V[l][who]
    if deneme is None:deneme=SEC.get(f'{l}|{who}|{t}|{ek}',0)
    f=f"wav/{l}-{hashlib.md5(f'{who}|{t}|{m}{sid}{h}{p}{ek}{deneme}'.encode()).hexdigest()[:12]}.wav"
    if not os.path.exists(f):
        os.makedirs('wav',exist_ok=True);tt=t.replace('...',',')
        hz=h*ek/p*SPD[l]*(1,1,.93,1.06,.87,1.12)[deneme%6]
        if m=='sup':x,ar=supg(tt,l,sid,hz)
        else:a=(kok('en') if m=='kok' else kok('es') if m=='kokes' else pip(m)).generate(tt,sid=sid,speed=hz);x=np.array(a.samples,dtype=np.float32);ar=a.sample_rate
        i=np.where(np.abs(x)>.012*max(1e-6,np.abs(x).max()))[0];x=x[max(0,i[0]-1200):i[-1]+3000]
        sf.write('/tmp/_t%d.wav'%os.getpid(),x,ar)
        subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/_t%d.wav'%os.getpid(),'-af',f'asetrate={int(ar*p)},aresample=24000,loudnorm=I=-17:TP=-2:LRA=7,aresample=24000','-ar','24000','-ac','1',f],check=True)
    return f
def asr():
    if 'asr' not in _m:
        _m['asr']={}
    return _m['asr']
def dinle(f,l):
    A=asr()
    if l not in A:
        d='sherpa-onnx-whisper-small/small-';A[l]=so.OfflineRecognizer.from_whisper(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',tokens=d+'tokens.txt',language=l,num_threads=2)
    x,sr=sf.read(f,dtype='float32');x=np.concatenate([np.zeros(int(sr*.5),np.float32),x,np.zeros(int(sr*.7),np.float32)]);s=A[l].create_stream();s.accept_waveform(sr,x);A[l].decode_stream(s);return s.result.text.strip()
