// v1177 (G17, G10; Pilot 29.12): cevaptan sonra terimin Türkçe karşılığı ve "Kuralı öğren" düğmesi. Cümle, seçenekler, Devam oynamaz; hiçbir şey ekrandan taşmaz;
// kart alttan açılır, seçenek değişince değil yalnız ✕ ile kapanır; açıkken tur kendiliğinden geçmez. Açık ve koyu tema. SHOT=1 ile /tmp/go-*.png
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const er=[];
for(const[w,h]of[[416,858],[360,640],[390,844]])for(const th of['light','dark']){const p=await(await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:2,serviceWorkers:'block'})).newPage();p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxGrLearnBtn);
const r=await p.evaluate(async th=>{document.documentElement.dataset.theme=th;const T=e=>e&&e.getBoundingClientRect(),out=e=>{const B=T(e);return!!B&&(B.right>innerWidth+0.5||B.left<-0.5||B.bottom>innerHeight+0.5)},o={};
 const R=async(id,l,j)=>{lang=()=>l;studyDeck='all';tab='study';mode='gram';const x=grBank(l).find(x=>x.id===id);q={sm:'gram',gr:l,list:[x],i:0,ok:0,bad:0,res:{}};document.body.classList.add('study-focus');draw();const s=so();s.gsnd=false;
  const y0=T($('.sm-sent')).top,f0=T($('#p .sm-foot')).bottom;gramAns(j==null?-1:q.opt.indexOf(j));await new Promise(r=>setTimeout(r,300));
  const L=$('#sf .gr-learn'),N=$('#sf .gr-next'),y1=T($('.sm-sent')).top,n1=T(N);
  const z={mv:Math.abs(y1-y0),foot:Math.abs(T($('#p .sm-foot')).bottom-f0)>2,btn:!!L,btnOut:out(L)||out(N)||out($('.gr-tip')),wrap:L?L.offsetHeight>48:false,trm:document.querySelectorAll('#p .gr-trm').length,hs:document.documentElement.scrollWidth>innerWidth};
  if(L){L.click();await new Promise(r=>setTimeout(r,150));const S=$('#sh .gr-learn-sheet');z.open=!!S;z.sheetHs=S?S.scrollWidth>S.clientWidth+1:true;z.hl=!!$('#sh .grl-tb tr.hl');z.title=S?S.querySelector('h2').textContent:'';
   const c=document.querySelector('#sf .gr-chip:not(.ok)');if(c)grWhySel(+c.dataset.i);z.still=!!$('#sh .gr-learn-sheet');z.hold=q.hold===q.i;z.n2=Math.abs(T($('#sf .gr-next')).top-n1.top);
   $('#sh .gr-learn-sheet header button').click();z.closed=!$('#sh .gr-learn-sheet')&&!$('#sh').classList.contains('study-settings-host')}
  return z};
 o.art=await R('art:1','de',null);o.kasus=await R('kasus:16','de',null);o.gen=await R('gen:9','de',null);o.tense=await R('tense:20','en',null);o.cond=await R('cond:1','en',null);return o},th);
const J=w+'x'+h+' '+th+' '+JSON.stringify(r);
for(const k in r){const z=r[k];assert(z.mv<=1,'cümle oynadı '+k+J);assert(!z.foot,'alt alan oynadı '+k+J);assert(z.btn&&!z.btnOut&&!z.wrap&&!z.hs,'düğme/taşma '+k+J);assert(z.open&&!z.sheetHs,'kart '+k+J);assert(z.still&&z.hold&&z.n2<=1,'kart seçenekle kapandı/kaydı '+k+J);assert(z.closed,'✕ kapatmadı '+k+J)}
assert(r.kasus.hl||r.gen.hl,'hâl tablosunda vurgu yok '+J);
if(process.env.SHOT)for(const[id,l]of[['art:1','de'],['kasus:16','de'],['tense:20','en']]){await p.evaluate(([id,l])=>{lang=()=>l;q={sm:'gram',gr:l,list:[grBank(l).find(x=>x.id===id)],i:0,ok:0,bad:0,res:{}};draw();gramAns(-1)},[id,l]);await p.waitForTimeout(350);await p.screenshot({path:`/tmp/go-${w}-${th}-${id.replace(':','')}.png`});await p.evaluate(()=>lxGrLearnOpen());await p.waitForTimeout(200);await p.screenshot({path:`/tmp/go-${w}-${th}-${id.replace(':','')}-kart.png`});await p.evaluate(()=>lxGrLearnClose())}
await p.close()}
assert.deepEqual(er,[]);await b.close();console.log('PASS gramer-ogret-v1177')})().catch(e=>{console.error(String(e&&e.stack||e).slice(0,2500));process.exit(1)});
