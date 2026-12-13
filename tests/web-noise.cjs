// v342: web sayfası metninden menü/URL/yazar satırı/ilgili haber kırıntıları ayıklanır
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const root=path.join(__dirname,'..'),types={'.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(root,p);if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{await new Promise(r=>srv.listen(0,r));const base='http://localhost:'+srv.address().port;
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const p=await(await b.newContext({serviceWorkers:'block'})).newPage();await p.goto(base+'/index.html');await p.waitForTimeout(700);
 const title="Burnham says plan will address 'social vandalism' of austerity";
 const body="The prime minister said his ten-year plan would repair the damage caused by years of cuts to public services across the country.\n\nCritics argued the plan did not say how much money would be spent on housing and transport in the first two years.";
 const raw="Final URL: https://www.bbc.com/news/articles/cm5y14z7rdp5o Watch Live Sign In Home News Sport Business Technology Health Culture Arts Travel Earth Audio Video Live Documentaries Site search Home News Sport Business Technology Health Culture Arts Travel Earth Audio Video Live Documentaries Weather Newsletters Watch Live "+title+" 1 hour ago Save Add as preferred on Google Jack Fenwick,Political correspondent and Toby Mann Reuters "+body+"\n\nRelated topics Keir Starmer Top Stories Something else here that must go "+"x ".repeat(50);
 const r=await p.evaluate(([raw,t])=>webNoise(raw,t),[raw,title]);console.log(JSON.stringify(r));
 assert.ok(r.startsWith('The prime minister said'),'başlangıç gövde olmalı: '+r.slice(0,80));
 for(const bad of ['Final URL','https://','Watch Live','Sign In','Site search','Newsletters','Add as preferred','Political correspondent','Related topics','Top Stories'])assert.ok(!r.includes(bad),'kalmamalı: '+bad);
 assert.ok(r.includes('Critics argued')&&r.includes('\n'),'gövde ve paragraflar korunmalı');
 // normal makale bozulmamalı
 const ok="Scientists have found a new way to store energy in common materials. The method is cheap and works at room temperature.\n\nThe team says the first products could appear within five years.";
 assert.equal(await p.evaluate(t=>webNoise(t,''),ok),ok);
 // en temiz sonuç seçilir: jina kirli, codetabs temiz
 const q=await p.evaluate(()=>[webQuality({text:'Watch Live Sign In Home News Sport Newsletters Site search',via:'jina'}),webQuality({text:'The prime minister said his ten-year plan would repair the damage caused by years of cuts to public services.',via:'codetabs'})]);assert.ok(q[1]>q[0]);
 console.log('OK');await b.close();srv.close()})().catch(e=>{console.error(e);process.exit(1)});
