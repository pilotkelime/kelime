// Pembe (otomatik yok sayılan özel ad) yalnız dokunulmamış özel adlarda: öbekteki kelimeye seviye verince öbek pembe olmaz; yok sayılan özel ad pembe kalmaz; seviye verilen özel ad kendi rengini alır
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
await p.route(/translate|wiktionary|youtube|googleapis|ytimg|wikipedia|mymemory/,r=>r.abort());await p.addInitScript(()=>{window._lxNoRowPeek=true})/* v1054: listede daire artık kelime penceresini açar; bu test küçük seviye seçiciyi dener */;await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{D.lang='en';D.words={'en:pass on':{w:'pass on',l:'en',s:1,lv:2,tr:'aktarmak'}};D.vlMode='page';D.courses=[{id:'c1',l:'en',n:'K'}];const t='I feel it my duty to pass on to you such wisdom as I have, said old Major to Boxer.';D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t,cues:[{a:0,b:6,t},{a:6,b:9,t:'Major spoke again and Major smiled.'}]}];D.texts[0].yt='https://www.youtube.com/watch?v=aaaaaaaaaaa';save();cur=0;tab='vlesson';vlIdx=0;draw();yp={getCurrentTime:()=>1,getPlayerState:()=>2,getDuration:()=>60,seekTo(){},playVideo(){},pauseVideo(){},setPlaybackRate(){},getPlaybackRate:()=>1,destroy(){}};await new Promise(r=>setTimeout(r,600));vlShowAny(0,true);await new Promise(r=>setTimeout(r,200));
 const W=t=>[...document.querySelectorAll('#vpage .w')].filter(s=>s.textContent===t);const o={};
 o.pass0=W('pass')[0].className;o.major0=W('Major')[0].className;
 // pass → seviye 4 (lvPicker ile aynı yol)
 D.words['en:pass']={w:'pass',l:'en',s:1,lv:4,tr:'geçmek'};vlRefresh();o.pass1=W('pass')[0].className;o.on1=W('on')[0].className;
 // Major'ı yok say
 vlQuickSet('Major',3);await new Promise(r=>setTimeout(r,100));o.major1=W('Major').map(e=>e.className);
 // Boxer'a seviye ver
 D.words['en:boxer']={w:'boxer',l:'en',s:1,lv:2,tr:'boksör'};vlRefresh();o.boxer=W('Boxer')[0].className;return o});
console.log(JSON.stringify(r));
const pink=c=>/\bsa\b/.test(c);
chk('öbek başta pembe değil',!pink(r.pass0));
chk('pass seviye 4 sonrası öbek pembe değil',!pink(r.pass1)&&!pink(r.on1));
chk('yok sayılan Major pembe değil (her yerde)',r.major1.every(c=>!pink(c)&&/\bs3\b/.test(c)));
chk('seviye verilen özel ad kendi renginde',!pink(r.boxer)&&/\bs1\b/.test(r.boxer));
console.log(ok?'OK pink-phrase':'FAIL');await b.close();process.exit(ok?0:1)})();
