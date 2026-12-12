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
window.lxAlignBest=async function(x){try{if(aiCfg().key&&await lxAlignGemini(x))return true}catch(e){}return window.lxAlign(x)};
window.lxAuRealign=async function(mode){const x=D.texts[cur];if(!x)return;try{toast(mode==='gem'?'Gemini dinliyor, cümle zamanları çıkarılıyor…':'Ses analiz ediliyor…');let ok=false,gwhy='';if(mode==='gem'){try{ok=await lxAlignGemini(x)}catch(e){gwhy=String(e&&e.message||e);ok=await lxAlign(x);if(ok)toast('Gemini olmadı ('+gwhy+'); ses analiziyle hizalandı.')}}else ok=await lxAlign(x);if(!ok)throw new Error((gwhy?gwhy+' · ':'')+(window.lxAlignWhy||'Hizalama yapılamadı.'));const m=document.getElementById('sh2');if(m)m.remove();toast('✅ Cümle zamanları güncellendi');if(tab==='vlesson')draw()}catch(e){const t=document.createElement('div');t.className='toast';t.textContent='⚠️ '+(e&&e.message||e);document.body.append(t);setTimeout(()=>t.remove(),8000)}};

window.lxAlignWhy='';
function greedy(cs,an){const n=cs.length,tot=cs.reduce((a,b)=>a+b,0),span=an.end-an.start,b=[];let cum=0,last=an.start;for(let i=0;i<n-1;i++){cum+=cs[i];const e=an.start+span*cum/tot;let best=e,bd=4;for(const p of an.pauses){const m=(p.s+p.e)/2,d=Math.abs(m-e);if(d<bd&&m>last+.3){bd=d;best=m}}if(best<=last+.3)best=Math.min(an.end-.3,last+.3);b.push(best);last=best}return{b,start:an.start,end:an.end}}
window.lxAlign=async function(x){window.lxAlignWhy='';try{if(!x||!(x.cues||[]).length){window.lxAlignWhy='Dersin cümle listesi yok.';return false}if(!x.auLocal){window.lxAlignWhy='Ses bu cihazda saklı değil (bağlantı). Sesi dosya olarak ekle.';return false}if(!window.lxAuBlob)return false;const blob=await lxAuBlob(x.au);if(!blob){window.lxAlignWhy='Ses dosyası cihazda bulunamadı; sesi yeniden ekle.';return false}
 let data;try{data=await pcm(blob)}catch(e){window.lxAlignWhy='Ses çözülemedi ('+(e&&e.message||'biçim')+'). mp3 veya m4a dene.';return false}
 if(data.length/16000>1800){window.lxAlignWhy='Ses 30 dakikadan uzun; ses analizi bu uzunlukta çalışmıyor.';return false}
 const an=analyze(frames(data));if(!an){window.lxAlignWhy='Seste konuşma algılanmadı.';return false}
 const cs=x.cues.map(q=>Math.max(4,(q.t||'').length));let r=solve(cs,an);if(!r)r=greedy(cs,an);
 const a=Math.max(0,r.start-.1),z=Math.min(an.dur,r.end+.2),B=[a,...r.b,z];x.cues.forEach((q,i)=>{q.a=+B[i].toFixed(2);q.b=+B[i+1].toFixed(2)});
 x.cueEst=Math.round(an.dur);x.cueAl=1;x.dur=Math.round(an.dur);x.mt=Date.now();save();try{if(tab==='vlesson'&&D.texts[cur]===x)draw()}catch(e){}return true}catch(e){window.lxAlignWhy=String(e&&e.message||e);return false}};
// Açılışta: sesi cihazda olup zamanları hâlâ tahmini olan dersler (en çok 2) hizalanır.
setTimeout(async()=>{try{if(!window.D||!D.texts)return;let n=0;for(const t of D.texts){if(n>=2)break;if(t&&t.auLocal&&t.cueEst&&!t.cueAl&&Date.now()-(t.alTry||0)>6048e5){t.alTry=Date.now();n++;await lxAlign(t)}}if(n)save()}catch(e){}},15000);
})();
