const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const o={};for(const s of['CHAPTER I.','I am here.','Then I went to Act IV: I left.','II.','I','Part III','So I think I know.','MIX it up']){const d=document.createElement('div');d.innerHTML=tokHtml(s,'en');o[s]=[[...d.querySelectorAll('.w')].map(x=>x.textContent).join('|'),[...d.querySelectorAll('.rn')].map(x=>x.textContent).join('|')]}
D.courses=[{id:'c',n:'A',l:'en'}];D.texts=[{id:'t',l:'en',c:'c',n:'Ch',t:'CHAPTER I. Then I left the house.'}];save();setAppLang('en');
o.blue=lessonBlueRows(D.texts[0]).map(r=>r.t).join('|');o.words=lxLessonWords(D.texts[0]).join('|');
const t2={id:'t2',l:'en',c:'c',n:'Ch2',t:'CHAPTER I. Then we left the house.'};D.texts.push(t2);o.blue2=lessonBlueRows(t2).map(r=>r.t).join('|');o.words2=lxLessonWords(t2).join('|');return o});
console.log(JSON.stringify(r));
assert.equal(r['CHAPTER I.'][0],'CHAPTER');assert.equal(r['CHAPTER I.'][1],'I');
assert.equal(r['I am here.'][0],'I|am|here');assert.equal(r['I am here.'][1],'');
assert.equal(r['Then I went to Act IV: I left.'][1],'IV');assert.ok(r['Then I went to Act IV: I left.'][0].split('|').filter(x=>x==='I').length===2);
assert.equal(r['II.'][1],'II');assert.equal(r['I'][1],'I');assert.equal(r['Part III'][1],'III');
assert.equal(r['So I think I know.'][1],'');assert.equal(r['MIX it up'][1],'');
// v805 (tek sayım kuralı): cümledeki "I" (ben) kelimedir, listede ve sayımda bir kez; Roma I ikisinde de yok
assert.equal(r.blue2,'CHAPTER|Then|we|left|the|house','listede Roma I yok');assert.equal(r.words2,'CHAPTER|Then|we|left|the|house','sayımda Roma I yok');
assert.equal(r.blue,'CHAPTER|Then|I|left|the|house','cümledeki I listede');assert.equal(r.words,'CHAPTER|Then|I|left|the|house','Roma I sayılmaz, ben sayılır');
await b.close();console.log('OK roman')})().catch(e=>{console.error(e);process.exit(1)});
// Özel ad: önerilen (pembe) → "Yok say" ile onaylanınca pembe kalkar
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const h=()=>{const d=document.createElement('div');d.innerHTML=tokHtml('Mrs. Rachel Lynde is here','en');return[...d.querySelectorAll('.w')].filter(x=>/Rachel|Lynde/.test(x.textContent)).map(x=>x.className)};const a=h();D.words['en:rachel']={w:'rachel',s:3};const c=h();return{a,c}});
assert.ok(r.a.every(x=>x.includes('sa')),'önce pembe '+r.a);assert.ok(r.c[0]&&!r.c[0].includes('sa')&&r.c[0].includes('s3'),'Rachel onaylanınca pembe değil '+r.c);assert.ok(r.c[1].includes('sa'),'Lynde hâlâ önerilen');
await b.close();console.log('OK pn-confirm')})().catch(e=>{console.error(e);process.exit(1)});
