// v742: one Gemini picture card — missing pictures ordered by the dictionary's importance order (frequency list), text must be finished
// (Turkish meaning + sentence), each download gives the NEXT pack (1–N, N+1–2N …), file name carries the range, "Baştan başla" resets,
// options are toggle buttons that keep the screen open. EN + DE.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:412,height:860},deviceScaleFactor:2,acceptDownloads:true})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/translate|wiktionary|youtube|googleapis|ytimg|wikipedia|mymemory/,r=>r.abort());
const fs=require('fs'),SQL='/tmp/sqljs/node_modules/sql.js/dist/sql-asm.js';if(fs.existsSync(SQL))await p.route('**/sql.js/**/sql-asm.js',r=>r.fulfill({body:fs.readFileSync(SQL),contentType:'application/javascript'}));await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));D.words={};window.lxTextGaps=async()=>new Map();/* v879: bu test aktarımı sınar; metni eksik kart kuralı picture-text-first-v879'da */
 const EN=['zebra','the','house','water','time','apple','people','dog','because','music'],DE=['zug','und','haus','wasser','zeit','apfel','leute','hund','weil','musik'];
 EN.forEach((w,i)=>D.words['en:'+w]={w,l:'en',s:1,lv:1,tr:'anlam '+w,en:w,ex:'I see the '+w+'.',imgs:['']});DE.forEach(w=>D.words['de:'+w]={w,l:'de',s:1,lv:1,tr:'anlam '+w,en:w,ex:'Ich sehe '+w+'.',imgs:['']});
 /* v743: a card whose note type is missing (mid without a model) must still export */D.words['en:house'].note={mid:'gone123',f:['x']};D.words['de:haus'].note={mid:'gone123',f:['x']};D.words['en:notr']={w:'notr',l:'en',s:1,lv:1,en:'x',ex:'A sentence.',imgs:['']};D.words['en:nosent']={w:'nosent',l:'en',s:1,lv:1,tr:'y',imgs:['']};
 D.gslS='all';D.gslN=3;D.gslSent={'en:x@0':1};localStorage.removeItem('lx-gsl744');delete D.gslSkip;save();lxGslMigrate();const migr=Object.keys(D.gslSent||{}).length;await fqLoad('en');await fqLoad('de');
 const got=[],names=[];const realBuild=window.buildApkg;window.buildApkg=async(...a)=>{got.push(window._lxSlotList.map(x=>x[0].split('@')[0].split(':')[1]));if(got.length===1){try{await realBuild(...a)}catch(e){window._realErr=String(e&&e.message||e)}}return{blob:new Blob(['x'])}};
 const oc=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){if(this.download)names.push(this.download);else oc.call(this)};
 D.lang='en';go('repair');await W(600);const out={};const card=()=>document.getElementById('lxSlots');
 out.stats=[...card().querySelectorAll('.lx-gem-stats b')].map(e=>e.textContent);out.labels=[...card().querySelectorAll('.lx-gem-stats small')].map(e=>e.textContent).join('|');out.txt=(card().querySelector('.lx-gem-txt summary')||{}).textContent;out.go=card().querySelector('.lx-gem-go small').textContent;
 out.noChk=!card().querySelector('input[type=checkbox]')&&!card().querySelector('select');
 card().querySelector('.lx-gem-seg [onclick*="lxGemN"]').click();await W(150);out.nAfterSeg=D.gslN;out.stillOpen=!!document.querySelector('.lx-rep')&&!!card();D.gslN=3;lxImgRefresh('en');
 await lxSlotExportN('en');await W(100);out.go2=card().querySelector('.lx-gem-go small').textContent;out.stats2=[...card().querySelectorAll('.lx-gem-stats b')].map(e=>e.textContent);
 await lxSlotExportN('en');await lxSlotExportN('en');await lxSlotExportN('en');out.reset=!!card().querySelector('.lx-gem-reset');
 lxSlotForget('en');await lxSlotExportN('en');
 D.gslSent={};await lxSlotExportBoth();await W(1700);
 out.migr=migr;out.order=lxSlotList('en').list.map(x=>x[1].w);out.realErr=window._realErr||'';out.toasts=[...document.querySelectorAll('.toast,#toast')].map(e=>e.textContent).join('|');return{...out,got,names}});
console.log(JSON.stringify(r,null,1),errs);
assert.deepStrictEqual(r.stats,['10','0','10'],'missing / waiting / in queue');assert(/Metni eksik 2 kart/.test(r.txt),'unfinished text listed, not exported');assert(r.noChk,'toggle buttons, no checkbox/select');
assert(r.stillOpen&&r.nAfterSeg===500,'option change keeps the screen open');assert(r.go.includes('sıradaki 3 · çalışma sırasında 1–3. · '+r.order.slice(0,3).join(', ')),'next pack shown with its range and first words '+r.go);assert.strictEqual(r.order[0],'the','frequency order');
assert.deepStrictEqual(r.got[0],r.order.slice(0,3),'importance order (frequency list)');assert.deepStrictEqual(r.got[1],r.order.slice(3,6),'next pack continues');assert(/çalışma sırasında 4–6\./.test(r.go2),r.go2);assert.deepStrictEqual(r.stats2,['10','3','7']);
assert.strictEqual(r.got.length,7,'4th pack has 1 word, 5th has none → no file; reset then again from the top; both languages');assert.deepStrictEqual(r.got[3],r.order.slice(9));assert(r.reset,'reset offered when packs are waiting');assert.deepStrictEqual(r.got[4],r.order.slice(0,3),'after reset starts again from the most important');
assert(!r.got.flat().includes('notr')&&!r.got.flat().includes('nosent'));assert(/ 1-3 /.test(r.names[0])&&/ 4-6 /.test(r.names[1]),'file name carries the range '+r.names.slice(0,2));
assert(r.got[5].includes('the')&&r.got[6].includes('und'),'EN + DE together');assert.strictEqual(r.realErr,'','real pack builds without error, also for a card whose note type is missing');assert(/indirildi, yüklenmedi/.test(r.labels),'clear label '+r.labels);assert.strictEqual(r.migr,0,'old download records cleared once');assert(!errs.length,errs.join());console.log('OK');
await p.evaluate(()=>{D.gslSent={};D.gslN=2000;lxImgRefresh('en')});await p.waitForTimeout(200);await p.evaluate(()=>document.getElementById('lxSlots').scrollIntoView());await p.screenshot({path:'/tmp/gem.png'});await b.close()})();
