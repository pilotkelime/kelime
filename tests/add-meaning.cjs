const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{D.lang='en';conf().senseCards=true;D.models={'7':{flds:['Kelime','Resim','Cümle','Türkçe','İngilizce'],qfmt:'{{Resim}}{{Cümle}}{{Kelime}}',afmt:'{{FrontSide}}<hr id=answer>{{Türkçe}}',css:''}};
 D.words={'en:well':{w:'well',l:'en',s:1,lv:1,deck:'D',addAt:Date.now(),sc:{t:0},tr:'kuyu / iyi, güzel',en:'a / b',hint:'h',ex:'x',note:{mid:7,cid:1,f:['well','','1. A well. 2. Do well.','kuyu / iyi, güzel','a / b']}}};DV++;
 try{card('well','It could well happen.','en')}catch(e){}await new Promise(r=>setTimeout(r,600));
 const o={btn:!!document.getElementById('addm')};
 window._sn={...(window._sn||{}),k:'en:well',ok:'en:well',ctxI:null,ctxTr:'Kesinlikle bugün değil. Ama pekâlâ olabilir.'};
 if(!document.getElementById('ankim')){const a=document.createElement('div');a.id='ankim';document.body.append(a)}
 addMeanOpen();o.chips=[...document.querySelectorAll('.addmc button')].map(x=>x.innerText);{const cs=[...document.querySelectorAll('.addmc button')];cs[0].click();cs[1].click();o.multi=document.getElementById('addmi').value;cs[0].click();o.multi2=document.getElementById('addmi').value;cs[1].click();}
 document.getElementById('addmi').value='pekâlâ';document.getElementById('addms').value='1';addMeanDo('merge');
 o.tr1=D.words['en:well'].tr;o.note1=D.words['en:well'].note.f[3];
 if(!document.getElementById('addmb'))addMeanOpen();document.getElementById('addmi').value='iyi';addMeanDo('merge');o.dupToast=D.words['en:well'].tr;
 if(!document.getElementById('addmb'))addMeanOpen();document.getElementById('addmi').value='sağlıklı';addMeanDo('new');o.tr2=D.words['en:well'].tr;o.sl=D.words['en:well'].sl;o.child=Object.keys(D.words).filter(k=>k.startsWith('en:well#')).sort();return o});
console.log(JSON.stringify(r));
assert.ok(r.btn,'Anlam ekle düğmesi kelime penceresinde');assert.ok(r.chips.includes('pekâlâ'),'çeviriden öneri');assert.strictEqual(r.multi,r.chips[0]+' '+r.chips[1],'iki chip birlikte');assert.strictEqual(r.multi2,r.chips[1],'chip tekrar dokununca çıkar');
assert.equal(r.tr1,'kuyu / iyi, güzel, pekâlâ');assert.ok(/pekâlâ/.test(r.note1));assert.equal(r.dupToast,r.tr1,'tekrar eklenmemeli');
assert.equal(r.tr2,'kuyu / iyi, güzel, pekâlâ / sağlıklı');assert.equal(r.sl[2],1);
assert.deepEqual(errs,[]);console.log('OK add-meaning');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
