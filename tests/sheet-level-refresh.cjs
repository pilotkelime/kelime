const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{const base={l:'en',s:1,lv:1,deck:'D',addAt:Date.now(),sc:{t:0}};const o={};
 D.courses=[{id:'c',n:'K',l:'en'}];D.words={'en:plays':{...base,w:'plays',tr:'oynar',en:'plays'},'en:well':{...base,w:'well',tr:'kuyu / iyi, güzel',en:'well / good',sl:{0:1,1:1}},'en:today':{...base,w:'today',tr:'bugün',en:'today'}};
 D.texts=[{id:'t',l:'en',c:'c',n:'V',t:'He plays well today.',trs:{0:'Bugün iyi oynuyor.'},showTr:true,si:0}];save();setAppLang('en');cur=0;mode='sent';tab='lesson';draw();await new Promise(r=>setTimeout(r,600));
 const lv=t=>{const r=[...document.querySelectorAll('#p .vswr')].find(x=>x.dataset.t===t);return r?(r.querySelector('.lvc')||{}).innerText:null};
 o.before=lv('plays');
 card('plays','He plays well today.','en');await new Promise(r=>setTimeout(r,400));
 const bt=document.querySelector('#sh .lvl button[data-l="3"]');o.hasBtn=!!bt;bt&&bt.click();
 await new Promise(r=>setTimeout(r,60));o.after=lv('plays');o.dv=D.words['en:plays'].lv;
 document.getElementById('sh').innerHTML='';const wl=()=>{const r=[...document.querySelectorAll('#p .vswr')].find(x=>x.dataset.t==='well');return r?(r.querySelector('.lvc')||{}).innerText:null};o.w0=wl();
 window._sn={k:'en:well',ok:'en:well',ctxI:1,ctxTr:'Bugün iyi oynuyor.',l:'en'};const sh=document.getElementById('sh');sh.innerHTML='<div class="slv"><button data-i="1" data-l="4">4</button></div><div class="lvl"></div>';bindSl();sh.querySelector('.slv button[data-l]').click();await new Promise(r=>setTimeout(r,100));o.w1=wl();o.wlv=D.words['en:well'].lv;return o});
console.log(JSON.stringify(r));
assert.equal(r.w0,'1');assert.equal(r.w1,'4','çok anlamlı kelimede cümledeki anlamın seviyesi satırda hemen görünür');assert.equal(r.wlv,1,'kelime seviyesi (en düşük) değişmez');assert.ok(r.hasBtn,'sheet seviye düğmesi');assert.equal(r.after,'3','cümle altındaki liste hemen 3 gösterir');
assert.deepEqual(errs,[]);console.log('OK sheet-level-refresh');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
