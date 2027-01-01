// D2. Serve repository root on localhost:8123.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({args:['--no-sandbox']});
 try{
  for(const colorScheme of ['light','dark']) {
   const p=await b.newPage({viewport:{width:390,height:844},colorScheme,serviceWorkers:'block'});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
   let release;
   const gate=new Promise(resolve=>release=resolve);
   await p.route('**/vendor/jszip.min.js',async r=>{await gate;await r.continue()});
   await p.goto('http://localhost:8123/index.html',{waitUntil:'commit'});
   await p.waitForSelector('#themeToggle');
   const lang=p.locator('#appLang');
   assert.equal(await lang.count(),1);
   assert.equal(await lang.isVisible(),false);
   release();
   await p.waitForFunction(()=>window.booted);
   await p.evaluate(()=>go("settings"));
   const btn=lang.locator('button').first();
   await btn.waitFor({state:'visible'});
   for(const width of [360,372,390,412,800]){
    await p.setViewportSize({width,height:844});
    assert(await btn.isVisible());
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    console.log(colorScheme,width,await btn.boundingBox());
   }
   await lang.locator('[data-l=de]').click();
   await p.waitForFunction(()=>lang()==='de');
   await p.evaluate(()=>{D.langs=['en','de','ru','es'];lxLangsInit();lxLangBar()});
   await btn.click();
   await p.locator('.lx-langsh').waitFor();
   assert.deepEqual(errors,[]);
   await p.close();
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
