// Ders bitişi: üstte kurs düğmesi, "Dersi tekrar dinle/oku" ve "Kursu gözden geçir" (dinleme sayfası + okuma bitişi).
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{D.lang='de';D.courses=[{id:'c1',l:'de',n:'Mein Kurs'}];
 D.texts=[0,1,2].map(i=>({id:'t'+i,l:'de',c:'c1',n:'Lektion '+i,t:'Das ist Satz eins. Und Satz zwei.',au:'https://x.test/a'+i+'.mp3',cues:[{a:0,b:2,t:'Das ist Satz eins.'},{a:2,b:4,t:'Und Satz zwei.'}],so:i}));save();
 cur=0;tab='vlesson';const o={};
 vlFinish();const sh=document.getElementById('sh2');o.sheet=!!sh;const txt=sh?sh.innerText:'';o.chip=/Mein Kurs/.test(txt)&&/Kursa git/.test(txt);o.replayBtn=/Dersi tekrar dinle/.test(txt);o.reviewBtn=/Kursu gözden geçir/.test(txt);o.next=/Sonraki derse geç/.test(txt)&&/Sıradaki:/.test(txt);/* v732: next-lesson button text */
 const first=sh.querySelector('.vl-finish-course');const idx=[...sh.children].findIndex(e=>e.contains(first));o.chipFirst=idx<=1;
 const _o=window.openL;window.openL=function(i){o.carry=JSON.stringify(vlCarry);return _o.apply(this,arguments)};vlReplay();window.openL=_o;o.re=window._vlRe;o.sheetGone=!document.getElementById('sh2');o.tab=tab;await new Promise(r=>setTimeout(r,500));
 try{vlStop()}catch(e){}
 cur=1;tab='lesson';draw();await new Promise(r=>setTimeout(r,300));lessonDone(3);const ph=document.getElementById('p').innerText;o.read={chip:/Mein Kurs/.test(ph)&&/Kursa git/.test(ph),replay:/Dersi tekrar oku/.test(ph),review:/Kursu gözden geçir/.test(ph)};
 D.texts[1].pg=5;D.texts[1].si=4;lessonReplay();o.pg=[D.texts[1].pg,D.texts[1].si];
 return o});
assert(r.sheet&&r.chip&&r.replayBtn&&r.reviewBtn&&r.next&&r.chipFirst,JSON.stringify(r));
assert.strictEqual(JSON.parse(r.carry).time,0,r.carry);assert(r.re&&r.sheetGone&&r.tab==='vlesson',JSON.stringify(r));
assert(r.read.chip&&r.read.replay&&r.read.review,JSON.stringify(r));assert.deepStrictEqual(r.pg,[0,0]);
console.log('OK',JSON.stringify(r).slice(0,300),er.filter(e=>!/serviceWorker/.test(e)));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
