// v400: koyu temalarda anlam başlığı renkleri açık (kontrast) ve video yan düğmeleri 2x2, alt kontrollerin üstünde
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:410,height:850}})).newPage();let bad=[];
await p.route(/translate|wiktionary|youtube|googleapis|ytimg/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
for(const th of['ocean','night']){const r=await p.evaluate(async(th)=>{D.lang='en';D.readerPrefs={theme:th};D.words['en:wavelength']={w:'wavelength',l:'en',s:1,lv:4,tr:'dalga boyu / aynı dili konuşmak',en:'wave length / in tune'};
 D.texts=[{id:'x',l:'en',n:'T',t:'We are on the same wavelength.',trs:null}];cur=0;tab='lesson';mode='read';draw();applyReaderPrefs();await new Promise(r=>setTimeout(r,400));card('wavelength');await new Promise(r=>setTimeout(r,600));
 const e=document.querySelector('.sense .atr');const c=getComputedStyle(e.classList.contains('mt0')||e.parentElement.classList.contains('mt0')?e:e).color.match(/\d+/g).map(Number);return Math.max(...c)},th);
 if(r<150)bad.push(th+' dark text '+r)}
const q=await p.evaluate(async()=>{D.readerPrefs={theme:'app'};D.texts=[{id:'y',l:'en',n:'T',t:'Hello there.',yt:'abcdefghijk',cues:[{t:'Hello there.',a:0,e:3}]}];cur=0;tab='vlesson';D.vlMode='sent';draw();await new Promise(r=>setTimeout(r,600));
 const pl=document.querySelector('.vlplayer').getBoundingClientRect(),s=document.querySelector('.vside').getBoundingClientRect();return{top:(s.top-pl.top)/pl.height,bot:(s.bottom-pl.top)/pl.height,left:s.left-pl.left}});
/* v689: video üstündeki yan düğmeler yalnız tam ekranda görünür (alttaki çubukta aynıları var) */if(!(q.top===q.bot&&q.left<=0)&&(q.bot>0.75||q.top<0.2||q.left>20))bad.push('vside '+JSON.stringify(q));
console.log(bad.length?'FAIL '+bad.join(','):'PASS');await b.close();process.exit(bad.length?1:0)})();
