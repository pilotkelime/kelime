const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});
 try{
  for(const theme of ['light','dark']){
   const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});
   await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
   await p.goto('http://localhost:8123/index.html');
   await p.waitForFunction(()=>window.booted);
   await p.evaluate(theme=>{
    document.documentElement.dataset.theme=theme;
    D.lang='de';D.vlMode='scroll';D.words={};
    const cues=Array.from({length:60},(_,i)=>({a:i*2,b:i*2+2,t:'Wir spielen am Samstag zusammen.'}));
    D.courses=[{id:'c',l:'de',n:'Test'}];
    D.texts=[1,2].map(i=>({id:'t'+i,l:'de',c:'c',n:'Test '+i,au:'/t.wav',dur:120,cues,t:cues.map(q=>q.t).join(' ')}));
    DV++;openL(0);
   },theme);
   await p.waitForSelector('#vlscroll');
   await p.evaluate(()=>{vlFree=1;vlIdx=59;window._vlEnd=D.texts[cur];vlFinishCta()});
   const check=async visible=>{
    await p.waitForTimeout(350);
    assert.equal(await p.locator('#vlFinishCta').isVisible(),visible,theme);
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&!D.texts[cur].done));
   };
   await check(false);
   for(const end of [true,false,true]){
    await p.evaluate(end=>{const sc=document.querySelector('#vlscroll');sc.scrollTop=end?sc.scrollHeight:300},end);
    await check(end);
   }
   await p.evaluate(()=>vlSetMode('page'));
   await p.waitForTimeout(600);
   assert(await p.evaluate(()=>vlPgCount()>1));
   for(const end of [false,true]){
    await p.evaluate(end=>{vlFree=1;vlPgGo(end?vlPgCount()-1:0,false)},end);
    await check(end);
   }
   await p.evaluate(()=>{vlSetMode('sent');clearInterval(vlTimer);vlIdx=59;vlSentShow(59);vlFinishCta();window.scrollTo(0,document.body.scrollHeight)});
   await check(true);
   await p.close();
  }
 }finally{await b.close()}
})();
