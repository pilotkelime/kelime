// v393: yazım hatası yakalama (wasthe -> was the) + hızlı kelime altı anlam düğmesi
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:400,height:850},deviceScaleFactor:2})).newPage();let err=[];p.on('pageerror',e=>err.push(e.message));
await p.route(/translate|wiktionary|youtube|googleapis/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
await p.evaluate(()=>{D.lang='en';D.vtr=false;D.readerPrefs={gloss:'off'};
 for(const w of['was','the','high-profile','case','there'])D.words['en:'+w]={w,l:'en',s:2,tr:'x'};
 D.texts=[{id:'r1',l:'en',n:'BBC News',t:'There wasthe high-profile case of Gisele Pelicot in France. Wasthe case big?',trs:null}];cur=0;mode='read';tab='lesson';draw()});
await p.waitForTimeout(800);
await p.screenshot({path:'/tmp/t/head.png',clip:{x:0,y:0,width:400,height:220}});
const pill=await p.evaluate(()=>[...document.querySelectorAll('.lx-gl-pill')].map(b=>b.dataset.gl));
// kılavuz O10: ilk dokunuş küçük pencere (kelime eklenmez), ikinci dokunuş kelime kartı; düzeltme düğmesi kartta
const tapW=()=>p.evaluate(()=>{[...document.querySelectorAll('#txt .w')].find(e=>e.textContent==='wasthe').click()});await tapW();await p.waitForSelector('#lxpk',{timeout:4000});const early=await p.evaluate(()=>!!D.words['en:wasthe']);await tapW();await p.waitForSelector('#sh .lqw',{timeout:4000});
const hasB=await p.evaluate(()=>({b:(document.querySelector('#typob')||{}).dataset&&document.querySelector('#typob').dataset.fix,l:!!document.querySelector('#typol')}));
await p.screenshot({path:'/tmp/t/typo.png',clip:{x:0,y:0,width:400,height:500}});
await p.click('#typob');await p.waitForTimeout(600);
const after=await p.evaluate(()=>({t:D.texts[0].t,open:!!document.querySelector('#sh .lqw')}));
// gloss cycle
await p.evaluate(()=>lxGlossCycle());const g1=await p.evaluate(()=>readerPrefs().gloss);await p.evaluate(()=>lxGlossCycle());const g2=await p.evaluate(()=>readerPrefs().gloss);await p.evaluate(()=>lxGlossCycle());const g3=await p.evaluate(()=>readerPrefs().gloss);await p.evaluate(()=>lxGlossCycle());const g4=await p.evaluate(()=>readerPrefs().gloss);const menuOpen=await p.evaluate(()=>!!document.querySelector('#sh2'));
console.log(JSON.stringify({pill,hasB,early,after,g:[g1,g2,g3,g4],menuOpen}),err.join('|'));
const ok=pill.length>=1&&!early&&hasB.b==='was the'&&hasB.l&&after.t.startsWith('There was the high')&&/Was the case/.test(after.t)&&!after.open&&g1==='learn'&&g2==='blue'&&g3==='all'&&g4==='off'&&!menuOpen&&!err.length;console.log(ok?'PASS':'FAIL');await b.close();process.exit(ok?0:1)})();
