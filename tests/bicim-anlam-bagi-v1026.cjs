// v1026 (K22) — Kendi kartı olan biçimin her anlamı ya kökün bir anlamına bağlıdır ya da bağımsızdır (makes: "kolaylaştırmak" make'te yok).
// Kart düğmesi yalnız o anlamı değiştirir; ders kelime listesinden verilen seviye de aynı anlama gider ve satır hemen tepki verir (called ✓ → listeden çıkar).
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:412,height:891},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>{if(!/allow-same-origin/.test(e.message))er.push(e.message)});await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const r=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={},$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],K='en:',now=Date.now();setAppLang('en');D.rdAutoKnown=false;D.words={};D.ctxSense={};
  D.words[K+'make']={w:'make',l:'en',s:1,lv:3,tr:'yapmak, üretmek, sağlamak / (birine) -tırmak, zorla yaptırmak / yaratmak, neden olmak / (para) kazanmak',en:'create, build, produce / force, compel / cause, bring about / earn, gain, bring in',sl:{0:3,1:3,2:3,3:3},pos:'Verb',addAt:now};
  D.words[K+'makes']={w:'makes',l:'en',s:1,lv:1,lem:K+'make',tr:'yapmak, üretmek, oluşturmak / kolaylaştırmak, rahatlatmak',en:'construct, produce, build / ease, facilitate',hint:'make → makes',addAt:now};
  D.words[K+'call']={w:'call',l:'en',s:1,lv:1,tr:'aramak, telefon etmek / çağırmak / adlandırmak',en:'phone, ring / summon / name',sl:{0:1,1:1,2:1},pos:'Verb',addAt:now};
  D.words[K+'called']={w:'called',l:'en',s:1,lv:1,lem:K+'call',tr:'aradı (call’un geçmişi)',en:'phoned',hint:'call → called',addAt:now};
  const f=D.words[K+'makes'],m=D.words[K+'make'];o.link=[lxRichLink(f,m,0),lxRichLink(f,m,1)];
  D.courses=[{id:'c',l:'en',n:'K'}];D.texts=[{id:'t',l:'en',c:'c',n:'T',t:'My mother makes delicious soup for us. This tool makes life easier for everyone. She called me yesterday evening again.',trs:{0:'Annem bize lezzetli çorba yapar.',1:'Bu alet herkesin hayatını kolaylaştırır.',2:'Dün akşam beni yine aradı.'}}];DV++;D.rdMode0='read';openL(0,true);await w(700);
  const on=i=>{const e=$(`#sh .slv button[data-i="${i}"][data-l].on`);return e?e.dataset.l:''},shut=async()=>{const z=$('#sh #z');if(z)z.click();await w(300)},sp=n=>$$('#txt .w').filter(e=>e.textContent==='makes')[n],tx=e=>(/\bl(\d)\b/.exec(e.className)||[])[1]||(/\bs2\b/.test(e.className)?'5':'?');
  // kart: iki anlam ayrı ayrı değişir
  card('makes','This tool makes life easier for everyone.','en');await w(500);o.c0=[on(0),on(1)];$('#sh .slv button[data-i="1"][data-l="4"]').click();await w(250);o.c1=[on(0),on(1),JSON.stringify(m.sl),m.lv,f.sl[1]];
  $('#sh .slv button[data-i="0"][data-l="2"]').click();await w(250);o.c2=[on(0),on(1),m.sl[0],m.sl[1],m.lv,f.sl[1]];await shut();
  // metin: her cümlede kendi anlamının seviyesi
  o.tx=[tx(sp(0)),tx(sp(1))];
  // ders kelime listesi: ✓ hemen tepki verir
  const rows=()=>$$('.lesson-words-sheet .lesson-words-list button[data-j]').filter(e=>!e.hidden).map(e=>(e.querySelector('b')||{}).textContent),tapOk=async t=>{const row=$$('.lesson-words-sheet .lesson-words-list button[data-j]').find(e=>(e.querySelector('b')||{}).textContent===t);row.querySelector('.lvc').click();await w(200);const t0=performance.now();document.querySelector('#lvp3 [data-q="5"]').click();const ms=performance.now()-t0;await w(350);return Math.round(ms)};
  window.lwFilter='lq';lessonWordsPanel();await w(400);o.r0=rows();o.ms1=await tapOk('called');o.r1=rows();o.call=[D.words[K+'call'].sl[0],D.words[K+'call'].sl[1],D.words[K+'call'].lv];
  return o});
 const J=JSON.stringify(r);assert.deepEqual(r.link,[0,null],'makes 1 → make 1; kolaylaştırmak bağımsız '+J);assert.deepEqual(r.c0,['3','3'],J);assert.deepEqual(r.c1,['3','4','{"0":3,"1":3,"2":3,"3":3}',3,4],'bağımsız anlam: kök değişmez '+J);assert.deepEqual(r.c2,['2','4',2,3,2,4],'bağlı anlam: kökün yalnız o anlamı '+J);
 assert.deepEqual(r.tx,['2','4'],'metin rengi cümledeki anlamın seviyesi '+J);assert(r.r0.includes('called'),J);assert(!r.r1.includes('called'),'✓ denince satır listeden çıkar '+J);assert.deepEqual(r.call,[5,1,1],'yalnız aramak anlamı bilinir '+J);assert.deepEqual(er,[],er.join());
 console.log('süre ms',r.ms1);await b.close();console.log('PASS bicim-anlam-bagi-v1026')})().catch(e=>{console.error(e);process.exit(1)});
