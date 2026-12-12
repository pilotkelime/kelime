// Ses ↔ metin hizalama (v276, Claude): cümle zamanlarını karakter oranından tahmin etmek yerine sesteki gerçek sessizliklere (nefes/duraklar) oturtur.
// 16 kHz tek kanal çözülür, 20 ms'lik enerji çerçeveleriyle konuşma/sessizlik ayrılır; cümle sınırları, beklenen konuma yakın duraklar arasından
// dinamik programlamayla (Viterbi) seçilir. Sonuç x.cues[i].a/b (sn) olarak yazılır, x.cueAl=1 olur; oynatıcı yalnız currentTime'a bakar.
(function(){
const pcmBlob=b=>pcm(b);
async function pcm(blob){const C=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!C)throw new Error('Ses çözme desteklenmiyor');const ab=await new C(1,16000,16000).decodeAudioData(await blob.arrayBuffer());const n=ab.numberOfChannels,L=ab.length,out=new Float32Array(L);for(let c=0;c<n;c++){const d=ab.getChannelData(c);for(let i=0;i<L;i++)out[i]+=d[i]/n}return out}
function frames(x){const F=320,n=Math.floor(x.length/F),db=new Float32Array(n);for(let f=0;f<n;f++){let s=0;for(let i=f*F;i<f*F+F;i++)s+=x[i]*x[i];db[f]=10*Math.log10(s/F+1e-10)}return db}
function pct(a,p){const s=[...a].sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.floor(p*s.length))]}
function analyze(db){const lo=pct(db,.1),hi=pct(db,.95),thr=lo+.3*(hi-lo),sp=Array.from(db,v=>v>thr);
 // 100 ms'den kısa sessizlikler kelime arası sayılır
 const n=sp.length;let i=0;while(i<n){if(!sp[i]){let j=i;while(j<n&&!sp[j])j++;if(j-i<5&&i>0&&j<n)for(let k=i;k<j;k++)sp[k]=true;i=j}else i++}
 let first=sp.indexOf(true),last=sp.lastIndexOf(true);if(first<0)return null;const pauses=[];i=first;while(i<=last){if(!sp[i]){let j=i;while(j<=last&&!sp[j])j++;if(j-i>=14)pauses.push({s:i*.02,e:j*.02,l:(j-i)*.02});i=j}else i++}
 return{start:first*.02,end:(last+1)*.02,pauses,dur:n*.02}}
// cs: cümle uzunlukları; döndürür: sınır zamanları (cs.length-1 adet) + konuşma başı/sonu
function solve(cs,an){const n=cs.length,tot=cs.reduce((a,b)=>a+b,0),span=an.end-an.start,rate=span/tot;if(n<2)return{b:[],start:an.start,end:an.end};
 const cand=[...an.pauses.map(p=>({t:(p.s+p.e)/2,l:p.l}))];for(let t=an.start+1;t<an.end-.5;t+=1)cand.push({t,l:0});cand.sort((a,b)=>a.t-b.t);
 const band=Math.max(15,.1*span);let cum=0;const exp=[];for(let i=0;i<n-1;i++){cum+=cs[i];exp.push(an.start+span*cum/tot)}
 const C=exp.map(e=>{const r=[];cand.forEach((c,k)=>{if(Math.abs(c.t-e)<=band)r.push(k)});return r});
 const cost=(t0,t1,c)=>{const d=t1-t0,e=c*rate;return d<.4?1e6:((d-e)/(e+.5))**2};
 let prev=C[0].map(k=>({k,v:cost(an.start,cand[k].t,cs[0])-1.2*Math.min(cand[k].l,.8),from:-1}));const trace=[prev];
 for(let i=1;i<n-1;i++){const cur=C[i].map(k=>{let best=1e18,from=-1;prev.forEach((p,pi)=>{if(cand[p.k].t>=cand[k].t)return;const v=p.v+cost(cand[p.k].t,cand[k].t,cs[i]);if(v<best){best=v;from=pi}});return{k,v:best-1.2*Math.min(cand[k].l,.8),from}});trace.push(cur);prev=cur}
 let bi=-1,bv=1e18;prev.forEach((p,pi)=>{const v=p.v+cost(cand[p.k].t,an.end,cs[n-1]);if(v<bv){bv=v;bi=pi}});if(bi<0||bv>=1e5)return null;
 const b=[];for(let i=n-2;i>=0;i--){const st=trace[i][bi];b[i]=cand[st.k].t;bi=st.from}
 return{b,start:an.start,end:an.end}}
