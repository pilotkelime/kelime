const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:400,height:850}})).newPage();let err=[];p.on('pageerror',e=>err.push(e.message));
await p.route('**/translate.googleapis.com/**',r=>r.abort());await p.route('**/wiktionary.org/**',r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
await p.evaluate(()=>{D.lang='en';D.vtr=true;D.readerPrefs={gloss:'learn'};
 D.words['en:tablet']={w:'tablet',l:'en',s:1,lv:2,tr:'tablet, hap / (taş) levha'};
 D.texts=[{id:'r1',l:'en',n:'T',t:'The scientist found an ancient tablet in the cave. He swallowed a tablet with water.',trs:null}];cur=0;mode='read';tab='lesson';
 // sentence translations
 window.lessonTranslation=(x,gi)=>['Bilim insanı mağarada antik bir levha buldu.','O, suyla bir hap yuttu.'][gi]||'';draw()});
await p.waitForTimeout(900);
const g=await p.evaluate(()=>[...document.querySelectorAll('#txt .w.hasgl')].map(e=>e.dataset.gl+'|'+e.textContent));
await p.evaluate(()=>{const s=document.querySelector('#txt .w.hasgl');s.click();s.click()});await p.waitForSelector('#sh .lqw',{timeout:4000});
const cw=await p.evaluate(()=>document.querySelector('#sh .lqw').textContent);
console.log(JSON.stringify({g,cw}),err.join('|'));
const ok=g.length===2&&g[0].startsWith('levha|tablet')&&g[1].startsWith('hap|tablet')&&cw==='tablet'&&!err.length;console.log(ok?'PASS':'FAIL');await b.close();process.exit(ok?0:1)})();
