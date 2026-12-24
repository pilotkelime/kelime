// v838: (1) sözlükte sesli arama: mikrofon düğmesi, ders dilinde dinler, "Türkçe söyle" ile dil değişir, sonuç arama kutusuna yazılır ve liste süzülür; destek yoksa düğme yok.
// (2) kelime yalnız ders içinde dokununca kopyalanır; sözlükten açılan kartta kopyalanmaz. Üç dil.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();const cx=await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'});const p=await cx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>{window.__sr=[];window.webkitSpeechRecognition=function(){const r=this;window.__sr.push(r);r.start=()=>{r.on=1};r.abort=()=>{r.on=0;r.onend&&r.onend()};r.say=(t,f)=>r.onresult({results:[Object.assign([{transcript:t}],{isFinal:f})]})};window.SpeechRecognition=window.webkitSpeechRecognition;
 window.__cp=[];Object.defineProperty(navigator,'clipboard',{value:{writeText:t=>{window.__cp.push(t);return Promise.resolve()}},configurable:true})});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
for(const [l,code,word,trw] of [['en','en-GB','Garden.','bahçe'],['de','de-DE','Garten','bahçe'],['ru','ru-RU','Сад','бахче']]){
 await p.evaluate(l=>{D.lang=l;D.words={};for(const w of['garden','garten','сад','house','haus'])D.words[l+':'+w]={w,l,s:1,lv:1,tr:w==='house'||w==='haus'?'ev':'bahçe',en:'x'};dq='';DV++;go('dict')},l);
 await p.waitForSelector('#dmic');const box=await p.$eval('.dsearch',e=>({w:e.scrollWidth<=e.clientWidth+1,h:[...e.children].map(c=>Math.round(c.getBoundingClientRect().height))}));assert(box.w,'arama satırı taşmıyor');
 await p.click('#dmic');let s=await p.evaluate(()=>({lang:__sr.at(-1).lang,txt:document.querySelector('#dvoice').innerText,on:document.querySelector('#dmic').classList.contains('on')}));
 assert.equal(s.lang,code);assert.match(s.txt,/Dinliyorum…/);assert.match(s.txt,/Türkçe söyle/);assert(s.on);
 await p.evaluate(w=>__sr.at(-1).say(w,true),word);await p.waitForTimeout(350);
 s=await p.evaluate(()=>({q:document.querySelector('#dq').value,dq,hid:document.querySelector('#dvoice').hidden,rows:[...document.querySelectorAll('#dlist .drow,#dlist [data-k]')].map(r=>r.innerText.split('\n')[0]).join('|')}));
 assert.equal(s.q,l==='de'?'Garten':word.replace('.','').toLowerCase(),l+' kutuya yazıldı');assert(s.hid);assert(!/house|haus/i.test(s.rows),'liste süzüldü: '+s.rows);
 // v880: yazı varken mikrofonun yerinde ✕ var; önce temizlenir
 const clr=async()=>{await p.click('#dclr');await p.waitForTimeout(260)};await clr();
 // Türkçe söyle
 await p.click('#dmic');await p.click('#dvoice .chip');assert.equal(await p.evaluate(()=>__sr.at(-1).lang),'tr-TR');await p.evaluate(()=>__sr.at(-1).say('Ev',true));await p.waitForTimeout(350);assert.equal(await p.$eval('#dq',e=>e.value),'ev');
 // vazgeç
 await clr();await p.click('#dmic');await p.click('#dvoice .chip:last-child');assert(await p.$eval('#dvoice',e=>e.hidden));assert(!(await p.$eval('#dmic',e=>e.classList.contains('on'))));
 // kopyalama: sözlükte yok, derste var
 const c=await p.evaluate(l=>{__cp.length=0;const w=Object.values(D.words)[0].w;card(w,w,l);const a=__cp.length;document.querySelector('#sh').innerHTML='';const t=tab;tab='lesson';try{card(w,'x '+w+' y',l)}catch(e){}const b2=__cp.slice();tab=t;document.querySelector('#sh').innerHTML='';return{a,b2,w}},l);
 assert.equal(c.a,0,'sözlükte kopyalanmaz');assert.deepEqual(c.b2,[c.w],'derste kopyalanır')}
await p.evaluate(()=>{go('dict')});await p.click('#dmic');await p.screenshot({path:'/tmp/claude-0/s/235339113294/scratchpad/shot/v838.png',clip:{x:0,y:0,width:412,height:300}});
// destek yoksa düğme çıkmaz
await p.evaluate(()=>{lxVoiceStop();delete window.webkitSpeechRecognition;window.SpeechRecognition=undefined;draw()});assert.equal(await p.$('#dmic'),null);
assert.deepEqual(er,[]);console.log('PASS voice-search-v838');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
