const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const now=Date.now();D.lang='de';D.models={'7':{flds:['Kelime','Resim','Cümle','Türkçe','İngilizce'],tmpls:[],css:''}};
 D.words={'de:betrachte':{w:'betrachte',l:'de',s:1,lv:2,tr:'bakıyorum, inceliyorum / sayıyorum, görüyorum',en:'(I) look at / (I) consider',deck:'D',addAt:now,imgs:['a.jpg','b.jpg'],img:'a.jpg',note:{mid:7,cid:1,f:['betrachte','<img src="a.jpg"><img src="b.jpg">','Ich <b>betrachte</b> das alte Bild.<span style="display:none">(Eski resme bakıyorum)</span><br>Ich <b>betrachte</b> ihn als Freund.<span style="display:none">(Onu dost sayıyorum)</span>','1. bakıyorum / 2. sayıyorum','1. look / 2. consider']},sc:{t:2,ivl:9,due:now-1000,fac:2500,reps:3,lapses:0}}};
 conf().senseCards=true;const n=senseSync();DV++;const c=cards('@L:de').map(x=>x[0]).sort();const c2=D.words['de:betrachte#2'];
 return{n,c,c2:c2&&{tr:c2.tr,en:c2.en,ex:c2.ex,extr:c2.extr,imgs:c2.imgs}}});
console.log(JSON.stringify(r));
assert.deepStrictEqual(r.c,['de:betrachte#1','de:betrachte#2']);
assert.ok(r.c2.tr==='sayıyorum, görüyorum'&&r.c2.en==='(I) consider'&&r.c2.imgs[0]==='b.jpg'&&/Freund/.test(r.c2.ex)&&/dost/.test(r.c2.extr),'Anki notu anlamlara bölünmeli '+JSON.stringify(r.c2));
console.log('OK sense-cards-anki');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
