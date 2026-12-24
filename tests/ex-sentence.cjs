// v343: hızlı seviye butonu örnek cümle olarak dersin TÜM metnini değil tek cümleyi kaydeder; eski bozuk kayıtlar onarılır; Çalış kutusu başlığın altında.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/translate\.googleapis|mymemory/,r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify([[['yaralar','x']]])}));
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{D.lang='en';D.words={};D.courses=[{id:'c1',l:'en',n:'K'}];
 const text="An explosion at a plant in Baric kills at least eleven people and injures more than seventeen hundred others. On 12 December a powerful explosion occurred at the Prva Iskra plant in a suburb of Belgrade. The plant makes high explosives such as TNT for military and civilian use.";
 D.texts=[{id:'t1',l:'en',c:'c1',n:'Wiki',t:text}];save();openL(0);await new Promise(r=>setTimeout(r,500));lqWords();await new Promise(r=>setTimeout(r,400));
 const out={};const rows=[...document.querySelectorAll('.lw-blue')];const row=rows.find(x=>/injures/i.test(x.textContent));row.querySelector('[data-q="1"]').click();await new Promise(r=>setTimeout(r,250));
 out.ex=D.words['en:injures'].ex;
 // eski bozuk kayıt: tüm metin örnek cümle
 D.words['en:plant']={w:'plant',s:1,lv:1,tr:'bitki',ex:text+' '+text};const n=lxFixLongEx();out.fixed=n;out.plantEx=D.words['en:plant'].ex;
 // Çalış kutusu başlıktan hemen sonra, kelime listesinden önce
 lessonWordsPanel();const sh=document.querySelector('.lesson-words-sheet'),kids=[...sh.children].map(e=>e.tagName+'.'+(e.className||'').split(' ')[0]);out.kids=kids;
 return out});
console.log(JSON.stringify(r));
assert.ok(r.ex&&r.ex.length<130&&/injures/.test(r.ex)&&!/Belgrade/.test(r.ex),'tek cümle olmalı: '+r.ex);
assert.ok(r.fixed>=1&&r.plantEx.length<=260,'eski kayıt onarılmalı: '+r.plantEx);
const i=n=>r.kids.findIndex(x=>x.includes(n));assert.ok(i('lesson-study-box')===1&&i('lw-box')===2&&i('lesson-words-tools')===3&&i('vlq')>3,'sıra: '+r.kids);/* v901: süzgeç kutuları (lw-box) aramanın üstünde */
assert.deepEqual(errs,[]);console.log('OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
