// v705: in sentence mode the sentence is not stuck to the top when the screen below is empty: it moves down into the free space
// (never so far that the content passes the bottom bar); with a long word list it stays where it was. Video lesson + text reader.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:412,height:860},deviceScaleFactor:2})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route('**/www.youtube.com/**',r=>r.abort());await p.route('**/api.mymemory.translated.net/**',r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));localStorage.setItem('lexora-vl-col','0');D.vmini=true;D.lang='en';D.vtr=true;D.vlMode='sent';D.courses=[{id:'c1',l:'en',n:'K'}];
 const S=[];for(let i=0;i<20;i++)S.push('That is a very serious accusation number '+i+'.');S[5]='Quixotic zephyrs bamboozle flummoxed nincompoops beneath kaleidoscopic marmalade skies yonder.';
 ['that','is','a','very','serious','accusation','number'].forEach(w=>D.words['en:'+w]={s:3});
 D.texts=[{id:'v1',l:'en',c:'c1',n:'L',t:S.join(' '),cues:S.map((t,i)=>({a:i*4,b:i*4+4,t,tr:'Çeviri '+i})),yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'},{id:'r1',l:'en',c:'c1',n:'R',t:S.join(' ')}];save();
 const bar=()=>[...document.querySelectorAll('.vctl')].find(b=>b.getBoundingClientRect().height>0).getBoundingClientRect().top;
 const st=sel=>{const e=document.querySelector(sel),par=e.parentElement;let bot=0;[...par.children].slice([...par.children].indexOf(e)).forEach(k=>{const r=k.getBoundingClientRect();if(r.height>0)bot=Math.max(bot,r.bottom)});return{m:Math.round(parseFloat(e.style.marginTop)||0),top:Math.round(e.getBoundingClientRect().top),bot:Math.round(bot),bar:Math.round(bar())}};
 const out={};openL(0);await W(1000);out.vShort=st('#vsent>.vt');vlSentShow(5);await W(700);out.vLong=st('#vsent>.vt');vlSentShow(2);out.vSync=st('#vsent>.vt').m;const seen=new Set();for(let i=0;i<14;i++){await W(50);seen.add(st('#vsent>.vt').m)}out.vSeen=[...seen];out.vBack=st('#vsent>.vt');vlSentShow(3);out.vOther=st('#vsent>.vt').m;
 openL(1,true);await W(600);setMode('sent');await W(900);out.tShort=st('#p>#txt.sent2');return out});
console.log(JSON.stringify(r),errs);
for(const k of ['vShort','vBack','tShort']){assert(r[k].m>=40,k+' moved down '+JSON.stringify(r[k]));assert(r[k].bot<=r[k].bar,k+' stays above bar')}
assert.strictEqual(r.vSync,r.vBack.m,'v732: placed in the same frame, no later jump');assert.strictEqual(r.vSeen.length,1,'v732: position never changes while the sentence is shown '+r.vSeen);assert.strictEqual(r.vOther,r.vBack.m,'v732: every short sentence starts at the same height');assert.strictEqual(r.vShort.m,r.vBack.m);
assert(r.vLong.m<r.vShort.m,'less lift when the word list is long');assert(r.vLong.bot<=r.vLong.bar||r.vLong.m===0,'long content never pushed under bar by the lift');assert(!errs.length,errs.join());console.log('OK');
await p.evaluate(async()=>{openL(0);await new Promise(r=>setTimeout(r,900))});await p.waitForTimeout(400);await p.screenshot({path:'/tmp/lift.png'});await b.close()})();
