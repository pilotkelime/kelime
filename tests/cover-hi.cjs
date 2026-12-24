// Kapaklar: küçük kopya yerine aynı resmin büyük aslı gösterilir; aslı yoksa/açılmazsa küçük kopya kalır; kayıt değişmez. en/de/ru/el aynı.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
const P='https://static.lingq.com/media/resources/',svg=(w,h)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="teal"/></svg>`;
const MAP={kurs:{'de:77':'collections/images/2022/01/01/a.jpg'},'collections/images/2022/01/01':{'a.jpg':'','b.webp':'b2-orig.webp','c.jpg':''}};
(async()=>{const b=await chromium.launch(require('fs').existsSync('/usr/bin/google-chrome')?{executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']}:{});
const p=await(await b.newContext({viewport:{width:412,height:915},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.route(P+'**',r=>{const u=r.request().url();if(/c-orig/.test(u))return r.fulfill({status:404});return r.fulfill({contentType:'image/svg+xml',body:/-orig/.test(u)?svg(1280,720):svg(200,200)})});
await p.route('**/kapak.json',r=>r.fulfill({json:MAP}));
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.depoScreen&&lxHiMap);
for(const l of ['en','de','ru','el']){const r=await p.evaluate(async([l,P])=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),d=P+'collections/images/2022/01/01/';D.lang=l;const cv=['a.jpg','b.webp','c.jpg','old.jpg'];
 cv.forEach((f,i)=>{const id='hc'+l+i;D.courses.push({id,l,n:'Kurs '+i,cover:d+f,at:1,mt:1});D.texts.push({id:'ht'+l+i,l,c:id,n:'Ders '+i,t:'Hello world.',mt:1,cover:d+f})});
 const o={};D.libEdit=false;libF.show='c';setAppLang(l);tab='lib';libView='courses';DV++;draw();await W(900);
 o.src=cv.map((f,i)=>{const im=[...document.querySelectorAll('#app img,main img,body img')].find(x=>x.closest('[data-cs="hc'+l+i+'"]'));return im?[im.getAttribute('src').slice(d.length),im.naturalWidth]:null});
 o.saved=cv.map((f,i)=>D.courses.find(c=>c.id==='hc'+l+i).cover.slice(d.length));o.th=thumbOf(D.texts.find(t=>t.id==='ht'+l+'1')).slice(d.length);
 // liste sonradan inerse ekrandaki küçük kapaklar yerinde büyür
 const m=lxHiMap;o.html=(document.querySelector('[data-cs]')||document.body).outerHTML.slice(0,500);if(o.src.includes(null))return o;lxHiMap=null;draw();await W(600);const im=()=>document.querySelector('[data-cs="hc'+l+'0"] img').getAttribute('src').slice(d.length);const a=im();lxHiMap=m;lxHiSwap();await W(200);o.late=[a,im()];return o},[l,P]);
 assert.deepStrictEqual(r.src,[['a-orig.jpg',1280],['b2-orig.webp',1280],['c.jpg',200],['old.jpg',200]],l+JSON.stringify(r));assert.deepStrictEqual(r.saved,['a.jpg','b.webp','c.jpg','old.jpg']);assert.strictEqual(r.th,'b2-orig.webp');assert.deepStrictEqual(r.late,['a.jpg','a-orig.jpg'])}
assert.deepStrictEqual(await p.evaluate(()=>[coverOf({id:'zz',l:'de',lqid:77}),coverOf({id:'zz',l:'en',lqid:77})]),[P+'collections/images/2022/01/01/a-orig.jpg','']);
assert(!errs.length,errs.join());console.log('OK cover-hi');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
