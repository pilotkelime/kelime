// v796: "Dinle ve tekrar et" modu (metin + video), Sözlük listesi ayarları, bölüm başına varsayılan ayar. en/de/ru, 412/360.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const S=process.env.SHOT;
for(const width of [412,360]){const p=await(await b.newContext({viewport:{width,height:838},deviceScaleFactor:+process.env.DSF||1,isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});const W=ms=>p.waitForTimeout(ms),shot=n=>S&&width===412&&p.screenshot({path:S+'/'+n+'.png'});
await p.addInitScript(()=>{window._said=[];let t=0;const y={speaking:false,pending:false,paused:false,getVoices:()=>[],addEventListener(){},removeEventListener(){},resume(){},pause(){},cancel(){clearTimeout(t);y.speaking=false},speak(u){_said.push(u.text);y.speaking=true;clearTimeout(t);t=setTimeout(()=>{y.speaking=false;u.onend&&u.onend()},500)}};Object.defineProperty(window,'speechSynthesis',{value:y,configurable:true})});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const T={en:['We live in the city.','My brother reads a very long book.','It rains today.'],de:['Wir wohnen in der Stadt.','Mein Bruder liest ein langes Buch.','Es regnet heute.'],ru:['Мы живём в городе.','Мой брат читает длинную книгу.','Сегодня идёт дождь.']};
const ph=(x,ms=6000)=>p.waitForFunction(x=>document.querySelector('#shad')?.dataset.ph===x,x,{timeout:ms}),info=()=>p.evaluate(()=>document.querySelector('#shad .sh-t small').textContent);
for(const l of ['en','de','ru']){
 await p.evaluate(([l,s])=>{D.lang=l;setAppLang(l);D.words={};D.shad=null;D.readerPrefs={gloss:'all'};D.courses=[{id:'c',l,n:'K'}];D.texts=[{id:'v'+l,l,c:'c',n:'Video',yt:'https://youtu.be/dQw4w9WgXcQ',t:s.join(' '),cues:s.map((t,i)=>({a:i*2,b:i*2+2,t,tr:'Çeviri'}))},{id:'t'+l,l,c:'c',n:'Metin',t:s.join(' ')}];save();openL(1,true);setMode('read')},[l,T[l]]);await W(300);
 // metin dersi: menüden aç
 await p.evaluate(()=>rdModeMenu(document.querySelector('.rd-pills button')||document.body));await p.locator('#vmm button',{hasText:'Dinle ve tekrar et'}).click();await ph('listen');assert.equal(await p.evaluate(()=>mode),'sent');assert.match(await info(),/Cümle 1 \/ 3 · 1\. tekrar \/ 2/);
 await ph('say');if(l==='de')await shot('s-text');const bx=await p.evaluate(()=>{const r=document.querySelector('#shad').getBoundingClientRect();return[r.left,innerWidth-r.right,innerHeight-r.bottom,[...document.querySelectorAll('#shad button')].every(e=>e.scrollWidth<=e.clientWidth+1),document.scrollingElement.scrollWidth<=innerWidth]});assert(Math.abs(bx[0]-bx[1])<1&&bx[2]>=0&&bx[3]&&bx[4],'panel '+bx);
 await ph('listen');assert.match(await info(),/Cümle 1 \/ 3 · 2\. tekrar/);const said=await p.evaluate(()=>_said.slice(-2));assert.deepEqual(said,[T[l][0],T[l][0]]);
 await p.click('#shad [aria-label="Sonraki cümle"]');assert.match(await info(),/Cümle 2 \/ 3 · 1/);assert(await p.evaluate(s=>document.querySelector('#txt').textContent.replace(/\s+/g,' ').includes(s.split(' ')[0]),T[l][1]),'ekranda sıradaki cümle');
 await p.click('#shad .sh-p');await ph('pause');const n0=await p.evaluate(()=>_said.length);await W(900);assert.equal(await p.evaluate(()=>_said.length),n0,'duraklatınca susar');
 await p.locator('#shad .sh-o button').nth(0).click();assert.equal(await p.evaluate(()=>D.shad.n),3);await p.locator('#shad .sh-o button').nth(2).click();await p.click('#shad .sh-p');await ph('listen');assert(await p.evaluate(()=>document.body.classList.contains('shad-hide')&&/blur/.test(getComputedStyle(document.querySelector('#txt')).filter)),'dinlerken metin gizli');await ph('say');assert(!await p.evaluate(()=>document.body.classList.contains('shad-hide')),'söylerken metin açık');
 await p.evaluate(()=>setMode('read'));await W(700);assert(!await p.evaluate(()=>!!document.getElementById('shad')),'mod değişince kapanır');
 // video
 await p.evaluate(()=>{D.shad=null;D.vlMode='scroll';openL(0)});await W(400);await p.evaluate(()=>{window._t=0;window._pl=false;window._iv&&clearInterval(_iv);window._iv=setInterval(()=>{if(_pl)_t+=.05},50);yp={getCurrentTime:()=>_t,getDuration:()=>300,seekTo:t=>{_t=t},getPlayerState:()=>_pl?1:2,playVideo(){_pl=true},pauseVideo(){_pl=false},setPlaybackRate(){}}});
 await p.evaluate(()=>vlModeMenu(document.querySelector('.vtop')));if(l==='de')await shot('s-menu');await p.locator('#vmm button',{hasText:'Dinle ve tekrar et'}).click();await ph('listen');assert.equal(await p.evaluate(()=>D.vlMode),'sent');
 await ph('say');if(l==='de')await shot('s-video');let t=await p.evaluate(()=>[_t,_pl]);assert(t[0]>1.7&&t[0]<2.3&&!t[1],'cümle sonunda durur '+t);
 await p.click('#shad [aria-label="Sonraki cümle"]');await W(200);assert.match(await info(),/Cümle 2/);t=await p.evaluate(()=>[_t,_pl,vlIdx]);assert(t[0]>=1.6&&t[0]<3&&t[1]&&t[2]===1,'ikinci cümle '+t);
 await p.click('#shad .sh-x');assert.deepEqual(await p.evaluate(()=>[!!document.getElementById('shad'),_pl,document.body.classList.contains('shad')]),[false,false,false]);
 // sözlük listesi
 await p.evaluate(l=>{clearInterval(_iv);yp=null;D.words={[l+':q']:{w:'q',l,tr:'kitap',en:'a written work',s:1,lv:1}};DV++;D.readerPrefs={gloss:'all'};applyReaderPrefs()},l);
 const row=()=>p.evaluate(l=>{const d=document.createElement('div');d.innerHTML=rowHtml(l+':q',D.words[l+':q']);return[...d.querySelectorAll('.lx-tr,.lx-en')].map(e=>e.className+'='+e.textContent)},l);
 assert.deepEqual(await row(),['lx-tr=kitap']);await p.evaluate(()=>lxTypeOpen('dict'));await W(150);if(l==='de')await shot('s-dict');
 assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('#lxType input[type=range]')].map(e=>+e.max)).then(a=>a[0]),88,'resim ilk');assert(/Kartlar arası boşluk/.test(await p.locator('#lxType').innerText()));
 await p.locator('#lxType [data-dl=En]').click();if(l==='de')await shot('s-dict2');
 assert(/Varsayılan ayar/.test(await p.locator('#lxType').innerText()));await p.locator('#lxType button',{hasText:/Kaydet|Uygula/}).click();assert.deepEqual((await row()).sort(),['lx-en=a written work','lx-tr=kitap']);
 await p.evaluate(()=>{D.readerPrefs.dlTr=false});assert.deepEqual(await row(),['lx-en=a written work']);
 // bölüm varsayılanı yalnız kendi bölümünü sıfırlar
 assert.equal(await p.evaluate(()=>{D.readerPrefs={size:24,glSize:15,appearance:{gloss:{size:15,weight:700},peek:{size:20}}};rpDef('sz');return JSON.stringify([D.readerPrefs.size??0,D.readerPrefs.glSize??0,D.readerPrefs.appearance])}),'[0,0,{"gloss":{"weight":700}}]');
}
await p.evaluate(()=>{D.theme='dark';document.documentElement.dataset.theme='dark';openL(1,true);lxShadow.start()});await ph('say');await shot('s-dark');
assert.deepEqual(er,[]);await p.close()}
console.log('PASS shadow-dict-v796');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
