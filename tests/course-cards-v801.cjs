// v801: kurs ve ders kartı tek düzen (lxCard), kurs sayıları tekil kelimelerden, kurs bilgisi paneli, ⋯ menüsü
const {chromium}=require('playwright'),assert=require('assert');(async()=>{const b=await chromium.launch();
for(const l of ['de','en','ru']){const p=await(await b.newContext({viewport:{width:412,height:900},serviceWorkers:'block'})).newPage(),err=[];p.on('pageerror',e=>/serviceW/i.test(e.message)||err.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
await p.evaluate(l=>{D.lang=l;const V=(l==='ru'?'альфа бета гамма дельта сигма':'alfa beta gama delta sigma').split(' ');D.words={};D.words[l+':'+V[0]]={w:V[0],l,tr:'x',s:1,lv:1};D.words[l+':'+V[1]]={w:V[1],l,tr:'x',s:2};
 D.courses=[{id:'c1',l,n:'Kurs bir',lvl:1},{id:'c2',l,n:'Kurs iki'}];D.texts=[{id:'a',l,c:'c1',n:'D1',t:V.slice(0,3).join(' ')+'.',done:true},{id:'b',l,c:'c1',n:'D2',t:V.slice(1,5).join(' ')+'.',dur:60},{id:'c',l,c:'c2',n:'D3',t:V[0]+' '+V[0]+'.'}];
 for(let i=0;i<30;i++){D.courses.push({id:'k'+i,l,n:'Z kurs '+i});D.texts.push({id:'z'+i,l,c:'k'+i,n:'Z'+i,t:V[2]+'.'})}
 delete D.libSort;D.libEdit=false;DV++;save();go('lib');libSet('courses');libShow('c')/* v848: kütüphane ilk açılışta gruplu (Kategoriler) gelir */},l);
const card=p.locator('.lib-crow[data-cs="c1"]');await card.scrollIntoViewIfNeeded();await p.waitForFunction(()=>!document.querySelector('.lib-crow[data-cs="c1"]').hasAttribute('data-cw'));
assert.deepEqual(await card.locator('.lnum i').allTextContents(),['3','1','1'],'tekil kelimeler');
assert.match(await card.textContent(),/%20 bilinen · %60 yeni[\s\S]*2 ders · 1 bitti/);
assert.ok(await p.locator('.lib-crow[data-cw]').count()>5,'uzaktaki kurslar hesaplanmaz');
const box=s=>p.evaluate(s=>{const r=document.querySelector(s+' .lth').getBoundingClientRect();return[Math.round(r.width),Math.round(r.height)]},s),A=await box('.lib-crow');
await p.evaluate(()=>libShow('l'));const B=await box('.lrow2.lx-lc');assert.deepEqual(A,B,'kütüphane ders kartı aynı boy');assert.ok(A[1]>190);
await p.evaluate(()=>openC('c1'));assert.deepEqual(await box('.lrow2.lx-lc'),A,'kurs ekranı kartı aynı boy');
assert.deepEqual(await p.locator('.lx-ci-b>b').allTextContents(),['3','1','1']);assert.deepEqual(await p.locator('.lx-ci-b>small').allTextContents(),['%60','%20','%20']);
assert.deepEqual(await p.locator('.lx-ci-g b').allTextContents(),['7','5','1 / 2','1:00']);assert.equal(await p.evaluate(()=>scrollY),0);
// kelime öğrenilince sayılar yenilenir
await p.evaluate(()=>{const k=Object.keys(D.words)[0];D.words[k].s=2;DV++;libShow('c');go('lib');libSet('courses')});await p.locator('.lib-crow[data-cs="c1"]').scrollIntoViewIfNeeded();await p.waitForFunction(()=>[...document.querySelectorAll('.lib-crow[data-cs="c1"] .lnum i')].map(x=>x.textContent).join()==='3,0,2');
const calm=()=>p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,300)))));/* v821: pencere göründükten sonraki 250 ms'de dokunuş sayılmaz */
// ⋯ menüsü kütüphaneden açılır; bilgi yerinde, yeniden adlandırma kursu açar
await p.click('.lib-crow[data-cs="c1"] .lx-lc-more');await calm();assert.equal(await p.evaluate(()=>tab),'lib');await p.click('#sh2 button:has-text("Kurs bilgisi")');assert.equal(await p.locator('#sh2 .lx-ci').count(),1);await calm();await p.click('#sh2 button[aria-label="Kapat"]')/* v939: Kapat, sağ üstte ✕ (menu.js) */;assert.equal(await p.locator('#sh2').count(),0);
await p.click('.lib-crow[data-cs="c1"] .lx-lc-more');await calm();await p.click('#sh2 button:has-text("Adını değiştir")');assert.equal(await p.evaluate(()=>tab),'course');assert.equal(await p.inputValue('#cn2'),'Kurs bir');
await p.evaluate(()=>{go('lib');D.libEdit=true;libSet('courses')});assert.ok(await p.locator('.lib-crow:not(.lx-lc) .lbt button').count()>10,'elle sıralama kısa satır');
assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0);assert.deepEqual(err,[]);await p.close()}
await b.close();console.log('ok')})().catch(e=>{console.error(e);process.exit(1)})
