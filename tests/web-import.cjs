// Web sayfasından ders ekleme testi (Chrome + Playwright). Çalıştır: node tests/web-import.cjs
// Gerekli: playwright ve bir Chrome (PLAYWRIGHT_PATH, CHROME_PATH ile değiştirilebilir). Ağ gerekmez: sayfalar tests/fixtures'tan servis edilir.
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const root=path.join(__dirname,'..'),types={'.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(root,p);if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f))});
(async()=>{
 await new Promise(r=>srv.listen(0,r));const base='http://localhost:'+srv.address().port;
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await ctx.newPage();const errs=[];
 p.on('pageerror',e=>errs.push(e.message));
 const fx=n=>fs.readFileSync(path.join(__dirname,'fixtures',n));
 const pages={'news.test/en':['news-en.html','text/html;charset=utf-8'],'news.test/de':['news-de.html','text/html;charset=iso-8859-1'],'news.test/short':['short.html','text/html']};
 let proxied=[];
 await ctx.route(/^https:\/\/(news\.test|api\.allorigins\.win|corsproxy\.io|r\.jina\.ai)\//,route=>{const u=route.request().url();
  if(u.startsWith('https://news.test/'))return route.abort('failed'); // doğrudan çekme CORS yüzünden başarısız olur
  const m=/url=([^&]+)/.exec(u),target=m?decodeURIComponent(m[1]).replace('https://',''):'';proxied.push(u.split('/')[2]);
  const e=pages[target];if(!e)return route.fulfill({status:404,body:'nope',headers:{'access-control-allow-origin':'*'}});
  route.fulfill({status:200,body:fx(e[0]),headers:{'content-type':e[1],'access-control-allow-origin':'*'}})});
 await p.goto(base+'/index.html');await p.waitForTimeout(800);
 await p.evaluate(()=>go('add'));await p.waitForTimeout(500);
 // 1) Sekmeler gerçekten kart gizliyor mu?
 const vis=async()=>p.evaluate(()=>[...document.querySelectorAll('.lx-add > .box, .lx-add-fields > .box')].filter(e=>e.offsetParent!==null).map(e=>(e.querySelector('b')||e).textContent.trim().slice(0,12)));
 await p.evaluate(()=>lxOpenAddSrc('web'));let v=await vis();assert.ok(v.some(x=>x.includes('Web')),'Metin sekmesinde web kartı: '+v);assert.ok(!v.some(x=>x.includes('Dosyadan')),'Metin sekmesinde dosya kartı görünmemeli: '+v);
 await p.evaluate(()=>lxSetAddTab('file'));v=await vis();assert.deepEqual(v.filter(x=>x.includes('Dosyadan')).length,1);assert.ok(!v.some(x=>x.includes('Web')));
 await p.evaluate(()=>lxOpenAddSrc('anki'));v=await vis();assert.ok(v.some(x=>x.includes('Anki'))&&!v.some(x=>x.includes('LingQ')));await p.evaluate(()=>lxOpenAddSrc('lingq'));v=await vis();assert.ok(v.some(x=>x.includes('LingQ'))&&!v.some(x=>x.includes('Anki')));
 await p.evaluate(()=>lxOpenAddSrc('web'));
 // 2) İngilizce haber sayfası: reklam/menü/çerez/yorum ayıklanmalı
 await p.fill('#lessonWebUrl','https://news.test/en');await p.click('#lessonWebGo');await p.waitForSelector('#lessonWebText',{timeout:20000});
 const txt=await p.inputValue('#lessonWebText'),name=await p.inputValue('#lessonWebName'),lg=await p.inputValue('#lessonWebLang');
 assert.match(txt,/old lighthouse keeper rarely spoke/);assert.match(txt,/lamp is lit, and that is enough/);
 for(const bad of['cookies','Advertisement','Buy cheap watches','newsletter','Related articles','Great article','All rights reserved','Tweet','By Jane'])assert.ok(!txt.includes(bad),'ayıklanmadı: '+bad+'\n'+txt);
 assert.equal(name,'The old lighthouse keeper');assert.equal(lg,'en');assert.ok(proxied.includes('api.allorigins.win'));
 // 3) Kaydet: ders, kaynak ve dil doğru
 await p.click('text=Ders olarak ekle');await p.waitForTimeout(800);
 const saved=await p.evaluate(()=>D.texts.filter(t=>t.src==='web').map(t=>({l:t.l,n:t.n,wu:t.wu,c:!!t.c,w:t.t.split(/\s+/).length})));
 assert.equal(saved.length,1);assert.deepEqual([saved[0].l,saved[0].wu,saved[0].c],['en','https://news.test/en',true]);
 // 4) Aynı adres ikinci kez: yeni ders oluşturmaz
 await p.evaluate(()=>go('add'));await p.waitForTimeout(400);await p.evaluate(()=>lxOpenAddSrc('web'));await p.fill('#lessonWebUrl','news.test/en');await p.click('#lessonWebGo');await p.waitForTimeout(600);
 assert.equal(await p.evaluate(()=>D.texts.filter(t=>t.src==='web').length),1);
 // 5) Almanca (ISO-8859-1) sayfa: umlaut bozulmamalı, dil de olarak algılanmalı (uygulama dili EN iken)
 await p.evaluate(()=>go('add'));await p.waitForTimeout(400);await p.evaluate(()=>lxOpenAddSrc('web'));await p.fill('#lessonWebUrl','Bakınız: https://news.test/de güzel');await p.click('#lessonWebGo');await p.waitForSelector('#lessonWebText',{timeout:20000});
 const de=await p.inputValue('#lessonWebText');assert.match(de,/Leuchtturmwärter/);assert.match(de,/verließen/);assert.equal(await p.inputValue('#lessonWebLang'),'de');
 assert.match(await p.textContent('#lessonWebOut'),/Almanca görünüyor/);
 // 6) Çok kısa sayfa ve bilinmeyen adres: anlaşılır hata, ders eklenmez
 await p.fill('#lessonWebUrl','https://news.test/short');await p.click('#lessonWebGo');await p.waitForFunction(()=>/yeterli metin alınamadı/.test(document.querySelector('#lessonWebStatus').textContent),null,{timeout:30000});
 await p.fill('#lessonWebUrl','not a url');await p.click('#lessonWebGo');assert.match(await p.textContent('#lessonWebStatus'),/Geçerli bir web adresi/);
 assert.equal(errs.length,0,'sayfa hataları: '+errs.join('\n'));
 await b.close();srv.close();console.log('web-import OK');
})().catch(e=>{console.error(e);process.exit(1)});
