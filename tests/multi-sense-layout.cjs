// Çok anlamlı kart (gerçek kartlar: kickoff 2 anlam, intimate 3 anlam): resimler yan yana numaralı, her resmin altında kendi cümlesi; alt alta büyük resim ve ayrı cümle bloğu yok
const {chromium}=require(process.env.PLAYWRIGHT_PATH);const S=require('./fixtures/multi-sense.json');(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
for(const [k,n] of [['en:kickoff',2],['en:intimate',3]])for(const ans of [false,true]){
 const html=await p.evaluate(async([S,k,ans])=>{D.models=S.models;D.words={...S.words};return await cardHtml(D.words[k],ans,false,true)},[S,k,ans]);
 await p.setContent('<iframe id=f sandbox="allow-scripts" style="width:390px;height:780px;border:0"></iframe>');await p.evaluate(h=>{document.getElementById('f').srcdoc=h},html);await p.waitForTimeout(900);
 const fr=p.frames().find(x=>x!==p.mainFrame());const r=await fr.evaluate(()=>({pr:document.querySelectorAll('.pp .pr').length,caps:document.querySelectorAll('.pp .pr .vs-cap').length,sent:[...document.querySelectorAll('.sent')].filter(s=>s.textContent.trim()).length,tops:[...document.querySelectorAll('.pp .pr img')].map(i=>Math.round(i.getBoundingClientRect().top))}));
 console.log(k,ans?'arka':'ön',JSON.stringify(r));
 chk(k+(ans?' arka':' ön')+': '+n+' numaralı resim, her birinde cümle',r.pr===n&&r.caps===n&&r.sent===0);
 chk(k+(ans?' arka':' ön')+': ilk iki resim yan yana',r.tops.length>=2&&Math.abs(r.tops[0]-r.tops[1])<4);
 const fl=await fr.$$('.pp .lxflag');chk(k+': her cümlede dil bayrağı, çeviri gizli',fl.length===n&&await fr.evaluate(()=>[...document.querySelectorAll('.pp .lxtr')].every(t=>getComputedStyle(t).display==='none')));
 if(ans){await fl[1].click();await p.waitForTimeout(250);chk(k+': 2. bayrağa dokununca yalnız 2. çeviri açılır',await fr.evaluate(()=>[...document.querySelectorAll('.pp .lxtr')].map(t=>getComputedStyle(t).display).join()==='none,block'+(document.querySelectorAll('.pp .lxtr').length>2?',none':'')))}
 if(k==='en:kickoff'&&ans)await p.screenshot({path:'/tmp/kick.png'})}
chk('hata yok',!errs.filter(e=>!/serviceWorker/.test(e)).length);console.log(ok?'OK multi-sense-layout':'FAIL');await b.close();process.exit(ok?0:1)})();
