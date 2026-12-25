const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{const now=Date.now(),o={};D.lang='en';D.words={};conf().senseCards=true;
 const mk=(w,tr,ex)=>Object.assign({w,l:'en',s:1,lv:1,tr,en:'a / b',deck:'D',addAt:now,imgs:['1.jpg','2.jpg'],img:'1.jpg',sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0}},ex);
 // yeni: aiSenses içinde sentence_tr saklı
 D.words['en:new']=mk('new','a / b',{ex:'A <b>new</b> one.',extr:'Yeni.',aiSenses:[{ex:'A new one.',tr:'Bir yeni.'},{ex:'The new thing.',tr:'Yeni şey.'}]});
 // eski: aiSenses'te tr yok, extr sadece ilk anlam için; çocuklar zaten var ama çevirisiz
 D.words['en:old']=mk('old','x / y',{ex:'An <b>old</b> man.',extr:'Yaşlı adam.',aiSenses:[{ex:'An old man.'},{ex:'Old times.'}]});
 delete conf().xtr489;D.words['en:old#1']={w:'old',l:'en',s:1,lv:1,tr:'x',en:'a',ex:'An old man.',deck:'D',of:'en:old',sn:1,sc:{t:0},imgs:['1.jpg']};D.words['en:old#2']={w:'old',l:'en',s:1,lv:1,tr:'y',en:'b',ex:'Old times.',deck:'D',of:'en:old',sn:2,sc:{t:0},imgs:['2.jpg']};D.words['en:old'].spl=2;
 senseSync();DV++;
 o.n1=D.words['en:new#1']&&D.words['en:new#1'].extr;o.n2=D.words['en:new#2']&&D.words['en:new#2'].extr;o.o1=D.words['en:old#1'].extr;o.o2=D.words['en:old#2'].extr||'';
 /* v613: çeviri kart HTML'inde .lxtr içinde kurulur (sonunda 🇹🇷); kartın betiğindeki sabit 🇹🇷 sayılmasın diye yalnız görünen içerik okunur */
 const body=async k=>{const d=new DOMParser().parseFromString(await cardHtml(D.words[k],false,false,true),'text/html');d.querySelectorAll('script,style').forEach(e=>e.remove());return{tr:[...d.querySelectorAll('.lxtr')].map(e=>e.textContent.trim()),text:d.body.textContent}};
 o.has=await body('en:new#2');o.none=await body('en:old#2');return o});
console.log(JSON.stringify(r));
assert.equal(r.n1,'Bir yeni.');assert.equal(r.n2,'Yeni şey.');assert.equal(r.o1,'Yaşlı adam.','eski çocuk: ilk anlam extr dolmalı');assert.equal(r.o2,'');assert.deepEqual(r.has.tr,['Yeni şey. 🇹🇷']);assert.deepEqual(r.none.tr,[]);assert.ok(/Old times/.test(r.none.text)&&!/🇹🇷/.test(r.none.text),'çevirisi olmayan cümlede bayrak yok '+r.none.text);
// dokununca çeviri açılıyor mu
await p.evaluate(async()=>{const h=await cardHtml(D.words['en:new#2'],false,false,true);document.body.insertAdjacentHTML('beforeend','<iframe id="tf" style="width:380px;height:500px"></iframe>');document.getElementById('tf').srcdoc=h});await p.waitForTimeout(800);
const fr=p.frames().find(f=>f!==p.mainFrame()&&f.parentFrame());const fs=p.frames().filter(f=>f!==p.mainFrame());
let ok=false;for(const f of fs){try{const r2=await f.evaluate(()=>{const d=document.querySelector('#qa .lxs[onclick]');if(!d)return null;const t=d.querySelector('.lxtr'),s=()=>getComputedStyle(t).display;const a=s();d.click();const b=s();d.click();return[a,b,s()]});if(r2){assert.deepEqual(r2,['none','block','none'],'dokununca çeviri açılmalı, yine dokununca kapanmalı');ok=true}}catch(e){}}
assert.ok(ok,'iframe bulunamadı');assert.deepEqual(errs,[]);console.log('OK sense-sent-tr');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
