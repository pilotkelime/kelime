const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{D.lang='en';conf().lapse.leechAction=0;D.words={};for(const n of['a','b']){D.words['en:'+n]={w:n,l:'en',s:1,lv:1,tr:'x',hint:'h',ex:'e',deck:'D',addAt:Date.now()}}
 const out={};
 rv={k:'en:a',ans:true,shown:Date.now(),undo:null};
 for(let i=0;i<40;i++){const w=D.words['en:a'];w.sc=w.sc||sc(w);rv.k='en:a';rv.ans=true;answer(i%7==6?1:4);}
 const a=D.words['en:a'];out.a={s:a.s,susp:!!a.susp,lv:a.lv};
 for(let i=0;i<12;i++){rv.k='en:a';rv.ans=true;answer(1)}
 out.a2={s:a.s,susp:!!a.susp,lv:a.lv};
 rv.k='en:b';rv.ans=true;answer(5);const c=D.words['en:b'];out.b={s:c.s,susp:!!c.susp};return out});
console.log(JSON.stringify(r));
assert.ok(r.a.s===1&&!r.a.susp&&r.a.lv<=4,'otomatik bitmemeli '+JSON.stringify(r.a));
assert.ok(r.a2.s===1&&!r.a2.susp,'sülük otomatik askıya almamalı '+JSON.stringify(r.a2));
assert.ok(r.b.s===2&&r.b.susp,'Biliyorum askıya almalı');
console.log('OK no-auto-finish');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
