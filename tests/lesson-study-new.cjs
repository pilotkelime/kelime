// Dersin kelimelerini çalış (kelimeler penceresi ve ayarlar > Çalış): yeni Çalışma ekranı açılır (10 mod üstte), yalnız bu dersin kelimeleri sorulur, mod değişince de kapsam korunur, ✕ derse döndürür; kelimeler penceresinde 9 kutucuk
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
await p.route(/translate|wiktionary|youtube|googleapis|ytimg|wikipedia|mymemory/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{D.lang='en';const W={};['court','statute','liability','provision','expose','disclosure'].forEach((w,i)=>W['en:'+w]={w,l:'en',s:1,lv:1+(i%4),tr:'anlam'+i,ex:'The '+w+' is here.',sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0}});['dog','cat','sun','tree'].forEach(w=>W['en:'+w]={w,l:'en',s:1,lv:2,tr:'başka',sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0}});D.words=W;
 D.courses=[{id:'c1',l:'en',n:'K'}];D.texts=[{id:'t1',l:'en',c:'c1',n:'BBC',t:'The court said the statute and liability provision could expose the disclosure.'}];save();openL(0,true);await new Promise(r=>setTimeout(r,500));
 const o={};lessonWordsPanel();await new Promise(r=>setTimeout(r,300));window.lwFilter='lq';lessonWordsPanel();await new Promise(r=>setTimeout(r,300));const bs=[...document.querySelectorAll('.lesson-study-actions button')];o.tiles=bs.map(b=>(b.querySelector('span')||b).textContent.trim()).join(',');
 bs.find(b=>b.dataset.study==='test').click();await new Promise(r=>setTimeout(r,500));o.tab=tab;o.mode=mode;o.modes=[...document.querySelectorAll('#studyModes button')].map(b=>(b.getAttribute('onclick').match(/setMode\('(\w+)'\)/)||[])[1]).join();
 const pool=pool0().map(w=>w.w).sort();o.pool=pool.join(',');setMode('cloze');await new Promise(r=>setTimeout(r,300));o.pool2=pool0().map(w=>w.w).sort().join(',');o.cloze=document.getElementById('p').textContent.trim().length>0;
 document.querySelector('.study-back').click();await new Promise(r=>setTimeout(r,500));o.back=tab;o.lws=lessonWordStudy;
 // ayarlar > Çalış
 window.readerPrefTab='study';readerPrefsMenu();await new Promise(r=>setTimeout(r,200));[...document.querySelectorAll('#sh2 .rp-study-modes button')].find(b=>/Dikte/.test(b.textContent)).click();await new Promise(r=>setTimeout(r,400));o.tab2=tab;o.mode2=mode;o.pool3=pool0().map(w=>w.w).sort().join(',');
 // destelerden açılan çalışma ders kapsamını taşımaz
 studyDeckOpen('');await new Promise(r=>setTimeout(r,300));o.deckPool=pool0().length;return o});
console.log(JSON.stringify(r),errs.slice(0,2));
const L='court,disclosure,expose,liability,provision,statute';
chk('kelimeler penceresinde 10 kutucuk aynı sırada (v793: Cümle kur eklendi)',r.tiles==='Öğren,Kart,Boşluk,Cümle kur,Eşleştir,Test,Yaz,Dikte,Hızlı,Zayıf');
chk('yeni Çalışma ekranı açıldı (10 mod; v965/v967 kılavuz G1: Gramer mod çubuğunda)',r.tab==='study'&&r.mode==='test'&&r.modes==='learn,fc,cloze,gram,match,test,write,dict,fast,weak');
chk('yalnız bu dersin kelimeleri, mod değişince de',r.pool===L&&r.pool2===L&&r.cloze);
chk('✕ derse döndürür',r.back==='lesson'&&r.lws===null);
chk('ayarlar > Çalış da aynı ekran ve kapsam',r.tab2==='study'&&r.mode2==='dict'&&r.pool3===L);
chk('destelerden açılan çalışma tüm kelimeler',r.deckPool>=10);
chk('hata yok',!errs.filter(e=>!/onerror|serviceWorker/.test(e)).length);
console.log(ok?'OK lesson-study-new':'FAIL');await b.close();process.exit(ok?0:1)})();
