const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{const o={};const base={l:'en',s:1,lv:1,deck:'D',addAt:Date.now(),sc:{t:0}};
 const imgs=['i1','i2'];
 D.words={'en:labor':{...base,w:'labor',tr:'emek / doğum / işçi sınıfı',en:'work / childbirth / workers',imgs,img:'i1',spl:3,ex:'a'},
  'en:labor#1':{...base,w:'labor',tr:'emek',en:'work',imgs:imgs.slice(),img:'i1',of:'en:labor',sn:1},
  'en:labor#2':{...base,w:'labor',tr:'doğum',en:'childbirth',imgs:imgs.slice(),img:'i1',of:'en:labor',sn:2},
  'en:labor#3':{...base,w:'labor',tr:'işçi sınıfı',en:'workers',imgs:imgs.slice(),img:'i1',of:'en:labor',sn:3},
  'en:own':{...base,w:'own',tr:'a / b',imgs:['x','y'],img:'x',spl:2},'en:own#1':{...base,w:'own',tr:'a',imgs:['z','q'],img:'z',of:'en:own',sn:1}};
 conf().senseCards=true;delete conf().imgfix509;cardsRaw('Tümü');
 o.c=['1','2','3'].map(i=>JSON.stringify(D.words['en:labor#'+i].imgs));o.par=JSON.stringify(D.words['en:labor'].imgs);o.own=JSON.stringify(D.words['en:own#1'].imgs);
 const[m,f]=fieldsOf(D.words['en:labor#2']);o.f=(f.Resim.match(/<img/g)||[]).length;return o});
console.log(JSON.stringify(r));
assert.deepEqual(r.c,['["i1"]','["i2"]','[]'],'her anlam kartında yalnız kendi resmi');assert.equal(r.par,'["i1","i2"]','ana kelime değişmez');assert.equal(r.own,'["z","q"]','elle değişen resimlere dokunulmaz');assert.equal(r.f,1);
assert.deepEqual(errs,[]);console.log('OK sense-img-fix');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
