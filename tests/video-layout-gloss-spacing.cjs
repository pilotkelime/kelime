// v396: video side buttons on the left, thin lines, uniform line spacing with gloss (all langs/surfaces)
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let bad=[];
for(const L of['en','de','ru']){const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:410,height:850}})).newPage();p.on('pageerror',e=>bad.push(L+' err '+e.message));
await p.route(/translate|wiktionary|youtube|googleapis|ytimg/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const res=await p.evaluate(async(L)=>{const cues=[{t:'Hello world today.',a:0,e:3},{t:'Second line here.',a:3,e:6}];
 D.lang=L;D.vlMode='sent';D.readerPrefs={gloss:'off'};D.words[L+':hello']={w:'hello',l:L,s:1,lv:1,tr:'merhaba'};
 D.texts=[{id:'y1',l:L,n:'T',t:'Hello world today. Second line here.',yt:'abcdefghijk',cues}];cur=0;tab='vlesson';mode='read';draw();await new Promise(r=>setTimeout(r,800));
 const q=s=>document.querySelector(s),r=s=>q(s).getBoundingClientRect();
 const pl=r('.vlplayer'),sd=r('.vside');const out={left:sd.left-pl.left<20,noOverlapRight:sd.right<pl.right-pl.width/2};
 out.vtl2=r('#vtl2').height<=2.5;
 const lh=()=>parseFloat(getComputedStyle(q('#vsent .vt')||q('#vsent')).lineHeight);
 const a=lh();D.readerPrefs={...D.readerPrefs,gloss:'learn'};applyReaderPrefs();const c=lh();out.spacing=c>a;out.dg=document.body.dataset.gloss;
 D.readerPrefs={...D.readerPrefs,gloss:'off'};applyReaderPrefs();out.back=Math.abs(lh()-a)<.5;return out},L);
 for(const k in res)if(res[k]===false)bad.push(L+' '+k+' '+JSON.stringify(res));
 await p.context().close()}
console.log(bad.length?'FAIL '+bad.join('\n'):'ok');await b.close();process.exit(bad.length?1:0)})();
