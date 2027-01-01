// Ders ayarları menüsü: başlık seçili sekmeyi gösterir; Ders sekmesinde kursa git; Çalış sekmesinde çalışma ekranındaki tüm modlar aynı sırayla ve her biri bu dersin kelimeleriyle açılır
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
const r=await p.evaluate(async()=>{D.lang='en';D.courses=[{id:'c1',l:'en',n:'Animal Farm',at:1}];D.texts=[{id:'t1',l:'en',c:'c1',n:'Chapter 1',t:'A white stripe down his nose.',at:1,done:false},{id:'t2',l:'en',c:'c1',n:'Chapter 0',t:'Old text.',at:0,done:true}];openL(0);await new Promise(r=>setTimeout(r,500));
 const o={};for(const t of ['read','lesson','study','theme']){window.readerPrefTab=t;readerPrefsMenu();o[t]=document.querySelector('#sh2 .reader-prefs-head small').textContent}
 window.readerPrefTab='study';readerPrefsMenu();o.modes=[...document.querySelectorAll('#sh2 .rp-study-modes button span')].map(b=>b.textContent.trim()).join(',');
 window.readerPrefTab='lesson';readerPrefsMenu();o.course=[...document.querySelectorAll('#sh2 .rp-lesson-acts button')].map(b=>b.textContent.trim());
 [...document.querySelectorAll('#sh2 .rp-lesson-acts button')].find(b=>/^Biten dersler$/.test(b.textContent.trim())).click();await new Promise(r=>setTimeout(r,400));o.tab=tab;o.done=document.querySelectorAll('.lesson-jump .lj-row').length===1;document.getElementById('sh2').remove();const W=['white','stripe','nose','down','his','cat','dog','sun','sky','tree'];W.forEach((w,i)=>D.words['en:'+w]={w,l:'en',s:1,lv:1,tr:'anlam'+i,ex:'The '+w+' is here today.',sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0}});D.texts[0].t=W.map(w=>'The '+w+' is here today.').join(' ');
 o.err=[];for(const k of ['learn','fc','cloze','match','test','write','dict','fast','weak']){try{openL(0);lessonStudyMode(k);await new Promise(r=>setTimeout(r,150));const t=document.getElementById('p').textContent;if(!t.trim())o.err.push(k+':boş')}catch(e){o.err.push(k+':'+e.message)}}return o});
console.log(JSON.stringify(r));
chk('başlık sekmeye göre',r.read==='OKUMA'&&r.lesson==='DERS'&&r.study==='ÇALIŞ'&&r.theme==='GÖRÜNÜM');
chk('Çalış: tüm modlar aynı sırayla',r.modes==='Öğren,Kart,Test,Boşluk,Yaz,Dikte,Söyle,Cümle kur,Eşleştir,Hızlı,Zayıf');
chk('Ders: kursa git + biten dersler',/Kurstaki derslere git/.test(r.course[0])&&/^Biten dersler$/.test(r.course[1]));
chk('biten derslere gidildi',r.tab==='lesson'&&r.done);
chk('her mod bu derste açılır: '+r.err.join('|'),!r.err.length);
chk('hata yok',!errs.filter(e=>!/serviceWorker/.test(e)).length);console.log(ok?'OK reader-menu-tabs':'FAIL');await b.close();process.exit(ok?0:1)})();
