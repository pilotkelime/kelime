const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const T='it was reputed to be an intricate, headlong brook in its earlier course through those woods, with dark secrets of pool and cascade; but by the time it reached Lynde Hollow it was quiet.';
await p.evaluate(async T=>{D.courses=[{id:'c',n:'K',l:'en'}];D.texts=[{id:'t',l:'en',c:'c',n:'V',t:T,cues:[{a:0,b:12,t:T}],au:'x'}];D.words={};D.readerPrefs={...(D.readerPrefs||{}),wordStyle:'flow',wordFollow:true};D.vlMode='scroll';save();setAppLang('en');cur=0;window.__t=0;openL(0);await new Promise(r=>setTimeout(r,900));yp={getCurrentTime:()=>window.__t,getPlayerState:()=>2,getDuration:()=>12,seekTo(){},playVideo(){},pauseVideo(){},getPlaybackRate:()=>1};vlIdx=0;try{vlPenStart()}catch(e){}},T);
const xs=[];
for(let i=0;i<=24;i++){await p.evaluate(t=>{window.__t=t},i*0.5);await p.waitForTimeout(260);xs.push(await p.evaluate(()=>{const e=document.getElementById('vlpen2');if(!e||e.style.display==='none')return null;const m=new DOMMatrix(getComputedStyle(e).transform);return[Math.round(m.e),Math.round(m.f),Math.round(e.getBoundingClientRect().width)]}))}
console.log(JSON.stringify(xs));
const ok=xs.filter(Boolean);assert.ok(ok.length>10,'kalem görünmüyor');
let maxJump=0,lines=1;for(let i=1;i<ok.length;i++){if(Math.abs(ok[i][1]-ok[i-1][1])>8){lines++;continue}maxJump=Math.max(maxJump,Math.abs(ok[i][0]-ok[i-1][0]))}
console.log('maxJump',maxJump,'lines',lines);assert.ok(maxJump<150,'zıplama '+maxJump);

await p.evaluate(t=>{window.__t=t},2.6);await p.waitForTimeout(500);await p.screenshot({path:'/tmp/t/pen.png',clip:{x:0,y:230,width:390,height:260}});await p.evaluate(()=>{go('home')});await p.waitForTimeout(500);const gone=await p.evaluate(()=>{const e=document.getElementById('vlpen2');return !e||getComputedStyle(e).display==='none'});assert.ok(gone,'ders dışında kalem görünür kaldı');console.log('OK pen-follow',er);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
