import sys,json,glob,numpy as np,soundfile as sf,sherpa_onnx as so
d=glob.glob('/home/claude/a1/sherpa-onnx-supertonic-3*')[0]+'/'
T=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=d+'duration_predictor.int8.onnx',text_encoder=d+'text_encoder.int8.onnx',vector_estimator=d+'vector_estimator.int8.onnx',vocoder=d+'vocoder.int8.onnx',tts_json=d+'tts.json',unicode_indexer=d+'unicode_indexer.bin',voice_style=d+'voice.bin'),num_threads=2)))
# stdin: satır başına {"t","l","sid","sp","o"}
for ln in sys.stdin:
    q=json.loads(ln);g=so.GenerationConfig();g.sid=q['sid'];g.speed=q['sp'];g.num_steps=q.get('n',12);g.extra={'lang':q['l']}
    a=T.generate(q['t'],g);sf.write(q['o'],np.array(a.samples,dtype=np.float32),a.sample_rate);print(q['o'],len(a.samples)/a.sample_rate,flush=True)
