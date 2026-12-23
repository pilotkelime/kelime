// v815: mavi kelime hangi yoldan eklenirse eklensin "Son eklenen / güncellenen" ve "En yeni" listesinin başında çıkar
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:412,height:838},hasTouch:true,serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
await p.evaluate(()=>{localStorage.setItem('lexora-gloss',JSON.stringify(Object.fromEntries('ladder luggage slippery whispered puddle leiter koffer glatt flüstern pfütze лестница чемодан скользкий шёпот лужа'.split(' ').flatMap(w=>['en','de','ru'].map(l=>[l+':'+w,'anlam'])))))});await p.reload();await p.waitForFunction(()=>window.booted);
const T={en:['ladder','luggage','slippery','whispered','puddle'],de:['leiter','koffer','glatt','flüstern','pfütze'],ru:['лестница','чемодан','скользкий','шёпот','лужа']};
for(const l in T){const W=T[l];await p.evaluate(([l,W])=>{D.lang=l;D.words={};const old=Date.now()-36e5;for(let i=0;i<30;i++)D.words[l+':eski'+i]={w:'eski'+i,l,s:1,lv:1,tr:'x',en:'y',ex:'z',amod:old+i,due:old,addAt:old-9e6};
  D.courses=[{id:'c'+l,l,n:'K'}];D.texts=[{id:'t'+l,l,c:'c'+l,n:'S',t:W.join(' ')+'.',si:0}];cur=0;mode='sent';tab='lesson';draw()},[l,W]);await p.waitForTimeout(300);const wait=()=>p.waitForTimeout(60);
 const tap=i=>p.click(`#txt .w:text-is("${W[i]}")`);
 await tap(0);await p.waitForSelector('.lxpk-lv');await p.waitForTimeout(350);await p.click('.lxpk-lv button[data-q="1"], .lxpk-lv button >> nth=0');await p.waitForTimeout(400);
 await tap(1);await p.waitForTimeout(500);await p.locator('button',{hasText:/^\+?\s*anlam$/}).first().click();await p.waitForTimeout(400);
 await p.evaluate(()=>{try{lxPeekClose()}catch(_){}});await p.click(`#p .vswr[data-t="${W[2]}"] .lnew`);await wait();
 await p.evaluate(()=>{window.lwFilter='blue';lessonWordsPanel()});await p.waitForTimeout(350);await p.click('.lw-blue:not([hidden]) [data-q="2"]');await wait();await p.evaluate(()=>document.getElementById('sh2').remove());
 // eski sürümde eklenmiş (addAt yok) kelime
 await p.evaluate(([l,w])=>{const t=Date.now();D.words[l+':'+w]={w,l,s:1,lv:1,tr:'anlam',due:t,sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,step:0,pos:t+3}};D.words[l+':bos']={w:'bos',l,s:1,lv:1,tr:'q',sc:{t:0,pos:t}};DV++},[l,W[4]]);
 for(const f of [{chk:'upd',sort:'freq'},{chk:'all',sort:'new'}]){const r=await p.evaluate(async f=>{D.df={lv:'all',img:'all',src:'all',...f};dq='';go('dict');await new Promise(r=>setTimeout(r,300));return[[...document.querySelectorAll('.drow')].slice(0,6).map(r=>r.dataset.k.slice(3)+'|'+[...r.querySelectorAll('.dwhen')].map(e=>e.textContent).join(' ')),document.getElementById('dcount').textContent]},f);
  assert.deepEqual(r[0].slice(0,5).map(x=>x.split('|')[0]).sort(),[...W].sort(),l+' '+JSON.stringify(f)+' '+r[0]);assert(/bugün/.test(r[0][0]));if(f.chk==='upd')assert(/➕/.test(r[0][0])&&/eski29/.test(r[0][5])&&/^35 /.test(r[1]),r.join())}}
assert.deepEqual(er,[]);console.log('PASS dict-added-v815');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
