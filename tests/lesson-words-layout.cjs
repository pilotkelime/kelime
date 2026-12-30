// v317: lesson words sheet: Kelimeler (filters incl. Yok sayılan + list) first, Çalış box after with the five study modes.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(()=>{D.lang='en';D.courses=[{id:'c1',l:'en',n:'K'}];D.words={'en:challenger':{w:'challenger',s:1,lv:1,tr:'rakip'},'en:champion':{w:'champion',s:1,lv:2,tr:'şampiyon'},'en:alpha':{w:'alpha',s:1,lv:1,tr:'a'},'en:beta':{w:'beta',s:1,lv:1,tr:'b'},'en:poo':{w:'poo',s:3}};
 D.texts=[{id:'t1',l:'en',c:'c1',n:'Chess',t:'The challenger beat the champion. Alpha and beta met Monmouth and poo near Avaei.'}];save();cur=0;tab='lesson';window.lwFilter='all';lessonWordsPanel();
 const sh=document.querySelector('#sh2 .lesson-words-sheet'),kids=[...sh.children].map(e=>e.className||e.tagName.toLowerCase());const o={kids};
 o.chips=[...sh.querySelectorAll('.lw-filters button')].map(b=>b.textContent.replace(/\s+/g,' ').trim());
 o.visAll=[...sh.querySelectorAll('[data-j]:not([hidden])')].map(b=>b.dataset.k);
 sh.querySelector('[data-f="ign"]').click();const sh2=document.querySelector('#sh2 .lesson-words-sheet');o.visIgn=[...sh2.querySelectorAll('[data-j]:not([hidden])')].map(b=>b.textContent.replace(/\s+/g,' ').trim());
 o.studyDisabled=[...sh2.querySelectorAll('[data-study]:not([data-study="gram"])')].map(b=>b.disabled);/* v1023: Gramer kelime listesine bağlı değil, hep açık */if(sh2.querySelector('[data-study="gram"]')?.disabled)throw new Error('Gramer kapalı');
 sh2.querySelector('[data-f="lq"]').click();o.studyEnabled=[...document.querySelectorAll('#sh2 [data-study]')].filter(b=>b.dataset.study!=='build'/* v793: Cümle kur yalnız Cümle modunda etkin */).map(b=>b.disabled);
 document.querySelector('#sh2 [data-f="ign"]').click();document.querySelector('#sh2 .lw-rs').click();o.afterRestore=D.words['en:poo'].s;return o});
console.log(JSON.stringify(r));
const k=r.kids;assert(k.indexOf('lesson-study-box')<k.indexOf('lesson-words-tools')&&k.indexOf('lesson-words-tools')<k.indexOf('vlq lesson-words-list')&&!k.includes('lesson-words-close')/* v1213: altta Kapat yok, ✕ başlıkta */,JSON.stringify(k));// v343: Çalış kutusu başlığın hemen altında
assert(r.chips.length===6&&/Öbek önerisi/.test(r.chips[4])&&/Yok sayılan 1/.test(r.chips[5])&&!r.visAll.includes('ign')&&r.visIgn.length===1&&/poo/.test(r.visIgn[0])&&r.studyDisabled.every(x=>x)&&r.studyEnabled.every(x=>!x)&&r.afterRestore===0,JSON.stringify(r));
await p.evaluate(()=>{window.lwFilter='lq';lessonWordsPanel()});await p.screenshot({path:'/tmp/t/words317.png'});console.log('OK');await b.close()})();
