// v313: a selected phone voice that fails must fall back to the default voice; status line reports it.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();
await p.addInitScript(()=>{const voices=[{name:'Bad Voice',voiceURI:'bad',lang:'en-US',localService:true,default:false},{name:'Good Voice',voiceURI:'good',lang:'en-GB',localService:true,default:true}];window.__log=[];
 window.SpeechSynthesisUtterance=function(t){this.text=t};
 const ss={speaking:false,pending:false,getVoices:()=>voices,cancel(){},resume(){},speak(u){window.__log.push(u.voice?u.voice.name:'(default)');setTimeout(()=>{if(u.voice&&u.voice.name==='Bad Voice'){u.onerror&&u.onerror({error:'synthesis-failed'})}else{u.onstart&&u.onstart()}},20)},onvoiceschanged:null};
 Object.defineProperty(window,'speechSynthesis',{value:ss,configurable:true})});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{D.lang='en';D.rvoice={en:'bad'};D.texts=[{id:'t1',l:'en',n:'L',t:'Hello there. Bye.'}];cur=0;tab='lesson';draw();window.readerPrefTab='read';readerPrefsMenu();await new Promise(r=>setTimeout(r,200));rdVoicePreview('en');await new Promise(r=>setTimeout(r,900));return{log:window.__log,st:(document.getElementById('rdvst')||{}).textContent,info:rdVoiceInfo('en')}});
console.log(JSON.stringify(r));assert(r.log.join()==='Bad Voice,(default)'&&/Çalıyor/.test(r.st)&&/ses: 2/.test(r.info),JSON.stringify(r));console.log('OK');await b.close()})();
