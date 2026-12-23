// Kütüphane: sekme satırı yerine tek "Görünüm" menüsü; yatay taşma yok
const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch(require('fs').existsSync('/usr/bin/google-chrome')?{executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']}:{});
for(const cs of['light','dark']){const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',colorScheme:cs})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.lang='en';D.courses=[{id:'c1',n:'A',l:'en',cat:'Haber'}];D.texts=[{id:'a',l:'en',c:'c1',n:'La',t:'Hello world. Lesson.'}];save();setAppLang('en');tab='lib';libView='courses';draw()});
await p.waitForTimeout(500);
assert.equal(await p.locator('.lib-view').count(),0,'uzun görünüm menüsü kalktı');
const r=await p.evaluate(()=>({sx:document.documentElement.scrollWidth,sy:document.querySelector('.lib-search').getBoundingClientRect().top,ky:document.querySelector('.lib-kinds').getBoundingClientRect().top,h:Math.min(...[...document.querySelectorAll('.lib-kinds>button,.lib-fbtn')].map(e=>e.getBoundingClientRect().height)),n:document.querySelectorAll('.lib-kinds>button').length}));
assert.ok(r.sx<=390&&r.h>=44&&r.sy<r.ky&&r.n===6,'arama üstte, sekmeler altında '+JSON.stringify(r));
await p.click('.lib-fbtn');await p.waitForSelector('.msh.lfs');await p.waitForTimeout(400);await p.screenshot({path:'/tmp/t/libmenu-'+cs+'.png'});
await p.click('.msh.lfs .lfs-list button:has-text("Haber")');await p.waitForTimeout(300);
assert.equal(await p.evaluate(()=>libF.cat),'Haber');await p.click('.lfs-go');await p.waitForTimeout(200);
assert.equal(await p.locator('#sh2').count(),0);assert.match(await p.textContent('.lib-act'),/Haber/);await p.evaluate(()=>libFClear());
assert.deepEqual(errs.filter(e=>!/serviceWorker/.test(e)),[]);await p.close()}
await b.close();console.log('OK')})().catch(e=>{console.error(e);process.exit(1)});
// "Kaldığın yerden devam et" arama + görünüm çubuğunun altında olmalı
(async()=>{const b=await chromium.launch(require('fs').existsSync('/usr/bin/google-chrome')?{executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']}:{});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.lang='en';D.courses=[{id:'c1',n:'A',l:'en'}];D.texts=[{id:'a',l:'en',c:'c1',n:'La',t:'Hello world. Lesson.',pg:0}];save();setAppLang('en');tab='lib';libView='courses';draw()});
await p.waitForTimeout(500);
const y=await p.evaluate(()=>{const q=s=>document.querySelector(s),t=e=>e?e.getBoundingClientRect().top:-1,h=[...document.querySelectorAll('.sec h3,h3')].find(e=>/Çalışmaya devam et/.test(e.textContent));return{s:t(q('.lib-search')),v:t(q('.lib-kinds')),c:t(h)}});
assert.ok(y.c>0&&y.s<y.v&&y.v<y.c,'sıra: arama, sekmeler, devam et '+JSON.stringify(y));
await b.close();console.log('OK order')})().catch(e=>{console.error(e);process.exit(1)});
// Arama kutusu: tek parça pill, iç kutu/çift çerçeve yok, ince
(async()=>{const b=await chromium.launch(require('fs').existsSync('/usr/bin/google-chrome')?{executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']}:{});
for(const cs of['light','dark']){const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',colorScheme:cs})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.lang='en';D.courses=[{id:'c1',n:'A',l:'en'}];D.texts=[{id:'a',l:'en',c:'c1',n:'Nokia lesson',t:'Hello world. Lesson.'}];save();setAppLang('en');tab='lib';libView='courses';draw()});
await p.waitForTimeout(400);
assert.equal(await p.locator('.lib-clr:visible').count(),0,'boşken temizle düğmesi yok');
await p.click('#libq');await p.keyboard.type('Nok');await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const i=document.querySelector('#libq'),c=getComputedStyle(i),l=document.querySelector('label.lib-search').getBoundingClientRect();return{bw:c.borderTopWidth,ol:c.outlineStyle,sh:c.boxShadow,lh:Math.round(l.height),clr:getComputedStyle(document.querySelector('.lib-clr')).display}});
assert.ok(r.bw==='0px'&&(r.ol==='none'||r.ol==='')&&r.sh==='none','iç kutu yok '+JSON.stringify(r));assert.ok(r.lh<=48,'ince '+r.lh);assert.notEqual(r.clr,'none','yazınca ✕ görünür');
await p.screenshot({path:'/tmp/t/search-'+cs+'.png',clip:{x:0,y:0,width:390,height:420}});
await p.click('.lib-clr');assert.equal(await p.inputValue('#libq'),'');await p.close()}
await b.close();console.log('OK search')})().catch(e=>{console.error(e);process.exit(1)});
// Ders kelimeleri paneli: filtre seçilince diğer satırlar görünmez
(async()=>{const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');const b=await chromium.launch(require('fs').existsSync('/usr/bin/google-chrome')?{executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']}:{});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{D.courses=[{id:'c',n:'A',l:'en'}];D.texts=[{id:'t',l:'en',c:'c',n:'Ch',t:'Marilla saw a hollow fringed with alders. Then Rachel Lynde, NTSB and Mrs Cuthbert came.'}];save();setAppLang('en');cur=0;window.lwFilter='pur';lessonWordsPanel();await new Promise(r=>setTimeout(r,300));const v=[...document.querySelectorAll('#sh2 [data-j]')].filter(b=>getComputedStyle(b).display!=='none').map(b=>b.dataset.k+':'+b.querySelector('b').textContent);return{v,bulk:document.querySelector('#lwBulk').textContent}});
assert.ok(r.v.length&&r.v.every(x=>x.startsWith('pur:')),'yalnız özel ad/gereksiz görünür '+r.v);assert.ok(!r.v.join().includes('fringed'),'fringed mor değil');assert.ok(!/Mor/.test(r.bulk),r.bulk);
await p.evaluate(()=>{window.lwFilter='blue';lessonWordsPanel()});await p.waitForTimeout(200);
const bl=await p.evaluate(()=>[...document.querySelectorAll('#sh2 [data-j]')].filter(b=>getComputedStyle(b).display!=='none').map(b=>b.dataset.k+':'+b.querySelector('b').textContent));assert.ok(bl.every(x=>x.startsWith('blue:'))&&bl.join().includes('fringed'),'mavi filtre '+bl);
await b.close();console.log('OK lw-filter')})().catch(e=>{console.error(e);process.exit(1)});
