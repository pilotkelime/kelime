// v895 (Pilot): sözlükte seviye süzgeci açıkken kelimenin seviyesi değişip süzgece uymaz olunca satır HEMEN listeden çıkar (sayı da düşer);
// süzgeç yoksa ya da yeni seviye süzgeçteyse satır kalır; çok anlamlı kelimede yalnız uymayan anlam satırı çıkar; kaydırıp "biliyorum" da aynı; Geri al satırı geri getirir. en/de/ru.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{}),cx=await b.newContext({viewport:{width:412,height:915},deviceScaleFactor:2,hasTouch:true,isMobile:true,serviceWorkers:'block'}),p=await cx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const keys=()=>p.evaluate(()=>[...document.querySelectorAll('#dlist .drow')].filter(r=>r.style.opacity!=='0').map(r=>r.dataset.k.slice(3))),cnt=()=>p.evaluate(()=>+document.querySelector('#dcount').textContent.match(/^([\d.]+) sonuç/)[1].replace(/\./g,''));
const setLv=async(k,n)=>{await p.evaluate(k=>{const r=document.querySelector('#dlist .drow[data-k="'+CSS.escape(k)+'"]');r.scrollIntoView({block:'center'});r.querySelector('.lvc').click()},k);await p.waitForSelector('#lxLvPick .lxl');await p.evaluate(n=>document.querySelector('#lxLvPick .lxl[data-l="'+n+'"]').click(),n);await p.waitForTimeout(450)};
for(const l of['en','de','ru']){const K=x=>l+':'+x;
 const seed=lv=>p.evaluate(([l,lv])=>{document.getElementById('undob')?.remove();D.lang=l;D.words={};for(let i=0;i<12;i++)D.words[l+':w'+String(i).padStart(2,'0')]={w:'w'+String(i).padStart(2,'0'),l,s:1,lv:i<8?1:2,tr:'anlam '+i,en:'x',ex:'A w here.'};
  D.words[l+':go']={w:'go',l,s:1,lv:1,tr:'gitmek / hamle',en:'leave / turn',ex:'I go. / My go.'};D.words[l+':go#1']={w:'go',l,s:1,lv:1,of:l+':go',sn:1,tr:'gitmek'};D.words[l+':go#2']={w:'go',l,s:1,lv:1,of:l+':go',sn:2,tr:'hamle'};
  const f=dfo();Object.assign(f,{lv,sort:'az',sv:'split'});dq='';DV++;go('dict');scrollTo(0,0)},[l,lv]);
 // süzgeç 1: seviye 3 yapılan satır hemen çıkar
 await seed('1');await p.waitForSelector('#dlist .drow');await p.waitForTimeout(300);let a=await keys(),n0=await cnt();assert(a.includes('w03')&&a.includes('go#1')&&a.includes('go#2')&&!a.includes('w09'),l+JSON.stringify(a));
 await setLv(K('w03'),3);let c=await keys();assert(!c.includes('w03'),l+' seviye 3 → süzgeç 1’den çıkar '+JSON.stringify(c));assert.deepEqual(c,a.filter(x=>x!=='w03'),'diğer satırlar yerinde');assert.equal(await cnt(),n0-1,'sayı düşer');
 assert.equal(await p.evaluate(k=>D.words[k].lv,K('w03')),3);assert.equal(await p.evaluate(()=>document.querySelectorAll('#dlist .drow').length),c.length,'satır DOM’dan da kalkar');
 // bilinen yapılan da çıkar
 await setLv(K('w05'),5);c=await keys();assert(!c.includes('w05'),l+' bilinen → çıkar');assert.equal(await cnt(),n0-2);
 // çok anlamlı: yalnız değişen anlam satırı çıkar
 await setLv(K('go#1'),5);c=await keys();assert(!c.includes('go#1')&&c.includes('go#2'),l+' yalnız 1. anlam çıkar '+JSON.stringify(c));
 await setLv(K('go#2'),3);c=await keys();assert(!c.includes('go#2'),l+' 2. anlam da çıkar '+JSON.stringify(c));
 // aynı seviyede kalırsa kalır
 await setLv(K('w01'),1);assert((await keys()).includes('w01'));
 // çoklu süzgeç 1+3: 3 kalır, 2 çıkar
 await seed('1,3');await p.waitForSelector('#dlist .drow');await p.waitForTimeout(300);await setLv(K('w02'),3);assert((await keys()).includes('w02'),l+' 3 süzgeçte: kalır');await setLv(K('w02'),2);assert(!(await keys()).includes('w02'),l+' 2 süzgeçte değil: çıkar');
 // süzgeç yok: hiçbir satır çıkmaz, rozet güncellenir
 await seed('all');await p.waitForSelector('#dlist .drow');await p.waitForTimeout(300);a=await keys();await setLv(K('w04'),5);assert.deepEqual(await keys(),a,l+' süzgeç yokken kalır');assert(await p.evaluate(k=>!!document.querySelector('#dlist .drow[data-k="'+k+'"] .lvc svg'),K('w04')),'rozet ✓');
 // kaydırma eylemi (biliyorum) + Geri al: satır çıkar, geri alınca yerine döner
 await seed('1');await p.waitForSelector('#dlist .drow');await p.waitForTimeout(300);a=await keys();n0=await cnt();await p.evaluate(k=>lxSwRun('known',k,document.querySelector('#dlist .drow[data-k="'+k+'"]')),K('w06'));await p.waitForTimeout(450);
 assert(!(await keys()).includes('w06'),l+' kaydırınca çıkar');assert.equal(await cnt(),n0-1);await p.evaluate(()=>document.querySelector('#undob button').click());await p.waitForTimeout(450);assert.deepEqual(await keys(),a,l+' geri alınca aynı yerde');assert.equal(await cnt(),n0);assert.equal(await p.evaluate(k=>D.words[k].lv,K('w06')),1)}
assert.deepEqual(er,[]);console.log('PASS dict-filter-leave-v895');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
