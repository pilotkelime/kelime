// v733: (1) meanings under neighbouring words never overlap, also when the reader's own gloss typeface is wider (monospace);
// (2) a code letter such as the "A" of "A1-058" is not coloured as a word; (3) the moving line is a child of the text row, so it scrolls with the text.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:412,height:860},deviceScaleFactor:2})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route('**/www.youtube.com/**',r=>r.abort());await p.route('**/api.mymemory.translated.net/**',r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));localStorage.setItem('lexora-vl-col','0');D.vmini=true;D.lang='de';D.readerPrefs={...(D.readerPrefs||{}),gloss:'all'};D.courses=[{id:'c1',l:'de',n:'K'}];
 const st=document.createElement('style');st.textContent='body #v :is(#txt,#vls,#vpage,#vsent) .w.hasgl::after{font-family:monospace!important;font-weight:400!important}';document.head.append(st);
 D.words['de:hole']={w:'hole',l:'de',s:1,lv:1,tr:'alıyorum, getiriyorum'};D.words['de:den']={w:'den',l:'de',s:1,lv:1,tr:'belirli tanımlık (eril Akkusativ)'};D.words['de:staubsauger']={w:'Staubsauger',l:'de',s:1,lv:1,tr:'elektrik süpürgesi'};D.words['de:a']={w:'a',l:'de',s:1,lv:3,tr:'bir'};D.words['de:weg']={w:'Weg',l:'de',s:1,lv:1,tr:'yol'};
 const S=['A1-058 Nicos Weg 48.','Ich hole den Staubsauger.'];D.texts=[{id:'v',l:'de',c:'c1',n:'V',t:S.join(' '),cues:S.map((t,i)=>({a:i*4,b:i*4+4,t,tr:'x'})),yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'}];save();const out={};
 const cv=document.createElement('canvas').getContext('2d');
 const boxes=root=>[...document.querySelectorAll(root+' .w.hasgl')].filter(e=>e.dataset.gl).map(e=>{const a=getComputedStyle(e,'::after'),r=e.getBoundingClientRect();cv.font=a.fontWeight+' '+a.fontSize+' '+a.fontFamily;const w=cv.measureText(e.dataset.gl).width,c=(r.left+r.right)/2;return{t:e.textContent,g:e.dataset.gl,top:Math.round(r.top),l:c-w/2,r:c+w/2}});
 const overlap=bs=>{let n=0;for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){if(bs[i].top!==bs[j].top)continue;if(Math.min(bs[i].r,bs[j].r)-Math.max(bs[i].l,bs[j].l)>0.5)n++}return n};
 for(const m of ['sent','scroll','page']){D.vlMode=m;save();openL(0);await W(900);if(m==='sent'){vlSentShow(1);await W(500)}const root=m==='sent'?'#vsent':m==='scroll'?'#vls':'#vpage',bs=boxes(root);out[m]={n:bs.length,ov:overlap(bs),g:bs.map(x=>x.t+':'+x.g).join(' | ')};
  if(m==='sent'){vlSentShow(0);await W(500)}const A=[...document.querySelectorAll(root+' .w')].find(e=>e.textContent.trim()==='A');out[m].A=A?A.className+'|'+getComputedStyle(A).backgroundColor+'|'+getComputedStyle(A).backgroundImage.slice(0,4):'none'}
 return out});
console.log(JSON.stringify(r,null,1),errs);
for(const m of ['sent','scroll','page']){assert(r[m].n>=3,m+' glosses drawn '+r[m].g);assert.strictEqual(r[m].ov,0,m+' no overlapping meanings');assert(/lxcode/.test(r[m].A)&&!/s1|l3/.test(r[m].A.split('|')[0]),m+' code letter not coloured '+r[m].A)}
assert(!errs.length,errs.join());console.log('OK');
await p.evaluate(async()=>{D.vlMode='sent';save();openL(0);await new Promise(r=>setTimeout(r,800));vlSentShow(1)});await p.waitForTimeout(500);await p.screenshot({path:'/tmp/gl.png'});await b.close()})();
