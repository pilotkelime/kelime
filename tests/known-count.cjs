// "Bilinen" sayısı yalnız bildim denen kökleri sayar (biçimi/anlam kartı biliniyor ama kökü öğreniliyor olan sayılmaz); dokununca sözlük yalnız bilinenlerle açılır
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{D.lang='en';D.words={'en:cat':{w:'cat',l:'en',s:2,tr:'kedi'},'en:dog':{w:'dog',l:'en',s:1,lv:3,tr:'köpek'},'en:dogs':{w:'dogs',l:'en',s:2,of:'en:dog',tr:'köpekler'},'en:white':{w:'white',l:'en',s:1,lv:4,tr:'a / b'},'en:white#2':{w:'white',l:'en',s:2,of:'en:white',sn:2,tr:'b'},'en:sun':{w:'sun',l:'en',s:2,tr:'güneş'},'en:suns':{w:'suns',l:'en',s:2,of:'en:sun',tr:'güneşler'}};DV++;
 const n=knownRoots('en');tab='lib';libView='home';draw();await new Promise(r=>setTimeout(r,300));const btn=[...document.querySelectorAll('.lx-hero-stat')].find(b=>/Bilinen/.test(b.textContent));const shown=btn&&btn.querySelector('b').textContent;btn.click();await new Promise(r=>setTimeout(r,500));
 const rows=[...document.querySelectorAll('#dlist [data-k], #dlist .drow, #dlist li')].map(e=>e.dataset.k||e.textContent.trim().slice(0,20));return{n,shown,tab,lv:D.df&&D.df.lv,rows}});
console.log(JSON.stringify(r));
chk('bilinen = cat + sun (2)',r.n===2&&r.shown==='2');
chk('dokununca sözlük bilinen süzgeciyle',r.tab==='dict'&&r.lv==='k');
console.log(ok?'OK known-count':'FAIL');await b.close();process.exit(ok?0:1)})();
