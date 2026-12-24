const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const now=Date.now();const mk=(l,w,dk)=>({w,l,s:1,lv:1,tr:'x',en:'x',hint:'h',ex:'E',deck:dk,addAt:now,sc:{t:0}});
 D.words={'en:a':mk('en','a','İngilizce::Alt'),'en:b':mk('en','b','İngilizce'),'de:c':mk('de','c','Deutsch'),'ru:d':mk('ru','d','Русский'),'ru:e':mk('ru','e','Русский')};D.adPaused={};DV++;window._adIn=true;
 const o={};o.tree=adTree();const rows=()=>[...document.querySelectorAll('#v .ad-row')].filter(x=>!x.dataset.d.startsWith('!h:')/* v889: Hatalarım destesi ayrı */).map(x=>x.dataset.d+(x.classList.contains('pz')?':pz':''));
 tab='rev';adRender();o.rows=rows();
 const all0=cards('@L:all').length;adPauseSet('ru',true);o.rowsPz=rows();o.all1=cards('@L:all').length;o.ruDirect=cards('@L:ru').length;o.all0=all0;
 document.querySelector('.ad-row[data-d=ru] .ad-pzb').click();o.after=rows();o.all2=cards('@L:all').length;
 D.adUi={...D.adUi,subs:true};o.treeSubs=adTree();return o});
console.log(JSON.stringify(r));
assert.deepEqual(r.tree,['en','de','ru'],'3 deste, alt deste yok');assert.deepEqual(r.rows,['en','de','ru']);
assert.deepEqual(r.rowsPz,['en','de','ru:pz']);assert.equal(r.all0,5);assert.equal(r.all1,3,'bekleyen dil tüm kelimelere girmez');assert.equal(r.ruDirect,2,'Rusça deste doğrudan açılınca çalışır');
assert.deepEqual(r.after,['en','de','ru']);assert.equal(r.all2,5);assert.ok(r.treeSubs.length>3,'ayarla alt desteler açılabilir');
assert.deepEqual(errs,[]);console.log('OK deck-pause');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
