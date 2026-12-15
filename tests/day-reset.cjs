const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const now=Date.now();D.conf=JSON.parse(JSON.stringify(DEF_CONF));D.conf.new.perDay=10;delete D.conf.rst471;
 const dk=new Date(dayStart()).toDateString();delete D.conf.rst471;D.day={k:dk,n:10,r:50,nl:{en:10,de:4}};D.revlog=[{t:now,k:'en:a',e:3}];
 D.words={'en:a':{w:'a',l:'en',s:1,lv:2,tr:'x',hint:'h',ex:'e',deck:'D',addAt:now,sc:{t:2,ivl:30,due:now+9e8,fac:2500,reps:5,lapses:1}}};
 D.conf.rev.perDay=1200;delete D.conf.rv200;const c=conf(),t=today();const o={rev:c.rev.perDay,per:c.new.perDay,n:t.n,r:t.r,nl:JSON.stringify(t.nl),log:D.revlog.length,reps:D.words['en:a'].sc.reps,ivl:D.words['en:a'].sc.ivl};
 t.n=3;const c2=conf();o.again=conf().rst471===1&&today().n===3;return o});
console.log(JSON.stringify(r));
assert.ok(r.rev===200,'günlük tekrar 200 olmalı');assert.ok(r.per===20&&r.n===0&&r.r===0&&r.nl==='{}','sayaçlar sıfırlanmalı');
assert.ok(r.log===1&&r.reps===5&&r.ivl===30,'geçmiş ve ilerleme korunmalı');
assert.ok(r.again,'tek seferlik olmalı');
console.log('OK day-reset');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
