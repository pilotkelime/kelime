// Resim üretim talimatında paket yüklenmeden önce ikinci kontrol zorunludur ve her dilde aynıdır (R33).
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxGemOut);
const G=await p.evaluate(()=>Object.entries(lxLangMap('n')).map(([l,n])=>[l,n,lxGemOut.guide(l)]));assert(G.length>=4);
const S=new Set();for(const[l,N,g]of G){const m=(g.split('İKİNCİ KONTROL (ZORUNLU')[1]||'').split('\n11. KOTA')[0];assert(m.length>400,l);assert(g.indexOf('İKİNCİ KONTROL')>g.indexOf('\n10. PAKET')&&/yüklemeden önce/.test(m)&&/Komşu kartın resmiyle/.test(m)&&/a–g sorularını/.test(m)&&/listesine yazma; sonraki çalışmada yeniden çizilir/.test(m),l);assert(!/undefined|\$\{/.test(g),l);S.add(g.replace(/^.*Doğru tarzın örneği.*$/m,'')/* örnek paket dile göre değişir */.split(N).join('#').split(N.toLocaleUpperCase('tr')).join('#'))}
assert.equal(S.size,1,'bütün dillerde talimat aynı');
assert.deepEqual(er,[]);await b.close();console.log('PASS gemini-ikinci-kontrol-v1101',G.map(x=>x[0]).join(' '))})().catch(e=>{console.error(e);process.exit(1)});
