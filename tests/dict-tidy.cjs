// v735: dictionary screen — (1) a word added on purpose (blue → learning, s:1 + addAt, even without a meaning yet) is never offered as an "empty record";
// a real leftover (s:0, nothing else) still is; (2) Select and Study buttons use app icons, Study sits bottom-centre, no overlap with the A–Z rail or the
// level badges; (3) the rail starts below the select/cleanup rows and moves up with the list when scrolling.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:412,height:860},deviceScaleFactor:2})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/translate|wiktionary|youtube|googleapis|ytimg|wikipedia|mymemory/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));D.lang='en';for(let i=0;i<80;i++)D.words['en:word'+i]={w:'word'+String.fromCharCode(97+i%26)+i,l:'en',s:1,lv:1+i%4,tr:'anlam '+i,addAt:Date.now()-i*1000};
 D.words['en:gameshow']={w:'gameshow',l:'en',s:1,lv:1,prep:1,addAt:Date.now()};D.words['en:leftover']={w:'leftover',l:'en',s:0};save();tab='dict';draw();await W(900);
 const R=e=>{if(!e)return null;const q=e.getBoundingClientRect();return{t:Math.round(q.top),b:Math.round(q.bottom),l:Math.round(q.left),r:Math.round(q.right)}};const out={};
 out.empty=lxEmptyWords('en');out.dxtra=(document.getElementById('dxtra')||{}).textContent||'';
 const sel=document.querySelector('.dselbtn'),st=document.getElementById('dstudy'),bar=document.getElementById('azbar');out.selSvg=!!sel.querySelector('svg');out.selTxt=sel.textContent.trim();out.stSvg=!!st.querySelector('svg');out.stHidden=st.hidden;
 out.st=R(st);out.bar=R(bar);out.sel=R(sel);out.dx=R(document.getElementById('dxtra'));out.list=R(document.getElementById('dlist'));out.stBg=getComputedStyle(st).backgroundColor;
 const badges=[...document.querySelectorAll('#dlist .drow')].slice(0,8).map(rw=>[...rw.querySelectorAll('*')].filter(e=>/^[1-4✓]$/.test(e.textContent.trim())&&e.children.length===0).map(R)[0]).filter(Boolean);out.badgeMaxR=Math.max(...badges.map(x=>x.r));
 scrollBy(0,400);await W(300);out.bar2=R(bar);out.list2=R(document.getElementById('dlist'));out.dhead=R(document.querySelector('.dhead'));return out});
console.log(JSON.stringify(r),errs);
assert(!r.empty.includes('en:gameshow'),'word added on purpose is not an empty record');assert(r.empty.includes('en:leftover'),'real leftover still found');
assert(r.selSvg&&r.selTxt==='Seç'&&r.stSvg&&!r.stHidden,'app icons, no ☑ emoji');
/* v736: study button moved to the right on request */assert(r.st.r>r.bar.l-30,'study button on the right '+JSON.stringify(r.st));assert(r.st.r<r.bar.l,'study button clear of the A–Z rail');
assert(r.bar.t>=r.list.t,'rail starts at the word list, below select/cleanup rows '+r.bar.t+' '+r.list.t);assert(r.badgeMaxR<r.bar.l&&r.badgeMaxR>r.bar.l-24,/* v919: harf şeridi satıra yaklaştı; üst üste binmemesi yeter */'v736: level badges clear of the rail but without a wide empty gap '+r.badgeMaxR+' '+r.bar.l);
assert(r.bar2.t<r.bar.t&&r.bar2.t>=r.dhead.b,'rail moves up with the list but stays below the header');assert(!errs.length,errs.join());console.log('OK');
await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(300);await p.screenshot({path:'/tmp/dict.png'});await b.close()})();
