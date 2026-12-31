const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});
try{for(const [width,height,theme] of [[320,640,'light'],[360,740,'dark'],[390,844,'light'],[412,915,'dark'],[740,360,'light'],[800,1280,'dark'],[1024,768,'light']]){
 const p=await b.newPage({viewport:{width,height},serviceWorkers:'block',isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 await p.goto('http://localhost:8123');await p.waitForFunction(()=>window.booted&&window.plFinAdd);
 await p.evaluate(t=>{goHome();pickTheme(t)},theme);await p.waitForTimeout(380);
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+width+'.png'});
 const items=p.locator('#nav>button');
 assert.equal(await items.nth(1).getAttribute('aria-label'),'Kütüphane');
 assert.deepEqual(await items.locator('small').allInnerTexts(),['Ana sayfa','Kütüphane','Ekle','Sözlük','Tekrar']);
 assert(await items.evaluateAll(bs=>bs.every(e=>{
  const r=e.getBoundingClientRect(),s=e.querySelector('small').getBoundingClientRect();
  return r.width>=44&&r.height>=44&&s.width>0&&s.left>=r.left-1&&s.right<=r.right+1&&s.bottom<=r.bottom+1&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1
 })),String(width));
 await items.nth(2).click();assert.equal(await items.nth(2).innerText(),'Kapat');
 if(width<860){const r=await items.nth(2).boundingBox();await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);await p.waitForSelector('#lxCreate',{state:'detached',timeout:1500});await items.nth(2).click()}
 await p.locator('#lxCreate .lx-add-close').click();assert.equal(await items.nth(2).innerText(),'Ekle');
 for(const i of [1,3,4,0]){await items.nth(i).click();await p.waitForTimeout(150);assert.equal(await items.nth(i).getAttribute('aria-current'),'page',width+' '+i)}
 assert.deepEqual(errors,[]);await p.close();console.log('PASS',width)
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
