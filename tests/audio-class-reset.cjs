// v305: vl-audio class must not linger on YouTube lessons; slider thumb flush at 0.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',colorScheme:'dark'});const p=await ctx.newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
await p.evaluate(async()=>{localStorage.removeItem('lexora-vl-exp');D.lang='en';D.words={};D.vlMode='sent';D.courses=[{id:'c1',l:'en',n:'K'}];const cues=[];for(let i=0;i<10;i++)cues.push({a:i*5,b:i*5+5,t:'Sentence '+i+' is here.'});
D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t:cues.map(c=>c.t).join('\n'),cues,yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'}];save();document.body.classList.add('vl-audio');cur=0;tab='vlesson';vlIdx=2;draw();await new Promise(r=>setTimeout(r,500));const e=document.getElementById('errbox');if(e)e.remove()});
const o=await p.evaluate(()=>{const s=document.querySelector('.vside'),pl=document.querySelector('.vlplayer');return {aud:document.body.classList.contains('vl-audio'),disp:getComputedStyle(s).display,h:pl.getBoundingClientRect().height,w:pl.getBoundingClientRect().width,flow:getComputedStyle(s).gridAutoFlow}});
console.log(JSON.stringify(o));await p.screenshot({path:'/tmp/t/yt305.png'});
assert(!o.aud&&o.h>150,JSON.stringify(o));
await p.evaluate(()=>{document.body.classList.add('vl-ctl-exp');const e=document.querySelector('#vlseek');e.value=0;e.style.setProperty('--p',0)});
const g=await p.evaluate(()=>{const e=document.querySelector('#vlseek');const r=e.getBoundingClientRect();return {x:r.x,w:r.width}});console.log(JSON.stringify(g));
await p.screenshot({path:'/tmp/t/exp305.png'});
console.log('OK');
await b.close()})();
