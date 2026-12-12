const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
// Sentetik ses: 2 sn giriş sessizliği, sonra 4 "cümle" (gürültü patlamaları) farklı uzunluk ve duraklarla; metin uzunlukları süreyle orantısız (kayma yaratır)
function wav(){const sr=16000,segs=[[2.0,0],[3.0,1],[0.7,0],[5.0,1],[0.9,0],[2.0,1],[0.6,0],[4.0,1],[1.5,0]];let n=0;segs.forEach(s=>n+=Math.round(s[0]*sr));const b=Buffer.alloc(44+n*2);b.write('RIFF',0);b.writeUInt32LE(36+n*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(sr,24);b.writeUInt32LE(sr*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);let o=44,k=0;for(const[d,on]of segs){const m=Math.round(d*sr);for(let i=0;i<m;i++,k++){const v=on?Math.round(9000*Math.sin(k*.15)*(0.6+0.4*Math.sin(k*.002))):0;b.writeInt16LE(v,o);o+=2}}return b}
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1500);
const data=wav().toString('base64');
const r=await p.evaluate(async d=>{const bin=Uint8Array.from(atob(d),c=>c.charCodeAt(0)),au=new URL('__audio/t1-1.wav',location.href).href;await lxAuStore(au,new Blob([bin],{type:'audio/wav'}));
 // cümle uzunlukları 10,10,10,10 harf → karakter tahmini her cümleye eşit süre verir (yanlış)
 D.courses=[{id:'c1',l:'en',n:'K'}];const x={id:'t1',l:'en',c:'c1',n:'S',t:'aaaaaaaaaa. bbbbbbbbbb. cccccccccc. dddddddddd.',src:'web',au,auLocal:1};D.texts=[x];lxEstCues(x);const est=x.cues.map(q=>[0,0]);
 const ok=await lxAlign(x);const base={ok,cues:x.cues.map(q=>[q.a,q.b]),al:x.cueAl,dur:x.dur};
 window.aiCfg=()=>({key:'k'});window.gemFetch=async()=>({candidates:[{content:{parts:[{text:JSON.stringify({starts:[2.1,5.9,11.7,14.0]})}]}}]});x.cueAl=0;lxEstCues(x);const g=await lxAlignGemini(x);base.gem={g,cues:x.cues.map(q=>[q.a,q.b]),al:x.cueAl};return base},data);
globalThis._gem=r;
// gerçek konuşma: 2-5, 5.7-10.7, 11.6-13.6, 14.2-18.2
const want=[[1.9,5.35],[5.35,11.15],[11.15,13.9],[13.9,18.4]];
const ok=r.ok&&r.al&&r.cues.every((c,i)=>Math.abs(c[0]-want[i][0])<.45&&Math.abs(c[1]-want[i][1])<.45);
assert(ok,JSON.stringify(r));assert(r.gem.g&&r.gem.al===2&&r.gem.cues.every((c,i)=>Math.abs(c[0]-want[i][0])<.5),JSON.stringify(r.gem));console.log('OK',JSON.stringify(r.cues),er);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
