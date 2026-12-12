// Ses ↔ metin hizalama (v276, Claude): cümle zamanlarını karakter oranından tahmin etmek yerine sesteki gerçek sessizliklere (nefes/duraklar) oturtur.
// 16 kHz tek kanal çözülür, 20 ms'lik enerji çerçeveleriyle konuşma/sessizlik ayrılır; cümle sınırları, beklenen konuma yakın duraklar arasından
// dinamik programlamayla (Viterbi) seçilir. Sonuç x.cues[i].a/b (sn) olarak yazılır, x.cueAl=1 olur; oynatıcı yalnız currentTime'a bakar.
(function(){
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
window.lxAlign=async function(x){try{if(!x||!x.auLocal||!(x.cues||[]).length||!window.lxAuBlob)return false;const blob=await lxAuBlob(x.au);if(!blob)return false;
 const data=await pcm(blob);if(data.length/16000>1800)return false;const an=analyze(frames(data));if(!an)return false;
 const cs=x.cues.map(q=>Math.max(4,(q.t||'').length)),r=solve(cs,an);if(!r)return false;
 const a=Math.max(0,r.start-.1),z=Math.min(an.dur,r.end+.2),B=[a,...r.b,z];x.cues.forEach((q,i)=>{q.a=+B[i].toFixed(2);q.b=+B[i+1].toFixed(2)});
 x.cueEst=Math.round(an.dur);x.cueAl=1;x.dur=Math.round(an.dur);x.mt=Date.now();save();try{if(tab==='vlesson'&&D.texts[cur]===x)draw()}catch(e){}return true}catch(e){return false}};
// Açılışta: sesi cihazda olup zamanları hâlâ tahmini olan dersler (en çok 2) hizalanır.
setTimeout(async()=>{try{if(!window.D||!D.texts)return;let n=0;for(const t of D.texts){if(n>=2)break;if(t&&t.auLocal&&t.cueEst&&!t.cueAl&&Date.now()-(t.alTry||0)>6048e5){t.alTry=Date.now();n++;await lxAlign(t)}}if(n)save()}catch(e){}},15000);
})();
