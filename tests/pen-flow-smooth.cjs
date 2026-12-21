// Takip çizgisi (telefondaki gibi düzensiz: oynatıcı zamanı 150–600 ms arayla, 0–350 ms gecikmeli gelir): kelimenin hemen altından (kelime ile kelime altı anlamın arasından) geçer; oynatıcı zamanı kaba adımlarla (250 ms, hafif gecikmeli) gelse de geri sıçramaz, takılmadan akar
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();await p.route(/translate|wiktionary|youtube|googleapis|ytimg|wikipedia|mymemory/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
const r=await p.evaluate(async()=>{D.lang='en';D.readerPrefs={...(D.readerPrefs||{}),gloss:'all',wordStyle:'flow',wordFollow:true};D.vlMode='sent';
 D.words={'en:white':{w:'white',l:'en',s:1,lv:2,tr:'beyaz'},'en:stripe':{w:'stripe',l:'en',s:1,lv:1,tr:'çizgi'}};
 const t='A white stripe runs down the middle of his long nose today.';D.courses=[{id:'c',l:'en',n:'K',at:1}];D.texts=[{id:'t',l:'en',c:'c',n:'L',t,yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa',cues:[{a:0,b:6,t}],trs:{0:'Bugün uzun burnunun ortasından beyaz bir çizgi iner.'},at:1}];
 let T0=performance.now();const real=()=>(performance.now()-T0)/1000;let samp=0,sampAt=0,gap=250;
 const YP={getCurrentTime:()=>{const n=performance.now();if(n-sampAt>gap){sampAt=n;gap=150+Math.random()*450;samp=Math.max(samp,real()-Math.random()*.35)}return samp},getPlayerState:()=>1,playVideo(){},pauseVideo(){},seekTo(){},setPlaybackRate(){},getPlaybackRate:()=>1,getDuration:()=>12,destroy(){}};
 save();cur=0;tab='vlesson';vlIdx=0;draw();yp=YP;await new Promise(r=>setTimeout(r,700));yp=YP;T0=performance.now();vlPenStart();const xs=[],ys=[];let wy=null;
 await new Promise(res=>{const f=()=>{const e=document.getElementById('vlpen2');if(e&&e.style.display==='block'){const m=/* v733: line lives inside the text row; read its real place on screen */(q=>[0,q.left,q.top])(e.getBoundingClientRect());if(m){xs.push(+m[1]+parseFloat(e.style.width)*.82);ys.push(+m[2])}}if(real()<4)requestAnimationFrame(f);else res()};requestAnimationFrame(f)});
 const w0=[...document.querySelectorAll('[data-vw]')].find(s=>s.textContent.trim()==='white'&&s.getClientRects().length&&!s.closest('#vcc')),w=w0.classList.contains('w')?w0:(w0.querySelector('.w')||w0),rc=w.getBoundingClientRect(),fs=parseFloat(getComputedStyle(w).fontSize);
 let back=0,bigJ=0,stall=0,mv=0;for(let i=15;i<xs.length;i++){if(Math.abs(ys[i]-ys[i-1])>2)continue;const d=xs[i]-xs[i-1];if(d<-1){back++;(window._bk=window._bk||[]).push([i,xs[i-1].toFixed(1),xs[i].toFixed(1),ys[i]])}if(d>40)bigJ++;mv++;if(Math.abs(d)<.25)stall++}
 return{stall,mv,n:xs.length,back,bigJ,hasgl:w.classList.contains('hasgl'),cls:w.className,par:w.parentElement.className+'|'+(w.closest('[id]')||{}).id,gp:JSON.stringify(readerPrefs()),textBottom:rc.bottom-(w.classList.contains('hasgl')?.66*fs:0),glBottom:rc.bottom,bk:(window._bk||[]).slice(0,8),ys:[...new Set(ys.map(y=>Math.round(y)))].slice(0,6)}});
console.log(JSON.stringify(r));
chk('çizgi çizildi',r.n>60);
chk('geri sıçrama yok',r.back===0);
chk('büyük atlama yok',r.bigJ===0);
chk('takılma yok (duraklayan kare %'+Math.round(r.stall/r.mv*100)+')',r.stall/r.mv<.08);
const y1=r.ys[0];chk('çizgi kelime ile anlamın arasında',r.hasgl&&y1>=r.textBottom-3&&y1<=r.textBottom+5&&y1<r.glBottom-3);
console.log(ok?'OK pen-flow-smooth':'FAIL');await b.close();process.exit(ok?0:1)})();
