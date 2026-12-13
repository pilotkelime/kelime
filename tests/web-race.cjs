// v340: sayfa metni için tüm proxy'ler aynı anda denenir; biri asılı, biri hatalı olsa da hızlı sonuç gelir.
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const root=path.join(__dirname,'..'),types={'.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(root,p);if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{
 await new Promise(r=>srv.listen(0,r));const base='http://localhost:'+srv.address().port;
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 const html=fs.readFileSync(path.join(__dirname,'fixtures','news-en.html'));
 await ctx.route(/^https:\/\/(news\.test|api\.allorigins\.win|corsproxy\.io|r\.jina\.ai|api\.codetabs\.com)\//,async route=>{const u=route.request().url(),h=u.split('/')[2];
  if(h==='news.test')return route.abort('failed');
  if(h==='api.allorigins.win')return; // asılı kalır
  if(h==='corsproxy.io')return route.fulfill({status:403,body:'blocked',headers:{'access-control-allow-origin':'*'}});
  if(h==='api.codetabs.com'){await new Promise(r=>setTimeout(r,600));return route.fulfill({status:200,body:html,headers:{'content-type':'text/html;charset=utf-8','access-control-allow-origin':'*'}})}
  route.fulfill({status:500,body:'x',headers:{'access-control-allow-origin':'*'}})});
 await p.goto(base+'/index.html');await p.waitForTimeout(800);
 const r=await p.evaluate(async()=>{const t=Date.now();const x=await webFetchArticle('https://news.test/en',()=>{});const d=Date.now()-t;const t2=Date.now();await webFetchArticle('https://news.test/en',()=>{});return{ms:d,via:x.via,words:x.words,cached:Date.now()-t2}});
 console.log(r);assert.equal(r.via,'codetabs');assert.ok(r.words>=60);assert.ok(r.ms<4000,'yarış hızlı bitmeli: '+r.ms);assert.ok(r.cached<50);
 // hepsi başarısızsa anlamlı hata, takılma yok
 const e=await p.evaluate(async()=>{try{await webFetchArticle('https://news.test/none',()=>{});return'ok'}catch(x){return x.message}}).catch(x=>'ERR '+x);
 console.log(String(e).slice(0,200));
 assert.deepEqual(errs.filter(x=>!/agent-proxy/.test(x)),[]);console.log('OK');await b.close();srv.close()})().catch(e=>{console.error(e);process.exit(1)});
