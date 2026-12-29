// v1203 (L56): Türkçeden söyle çalışma modu: Türkçe anlam okunur, kullanıcı ders dilinde söyler (konuşma tanıma taklit edilir)
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert');require('fs').mkdirSync('/tmp/t',{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const vw of [360,412]){
const p=await (await b.newContext({viewport:{width:vw,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__said=[];window.__heard=[];window.__lang=[];window.webkitSpeechRecognition=function(){const r=this;this.start=()=>{window.__lang.push(r.lang);setTimeout(()=>{const a=window.__heard.shift();if(a==null){r.onerror&&r.onerror({error:'no-speech'})}else{const res=a.map(t=>({transcript:t}));r.onresult&&r.onresult({results:[res]})}r.onend&&r.onend()},20)};this.abort=()=>{};this.stop=()=>{}}});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
for(const [l,W,TR] of [['en',['market','harvest','window','journey','bridge'],['pazar','hasat','pencere','yolculuk','köprü']],['de',['Haus','gehen','Fenster','Reise','Brücke'],['ev','gitmek','pencere','yolculuk','köprü']]]){
 await p.evaluate(([l,W,TR])=>{window.speak=(t,lg)=>window.__said.push([t,lg]);D.words={};W.forEach((w,i)=>D.words[l+':'+w.toLowerCase()]={w,l,s:1,lv:1,tr:TR[i]+' / ikinci anlam',pos:'Noun',ex:'We saw the '+w+' today.',sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0}});D.revlog=[];DV++;D.lang=l;studyDeck='@L:'+l;tab='study';q=null;D.so=Object.assign(so(),{star:false});mode='learn';draw();setMode('say')},[l,W,TR]);
 await p.waitForTimeout(400);
 const s=await p.evaluate(()=>{const m=[...document.querySelectorAll('#studyModes button')].map(x=>x.textContent);const mic=document.getElementById('sm-mic').getBoundingClientRect();return{modes:m,on:document.querySelector('#studyModes .on').textContent,tr:document.querySelector('.say-tr').textContent,hint:document.querySelector('.sm-hint').textContent,said:window.__said.slice(-1)[0],cur:q.cur.w,micL:mic.left,micR:innerWidth-mic.right,over:document.documentElement.scrollWidth-innerWidth}});
 assert(s.modes.includes('Söyle')&&s.modes.indexOf('Söyle')===s.modes.indexOf('Dikte')+1,JSON.stringify(s.modes));assert.strictEqual(s.on,'Söyle');
 assert(/Türkçesini dinle, (İngilizce|Almanca) söyle/.test(s.hint),s.hint);
 assert.strictEqual(s.said[1],'tr','Turkish spoken in Turkish voice');assert(!/ikinci/.test(s.said[0]),'only first meaning spoken: '+s.said[0]);
 assert(Math.abs(s.micL-s.micR)<=2,'mic centred '+s.micL+' '+s.micR);assert(s.over<=0,'no sideways scroll');
 // 1) doğru söylenir (Almancada artikelli de olur)
 await p.evaluate(l=>{window.__heard.push([(l==='de'?'das ':'the ')+q.cur.w.toLowerCase(),'x']);sayListen()},l);await p.waitForTimeout(150);
 let r=await p.evaluate(()=>({ok:!!document.querySelector('#sf .fb.ok'),n:D.revlog.filter(x=>x.src==='st').length,lang:window.__lang.slice(-1)[0],qok:q.ok,dev:!!document.querySelector('#sf .lx-devam')}));
 assert(r.ok&&r.qok===1&&r.n===1&&r.dev,JSON.stringify(r));assert(r.lang.startsWith(l),'recognition in lesson language '+r.lang);
 await p.evaluate(()=>smNext());await p.waitForTimeout(250);
 // 2) yanlış duyulur: 2 kez yeniden dene hakkı, 3.'de yanlış sayılır
 await p.evaluate(()=>{window.__heard.push(['banana']);sayListen()});await p.waitForTimeout(120);
 let st=await p.evaluate(()=>({t:document.getElementById('ss').textContent,done:q.done}));assert(/Duyduğum: banana · yeniden dene \(2 hak\)/.test(st.t)&&!st.done,JSON.stringify(st));
 await p.evaluate(()=>{window.__heard.push(null);sayListen()});await p.waitForTimeout(120);
 assert(/Duyamadım/.test(await p.evaluate(()=>document.getElementById('ss').textContent)),'no speech message');
 await p.evaluate(()=>{window.__heard.push(['apple']);sayListen()});await p.waitForTimeout(120);
 await p.evaluate(()=>{window.__heard.push(['orange']);sayListen()});await p.waitForTimeout(150);
 r=await p.evaluate(()=>({bad:!!document.querySelector('#sf .fb.bad'),txt:document.querySelector('#sf .fb').textContent,qb:q.bad,cur:q.cur.w}));
 assert(r.bad&&r.qb===1&&/Duyduğum: orange/.test(r.txt)&&r.txt.includes('Doğrusu: '+r.cur),JSON.stringify(r));
 await p.evaluate(()=>smNext());await p.waitForTimeout(250);
 // 3) yazarak cevapla
 await p.evaluate(()=>{sayType();document.getElementById('sa').value=q.cur.w;sayTyped()});await p.waitForTimeout(100);
 assert(await p.evaluate(()=>!!document.querySelector('#sf .fb.ok')&&q.ok===2),'typed answer');
 await p.evaluate(()=>smNext());await p.waitForTimeout(250);
 // 4) Bilmiyorum
 await p.evaluate(()=>sayEnd(false,''));assert(await p.evaluate(()=>q.bad===2&&!!document.querySelector('#sf .fb.bad')));
 if(vw===360){await p.evaluate(()=>smNext());await p.waitForTimeout(250);await p.screenshot({path:`/tmp/t/say-${l}.png`})}
}
// mikrofon yoksa yazma kutusu doğrudan açık
await p.evaluate(()=>{delete window.webkitSpeechRecognition;window.webkitSpeechRecognition=undefined;q=null;draw()});await p.waitForTimeout(300);
assert(await p.evaluate(()=>!document.getElementById('sm-mic')&&!document.getElementById('sty').hidden),'typing fallback');
assert.deepStrictEqual(errs,[]);console.log('turkceden-soyle-v1203 ok',vw)}
await b.close()})().catch(e=>{console.error(e);process.exit(1)});
