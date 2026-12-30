// v1197: Mavi (yeni) süzgecinin altında toplu taşıma: ana düğme 1'e taşır, menüde 2/3/4/bilinen/yok say; önce sorar, tek "Geri al" hepsini geri getirir. Satır düzeni ekrandan taşmaz.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const theme of ['light','dark'])for(const lang of ['en','de']){const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();
await p.route('**translate.googleapis.com/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify([[['kuyu','well']]])}));
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async([theme,lang])=>{document.documentElement.dataset.theme=theme;D.lang=lang;D.words={};D.courses=[{id:'c1',l:lang,n:'K'}];const text=lang==='de'?'Mürrische Nachbarn bezweifelten Länder zwischen Ozeanen.':'Grouchy neighbours doubted countries between oceans.';D.texts=[{id:'t1',l:lang,c:'c1',n:'L',t:text,cues:[{a:0,b:5,t:text}]}];save();cur=0;tab='vlesson';vlIdx=0;draw();window.lwFilter='blue';lessonWordsPanel();
 const w=ms=>new Promise(r=>setTimeout(r,ms));await w(300);const q=()=>[...document.querySelectorAll('.lesson-words-list [data-k="blue"]')].filter(e=>!e.hidden).length;const out={before:q(),mb:!!document.querySelector('#lwMb')};
 const over=[...document.querySelectorAll('.lesson-words-sheet .lw-blue, .lesson-words-sheet .lw-mb, .lesson-words-sheet .lw-q>span')].filter(e=>{const b=e.getBoundingClientRect();return b.right>innerWidth+1||b.left<-1}).length;out.over=over;
 const qb=[...document.querySelector('.lw-blue .lw-q').children].map(e=>Math.round(e.getBoundingClientRect().width));out.qEq=Math.max(...qb)-Math.min(...qb)<=1;out.qH=Math.round(document.querySelector('.lw-blue .lw-q>span').getBoundingClientRect().height);
 const gl=document.querySelector('.lw-blue .lw-gl');out.glCol=gl&&getComputedStyle(gl).color!==getComputedStyle(document.querySelector('.lw-blue b')).color;
 document.querySelector('#lwMbMore').click();await w(80);out.menu=[...document.querySelectorAll('#lwMbMenu [data-mb]')].map(e=>e.dataset.mb).join(',');
 document.querySelector('#lwMbMenu [data-mb="3"]').click();await w(80);out.ask=!document.querySelector('#lwMbOk').hidden;out.untouched=Object.keys(D.words).length===0;
 document.querySelector('#lwMbOk .no').click();await w(80);out.cancel=document.querySelector('#lwMbOk').hidden&&Object.keys(D.words).length===0;
 document.querySelector('#lwMb [data-mb="1"]').click();await w(80);document.querySelector('#lwMbOk .yes').click();await w(400);
 const vs=Object.values(D.words);out.moved=vs.length;out.all1=vs.every(x=>x.s===1&&x.lv===1);out.after=q();
 document.querySelector('#undob button').click();await w(400);out.undone=Object.values(D.words).filter(x=>x.s===1).length===0;out.back=q();return out},[theme,lang]);
console.log(theme,lang,JSON.stringify(r));
assert(r.mb&&r.before>=5,'panel');assert(r.over===0,'taşma');assert(r.qEq&&r.qH>=32&&r.qH<=38,'düğmeler');assert(r.glCol,'anlam rengi');
assert(r.menu==='1,2,3,4,5,ign','menü '+r.menu);assert(r.ask&&r.untouched&&r.cancel,'önce sor');
assert(r.moved===r.before&&r.all1&&r.after===0,'toplu taşıma');assert(r.undone&&r.back===r.before,'geri al');
await p.screenshot({path:`/tmp/t/toplu1197-${theme}-${lang}.png`});await p.close()}
console.log('OK');await b.close()})();
