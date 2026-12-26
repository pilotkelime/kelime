// v1017: "çalan cümleye dön" düğmesi ses DURURKEN de çıkar (Pilot 26.12 17:24). Kaydırma ve sayfa modunda; elle uzaklaşınca görünür, düğmeye basınca duran cümleye döner ve kalkar,
// cümle elle yeniden ekrana getirilince kalkar; cümle modunda ve "Takip yok" ayarında çıkmaz. Oynat davranışı değişmez. Kılavuz L26.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();
const p=await (await b.newContext({viewport:{width:412,height:860},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>{if(!/textContent|YT|ytApi/.test(e.message))er.push(e.message)});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),out={};D.lang='en';D.words={};D.courses=[{id:'c1',l:'en',n:'K'}];
 const cues=[];for(let i=0;i<60;i++)cues.push({a:i*5,b:i*5+5,t:'Sentence number '+i+' has some words in it for testing the layout well enough.'});
 D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t:cues.map(c=>c.t).join('\n'),cues,yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'}];
 let seeks=[],state=2,time=10;const mk=()=>{window._yp={getCurrentTime:()=>time,getPlayerState:()=>state,seekTo:t=>{seeks.push(t);time=t},playVideo:()=>{state=1},pauseVideo:()=>{state=2},setPlaybackRate(){},getDuration:()=>300};yp=window._yp};
 const chip=()=>{const c=document.getElementById('vlresync');if(!c)return null;const r=c.getBoundingClientRect(),bar=document.querySelector('.vctl').getBoundingClientRect();return{in:r.right<=innerWidth&&r.left>=0&&r.top>=0,aboveBar:r.bottom<=bar.top+2||r.left>=0,right:r.left>innerWidth/2}};
 // --- kaydırma modu
 D.vlMode='scroll';save();cur=0;tab='vlesson';draw();await w(500);mk();const sc=document.getElementById('vlscroll');
 vlIdx=2;vlMark(2,true);await w(800);out.s0=!document.getElementById('vlresync');
 state=2;sc.dispatchEvent(new Event('touchmove'));vlUserScroll();sc.scrollTop=2600;await w(250);out.sAway=chip();out.sFree=vlFree;
 const n0=seeks.length;document.querySelector('#vlresync button').click();await w(900);const row=document.querySelector('#vls .vs[data-i="2"]');
 out.sBack={gone:!document.getElementById('vlresync'),seen:vlRowSeen(row),noSeek:seeks.length===n0,paused:state===2,free:vlFree};
 vlUserScroll();sc.scrollTop=2600;await w(250);out.sAway2=!!document.getElementById('vlresync');vlUserScroll();row.scrollIntoView({block:'center'});await w(300);out.sManualBack=!document.getElementById('vlresync');
 // oynat davranışı aynı: uzaktayken oynat = ekrandaki cümleden
 vlUserScroll();sc.scrollTop=2600;await w(250);const top=vlTopRow();vlToggle();out.play=seeks[seeks.length-1]===top*5&&top>5&&!document.getElementById('vlresync');state=2;
 // "Takip yok": çıkmaz
 D.readerPrefs={...readerPrefs(),wordFollow:false};vlIdx=2;vlUserScroll();sc.scrollTop=0;await w(100);sc.scrollTop=2600;await w(250);out.noFollow=!document.getElementById('vlresync');D.readerPrefs={...readerPrefs(),wordFollow:true,wordStyle:'flow'};
 // --- sayfa modu
 vlSetMode('page');await w(900);mk();state=2;vlIdx=1;vlShowAny(1,true);await w(500);out.p0=!document.getElementById('vlresync');
 vlPage(1);await w(300);out.dbg=[vlPg,vlPgCount(),vlIdx,vlFree,!!document.getElementById('vlresync'),lxNoFollow(),!!document.querySelector('#vpage .vps[data-i="1"]')];vlPage(1);await w(900);out.dbg2=[vlPg,vlFree,!!document.getElementById('vlresync')];out.pAway=chip();if(!out.pAway)return out;document.querySelector('#vlresync button').click();await w(700);const pr=document.querySelector('#vpage .vps[data-i="1"]');out.pBack={gone:!document.getElementById('vlresync'),seen:vlRowSeen(pr)};
 // --- cümle modu: çıkmaz
 vlSetMode('sent');await w(600);mk();state=2;vlUserScroll();dispatchEvent(new Event('scroll'));document.dispatchEvent(new Event('scroll'));await w(250);out.sent=!document.getElementById('vlresync');
 return out});
console.log(JSON.stringify(r),er);
assert(r.s0&&r.sAway&&r.sAway.in&&r.sAway.right&&r.sFree===1,'kaydırma: uzaklaşınca düğme');assert(r.sBack.gone&&r.sBack.seen&&r.sBack.noSeek&&r.sBack.paused&&r.sBack.free===0,'kaydırma: düğme duran cümleye döndürür '+JSON.stringify(r.sBack));
assert(r.sAway2&&r.sManualBack,'elle geri gelince kalkar');assert(r.play,'oynat davranışı aynı');assert(r.noFollow,'Takip yok');assert(r.p0&&r.pAway&&r.pAway.in&&r.pBack.gone&&r.pBack.seen,'sayfa modu '+JSON.stringify([r.p0,r.pAway,r.pBack]));assert(r.sent,'cümle modu');
assert.deepStrictEqual(er,[]);console.log('resync-chip-paused OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
