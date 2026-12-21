// Takip çizgisi: okunan kelime üstteki oynatıcının/düğme satırının altına girince çizgi oraya çizilmez (üste binmez); elle kaydırmadan sonra sayfa okunan satıra döner, satır görünür alanda kalır
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
await p.route(/translate|wiktionary|youtube|googleapis|ytimg|wikipedia|mymemory/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{D.lang='en';D.words={};D.readerPrefs={...(D.readerPrefs||{}),wordStyle:'flow',wordFollow:true,autoFollow:true,gloss:'all'};D.vlMode='scroll';D.courses=[{id:'c1',l:'en',n:'K'}];const cues=[];for(let i=0;i<40;i++)cues.push({a:i*6,b:i*6+6,t:'Last of all came the cat who looked round as usual for the warmest place and finally squeezed herself in number '+i+'.',tr:'Çeviri '+i});D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t:cues.map(c=>c.t).join(' '),cues,yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'}];save();cur=0;tab='vlesson';vlIdx=0;draw();
 let T0=performance.now();const YP={getCurrentTime:()=>(performance.now()-T0)/1000+60,getPlayerState:()=>1,getDuration:()=>240,seekTo(){},playVideo(){},pauseVideo(){},setPlaybackRate(){},getPlaybackRate:()=>1,destroy(){}};yp=YP;await new Promise(r=>setTimeout(r,700));yp=YP;vlIdx=10;vlShowAny(10,true);vlPenStart();await new Promise(r=>setTimeout(r,1500));
 const pen=()=>document.getElementById('vlpen2'),top=()=>{vlTextTop.t=0;return vlTextTop()};
 const visOk=()=>{const e=pen();if(!e||e.style.display!=='block')return 'gizli';const m=/* v733: line lives inside the text row; read its real place on screen */(q=>[0,q.left,q.top])(e.getBoundingClientRect()),y=+m[2];const x=+m[1]+parseFloat(e.style.width)*.82;const hit=document.elementFromPoint(Math.max(5,Math.min(innerWidth-5,x-20)),y-4);return y>=top()-2&&!!(hit&&hit.closest('#vls,#vlscroll'))&&!(hit&&hit.closest('.vl-youtube-wrap,.vlhead,.vctl'))?'metin':'ÜSTE BİNDİ'};
 const o={t0:top(),a:visOk()};
 // kullanıcı metni aşağı kaydırır: okunan satır üstte, başlığın altına girer
 const sc=document.getElementById('vlscroll');vlTouch();const row=document.querySelector('#vls .vs.on');const d=row.getBoundingClientRect().top-top()+row.getBoundingClientRect().height-30;if(sc&&sc.scrollHeight>sc.clientHeight)sc.scrollTop+=d;else scrollBy(0,d);
 const S=[];for(let i=0;i<40;i++){await new Promise(r=>requestAnimationFrame(r));S.push(visOk())}o.during=[...new Set(S)];
 await new Promise(r=>setTimeout(r,5200));o.after=visOk();const e=pen();o.afterY=e&&e.style.display;return o});
console.log(JSON.stringify(r));
chk('başta çizgi metinde',r.a==='metin');
chk('kaydırınca hiç üste binmedi',!r.during.includes('ÜSTE BİNDİ'));
chk('sonra sayfa okunan satıra döndü, çizgi metinde',r.after==='metin');
console.log(ok?'OK pen-no-overlap':'FAIL');await b.close();process.exit(ok?0:1)})();
