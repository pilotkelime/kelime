const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{D.lang='en';conf().senseCards=true;
 const base={l:'en',s:1,lv:1,deck:'D',sc:{t:0},addAt:Date.now()};
 D.words={'en:labor':{...base,w:'labor',tr:'zor / çalışmak / işçilik / doğum',en:'a / b / c / d',img:'https://x.test/1.png',imgs:['https://x.test/1.png','https://x.test/2.png'],spl:2},
  'en:labor#1':{...base,w:'labor',tr:'zor',of:'en:labor',sn:1,img:'https://x.test/1.png',imgs:['https://x.test/1.png']},
  'en:labor#2':{...base,w:'labor',tr:'çalışmak',of:'en:labor',sn:2,img:'https://x.test/2.png',imgs:['https://x.test/2.png']}};DV++;
 const n=senseSyncLazy();const W=D.words;
 return{n,keys:Object.keys(W).sort(),i3:W['en:labor#3']&&W['en:labor#3'].img,i4:W['en:labor#4']&&W['en:labor#4'].img,
  r3:rowHtml('en:labor#3',W['en:labor#3']),rp:rowHtml('en:labor',W['en:labor'])}});
console.log(JSON.stringify({n:r.n,keys:r.keys,i3:r.i3,i4:r.i4}));
assert.equal(r.n,2);assert.equal(r.keys.length,5);assert.ok(!r.i3&&!r.i4,'resmi olmayan anlam boş kalmalı');
assert.ok(!/class="th"/.test(r.r3),'çocuk satırı ana kelimenin resmini ödünç almamalı');assert.ok(/3\. anlam/.test(r.r3));
assert.ok(/zor \/ çalışmak \/ işçilik \/ doğum/.test(r.rp),'ana satır tüm anlamları göstermeli');
assert.deepEqual(errs,[]);console.log('OK sense-rows');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
