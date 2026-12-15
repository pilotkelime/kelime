const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const now=Date.now(),o={};D.lang='en';D.models={'7':{flds:['Kelime','Resim','Cümle','Türkçe','İngilizce'],qfmt:'{{Resim}}{{Cümle}}{{Kelime}}',afmt:'{{FrontSide}}<hr id=answer>{{Türkçe}}',css:''}};
 const mk=(w,tr)=>({w,l:'en',s:1,lv:1,tr,en:tr,deck:'D',addAt:now,ex:'A '+w+'.',sc:{t:0},note:{mid:7,cid:1,f:[w,'','1. A '+w+'.',tr,tr]}});
 D.words={'en:alias':mk('alias','bir'),'en:empty':mk('empty','bir'),'en:badtr':mk('badtr','bir'),'en:wrap':mk('wrap','bir'),'en:flat':{w:'flat',l:'en',s:0,tr:''}};DV++;
 const gem={results:[{word:'wrap',add:true,senses:[{tr:'sarmak',en:'cover',sentence:'Please <b>wrap</b> it 🎁.',sentence_tr:'Lütfen <b>sar</b>.',image_prompt:'x'}]}]};
 const raw='```json\n['+[
  JSON.stringify({word:'alias',add:true,senses:[{turkish:'takma ad',english:'nickname',example:'His <b>alias</b> is Bob 🕵.',example_tr:'Takma adı Bob.',image:'a spy'}]}),
  JSON.stringify({word:'empty',add:true,senses:[]}),
  JSON.stringify({word:'badtr',add:true,senses:[{tr:'',en:'',sentence:'A <b>badtr</b>.',sentence_tr:'',image_prompt:''}]})].join(',')+']\n```\n'+JSON.stringify(gem)+'\n'+JSON.stringify({word:'flat',tr:'',en:'',sentence:'A <b>flat</b> tyre.',sentence_tr:'Düz lastik.',hint:'h',pos:'Adjective'});
 const arr=jsonObjs(raw);o.parsed=arr.map(x=>x.word);const res=bridgeCore(arr,'en');o.ok=res.ok;o.AP=JSON.parse(JSON.stringify(AP));
 o.alias=D.words['en:alias'].tr;o.wrap=D.words['en:wrap'].tr;return o});
console.log(JSON.stringify(r));
assert.deepEqual(r.parsed.sort(),['alias','badtr','empty','flat','wrap']);assert.equal(r.alias,'bir / takma ad','takma ad alan adları kabul edilmeli');assert.equal(r.wrap,'bir / sarmak','sarmalayıcı nesne içindeki dizi okunmalı');
assert.equal(r.AP.empty,1);assert.deepEqual(r.AP.bad,['badtr']);assert.deepEqual(r.AP.noTr,['flat'],'boş Türkçe raporlanmalı');
assert.deepEqual(errs,[]);console.log('OK ai-apply-diag');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
