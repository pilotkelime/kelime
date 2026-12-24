// v911: seslendirme "(Pl.)", "→" gibi notları okumaz — kart içindeki hoparlör, sözlük, balon ve otomatik okuma aynı kural. Üç dil.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']}),p=await(await b.newContext({serviceWorkers:'block'})).newPage();let bad=0;const T=(n,ok,x)=>{console.log((ok?'ok   ':'FAIL ')+n+(ok?'':' '+JSON.stringify(x)));if(!ok)bad++};
await p.addInitScript(()=>{const S=[];Object.defineProperty(window,'__say',{value:S});const o=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=u=>{S.push(u.text);setTimeout(()=>{try{u.onstart&&u.onstart({});u.onend&&u.onend({})}catch(_){}},5)}});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const c=await p.evaluate(()=>['die Bemühungen (Pl.) → die Bemühung','die Eltern (Pl.)','go → went → gone','люди (мн. ч.) → человек','take (sth) off','Sein (oder nicht sein)','A plan. Pl. 5','well-known · famous','Er kam um 5 Uhr.'].map(lxSpeakClean));
T('temizleme',JSON.stringify(c)===JSON.stringify(['die Bemühungen, die Bemühung','die Eltern','go, went, gone','люди, человек','take (sth) off','Sein (oder nicht sein)','A plan. 5','well-known, famous','Er kam um 5 Uhr.']),c);
const W={de:'die Bemühungen (Pl.) → die Bemühung',en:'the efforts (Pl.) → effort',ru:'люди (мн.) → человек'};
for(const L of Object.keys(W)){await p.evaluate(([L,w])=>{D.lang=L;D.words={[L+':x']:{w,l:L,s:1,lv:1,tr:'çabalar',en:'efforts',ex:'Aa <b>x</b> bb.',extr:'a',hint:'h',pos:'Noun',cfx:1,imgs:['']}};DV++;startRev('@L:'+L);rv.ans=true;revShow()},[L,W[L]]);await p.waitForTimeout(1300);
 const f=p.frames().find(f=>f!==p.mainFrame()&&f.parentFrame());const n=await f.evaluate(async()=>{__say.length=0;const b=document.querySelector('#qa .word .ttsb,#qa .term .ttsb');if(!b)return null;b.click();await new Promise(r=>setTimeout(r,500));return[b.dataset.t,...__say]});
 await p.evaluate(w=>{__say.length=0;speak(w,D.lang)},W[L]);await p.waitForTimeout(400);const m=await p.evaluate(()=>__say.slice());
 T(L+' kart + sözlük',n&&n.length===2&&!/[→(]|Pl\.|мн/.test(n[1])&&n[1].includes(',')&&m.length&&!/[→(]|Pl\.|мн/.test(m[0]),{n,m});await p.evaluate(()=>go('home'));await p.waitForTimeout(200)}
console.log(bad?'FAIL':'PASS');await b.close();process.exit(bad?1:0)})();
