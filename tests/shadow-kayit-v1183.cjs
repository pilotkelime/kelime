// v1183 (L46): Dinle ve tekrar et'te kendi sesini kaydet. Kayıt: kapalı / yalnız sesim / asıl + sesim. Metin ve video dersi, en/de, 360 px.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream','--autoplay-policy=no-user-gesture-required']});const S=process.env.SHOT;
const ctx=await b.newContext({viewport:{width:360,height:780},isMobile:true,hasTouch:true,serviceWorkers:'block',permissions:['microphone']});const p=await ctx.newPage();const er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});const W=ms=>p.waitForTimeout(ms);
await p.addInitScript(()=>{window._said=[];let t=0;const y={speaking:false,pending:false,paused:false,getVoices:()=>[],addEventListener(){},removeEventListener(){},resume(){},pause(){},cancel(){clearTimeout(t);y.speaking=false},speak(u){_said.push(u.text);y.speaking=true;clearTimeout(t);t=setTimeout(()=>{y.speaking=false;u.onend&&u.onend()},400)}};Object.defineProperty(window,'speechSynthesis',{value:y,configurable:true});
 window._tr=[];window._mine=0;const g=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);navigator.mediaDevices.getUserMedia=async c=>{if(window._deny)throw new DOMException('no','NotAllowedError');const s=await g(c);_tr.push(...s.getTracks());return s};
 const pl=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(/^blob:/.test(this.src))_mine++;return pl.call(this)}});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const T={en:['We live in the city.','It rains today.'],de:['Wir wohnen in der Stadt.','Es regnet heute.']};
