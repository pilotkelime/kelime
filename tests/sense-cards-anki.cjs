const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const now=Date.now();D.lang='de';D.models={'7':{flds:['Kelime','Resim','Cümle','Türkçe','İngilizce'],qfmt:'{{Resim}}{{Cümle}}{{Kelime}}',afmt:'{{FrontSide}}<hr id=answer>{{Türkçe}}',css:''}};
 D.words={'de:betrachte':{w:'betrachte',l:'de',s:1,lv:2,tr:'bakıyorum, inceliyorum / sayıyorum, görüyorum',en:'(I) look at / (I) consider',deck:'D',addAt:now,imgs:['a.jpg','b.jpg'],img:'a.jpg',note:{mid:7,cid:1,f:['betrachte','<img src="a.jpg"><img src="b.jpg">','Ich <b>betrachte</b> das alte Bild.<span style="display:none">(Eski resme bakıyorum)</span><br>Ich <b>betrachte</b> ihn als Freund.<span style="display:none">(Onu dost sayıyorum)</span>','1. bakıyorum / 2. sayıyorum','1. look / 2. consider']},sc:{t:2,ivl:9,due:now-1000,fac:2500,reps:3,lapses:0}}};
 conf().senseCards=true;const n=senseSync();DV++;const c=cards('@L:de').map(x=>x[0]).sort();const c2=D.words['de:betrachte#2'];
 return{n,c,c2:c2&&{tr:c2.tr,en:c2.en,ex:c2.ex,extr:c2.extr,imgs:c2.imgs}}});
const h=await p.evaluate(async()=>{const w=D.words['de:betrachte#2'];conf().senseSentBack=false;const f=await cardHtml(w,false,false,true);conf().senseSentBack=true;const b=await cardHtml(w,false,false,true);conf().senseSentBack=false;
 D.words['de:es']={w:'es',l:'de',s:1,lv:1,tr:'o / özne yerine kullanılan es',en:'it / es',deck:'D',addAt:Date.now(),imgs:['x.jpg','y.jpg'],ex:'Es regnet.',sc:{t:0}};senseSync();return{front:/Freund/.test(f),back:/Freund/.test(b),es1:D.words['de:es#1']&&D.words['de:es#1'].ex,es2:D.words['de:es#2']&&D.words['de:es#2'].ex}});
console.log(JSON.stringify(r),JSON.stringify(h));assert.ok(h.front&&!h.back,'cümle ayarı: ön yüz/arka yüz');assert.ok(h.es1==='Es regnet.'&&h.es2==='','az cümle sırayla eşleşmeli');
assert.deepStrictEqual(r.c,['de:betrachte#1','de:betrachte#2']);
assert.ok(r.c2.tr==='sayıyorum, görüyorum'&&r.c2.en==='(I) consider'&&r.c2.imgs[0]==='b.jpg'&&/Freund/.test(r.c2.ex)&&/dost/.test(r.c2.extr),'Anki notu anlamlara bölünmeli '+JSON.stringify(r.c2));
console.log('OK sense-cards-anki');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
