// v322: home always shows "Kaldığın yerden devam et" (if any lesson exists), "Son çalıştıkların", "Son eklenen dersler"; no sync nag.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(()=>{D.lang='en';D.words={};D.courses=[{id:'c1',l:'en',n:'K'},{id:'c2',l:'de',n:'D'}];
 const mk=(id,n,l,c,x)=>Object.assign({id,l,c,n,t:'Hello world. This is lesson '+n+'.'},x||{});
 D.texts=[mk('a','A1','en','c1',{done:true}),mk('b','B2','en','c1'),mk('c','C3','en','c1',{done:true}),mk('d','D4','de','c2')];
 const heads=()=>[...document.querySelectorAll('.sec h3')].map(h=>h.textContent.trim());const show=()=>{save();tab='lib';libView='home';draw();return{h:heads(),cont:(document.querySelector('.hcont b')||{}).textContent}};
 const out={};
 D.last=null;D.recent=[];out.none=show();                       // no history -> still shows something
 D.last='d';D.recent=['d'];out.otherLang=show();               // last lesson in another language
 D.last='c';D.recent=['c'];out.doneNoNext=show();                // done, next undone exists in course -> b
 D.texts.find(t=>t.id==='b').done=true;out.allDone=show();       // everything done -> still shows the last one
 D.texts.find(t=>t.id==='b').done=false;openL(0);out.afterOpen={recent:D.recent.slice(0,2),last:D.last};
 openL(1);D.texts[1].done=false;tab='lib';libView='home';draw();out.worked=heads();out.nag=document.querySelector('.nag')?1:0;libView='courses';draw();const c=!!document.querySelector('.lib-seg');libView='recent';draw();const rc=libF.show==='l'&&D.libSort==='recent'&&!!document.querySelector('.lgrid .lrow2');out.lib={courses:c,recent:rc};libShow('c');D.libSort='smart';libView='home';return out});
console.log(JSON.stringify(r));
for(const k of ['none','otherLang','doneNoNext','allDone'])assert(r[k].h.includes('Çalışmaya devam et'),k);
/* v1099 (L40): biten ders açıldıysa o başta kalır, sıradaki yanında */assert(r.doneNoNext.cont==='C3'&&r.otherLang.cont!=='D4','continue target');assert(r.afterOpen.recent[0]==='a'||r.afterOpen.recent[0]==='b','touch');
/* v688: 'Son çalıştıkların' ana sayfada 'Çalışmaya devam et' sırasına katıldı */assert(r.worked.includes('Çalışmaya devam et')&&r.worked.includes('Son eklenen dersler'),JSON.stringify(r.worked));assert(r.nag===0);assert(r.lib&&r.lib.courses&&r.lib.recent,'library shelves '+JSON.stringify(r.lib));console.log('OK');await b.close()})();
