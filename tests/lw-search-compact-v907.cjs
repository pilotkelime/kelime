// v907: ders kelimeleri penceresinde arama boştayken tek satır; kapsam seçimi yazınca çıkar, silinince kaybolur. Açık/koyu, üç dil.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let bad=0;
for(const L of['en','de','ru']){const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:412,height:883},deviceScaleFactor:2})).newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.route(/translate|wiktionary|youtube|googleapis|accounts\.google/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 await p.evaluate(L=>{if(L==='de')document.documentElement.dataset.theme='dark';D.lang=L;const w={en:'river',de:'fluss',ru:'река'}[L];D.words={[L+':'+w]:{w,l:L,s:1,lv:1,tr:'nehir'}};D.courses=[{id:'c',l:L,n:'Kurs'}];D.texts=[0,1].map(i=>({id:'x'+i,l:L,c:'c',n:'Ders '+i,t:w+' aa bb.',trs:null}));cur=0;tab='lesson';mode='scroll';draw();window.lwFilter='all';lessonWordsPanel()},L);await p.waitForTimeout(600);
 const st=()=>p.evaluate(()=>{const v=s=>{const e=document.querySelector(s);return!!e&&e.getClientRects().length>0};return{h:document.querySelector('.lw-box').getBoundingClientRect().height,sc:v('.lw-scope'),wh:v('.lw-where'),ch:v('.lw-filters'),ov:document.documentElement.scrollWidth>innerWidth}});
 const a=await st();await p.screenshot({path:`/tmp/lwc-${L}.png`});const q={en:'river',de:'fluss',ru:'река'}[L];await p.fill('.lw-sr input',q);await p.waitForTimeout(400);const c=await st();await p.screenshot({path:`/tmp/lwc2-${L}.png`});
 await p.click('[data-sc="kurs"]');await p.waitForTimeout(300);const hits=await p.evaluate(()=>document.querySelectorAll('.lw-res .lw-fres').length);await p.fill('.lw-sr input','');await p.waitForTimeout(300);const d=await st();
 const ok=a.h<=66&&!a.sc&&!a.wh&&a.ch&&c.sc&&c.wh&&!c.ch&&hits===2&&d.h<=66&&!d.sc&&d.ch&&!a.ov&&!c.ov&&!err.length;console.log((ok?'ok   ':'FAIL ')+L+(ok?'':JSON.stringify({a,c,hits,d,err})));if(!ok)bad++}
console.log(bad?'FAIL':'PASS');await b.close();process.exit(bad?1:0)})();
