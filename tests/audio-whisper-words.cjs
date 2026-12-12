const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const cues=[{t:'His mother, Tzila Segal, was born in Petah Tikva in 1911.'},{t:'She studied law at Gray\'s Inn, London.'},{t:'His father was born in Warsaw.'},{t:'They moved in the 1870s and settled.'}];
 // whisper benzeri çıktı: sayılar sözcük oldu, bir kelime yanlış duyuldu
 const txt='His mother Zila Segal was born in Petah Tikva in nineteen eleven | She studied law at Grays Inn London | His father was born in Warsaw | They moved in the eighteen seventies and settled'.split(' ');let t=1;const asr=[];for(const w of txt){if(w==='|'){t+=.6;continue}asr.push({t:' '+w,s:+t.toFixed(2),e:+(t+.3).toFixed(2)});t+=.35}
 const r=lxAlignWords(cues,asr,40);return{T:r&&r.T.map(v=>+v.toFixed(2)),m:r&&r.matched}});
console.log(JSON.stringify(r),er);assert(r.T&&r.m===4,JSON.stringify(r));
// 2. cümle "She" ilk kelime: beklenen ~ başlangıç 1+0.35*12+0.6
assert(r.T[0]<1.01&&r.T[1]>5.0&&r.T[1]<6.0&&r.T[2]>r.T[1]&&r.T[3]>r.T[2],JSON.stringify(r));
console.log('OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
