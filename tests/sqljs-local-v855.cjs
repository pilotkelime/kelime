// v855: sql.js is served by the app itself. A stalled CDN must not block the start; .apkg export and import must work without any outside host; the installed app must update and work offline.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),types={'.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/json','.txt':'text/plain'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(root,p);if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f))});
(async()=>{await new Promise(r=>srv.listen(0,r));const url='http://localhost:'+srv.address().port+'/';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const c=await b.newContext({viewport:{width:390,height:844}});await c.route(/^https?:\/\/(?!localhost)/,r=>/cdnjs/.test(r.request().url())?new Promise(()=>{}):r.abort());
const p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(url);await p.waitForFunction(()=>window.booted,null,{timeout:15000});
const r=await p.evaluate(async()=>{D.lang='en';D.words={'en:apple':{w:'apple',l:'en',s:1,lv:2,tr:'elma',en:'fruit',ex:'An apple.',addAt:Date.now(),due:Date.now()}};DV++;
 const x=await buildApkg(null,true,false,()=>{});const blob=x instanceof Blob?x:x.blob||x.b||(Array.isArray(x)?x.find(y=>y instanceof Blob):null);
 const z=await JSZip.loadAsync(blob),names=Object.keys(z.files),col=names.find(n=>/^collection\.anki2/.test(n)),SQL=await initSqlJs(),db=new SQL.Database(await z.file(col).async('uint8array'));
 const f=db.exec('select flds from notes');db.close();return{names,f:f[0]&&f[0].values.map(v=>v[0])}});
assert(r.f&&r.f.some(x=>/apple/.test(x)&&/elma/.test(x)),JSON.stringify(r));
await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForFunction(async()=>!!(await caches.match(new URL('vendor/sql-asm.js',location.href).href)),null,{timeout:20000});
await new Promise(r=>{srv.closeAllConnections();srv.close(r)});
await p.reload();await p.waitForFunction(()=>window.booted,null,{timeout:15000});
assert.equal(await p.evaluate(async()=>{const S=await initSqlJs(),d=new S.Database();return d.exec('select 7')[0].values[0][0]}),7,'offline sql.js');
assert.deepEqual(errs,[]);console.log('OK sqljs-local');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
