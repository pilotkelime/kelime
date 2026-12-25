// v756: "Yedekle" uploads missing pictures through the service worker.
// Real worker + loopback Drive double. The worker is killed and the page is
// closed in the middle; a reopened app finishes by itself. Every picture
// ends up on Drive exactly once (reserved ids, no duplicate after a lost reply).
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function until(f,n=300){for(let i=0;i<n;i++){if(await f())return;await sleep(100)}throw Error('Timeout: '+f)}
(async()=>{
 let origin,serial=0,slow=120,dropOnce=true,creates=0,conflicts=0,picSent=0;
 const store=new Map(); // id -> {id,name,size,appProperties,body}
 const server=http.createServer(async(req,res)=>{
  const u=new URL(req.url,origin);
  const send=(d,status=200)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(d))};
  if(u.pathname.startsWith('/drive/')||u.pathname.startsWith('/upload/')){
   assert.equal(req.headers.authorization,'Bearer test-only');
   const pieces=[];for await(const piece of req)pieces.push(piece);const buf=Buffer.concat(pieces);
   if(u.pathname.endsWith('/generateIds')){assert.equal(u.searchParams.get('space'),'appDataFolder');return send({ids:Array.from({length:+u.searchParams.get('count')},()=>'gen'+ ++serial)})}
   if(u.pathname==='/drive/v3/files'&&req.method==='GET')return send({files:[...store.values()].map(({body,...f})=>({...f,size:String(f.size)}))});
   if(u.pathname.startsWith('/upload/drive/v3/files')){
    const bd=req.headers['content-type'].split('boundary=')[1],text=buf.toString('latin1');
    const a=text.indexOf('\r\n\r\n')+4,b=text.indexOf('\r\n--'+bd,a),info=JSON.parse(Buffer.from(text.slice(a,b),'latin1').toString('utf8'));
    const c=text.indexOf('\r\n\r\n',b)+4,d=text.lastIndexOf('\r\n--'+bd+'--'),body=buf.subarray(c,d);
    const patch=u.pathname.split('/')[5];
    if((info.name||store.get(patch)?.name||'').startsWith('i-'))picSent++;
    if(info.name?.startsWith('i-'))await sleep(slow);
    if(patch){const f=store.get(patch);if(!f)return send({},404);Object.assign(f,{body,size:body.length},info.appProperties?{appProperties:info.appProperties}:{});return send({id:patch})}
    const id=info.id||'srv'+ ++serial;
    if(store.has(id)){conflicts++;return send({error:'exists'},409)}
    store.set(id,{id,name:info.name,size:body.length,appProperties:info.appProperties||{},body});creates++;
    // Lose one reply after the file was created: the retry must not make a second copy.
    if(dropOnce&&info.name.startsWith('i-')&&creates>6){dropOnce=false;res.destroy();return}
    return send({id})
   }
   const id=u.pathname.split('/').pop(),f=store.get(id);
   if(!f)return send({},404);
   if(u.searchParams.get('alt')==='media'){res.writeHead(200,{'Content-Type':'application/octet-stream'});return res.end(f.body)}
   return send({id})
  }
  const f=path.resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));
  if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile())return send({},404);
  let data=fs.readFileSync(f);
  if(f.endsWith('/drive-up.js')){data=data.toString().replaceAll('https://www.googleapis.com',origin);assert(data.includes('SLICE=150000'));data=data.replace('SLICE=150000','SLICE=700')}
  if(f.endsWith('/sync.js'))data=data.toString().replaceAll('https://www.googleapis.com',origin);
  res.setHeader('Content-Type',({'.js':'application/javascript','.css':'text/css','.html':'text/html'})[path.extname(f)]||'application/octet-stream');
  res.end(data)
 });
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));origin='http://127.0.0.1:'+server.address().port;
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
 const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true});
 // The Drive double is on loopback: without another network interface navigator.onLine is false and the app would wait for 'online'.
 await ctx.addInitScript(()=>Object.defineProperty(Navigator.prototype,'onLine',{configurable:true,get:()=>true}));
 await ctx.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
 const errors=[];
 const open=async()=>{const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(origin);await p.waitForFunction(()=>window.booted&&navigator.serviceWorker.controller,null,{timeout:18000});return p};
 let p=await open();
 const N=60;
 await p.evaluate(async N=>{
  localStorage.setItem('lexora-gclient','test.apps.googleusercontent.com');
  localStorage.setItem('lexora-gtok',JSON.stringify({tok:'test-only',exp:Date.now()+3600e3}));
  localStorage.setItem('lexora-gauto','1');
  D.words['en:apple']={w:'apple',l:'en',s:1,tr:'elma'};save();
  await putImgs(Array.from({length:N},(_,i)=>['img '+i+'.jpg',new Blob([new Uint8Array(300+i).fill(i)],{type:'image/jpeg'})]));
  go('bak')
 },N);
 // v809: sync card has one button; backup has its own card.
 assert.equal(await p.locator('.lx-drive-actions button').count(),1);
 assert.match(await p.locator('#syncgo').textContent(),/Şimdi eşitle/);
 assert(await p.locator('#lxQbGo').isVisible());
 await p.tap('#syncgo');
 const pics=()=>[...store.values()].filter(f=>f.name.startsWith('i-'));
 await until(()=>pics().length>=14);
 await p.waitForFunction(()=>/Resimler: \d+\/60 · \d+ kaldı · ekran kapalıyken de sürer/.test(document.querySelector('#sm')?.textContent||''),null,{timeout:8000});
 // Kill the worker and close the page mid-upload.
 const cdp=await ctx.newCDPSession(p);await cdp.send('ServiceWorker.enable');await cdp.send('ServiceWorker.stopAllWorkers');
 await p.close();const atKill=pics().length;assert(atKill<N);await sleep(600);
 p=await open();
 await until(()=>pics().length===N,400);
 await p.waitForFunction(()=>!!localStorage.getItem('lexora-gsynclast'),null,{timeout:20000});
 const names=pics().map(f=>f.name);
 assert.equal(new Set(names).size,N,'no picture was uploaded twice');
 assert(conflicts>=1,'the lost reply was answered by the reserved id (409), not by a second copy');
 for(let i=0;i<N;i++){const f=pics().find(f=>f.name==='i-'+encodeURIComponent('img '+i+'.jpg'));assert(f&&f.size===300+i,'picture '+i+' complete')}
 const st=await p.evaluate(async()=>{const m=await lxUp.read();const db=await new Promise(ok=>{const r=indexedDB.open(lxUp.name);r.onsuccess=()=>ok(r.result)});const left=await new Promise(ok=>{const g=db.transaction('k').objectStore('k').count();g.onsuccess=()=>ok(g.result)});const raw=await new Promise(ok=>{const g=db.transaction('q').objectStore('q').get('meta');g.onsuccess=()=>ok(g.result)});return{state:m.state,left,token:!!raw.token,err:localStorage.getItem('lexora-gsyncerr')}});
 assert.deepEqual(st,{state:'done',left:0,token:false,err:null});
 // A later change is small: one new picture goes up directly, nothing is sent again.
 const before=new Set(store.keys()),sent=picSent;slow=0;
 await p.evaluate(async()=>{await putImgs([['new one.jpg',new Blob([new Uint8Array(77)])]]);await syncNow()});
 const fresh=[...store.values()].filter(f=>!before.has(f.id)),wx=fresh.filter(f=>f.name.startsWith('wx-'));
 assert.equal(picSent-sent,1,'exactly one picture upload, none is sent again');
 assert.deepEqual(fresh.filter(f=>!wx.includes(f)).map(f=>f.name),['i-new%20one.jpg'],'only the new picture was added');
 // v903 (kılavuz E2): a changed word (the card queue gave en:apple its schedule after the first sync) goes in this device's own change file, nothing else does.
 assert(wx.length<=1);for(const f of wx){const e=JSON.parse(f.body.toString()).e;assert.deepEqual(Object.keys(e),['en:apple']);assert.deepEqual(e['en:apple'].v,await p.evaluate(()=>JSON.parse(JSON.stringify(D.words['en:apple']))))}
 assert.deepEqual(errors,[]);
 console.log('OK: '+N+' pictures via worker, killed at '+atKill+', resumed after reopen, lost reply → no duplicate, later change uploads 1 file.');
 }finally{await b.close();server.closeAllConnections();server.close()}
})().catch(e=>{console.error(e);process.exit(1)})
