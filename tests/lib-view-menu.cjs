// Kütüphane: sekme satırı yerine tek "Görünüm" menüsü; yatay taşma yok
const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const cs of['light','dark']){const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',colorScheme:cs})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.lang='en';D.courses=[{id:'c1',n:'A',l:'en',cat:'Haber'}];D.texts=[{id:'a',l:'en',c:'c1',n:'La',t:'Hello world. Lesson.'}];save();setAppLang('en');tab='lib';libView='courses';draw()});
await p.waitForTimeout(500);
assert.equal(await p.locator('.lib-chips').count(),0,'sekme satırı kalktı');
const r=await p.evaluate(()=>({sx:document.documentElement.scrollWidth,sy:document.querySelector('.lib-search').getBoundingClientRect().top,vy:document.querySelector('.lib-view').getBoundingClientRect().top,h:document.querySelector('.lib-view').getBoundingClientRect().height}));
assert.ok(r.sx<=390&&r.h>=44&&r.sy<r.vy,'arama üstte, menü altında '+JSON.stringify(r));
await p.click('.lib-view');await p.waitForSelector('.msh.lvm');
assert.ok(await p.locator('.msh.lvm button').count()>=11);await p.screenshot({path:'/tmp/t/libmenu-'+cs+'.png'});
await p.click('.msh.lvm button:has-text("Kategoriler")');await p.waitForTimeout(300);
assert.equal(await p.evaluate(()=>libView),'categories');assert.match(await p.textContent('.lib-view span'),/Kategoriler/);
assert.deepEqual(errs.filter(e=>!/serviceWorker/.test(e)),[]);await p.close()}
await b.close();console.log('OK')})().catch(e=>{console.error(e);process.exit(1)});
// "Kaldığın yerden devam et" arama + görünüm çubuğunun altında olmalı
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.lang='en';D.courses=[{id:'c1',n:'A',l:'en'}];D.texts=[{id:'a',l:'en',c:'c1',n:'La',t:'Hello world. Lesson.',pg:0}];save();setAppLang('en');tab='lib';libView='courses';draw()});
await p.waitForTimeout(500);
const y=await p.evaluate(()=>{const q=s=>document.querySelector(s),t=e=>e?e.getBoundingClientRect().top:-1,h=[...document.querySelectorAll('.sec h3,h3')].find(e=>/Kaldığın yerden/.test(e.textContent));return{s:t(q('.lib-search')),v:t(q('.lib-view')),c:t(h)}});
assert.ok(y.c>0&&y.s<y.v&&y.v<y.c,'sıra: arama, görünüm, devam et '+JSON.stringify(y));
await b.close();console.log('OK order')})().catch(e=>{console.error(e);process.exit(1)});
// Arama kutusu: tek parça pill, iç kutu/çift çerçeve yok, ince
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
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
