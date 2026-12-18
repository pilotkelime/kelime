const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{D.lang='en';const w={w:'cat',l:'en',s:1,lv:1,tr:'kedi',ex:'A cat.',img:'data:image/gif;base64,R0lGODlhAQABAAAAACw=',sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0}};const o={};for(const m of['both','front','back']){conf().imgPos=m;const f=await cardHtml(w,false),bk=await cardHtml(w,true);o[m]=[/<img/.test(f),/<img/.test(bk)]}return o});
console.log(JSON.stringify(r));assert.deepEqual(r,{both:[true,true],front:[true,false],back:[false,true]});assert.deepEqual(errs,[]);console.log('OK img-pos');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
