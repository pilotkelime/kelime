// v837: köke bağlı biçimin kartında anlam listesi kökten gelir: resim, cümle, anlam ve seviye düğmeleri aynı anlamı gösterir.
// Biçimin kendi anlamı silinmez; farklıysa "Bu biçim" satırında görünür, düzenleme alanında yine kendi metni durur. Üç dil.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
for(const l of['en','de','ru']){
 const r=await p.evaluate(async l=>{D.lang=l;D.words={};
  D.words[l+':scrape']={w:'scrape',l,s:1,lv:1,tr:'kazımak, sıyırmak / sıyrık, çizik / dert, belalı durum',en:'scratch, rub / graze / trouble',ex:'Scrape the pan clean.',sl:{0:1,1:1,2:1},aiSenses:[{ex:'Scrape the pan clean.',tr:'a'},{ex:'He has a scrape on his knee.',tr:'b'},{ex:'He got into a scrape.',tr:'c'}]};
  D.words[l+':scraping']={w:'scraping',l,s:1,lv:1,tr:'kazımak / zar zor geçinmek',en:'scratching / getting by',ex:'He is scraping the paint.',of:l+':scrape'};
  D.words[l+':scraped']={w:'scraped',l,s:1,lv:1,tr:'kazımak, sıyırmak / sıyrık, çizik / dert, belalı durum',en:'x / y / z',of:l+':scrape'};
  D.words[l+':tek']={w:'tek',l,s:1,lv:1,tr:'bir / iki',en:'one / two'};DV++;lemmaIdx=null;
  const snap=()=>JSON.stringify(Object.entries(D.words).map(([k,w])=>[k,w.tr,w.en,w.ex,w.of,w.lv,w.s,w.sl]));const before=snap();
  const open=w=>{card(w,'x '+w+' y',l);const s=document.querySelector('#sh');return{n:s.querySelectorAll('#ankim .lvl,#ankim [data-si]').length,txt:s.querySelector('#ankim').innerText,own:(s.querySelector('.ownm')||{}).innerText||'',rootl:(s.querySelector('.rootl')||{}).innerText||'',before:!!(s.querySelector('.ownm')&&(s.querySelector('.ownm').compareDocumentPosition(s.querySelector('#ankim'))&4)),tr:s.querySelector('#tr').value,wide:s.scrollWidth>s.clientWidth+1}};
  const a=open('scraping'),b2=open('scraped'),c=open('tek');return{a,b2,c,same:snap()===before}},l);
 assert.match(r.a.txt,/kazımak, sıyırmak[\s\S]*sıyrık, çizik[\s\S]*dert, belalı durum/,l+' kökün üç anlamı: '+r.a.txt);assert(!/zar zor/.test(r.a.txt),'biçimin anlamı listede değil');
 assert.match(r.a.own,/kazımak \/ zar zor geçinmek[\s\S]*scraping · bu biçimin çevirisi/);assert.match(r.a.rootl,/Kök kelime scrape/);assert(r.a.before,'biçimin çevirisi kök anlamlarından önce');assert.equal(r.a.tr,'kazımak / zar zor geçinmek','düzenleme alanında biçimin kendi metni');
 assert.equal(r.b2.own,'','aynı anlamda ek satır yok');assert.match(r.c.txt,/bir[\s\S]*iki/);assert.equal(r.c.own,'');assert(!r.a.wide,'taşma yok');assert(r.same,'kart açmak veriyi değiştirmedi')}
await p.evaluate(()=>{card('scraping','x scraping y','ru')});await p.screenshot({path:'/tmp/claude-0/s/235339113294/scratchpad/shot/v837.png'});
assert.deepEqual(er,[]);console.log('PASS form-root-meanings-v837');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
