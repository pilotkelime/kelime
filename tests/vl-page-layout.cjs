// Sesli ders: sayfa modunda parmakla kaydırınca sayfa döner (dokunma olaylarıyla, pointercancel olsa da); okuma modu düğmesi üstte (çeviri düğmelerinin yanında, her modda); alt barda iki sıra 5+5 simetrik (^ üst sırada); Çalış sekmesi 3x3 kutucuk
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',hasTouch:true,isMobile:true});const p=await ctx.newPage();let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
await p.route(/translate|wiktionary|youtube|googleapis|ytimg|wikipedia|mymemory/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{D.lang='en';D.words={};D.vlMode='page';D.courses=[{id:'c1',l:'en',n:'K'}];const cues=[];for(let i=0;i<30;i++)cues.push({a:i*3,b:i*3+3,t:'Sentence number '+i+' is here.'});D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t:cues.map(c=>c.t).join(' '),cues,yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'}];save();cur=0;tab='vlesson';vlIdx=0;draw();
 let T=0;yp={getCurrentTime:()=>T,getPlayerState:()=>2,getDuration:()=>90,seekTo(t){T=t},playVideo(){},pauseVideo(){},setPlaybackRate(){},getPlaybackRate:()=>1,destroy(){}};await new Promise(r=>setTimeout(r,600));vlShowAny(0,true);await new Promise(r=>setTimeout(r,200));
 const o={pg0:(document.querySelector('#vpage .vpn')||{}).textContent};
 const box=document.getElementById('vpage'),rc=box.getBoundingClientRect(),y=rc.top+60;const mk=(type,x)=>{const t=new Touch({identifier:1,target:box,clientX:x,clientY:y});box.dispatchEvent(new TouchEvent(type,{bubbles:true,cancelable:true,touches:type==='touchend'?[]:[t],changedTouches:[t]}))};
 mk('touchstart',300);mk('touchmove',200);box.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true,pointerId:1}));mk('touchend',120);await new Promise(r=>setTimeout(r,500));
 o.pg1=(document.querySelector('#vpage .vpn')||{}).textContent;
 o.topMode=!!document.querySelector('.vsb .vl-mode-pill');o.left=[...document.querySelectorAll('.vctl.vlctl .vlctl-left > button')].length;o.right=[...document.querySelectorAll('.vctl.vlctl .vlctl-right > button')].length;o.miniTop=!!document.querySelector('.vlctl-left .vl-mini-btn');o.modeBottom=!!document.querySelector('.vctl .vl-mode-btn');
 vlSetMode('sent');await new Promise(r=>setTimeout(r,400));o.sentTop=!!document.querySelector('#vsent .vsb .vl-mode-pill');o.sentMode=(document.querySelector('.vl-mode-pill')||{}).dataset?.mode;
 vlSetMode('scroll');await new Promise(r=>setTimeout(r,400));o.scrollTop=!!document.querySelector('.vsb .vl-mode-pill');
 window.readerPrefTab='study';readerPrefsMenu();await new Promise(r=>setTimeout(r,200));const bs=[...document.querySelectorAll('#sh2 .rp-study-modes button')];const rs=bs.map(b=>b.getBoundingClientRect());o.tiles=bs.length;o.cols=new Set(rs.map(x=>Math.round(x.left))).size;o.tileH=Math.max(...rs.map(x=>x.height));o.tileW=Math.min(...rs.map(x=>x.width));o.label=bs[3].textContent;return o});
console.log(JSON.stringify(r));
chk('kaydırınca sonraki sayfa',/Sayfa 1/.test(r.pg0)&&/Sayfa 2/.test(r.pg1));
chk('mod düğmesi üstte (sayfa/cümle/kaydırma)',r.topMode&&r.sentTop&&r.scrollTop&&r.sentMode==='sent');
chk('alt bar 5+5, ^ üst sırada, altta mod düğmesi yok',r.left===5&&r.right===5&&r.miniTop&&!r.modeBottom);
chk('Çalış: 9 kutucuk, 3 sütun, kısa',r.tiles===9&&r.cols===3&&r.tileH<=80&&r.tileW>=90&&/Eşleştir/.test(r.label));
console.log(ok?'OK vl-page-layout':'FAIL');await b.close();process.exit(ok?0:1)})();
