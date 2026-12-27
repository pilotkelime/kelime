// v1042: K27 DeepL'e tek, emojisiz, doğru cümle gider; O37 dış sözlükten dönünce (sayfa yeniden yüklense de) aynı kart aynı yerde açık.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const L of['en','de','ru','el'])for(const kind of['lesson','vlesson','dict']){
 const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:412,height:915}})).newPage(),E=[];p.on('pageerror',e=>E.push(e.message));await p.route(/translate|wiktionary|youtube|googleapis|accounts\.google|wikipedia/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 await p.evaluate(async([L,kind])=>{setAppLang(L);D.words={[L+':zmund']:{w:'zmund',l:L,s:1,lv:1,tr:'1. yorumlamak\n2. çevirmek',en:'1. explain\n2. translate',ex:'Ilk zmund 🧐 cumle. / Iki zmund 💬 cumle.',extr:'Bir. / İki.'},[L+':zmunded']:{w:'zmunded',l:L,s:1,lv:1,of:L+':zmund',lem:L+':zmund',tr:'yorumladı',ex:'His zmunded 🤐❓ as so.'}};D.courses=[{id:'c',l:L,n:'C'}];
  const t='Xa xb xc. The zmund was 1.5 here. Then zmunded came.';D.texts=[{id:'a',l:L,c:'c',n:'A',t,...(kind==='vlesson'?{au:'https://x.test/a.mp3',cues:[{a:0,b:3,t:'Xa xb xc.'},{a:3,b:6,t:'The zmund was 1.5 here.'},{a:6,b:9,t:'Then zmunded came.'}]}:{})}];
  if(kind==='dict')go('dict');else openL(0);await new Promise(r=>setTimeout(r,500));await flush()},[L,kind]);
 const open=(w,src)=>p.evaluate(([w,src,L])=>card(w,src,L),[w,src,L]);
 const deepl=()=>p.evaluate(()=>{const a=[...document.querySelectorAll('#sh .dict a')].find(a=>/deepl/.test(a.href));return[decodeURIComponent(a.href.split('/tr/')[1]),a.dataset.c]});
 const les=kind!=='dict';
 await open('zmund',les?'The zmund was 1.5 here.':'Ilk zmund 🧐 cumle. / Iki zmund 💬 cumle.');let d=await deepl();const w1=les?'The zmund was 1.5 here.':'Ilk zmund cumle.';assert.deepEqual([d[0].replace(/[«»]/g,''),d[1]],[w1,w1],L+kind+JSON.stringify(d));
 await open('zmunded',les?'Then zmunded came.':'His zmunded 🤐❓ as so.');d=await deepl();if(les)assert(d[0]==='Then «zmunded» came.',d[0]);d[0]=d[0].replace(/[«»]/g,'');assert(!/[🤐❓🧐]| \//u.test(d[0])&&(les?d[0]==='Then zmunded came.':/^(Ilk zmund cumle|His zmunded as so)\.$/.test(d[0])),L+kind+d);
 await p.evaluate(()=>{document.addEventListener('click',e=>{if(e.target.closest('.dict a'))e.preventDefault()});const s=document.getElementById('sh');s.scrollTop=1e4;document.querySelector('#sh .lq').scrollTop=1e4});
 const st=()=>p.evaluate(()=>({tab,w:document.querySelector('#sh .lqw')?.textContent||'',y:document.getElementById('sh').scrollTop+(document.querySelector('#sh .lq')?.scrollTop||0),k:localStorage.getItem('lexora-dict-return')}));
 const vis=()=>p.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));const click=()=>p.evaluate(()=>document.querySelector('#sh .dict a:last-child').click());
 const s0=await st();
 // 1) uygulama açık kaldı: kart durur, not silinir
 await click();assert((await st()).k);await vis();await p.waitForTimeout(500);let s=await st();assert(s.w===s0.w&&!s.k,'1'+JSON.stringify(s));
 // 2) sayfa baştan yüklendi: aynı ekran, aynı kart, aynı yer; geri = kart kapanır, ekran kalır
 await click();await p.reload();await p.waitForFunction(()=>window.booted);await p.waitForTimeout(1600);s=await st();
 assert(s.tab===s0.tab&&s.w===s0.w&&s0.y>50&&Math.abs(s.y-s0.y)<60&&!s.k,L+kind+'2'+JSON.stringify([s0,s]));
 await p.evaluate(()=>history.back());await p.waitForTimeout(500);s=await st();assert(s.tab===s0.tab&&!s.w,'2b'+JSON.stringify(s));
 // 3) kart kendiliğinden kapandıysa da açılır; kullanıcı kapatınca bir daha gelmez
 await open('zmund',les?'The zmund was 1.5 here.':'zmund');await click();await p.evaluate(()=>history.back());await p.waitForTimeout(300);await vis();await p.waitForTimeout(500);assert((await st()).w,'3');
 await p.evaluate(()=>document.querySelector('#sh #z').click());await p.waitForTimeout(300);await vis();await p.waitForTimeout(500);assert(!(await st()).w,'3b');
 await p.reload();await p.waitForFunction(()=>window.booted);await p.waitForTimeout(500);assert(!(await st()).w,'3c');
 assert(!E.length,E.join());await p.context().close()}
console.log('PASS dict-return-v1042');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)});
