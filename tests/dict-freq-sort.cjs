// Sözlük: "📊 Kullanım sıklığı" — wordfreq tabanlı sıra (freq-en/de.txt); bilinmeyenler sonda, etiket yedek ölçüt.
const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const run=async(l,words,expect)=>{
 await p.evaluate(([l,words])=>{D.lang=l;D.df={lv:'all',img:'all',src:'all',sort:'freq'};
  words.forEach(([w,tags])=>{D.words[l+':'+w.toLowerCase()]={w,l,s:1,lv:1,tr:'x',tags:tags||'',due:Date.now()-1000,addAt:Date.now()}});save();setAppLang(l)},[l,words]);
 await p.evaluate(()=>go('dict'));await p.waitForTimeout(1500);
 const order=await p.evaluate(()=>[...document.querySelectorAll('.drow')].map(r=>r.querySelector('b').textContent));
 assert.deepEqual(order,expect,l+': '+order);return order};
await run('en',[['serendipity'],['apple'],['the'],['house'],['to run'],['zzqxv','Siklik::3_Cok_sik'],['qqwxz']],['the','house','to run','apple','serendipity','zzqxv','qqwxz']);
assert.ok((await p.textContent('.drow')).includes('📊 #1'),'satırda sıra gösterilmeli');
await run('de',[['Zeitgeist'],['der Tag'],['Haus'],['und']],['und','der Tag','Haus','Zeitgeist']);
// düğme döngüsü: freq'ten sonra pos'a döner
assert.ok((await p.textContent('.dts')).includes('Kullanım sıklığı'),'sıralama düğmesi etiketi');
await p.click('.dts');await p.click('.dfx-menu button[data-k="az"]');await p.waitForTimeout(300);
assert.equal(await p.evaluate(()=>D.df.sort),'az');
assert.deepEqual(errs.filter(e=>!/serviceWorker|sql|JSZip/i.test(e)),[]);
console.log('dict-freq-sort OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
