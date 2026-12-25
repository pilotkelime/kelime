// Run with Playwright and CHROME_PATH pointing to Chromium.
// In-process routes only. No accounts, API keys, Drive traffic or personal data.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,process.env.ROOT||'..'),zip=path.join(root,'vendor/jszip.min.js');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox']});
 try{
 for(const colorScheme of ['light','dark']){
  const p=await b.newPage({viewport:{width:390,height:844},colorScheme,serviceWorkers:'block',hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7000);
  await p.route('**/*',r=>{
   const u=new URL(r.request().url());
   if(u.href.endsWith('/jszip.min.js'))return r.fulfill({path:zip,contentType:'application/javascript'});
   if(u.origin!=='https://test.invalid')return r.abort();
   const f=path.join(root,u.pathname);
   if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile())return r.abort();
   return r.fulfill({path:f});
  });
  await p.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>true}));/* ağ sahte (route); ağsız test makinesinde de uygulama çevrim içi sayılır */
  // Suspend the first list request forever, then discard the entire JS context.
  await p.addInitScript(()=>{
   const real=window.fetch;
   window.fetch=async (url,opt)=>{
    if(!String(url).startsWith('https://www.googleapis.com/'))return real(url,opt);
    if(opt.headers.Authorization!=='Bearer demo')throw Error('Unexpected grant');
    if(String(url).includes('spaces=appDataFolder')){
     const n=1+Number(localStorage.mockLists||0);localStorage.mockLists=n;
     if(n===1)return new Promise(()=>{});
     if(n===2&&matchMedia('(prefers-color-scheme: dark)').matches)return new Response('later',{status:503});
     return Response.json({files:[]})
    }
    return Response.json({id:'mock'})
   }
  });
  await p.goto('https://test.invalid/index.html');
  await p.waitForFunction(()=>window.booted);
  await p.evaluate(()=>{
   localStorage.setItem('lexora-gclient','test.apps.googleusercontent.com');
   localStorage.setItem('lexora-gtok',JSON.stringify({tok:'demo',exp:Date.now()+3600000}));
   syncSetAuto(true);go('bak');syncNow()
  });
  await p.waitForFunction(()=>localStorage.mockLists==='1');
  await p.reload();
  await p.waitForFunction(()=>window.booted);
  await p.evaluate(()=>go('bak'));
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),390);
  if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'-'+colorScheme+'.png'});
  if(!process.env.BEFORE){
   await p.waitForFunction(()=>localStorage.getItem('lexora-gsynclast'),null,{timeout:16000});
   assert.equal(await p.evaluate(()=>localStorage.mockLists),colorScheme==='dark'?'3':'2');
   assert.equal(await p.evaluate(()=>localStorage.getItem('lexora-gpending')),null);
  }
  assert.deepEqual(errors,[]);await p.close();console.log(colorScheme,'ok');
 } } finally{await b.close()} })().catch(e=>{console.error(e);process.exitCode=1})
