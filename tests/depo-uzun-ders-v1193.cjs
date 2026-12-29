// v1193: depodaki uzun podcast dersi (LEP: 2 saat, ~2000 cümle, ~25.000 kelime, sesli, cümle zamanlı) kütüphaneye iner ve sayfa/kaydırma modunda açılır; açılış makul sürer, hata yok.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>/YT|allow-same|serviceWorker/.test(e.message)||er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{const w=ms=>new Promise(z=>setTimeout(z,ms)),o={};setAppLang('en');D.texts=[];D.courses=[];
 const S=[],T=[];for(let i=0;i<2000;i++){S.push(['So I was thinking about number '+i+' and, you know, it is quite an interesting thing to talk about, isn’t it?']);T.push([i*3.6,i*3.6+3.4])}
 const t0=performance.now();const R=importPackData({kind:'kelime-dersleri',v:2,from:'depo',at:Date.now(),courses:[{l:'en',n:"Luke's English Podcast 2026",lqid:7100000034000,lvl:5,cat:'Podcast',lessons:[{lqid:7100000034001,n:'1014. World News Quiz',lvl:5,tags:[],sents:S,ts:T,au:'https://example.org/a.mp3',dur:7300}]}]});o.imp=Math.round(performance.now()-t0);o.nL=R.nL;
 const i=D.texts.findIndex(x=>x.lqid==7100000034001);o.cues=(D.texts[i].cues||[]).length;o.words=D.texts[i].t.split(/\s+/).length;
 const t1=performance.now();openL(i);await w(50);o.open=Math.round(performance.now()-t1);await w(800);o.txt=document.querySelectorAll('#txt .w,#vls .w,#vpage .w,#vsent .w').length;
 const t2=performance.now();try{D.rdMode0='scroll';openL(i,true)}catch(e){o.e=String(e)}await w(50);o.scroll=Math.round(performance.now()-t2);await w(800);o.txt2=document.querySelectorAll('#txt .w,#vls .w,#vpage .w,#vsent .w').length;return o});
console.log(JSON.stringify(r));assert.strictEqual(r.nL,1);assert.strictEqual(r.cues,2000);assert(r.words>40000);assert(r.txt>0,'metin çizildi');assert(r.open<8000&&r.scroll<8000,'açılış uzun sürdü');assert(!er.length,er.join());
console.log('OK depo-uzun-ders');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
