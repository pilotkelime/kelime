// v759: "Cümle kur" çalışma modu — kartın örnek cümlesi karışık verilir, dokunarak sırayla kurulur. en/de/ru aynı.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),out={};window.speak=()=>{};
 const S={en:['The keeper climbed the narrow stairs every evening.','Akşam','keeper'],de:['Der Wärter stieg jeden Abend die schmale Treppe hinauf.','Akşam','Wärter'],ru:['Смотритель каждый вечер поднимался по узкой лестнице.','Akşam','смотритель']};
 for(const l of ['en','de','ru']){D.words={};D.lang=l;const [ex,tr,w]=S[l];
  D.words[l+':'+w.toLowerCase()]={w,l,s:1,lv:1,tr:'bekçi',en:'guard',ex:ex.replace(w,'<b>'+w+'</b>')+' 🏠',extr:'Bekçi her akşam dar merdivenden çıkardı.',imgs:['']};
  D.words[l+':kisa']={w:'kisa',l,s:1,lv:1,tr:'kısa',ex:'Zu kurz.'};// 2 kelime: bu moda girmez
  DV++;q=null;studyDeck='@L:'+l;lessonWordStudy={lesson:{dict:1,n:'Sözlük'},keys:Object.keys(D.words),dict:true};tab='study';mode='build';draw();await W(500);
  const o={tab:!!document.querySelector('#studyModes button.on')&&document.querySelector('#studyModes button.on').textContent,prompt:document.querySelector('.sb-q').textContent,
   bank:[...document.querySelectorAll('#sbBank .sb-t')].map(e=>e.textContent),n:q.list.length};
  const want=ex.split(' ');o.shuffled=o.bank.join(' ')!==want.join(' ');o.noEmoji=!o.bank.some(t=>/\p{Extended_Pictographic}/u.test(t));
  o.checkDisabled=document.getElementById('sc').disabled;
  // yanlış sırayla kur → bir düzeltme hakkı
  for(const t of [...want].reverse()){[...document.querySelectorAll('#sbBank .sb-t')].find(e=>!e.disabled&&e.textContent===t).click()}
  await W(50);document.getElementById('sc').click();await W(80);o.afterWrong=[q.done,document.querySelectorAll('#sbLine .sb-t').length,/Sıra tutmadı/.test(document.getElementById('sf').textContent)];
  // geri al + doğru sırayla tamamla
  while(document.querySelector('#sbLine .sb-t'))document.querySelector('#sbLine .sb-t').click();
  for(const t of want){[...document.querySelectorAll('#sbBank .sb-t')].find(e=>!e.disabled&&e.textContent===t).click()}
  document.getElementById('sc').click();await W(80);o.done=q.done;o.okFlag=q.sbOk;o.bad=q.bad;o.fb=document.getElementById('sf').textContent;
  o.fits=[...document.querySelectorAll('.sb-t,.sm-foot button')].every(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1&&r.height>=44});o.ov=document.scrollingElement.scrollWidth-innerWidth;
  // yeni tur: hatasız kur → doğru sayılır
  q=null;draw();await W(300);for(const t of want){[...document.querySelectorAll('#sbBank .sb-t')].find(e=>!e.disabled&&e.textContent===t).click()}document.getElementById('sc').click();await W(80);
  o.clean=[q.sbOk,q.ok,/Doğru/.test(document.querySelector('.lx-pop')?.textContent||'')];
  // ipucu sıradaki doğru kelimeyi koyar
  q=null;draw();await W(300);document.querySelector('[onclick="sbHint()"]').click();await W(50);o.hint=document.querySelector('#sbLine .sb-t').textContent===want[0];
  out[l]=o}
 return out});
for(const l of ['en','de','ru']){const x=r[l];console.log(l,JSON.stringify(x));
 assert.strictEqual(x.tab,'Cümle kur');assert.strictEqual(x.n,1,l+': yalnız 3–14 kelimelik cümlesi olan kart');assert(/Bekçi her akşam/.test(x.prompt),l+': soru cümlenin Türkçesi');
 assert(x.shuffled&&x.noEmoji&&x.checkDisabled,l+': karışık, emojisiz, eksikken kontrol kapalı');
 assert.deepStrictEqual(x.afterWrong,[false,0,true],l+': ilk yanlışta düzeltme hakkı (yanlışlar geri iner)');
 assert(x.done&&x.okFlag===false&&x.bad===1&&/yardımla/.test(x.fb),l+': hatayla tamamlanan kart doğru sayılmaz');
 assert(x.fits&&x.ov<=1,l+': kutular ekranda ve en az 44 px');assert.deepStrictEqual(x.clean,[true,1,true],l+': hatasız kurulan doğru sayılır');assert(x.hint,l+': ipucu')}
assert.deepStrictEqual(Object.keys(r.en),Object.keys(r.de));assert(!errs.length,errs.join());await p.screenshot({path:'/home/claude/scan/build.jpg',type:'jpeg',quality:70});console.log('OK study-build-sentence');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
