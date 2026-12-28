// Lexora gerçek kullanım akışı + menü denetimi (S26 Ultra). Geçici test aracı.
// Çalıştır: PLAYWRIGHT_PATH=... node tools/phone-scan.cjs [çıktı klasörü]  → rapor.json + ekran görüntüleri
// Bulur: yatay taşma, ekran dışına çıkan öğe, kırpılan yazı, küçük dokunma alanı, aynı ekranda tekrar eden düğme, diller arası düğme farkı, JS hatası.
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const root=path.join(__dirname,'..'),outDir=process.argv[2]||'/tmp/phone-scan';fs.mkdirSync(outDir,{recursive:true});
const types={'.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/json','.txt':'text/plain'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(root,p);if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
// Not: ekran yoğunluğu (DPR) 1 tutulur; kart çerçevesi (sandbox iframe) başsız Chrome'da yüksek DPR ile yanlış ölçeklenip sahte bulgu üretiyor. Yerleşim CSS pikseline bağlıdır.
// Galaxy S26 Ultra: tahmini CSS ölçüleri (Chrome/PWA, varsayılan ekran yakınlaştırması). 'buyuk' = sistemde büyük yazı/ekran yakınlaştırma.
const PROFILES=(process.env.PROFILES||'s26u').split(',').map(n=>({s26u:{name:'s26u',w:384,h:824,dpr:1},buyuk:{name:'buyuk',w:340,h:730,dpr:1}})[n]);
const LANGS=(process.env.LANGS||'en,de,ru').split(','),THEMES=(process.env.THEMES||'light,dark').split(',');
const W=ms=>`await new Promise(r=>setTimeout(r,${ms}))`;
const L="D.texts.findIndex(t=>t.id==='scan-'+D.lang)",V="D.texts.findIndex(t=>t.id==='scanv-'+D.lang)";
const SCREENS=[
 ['home',"go('home')"],['lib',"go('lib')"],['course',`openC(D.texts[${L}].c)`],
 ['oku-sayfa',`mode='read';openL(${L});${W(500)}`],['oku-cumle',`openL(${L});${W(300)};mode='sent';draw();${W(400)}`],['oku-kaydir',`openL(${L});${W(300)};mode='scroll';draw();${W(400)}`],
 ['oku-kelime',`openL(${L});${W(600)};(document.querySelector('#txt .w')||{click(){}}).click();${W(500)}`],
 ['oku-ayar',`openL(${L});${W(500)};if(typeof lxOpenLessonSettings==='function')lxOpenLessonSettings();${W(400)}`],
 ['ses-sayfa',`D.vlMode='page';openL(${V});${W(900)}`],['ses-cumle',`D.vlMode='sent';openL(${V});${W(900)}`],['ses-kaydir',`D.vlMode='scroll';openL(${V});${W(900)}`],
 ['dict',"go('dict')"],['dict-kart',`go('dict');${W(500)};(document.querySelector('#dlist .drow')||{click(){}}).click();${W(500)}`],
 ['dict-filtre',`go('dict');${W(400)};(document.querySelector('[onclick*="dfOpen"],[onclick*="dfSheet"],.dfbtn')||{click(){}}).click();${W(400)}`],
 ['add-video',"go('add');lxSetAddTab('video')"],['add-text',"go('add');lxSetAddTab('text')"],['add-file',"go('add');lxSetAddTab('file')"],['add-vocab',"go('add');lxSetAddTab('vocab')"],
 ['rev',"go('rev')"],['anki-deste',"go('study')"],
 ['anki-on',`startRev('@L:'+D.lang);${W(700)}`],['anki-arka',`startRev('@L:'+D.lang);${W(700)};([...document.querySelectorAll('.rbot button,button')].find(b=>/Cevabı göster/.test(b.textContent))||{click(){}}).click();${W(500)}`],
 ['browse',"go('browse')"],['astats',"go('astats')"],['stats',"go('stats')"],['settings',"go('settings')"],['bak',"go('bak')"],['repair',"go('repair')"],['export',"go('export')"],['lqimp',"go('lqimp')"],['vid',"go('vid')"],
].filter(s=>!process.env.ONLY||new RegExp(process.env.ONLY).test(s[0]));
const SEL='button,a[href],a[onclick],[onclick],summary,select,[role=button],input[type=checkbox],input[type=radio],input[type=range]';
const TEXT={en:['The old lighthouse keeper rarely spoke to anyone in the village.','Every evening he climbed the narrow stairs to light the lamp.','Ships far out at sea relied on that small, steady flame.','"Will you come down for dinner tonight?" asked the baker.','He shook his head and looked at the dark water below.','Nobody knew how long he had lived there alone.'],
 de:['Der alte Leuchtturmwärter sprach nur selten mit jemandem im Dorf.','Jeden Abend stieg er die schmale Treppe hinauf, um die Lampe anzuzünden.','Schiffe weit draußen auf dem Meer verließen sich auf diese kleine Flamme.','„Kommst du heute Abend zum Essen herunter?“, fragte der Bäcker.','Er schüttelte den Kopf und blickte auf das dunkle Wasser.','Niemand wusste, wie lange er schon dort allein lebte.'],
 ru:['Старый смотритель маяка редко разговаривал с кем-нибудь в деревне.','Каждый вечер он поднимался по узкой лестнице, чтобы зажечь лампу.','Корабли далеко в море полагались на это маленькое пламя.','«Ты спустишься сегодня на ужин?» — спросил пекарь.','Он покачал головой и посмотрел на тёмную воду внизу.','Никто не знал, как долго он жил там один.']};
const WORDS={en:['lighthouse','keeper','rarely','stairs','flame','relied on','shook','narrow'],de:['Leuchtturmwärter','selten','Treppe','Flamme','verließen sich','schüttelte','schmale','Dorf'],ru:['смотритель','редко','лестнице','пламя','полагались','покачал','узкой','деревне']};
(async()=>{
 await new Promise(r=>srv.listen(0,r));const base='http://localhost:'+srv.address().port;
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const report={at:new Date().toISOString(),findings:[],parity:{},shots:[]};
 for(const P of PROFILES)for(const theme of THEMES){
  const ctx=await b.newContext({viewport:{width:P.w,height:P.h},deviceScaleFactor:P.dpr,isMobile:true,hasTouch:true,serviceWorkers:'block',colorScheme:theme,userAgent:'Mozilla/5.0 (Linux; Android 16; SM-S948B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36'});
  await ctx.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
  const p=await ctx.newPage();let errs=[];
  await p.addInitScript(()=>{window.__xLT=[];try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__xLT.push(e.duration)}).observe({type:'longtask',buffered:false})}catch(e){}});
  p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|net::ERR|serviceWorker|favicon/.test(m.text()))errs.push('konsol: '+m.text().slice(0,180))});
  p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))errs.push('JS: '+e.message.slice(0,200))});p.on('dialog',d=>d.dismiss().catch(()=>{}));p.on('popup',pp=>pp.close().catch(()=>{}));
  const boot=async()=>{await p.goto(base+'/index.html');await p.waitForFunction(()=>window.booted,null,{timeout:20000}).catch(()=>{});await p.waitForTimeout(500)};
  await boot();
  await p.evaluate(async({TEXT,WORDS,theme})=>{
   try{localStorage.setItem('lexora-theme',theme)}catch(e){}
   const png=async c=>{const cv=new OffscreenCanvas(320,320),x=cv.getContext('2d');x.fillStyle=c;x.fillRect(0,0,320,320);return await cv.convertToBlob({type:'image/png'})};
   await putImgs([['scan-a.png',await png('#7aa')],['scan-b.png',await png('#a87')]]);
   for(const l of ['en','de','ru']){
    const body=Array.from({length:8},()=>TEXT[l].join(' ')).join('\n\n'),c=typeof lxCourseFor==='function'?lxCourseFor(l):undefined;
    D.texts.push({id:'scan-'+l,l,c,n:TEXT[l][0].slice(0,60),t:body});
    let t=0;const cues=[];for(let i=0;i<24;i++){const s=TEXT[l][i%TEXT[l].length];cues.push({a:t,b:t+4,t:s});t+=4}
    D.texts.push({id:'scanv-'+l,l,c,n:'Audio '+TEXT[l][1].slice(0,40),t:cues.map(q=>q.t).join(' '),cues,au:'https://localhost.invalid/a.mp3',dur:96});
    WORDS[l].forEach((w,i)=>{const two=i%3===0;D.words[l+':'+w.toLowerCase()]={w,l,s:i===7?2:1,lv:1+i%4,tr:two?'birinci anlam '+i+' / ikinci uzun bir anlam '+i:'anlam '+i,en:two?'first meaning / second meaning':'meaning '+i,ex:TEXT[l][i%6],extr:'Örnek cümlenin Türkçe çevirisi burada durur.',hint:'İpucu: '+w+' kelimesini hatırlatan kısa bir not.',pos:/\s/.test(w)?'Phrase':'Noun',cefr:'B1',category:'Günlük',tags:'Siklik::'+(1+i%3)+'_x',cfx:1,
      aiSenses:two?[{ex:TEXT[l][i%6],tr:'Çeviri bir.'},{ex:TEXT[l][(i+1)%6],tr:'Çeviri iki.'}]:undefined,imgs:two?['scan-a.png','scan-b.png']:['scan-a.png'],img:'scan-a.png',
      sc:i<3?{t:2,due:Date.now()-1000,ivl:3,fac:2500,reps:3,lapses:0,step:0}:undefined}})
   }
   conf().senseCards=true;save();if(typeof flush==='function')await flush()
  },{TEXT,WORDS,theme});
  const res={flow:[],menus:[]};
  const pre=async()=>{await p.evaluate(()=>{window.__xLT=[];document.body.querySelectorAll(':scope>*').forEach(e=>e.dataset.pre=1)})};
  const lt=async()=>p.evaluate(()=>{const a=(window.__xLT||[]).filter(x=>x>250).map(Math.round);window.__xLT=[];return a});
  const MRE=/Menu|Sheet|Prefs|lxOpen|openTheme|dfOpen|Filter|filter|Sort|sort|Settings|Picker/;
  const LRE=/menü|ayar|seçenek|filtre|sırala|görünüm|tema|dil seç|⋮|⋯|☰/i;
  if(process.env.PROBE2)for(const lang of LANGS)for(const variant of ['dokunmadan','kelime+kapat','5 kelime','mod değiştir']){
   await p.goto(base+'/index.html');await p.waitForFunction(()=>window.booted,null,{timeout:20000}).catch(()=>{});await p.waitForTimeout(500);errs=[];
   await p.evaluate(l=>{D.lang=l;go('lib')},lang);await p.waitForTimeout(200);
   await p.evaluate(()=>{const i=D.texts.findIndex(t=>t.id==='scan-'+D.lang);openL(i)});await p.waitForTimeout(500);
   const h0=await p.evaluate(()=>history.length+' '+JSON.stringify(history.state));
   if(variant!=='dokunmadan'&&variant!=='mod değiştir'){const n=variant==='5 kelime'?5:1;for(let k=0;k<n;k++){const b=await p.evaluate(k=>{const w=document.querySelectorAll('#txt .w')[3+k*6];const r=w.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}},k);await p.touchscreen.tap(b.x,b.y);await p.waitForTimeout(400)}
    await p.touchscreen.tap(192,700);await p.waitForTimeout(400)}
   if(variant==='mod değiştir')await p.evaluate(async()=>{for(const m of ['sent','scroll','read']){mode=m;draw();await new Promise(r=>setTimeout(r,150))}});
   const h1=await p.evaluate(()=>history.length+' '+JSON.stringify(history.state)+' pk='+!!document.getElementById('lxpk'));
   const g=await p.evaluate(()=>{const r=document.querySelector('.vtop button').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}});
   await p.touchscreen.tap(g.x,g.y);await p.waitForTimeout(700);
   const t1=await p.evaluate(()=>tab+'/'+(typeof libView!=='undefined'?libView:''));
   let t2='';if(/lesson/.test(t1)){await p.touchscreen.tap(g.x,g.y);await p.waitForTimeout(700);t2=await p.evaluate(()=>tab)}
   const ta=Date.now();await p.evaluate(()=>{const i=D.texts.findIndex(t=>t.id==='scanv-'+D.lang);openL(i)});await p.waitForFunction(()=>document.querySelectorAll('#vls .w').length>0,null,{timeout:5000}).catch(()=>{});const am=Date.now()-ta;
   console.log('PROBE2',lang,variant,'| geçmiş önce',h0,'| sonra',h1,'| Geri→',t1,t2?'| 2. Geri→ '+t2:'','| sesli ders çizim',am+'ms','errs',JSON.stringify(errs));
  }
  if(process.env.PROBE)for(const lang of LANGS){
   await boot();errs=[];await p.evaluate(l=>{D.lang=l},lang);
   await p.evaluate(()=>{const i=D.texts.findIndex(t=>t.id==='scan-'+D.lang);openL(i)});await p.waitForTimeout(500);await pre();
   const box=await p.evaluate(()=>{const w=document.querySelectorAll('#txt .w')[7];const r=w.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,t:w.textContent}});
   await p.touchscreen.tap(box.x,box.y);await p.waitForTimeout(600);
   const a=await p.evaluate(()=>({nw:[...document.body.querySelectorAll(':scope>*:not([data-pre])')].map(e=>e.tagName+'#'+e.id+'.'+e.className).slice(0,6),pk:!!document.getElementById('lxpk'),sh:!!document.getElementById('sh2'),dlg:[...document.querySelectorAll('dialog[open]')].map(d=>d.id)}));
   const back=await p.evaluate(()=>[...document.querySelectorAll('.vtop button,.vtop a,.vtop [onclick]')].slice(0,4).map(b=>(b.getAttribute('aria-label')||b.title||b.textContent).trim().slice(0,20)+'|'+(b.getAttribute('onclick')||'').slice(0,50)));
   await p.evaluate(()=>{const i=D.texts.findIndex(t=>t.id==='scanv-'+D.lang);openL(i)});await p.waitForTimeout(900);
   const v=await p.evaluate(()=>({tab,mode:D.vlMode,w:document.querySelectorAll('#v .w').length,vls:document.querySelectorAll('#vls .w').length,vs:document.querySelectorAll('.vs').length,ss:document.querySelectorAll('.ss').length,txt:(document.getElementById('v')||{innerText:''}).innerText.length,cues:(D.texts[cur].cues||[]).length,l:D.texts[cur].l}));
   console.log('PROBE',lang,'tap',box.t,JSON.stringify(a),'back',JSON.stringify(back),'audio',JSON.stringify(v),'errs',JSON.stringify(errs));
  }
  if(!process.env.SKIP_FLOW)for(const lang of LANGS){
   const step=async(name,fn,limit=400)=>{errs=[];await pre();const t0=Date.now();let note='';try{note=await fn()||''}catch(e){note='HATA '+String(e.message).split('\n')[0].slice(0,160)}const ms=Date.now()-t0,lts=await lt();
    const r={lang,name,ms,note,errs:[...new Set(errs)],lt:lts};if(r.errs.length||lts.length||/HATA|YOK|KAPANDI/.test(note)||ms>limit)r.flag=1;res.flow.push(r)};
   const t0=Date.now();await boot();res.flow.push({lang,name:'açılış',ms:Date.now()-t0,errs:[...new Set(errs)]});
   await p.evaluate(l=>{D.lang=l;try{senseSyncLazy()}catch(e){}},lang);
   await step('ders aç',async()=>p.evaluate(async()=>{const i=D.texts.findIndex(t=>t.id==='scan-'+D.lang);openL(i);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return document.querySelectorAll('#txt .w').length+' kelime'}),900);
   for(let k=0;k<5;k++)await step('kelimeye dokun '+(k+1),async()=>p.evaluate(async k=>{const ws=[...document.querySelectorAll('#txt .w')];const w=ws[k*7];if(!w)return 'kelime YOK';w.click();await new Promise(r=>setTimeout(r,120));const sh=document.querySelector('#sh2,.rmenu2,.wpanel,#wp,.lqsheet,.lq5sheet,dialog[open]');return (w.textContent.trim())+(sh?' → panel':' → panel YOK?')},k),500);
   for(const m of ['sent','scroll','read'])await step('mod '+m,async()=>p.evaluate(async m=>{mode=m;draw();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const w=document.querySelector('#txt .w,.ss .w,.w');return w?'ilk kelime y='+Math.round(w.getBoundingClientRect().top):'kelime YOK'},m),500);
   await step('ders ayarları',async()=>p.evaluate(async()=>{lxOpenLessonSettings();await new Promise(r=>setTimeout(r,200));const d=document.getElementById('lxLessonSettings');return d&&d.open?'açık':'açılmadı YOK'}));
   await step('geri (ders)',async()=>p.evaluate(async()=>{const d=document.getElementById('lxLessonSettings');if(d&&d.open)d.close();const b=document.querySelector('.vtop button,.vtop a,.lq5 .vback,[onclick*="go(\'lib\')"],[onclick*="goBack"]');if(!b)return 'Geri YOK';b.click();await new Promise(r=>setTimeout(r,300));return 'sekme='+tab}));
   await step('sesli ders aç',async()=>p.evaluate(async()=>{const i=D.texts.findIndex(t=>t.id==='scanv-'+D.lang);openL(i);await new Promise(r=>setTimeout(r,300));return 'sekme='+tab+' cümle='+document.querySelectorAll('.vs,.ss,#vls .w').length}),900);
   for(const m of ['sent','scroll','page'])await step('ses mod '+m,async()=>p.evaluate(async m=>{D.vlMode=m;draw();await new Promise(r=>setTimeout(r,200));return 'ok'},m),600);
   await step('sözlük',async()=>p.evaluate(async()=>{go('dict');await new Promise(r=>setTimeout(r,200));return document.querySelectorAll('#dlist .drow').length+' satır'}),600);
   await step('sözlükte yaz',async()=>{const q=lang==='ru'?'ле':lang==='de'?'Tre':'li';for(const ch of q){await p.type('#dq',ch,{delay:30})}await p.waitForTimeout(400);return p.evaluate(()=>document.querySelectorAll('#dlist .drow').length+' sonuç')},1200);
   await step('sözlük kartı',async()=>p.evaluate(async()=>{const r=document.querySelector('#dlist .drow');if(!r)return 'satır YOK';r.click();await new Promise(r=>setTimeout(r,300));return 'ok'}),700);
   await step('tekrar başlat',async()=>p.evaluate(async()=>{startRev('@L:'+D.lang);await new Promise(r=>setTimeout(r,500));return document.querySelector('.rev')?'kart':'kart YOK'}),900);
   for(let k=0;k<4;k++)await step('cevap+not '+(k+1),async()=>p.evaluate(async()=>{const s=document.querySelector('.rbot .show');if(!s)return document.querySelector('.rev')?'cevap düğmesi yok':'tekrar bitti';s.click();await new Promise(r=>setTimeout(r,250));const b=document.querySelector('.rbot .a3');if(!b)return 'not düğmesi YOK';b.click();await new Promise(r=>setTimeout(r,350));return 'ok'}),900);
   for(const t of ['home','lib','stats','settings','browse','astats'])await step('sekme '+t,async()=>p.evaluate(async t=>{go(t);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return 'ok'},t),600);
   await step('ayarlar kaydır',async()=>p.evaluate(async()=>{go('settings');await new Promise(r=>setTimeout(r,200));const h=document.scrollingElement.scrollHeight;for(let y=0;y<h;y+=400){scrollTo(0,y);await new Promise(r=>requestAnimationFrame(r))}return 'yükseklik '+h}),1500);
  }
  if(!process.env.SKIP_MENU)for(const lang of (process.env.MLANGS||'en').split(','))for(const [name,setup] of SCREENS){
   const open=async()=>{await boot();errs=[];await p.evaluate(async({lang,setup})=>{D.lang=lang;try{senseSyncLazy()}catch(e){}await eval('(async()=>{'+setup+'})()')},{lang,setup}).catch(()=>{});await p.waitForTimeout(400)};
   await open();
   const cands=await p.evaluate(({M,L})=>{const vis=e=>{const r=e.getBoundingClientRect(),cs=getComputedStyle(e);return r.width>2&&r.height>2&&r.top<innerHeight&&r.bottom>0&&cs.visibility!=='hidden'&&cs.display!=='none'};
    return [...document.querySelectorAll('button,[onclick],[role=button],summary')].filter(vis).map((e,i)=>({i,oc:(e.getAttribute('onclick')||'').slice(0,60),lab:((e.getAttribute('aria-label')||e.title||e.textContent)+'').replace(/\s+/g,' ').trim().slice(0,30)})).filter(c=>new RegExp(M).test(c.oc)||new RegExp(L,'i').test(c.lab)).slice(0,14)},{M:MRE.source,L:LRE.source});
   for(const c of cands){
    await open();await pre();
    const r=await p.evaluate(async({c})=>{const vis=e=>{const r=e.getBoundingClientRect(),cs=getComputedStyle(e);return r.width>2&&r.height>2&&cs.visibility!=='hidden'&&cs.display!=='none'};
     const all=[...document.querySelectorAll('button,[onclick],[role=button],summary')].filter(e=>{const r=e.getBoundingClientRect(),cs=getComputedStyle(e);return r.width>2&&r.height>2&&r.top<innerHeight&&r.bottom>0&&cs.visibility!=='hidden'&&cs.display!=='none'});
     const el=all[c.i];if(!el)return {note:'düğme bulunamadı'};el.click();await new Promise(r=>setTimeout(r,500));
     const layers=[...document.body.querySelectorAll(':scope>*:not([data-pre])'),...document.querySelectorAll('dialog[open]')].filter(vis);
     const lab=e=>((e.getAttribute('aria-label')||e.title||e.textContent||e.value||'')+'').replace(/\s+/g,' ').trim().slice(0,40);
     const out={layers:layers.length,off:[],cut:[],dup:[],plainChk:[],closeOnToggle:[],toggles:0};
     for(const Lr of layers){
      const els=[...Lr.querySelectorAll('*')].filter(vis);
      for(const e of els){const r=e.getBoundingClientRect();if((r.right>innerWidth+1.5||r.left<-1.5)&&r.width<innerWidth*1.5){let sc=false;for(let a=e.parentElement;a&&a!==Lr.parentElement;a=a.parentElement){const o=getComputedStyle(a).overflowX;if((o==='auto'||o==='scroll'||o==='hidden')&&a.scrollWidth>a.clientWidth+1){sc=true;break}}if(!sc&&out.off.length<4)out.off.push(e.tagName.toLowerCase()+'.'+String(e.className).split(' ')[0]+' ['+Math.round(r.left)+'…'+Math.round(r.right)+'] '+lab(e).slice(0,24))}}
      const bottom=Math.max(...els.map(e=>e.getBoundingClientRect().bottom),0);const scroller=els.some(e=>{const o=getComputedStyle(e).overflowY;return (o==='auto'||o==='scroll')&&e.scrollHeight>e.clientHeight+2})||['auto','scroll'].includes(getComputedStyle(Lr).overflowY);
      if(bottom>innerHeight+2&&!scroller)out.cut.push('alt '+Math.round(bottom)+'>'+innerHeight+' kaydırma yok');
      const cl=els.filter(e=>e.matches('button,[onclick],[role=button],summary,label')),by={};for(const e of cl){const l=lab(e);if(l.length>2)(by[l]=by[l]||[]).push(e)}
      for(const [l,a] of Object.entries(by))if(a.length>1&&!a.every((e,i)=>i===0||a[0].contains(e)||e.contains(a[0])))out.dup.push(l+' ×'+a.length);
      for(const x of Lr.querySelectorAll('input[type=checkbox]'))if(vis(x)&&getComputedStyle(x).appearance!=='none')out.plainChk.push(lab(x.closest('label')||x.parentElement).slice(0,30));
      const togs=[...Lr.querySelectorAll('input[type=checkbox],[role=switch],button[aria-pressed]')].filter(e=>vis(e)||vis(e.closest('label')||e)).slice(0,10);
      for(const t of togs){out.toggles++;const tg=t.closest('label')||t;tg.click();await new Promise(r=>setTimeout(r,250));const still=document.contains(Lr)&&vis(Lr)&&(Lr.tagName!=='DIALOG'||Lr.open);
       if(!still){out.closeOnToggle.push(lab(t.closest('label')||t.parentElement||t).slice(0,30));break}tg.click();await new Promise(r=>setTimeout(r,200))}
     }
     return out},{c}).catch(e=>({note:'HATA '+String(e.message).split('\n')[0].slice(0,160)}));
    const lts=await lt();const f={lang,screen:name,btn:c.lab||c.oc,...r,errs:[...new Set(errs)],lt:lts};
    if(f.note||f.errs.length||f.lt.length||f.off?.length||f.cut?.length||f.dup?.length||f.plainChk?.length||f.closeOnToggle?.length)f.flag=1;res.menus.push(f);process.stderr.write('m')
   }
  }
  fs.writeFileSync(path.join(outDir,'akis.json'),JSON.stringify(res,null,1));
  for(const f of res.flow)console.log((f.flag?'F ':'  ')+'AKIŞ',f.lang,f.name,f.ms+'ms',f.note||'',f.errs?.length?JSON.stringify(f.errs):'',f.lt?.length?'donma:'+f.lt.join(','):'');
  for(const f of res.menus)if(f.flag)console.log('F MENÜ',f.lang,f.screen,'«'+f.btn+'»',JSON.stringify({n:f.note,l:f.layers,off:f.off,cut:f.cut,dup:f.dup,chk:f.plainChk,kapanan:f.closeOnToggle,err:f.errs,lt:f.lt}).slice(0,500));
  console.log('menü denendi:',res.menus.length,'işaretli:',res.menus.filter(f=>f.flag).length);
  await ctx.close()
 }
 await b.close();srv.close()
})().catch(e=>{console.error(e);process.exit(1)});
