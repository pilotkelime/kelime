// v880: (1) çok anlamlı kartta küçük resme basılı tutunca büyür, bırakınca AÇIK KALIR (v883), yeniden dokununca ya da geri hareketiyle kapanır; tek dokunuş, kısa basış ve kaydırma büyütmez; tek resimli kartta yok.
// (2) sözlük aramasında mikrofon kutunun içinde; yazı varken yerinde ✕, silince mikrofon geri gelir. en/de/ru, açık/koyu.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const SHOT=process.env.SHOT;
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});const cx=await b.newContext({viewport:{width:412,height:915},deviceScaleFactor:2,hasTouch:true,isMobile:true,serviceWorkers:'block'});const p=await cx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>{window.webkitSpeechRecognition=window.SpeechRecognition=function(){this.start=()=>{};this.abort=()=>{this.onend&&this.onend()}}});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const cdp=await cx.newCDPSession(p),T=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]}),zoom=()=>p.evaluate(()=>{const i=document.querySelector('#lxPicZoom img');if(!i)return null;const r=i.getBoundingClientRect();return{w:r.width,h:r.height,l:r.left,r:r.right,t:r.top,b:r.bottom,src:i.src}});
await p.evaluate(async()=>{const L=[];for(const[i,c]of['#c0392b','#2471a3','#1e8449','#b7950b'].entries()){const v=document.createElement('canvas');v.width=600;v.height=800;const g=v.getContext('2d');g.fillStyle=c;g.fillRect(0,0,600,800);g.fillStyle='#fff';g.font='300px sans-serif';g.fillText(i+1,220,500);L.push(['zz'+i,await new Promise(r=>v.toBlob(r,'image/png'))])}await putImgs(L)});
for(const l of['en','de','ru'])for(const th of['light','dark']){
 await p.evaluate(([l,th])=>{document.querySelector('#sh').innerHTML='';D.lang=l;dfo().sv='one';document.documentElement.dataset.theme=th;const w={en:'bank',de:'bank',ru:'банк'}[l];D.words={};D.words[l+':'+w]={w,l,s:1,lv:1,tr:'banka / kıyı / sıra / yığın',en:'a / b / c / d',ex:'One '+w+'. / Two '+w+'. / Three '+w+'. / Four '+w+'.',imgs:['zz0','zz1','zz2','zz3'],img:'zz0'};D.words[l+':solo']={w:'solo',l,s:1,lv:1,tr:'tek',en:'x',ex:'A solo.',img:'zz0',imgs:['zz0']};dq='';DV++;go('dict')},[l,th]);
 // arama kutusu
 await p.waitForSelector('#dmic');const g=()=>p.evaluate(()=>{const R=s=>{const e=document.querySelector(s),r=e.getBoundingClientRect();return{v:r.width>0,l:r.left,r:r.right,t:r.top,b:r.bottom,cx:r.left+r.width/2,cy:r.top+r.height/2}};return{i:R('#dq'),m:R('#dmic'),x:R('#dclr'),rows:document.querySelectorAll('#dlist .drow').length}});
 const a=await g();assert(a.m.v&&!a.x.v,'boşken mikrofon');for(const k of['l','t'])assert(a.m[k]>=a.i[k]-.5,'mikrofon içeride');for(const k of['r','b'])assert(a.m[k]<=a.i[k]+.5,'mikrofon içeride '+JSON.stringify(a));assert(Math.abs(a.m.cy-a.i.cy)<1.5,'dikey ortalı');
 if(SHOT)await p.screenshot({path:`${SHOT}/a-${l}-${th}.png`,clip:{x:0,y:0,width:412,height:330}});
 await p.tap('#dq');await p.keyboard.type('sol');const c=await g();assert(c.x.v&&!c.m.v,'yazınca ✕');assert(Math.abs(c.x.cx-a.m.cx)<.6&&Math.abs(c.x.cy-a.m.cy)<.6,'✕ aynı yerde');await p.waitForTimeout(350);const e1=await g();assert.equal(e1.rows,1,l+th+JSON.stringify([a.rows,e1.rows,await p.evaluate(()=>[dq,document.querySelector('#dq').value,document.querySelector('#dlist').innerText])]));
 if(SHOT)await p.screenshot({path:`${SHOT}/b-${l}-${th}.png`,clip:{x:0,y:0,width:412,height:330}});
 await p.tap('#dclr');await p.waitForTimeout(350);const d=await g();assert(d.m.v&&!d.x.v&&d.rows===2,'silince mikrofon ve tüm liste');assert.equal(await p.evaluate(()=>dq+document.querySelector('#dq').value+document.activeElement.id),'dq');
 // resim
 await p.evaluate(()=>{document.activeElement.blur();[...document.querySelectorAll('#dlist .drow')].find(r=>!/solo/.test(r.dataset.k)).click()});await p.waitForFunction(()=>{const a=[...document.querySelectorAll('#sh .pgrid img.pic')];return a.length===4&&a.every(i=>i.naturalWidth)});
 await p.evaluate(()=>document.querySelectorAll('#sh .pgrid img.pic')[1].scrollIntoView({block:'center'}));await p.waitForTimeout(150);
 const q=await p.evaluate(()=>{const e=document.querySelectorAll('#sh .pgrid img.pic')[1],r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,src:e.src}});
 await T('touchStart',q.x,q.y);await T('touchEnd');await p.waitForTimeout(450);assert.equal(await zoom(),null,'tek dokunuş');
 await T('touchStart',q.x,q.y);await p.waitForTimeout(180);await T('touchEnd');await p.waitForTimeout(350);assert.equal(await zoom(),null,'kısa basış');
 await T('touchStart',q.x,q.y);for(let i=1;i<6;i++)await T('touchMove',q.x,q.y-i*12);await p.waitForTimeout(500);assert.equal(await zoom(),null,'kaydırma');await T('touchEnd');
 await p.evaluate(()=>document.querySelectorAll('#sh .pgrid img.pic')[1].scrollIntoView({block:'center'}));await p.waitForTimeout(300);
 const sy=await p.evaluate(()=>document.querySelector('#sh').scrollTop);
 await T('touchStart',q.x,q.y);await p.waitForTimeout(700);const z=await zoom();assert(z,'basılı tutunca büyür');assert.equal(z.src,q.src,'2. anlamın resmi');assert(z.w>q.w*1.7&&z.l>=0&&z.r<=412&&z.t>=0&&z.b<=915,JSON.stringify(z));
 await T('touchMove',q.x,q.y-40);await p.waitForTimeout(100);assert(await zoom(),'büyükken parmak oynasa da açık');
 if(SHOT)await p.screenshot({path:`${SHOT}/c-${l}-${th}.png`});
 await T('touchEnd');await p.waitForTimeout(1200);assert(await zoom(),'bırakınca açık kalır');
 const tap=async(x,y)=>{await T('touchStart',x,y);await p.waitForTimeout(60);await T('touchEnd');await p.waitForTimeout(250)};
 // kapatma dokunuşu: resmin üstünde, karartıda; hemen ardından ve uzun basarak. Alttaki kart hiçbirinde etkilenmez.
 const snap=()=>p.evaluate(()=>document.querySelector('#sh').innerHTML.length+'|'+document.querySelectorAll('#sh2').length),s0=await snap();
 await tap(q.x,q.y);assert.equal(await zoom(),null,'dokununca kapanır');assert.equal(await snap(),s0,'kart değişmez');
 const hold=async()=>{await p.waitForTimeout(650);await T('touchStart',q.x,q.y);await p.waitForTimeout(600);await T('touchEnd');assert(await zoom(),'yeniden büyür')};
 await hold();await tap(206,8);assert.equal(await zoom(),null,'karartıya dokununca kapanır');assert.equal(await snap(),s0);
 await hold();await T('touchStart',q.x,q.y);await p.waitForTimeout(700);assert(await zoom());await T('touchEnd');await p.waitForTimeout(250);assert.equal(await zoom(),null,'uzun dokunuşla da kapanır, yeniden açılmaz');assert.equal(await snap(),s0);
 await hold();assert.equal(await p.evaluate(()=>{const t=lxBackTarget();const i=t.el.id;t.close();return i}),'lxPicZoom','geri önce resmi kapatır');assert.equal(await zoom(),null);
assert.equal(await p.evaluate(()=>document.querySelectorAll('#sh .pgrid img.pic').length),4,'kart açık kalır');assert.equal(await p.evaluate(()=>document.querySelector('#sh').scrollTop),sy,'kart yerinde');
 // tek resimli kart
 await p.evaluate(l=>{document.querySelector('#sh').innerHTML='';card('solo','A solo.',l)},l);await p.waitForFunction(()=>{const i=document.querySelector('#sh .pimg img.pic');return i&&i.naturalWidth});const s=await p.evaluate(()=>{const r=document.querySelector('#sh .pimg img.pic').getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+40}});await T('touchStart',s.x,s.y);await p.waitForTimeout(600);assert.equal(await zoom(),null);await T('touchEnd')}
assert.deepEqual(er,[]);console.log('PASS pic-hold-search-v880');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