window.lxAlignSolve=solve;window.lxAlignAnalyze=analyze;
// Gemini ile hizalama: dinleyip her cümlenin başladığı zamanı söyler; sonuç gerçek sessizliklere oturtulur (±1,5 sn).
window.lxAlignGemini=async function(x){if(!x||!x.auLocal||!(x.cues||[]).length)throw new Error('Önce bu cihazda saklı bir ses ekle.');const c=aiCfg();if(!c.key)throw new Error('Gemini anahtarı yok (Ayarlar → Gemini).');
 const blob=await lxAuBlob(x.au);if(!blob)throw new Error('Ses dosyası bulunamadı.');if(blob.size>14e6)throw new Error('Ses Gemini için büyük (14 MB üstü); ses analiziyle hizala.');
 const n=x.cues.length,b64=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=()=>no(r.error);r.readAsDataURL(blob)});
 const list=x.cues.map((q,i)=>(i+1)+'. '+String(q.t||'').replace(/\s+/g,' ').trim()).join('\n'),model=c.txt||'gemini-flash-latest';
 const prompt=`Listen to the audio. It reads the following ${n} numbered sentences in order. For EACH sentence give the time in seconds (decimal) at which the speaker starts saying it. Return JSON only: {"starts":[t1,t2,...]} with exactly ${n} ascending numbers. Never invent. Sentences:\n${list}`;
 const j=await gemFetch(`models/${model}:generateContent`,{contents:[{role:'user',parts:[{inlineData:{mimeType:blob.type&&/^audio\//.test(blob.type)?blob.type:'audio/mpeg',data:b64}},{text:prompt}]}],generationConfig:{responseMimeType:'application/json',temperature:0,maxOutputTokens:16384}});
 const raw=(j.candidates?.[0]?.content?.parts||[]).map(p=>p.text||'').join('');let d;try{d=JSON.parse(raw.replace(/^```(?:json)?\s*|\s*```$/g,''))}catch(_){throw new Error('Gemini yanıtı okunamadı; tekrar dene.')}
 const g=(d.starts||[]).map(Number);if(g.length!==n||g.some(v=>!Number.isFinite(v)))throw new Error('Gemini '+(g.length||0)+' zaman döndürdü, '+n+' bekleniyordu.');
 const data=await pcmBlob(blob),an=analyze(frames(data));const dur=data.length/16000;
 const B=g.map((t,i)=>{if(!an)return t;if(i===0)return Math.abs(an.start-t)<2?Math.max(0,an.start-.1):t;let best=null,bd=1.5;for(const p of an.pauses){const m=(p.s+p.e)/2,dd=Math.abs(m-t);if(dd<bd){bd=dd;best=m}}return best==null?t:best});
 for(let i=1;i<n;i++)if(B[i]<=B[i-1]+.2)B[i]=Math.min(B[i-1]+.3,dur);
 x.cues.forEach((q,i)=>{q.a=+B[i].toFixed(2);q.b=+(i<n-1?B[i+1]:(an?Math.min(dur,an.end+.2):dur)).toFixed(2)});
 x.cueEst=Math.round(dur);x.cueAl=2;x.dur=Math.round(dur);x.mt=Date.now();save();return true};

// Whisper (cihaz içinde, anahtarsız): transformers.js ile kelime zamanlı döküm → ders metnine hizalama. İlk kullanımda model (~75 MB) iner.
function nrm(s){return String(s||'').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/[^\p{L}\p{N}]/gu,'')}
function lev1(a,b){if(a===b)return true;if(a.length<4||b.length<4)return false;if(Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;if(a.slice(i+1)===b.slice(i+1))return true;if(a.slice(i)===b.slice(i+1))return true;if(a.slice(i+1)===b.slice(i))return true;return false}
window.lxAlignWords=function(cues,asr,dur){const W=asr.map(w=>({n:nrm(w.t),s:w.s,e:w.e})).filter(w=>w.n);if(!W.length)return null;
 const starts=[];let ptr=0;
 for(const c of cues){const tk=String(c.t||'').split(/\s+/).map(nrm).filter(Boolean),k=Math.min(4,tk.length);if(!k){starts.push(null);continue}
  const need=k>=3?2:1;let found=-1;for(const win of [tk.length*2+25,250]){let best=-1,bs=0;for(let i=ptr;i<Math.min(W.length,ptr+win);i++){let sc=0;for(let j=0;j<k&&i+j<W.length;j++)if(lev1(W[i+j].n,tk[j]))sc++;if(sc>=need&&sc>bs){bs=sc;best=i;if(sc===k)break}}if(best>=0){found=best;break}}
  if(found<0){starts.push(null);continue}starts.push(found);ptr=found+Math.max(1,Math.floor(tk.length*.8))}
 const n=cues.length,T=new Array(n).fill(null);starts.forEach((i,ci)=>{if(i==null)return;const prevEnd=i>0?W[i-1].e:0,t=i>0?(prevEnd+W[i].s)/2:Math.max(0,W[i].s-.1);T[ci]=Math.min(W[i].s,Math.max(prevEnd,t))});
 let ok=T.filter(v=>v!=null).length;if(ok<Math.max(2,n*.4))return null;
 // monotonik yap, eksikleri karakter oranıyla doldur
 let lastv=-1;for(let i=0;i<n;i++){if(T[i]!=null){if(T[i]<=lastv)T[i]=null;else lastv=T[i]}}
 const end=Math.min(dur,W[W.length-1].e+.25),len=cues.map(c=>Math.max(4,String(c.t||'').length));
 let i=0;while(i<n){if(T[i]!=null){i++;continue}let j=i;while(j<n&&T[j]==null)j++;const a=i>0?T[i-1]:Math.max(0,W[0].s-.1),z=j<n?T[j]:end;let tot=0;for(let q=i-1<0?0:i-1;q<j;q++)tot+=len[q];let acc=i>0?len[i-1]:0;for(let q=i;q<j;q++){T[q]=a+(z-a)*(acc/Math.max(1,tot));acc+=len[q]}i=j}
 if(T[0]>W[0].s)T[0]=Math.max(0,W[0].s-.1);
 return{T,end,matched:ok}};
async function wspRun(x,say){say=say||(()=>{});if(!x||!x.auLocal||!(x.cues||[]).length)throw new Error('Önce bu cihazda saklı bir ses ekle.');const blob=await lxAuBlob(x.au);if(!blob)throw new Error('Ses dosyası bulunamadı.');
 say('Ses hazırlanıyor…');const data=await pcm(blob);const dur=data.length/16000;if(dur>3600)throw new Error('Ses çok uzun.');
 say('Whisper yükleniyor…');let pipe;
 try{if(!window.lxWspPipe)window.lxWspPipe=(async()=>{let T;try{T=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3')}catch(e){throw new Error('Whisper kütüphanesi yüklenemedi: internet bağlantısını kontrol et.')}
  try{if(T.env&&T.env.backends&&T.env.backends.onnx&&T.env.backends.onnx.wasm)T.env.backends.onnx.wasm.proxy=true}catch(e){}
  try{const p=await T.pipeline('automatic-speech-recognition','Xenova/whisper-base',{progress_callback:q=>{if(q&&q.status==='progress'&&q.total&&window.lxWspSay)window.lxWspSay('Model iniyor %'+Math.round(q.progress||0))}});try{localStorage.setItem('lexora-wsp-ready','1')}catch(e){}return p}catch(e){throw new Error('Whisper modeli yüklenemedi: '+(e&&e.message||e))}})();
  window.lxWspSay=say;pipe=await window.lxWspPipe}catch(e){window.lxWspPipe=null;throw e}
 say('Dinleniyor, kelimeler zamanlanıyor… (uzun sürebilir)');const lang={en:'english',de:'german',ru:'russian'}[x.l]||'english';
 const out=await pipe(data,{return_timestamps:'word',chunk_length_s:30,stride_length_s:5,language:lang,task:'transcribe'});
 const asr=(out.chunks||[]).map(c=>({t:c.text,s:c.timestamp[0],e:c.timestamp[1]==null?c.timestamp[0]+.3:c.timestamp[1]})).filter(w=>w.s!=null);
 const r=lxAlignWords(x.cues,asr,dur);if(!r)throw new Error('Whisper çıktısı ders metniyle eşleşmedi (ses başka bir metni okuyor olabilir).');
 const n=x.cues.length;x.cues.forEach((q,i)=>{q.a=+r.T[i].toFixed(2);q.b=+(i<n-1?r.T[i+1]:r.end).toFixed(2)});x.alStat={m:r.matched,n:n};x.cueEst=Math.round(dur);x.cueAl=3;x.dur=Math.round(dur);x.mt=Date.now();save();return true}
window.lxAlignWhisper=async function(x,say){if(window.lxWspBusy)throw new Error('Başka bir ders hizalanıyor; bitince sıra bu derse gelir.');window.lxWspBusy=1;let wl=null;try{try{wl=await navigator.wakeLock.request('screen')}catch(e){}return await wspRun(x,say)}finally{window.lxWspBusy=0;try{wl&&wl.release()}catch(e){}}};
// Otomatik arka plan sırası: ses cihazda + cümle zamanları Whisper'dan değilse sırayla hizalar.
function alPill(m,ms){}
function wspPending(t){return !!(t&&t.auLocal&&(t.cues||[]).length&&t.cueAl!==3&&Date.now()-(t.alW||0)>864e5)}
function wspNetOk(){if(localStorage.getItem('lexora-wsp-ready'))return true;const c=navigator.connection;return !(c&&(c.saveData||c.type==='cellular'))}
let alRun=0;
window.lxAutoAlign=async function(x,force){try{if(alRun||window.lxWspBusy)return;if(!force&&!wspNetOk())return;const q=x?[x]:[];if(!x&&typeof D!=='undefined'&&D.texts){for(const t of D.texts){if(q.length>=3)break;if(wspPending(t))q.push(t)}}if(!q.length)return;alRun=1;
 for(const t of q){if(!force&&!wspPending(t))continue;const nm=(t.t||'Ders').slice(0,22);
  try{
   if(!t.cueAl&&window.lxAlign)await lxAlign(t);
   const ok=await lxAlignWhisper(t,m=>alPill('🧠 '+nm+': '+m));
   alPill('✅ '+nm+': cümle zamanları hazır',3500);try{if(tab==='vlesson'&&D.texts[cur]===t)draw()}catch(e){}
  }catch(e){t.alW=Date.now();t.alWerr=String(e&&e.message||e).slice(0,160);try{save()}catch(_){}alPill('⚠️ '+nm+': '+t.alWerr,7000)}
 }}finally{alRun=0}};
// Açılışta ve ders açılınca otomatik başlat (kullanıcının bir şey yapması gerekmez).
setTimeout(()=>{try{lxAutoAlign()}catch(e){}},15000);

window.lxAlignBest=async function(x){try{if(aiCfg().key&&await lxAlignGemini(x))return true}catch(e){}return window.lxAlign(x)};
window.lxAuRealign=async function(mode){const x0=D.texts[cur];if(mode==='wsp'&&x0){x0.alW=0;try{toast('Arka planda başladı, beklemene gerek yok')}catch(e){}const m0=document.getElementById('sh2');if(m0)m0.remove();lxAutoAlign(x0,true);return}const x=D.texts[cur];if(!x)return;try{toast(mode==='gem'?'Gemini dinliyor, cümle zamanları çıkarılıyor…':mode==='wsp'?'Whisper başlıyor…':'Ses analiz ediliyor…');let ok=false,gwhy='';if(mode==='wsp'){const pill=document.createElement('div');pill.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:max(2px,env(safe-area-inset-top));z-index:99999;background:#0b1f3ae6;color:#fff;border-radius:12px;padding:4px 12px;font-size:12px;pointer-events:none;max-width:90vw';document.body.append(pill);try{ok=await lxAlignWhisper(x,m=>pill.textContent='🧠 '+m)}finally{pill.remove()}}else if(mode==='gem'){try{ok=await lxAlignGemini(x)}catch(e){gwhy=String(e&&e.message||e);ok=await lxAlign(x);if(ok)toast('Gemini olmadı ('+gwhy+'); ses analiziyle hizalandı.')}}else ok=await lxAlign(x);if(!ok)throw new Error((gwhy?gwhy+' · ':'')+(window.lxAlignWhy||'Hizalama yapılamadı.'));const m=document.getElementById('sh2');if(m)m.remove();toast('✅ Cümle zamanları güncellendi');if(tab==='vlesson')draw()}catch(e){const t=document.createElement('div');t.className='toast';t.textContent='⚠️ '+(e&&e.message||e);document.body.append(t);setTimeout(()=>t.remove(),8000)}};

window.lxAlignWhy='';
window.lxAuShift=function(d){const x=D.texts[cur];if(!x||!(x.cues||[]).length)return;x.cues.forEach(q=>{q.a=Math.max(0,+(q.a+d).toFixed(2));q.b=Math.max(q.a+.1,+(q.b+d).toFixed(2))});x.mt=Date.now();save();try{toast(d>0?'Yazı 0,3 sn geciktirildi':'Yazı 0,3 sn öne alındı')}catch(e){}};
function greedy(cs,an){const n=cs.length,tot=cs.reduce((a,b)=>a+b,0),span=an.end-an.start,b=[];let cum=0,last=an.start;for(let i=0;i<n-1;i++){cum+=cs[i];const e=an.start+span*cum/tot;let best=e,bd=4;for(const p of an.pauses){const m=(p.s+p.e)/2,d=Math.abs(m-e);if(d<bd&&m>last+.3){bd=d;best=m}}if(best<=last+.3)best=Math.min(an.end-.3,last+.3);b.push(best);last=best}return{b,start:an.start,end:an.end}}
window.lxAlign=async function(x){window.lxAlignWhy='';try{if(!x||!(x.cues||[]).length){window.lxAlignWhy='Dersin cümle listesi yok.';return false}if(!x.auLocal){window.lxAlignWhy='Ses bu cihazda saklı değil (bağlantı). Sesi dosya olarak ekle.';return false}if(!window.lxAuBlob)return false;const blob=await lxAuBlob(x.au);if(!blob){window.lxAlignWhy='Ses dosyası cihazda bulunamadı; sesi yeniden ekle.';return false}
 let data;try{data=await pcm(blob)}catch(e){window.lxAlignWhy='Ses çözülemedi ('+(e&&e.message||'biçim')+'). mp3 veya m4a dene.';return false}
 if(data.length/16000>1800){window.lxAlignWhy='Ses 30 dakikadan uzun; ses analizi bu uzunlukta çalışmıyor.';return false}
 const an=analyze(frames(data));if(!an){window.lxAlignWhy='Seste konuşma algılanmadı.';return false}
 const cs=x.cues.map(q=>Math.max(4,(q.t||'').length));let r=solve(cs,an);if(!r)r=greedy(cs,an);
 const a=Math.max(0,r.start-.1),z=Math.min(an.dur,r.end+.2),B=[a,...r.b,z];x.cues.forEach((q,i)=>{q.a=+B[i].toFixed(2);q.b=+B[i+1].toFixed(2)});
 x.cueEst=Math.round(an.dur);x.cueAl=1;x.dur=Math.round(an.dur);x.mt=Date.now();save();try{if(tab==='vlesson'&&D.texts[cur]===x)draw()}catch(e){}return true}catch(e){window.lxAlignWhy=String(e&&e.message||e);return false}};
// Açılışta: sesi cihazda olup zamanları hâlâ tahmini olan dersler (en çok 2) hizalanır.
setTimeout(async()=>{try{if(typeof D==='undefined'||!D.texts)return;let n=0;for(const t of D.texts){if(n>=2)break;if(t&&t.auLocal&&t.cueEst&&!t.cueAl&&Date.now()-(t.alTry||0)>6048e5){t.alTry=Date.now();n++;await lxAlign(t)}}if(n)save()}catch(e){}},15000);
})();
