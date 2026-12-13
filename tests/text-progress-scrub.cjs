// v338: text-lesson top progress bar: thumb follows position, dragging jumps to page / sentence / scroll; skip icon label sits under the arrow.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844},hasTouch:true})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{D.lang='en';D.words={};D.courses=[{id:'c1',l:'en',n:'G'}];const t='The first public images from the Nancy Grace Roman Space Telescope are released. '.repeat(60);D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t}];save();const out={};
 const pe=(type,x,el)=>el.dispatchEvent(new PointerEvent(type,{clientX:x,clientY:20,pointerId:1,bubbles:true,isPrimary:true}));
 const open=async m=>{cur=0;tab='lesson';mode=m;draw();await new Promise(r=>setTimeout(r,500))};
 await open('read');let el=document.querySelector('.vprog');const n=LAY.pages.length;out.n=n;out.p0=el.style.getPropertyValue('--p');out.lbl0=el.querySelector('.vprog-count').textContent;
 const r0=el.getBoundingClientRect();pe('pointerdown',r0.left+2,el);pe('pointermove',r0.left+r0.width*.5,el);out.mid=el.querySelector('.vprog-count').textContent;pe('pointerup',r0.left+r0.width*.5,el);await new Promise(r=>setTimeout(r,400));
 el=document.querySelector('.vprog');out.after=el.querySelector('.vprog-count').textContent;out.lp=LAY.lp;
 await open('sent');el=document.querySelector('.vprog');const ns=sentsOf(D.texts[0]).length;const r1=el.getBoundingClientRect();pe('pointerdown',r1.left+2,el);pe('pointerup',r1.right-1,el);await new Promise(r=>setTimeout(r,400));out.si=D.texts[0].si;out.ns=ns;out.sl=document.querySelector('.vprog-count').textContent;
 const sk=document.querySelector('.vl-skip svg.rd');out.skip=!!sk&&/cümle/.test(sk.innerHTML)&&sk.getBoundingClientRect().height>38;return out});
console.log(JSON.stringify(r));assert(r.n>1&&r.lbl0==='1/'+r.n&&r.p0==='0%');assert(r.lp>0&&r.after===(r.lp+1)+'/'+r.n,'page jump');assert.strictEqual(r.si,r.ns-1,'sentence jump');assert(r.skip,'skip icon');console.log('OK');await b.close()})();
