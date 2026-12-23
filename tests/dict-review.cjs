const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.lang='en';['house','apple','tree'].forEach((w,i)=>{D.words['en:'+w]={w,l:'en',s:1,lv:1,tr:['ev','elma','ağaç'][i],due:Date.now()-1000,addAt:Date.now()}});save();setAppLang('en')});
await p.evaluate(()=>go('dict'));await p.waitForTimeout(800);
// 1) rozet -> seçici -> seviye 3
assert.ok(!(await p.evaluate(()=>document.querySelector('#v').textContent.includes('🔊'))),'eski ses emojisi kalmamalı');
await p.click('.drow[data-k="en:house"] .lvc');await p.waitForSelector('.lx-lvbox');await p.waitForTimeout(320);
await p.click('.lxl[data-l="3"]');await p.waitForTimeout(200);
assert.equal(await p.evaluate(()=>D.words['en:house'].lv),3);
assert.equal(await p.evaluate(()=>document.querySelector('.drow[data-k="en:house"] .lvc').textContent.trim()),'3');
// bilinen
await p.click('.drow[data-k="en:apple"] .lvc');await p.waitForTimeout(320);await p.click('.lxl[data-l="5"]');await p.waitForTimeout(200);
assert.equal(await p.evaluate(()=>D.words['en:apple'].s),2);
// yok say
await p.click('.drow[data-k="en:tree"] .lvc');await p.waitForTimeout(320);await p.click('.lxl[data-l="0"]');await p.waitForTimeout(200);
assert.equal(await p.evaluate(()=>D.words['en:tree'].s),3);
await p.screenshot({path:'/tmp/t/d1.png'});
// 2) Tekrar: 5 buton, 5. = bilinen, revlog 1-4
await p.evaluate(()=>{D.words['en:apple'].s=1;D.words['en:tree'].s=1;D.words['en:house'].due=Date.now()-1000;save()});
await p.evaluate(()=>(window._adIn=true,go('rev')));await p.waitForTimeout(600);
await p.evaluate(()=>{const r=[...document.querySelectorAll('#v button,#v .drow,#v [onclick]')].find(e=>/en/i.test(e.getAttribute('onclick')||'')&&/rev|revStart|study/.test(e.getAttribute('onclick')||''));if(r)r.click()});
await p.waitForTimeout(600);
const started=await p.evaluate(()=>!!document.querySelector('.rev'));
if(!started){await p.evaluate(()=>{const k=Object.keys(D.words).find(k=>k.startsWith('en:')&&D.words[k].s==1);revOne(k)});await p.waitForTimeout(500)}
await p.evaluate(()=>{rv.ans=true;revShow()});await p.waitForTimeout(500);
assert.equal(await p.locator('.rbot button').count(),5);
await p.screenshot({path:'/tmp/t/d2.png'});
const key=await p.evaluate(()=>rv.k);
await p.click('.rbot .a5');await p.waitForTimeout(400);
assert.equal(await p.evaluate(k=>D.words[k].s,key),2,'Biliyorum -> bilinen');
const last=await p.evaluate(()=>D.revlog[D.revlog.length-1]);
assert.ok(last.e>=1&&last.e<=4&&last.kn===1,'revlog ease 1-4 kalmalı: '+JSON.stringify(last));
assert.deepEqual(errs.filter(e=>!/serviceWorker|sql|JSZip/i.test(e)),[]);
console.log('dict-review OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
