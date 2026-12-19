// Çalışma ayarlarında ve otomatik ses penceresinde "Ses testi" düğmesi: ses motorunu dener ve sonucu yazar (sahte motorla)
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
await ctx.addInitScript(()=>{class U{constructor(t){this.text=t}}window.SpeechSynthesisUtterance=U;const ss={speaking:false,pending:false,getVoices:()=>[{lang:'en-US',name:'E'},{lang:'de-DE',name:'G'}],cancel(){},resume(){},speak(u){setTimeout(()=>{u.onstart&&u.onstart()},20);setTimeout(()=>{u.text.startsWith('Das')?u.onerror&&u.onerror({error:'synthesis-failed'}):u.onend&&u.onend()},100)}};Object.defineProperty(window,'speechSynthesis',{value:ss,configurable:true})});
const p=await ctx.newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
await p.evaluate(()=>{D.words={'en:ace':{w:'ace',l:'en',s:1,lv:1,tr:'as',ex:'An ace.',deck:'x',sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0}}};tab='study';studyDeck='';mode='fc';q=null;draw();openStudySettings()});await p.waitForTimeout(400);
const has=await p.evaluate(()=>{const b=[...document.querySelectorAll('#sh button')].find(x=>/Ses testi/.test(x.textContent));if(b)b.click();return !!b});chk('çalışma ayarlarında düğme',has);await p.waitForTimeout(2500);
const r=await p.evaluate(()=>document.getElementById('ttst').textContent);console.log(r);
chk('sesler ve sonuçlar yazıldı',/Sesler: 2/.test(r)&&/en-US.*✅ okundu/.test(r)&&/de-DE.*❌ synthesis-failed/.test(r));
console.log(ok?'OK tts-test-button':'FAIL');await b.close();process.exit(ok?0:1)})();
