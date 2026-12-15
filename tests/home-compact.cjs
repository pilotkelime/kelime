// v413: Ana ekran "Bugünkü öğrenmen" kartı kompakt: coin yazısı halkanın ÜSTÜNDE, "Öğrenmeye devam et" seviye kartının hemen ALTINDA, kart ≤ 290px, taşma yok.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const bad=[];
for(const w of [340,360,390,420])for(const th of ['light','dark']){const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:w,height:780},colorScheme:th})).newPage();const err=[];p.on('pageerror',e=>err.push(e.message));
 await p.route(/translate|wiktionary|youtube|googleapis/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 await p.evaluate(()=>{tab='home';libView='home';draw()});await p.waitForTimeout(700);
 const r=await p.evaluate(()=>{const q=s=>document.querySelector(s),R=e=>e.getBoundingClientRect();const v=['3','1224','25','15.975'];document.querySelectorAll('.lx-hero-stat b').forEach((e,i)=>e.textContent=v[i]);q('.lx-hero-count').textContent='125 / 150 coin';
  const h=R(q('.lx-hero')),ring=R(q('.lx-ring-wrap')),cnt=R(q('.lx-hero-count')),meta=R(q('.lx-hero-meta')),chip=R(q('.lx-level-chip')),cta=R(q('.lx-cta')),title=R(q('.lx-hero-head>span'));
  const clip=[...document.querySelectorAll('.lx-hero-stat b,.lx-hero-stat small,.lx-hero-count,.lx-hero-head>span')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent);
  return{h:Math.round(h.height),countAboveRing:cnt.bottom<=ring.top+1&&meta.bottom<=ring.top+1,ctaUnderChip:cta.top>=chip.bottom-2&&cta.left>=chip.left-2&&cta.right<=h.right,ctaNearRing:cta.top<ring.bottom&&cta.bottom>ring.top,titleLeftOfChip:title.right<=chip.left+2,ctaH:Math.round(cta.height),clip,sw:document.documentElement.scrollWidth,vw:innerWidth}});
 const ok=r.h<=290&&r.countAboveRing&&r.ctaUnderChip&&r.ctaNearRing&&r.titleLeftOfChip&&r.ctaH<=46&&!r.clip.length&&r.sw<=r.vw&&!err.length;
 console.log((ok?'ok   ':'FAIL ')+w+' '+th+' h='+r.h+(ok?'':' '+JSON.stringify(r)+err.join('|')));if(!ok)bad.push(w+th);await p.close()}
console.log(bad.length?'FAIL '+bad.join(','):'PASS');await b.close();process.exit(bad.length?1:0)})();
