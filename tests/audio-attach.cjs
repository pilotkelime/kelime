const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert'),fs=require('fs');
function wav(sec){const sr=8000,n=sr*sec,b=Buffer.alloc(44+n*2);b.write('RIFF',0);b.writeUInt32LE(36+n*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(sr,24);b.writeUInt32LE(sr*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*2,40);return b}
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844}})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1500);await p.reload();await p.waitForTimeout(1500);
fs.writeFileSync('/tmp/t/a.wav',wav(6));
await p.evaluate(()=>{D.lang='en';D.words={};D.courses=[{id:'c1',l:'en',n:'K'}];D.texts=[{id:'t1',l:'en',c:'c1',n:'Own',t:'The captain welcomed everyone. Passengers boarded quickly. We landed safely.'}];save();cur=0;mode='read';tab='lesson';draw();rdMenu();readerPrefTab='audio';readerPrefsMenu()});
await p.setInputFiles('#auf','/tmp/t/a.wav');await p.waitForTimeout(2500);
const r=await p.evaluate(async()=>{const x=D.texts[0];const f=await fetch(x.au,{headers:{Range:'bytes=0-99'}});return{au:/__audio\//.test(x.au||''),local:x.auLocal,cues:(x.cues||[]).length,est:x.cueEst,dur:x.dur,tab,st:f.status,len:(await f.arrayBuffer()).byteLength,b:x.cues&&x.cues[2]&&x.cues[2].b}});
assert(r.au&&r.local&&r.cues===3&&r.est&&r.dur===6&&r.tab==='vlesson'&&r.st===206&&r.len===100&&r.b>5,JSON.stringify(r));
console.log('OK',JSON.stringify(r),er);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
