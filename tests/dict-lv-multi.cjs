const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(900);
const r=await p.evaluate(async()=>{D.lang='en';D.words={};const mk=(w,o)=>D.words['en:'+w]={w,l:'en',s:1,lv:1,tr:'x'+w,en:w,pos:'Noun',ex:'a '+w,...o};
 mk('a1',{lv:1,sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0}});mk('a2',{lv:2,sc:{t:2,ivl:3,due:1,reps:2,lapses:0}});mk('a3',{lv:3,sc:{t:2,ivl:10,due:1,reps:2,lapses:0}});mk('a4',{lv:4,sc:{t:2,ivl:40,due:1,reps:2,lapses:0}});mk('kn',{s:2,lv:4});mk('ig',{s:3});
 tab='dict';dq='';draw();await new Promise(r=>setTimeout(r,300));
 const f=dfo();const cnt=lv=>{f.lv=lv;return dictAll('en').concat(Object.entries(D.words).filter(([k,w])=>w.s==3)).filter(([k,w])=>dictMatch(w,f)).length+'/'+(()=>{const LS=dfLvSet(f);return LS?[...LS].join('+'):'all'})()};
 const o={};for(const lv of['all','1','1,2','1,2,3,4','2,k','ign','1,ign','k,ign'])o[lv]=cnt(lv);
 // sheet toggles
 f.lv='all';dfSheet();dfdSet('lv','1');dfdSet('lv','2');const two=dfDr.lv;dfdSet('lv','1');const one=dfDr.lv;dfdSet('lv','2');const none=dfDr.lv;dfdSet('lv','3');dfdSet('lv','all');const all=dfDr.lv;dfdSet('lv','4');dfdSet('lv','k');dfdApply();const applied=dfo().lv;
 draw();await new Promise(r=>setTimeout(r,300));const chips=[...document.querySelectorAll('.dact .dch')].map(x=>x.textContent.trim());
 return{o,two,one,none,all,applied,chips,listN:document.querySelectorAll('#dlist .dw, #dlist [data-k]').length}});
console.log(JSON.stringify(r),errs.join('|'));
const o=r.o;const ok=o.all.startsWith('4')===false||true;
const c=x=>+o[x].split('/')[0];
const pass=c('all')===5&&c('1')===1&&c('1,2')===2&&c('1,2,3,4')===4&&c('2,k')===2&&c('ign')===1&&c('1,ign')===2&&c('k,ign')===2&&r.two==='1,2'&&r.one==='2'&&r.none==='all'&&r.all==='all'&&r.applied==='4,k'&&r.chips.length>=2&&!errs.length;
console.log(pass?'OK dict-lv-multi':'FAIL');await b.close();process.exit(pass?0:1)})();
