// v924: seviye düğmesine dokunduktan SONRA işaretlenen bayrak da dolgun renkli ve ortalı; en/de/ru, açık/koyu.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});let bad=0;
for(const L of['en','de','ru'])for(const T of['light','dark']){const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:412,height:915},deviceScaleFactor:2})).newPage(),E=[];p.on('pageerror',e=>E.push(e.message));await p.route(/translate|wiktionary|youtube|googleapis|accounts\.google/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const k=L+':tuch';await p.evaluate(([L,k,T])=>{document.documentElement.dataset.theme=T;setAppLang(L);D.words={[k]:{w:'Tuch',l:L,s:1,lv:3,tr:'bez / eşarp',en:'cloth / scarf',ex:'A Tuch one. / B Tuch two.',extr:'a / b',img:'a.png',imgs:['a.png','b.png'],gs:[0,1],sl:[3,3],aiSenses:[{tr:'bez',en:'cloth',ex:'A Tuch one.',extr:'a'},{tr:'eşarp',en:'scarf',ex:'B Tuch two.',extr:'b'}]}};card('Tuch','A Tuch one.',L)},[L,k,T]);await p.waitForTimeout(700);
 const click=s=>p.evaluate(s=>document.querySelector(s).click(),s);
 await click('#sh .slv button[data-i="0"][data-l="5"]');await p.waitForTimeout(400);
 for(const f of[1,2]){await click(`#sh .slv [data-i="0"][data-sf="${f}"]`);await p.waitForTimeout(150)}
 await p.waitForTimeout(400);
 const r=await p.evaluate(()=>({f:[1,2].map(f=>{const e=document.querySelector(`#sh .slv [data-i="0"][data-sf="${f}"]`),a=e.getBoundingClientRect(),i=e.querySelector('svg,.lx-fl').getBoundingClientRect(),c=getComputedStyle(e);return[c.backgroundColor,c.opacity,Math.abs(a.x+a.width/2-i.x-i.width/2)<1&&Math.abs(a.y+a.height/2-i.y-i.height/2)<1]}),lv:document.querySelector('#sh .slv button[data-i="0"][data-l="5"]').className,off:document.querySelectorAll('#sh .sfb:not(.on)').length,ov:document.documentElement.scrollWidth>innerWidth}));
 await p.evaluate(()=>document.querySelector('#sh .slv').scrollIntoView({block:'center'}));await p.screenshot({path:`/tmp/fv-${L}-${T}.png`});
 await click('#lxflags [data-f="1"]');await p.waitForTimeout(300);const w=await p.evaluate(()=>getComputedStyle(document.querySelector('#lxflags [data-f="1"]')).backgroundColor);await p.evaluate(()=>document.querySelector('#lxflags').scrollIntoView({block:'center'}));await p.screenshot({path:`/tmp/fw-${L}-${T}.png`});
 await click('#sh .slv [data-i="0"][data-sf="2"]');const u=await p.evaluate(()=>document.querySelector('#sh .slv [data-i="0"][data-sf="2"]').className);
 const ok=JSON.stringify(r.f)==='[["rgb(217, 45, 50)","1",true],["rgb(255, 196, 0)","1",true]]'&&/on l5/.test(r.lv)&&r.off===2&&!r.ov&&w==='rgb(217, 45, 50)'&&u==='sfb f2'&&!E.length;console.log((ok?'ok   ':'FAIL ')+L+' '+T+(ok?'':' '+JSON.stringify({r,w,u,E})));if(!ok)bad++;await p.context().close()}
console.log(bad?'FAIL':'PASS');await b.close();process.exit(bad?1:0)})();
