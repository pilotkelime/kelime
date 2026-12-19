// Okunan cümlenin tamamını renklendirme isteğe bağlı (varsayılan kapalı, ayar Kelime takibi altında); menü kapanınca sayfa okunan cümleye döner ve takip çizgisi geri gelir
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
await p.route(/translate|wiktionary|youtube|googleapis|ytimg|wikipedia|mymemory/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{D.lang='en';D.words={};D.readerPrefs={...(D.readerPrefs||{}),wordStyle:'flow',wordFollow:true,autoFollow:true};delete D.readerPrefs.sentHl;D.vlMode='page';D.courses=[{id:'c1',l:'en',n:'K'}];const cues=[];for(let i=0;i<40;i++)cues.push({a:i*6,b:i*6+6,t:'Last of all came the cat who looked round as usual for the warmest place and finally squeezed herself in number '+i+'.',tr:'Çeviri cümlesi biraz uzun olsun diye yazıldı '+i});D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t:cues.map(c=>c.t).join(' '),cues,yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'}];D.vtr=true;save();cur=0;tab='vlesson';vlIdx=0;draw();applyReaderPrefs();
 let T=6*22+2;const YP={getCurrentTime:()=>T,getPlayerState:()=>2,getDuration:()=>240,seekTo(t){T=t},playVideo(){},pauseVideo(){},setPlaybackRate(){},getPlaybackRate:()=>1,destroy(){}};yp=YP;await new Promise(r=>setTimeout(r,700));yp=YP;vlIdx=22;vlShowAny(22,true);vlPenStart();await new Promise(r=>setTimeout(r,1200));
 const o={};const row=()=>document.querySelector('#vpage .vps.on');o.bgOff=getComputedStyle(row()).backgroundColor+'|'+getComputedStyle(row().querySelector('.vt')).backgroundColor;
 // ayarı aç: ders ayarları > Okuma sekmesinde
 window.readerPrefTab='read';readerPrefsMenu();await new Promise(r=>setTimeout(r,200));const cb=[...document.querySelectorAll('#sh2 label.auto')].find(l=>/cümlenin hepsini/.test(l.textContent));o.cb=!!cb;
 // menü açıkken kullanıcı sayfanın en üstüne kayar, sonra menüyü kapatır
 cb.querySelector('input').click();await new Promise(r=>setTimeout(r,150));const sc=document.getElementById('vlpagescroll');vlTouch();if(sc)sc.scrollTop=0;scrollTo(0,0);const sh=document.getElementById('sh2');sh&&sh.remove();await new Promise(r=>setTimeout(r,1500));
 o.bgOn=getComputedStyle(row().querySelector('.vt')).backgroundColor;const rr=row().getBoundingClientRect(),bar=document.querySelector('.vctl').getBoundingClientRect();vlTextTop.t=0;o.rowVis=rr.top>=vlTextTop()-2&&rr.top<bar.top-20;const e=document.getElementById('vlpen2');o.pen=e&&e.style.display;return o});
console.log(JSON.stringify(r));
chk('varsayılan: cümle renksiz',/rgba\(0, 0, 0, 0\)\|rgba\(0, 0, 0, 0\)/.test(r.bgOff));
chk('ayar Kelime takibi altında',r.cb);
chk('ayar açılınca cümle renkli',r.bgOn&&r.bgOn!=='rgba(0, 0, 0, 0)');
chk('menü kapanınca okunan cümle görünür ve çizgi var',r.rowVis&&r.pen==='block');
console.log(ok?'OK sent-hl-resync':'FAIL');await b.close();process.exit(ok?0:1)})();
