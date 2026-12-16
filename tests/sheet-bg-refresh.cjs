const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{const base={l:'en',s:1,lv:1,deck:'D',addAt:Date.now(),sc:{t:0}};
 D.courses=[{id:'c',n:'K',l:'en'}];D.words={'en:well':{...base,w:'well',tr:'kuyu / iyi, güzel',en:'well / good',sl:{0:1,1:1}}};
 D.texts=[{id:'t',l:'en',c:'c',n:'V',t:'He plays well.',trs:{0:'İyi oynuyor.'},showTr:true,si:0}];save();setAppLang('en');cur=0;mode='sent';tab='lesson';draw();await new Promise(r=>setTimeout(r,600));
 const o={};const rows=()=>[...document.querySelectorAll('#p .vswr')].map(x=>x.dataset.t);o.before=rows();
 window._sn={k:'en:well',ok:'en:well',ctxI:1,ctxTr:'İyi oynuyor.',l:'en'};
 const sh=document.getElementById('sh')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'sh'}));
 sh.innerHTML='<div class="slv"><button data-i="1" data-l="5">5</button></div><div class="lvl"></div>';bindSl();sh.querySelector('.slv button[data-l]').click();
 await new Promise(r=>setTimeout(r,300));o.after=rows();o.sl=JSON.stringify(D.words['en:well'].sl);return o});
console.log(JSON.stringify(r));
assert.ok(r.before.includes('well'),'başta kelime satırı var');
assert.ok(!r.after.includes('well'),'anlam ✓ olunca cümle altındaki liste hemen güncellenir');
assert.deepEqual(errs,[]);console.log('OK sheet-bg-refresh');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
