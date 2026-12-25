// v352: derse basılı tutunca (touch/contextmenu) işlem menüsü açılır, dersi silebilir.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},hasTouch:true,serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
await p.evaluate(()=>{D.lang='en';D.courses=[{id:'c1',l:'en',n:'BBC'}];D.texts=['A','B'].map((n,i)=>({id:'t'+i,l:'en',c:'c1',n:'Ders '+n,t:'Hello world. '.repeat(40)}));save();D.curCourse='c1';tab='course';draw()});
await p.waitForTimeout(400);
const r=await p.evaluate(async()=>{const row=document.querySelector('.lrow2[data-i="1"] .li');const bb=row.getBoundingClientRect();const x=bb.x+10,y=bb.y+10;
 const t=new Touch({identifier:1,target:row,clientX:x,clientY:y});row.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,touches:[t],targetTouches:[t],changedTouches:[t]}));
 await new Promise(r=>setTimeout(r,700));return{menu:!!document.getElementById('sh2'),txt:(document.getElementById('sh2')||{}).textContent}});
console.log(JSON.stringify(r));assert(r.menu&&/Dersi sil/.test(r.txt)&&/Ders B/.test(r.txt));
await p.waitForTimeout(400);/* v821: pencere açıldıktan sonraki ilk 250 ms'de dokunuş sayılmaz */await p.click('#sh2 button:has-text("Dersi sil")');await p.waitForSelector('#dy');await p.waitForTimeout(400);await p.click('#dy');await p.waitForTimeout(300);
const n=await p.evaluate(()=>D.texts.map(t=>t.n));assert(n.length===1&&n[0]==='Ders A',JSON.stringify(n));
// kısa dokunuş menü açmaz
const q=await p.evaluate(async()=>{const row=document.querySelector('.lrow2[data-i="0"] .li');const t=new Touch({identifier:2,target:row,clientX:20,clientY:300});row.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,touches:[t],changedTouches:[t]}));await new Promise(r=>setTimeout(r,150));row.dispatchEvent(new TouchEvent('touchend',{bubbles:true,changedTouches:[t]}));await new Promise(r=>setTimeout(r,600));return!!document.getElementById('sh2')});assert(!q);
console.log('OK');await b.close()})();
