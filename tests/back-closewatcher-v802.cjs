// v802: telefonun geri hareketi (CloseWatcher) yalnız en üstteki menüyü kapatır; sayfa ve geçmiş yerinde kalır. Escape masaüstü Chromium'da aynı sinyali verir. Menüler gerçek dokunuşla açılır.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const S=process.env.SHOT;
const p=await(await b.newContext({viewport:{width:412,height:838},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});const W=ms=>p.waitForTimeout(ms);
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);assert(await p.evaluate(()=>'CloseWatcher'in window));
for(const l of ['de','en','ru']){
 await p.evaluate(l=>{D.lang=l;setAppLang(l);D.words={};D.words[l+':alfa']={w:'alfa',l,tr:'bir',s:1,lv:1,sc:{t:2,due:0,ivl:1,fac:2500,reps:1}};D.courses=[{id:'c',l,n:'K'}];D.texts=[{id:'t'+l,l,c:'c',n:'T',t:'Alfa beta.'}];DV++;save();window._pop=0;if(!window._pl){window._pl=1;addEventListener('popstate',()=>window._pop++)}},l);
 // aç: fn gerçek bir dokunuşun içinde çalışır
 const tap=async fn=>{await p.evaluate(fn=>{let b=document.getElementById('_t');if(!b){b=document.createElement('button');b.id='_t';b.style.cssText='position:fixed;left:0;top:0;width:30px;height:30px;z-index:2147483647';document.body.append(b)}b.style.display='';b.onclick=()=>{b.style.display='none';eval(fn)}},fn);await p.touchscreen.tap(12,12);await W(480)};
 const top=()=>p.evaluate(()=>{const t=lxBackTarget();return t?(t.el.id||t.el.className):null}),back=async()=>{await p.keyboard.press('Escape');await W(200)};
 const one=async(scr,fn,want)=>{await tap(fn);assert(await top(),scr+' açılmadı '+fn);const h=await p.evaluate(()=>[tab,_pop]);await back();assert.equal(await top(),null,l+' '+scr+' kapandı '+fn);assert.deepEqual(await p.evaluate(()=>[tab,_pop]),h,scr+' sayfa yerinde '+fn)};
 await p.evaluate(()=>go('settings'));await W(200);await one('settings','openThemeSheet()');await one('settings','lxTrash.view()');await one('settings','lxOpenCreate()');
 await p.evaluate(()=>{go('lib');libSet('courses')});await W(200);await one('lib','libFilterSheet()');await one('lib','libSortMenu()');await one('lib',"cMenuAt('c')");await one('lib','lessonMenu(0)');
 await p.evaluate(()=>go('dict'));await W(300);await one('dict','dfSheet()');
 await p.evaluate(()=>{go('home');go('rev')});await W(200);await p.click('.rc-anki');await W(200);for(const f of['adMore()','adHelp()','adSettings()'])await one('anki',f);
 await tap('adDrawer(true)');const d=await p.evaluate(()=>{const r=document.querySelector('.ad-drawer').getBoundingClientRect(),i=document.querySelector('.ad-dhead img');return[r.width,r.height,getComputedStyle(document.querySelector('.ad-drawer')).borderTopRightRadius,i.naturalWidth>0]});assert.deepEqual(d,[320,838,'0px',true]);if(S&&l==='de')await p.screenshot({path:S+'/drawer802.png'});await back();assert(await p.evaluate(()=>!document.querySelector('#adroot.open')&&!!document.getElementById('adroot')),'çekmece kapandı, Anki kaldı');
 // iki katman: her geri bir katman
 await tap('adSettings()');await tap('adLook()');const n=await p.evaluate(()=>document.querySelectorAll('.adset,.rmenu2').length);if(n>1){await back();assert.equal(await p.evaluate(()=>document.querySelectorAll('.adset,.rmenu2').length),n-1);}await back();assert.equal(await top(),null);
 // elle kapatınca nöbetçi kalmaz
 await tap('adMore()');await tap('closeSheet()');assert.equal(await p.evaluate(()=>_cw),null);
 // ders içi: kelime penceresi ve ders menüsü
 await p.evaluate(()=>{openL(0,true)});await W(300);await one('lesson','rdMenu()');await p.touchscreen.tap(...await p.evaluate(()=>{const r=document.querySelector('#txt .w').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]}));await W(500);assert(await top(),'kelime penceresi');for(let i=0;i<3&&await top();i++)await back();await W(300);assert.deepEqual([await top(),await p.evaluate(()=>tab)],[null,'lesson']);
}
assert.deepEqual(er,[]);console.log('PASS back-closewatcher-v802');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
