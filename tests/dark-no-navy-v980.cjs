// v980 (Kılavuz M9): koyu temada resimsiz kurs/kategori kapakları lacivert, mavi ya da çivit tonuna düşmez; açık temada kapak renkleri değişmez.
// (M4) Çalışma ayarlarında "Kart sesini otomatik oynat" öbürleri gibi aç-kapa düğmesidir.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const theme of ['light','dark','forest','ocean','oled']){const ctx=await b.newContext({serviceWorkers:'block',viewport:{width:384,height:824}});await ctx.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|allow-same-origin/.test(String(e)))errs.push(String(e))});
 await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
 const r=await p.evaluate(async theme=>{const W=ms=>new Promise(r=>setTimeout(r,ms));pickTheme(theme);await W(100);
  const hue=c=>{const m=c.match(/[\d.]+/g).map(Number),[R,G,B]=m.map(x=>x/255),mx=Math.max(R,G,B),mn=Math.min(R,G,B),d=mx-mn;if(d<.02)return -1;let h=mx===R?((G-B)/d)%6:mx===G?(B-R)/d+2:(R-G)/d+4;return Math.round((h*60+360)%360)};
  const t=document.createElement('div');document.body.append(t);const out=[];
  for(let i=0;i<24;i++){t.style.background=grad(i);const cols=getComputedStyle(t).backgroundImage.match(/rgba?\([^)]+\)/g)||[];out.push(cols.map(hue))}t.remove();
  // ayar düğmesi
  D.lang='en';D.words={};['a1','b2','c3','d4','e5','f6'].forEach((w,i)=>D.words['en:'+w]={w,l:'en',s:1,lv:1,tr:'x'+i,ex:'Aa '+w+' bb.',sc:{t:3,lapses:2,due:0,ivl:1}});DV++;soLangs();studyDeck='';lessonWordStudy=null;tab='study';mode='fc';onlyKeys=null;q=null;draw();await W(300);document.querySelector('.study-gear').click();await W(400);
  const c=document.querySelector('#sh label.so-audio>input'),cs=c&&getComputedStyle(c);return{out,tog:c?[cs.appearance,Math.round(c.getBoundingClientRect().width),Math.round(c.getBoundingClientRect().height)]:null,dark:getComputedStyle(document.documentElement).getPropertyValue('--cov-d').trim()}},theme);
 const tag=theme+' '+JSON.stringify(r);assert(r.out.every(x=>x.length===2),'renk okunamadı '+tag);
 if(theme==='light'){assert.strictEqual(r.dark,'0',tag);r.out.forEach((x,i)=>{const a=((i*67+200)%360),e=(a+40)%360,df=(u,v)=>Math.min(Math.abs(u-v),360-Math.abs(u-v));assert(df(x[0],a)<=3&&df(x[1],e)<=3,'açık tema rengi değişmiş '+i+' '+tag)})}
 else{assert.strictEqual(r.dark,'1',tag);assert(r.out.flat().every(h=>h<198||h>276),'koyu temada lacivert/mavi kapak '+tag)}
 assert(r.tog&&r.tog[0]==='none'&&r.tog[1]===44&&r.tog[2]===26,'aç-kapa '+tag);assert(!errs.length,errs.join());await ctx.close()}
console.log('OK');await b.close()})();
