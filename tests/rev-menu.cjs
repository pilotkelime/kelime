const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),o={};
 D.lang='en';D.words={};for(let i=0;i<4;i++)D.words['en:n'+i]={w:'n'+i,l:'en',s:1,lv:1,tr:'x',en:'y',hint:'h',ex:'e n'+i,deck:'D',addAt:Date.now(),sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,step:0,pos:i}};DV++;
 window._adIn=true;startRev(encodeURIComponent('@L:en|D'));await W(600);
 o.gearBtn=!!document.querySelector('.rtop button[aria-label="Ayarlar"]');
 revMenu();const t=[...document.querySelectorAll('.rv-menu button')].map(x=>x.textContent.trim());o.menu=t;o.redoDis=document.querySelector('.rv-menu button.rvm-dis').disabled;
 closeSheet();revGear();o.gear=[...document.querySelectorAll('.rv-menu button')].map(x=>x.textContent.trim());closeSheet();
 // cevapla → geri al → yeniden yap
 const k0=rv.k;revShow();await W(300);if(!rv.ans){rv.ans=true;revShow();await W(300)}
 answer(3);await W(400);o.afterAns=D.words[k0].sc.reps;const kNext=rv.k;
 revUndo();await W(400);o.afterUndo=D.words[k0].sc.reps;o.redoSet=!!rv.redo;revMenu();o.redoOn=!document.querySelector('.rv-menu button.rvm-dis').disabled;closeSheet();
 revRedo();await W(400);o.afterRedo=D.words[k0].sc.reps;o.redoCleared=!rv.redo;
 revMenu();document.querySelectorAll('.rv-menu button')[2].click();o.flagRows=document.querySelectorAll('.rv-menu .fgrow').length;closeSheet();return o});
console.log(JSON.stringify(r));
assert.ok(r.gearBtn);assert.deepEqual(r.menu.map(x=>x.replace(/\s+/g,' ')).length,8);assert.ok(r.redoDis);assert.equal(r.gear.length,6);assert.ok(r.gear.includes("Otomatik ses ayarı"));
assert.ok(r.afterAns>r.afterUndo,'geri al çalışmalı');assert.ok(r.redoSet&&r.redoOn,'yeniden yap açılmalı');assert.equal(r.afterRedo,r.afterAns,'yeniden yap cevabı geri getirmeli');assert.ok(r.redoCleared);assert.equal(r.flagRows,8);
assert.deepEqual(errs,[]);console.log('OK rev-menu');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
