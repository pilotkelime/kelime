const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const now=Date.now(),o={};D.lang='en';D.models={'7':{flds:['Kelime','Resim','Cümle','Türkçe','İngilizce'],qfmt:'{{Resim}}{{Cümle}}{{Kelime}}',afmt:'{{FrontSide}}<hr id=answer>{{Türkçe}}',css:''}};
 D.words={'en:at once':{w:'at once',l:'en',s:1,lv:1,tr:'aynı anda / hemen',en:'at the same time / immediately',deck:'D',addAt:now,imgs:['a.jpg','b.jpg'],img:'a.jpg',note:{mid:7,cid:1,f:['at once','<img src="a.jpg"><img src="b.jpg">','Everyone started talking <b>at once</b> ⏱.','1. aynı anda / 2. hemen','1. at the same time / 2. immediately']},sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0}},
  'en:full':{w:'full',l:'en',s:1,lv:1,tr:'dolu / tam',en:'filled / complete',deck:'D',addAt:now,ex:'The cup is <b>full</b>.',extr:'Bardak <b>dolu</b>.',aiSenses:[{ex:'The cup is full.',img:''}],sc:{t:0}},
  'en:one':{w:'one',l:'en',s:1,lv:1,tr:'bir',en:'one',deck:'D',addAt:now,ex:'One.',aiSenses:[{ex:'One.',img:''}],sc:{t:0}},
  'en:ok':{w:'ok',l:'en',s:1,lv:1,tr:'a / b',en:'a / b',deck:'D',addAt:now,ex:'A. / B.',aiSenses:[{ex:'A.',img:''},{ex:'B.',img:''}],sc:{t:0}}};DV++;
 conf().senseCards=true;D.words['en:at once#1']=undefined;delete D.words['en:at once#1'];senseSync();
 o.list=sentGapList('en').map(x=>x[0]).sort();o.prompt=sentGapPrompt(sentGapList('en').filter(x=>x[0]==='en:at once'),'en');
 const raw='Tamam, işte:\n```json\n'+JSON.stringify([{word:'at once',fill:[{sense:2,sentence:'Come here <b>at once</b> ⚡!',sentence_tr:'Hemen buraya gel!',image_prompt:'a parent calling'}]},{word:'full',fill:[{sense:2,sentence:'I paid the <b>full</b> price 💰.',sentence_tr:'<b>Tam</b> fiyatı ödedim.',image_prompt:'x'}]}])+'\n```';o.parsed=jsonObjs(raw).length;const res=bridgeCore(jsonObjs(raw),'en');
 o.res=res;const a=D.words['en:at once'],f=D.words['en:full'];
 o.cnt=[sentCount(a),sentCount(f)];o.cum=a.note.f[2];o.fa=f.aiSenses.map(x=>x.ex);o.fex=f.ex;o.fextr=f.extr;o.img=a.aiSenses[1]&&a.aiSenses[1].img;o.child=D.words['en:at once#2']&&D.words['en:at once#2'].ex;
 o.upd=[updAt(a)>0,updAt(f)>0,(D.words['en:one'].due=1,updAt(D.words['en:one'])===0),dictMatch(a,{lv:'all',img:'all',src:'all',chk:'upd'})];o.left=sentGapList('en').map(x=>x[0]);return o});
console.log(JSON.stringify(r));
assert.deepEqual(r.list,['en:at once','en:full']);assert.ok(/MISSING|\| 2$/m.test(r.prompt)&&/at once \| 1\) aynı anda; 2\) hemen/.test(r.prompt),'istem');
assert.equal(r.parsed,2,'ayrıştırıcı fill kayıtlarını almalı');assert.equal(r.res.fillN,2);assert.deepEqual(r.cnt,[2,2]);assert.ok(/Everyone/.test(r.cum)&&/Come here/.test(r.cum)&&/<b[^>]*>2\.<\/b>/.test(r.cum),'Cümle alanı');
assert.ok(/Tam fiyat|full price/.test(r.fa[1])&&/ \/ /.test(r.fex)&&/ \/ /.test(r.fextr),'aiSenses/ex');assert.equal(r.img,'a parent calling');assert.ok(/Come here/.test(r.child),'çocuk kart');assert.deepEqual(r.left,[]);assert.deepEqual(r.upd,[true,true,true,true],'Son güncellenen: değişen kelimeler görünmeli');
assert.deepEqual(errs,[]);console.log('OK sent-gap');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
