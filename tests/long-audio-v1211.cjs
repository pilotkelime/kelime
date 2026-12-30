// Y5 / L51. Exercise long synthetic podcast transcripts without network or Drive.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({args:['--no-sandbox']});
 try{
 for(const colorScheme of ['light','dark'])for(const mode of ['page','scroll']){
  const p=await b.newPage({viewport:{width:390,height:844},colorScheme,serviceWorkers:'block'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
  await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
  const info=await p.evaluate(m=>{
   const cues=Array.from({length:1000},(_,i)=>({a:i*4,b:i*4+4,t:'This is a long conversation about how people learn to speak English every morning. '+i+'.',tr:'Cümle '+i}));
   D.courses=[{id:'c',l:'en',n:'K'}];D.texts=[{id:'t',l:'en',n:'Pod',c:'c',cues,t:cues.map(q=>q.t).join(' '),trs:{},au:'https://x.invalid/test.mp3'}];
   D.vlMode=m;D.vtr=true;D.rdAutoKnown=false;
   const s=performance.now();openL(0);document.body.offsetHeight;
   return {ms:Math.round(performance.now()-s),rows:vlRowEls().length,words:document.querySelectorAll('.vt [data-vw]').length};
  },mode);
  console.log(mode,colorScheme,info);assert.equal(info.rows,1000);assert(info.words>0&&info.words<1500);
  await p.waitForFunction(()=>vlRowEls()[0].querySelector('.w'));
  for(const j of [510,999,0]){
   await p.evaluate(j=>{const r=vlRowEls()[j];if(D.vlMode==='page')vlPgGo(vlPgOf(r),false);else r.scrollIntoView({block:'center',behavior:'instant'})},j);
   await p.waitForFunction(j=>vlRowEls()[j].querySelector('.vt .w'),j,{timeout:5000});
   const a=await p.evaluate(j=>{const r=vlRowEls()[j],q=D.texts[cur].cues[j];return [r.querySelector('.vt').textContent===q.t,r.querySelector('.str').textContent===q.tr,r.querySelector('[data-vw="3"] .w').textContent,q.a]},j);
   assert.deepEqual(a,[true,true,'long',j*4]);
  }
  await p.evaluate(()=>{vlIdx=735;vlShowAny(735,true)});
  assert(await p.evaluate(()=>!!vlRowEls()[735].querySelector('.w')));
  await p.evaluate(()=>go('home'));assert.deepEqual(errors,[]);await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
