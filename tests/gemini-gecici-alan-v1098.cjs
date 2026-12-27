// Resim üretim talimatında geçici alan temizliği her dilde vardır; Drive'daki dosyalara dokunma yasağı korunur (R32).
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxGemOut);
const G=await p.evaluate(()=>Object.entries(lxLangMap('n')).map(([l,n])=>[l,n,lxGemOut.guide(l)]));assert(G.length>=4);
for(const[l,N,g]of G){const m=g.split('\n12. GEÇİCİ ALAN')[1];assert(m,l);assert(m.includes('önceki '+N+' çalışmalarından'),l);assert(/indirmeden ÖNCE/.test(m)&&/gördükten SONRA/.test(m)&&/Yükleme doğrulanmadan hiçbir resmi ya da paketi silme/.test(m)&&/Drive'daki hiçbir dosyayı silme/.test(m),l);assert(!/undefined|\$\{/.test(g),l)}
assert.deepEqual(er,[]);await b.close();console.log('PASS gemini-gecici-alan-v1098',G.map(x=>x[0]).join(' '))})().catch(e=>{console.error(e);process.exit(1)});
