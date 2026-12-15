const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const now=Date.now();D.words={};conf().rev.perDay=5;
 for(const l of['en','de'])for(let i=0;i<8;i++)D.words[l+':w'+i]={w:'w'+i,l,s:1,lv:3,tr:'x',hint:'h',ex:'e',deck:'D',addAt:now,sc:{t:2,ivl:9,due:now-1000-i,fac:2500,reps:3,lapses:0}};
 DV++;const o={};o.b=[counts('@L:en').r,counts('@L:de').r];
 rv={deck:'@L:en',k:nextCard('@L:en')[0],ans:true,shown:now,undo:null};answer(3);DV++;
 o.a=[counts('@L:en').r,counts('@L:de').r];o.rl=JSON.stringify(today().rl);
 revUndo();DV++;o.u=[counts('@L:en').r,counts('@L:de').r];return o});
console.log(JSON.stringify(r));
assert.deepStrictEqual(r.b,[5,5]);assert.deepStrictEqual(r.a,[4,5],'diğer dil etkilenmemeli');assert.deepStrictEqual(r.u,[5,5],'geri alınca sayaç dönmeli');
console.log('OK rev-quota-lang');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
