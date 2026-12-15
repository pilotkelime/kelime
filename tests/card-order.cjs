const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{const o={};const flds=['Kelime','Resim','Cümle','Türkçe'];
 const variants={ok:['<div class="vis">{{Resim}}</div><div class="s">{{Cümle}}</div><div class="w">{{Kelime}}</div>','{{FrontSide}}<hr id=answer>{{Türkçe}}'],
  top:['<div class="s">{{Cümle}}</div><div class="vis">{{Resim}}</div><div class="w">{{Kelime}}</div>','{{FrontSide}}<hr id=answer>{{Türkçe}}'],
  bare:['{{Cümle}}<br>{{Resim}}<br>{{Kelime}}','{{FrontSide}}<hr id=answer>{{Türkçe}}'],
  back:['<div class="vis">{{Resim}}</div><div class="w">{{Kelime}}</div>','{{FrontSide}}<hr id=answer><div class="s">{{Cümle}}</div>{{Türkçe}}']};
 for(const[n,[qf,af]]of Object.entries(variants)){D.models={'9':{flds,qfmt:qf,afmt:af,css:''}};
  const w={w:'k',l:'en',s:1,tr:'x',note:{mid:9,f:['KELIME','<img src="https://x.test/IMG.png">','SENTENCE','TR']}};
  const h=await cardHtml(w,false,false,true);const i=h.indexOf('IMG.png'),s=h.indexOf('SENTENCE'),k=h.indexOf('KELIME');
  const back=await cardHtml(w,true,false,true);o[n]={front:i>0&&s>i&&k>s,sentOnFront:s>0,dup:(back.match(/SENTENCE/g)||[]).length};}
 return o});
console.log(JSON.stringify(r));
for(const n of['ok','top','bare','back'])assert.ok(r[n].front,n+': resim→cümle→kelime olmalı');assert.ok(r.back.dup===1,'cümle arka yüzde tekrar etmemeli '+r.back.dup);
console.log('OK card-order');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
