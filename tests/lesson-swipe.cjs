// Ders okuma: parmakla sola kaydırınca sonraki sayfa, sağa kaydırınca önceki sayfa (gerçek dokunma olaylarıyla); dikey kaydırma sayfa çevirmez; ayarlar Okuma sekmesiyle açılır
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
await p.evaluate(()=>{const t=Array.from({length:60},(_,i)=>'Nico ist in Sevilla und sucht seine Tante Maria, aber sie wohnt nicht mehr hier. Satz '+i+'.').join(' ');D.lang='de';D.courses=[{id:'c1',l:'de',n:'K',at:1}];D.texts=[{id:'t1',l:'de',c:'c1',n:'L',t,at:1}];openL(0)});await p.waitForTimeout(1000);
const cdp=await ctx.newCDPSession(p);const swipe=async(x0,x1,y0,y1)=>{await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x0,y:y0}]});for(let i=1;i<=8;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x0+(x1-x0)*i/8,y:y0+(y1-y0)*i/8}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(500)};
const pg=()=>p.evaluate(()=>document.querySelector('.pgnav span').textContent);
chk('başlangıç sayfa 1',/^Sayfa 1 /.test(await pg()));
await swipe(330,60,400,410);chk('sola kaydır → sayfa 2: '+await pg(),/^Sayfa 2 /.test(await pg()));
await swipe(60,330,400,405);chk('sağa kaydır → sayfa 1: '+await pg(),/^Sayfa 1 /.test(await pg()));
await swipe(200,210,600,250);chk('dikey kaydırma sayfa çevirmez',/^Sayfa 1 /.test(await pg()));
const card=await p.evaluate(()=>!!document.getElementById('sh')&&document.getElementById('sh').innerHTML.length>0);
await p.evaluate(()=>rdMenu());await p.waitForTimeout(300);const tabOn=await p.evaluate(()=>document.querySelector('.reader-tabs button.on')?.textContent);chk('ayarlar Ders sekmesiyle açılır (v798): '+tabOn,tabOn==='Ders');
const order=await p.evaluate(()=>[...document.querySelectorAll('.rdctl .vlctl-right > *')].map(b=>b.className.split(' ').find(c=>/vl-(words|more|ai|settings)|ai|collapse/.test(c))||b.className).join(','));console.log(order);
chk('hata yok',!errs.filter(e=>!/serviceWorker/.test(e)).length);console.log(ok?'OK lesson-swipe':'FAIL');await b.close();process.exit(ok?0:1)})();
