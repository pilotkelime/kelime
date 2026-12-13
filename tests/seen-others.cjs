// v315: word card lists the sentence from other lessons too (not only tapped ones) and shortens long sentences.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(()=>{D.lang='en';D.courses=[{id:'c1',l:'en',n:'K'}];const long='It was played between the defending champion, Gukesh Dommaraju, and the challenger, Javokhir Sindarov, the winner of the Candidates Tournament 2026 held in a faraway city.';
 D.texts=[{id:'t1',l:'en',c:'c1',n:'Chess',t:long+' Second one.'},{id:'t2',l:'en',c:'c1',n:'Boxing',t:'The young challenger beat the champion in the final round. Other.'},{id:'t3',l:'en',c:'c1',n:'Video',t:'No match here.\nA new challenger appeared.',cues:[{a:0,b:2,t:'No match here.'},{a:12.5,b:15,t:'A new challenger appeared.',tr:'Yeni rakip'}],yt:'https://youtu.be/aaaaaaaaaaa'},{id:'t4',l:'de',c:'c1',n:'Deutsch',t:'challenger auch hier.'}];cur=0;tab='lesson';
 const w={seen:[{id:'t1',n:'Chess',s:long,pg:0}]};const h=seenHtml(w,null,'challenger');const d=document.createElement('div');d.innerHTML=h;
 return{rows:d.querySelectorAll('.seenr').length,names:[...d.querySelectorAll('.seenm small')].map(x=>x.textContent.trim()),first:d.querySelector('.seens').textContent,tr:!!d.querySelector('.seentr'),vid:/playFrom\('t3',12.5/.test(h),de:/Deutsch/.test(h)}});
console.log(JSON.stringify(r));
assert(r.rows===3&&r.first.length<=125&&/challenger/.test(r.first)&&/^…|…$/.test(r.first)&&r.tr&&r.vid&&!r.de,JSON.stringify(r));console.log('OK');await b.close()})();
