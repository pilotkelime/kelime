// R47: resmi metnini bekleyen kart metin paketinde öteki eksiklerden önce gider; açık dilin kartları en başta. Dil payı (S11) aynı öncelik içinde sürer.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxTxt);
const src=await p.evaluate(()=>fetch('gemdrive.js').then(r=>r.text()));
assert(/isP\(b\)-isP\(a\)\|\|isR\(b\)-isR\(a\)\|\|isH\(b\)-isH\(a\)\|\|isA\(a\)-isA\(b\)\|\|isN\(b\)-isN\(a\)/.test(src),'sıra: bayrak, kırmızı, resmi bekleyen, eksik, yeni');
assert(/k=>''\+isP\(k\)\+isR\(k\)\+isH\(k\)\+isA\(k\)\+isN\(k\)/.test(src),'dil payı aynı öncelik içinde');
// resmi bekleyen kart: cümlesi var, resmi yok, metninde eksik var → lxSlotList'te görünür ve lxSlotReady onu tutar
const r=await p.evaluate(async()=>{const old=Date.now()-40*864e5;D.words={'de:haus':{w:'Haus',l:'de',s:1,lv:1,tr:'ev',ex:'Das <b>Haus</b> ist alt.',addAt:old},'en:lamp':{w:'lamp',l:'en',s:1,lv:1,addAt:old}};DV++;D.lang='de';
 const L=lxSlotList('de').list.map(x=>x[0]),R=await lxSlotReady(lxSlotList('de').list);return{L,held:R.held.map(x=>x[0]),en:lxSlotList('en').list.length}});
assert.deepEqual(r.L,['de:haus@0']);assert.deepEqual(r.held,['de:haus@0'],'metni eksik kartın resmi bekler');assert.equal(r.en,0,'cümlesi olmayan kartın resim kutusu yoktur');
assert.deepEqual(er,[]);console.log('PASS metin-resim-onceligi-v1238');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
