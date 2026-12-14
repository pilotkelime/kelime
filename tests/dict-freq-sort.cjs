// Sözlük: "⭐ Kullanım sıklığı" sıralaması — çok sık > orta > nadir > etiketsiz; eşitlikte CEFR kolay olan önce, sonra A–Z.
const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{D.lang='en';D.df={lv:'all',img:'all',src:'all',sort:'pos'};
 const add=(w,tags,tr,extra)=>{D.words['en:'+w]=Object.assign({w,l:'en',s:1,lv:1,tr,tags,due:Date.now()-1000,addAt:Date.now()},extra||{})};
 add('rare','Siklik::1_Nadir','nadir');add('common','Siklik::3_Cok_sik','yaygın');add('mid','Siklik::2_Orta','orta');add('none','','etiketsiz');
 add('zeta','Siklik::3_Cok_sik B2','z');add('alpha','Siklik::3_Cok_sik B2','a');add('easy','Siklik::3_Cok_sik A1','kolay');
 add('commons','','çoğul',{of:'en:common'});
 save();setAppLang('en')});
await p.evaluate(()=>go('dict'));await p.waitForTimeout(800);
// sıralama düğmesi: pos -> az -> lv -> new -> freq
for(let i=0;i<4;i++){await p.click('button.dch[onclick="dfSort()"]');await p.waitForTimeout(250)}
assert.equal(await p.evaluate(()=>D.df.sort),'freq');
assert.ok((await p.textContent('button.dch[onclick="dfSort()"]')).includes('Kullanım sıklığı'));
const order=await p.evaluate(()=>[...document.querySelectorAll('.drow')].map(r=>r.dataset.k.slice(3)));
// 3 yıldız: easy (A1) önce, sonra CEFR belirsiz(3) 'common' ve çekimli 'commons' (A–Z), sonra B2 olanlar? B2=3 -> hepsi 3; A–Z ile
assert.equal(order[0],'easy','A1 olan çok-sık kelime ilk olmalı: '+order);
const i=n=>order.indexOf(n);
assert.ok(i('common')<i('mid')&&i('commons')<i('mid'),'çekimli biçim kökün sıklığını almalı: '+order);
assert.ok(i('mid')<i('rare')&&i('rare')<i('none'),'orta > nadir > etiketsiz: '+order);
assert.ok(i('alpha')<i('zeta'),'eşitlikte A–Z: '+order);
assert.ok((await p.textContent('.drow[data-k="en:common"]')).includes('⭐⭐⭐'),'satırda ⭐ gösterilmeli');
assert.deepEqual(errs.filter(e=>!/serviceWorker|sql|JSZip/i.test(e)),[]);
console.log('dict-freq-sort OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
