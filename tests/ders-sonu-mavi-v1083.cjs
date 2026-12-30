// L36 (v1083): ders bitince mavi kalan kelimeler ders sonunda topluca "bildim" yapılır ya da listeden tek tek değerlendirilir; metin ve video, bütün diller aynı.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();
for(const [w,h,th] of [[360,740,'light'],[412,915,'dark'],[753,1205,'light']]){const p=await(await b.newContext({viewport:{width:w,height:h},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>{if(!/YT|ytApi|allow-same/.test(e.message))er.push(e.message)});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);const W=ms=>p.waitForTimeout(ms);
const st=()=>p.evaluate(()=>{const F=document.querySelector('.lxfin'),B=F&&F.querySelector('.lxfin-blue');return{fin:!!F,sheet:!!document.querySelector('.lesson-words-sheet'),t:B?B.innerText:'',s:['green','house','river'].map(x=>(D.words[lang()+':'+x]||{}).s||0),one:D.words[lang()+':one'].s,done:D.texts[cur].done}});
const setup=async(v,l,auto,read)=>{await p.evaluate(async([v,l,auto,th,read])=>{document.getElementById('sh2')?.remove();try{vlStop()}catch(_){}document.documentElement.dataset.theme=th;setAppLang(l);D.rdAutoKnown=auto;D.courses=[{id:'c',l,n:'K'}];D.words={};D.words[l+':one']={w:'one',l,s:1,lv:1,tr:'bir',addAt:1};const t='one green house. one river.',Q=[{a:0,b:5,t:'one green house.'},{a:5,b:9,t:'one river.'}];
 D.texts=[0,1].map(i=>({id:'t'+i+l+v,l,c:'c',n:'Ders '+i,t,...(v?{yt:'https://youtu.be/dQw4w9WgXcQ',cues:Q}:{})}));cur=0;openL(0,!v);await new Promise(r=>setTimeout(r,500));if(!v){setMode(read);await new Promise(r=>setTimeout(r,200))}},[v,l,auto,th,read]);
 await p.evaluate(v=>v?vlFinish():rdFinish(),v);await W(400)};
for(const [v,l,read] of [[0,'en','read'],[0,'de','sent'],[0,'es','scroll'],[1,'en',''],[1,'de','']]){const tag=[w,v?'video':'metin',l,read].join(' ');
 await setup(v,l,false,read);let s=await st();assert(s.fin&&s.done,tag);assert.deepEqual(s.s,[0,0,0],tag+' ayar kapalı: mavi kalır (A21)');assert(/3 mavi kelime kaldı/.test(s.t),tag+s.t);
 const g=await p.evaluate(()=>{const R=e=>e.getBoundingClientRect(),B=[...document.querySelectorAll('.lxfin-blue button')].map(R),x=R(document.querySelector('.lxfin-blue'));return{h:B.map(r=>r.height),eq:Math.abs(B[0].width-B[1].width)<1&&Math.abs(B[0].height-B[1].height)<1&&Math.abs(B[0].top-B[1].top)<1,sym:Math.abs((B[0].left-x.left)-(x.right-B[1].right))<1,ov:document.documentElement.scrollWidth<=innerWidth,cut:[...document.querySelectorAll('.lxfin-blue button')].every(e=>e.scrollWidth<=e.clientWidth+1),up:x.bottom<=R(document.querySelector('.lx-fin-study')).top+1}});
 assert(g.h.every(y=>y>=48)&&g.eq&&g.sym&&g.ov&&g.cut&&g.up,tag+JSON.stringify(g));if(process.env.SHOT&&l==='en')await p.screenshot({path:`${process.env.SHOT}${w}-${v}-a.png`});
 // topluca bildim + geri al
 await p.locator('.fb-ok').click();await W(250);s=await st();assert.deepEqual(s.s,[2,2,2],tag);assert.equal(s.one,1,'öğrenilen kelimeye dokunmaz');assert(/3 mavi kelime bilinen oldu/.test(s.t),tag+s.t);assert(await p.evaluate(()=>lxAutoKnown(D.words[lang()+':river'])),'S8: hazırlama sırasına girmez');
 if(process.env.SHOT&&l==='en')await p.screenshot({path:`${process.env.SHOT}${w}-${v}-b.png`});
 await p.locator('.fb-un').click();await W(250);s=await st();assert.deepEqual(s.s,[0,0,0],tag+' geri al');assert(/3 mavi/.test(s.t));
 // gözden geçir: yalnız maviler; biri bilindi, biri seviye 2; kapatınca ders sonuna dön
 await p.locator('.fb-rv').click();await W(300);const li=await p.evaluate(()=>[...document.querySelectorAll('.lesson-words-list:not(.lw-res) [data-j]')].filter(e=>!e.hidden).map(e=>e.dataset.k+':'+e.querySelector('b').textContent));assert.deepEqual(li,['blue:green','blue:house','blue:river'],tag+li);
 if(process.env.SHOT&&l==='en')await p.screenshot({path:`${process.env.SHOT}${w}-${v}-c.png`});
 const row=t=>p.locator('.lesson-words-list:not(.lw-res) .lw-blue',{hasText:t});await row('green').locator('[data-q="5"]').click();await W(250);await row('house').locator('[data-q="2"]').click();await W(300);assert((await st()).sheet,tag+' liste açık kalır');
 assert.equal(await p.locator('.lesson-words-close').getAttribute('aria-label'),'Ders sonuna dön');await p.locator('.lesson-words-close').click();await W(400);s=await st();assert(s.fin&&!s.sheet,tag+' ders sonuna döner');assert.deepEqual(s.s,[2,1,0],tag);assert(/1 mavi kelime kaldı/.test(s.t),tag+s.t);
 // listeden kart → kart kapanınca liste → geri tuşu → ders sonu
 await p.locator('.fb-rv').click();await W(300);await row('river').locator('b').click();await W(500);assert(await p.evaluate(()=>!!document.querySelector('#sh').childElementCount),tag+' kart');await p.evaluate(()=>_cardClose());await W(500);assert((await st()).sheet,tag+' kart kapanınca liste');
 await p.goBack().catch(()=>{});await W(600);s=await st();assert(s.fin&&!s.sheet,tag+' geri tuşu ders sonuna döner '+JSON.stringify(s));assert.equal(await p.evaluate(()=>!!window._lwFin),false);
 // hepsi bitince kutu görünmez (yeniden açılışta)
 await p.evaluate(()=>{lxFinBlueRows(D.texts[cur]).forEach(r=>D.words[r.key]={w:r.t,s:2});DV++;tab==='vlesson'?vlFinishShow(D.texts[cur],0):lessonFinishShow(D.texts[cur],0)});assert.equal((await st()).t,'',tag);
 // derste liste normal açılırsa eski davranış
 await p.evaluate(()=>{document.getElementById('sh2')?.remove();draw();lwFilter='all';lessonWordsPanel()});assert.equal(await p.locator('.lesson-words-close').getAttribute('aria-label'),'Kapat');await p.locator('.lesson-words-close').click();await W(300);assert(!(await st()).fin,tag)}
assert.deepEqual(er,[]);await p.close();console.log('ok',w,th)}
console.log('PASS ders-sonu-mavi-v1083');await b.close()})().catch(e=>{console.error(e);process.exit(1)})
