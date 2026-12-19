const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(async()=>{const now=Date.now(),o={},base={l:'en',s:1,lv:1,tr:'a / b / c',en:'x',deck:'D',addAt:now,sc:{t:0}};
 const P=async w=>{const h=await cardHtml(w,false,false,true),d=new DOMParser().parseFromString(h,'text/html'),qa=d.querySelector('#qa');return{pr:[...qa.querySelectorAll('.pp .pr')].map(x=>x.textContent.replace(/\s+/g,' ').trim()),rest:[...qa.querySelectorAll('.pprest .pcap')].map(x=>x.textContent.replace(/\s+/g,' ').trim()),sentOnce:(qa.textContent.match(/popular/g)||[]).length,hasWord:/brand/.test(qa.textContent),imgs:qa.querySelectorAll('img').length}};
 const S='The company sells branded shoes. / He was branded a traitor. / This brand of shoes is popular.';
 // 1) yerleşik şablon, 2 resim 3 cümle
 o.builtin=await P({...base,w:'brand',ex:S,extr:'Şirket markalı ayakkabı satar. / O hain damgalandı. / Bu marka popüler.',imgs:['1.jpg','2.jpg'],img:'1.jpg'});
 // 2) yerleşik şablon, 2 resim 2 cümle -> eşleşmeli
 o.builtinEq=await P({...base,w:'brand',ex:'One brand here. / Two brand there.',imgs:['1.jpg','2.jpg'],img:'1.jpg'});
 // 3) Anki notu, 2 resim 3 cümle (kullanıcının kendi şablonu)
 D.models={'7':{flds:['Kelime','Resim','Cümle','Türkçe','İngilizce'],qfmt:'<div class="vis">{{Resim}}</div><div class="sent">{{Cümle}}</div><div class="word">{{Kelime}}</div>',afmt:'{{FrontSide}}<hr id=answer>{{Türkçe}}',css:''}};
 const cum='<div style="margin:6px 0"><b>1.</b> The company sells <b>branded</b> shoes.</div><div style="margin:6px 0"><b>2.</b> He was <b>branded</b> a traitor.</div><div style="margin:6px 0"><b>3.</b> This <b>brand</b> of shoes is popular.</div>';
 const nw=(n,imgs)=>({...base,w:'brand',imgs,img:imgs[0],note:{mid:7,cid:1,f:['brand',imgs.map(x=>`<img src="${x}">`).join(''),cum,'1. a / 2. b / 3. c','1. x']}});
 o.note=await P(nw('n',['1.jpg','2.jpg']));
 // 4) Anki notu, 3 resim 3 cümle -> kullanıcının şablonu bozulmamalı
 o.noteEq=await P(nw('n',['1.jpg','2.jpg','3.jpg']));
 // 5) tek resim -> dokunulmaz
 o.single=await P({...base,w:'brand',ex:S,imgs:['1.jpg'],img:'1.jpg'});return o});
console.log(JSON.stringify(r));
for(const k of['builtin','note']){const x=r[k];assert.equal(x.pr.length,2,k+': 2 resim');assert.ok(/company sells/.test(x.pr[0])&&/traitor/.test(x.pr[1]),k+': hazır cümleler kendi resminin altında');assert.equal(x.rest.length,1,k);assert.ok(/^3\./.test(x.rest[0])&&/popular/.test(x.rest[0]),k+': 3. cümle altta');assert.equal(x.sentOnce,1,k+': cümle iki kez çıkmamalı');assert.ok(x.hasWord)}
assert.equal(r.builtinEq.pr.length,2);assert.equal(r.builtinEq.rest.length,0);assert.ok(/One brand/.test(r.builtinEq.pr[0])&&/Two brand/.test(r.builtinEq.pr[1]),'yerleşik şablonda eşit sayı da eşleşmeli');
assert.equal(r.noteEq.pr.length,3,'v617: eşit sayıda Anki notu da standart yan yana düzende');assert.equal(r.single.pr.length,0);
assert.deepEqual(errs,[]);console.log('OK card-pairs');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
