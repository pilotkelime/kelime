// (yavaş, adım adım kaydırma: önce yukarı sonra aşağı) Telefondaki durum: kaydırma modunda sesli ders, "Supreme Court" öbeği; court'un 1. anlamı (mahkeme) biliniyor → Court renksiz ve altında anlam yok; öbeğe iki kez dokununca hata yok; duraklatılmışken sayfa kaydırılınca akan çizgi kelimenin altında kalır (üstte/altta kalmaz)
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n').slice(1,3).join(' ')));let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
await p.route(/translate|wiktionary|youtube|googleapis|ytimg|wikipedia|mymemory/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{D.lang='en';D.readerPrefs={...(D.readerPrefs||{}),gloss:'all',wordStyle:'flow',wordFollow:true,autoFollow:true};D.vlMode='scroll';
 D.words={'en:court':{w:'court',l:'en',s:1,lv:2,tr:'mahkeme / kort, saha / flört etmek, kur yapmak / (yatırımcı vb.) kazanmaya çalışmak',sl:{0:4,1:5,2:3,3:2},alt:{0:'mahkemesi, yargı'}},'en:supreme court':{w:'Supreme Court',l:'en',s:1,lv:2,tr:'Yüksek Mahkeme'},'en:independent':{w:'independent',l:'en',s:1,lv:1,tr:'bağımsız'}};
 const cues=[];for(let i=0;i<12;i++)cues.push({a:i*6,b:i*6+6,t:i===5?'Madison imagined a three-part American government with an executive, a legislature, and an independent Supreme Court.':'This is a filler sentence number '+i+' that is long enough to wrap over lines.',tr:i===5?"Madison, yürütme, yasama ve bağımsız bir Yüksek Mahkeme'den oluşan üçlü bir Amerikan hükümeti hayal etti.":'Dolgu cümlesi '+i});
 D.courses=[{id:'c1',l:'en',n:'K'}];D.texts=[{id:'t1',l:'en',c:'c1',n:'L',t:cues.map(c=>c.t).join(' '),cues,yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa'}];save();cur=0;tab='vlesson';vlIdx=0;draw();
 let T=5*6+5.5;const YP={getCurrentTime:()=>T,getPlayerState:()=>2,getDuration:()=>80,seekTo(t){T=t},playVideo(){},pauseVideo(){},setPlaybackRate(){},getPlaybackRate:()=>1,destroy(){}};yp=YP;await new Promise(r=>setTimeout(r,700));yp=YP;vlIdx=5;vlShowAny(5,true);vlPenStart();await new Promise(r=>setTimeout(r,1500));
 const row=document.querySelector('#vls .vs[data-i="5"]');row.scrollIntoView({block:'center'});await new Promise(r=>setTimeout(r,800));
 const court=()=>[...document.querySelectorAll('#vls .vs[data-i="5"] .w')].find(s=>s.textContent==='Court');const phG=()=>[...document.querySelectorAll('#vls .vs[data-i="5"] .w[data-ph]')].map(s=>[s.textContent,s.dataset.gl||'']);const o={gl0:court().dataset.gl||'',cls0:court().className,ph0:phG()};
 // kelime penceresinde 1. anlamı ✓ yap (anında güncellenmeli)
 cardAt(court(),document.getElementById('vls'),D.texts[0].t,'en');await new Promise(r=>setTimeout(r,700));const bt=[...document.querySelectorAll('#sh .slv button[data-l]')].find(b=>b.dataset.i==='0'&&b.dataset.l==='5');o.btn=!!bt;bt&&bt.click();await new Promise(r=>setTimeout(r,500));document.getElementById('sh').innerHTML='';await new Promise(r=>setTimeout(r,300));
 o.cls=court().className;o.gl=court().dataset.gl||'';o.ph1=phG();
 // öbeğe iki kez dokun
 try{court().click();await new Promise(r=>setTimeout(r,400));document.getElementById('sh').innerHTML='';court().click();await new Promise(r=>setTimeout(r,400));document.getElementById('sh').innerHTML='';}catch(e){o.tapErr=e.message}
 await new Promise(r=>setTimeout(r,600));
 // kaydır ve çizgiyi ölç
 const pen=document.getElementById('vlpen2');const meas=()=>{const w=[...document.querySelectorAll('#vls .vs[data-i="5"] [data-vw]')].find(e=>e.textContent.trim()==='Court'||e.textContent.trim()==='independent');const m=/* v733: line lives inside the text row; read its real place on screen */(q=>[0,q.left,q.top])(pen.getBoundingClientRect());return pen.style.display==='block'&&m?{py:+m[2]}:{py:null}};
 const sc=document.getElementById('vlscroll');const scroller=sc&&sc.scrollHeight>sc.clientHeight?sc:document.scrollingElement;const D2=[];
 const steps=[0,...Array(15).fill(-6),...Array(15).fill(6)];for(let si=0;si<steps.length;si++){const dy=steps[si];vlTouch();scroller.scrollTop+=dy;await new Promise(r=>setTimeout(r,40));const m=meas();const rw=document.querySelector('#vls .vs[data-i="5"]');const ww=[...rw.querySelectorAll('.w')];const cur=ww.find(e=>Math.abs((e.getBoundingClientRect().bottom)-(m.py||0))<40);
  // en yakın kelimenin metin alt kenarı ile çizgi farkı
  const near=ww.map(e=>{const rr=e.getBoundingClientRect(),g=e.classList.contains('hasgl')?.66*parseFloat(getComputedStyle(e).fontSize):0;return Math.abs(rr.bottom-g-(m.py||-999))}).sort((a,b)=>a-b)[0];D2.push(m.py==null?'gizli':Math.round(near))}
 o.d=D2;o.sh=(document.getElementById('sh')||{}).innerHTML?.length;o.mo=[...document.querySelectorAll('#vmm,#sh2,#vlSpeedMenu,.lesson-words-sheet')].map(e=>e.id||e.className);o.ws=readerPrefs().wordStyle;return o});
console.log(JSON.stringify(r),JSON.stringify(errs));
// v798 / kılavuz O5: öbeğin altında TEK anlam yazar, kelimelerin ayrı anlamı yazmaz; O4 (v960): kelime öbeğin içinde kendi seviyesinin renginde
const one=G=>JSON.stringify(G)==='[["Supreme","Yüksek Mahkeme"],["Court",""]]';
chk('başta: Court kendi seviyesinde sarı (4), öbeğin altında tek anlam: Yüksek Mahkeme '+JSON.stringify(r.ph0),r.gl0===''&&one(r.ph0)&&/\bs1\b/.test(r.cls0)&&/\bl4\b/.test(r.cls0));
chk('1. anlam ✓ yapılınca hemen: Court renksiz ve anlamsız',r.btn&&/\bs2\b/.test(r.cls)&&!/\bs1\b|\bl[1-5]\b/.test(r.cls)&&!r.gl);
chk('Court bilinince öbeğin anlamı yerinde '+JSON.stringify(r.ph1),one(r.ph1));
chk('öbeğe iki dokunuşta hata yok',!r.tapErr&&!errs.some(e=>/lingq/.test(e)));
chk('kaydırırken çizgi kelimenin altında (fark ≤6px ya da gizli) '+r.d,r.d.every(v=>v==='gizli'||v<=6)&&r.d.some(v=>v!=='gizli'),console.log('en büyük fark',Math.max(...r.d.filter(v=>v!=='gizli'))));
console.log(ok?'OK court-scroll-pen':'FAIL');await b.close();process.exit(ok?0:1)})();
