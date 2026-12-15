const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const [cs,w] of[['light',390],['dark',390],['light',360]]){const p=await (await b.newContext({viewport:{width:w,height:844},serviceWorkers:'block',colorScheme:cs})).newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const gl={};
for(const mode of['off','learn','blue','all']){
 await p.evaluate(async m=>{D.courses=[{id:'c',n:'K',l:'en'}];D.texts=[{id:'t',l:'en',c:'c',n:'V',t:'Had it been any other man in Avonlea. Second one here.',cues:[{a:0,b:3,t:'Had it been any other man in Avonlea, Mrs. Rachel, deftly putting this and that together, might have given a pretty good guess.'},{a:3,b:6,t:'Second.'}],au:'x',yt:'abc'}];D.readerPrefs={...(D.readerPrefs||{}),gloss:m};save();setAppLang('en');cur=0;tab='vlesson';try{vlMode='sent'}catch(e){};try{D.vlMode='sent';D.texts[0].vm='sent'}catch(e){};},mode);
 await p.evaluate(()=>{const o=document.createElement('div');o.id='vsent';o.innerHTML='<div id="vbox"></div>';});
 // basit: hapı tek başına ölç
 gl[mode]=await p.evaluate(m=>{D.readerPrefs={...D.readerPrefs,gloss:m};const d=document.createElement('div');d.id='v';d.innerHTML='<div class="vl-sentence-head"><div class="vsn">16 / 141 · 3:23</div><div class="vsb"><button>T</button><button class="vl-repeat"><span class="vl-repeat-label">Tekrar</span></button>'+lxGlossPill()+'</div></div>';document.body.append(d);const pill=d.querySelector('.lx-gl-pill'),cst=getComputedStyle(pill),bg=cst.backgroundColor,fg=cst.color,hd=d.querySelector('.vl-sentence-head').getBoundingClientRect(),vs=d.querySelector('.vsb').getBoundingClientRect(),vn=d.querySelector('.vsn').getBoundingClientRect();const rows=Math.round(hd.height);d.remove();return{bg,fg,rows,sameRow:Math.abs((vn.top+vn.height/2)-(vs.top+vs.height/2))<30,right:Math.round(innerWidth-vs.right)}},mode);
}
const lum=c=>{let m=c.replace(/\/.*\)/,')').match(/[\d.]+/g).map(Number);if(c.startsWith('color('))m=m.slice(0,3).map(v=>v*255);const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(m[0])+.7152*f(m[1])+.0722*f(m[2])};
for(const [m,g] of Object.entries(gl)){const L1=lum(g.bg),L2=lum(g.fg),cr=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05);assert.ok(cr>=4.5,`${cs} ${m} kontrast ${cr.toFixed(1)} ${JSON.stringify(g)}`);assert.ok(g.sameRow,'zaman ile düğmeler aynı satırda '+m+' '+JSON.stringify(g));assert.ok(g.right<=24,'sağa yaslı '+g.right)}
console.log(cs,w,JSON.stringify(gl.off));await p.close()}
await b.close();console.log('OK sentence-head')})().catch(e=>{console.error(e);process.exit(1)});
