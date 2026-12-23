// v874: sözlük seviye süzgeci anlam kartını KENDİ seviyesiyle süzer (satırda görünen seviye); en/de/ru
const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:384,height:832},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const o={};for(const[l,w]of[['en','the'],['de','der'],['ru','это']]){D.lang=l;D.words={};const k=l+':'+w;
  D.words[k]={w,l,s:1,lv:4,tr:'a / b',en:'x / y',deck:'D',spl:2};
  D.words[k+'#1']={w,l,s:2,lv:4,susp:1,tr:'a',en:'x',of:k,sn:1,deck:'D'};// bilinen anlam
  D.words[k+'#2']={w,l,s:1,lv:4,tr:'b',en:'y',of:k,sn:2,deck:'D'};
  D.words[l+':zz']={w:'zz',l,s:2,lv:4,tr:'c',deck:'D'};
  const f14={...dfo(),lv:'1,2,3,4'},fk={...dfo(),lv:'k'},M=f=>Object.keys(D.words).filter(x=>dictMatch(D.words[x],f)).map(x=>x.slice(l.length+1)).join(',');
  o[l]={lv14:M(f14),known:M(fk),shown:[lxRowLv(D.words[k+'#1']).s,lxRowLv(D.words[k+'#2']).lv]}}return o});
console.log(JSON.stringify(r));
for(const[l,w]of[['en','the'],['de','der'],['ru','это']]){assert.equal(r[l].lv14,w+','+w+'#2',l+' 1-4: bilinen anlam çıkmamalı');assert.equal(r[l].known,w+'#1,zz',l+' bilinen');assert.deepEqual(r[l].shown,[2,4])}
assert.deepEqual(errs,[]);console.log('OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
