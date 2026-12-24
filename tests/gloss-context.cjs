// Kelime altı anlam: cümle çevirisine göre doğru anlam (tüm anlamlar taranır), parantez yazılmaz, mavi kelimede adaylardan bağlama uyan seçilir, geniş anlam yandaki kelimeye binmez
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await ctx.addInitScript(()=>{localStorage.setItem('lexora-gloss',JSON.stringify({'en:nose':'burun|burnu','en:clever':'zeki, akıllı|becerikli'}))});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
const r=await p.evaluate(async()=>{
 D.lang='en';D.readerPrefs={...(D.readerPrefs||{}),gloss:'all',wordStyle:'flow'};
 D.words={'en:white':{w:'white',l:'en',s:1,lv:4,tr:'yumurta akı / beyaz (çamaşır)'},'en:stripe':{w:'stripe',l:'en',s:1,lv:1,tr:'şerit, yol / çizgi'},'en:fact':{w:'fact',l:'en',s:1,lv:2,tr:'veri, bilgi / gerçek, olgu'},'en:a':{w:'a',s:2},'en:he':{w:'he',s:2}};
 D.courses=[{id:'c',l:'en',n:'K',at:1}];D.texts=[{id:'t',l:'en',c:'c',n:'L',t:'A white stripe down his nose. One fact he knew was clever.',trs:{0:'Burnunun aşağısındaki beyaz çizgi.',1:'Aslında o gerçek bir zekiydi.'},at:1}];
 location.hash='';openL(0);await new Promise(r=>setTimeout(r,1200));
 const g=k=>{const e=[...document.querySelectorAll('#txt .w')].find(s=>s.textContent.trim().toLowerCase()===k);return e?(e.dataset.gl||''):null};
 const n=[...document.querySelectorAll('#txt .w')].find(s=>s.textContent.trim()==='nose');const cl=[...document.querySelectorAll('#txt .w')].find(s=>s.textContent.trim().startsWith('clever'));
 const sp=[...document.querySelectorAll('#txt .w')].find(s=>s.textContent.trim()==='his');let sp2=0;if(sp){sp.dataset.gl='onun kendisine ait olan';sp.classList.add('hasgl');lxGlSpace(sp);sp2=parseFloat(sp.style.marginLeft)||0}
 return{space:sp2,white:g('white'),stripe:g('stripe'),fact:g('fact'),nose:g('nose'),somewhat:g('somewhat'),clever:cl?cl.dataset.gl:null,ml:n?n.style.marginLeft:''}});
console.log(JSON.stringify(r));
chk('white → beyaz (parantezsiz, 2. anlamdan)',r.white==='beyaz');chk('stripe → çizgi (çeviride geçen)',r.stripe==='çizgi');chk('fact → gerçek',r.fact==='gerçek');chk('mavi kelime adaylardan bağlama uyan: nose → burun',/^burun/.test(r.nose||''));
chk('geniş anlamda kelimeye yan boşluk (binme yok): '+r.space,r.space>5);
chk('hata yok',!errs.filter(e=>!/serviceWorker/.test(e)).length);console.log(errs.join('|'));console.log(ok?'OK gloss-context':'FAIL');await b.close();process.exit(ok?0:1)})();
