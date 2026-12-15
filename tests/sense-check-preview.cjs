const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{D.lang='en';await fqLoad('en');D.words={};const now=Date.now();
 const mk=(w,tr)=>({w,l:'en',s:1,lv:2,tr,en:'a / b',ex:'x',hint:'h',deck:'D',addAt:now,aiSenses:tr.split(' / ').map(()=>({ex:'x'})),sc:{t:2,ivl:9,due:now+1e9,fac:2500,reps:2,lapses:0}});
 D.words['en:bank']=mk('bank','banka / kıyı');D.words['en:quixotic']=mk('quixotic','hayalperest / idealist');D.words['en:cat']=mk('cat','kedi');D.words['en:house']=mk('house','ev / meclis / barındırmak');DV++;
 const o={};o.list=senseCheckList('en').map(x=>x[0]).sort();
 // top-up
 conf().senseCards=true;D.words['en:house'].imgs=['1','2','3'];D.words['en:house'].tr='ev / meclis';D.words['en:house'].aiSenses=[{ex:'a'},{ex:'b'}];o.n1=senseSync();
 const h=D.words['en:house'];h.tr='ev / meclis / barındırmak';h.aiSenses.push({ex:'c'});o.n2=senseSync();o.spl=h.spl;
 const html=await cardHtml({w:'cat',l:'en',s:1,tr:'kedi',ex:'x',hint:'h'},true,false,true);o.nofit=html.includes('var NOFIT=1');return o});
console.log(JSON.stringify(r));
assert.ok(r.list.includes('en:cat')&&r.list.includes('en:bank')&&!r.list.includes('en:quixotic')&&!r.list.includes('en:house'),'eksik anlam adayları '+r.list);
assert.ok(r.n1===6&&r.n2===1&&r.spl===3,'yeni anlam kartı eklenmeli');
assert.ok(r.nofit,'önizleme küçülmemeli');console.log('OK sense-check-preview');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
