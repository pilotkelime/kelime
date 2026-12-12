// Auto background Whisper queue: pending lessons get aligned without user action; failures back off.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>{if(!/textContent/.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined'&&window.lxAutoAlign);
const r=await p.evaluate(async()=>{localStorage.setItem('lexora-wsp-ready','1');
 const mk=n=>({t:n,l:'en',au:'https://x/__audio/'+n+'.mp3',auLocal:1,cueAl:1,cues:[{a:0,b:1,t:'a b c d'},{a:1,b:2,t:'e f g h'}]});
 const A=mk('okok'),B=mk('bad');D.texts.push(A,B);let calls=0;
 window.lxAlignWhisper=async x=>{calls++;if(x===B)throw new Error('boom');x.cueAl=3;return true};
 await lxAutoAlign();const pill=document.getElementById('alpill');
 return{A:A.cueAl,B:B.cueAl,Bw:!!B.alW,Be:B.alWerr,calls,pill:pill&&pill.textContent}});
console.log(JSON.stringify(r),errs);
const ok=r.A===3&&r.B===1&&r.Bw&&r.Be==='boom';console.log(ok?'OK':'FAIL');await b.close();process.exit(ok?0:1)})();
