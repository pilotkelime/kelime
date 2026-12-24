// v839: kelime kartındaki örnek cümlede KELİMEYE dokununca küçük anlam balonu açılır: sözlükteki kelimenin kendi (yoksa kökünün) anlamı, sözlükte olmayanın anlık çevirisi.
// Kart değişmez, hiçbir şey kaydedilmez, kopyalanmaz. Çeviri 🇹🇷 bayrağıyla açılır; cümleye dokunmak çeviriyi açmaz. "Kartı aç / Sözlüğe ekle" normal kartı açar. Üç dil.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:412,height:838},hasTouch:true,isMobile:true,serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>{window.__cp=[];Object.defineProperty(navigator,'clipboard',{value:{writeText:t=>{window.__cp.push(t);return Promise.resolve()}},configurable:true})});
await p.route(/^https?:\/\/(?!localhost)/,r=>/translate\.googleapis/.test(r.request().url())?r.fulfill({contentType:'application/json',body:JSON.stringify([[['hızlıca','quickly']],[]])}):r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
for(const l of['en','de','ru']){
 await p.evaluate(l=>{D.lang=l;D.words={};const W=(w,x)=>D.words[l+':'+w]={w,l,s:1,lv:1,en:'x',...x};W('garden',{tr:'bahçe / bostan',ex:'The tall garden walls quickly fell.',extr:'Yüksek bahçe duvarları hızla yıkıldı.'});W('wall',{tr:'duvar'});W('walls',{tr:'duvarlar',of:l+':wall'});W('tall',{tr:'uzun, yüksek / abartılı'});DV++;lemmaIdx=null;go('dict');const w=D.words[l+':garden'];card(w.w,w.ex,l)},l);
 await p.waitForSelector('#sh .psent');await p.waitForTimeout(600);const snap=()=>p.evaluate(()=>JSON.stringify(D.words));const before=await snap();
 const tapWord=async w=>{const pt=await p.evaluate(w=>{const el=document.querySelector('#sh .psent'),tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);for(let n;n=tw.nextNode();){const i=n.textContent.indexOf(w);if(i>=0&&!n.parentElement.closest('.str')){const r=document.createRange();r.setStart(n,i);r.setEnd(n,i+w.length);const c=r.getBoundingClientRect();return[c.left+c.width/2,c.top+c.height/2]}}},w);await p.touchscreen.tap(pt[0],pt[1]);await p.waitForTimeout(250)};
 // sözlükteki kelime
 await tapWord('tall');let t=await p.evaluate(()=>{const e=document.querySelector('#lxwb');return e&&{txt:e.innerText,x:Math.round(e.getBoundingClientRect().left+e.getBoundingClientRect().width/2-innerWidth/2),in:e.getBoundingClientRect().right<=innerWidth&&e.getBoundingClientRect().left>=0,str:document.querySelector('#sh .str').hidden,head:document.querySelector('#sh .lqw').innerText}});
 assert(t,l+' balon açıldı');assert.match(t.txt,/tall[\s\S]*uzun, yüksek \/ abartılı[\s\S]*Kartı aç/);assert(Math.abs(t.x)<=1,'balon ortada');assert(t.in);assert(t.str,'cümleye dokunmak çeviriyi açmaz');assert.match(t.head,/garden/i,'kart değişmedi');
 // köke bağlı biçim: kendi çevirisi + kök
 await tapWord('walls');t=await p.$eval('#lxwb',e=>e.innerText);assert.match(t,/walls\s*→ wall[\s\S]*duvarlar/);
 // sözlükte olmayan: anlık çeviri, "Sözlüğe ekle"
 await tapWord('quickly');await p.waitForTimeout(400);t=await p.$eval('#lxwb',e=>e.innerText);assert.match(t,/quickly[\s\S]*hızlıca[\s\S]*Sözlüğe ekle/);
 assert.equal(await snap(),before,'balon hiçbir şeyi kaydetmez');assert.equal(await p.evaluate(()=>__cp.length),0,'kopyalamaz');
 if(l==='en')await p.screenshot({path:'/tmp/claude-0/s/235339113294/scratchpad/shot/v839.png'});
 // dışarı dokununca kapanır; 🇹🇷 çeviriyi açar/kapatır
 await p.touchscreen.tap(206,30);await p.waitForTimeout(150);assert.equal(await p.$('#lxwb'),null);
 await p.locator('#sh .psent>.pfg>.ptr').first().tap();assert.equal(await p.$eval('#sh .str',e=>e.hidden),false);assert.equal(await p.$('#lxwb'),null);await p.locator('#sh .psent>.pfg>.ptr').first().tap();assert.equal(await p.$eval('#sh .str',e=>e.hidden),true);
 // "Sözlüğe ekle" normal kartı açar: derste mavi kelimeye dokunmakla aynı işlem
 await tapWord('quickly');await p.click('#lxwbo');await p.waitForTimeout(300);assert.match(await p.$eval('#sh .lqw',e=>e.innerText),/quickly/i);await p.waitForTimeout(400);assert.equal(await p.evaluate(l=>(D.words[l+':quickly']||{}).s,l),1,'derste mavi kelimeye dokunmakla aynı: 1. seviyede eklenir');await p.evaluate(()=>window._cardClose());await p.waitForTimeout(500)}
// v841: kayıtlı çevirisi olmayan cümlede de 🇹🇷 var; dokununca o anda çevrilir, karta kaydedilmez
await p.evaluate(()=>{const l='en';D.lang=l;D.words={'en:rubbly':{w:'rubbly',l,s:1,lv:1,tr:'molozlu',en:'stony',ex:'The path was rubbly and hard to walk on.'}};DV++;go('dict');card('rubbly','The path was rubbly and hard to walk on.',l)});await p.waitForSelector('#sh .psent>.pfg>.ptr');await p.waitForTimeout(500);
const b4=await p.evaluate(()=>JSON.stringify([D.words['en:rubbly'].extr,D.words['en:rubbly'].ex]));await p.locator('#sh .psent>.pfg>.ptr').first().tap();await p.waitForTimeout(500);
const q=await p.$eval('#sh .str',e=>({h:e.hidden,t:e.innerText,sp:!!e.querySelector('.psp')}));assert.equal(q.h,false);assert.match(q.t,/hızlıca[\s\S]*anlık çeviri/);assert(q.sp);assert.equal(await p.evaluate(()=>JSON.stringify([D.words['en:rubbly'].extr,D.words['en:rubbly'].ex])),b4,'kaydedilmedi');
await p.locator('#sh .psent>.pfg>.ptr').first().tap();assert.equal(await p.$eval('#sh .str',e=>e.hidden),true);
assert.deepEqual(er,[]);console.log('PASS sent-word-tip-v839');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
