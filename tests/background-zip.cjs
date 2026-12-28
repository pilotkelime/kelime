// Real service worker, private loopback Drive double and synthetic image DB.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function until(f){for(let n=0;n<150;n++){if(await f())return;await sleep(100)}throw Error('Timeout: '+f)}
(async()=>{
 let folder,meta,serial=0,folders=0,homes=0,origin,release,second=false;
 const gate=new Promise(ok=>release=ok),files=[];
 const server=http.createServer(async(req,res)=>{
  const u=new URL(req.url,origin);
  const send=(d,status=200)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(d))};
  if(u.pathname.startsWith('/drive/')||u.pathname.startsWith('/upload/')){
   assert.equal(req.headers.authorization,'Bearer test-only');
   const pieces=[];for await(const piece of req)pieces.push(piece);const buf=Buffer.concat(pieces);
   if(u.pathname.endsWith('/generateIds'))return send({ids:['test'+ ++serial]});
   if(u.pathname==='/drive/v3/files'&&req.method==='GET')return send({files:[]}); // v751 home lookup, v750 tidy list
   if(u.searchParams.get('uploadType')==='multipart'){
    const boundary=req.headers['content-type'].split('boundary=')[1];
    const data=buf.subarray(buf.indexOf('Content-Type: application/zip\r\n\r\n')+Buffer.byteLength('Content-Type: application/zip\r\n\r\n'),buf.lastIndexOf('\r\n--'+boundary));
    assert(data.length>0);
    const record={...meta,size:data.length,shared:false};
    files.push({record,buf:data});return send(record)
   }
   if(u.pathname.endsWith('/files')&&req.method==='POST'){
    const info=JSON.parse(buf);
    if(u.pathname.startsWith('/upload/')){
     meta=info;if(files.length===2)return send({});res.setHeader('location',origin+'/upload/run');return send({})
    }
    if(info.appProperties?.lexoraHome){homes++;return send({...info,shared:false})}
    assert.equal(info.parents?.length,1);folders++;folder={...info,shared:false};return send(folder)
   }
   if(u.pathname==='/upload/run'){
    const record={...meta,size:buf.length,shared:false};
    if(files.length===1){second=true;await gate}
    files.push({record,buf});return send(record)
   }
   if(u.pathname.endsWith('/'+folder.id))return send(folder);
   const found=files.find(f=>u.pathname.endsWith('/'+f.record.id));
   return found?send(found.record):send({},404)
  }
  const f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));
  if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile())return send({},404);
  let data=fs.readFileSync(f);
  if(f.endsWith('/backup.js'))data=data.toString().replace('const PART=40*1048576','const PART=6');
  if(f.endsWith('/drive-job.js'))data=data.toString().replaceAll('https://www.googleapis.com',origin);
  res.setHeader('Content-Type',({'.js':'application/javascript','.css':'text/css','.html':'text/html'})[path.extname(f)]||'application/octet-stream');
  res.end(data)
 });
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));origin='http://127.0.0.1:'+server.address().port;
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
 const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true});
 await ctx.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
 const p=await ctx.newPage();
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(origin);await p.waitForFunction(()=>window.booted&&navigator.serviceWorker.controller,null,{timeout:18000});
 await p.evaluate(async()=>{
  localStorage.setItem('lexora-gclient','test.apps.googleusercontent.com');localStorage.setItem('lexora-gsynclast','1');
  window.google={accounts:{oauth2:{initTokenClient:c=>({requestAccessToken(){c.callback({access_token:'test-only'})}})}}};
  await putImgs([['A.jpg',new Blob(['first'])],['B.jpg',new Blob(['second'])],['C.jpg',new Blob(['third'])]]);
  go('bak')
 });
 if(process.env.OLD_QUEUE){
  await p.evaluate(async()=>{
   const j={id:'old',stamp:'2026-12-21_15-30',epoch:'',at:Date.now(),limit:6,next:0,total:0,state:'error',folder:'',link:'',pending:'',verifiedFolder:false,msg:'Failed to write blobs (IOError)'};
   await lxTransfer.read();
   await new Promise((ok,no)=>{
    const r=indexedDB.open(lxTransfer.name);
    r.onsuccess=()=>{
     const t=r.result.transaction('q','readwrite'),q=t.objectStore('q');
     q.put(j,'job');q.put(new Blob([JSON.stringify({words:{old:{w:'old'}},texts:[]})]),'seed');
     t.oncomplete=ok;t.onabort=()=>no(t.error)
    }
   });
   await lxZip.refresh()
  });
  assert.match(await p.locator('#lz-status').textContent(),/Yedek yarım kaldı/);
 }
 if(await p.locator('#lz-drive').isHidden())await p.tap('#lz-options');await p.tap('#lz-drive');
 try{await until(()=>second)}catch(e){console.log(await p.evaluate(()=>lxTransfer.read()),errors);throw e}
 assert(await p.evaluate(async()=>{
  const j=await lxTransfer.read();
  const group=await new Promise(ok=>{const r=indexedDB.open(lxTransfer.name);r.onsuccess=()=>{const g=r.result.transaction('q').objectStore('q').get(2);g.onsuccess=()=>ok(g.result)}});
  return j.indexed&&group[0][0]==='C.jpg'&&group[0][1]===5
 }));
 await p.reload();await p.waitForFunction(()=>window.booted);
 await p.evaluate(()=>go('bak'));
 await p.waitForFunction(()=>document.querySelector('#lz-drive')?.textContent.includes('1/3'),null,{timeout:5000});
 if(process.env.ZIP_SHOTS)await p.screenshot({path:path.join(process.env.ZIP_SHOTS,'active.png')});
 await p.evaluate(()=>putImgs([['C.jpg',new Blob(['CHANGED'])]]));
 if(process.env.KILL_WORKER){
  const cdp=await ctx.newCDPSession(p);
  await cdp.send('ServiceWorker.enable');
  await cdp.send('ServiceWorker.stopAllWorkers');
  await until(()=>p.evaluate(async()=>!(await navigator.locks.query()).held.some(l=>l.name===lxTransfer.name)));
  release();await until(()=>files.length>=2);
  await p.reload();await p.waitForFunction(()=>window.booted);
  await until(()=>files.length===3);
  await p.close()
 }else{
  await p.close();release();await until(()=>files.length===3)
 }
 const q=await ctx.newPage();await q.goto(origin);await q.waitForFunction(()=>window.booted);
 await q.evaluate(()=>go('bak'));
 await q.waitForFunction(()=>D.lastBackup&&document.querySelector('#lz-status')?.textContent.includes('3/3'),null,{timeout:5000});
 const archive=await q.evaluate(async b64=>{
  const zip=await JSZip.loadAsync(b64,{base64:true,checkCRC32:true});
  return JSON.parse(await zip.file('veri.json').async('string'))
 },files[0].buf.toString('base64'));
 if(process.env.OLD_QUEUE)assert.equal(archive.data.words.old.w,'old');
 assert.equal(archive.parts,3);assert(archive.data.words);assert.equal(archive.v,2);
 assert.equal(files.length,3);assert.equal(folders,1);assert.equal(homes,1);assert.equal(new Set(files.map(x=>x.record.id)).size,3);
 assert.equal(new Set(files.map(x=>x.record.appProperties.lexoraSet)).size,1);
 assert(files[2].buf.includes(Buffer.from('third'))&&!files[2].buf.includes(Buffer.from('CHANGED')));
 assert.deepEqual(errors,[]);console.log('OK: SW, reload, '+(process.env.KILL_WORKER?'worker restart':'closed tab')+', immutable images, one private folder, 3/3 verified.');
 }finally{release();await b.close();server.closeAllConnections();server.close()}
})().catch(e=>{console.error(e);process.exit(1)})
