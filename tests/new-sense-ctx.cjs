const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{D.lang='en';const base={l:'en',s:1,lv:1,deck:'D',addAt:Date.now(),sc:{t:0}};
 D.words={'en:pled':{...base,w:'pled',tr:'(mahkemede) beyan etti, savundu / yalvardı',en:'pleaded, declared / begged',alt:{0:'vaat etti'}}};DV++;
 const tr='Fırsat Partisi, çok şey vaat etti.',w=D.words['en:pled'];const o={};
 o.before=senseOfCtx(senseList(w.tr),tr,'',w.alt);
 if(!document.getElementById('ankim')){const a=document.createElement('div');a.id='ankim';document.body.append(a)}
 window._sn={k:'en:pled',ok:'en:pled',ctxI:null,ctxTr:tr};addMeanOpen();document.getElementById('addmi').value='vaat etti';addMeanDo('new');
 o.tr=w.tr;o.alt=w.alt?JSON.stringify(w.alt):null;o.after=senseOfCtx(senseList(w.tr),tr,'',w.alt);o.mean=ctxMean(w,tr);
 const h=document.createElement('div');h.innerHTML=senseHtml(w.tr,w.en,{});o.aen=[...h.querySelectorAll('.sense')].map(x=>(x.querySelector('.aen')||{}).innerText||'');o.tail=h.querySelectorAll(':scope > .aen').length;w.sgk=1;w.aiSenses=[{ex:'He pled guilty.'},{ex:'She pled for more time.'}];w.ex='He pled guilty. / She pled for more time.';o.gap0=sentGapList('en').length;addMeanOpen();document.getElementById('addmi').value='pledged';addMeanDo('new');o.sgkReset=w.sgk===undefined;o.gap1=sentGapList('en').length;
 const res=bridgeCore(jsonObjs(JSON.stringify([{word:'pled',fill:[{sense:3,en:'promised, vowed',sentence:'The party <b>pled</b> a lot 🤝.',sentence_tr:'Parti çok şey <b>vaat etti</b>.',image_prompt:'x'},{sense:4,en:'pledged',sentence:'The party <b>pled</b> a lot 🤝.',sentence_tr:'Parti çok şey <b>vaat etti</b>.',image_prompt:'x'}]}])),'en');o.fillN=res.fillN;o.en=w.en;return o});
console.log(JSON.stringify(r));
assert.equal(r.before,0);assert.equal(r.after,2,'yeni 3. anlam seçilir');assert.ok(!r.alt||r.alt==='{}','aynı karşılık gizli listeden çıkar');
assert.deepEqual(r.aen,['pleaded, declared','begged',''],'İngilizce satırları sırayla, 3. boş');assert.equal(r.tail,0);
assert.equal(r.sgkReset,true,'yeni anlam işareti sıfırlar');assert.equal(r.gap1,1,'yeni anlam eksik listesine düşer');assert.ok(r.fillN>=1);assert.equal(r.en,'pleaded, declared / begged / promised, vowed / pledged','yeni anlamın İngilizcesi eklenir');assert.deepEqual(errs,[]);console.log('OK new-sense-ctx');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
