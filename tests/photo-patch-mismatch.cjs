// v671: nottaki <img> sayısı sözlükteki resim sayısından farklıysa Resim alanı baştan kurulur (kırmızı bayraklı kartlar atlanıyordu)
const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const r=await p.evaluate(()=>{
 const mk=(res,imgs)=>({w:'affen',imgs,img:imgs[0],note:{mid:'x',f:['affen',res,'c','t','e','']}});
 const f=(res,imgs,names)=>lxPhotoPatch(mk(res,imgs),names,1).note.f[1];
 return {emoji:f('🐒',['old.png'],['new.jpg']),empty:f('',['old.png'],['new.jpg']),two:f('<div><img src="a.png"><img src="b.png"></div>',['a.png'],['n1.jpg','n2.jpg']),
  text:f('Not <img src="a.png">',['a.png','b.png'],['n1.jpg','n2.jpg']),same:f('<div><img class="q" src="a.png"></div>',['a.png'],['n1.jpg']),grow:f('<img src="a.png">',['a.png'],['a.png','n2.jpg'])}
});
assert.strictEqual(r.emoji,'<img src="new.jpg">');assert.strictEqual(r.empty,'<img src="new.jpg">');
assert.strictEqual(r.two,'<img src="n1.jpg"><img src="n2.jpg">');assert.strictEqual(r.text,'Not <img src="n1.jpg"><img src="n2.jpg">');
assert.strictEqual(r.same,'<div><img class="q" src="n1.jpg"></div>','eşit sayıda eski davranış');assert.strictEqual(r.grow,'<img src="a.png"><img src="n2.jpg">');
console.log('OK photo-patch-mismatch');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
