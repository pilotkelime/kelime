// v1204 (L56): Dinle ve tekrar et çubuğunda "Türkçeden söyle": Türkçesi Türkçe sesle okunur, cümle gizli, ders dilinde söylenir, konuşma tanıma karşılaştırır, doğrusu açılıp okunur. Metin ve video dersi, en/de, 360 ve 412 px.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});const SHOT=process.env.SHOT;
for(const w of [360,412]){
const ctx=await b.newContext({viewport:{width:w,height:780},isMobile:true,hasTouch:true,serviceWorkers:'block'});const p=await ctx.newPage();const er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});const W=ms=>p.waitForTimeout(ms);
await p.addInitScript(()=>{window._said=[];let t=0;const y={speaking:false,pending:false,paused:false,getVoices:()=>[],addEventListener(){},removeEventListener(){},resume(){},pause(){},cancel(){clearTimeout(t);y.speaking=false},speak(u){_said.push([u.text,u.lang]);y.speaking=true;clearTimeout(t);t=setTimeout(()=>{y.speaking=false;u.onend&&u.onend()},300)}};Object.defineProperty(window,'speechSynthesis',{value:y,configurable:true});
 window._heard=[];window._recLang=[];window.webkitSpeechRecognition=function(){const r=this;r.start=()=>{_recLang.push(r.lang);setTimeout(()=>{const h=_heard.shift();if(h==null){r.onend&&r.onend();return}r.onresult&&r.onresult({results:[h.map(x=>({transcript:x}))]});r.onend&&r.onend()},250)};r.abort=()=>{};r.stop=()=>{}}});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const T={en:['We live in the city.','It rains today.'],de:['Wir wohnen in der Stadt.','Es regnet heute.']},TR=['Şehirde yaşıyoruz.','Bugün yağmur yağıyor.'];
