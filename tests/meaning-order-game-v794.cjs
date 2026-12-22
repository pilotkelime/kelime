// v794: Kelime/Sözlük penceresi anlam seçimi + sürükleyerek sıra, alt menüler, Kelime listesi seçenekleri, Seviye modu Cümle kur oyunu. en/de/ru.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:412,height:838},deviceScaleFactor:+process.env.DSF||1,isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});const S=process.env.SHOT,shot=n=>S&&p.screenshot({path:S+'/'+n+'.png'}),W=ms=>p.waitForTimeout(ms);
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const T={en:['The old keeper sleeps.','keeper','bekçi','a person who guards'],de:['Der alte Wärter schläft.','wärter','bekçi','guard • der Hüter'],ru:['Старый сторож спит.','сторож','bekçi','guard • охранник']};
for(const l of ['en','de','ru']){
 await p.evaluate(([l,t])=>{window.speak=()=>{};lessonWordStudy=null;D.readerPrefs={};applyReaderPrefs();D.words={};D.words[l+':'+t[1]]={w:t[1],l,tr:t[2],en:t[3],s:1,lv:2,ex:t[0]};D.lang=l;setAppLang(l);DV++;D.courses=[{id:'c',l,n:'K'}];D.texts=[{id:'m'+l,l,c:'c',n:'Ders',t:t[0],trs:{0:'Yaşlı bekçi uyuyor.'}}];save();go('settings')},[l,T[l]]);await W(300);
 await p.evaluate(()=>{lxOpenLessonSettings();const d=document.getElementById('lxLessonSettings');d.querySelector('.lx-ls-sec[data-k=words]>summary').click()});await W(250);
 const subs=await p.evaluate(()=>[...document.querySelectorAll('.lx-ls-sub')].map(x=>x.dataset.k+x.open));assert.deepEqual(subs,['bluefalse','pkfalse','dcfalse']);if(l==='de')await shot('words');
 await p.evaluate(()=>document.querySelector('.lx-ls-sub[data-k=blue]>summary').click());await W(200);if(l==='de')await shot('blue');
 for(const w of ['pk','dc']){await p.evaluate(w=>document.querySelector('.lx-ls-sub[data-k='+w+']>summary').click(),w);await W(250);
  assert.equal(await p.evaluate(()=>document.querySelectorAll('.lx-ls-sub[open]').length),1,'tek alt menü açık');
  const h=p.locator('.lx-ord[data-w='+w+'] [data-k=en] .lx-ord-h');await h.scrollIntoViewIfNeeded();const r=await h.boundingBox();await p.mouse.move(r.x+20,r.y+20);await p.mouse.down();await p.mouse.move(r.x+20,r.y-10,{steps:4});await p.mouse.move(r.x+20,r.y-45,{steps:4});if(l==='de'&&w==='dc')await shot('drag');await p.mouse.up();await W(100);
  assert.equal(await p.evaluate(w=>Math.round(document.querySelector('.lx-ord[data-w='+w+'] input').getBoundingClientRect().width),w),44,'anahtar biçimi');
  assert.deepEqual(await p.evaluate(w=>readerPrefs()[w+'Order'],w),['en','tr','syn'],w+' sürükleme');assert.deepEqual(await p.evaluate(w=>[...document.querySelector('.lx-ord[data-w='+w+']').children].map(e=>e.dataset.k+e.style.transform),w),['en','tr','syn'])}
 await p.evaluate(()=>{document.getElementById('lxLessonSettings').close();openL(0,true);setMode('read')});await W(500);
 const peek=async()=>{await p.evaluate(w=>{lxPeekClose();[...document.querySelectorAll('#txt .w')].find(e=>e.textContent.toLowerCase()===w).click()},T[l][1]);await W(300);return p.evaluate(()=>[...document.querySelectorAll('#lxpk .lxpk-mean .lxpk-row')].map(e=>e.className.replace('lxpk-row ','')+':'+e.querySelector('b,small').textContent))};
 const syn=l==='en'?null:T[l][3].split(' • ')[1],en=T[l][3].split(' • ')[0];
 assert.deepEqual(await peek(),['main:'+en,'en trr:bekçi',...(syn?['en syn:'+syn]:[])]);if(l==='de')await shot('peek');
 await p.evaluate(()=>{D.readerPrefs={...readerPrefs(),pkEn:false}});assert.equal((await peek())[0],'main:bekçi');
 await p.evaluate(()=>{D.readerPrefs={...readerPrefs(),pkTr:false,pkEn:false,pkSyn:false}});assert.equal((await peek()).length,1,'hepsi kapalıyken bir anlam kalır');await p.evaluate(()=>lxPeekClose());
 const cardRows=()=>p.evaluate(([w,l])=>{card(w,'',l);return[...document.querySelectorAll('#ankim>div')].map(e=>e.className+':'+e.textContent)},[T[l][1],l]);
 let c=await cardRows();assert.equal(c[0],'aen mn1:'+en);assert.equal(c[1],'atr mn2:bekçi');assert.equal(c.length,syn?3:2);if(l==='de'){await W(400);await shot('card')}
 await p.evaluate(()=>{document.getElementById('sh').innerHTML='';D.readerPrefs={...readerPrefs(),dcOrder:['tr','en','syn']}});c=await cardRows();assert.deepEqual(c,['atr:bekçi','aen:'+T[l][3]],'varsayılan eski görünüm');await p.evaluate(()=>{document.getElementById('sh').innerHTML=''});
 const row=o=>p.evaluate(([o,k])=>{D.readerPrefs={...readerPrefs(),dcOrder:o};const d=document.createElement('div');d.innerHTML=rowHtml(k,D.words[k]);return d.querySelector('.di>span:last-child').textContent},[o,l+':'+T[l][1]]);assert.equal(await row(['en','tr','syn']),en);assert.equal(await row(['tr','en','syn']),'bekçi');
 await p.evaluate(()=>{window.readerPrefTab='read';window.rpSecOpen={read:'KELİME PENCERESİ'};readerPrefsMenu()});await W(300);assert.equal(await p.locator('#sh2 .lx-ord-row').count(),3);if(l==='de')await shot('inlesson');await p.evaluate(()=>document.getElementById('sh2').remove());
 // kelime listesi
 await p.evaluate(()=>{setMode('sent')});await W(500);const vis=()=>p.evaluate(()=>['.vsw:not(.vsnew):not(.vspk)','.vsw:not(.vsnew):not(.vspk) small'].map(q=>{const e=document.querySelector('#v '+q);return !!e&&e.getClientRects().length>0}));assert.deepEqual(await vis(),[true,true]);
 await p.evaluate(()=>lxLSet('rp','lsM',false));assert.deepEqual(await vis(),[true,false]);await p.evaluate(()=>lxLSet('rp','lsY',false));assert.deepEqual(await vis(),[false,false]);
 // oyun
 await p.evaluate(l=>{studyDeckOpen(encodeURIComponent('@L:'+l));setMode('build')},l);await W(300);assert.equal(await p.locator('.sbg-grid button').count(),10);if(l==='de')await shot('levels');
 const play=n=>p.evaluate(async n=>{const go=async()=>{for(const x of q.sb.tk)[...document.querySelectorAll('#sbBank .sb-t')].find(e=>!e.disabled&&e.textContent===x).click();document.getElementById('sc').click()};for(let i=0;i<10;i++){if(i<n)await go();else sbCheck(true);if(!q.done)throw new Error('bitmedi '+i);smNext()}return document.querySelector('.sm').textContent},n);
 await p.locator('.sbg-go').click();if(l==='de')await shot('game');assert(/%90/.test(await play(9)));assert.equal(await p.evaluate(l=>D.sbLv[l][0],l),90);if(l==='de')await shot('end');
 await p.locator('.sm-foot .known').click();assert.equal(await p.evaluate(()=>q.lv),1);assert(/%50/.test(await play(5)));assert(!await p.locator('.sm-foot .known').count(),'%80 altında geçilmez');await p.evaluate(()=>{q=null;draw()});assert.equal(await p.locator('.sbg-grid button.on').getAttribute('aria-label').then(x=>x.slice(0,2)),'2.');
 // başka doğru diziliş kabul
 const alt=await p.evaluate(l=>{for(let n=0;n<10;n++){const L=sblRows(n,l),i=L.findIndex(r=>r.alt.length&&sbChunks(r.t).length===r.t.split(' ').length);if(i<0)continue;sbGameStart(n);q.i=i;draw();const left=[...q.sb.tk.keys()];for(const w of sbChunks(L[i].alt[0])){const j=left.find(x=>sbNorm(q.sb.tk[x])===sbNorm(w));left.splice(left.indexOf(j),1);sbPick(j)}sbCheck();return[q.sbOk,document.querySelectorAll('.sb-t.bad').length]}return null},l);if(l!=='en')assert.deepEqual(alt,[true,0]);
 // en uzun cümle ekrana sığar
 const fit=await p.evaluate(()=>{sbGameStart(9);let ok=[];for(let i=0;i<10;i++){q.i=i;draw();ok.push(document.getElementById('sc').getBoundingClientRect().bottom<=innerHeight&&document.scrollingElement.scrollWidth<=innerWidth)}return ok});assert(fit.every(Boolean),l+' '+fit);
}
assert.deepEqual(er,[]);console.log('PASS meaning-order-game');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
