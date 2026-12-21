// v686: dictionary "Çalış" button studies the filtered words; can be switched off (D.dictStudyBtn); course lesson card has the LingQ layout with one ⋯ menu.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));D.lang='en';D.words={};['apple|elma',"bland|yavan",'cat|kedi','dog|köpek','eagle|kartal'].forEach((x,i)=>{const[w,tr]=x.split('|');D.words['en:'+w]={w,l:'en',tr,s:1,lv:1,due:Date.now(),addAt:Date.now()-i}});D.words['de:hund']={w:'Hund',l:'de',tr:'köpek',s:1,lv:1};
 D.courses=[{id:'c1',l:'en',n:'K'}];D.texts=[{id:'t1',l:'en',c:'c1',n:'Lesson one',t:'The cat saw a dog and an apple. '.repeat(30),au:'x.mp3',dur:391,tg:['BBC','6min']},{id:'t2',l:'en',c:'c1',n:'Two',t:'An eagle.'}];delete D.dictStudyBtn;save();
 const out={};tab='dict';dq='';draw();await W(150);const btn=document.getElementById('dstudy');out.shown=!!btn&&!btn.hidden;out.n=document.getElementById('dstudyn').textContent;
 const r1=btn.getBoundingClientRect(),nav=document.getElementById('nav').getBoundingClientRect();out.aboveNav=r1.bottom<=nav.top+1&&r1.height>=44;
 dq='a';dictList();await W(50);out.nq=document.getElementById('dstudyn').textContent;
 btn.click();await W(200);out.tab=tab;out.pool=pool0().map(w=>w.w).sort().join(',');out.title=document.querySelector('.study-back').title;
 document.querySelector('.study-back').click();await W(200);out.back=tab;out.cleared=!lessonWordStudy;
 D.dictStudyBtn=false;dq='';draw();await W(150);out.off=document.getElementById('dstudy').hidden;delete D.dictStudyBtn;
 D.curCourse='c1';tab='course';draw();await W(150);const c=document.querySelector('.lgrid .lrow2.lx-lc');out.card=!!c;out.nums=c?[...c.querySelectorAll('.lth .lnum i')].length:0;out.dur=c?c.textContent.includes('6:31'):0;out.more=c?c.querySelectorAll('.lbt button').length:0;out.w=document.documentElement.scrollWidth;
 c.querySelector('.lx-lc-more').click();await W(100);const m=document.querySelector('#sh2 .msh');out.menu=m?[...m.querySelectorAll('button')].map(x=>x.textContent.trim()).join('|'):'';out.stay=tab;document.getElementById('sh2')?.remove();
 return out});
console.log(JSON.stringify(r),errs);
assert(r.shown&&r.n==='5'&&r.aboveNav,'button');assert(r.nq==='4'&&r.tab==='study'&&r.pool==='apple,bland,cat,eagle'&&r.title==='Sözlüğe dön','scope');assert(r.back==='dict'&&r.cleared&&r.off,'back/off');
assert(r.card&&r.nums===3&&r.dur&&r.more===1&&r.w===390&&r.stay==='course'&&/Playlist/.test(r.menu)&&/Etiketler/.test(r.menu)&&/Dersi sil/.test(r.menu)&&/taşı/.test(r.menu),'card');errs.splice(0,errs.length,...errs.filter(e=>!/serviceWorker/.test(e)));assert(!errs.length,errs.join());console.log('OK');await b.close()})();