const ph=(x,ms=9000)=>p.waitForFunction(x=>document.querySelector('#shad')?.dataset.ph===x,x,{timeout:ms}),head=()=>p.evaluate(()=>document.querySelector('#shad .sh-t b').textContent),heard=()=>p.evaluate(()=>document.querySelector('#shad .sh-heard')?.textContent||'');
for(const l of ['en','de']){
 await p.evaluate(([l,s,tr])=>{D.lang=l;setAppLang(l);D.words={};D.shad={n:3,k:1,rec:0};D.courses=[{id:'c',l,n:'K'}];D.texts=[{id:'v'+l,l,c:'c',n:'Video',yt:'https://youtu.be/dQw4w9WgXcQ',t:s.join(' '),cues:s.map((t,i)=>({a:i*2,b:i*2+2,t,tr:tr[i]}))},{id:'t'+l,l,c:'c',n:'Metin',t:s.join(' '),trs:{0:tr[0],1:tr[1]}}];save();openL(1,true);setMode('read');window._said=[]},[l,T[l],TR]);await W(300);
 // menüde iki ayrı seçenek, aynı bölümde
 const mm=await p.evaluate(()=>{const h=SHAD_BTN();return[(h.match(/<button/g)||[]).length,/Dinle ve tekrar et/.test(h),/Türkçeden söyle/.test(h)]});assert.deepEqual(mm,[2,true,true],'ALIŞTIRMA: iki seçenek');
 // 1. cümle: doğru söylendi (ikinci tahmin daha iyi)
 await p.evaluate(s=>{_heard.push(['we leave in a city',s])},T[l][0]);
 await p.evaluate(()=>lxShadow.start('tr'));await ph('listen');assert.match(await head(),/Türkçesini dinle/);
 assert.deepEqual(await p.evaluate(()=>_said.at(-1)),[TR[0],'tr'],'Türkçesi Türkçe sesle');
 assert(await p.evaluate(()=>document.body.classList.contains('shad-hide')),'Türkçesi okunurken cümle gizli');
 await ph('say');assert.match(await head(),new RegExp(l==='en'?'İngilizce söyle':'Almanca söyle'));
 assert(await p.evaluate(()=>document.body.classList.contains('shad-hide')),'söylerken cümle gizli');
 await p.waitForFunction(()=>/Doğrusu/.test(document.querySelector('#shad .sh-t b').textContent),null,{timeout:9000});
 assert.equal(await p.evaluate(()=>_recLang.at(-1)),l==='en'?'en-US':'de-DE','ders dilinde dinler');
 assert.match(await heard(),/%100 tuttu/);assert(!(await p.evaluate(()=>document.body.classList.contains('shad-hide'))),'doğrusu açık');
 await W(80);assert.deepEqual(await p.evaluate(()=>_said.at(-1)[0]),T[l][0],'asıl cümle okunur');
 if(SHOT&&l==='de'&&w===360)await p.screenshot({path:SHOT+'/tr-cumle.png'});
 const ov=await p.evaluate(()=>{const b=document.querySelector('#shad').getBoundingClientRect();return b.left>=-1&&b.right<=innerWidth+1});assert(ov,'taşma yok');
 // 2. cümleye geçer, tek tur (n:3 olsa da)
 await p.evaluate(()=>{_heard.push(['it is raining'])});
 await p.waitForFunction(()=>/Cümle 2 \/ 2/.test(document.querySelector('#shad .sh-t small').textContent),null,{timeout:9000});
 assert(!/tekrar/.test(await p.evaluate(()=>document.querySelector('#shad .sh-t small').textContent)),'tekrar sayısı yok');
 await p.waitForFunction(()=>/Doğrusu/.test(document.querySelector('#shad .sh-t b').textContent),null,{timeout:9000});
 const h2=await heard();assert.match(h2,/Duyduğum: it is raining/);assert.match(h2,/%\d+ tuttu/);
 await p.evaluate(()=>lxShadow.stop());
 // duyulmadı
 await p.evaluate(()=>{_heard.push(null);lxShadow.start('tr')});await p.waitForFunction(()=>/Doğrusu/.test(document.querySelector('#shad .sh-t b')?.textContent||''),null,{timeout:9000});assert.match(await heard(),/Duyamadım/);await p.evaluate(()=>lxShadow.stop());
 // Türkçesi yoksa durur
 await p.evaluate(()=>{D.texts[1].trs={};lxShadow.start('tr')});await ph('pause');assert.match(await head(),/Duraklatıldı/);await p.evaluate(()=>lxShadow.stop());
 // eski mod bozulmadı
 await p.evaluate(()=>lxShadow.start());await ph('listen');assert.match(await head(),/^\W*Dinle$/);assert.equal(await p.evaluate(()=>lxShadow.kind()),'sh');await p.evaluate(()=>lxShadow.stop());
 // video dersi: Türkçesi TTS ile, doğrusu videodan
 await p.evaluate(()=>{_heard.push(['x']);D.vlMode='scroll';openL(0)});await W(400);await p.evaluate(()=>{window._t=0;window._pl=false;window._iv&&clearInterval(_iv);window._iv=setInterval(()=>{if(_pl)_t+=.05},50);yp={getCurrentTime:()=>_t,getDuration:()=>300,seekTo:t=>{_t=t},getPlayerState:()=>_pl?1:2,playVideo(){_pl=true},pauseVideo(){_pl=false},setPlaybackRate(){}}});
 await p.evaluate(()=>lxShadow.start('tr'));await ph('listen');assert.deepEqual(await p.evaluate(()=>_said.at(-1)),[TR[0],'tr'],'video: Türkçesi telefon sesiyle');assert(!(await p.evaluate(()=>_pl)),'Türkçesi okunurken video durur');await p.waitForFunction(()=>/Doğrusu/.test(document.querySelector('#shad .sh-t b').textContent),null,{timeout:9000});await W(300);assert(await p.evaluate(()=>_pl&&_t<2.1),'doğrusu videodan çalar');await p.evaluate(()=>{lxShadow.stop();clearInterval(_iv)});
}
assert.deepEqual(er,[]);await ctx.close()}
await b.close();console.log('turkceden-soyle-cumle-v1204 ok')})().catch(e=>{console.error(e);process.exit(1)});
