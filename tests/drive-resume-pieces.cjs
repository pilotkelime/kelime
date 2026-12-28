// v749: Drive backup survives a stopped worker and a closed page.
// The ZIP goes up in small resumable pieces. After the worker is killed the
// same upload session continues from the confirmed byte (no restart), short
// runs chain to the next one, and a reopened app continues without a tap
// because the short-lived grant is stored beside the job.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function until(f,n=300){for(let i=0;i<n;i++){if(await f())return;await sleep(100)}throw Error('Timeout: '+f)}
(async()=>{
 let folder,serial=0,origin,slow=60;
 const sessions=[],files=[],trashed=[],moved=[],made=[];let homeDir=null,homeAsks=0;
 const ago=h=>new Date(Date.now()-h*3600000).toISOString(),tag={lexoraSet:'x'};
 const old=[
  {id:'okA',name:'Lexora Yedek - A',createdTime:ago(48),appProperties:tag,parents:['root0'],kids:['kelime-yedek-A-parca1of2.zip','kelime-yedek-A-parca2of2.zip']},
  {id:'okB',name:'Lexora Yedek - B',createdTime:ago(120),appProperties:tag,parents:['root0'],kids:['kelime-yedek-B.zip']},
  {id:'halfC',name:'Lexora Yedek - C',createdTime:ago(72),appProperties:tag,parents:['root0'],kids:['kelime-yedek-C-parca1of9.zip']},
  {id:'freshD',name:'Lexora Yedek - D',createdTime:ago(1),appProperties:tag,parents:['root0'],kids:['kelime-yedek-D-parca1of9.zip']},
  {id:'foreignE',name:'Lexora Yedek - E',createdTime:ago(200),kids:['holiday.zip']}];let asks=0,bodyBytes=0,hide=false,whole=0;
 const server=http.createServer(async(req,res)=>{
  const u=new URL(req.url,origin);
  const send=(d,status=200,h={})=>{res.writeHead(status,{'Content-Type':'application/json',...h});res.end(JSON.stringify(d))};
  if(u.pathname.startsWith('/drive/')||u.pathname.startsWith('/upload/')){
   assert.equal(req.headers.authorization,'Bearer test-only');
   const pieces=[];for await(const piece of req)pieces.push(piece);const buf=Buffer.concat(pieces);
   if(u.pathname.endsWith('/generateIds'))return send({ids:['test'+ ++serial]});
   if(u.pathname.endsWith('/files')&&req.method==='POST'){
    const info=JSON.parse(buf);
    if(u.pathname.startsWith('/upload/')){
     sessions.push({meta:info,got:Buffer.alloc(0),total:+req.headers['x-upload-content-length']});
     return send({},200,{location:origin+'/upload/s/'+(sessions.length-1)})
    }
    if(info.appProperties?.lexoraHome){homeDir={...info,shared:false};return send(homeDir)}
    folder={...info,shared:false};made.push(info);return send(folder)
   }
   // v750 tidy: folder listing, children listing, move to trash.
   if(u.pathname==='/drive/v3/files'&&req.method==='GET'){
    const q=u.searchParams.get('q')||'';
    if(q.includes('lexoraHome')){homeAsks++;return send({files:homeDir?[{id:homeDir.id,shared:false,ownedByMe:true}]:[]})}
    if(q.includes('mimeType'))return send({files:[{id:folder.id,name:folder.name,createdTime:new Date().toISOString(),appProperties:folder.appProperties},...old.filter(o=>!trashed.includes(o.id)).map(({kids,...o})=>o)]});
    const o=old.find(o=>q.includes("'"+o.id+"'"));
    return send({files:o?o.kids.map(name=>({name})):[]})
   }
   if(req.method==='PATCH'){
    if(u.searchParams.get('addParents')){moved.push([u.pathname.split('/').pop(),u.searchParams.get('addParents'),u.searchParams.get('removeParents')]);return send({})}
    assert.deepEqual(JSON.parse(buf),{trashed:true});trashed.push(u.pathname.split('/').pop());return send({})
   }
   const m=/^\/upload\/s\/(\d+)$/.exec(u.pathname);
   if(m&&req.method==='PUT'){
    const s=sessions[+m[1]],cr=req.headers['content-range'];
    const range=()=>s.got.length&&!hide?{range:'bytes=0-'+(s.got.length-1)}:{};
    const r=/^bytes (\d+)-(\d+)\/(\d+)$/.exec(cr);
    if(!cr){assert.equal(buf.length,s.total);s.got=buf;whole++}
    else if(!r){assert.match(cr,/^bytes \*\/\d+$/);asks++}
    else{
     await sleep(slow);bodyBytes+=buf.length;
     assert.equal(+r[3],s.total);assert.equal(buf.length,+r[2]-+r[1]+1);
     if(+r[1]===s.got.length)s.got=Buffer.concat([s.got,buf]);
    }
    if(s.got.length<s.total)return send({},308,range());
    const record={...s.meta,size:s.got.length,shared:false};
    if(!files.some(f=>f.record.id===record.id))files.push({record,buf:s.got});
    return send(record)
   }
   if(folder&&u.pathname.endsWith('/'+folder.id))return send(folder);
   const found=files.find(f=>u.pathname.endsWith('/'+f.record.id));
   return found?send(found.record):send({},404)
  }
  const f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));
  if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile())return send({},404);
  let data=fs.readFileSync(f);
  if(f.endsWith('/drive-job.js')){
   data=data.toString().replaceAll('https://www.googleapis.com',origin);
   assert(data.includes('STEP=4*1048576,SLICE=150000'));
   data=data.replace('STEP=4*1048576,SLICE=150000','STEP=64,SLICE=400')
  }
  res.setHeader('Content-Type',({'.js':'application/javascript','.css':'text/css','.html':'text/html'})[path.extname(f)]||'application/octet-stream');
  res.end(data)
 });
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));origin='http://127.0.0.1:'+server.address().port;
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
 const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true});
 await ctx.addInitScript(()=>Object.defineProperty(Navigator.prototype,'onLine',{configurable:true,get:()=>true}));// Drive is a local fake; the app only chains uploads while it believes it is online, so do not depend on the test machine's network
 await ctx.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
 const open=async()=>{const p=await ctx.newPage();await p.goto(origin);await p.waitForFunction(()=>window.booted&&navigator.serviceWorker.controller,null,{timeout:18000});return p};
 let p=await open();
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.evaluate(async()=>{
  localStorage.setItem('lexora-gclient','test.apps.googleusercontent.com');localStorage.setItem('lexora-gsynclast','1');
  window.google={accounts:{oauth2:{initTokenClient:c=>({requestAccessToken(){c.callback({access_token:'test-only',expires_in:3600})}})}}};
  const big=n=>new Blob([new Uint8Array(1500).fill(n)]);
  await putImgs([['A.jpg',big(1)],['B.jpg',big(2)],['C.jpg',big(3)]]);
  go('bak')
 });
 if(await p.locator('#lz-drive').isHidden())await p.tap('#lz-options');await p.tap('#lz-drive');
 // 1) Several short runs chain while the page is open.
 await until(()=>sessions[0]?.got.length>=64*12);
 assert(asks>=1,'a later run asked Drive for the confirmed offset');
 // The percent text arrives with the worker's next progress message, not with the server's byte count.
 await p.waitForFunction(()=>/yükleniyor · 1\/1 · %\d+/.test(document.querySelector('#lz-status')?.textContent||''),null,{timeout:4000});
 // 2) Kill the worker and close the page in the middle of the ZIP.
 const cdp=await ctx.newCDPSession(p);
 await cdp.send('ServiceWorker.enable');await cdp.send('ServiceWorker.stopAllWorkers');
 await p.close();
 const atKill=sessions[0].got.length;
 assert(atKill<sessions[0].total,'still uploading at the kill');
 await sleep(800);
 // 3) Reopened app (new tab: no session grant) continues by itself, same session.
 p=await open();p.on('pageerror',e=>errors.push(e.message));
 await until(()=>files.length===1);
 assert.equal(sessions.length,1,'the upload was continued, not restarted');
 assert(bodyBytes<=sessions[0].total+64*2,'no byte range was sent again from zero: '+bodyBytes+'/'+sessions[0].total);
 await p.evaluate(()=>go('bak'));
 await p.waitForFunction(()=>D.lastBackup&&document.querySelector('#lz-status')?.textContent.includes('1/1'),null,{timeout:8000});
 // 3b) Drive is tidied: newest other complete backup stays, older and half ones go to trash.
 await until(()=>trashed.length>=2&&moved.length>=1,100);
 assert.deepEqual(trashed.slice().sort(),['halfC','okB'],'only old own folders are trashed: '+trashed);
 assert.equal(homeDir.name,'Lexora Yedekleri');assert.deepEqual(made[0].parents,[homeDir.id],'the backup folder is created inside the one home folder');
 assert.deepEqual(moved,[['okA',homeDir.id,'root0']],'the kept older backup moves into the home folder');
 assert.match(await p.locator('#lz-status').textContent(),/Eski 2 yedek klasörü Drive çöp kutusuna taşındı/);
 const ok=await p.evaluate(async b64=>{
  const zip=await JSZip.loadAsync(b64,{base64:true,checkCRC32:true});
  return Object.keys(zip.files).filter(n=>n.startsWith('resimler/')).length===3&&!!zip.file('veri.json')
 },files[0].buf.toString('base64'));
 assert(ok,'the reassembled ZIP is valid');
 assert.deepEqual(await p.evaluate(async()=>{const j=await lxTransfer.read();return [j.state,!!j.session,!!(await lxTransfer.grantFor(j.id))]}),['done',false,false],'finished job keeps no session and no grant');
 // 4) A browser that hides Drive's progress header falls back to one request.
 hide=true;slow=0;
 await p.evaluate(()=>{window.google={accounts:{oauth2:{initTokenClient:c=>({requestAccessToken(){c.callback({access_token:'test-only',expires_in:3600})}})}}};return putImgs([['D.jpg',new Blob([new Uint8Array(900).fill(4)])]])});
 await p.tap('#lz-reset');if(await p.locator('#lz-drive').isHidden())await p.tap('#lz-options');await p.tap('#lz-drive');
 await until(()=>files.length===2);
 assert(files[1].buf.length>900);assert.deepEqual(made[1].parents,[homeDir.id],'second backup reuses the same home folder');assert.equal(whole,1,'one whole-file request');
 assert.deepEqual(errors,[]);
 console.log('OK: pieces '+Math.ceil(sessions[0].total/64)+', resumed at byte '+atKill+'/'+sessions[0].total+' after worker kill + closed page, one session, hidden-header fallback, Drive tidied.');
 }finally{await b.close();server.closeAllConnections();server.close()}
})().catch(e=>{console.error(e);process.exit(1)})