const ph=(x,ms=9000)=>p.waitForFunction(x=>document.querySelector('#shad')?.dataset.ph===x,x,{timeout:ms}),head=()=>p.evaluate(()=>document.querySelector('#shad .sh-t b').textContent),info=()=>p.evaluate(()=>document.querySelector('#shad .sh-t small').textContent),said=()=>p.evaluate(()=>_said.length),mine=()=>p.evaluate(()=>_mine);
for(const l of ['en','de']){
 await p.evaluate(([l,s])=>{D.lang=l;setAppLang(l);D.words={};D.shad={n:1,k:1,rec:2};D.readerPrefs={gloss:'all'};D.courses=[{id:'c',l,n:'K'}];D.texts=[{id:'v'+l,l,c:'c',n:'Video',yt:'https://youtu.be/dQw4w9WgXcQ',t:s.join(' '),cues:s.map((t,i)=>({a:i*2,b:i*2+2,t,tr:'Çeviri'}))},{id:'t'+l,l,c:'c',n:'Metin',t:s.join(' ')}];save();openL(1,true);setMode('read');window._said=[];window._mine=0;window._tr=[]},[l,T[l]]);await W(300);
 // asıl + sesim
 await p.evaluate(()=>lxShadow.start());await ph('listen');assert.match(await head(),/^\W*Dinle$/);
 await ph('say');assert.match(await info(),/sesin kaydediliyor/);assert(await p.evaluate(()=>document.querySelector('#shad').classList.contains('sh-rec')&&document.querySelector('#shad .sh-t b').getBoundingClientRect().height<34),'kayıt işareti, başlık tek satır');
 if(l==='de'&&S)await p.screenshot({path:S+'/k-say.png'});
 const n0=await said();await p.waitForFunction(()=>/Önce asıl/.test(document.querySelector('#shad .sh-t b').textContent),null,{timeout:9000});await W(100);
 assert.equal(await said(),n0+1,'asıl ses bir kez daha');assert.equal(await p.evaluate(()=>_said.at(-1)),T[l][0]);
 await ph('mine');assert.match(await head(),/Senin sesin$/);assert.equal(await mine(),1,'kayıt çaldı');
 if(l==='de'&&S)await p.screenshot({path:S+'/k-mine.png'});
 await p.waitForFunction(()=>/Cümle 2/.test(document.querySelector('#shad .sh-t small').textContent),null,{timeout:9000});assert.equal(await p.evaluate(()=>_said.at(-1)),T[l][1],'sıradaki cümle');
 // panel: 4 ayar düğmesi iki eşit sütun, taşma yok
 const g=await p.evaluate(()=>{const bs=[...document.querySelectorAll('#shad .sh-o button')].map(e=>e.getBoundingClientRect());const P=document.querySelector('#shad').getBoundingClientRect();return{n:bs.length,w:bs.map(r=>Math.round(r.width)),l:bs[0].left-P.left,r:P.right-bs[1].right,ov:[...document.querySelectorAll('#shad button')].every(e=>e.scrollWidth<=e.clientWidth+1&&e.scrollHeight<=e.clientHeight+1),pg:document.scrollingElement.scrollWidth<=innerWidth}});
 assert.equal(g.n,4);assert(new Set(g.w).size===1,'eşit genişlik '+g.w);assert(Math.abs(g.l-g.r)<1.5,'simetrik '+g.l+' '+g.r);assert(g.ov&&g.pg,'taşma');
 // yalnız sesim
 await p.click('#shad .sh-x');assert(await p.evaluate(()=>_tr.length>0&&_tr.every(t=>t.readyState==='ended')),'kapanınca mikrofon kapanır');
 await p.evaluate(()=>{D.shad.rec=1;window._mine=0;lxShadow.start()});await ph('say');const n1=await said();await ph('mine');assert.equal(await said(),n1,'asıl ses tekrar çalmaz');assert.equal(await mine(),1);
 // düğme sırayla değişir: kapalı -> yalnız -> asıl+
 await p.click('#shad .sh-x');await p.evaluate(()=>{D.shad.rec=2;lxShadow.start()});
 const lab=()=>p.locator('#shad .sh-rc').textContent();assert.equal(await lab(),'Kayıt: asıl + sesim');await p.click('#shad .sh-rc');assert.equal(await lab(),'Kayıt: kapalı');assert.equal(await p.evaluate(()=>D.shad.rec),0);await p.click('#shad .sh-rc');assert.equal(await lab(),'Kayıt: yalnız sesim');await p.click('#shad .sh-rc');assert.equal(await lab(),'Kayıt: asıl + sesim');
 // kapalı: kayıt yok, akış eskisi gibi
 await p.click('#shad .sh-x');await p.evaluate(()=>{D.shad.rec=0;window._mine=0;window._tr=[];lxShadow.start()});await ph('say');assert.match(await head(),/Şimdi sen söyle$/);assert.doesNotMatch(await info(),/kaydediliyor/);await p.waitForFunction(()=>/Cümle 2/.test(document.querySelector('#shad .sh-t small').textContent),null,{timeout:9000});assert.equal(await mine(),0);assert.equal(await p.evaluate(()=>_tr.length),0,'kapalıyken mikrofon açılmaz');
 // izin yok: uyarı, kayıtsız devam
 await p.click('#shad .sh-x');await p.evaluate(()=>{window._deny=1;D.shad.rec=2;window._mine=0;lxShadow.start()});await p.waitForFunction(()=>/Mikrofon izni yok/.test(document.body.innerText),null,{timeout:4000});await ph('say');assert.match(await head(),/Şimdi sen söyle$/);assert.doesNotMatch(await info(),/kaydediliyor/);await p.waitForFunction(()=>/Cümle 2/.test(document.querySelector('#shad .sh-t small').textContent),null,{timeout:9000});assert.equal(await mine(),0);await p.click('#shad .sh-x');await p.evaluate(()=>{window._deny=0});
 // video dersi: asıl + sesim
 await p.evaluate(()=>{D.vlMode='scroll';D.shad.rec=2;window._mine=0;openL(0)});await W(400);await p.evaluate(()=>{window._t=0;window._pl=false;window._iv&&clearInterval(_iv);window._iv=setInterval(()=>{if(_pl)_t+=.05},50);yp={getCurrentTime:()=>_t,getDuration:()=>300,seekTo:t=>{_t=t},getPlayerState:()=>_pl?1:2,playVideo(){_pl=true},pauseVideo(){_pl=false},setPlaybackRate(){}}});
 await p.evaluate(()=>lxShadow.start());await ph('say');assert.match(await info(),/sesin kaydediliyor/);await p.waitForFunction(()=>/Önce asıl/.test(document.querySelector('#shad .sh-t b').textContent),null,{timeout:9000});await W(300);const v=await p.evaluate(()=>[_t,_pl]);assert(v[0]<2.1&&v[1],'video cümleyi yeniden çalar '+v);
 await ph('mine');assert(!(await p.evaluate(()=>_pl)),'kayıt çalarken video durur');assert.equal(await mine(),1);await p.waitForFunction(()=>/Cümle 2/.test(document.querySelector('#shad .sh-t small').textContent),null,{timeout:9000});
 await p.click('#shad .sh-x');await p.evaluate(()=>{clearInterval(_iv);yp=null});
}
assert.deepEqual(er,[]);console.log('PASS shadow-kayit-v1183');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
