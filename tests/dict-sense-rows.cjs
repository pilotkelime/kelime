// v746: "Her anlam ayrı satır" — a word that has sense rows is not shown again as a main row; each sense row shows ITS sense level
// (same record the word card changes), the level picker on a sense row changes only that sense, the main row ("Anlamlar tek satırda") changes all. de + en.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:412,height:860}})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/translate|wiktionary|youtube|googleapis|ytimg|wikipedia|mymemory/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const out={};
 for(const [l,word] of [['de','die'],['en','well']]){D.words={};const K=l+':'+word;D.words[K]={w:word,l,s:1,lv:1,tr:'tanımlık / bu, şu / ki',sl:{0:1,1:3,2:2},spl:1};
  [1,2,3].forEach(n=>D.words[K+'#'+n]={w:word,l,s:1,lv:[1,3,2][n-1],tr:['tanımlık','bu, şu','ki'][n-1],of:K,sn:n});D.words[l+':zz']={w:'zz',l,s:1,lv:4,tr:'x'};
  D.lang=l;D.df={lv:'all',img:'all',src:'all',sort:'az',sv:'each'};save();tab='dict';draw();await W(700);
  const rows=()=>[...document.querySelectorAll('#dlist .drow')].map(rw=>rw.dataset.k+'='+rw.querySelector('.lvc').textContent.trim());const o={each:rows()};
  const rw2=document.querySelector(`#dlist .drow[data-k="${K}#2"]`);lxLevelPick(K+'#2',rw2);await W(150);o.pickCur=(document.querySelector('#lxLvPick .lxl.on')||{}).dataset?.l;document.querySelector('#lxLvPick .lxl[data-l="4"]').click();await W(200);
  o.afterPick=rows();o.sl=JSON.stringify(D.words[K].sl);o.child=D.words[K+'#2'].lv;
  lxSenseLevelSet(K,2,1);draw();await W(500);o.afterCard=rows();
  D.df.sv='one';save();draw();await W(500);o.one=rows();const m=document.querySelector(`#dlist .drow[data-k="${K}"]`);lxLevelPick(K,m);await W(150);document.querySelector('#lxLvPick .lxl[data-l="3"]').click();await W(200);
  o.mainAll=JSON.stringify(D.words[K].sl)+'|'+[1,2,3].map(n=>D.words[K+'#'+n].lv).join(',');out[l]=o}
 return out});
console.log(JSON.stringify(r),errs);
for(const l of ['de','en']){const o=r[l],K=l==='de'?'de:die':'en:well';
 assert.deepStrictEqual(o.each,[K+'#1=1',K+'#2=3',K+'#3=2',l+':zz=4'],l+' no duplicate main row, each sense its own level');
 assert.strictEqual(o.pickCur,'3',l+' picker opens on the sense level');assert.deepStrictEqual(o.afterPick,[K+'#1=1',K+'#2=4',K+'#3=2',l+':zz=4'],l+' only that sense changed');assert.strictEqual(o.sl,'{"0":1,"1":4,"2":2}');assert.strictEqual(o.child,4);
 assert.deepStrictEqual(o.afterCard,[K+'#1=1',K+'#2=4',K+'#3=1',l+':zz=4'],l+' change made in the card shows in the list');
 assert.deepStrictEqual(o.one,[K+'=1',l+':zz=4'],l+' one-line view: main row only');assert.strictEqual(o.mainAll,'{"0":3,"1":3,"2":3}|3,3,3',l+' main row level → all senses')}
assert(!errs.length,errs.join());console.log('OK');await b.close()})();
