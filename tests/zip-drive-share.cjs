// Run with Playwright and JSZIP_BROWSER pointing to the app's pinned browser build.
// In-process routes only. No accounts, API keys, Drive traffic or personal data.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),zip=process.env.JSZIP_BROWSER||path.join(root,'vendor/jszip.min.js');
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
   if(f.endsWith('backup.js'))return r.fulfill({contentType:'application/javascript',body:fs.readFileSync(f,'utf8').replace('const PART=40*1048576','const PART=6')});
   return r.fulfill({path:f});
  });
  await p.goto('https://test.invalid/index.html');
  await p.waitForFunction(()=>window.booted);
  await p.evaluate(async()=>{
   D.words={'en:box':{w:'box',imgs:['one.jpg']}};D.texts=[];delete D.lastBackup;
   await putImgs([['one.jpg',new Blob(['hello'])],['two.jpg',new Blob(['world'])],['t:skip',new Blob(['skip'])]]);
   localStorage.setItem('lexora-gclient','demo.apps.googleusercontent.com');localStorage.setItem('lexora-gsynclast','1');
   window.calls=[];window.shares=[];
   navigator.canShare=()=>true;
   navigator.share=async payload=>{
    shares.push({gesture:navigator.userActivation.isActive,name:payload.files[0].name,one:payload.files.length});
    if(shares.length===1)throw new DOMException('Cancel','AbortError');
   };
   window.google={accounts:{oauth2:{initTokenClient:c=>({requestAccessToken(options){
    calls.push([c.scope,navigator.userActivation.isActive,options.prompt,c.login_hint]);c.callback({access_token:'demo-only'});
   }})}}};
   const real=window.fetch;let i=0,meta,dir;
   window.uploads=[];window.drop=true;
   window.fetch=async(url,init)=>{
    if(!String(url).startsWith('https://www.googleapis.com/'))return real(url,init);
    const u=new URL(url);if(init.headers.Authorization!=='Bearer demo-only')throw Error('Auth');
    if(u.pathname.endsWith('/about'))return Response.json({user:{emailAddress:'sample@example.invalid'}});
    if(u.pathname.endsWith('/generateIds'))return Response.json({ids:['test'+ ++i]});
    if(u.pathname.endsWith('/files')&&(!init.method||init.method==='GET'))return Response.json({files:[]}); // v751 home lookup, v750 tidy list
    if(u.pathname.endsWith('/files')&&init.method==='POST'&&!u.pathname.includes('/upload/')&&JSON.parse(init.body).appProperties?.lexoraHome)return Response.json({...JSON.parse(init.body),shared:false});
    if(u.pathname.endsWith('/files')&&init.method==='POST'){
     const obj=JSON.parse(init.body);
     if(u.pathname.includes('/upload/')){
      meta=obj;return new Response('',{headers:{Location:'https://www.googleapis.com/upload/run'}});
     }
     dir={...obj,shared:false,webViewLink:'https://drive.google.com/drive/folders/demo'};
     return Response.json(dir);
    }
    if(u.pathname==='/upload/run'){
     const z=await JSZip.loadAsync(init.body,{checkCRC32:true});
     const record={...meta,shared:false,size:init.body.size};
     uploads.push({record,index:JSON.parse(await z.file('lexora-part.json').async('string')),data:!!z.file('veri.json'),imgs:Object.keys(z.files).filter(n=>n.startsWith('resimler/'))});
     if(window.drop){window.drop=false;throw Error('Lost final reply')}
     if(window.pauseTest){window.pauseTest=false;document.getElementById('lz-pause').click()}
     return Response.json(window.bad?{...record,size:1}:record);
    }
    if(u.pathname.endsWith('/'+dir.id))return window.wrong?new Response('',{status:404}):Response.json(dir);
    const item=uploads.find(x=>u.pathname.endsWith('/'+x.record.id));
    return item?Response.json(item.record):new Response('',{status:404});
   };
   go('bak');
  });
  const hit=id=>p.locator('#lz-'+id).tap(),wait=txt=>p.waitForFunction(t=>document.querySelector('#lz-status')?.textContent.includes(t),txt).catch(async e=>{console.error(await p.locator('#lz-status').textContent(),errors);throw e});
  const screen=async state=>{if(process.env.ZIP_SHOTS)await p.screenshot({path:path.join(process.env.ZIP_SHOTS,colorScheme+'-'+state+'.png')})};
  const hub=p.locator('.lx-data-drive');
  const setup=hub.locator('[aria-controls="lx-drive-config"]');
  assert.equal(await hub.locator('.lx-drive-actions button').count(),1); // v756: one main button; the ZIP archive is inside the tools section
  for(const sel of ['#syncgo','.lx-data-auto','#lz-options','.lx-drive-settings']){
   const control=hub.locator(sel);
   assert(await control.isVisible(),sel);
   assert((await control.boundingBox()).height>=44,sel);
  }
  assert(await hub.locator('#lx-data-zip').isHidden());
  await setup.tap();assert(await hub.locator('#lx-drive-config').isVisible());await setup.tap();
  await hub.locator('.lx-data-auto').tap();assert(await p.isChecked('#lx-sync-auto'));
  await hub.locator('.lx-data-auto').tap();assert(!await p.isChecked('#lx-sync-auto'));
  assert.equal(await p.evaluate(()=>calls.length),0);
  await hit('options');await screen('start');
  assert(await hub.locator('#lz-drive').isVisible());assert((await hub.locator('#lz-drive').boundingBox()).height>=44);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),390);
  await hit('share');await wait('hazır');await screen('ready');
  assert.equal(await p.evaluate(()=>shares.length),0);
  await hit('share');await wait('iptal');await hit('share');await wait('iletildi');
  await p.selectOption('#lz-part','1');await wait('Parça 2/2 hazır');await hit('share');await wait('iletildi');
  const shares=await p.evaluate(()=>window.shares);assert.equal(shares.length,3);
  assert(shares.every(x=>x.gesture&&x.one===1));assert(shares[2].name.endsWith('parca2of2.zip'));
  await hit('drive');await wait('Bağlantı kesildi');assert.equal(await p.evaluate(()=>D.lastBackup),undefined);
  await p.evaluate(()=>window.wrong=true);await wait('Klasör bulunamadı');
  await p.evaluate(()=>window.wrong=false);await hit('drive');await wait('Drive’da doğrulandı');await screen('saved');
  const r=await p.evaluate(()=>({uploads,calls,time:D.lastBackup,saved:Object.values(localStorage).join('').includes('demo-only')}));
  assert.equal(r.calls[0][2],'');assert.equal(r.uploads.length,2);assert(r.time&&!r.saved);assert.equal(r.uploads[0].index.id,r.uploads[1].index.id);
  assert.deepEqual(r.uploads.map(x=>x.data),[true,false]);assert.deepEqual(r.uploads.map(x=>x.imgs),[['resimler/one.jpg'],['resimler/two.jpg']]);
  assert(r.calls.every(([scope,gesture])=>scope.endsWith('/drive.file')&&gesture));
  assert.match(await hub.locator('#bs').textContent(),/Son yedek/);
  await hit('reset');assert(await hub.locator('#lx-data-zip').isHidden());
  await p.evaluate(()=>{delete D.lastBackup;window.pauseTest=true});
  await hit('options');await hit('drive');await wait('Duraklatıldı');
  const n=await p.evaluate(()=>calls.length);
  assert.deepEqual(await p.evaluate(()=>calls.at(-1).slice(2)),['','sample@example.invalid']);assert.equal(await p.evaluate(()=>D.lastBackup),undefined);
  await hit('drive');await wait('Drive’da doğrulandı');
  assert.equal(await p.evaluate(()=>calls.length),n,'reusing login on resume');
  await hit('reset');await p.evaluate(()=>{window.bad=true;delete D.lastBackup});await hit('options');await hit('drive');await wait('dosyası doğrulanamadı');
  assert.equal(await p.evaluate(()=>D.lastBackup),undefined);
  await p.evaluate(()=>{localStorage.removeItem('lexora-gclient');go('bak')});
  assert.equal(await hub.locator('#lz-drive').count(),0);
  assert(await hub.locator('#gcid').isHidden());
  await setup.tap();assert(await hub.locator('#gcid').isVisible());await setup.tap();
  p.once('dialog',d=>d.accept());await hit('reset');await hit('options');assert(await hub.locator('#lz-share').isVisible());
  assert.deepEqual(errors,[]);await p.close();console.log(colorScheme,'OK');
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
