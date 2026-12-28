// Lexora telefon ikizi taraması (S26 Ultra ölçüleri): her ekran × dil (en/de/ru) × okuma modu × tema.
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
  for(const lang of LANGS)for(const [name,setup] of SCREENS){
   await boot();errs=[];
   await p.evaluate(async({lang,setup})=>{D.lang=lang;try{senseSyncLazy()}catch(e){}await eval('(async()=>{'+setup+'})()')},{lang,setup}).catch(e=>errs.push('açılış: '+String(e.message).split('\n')[0].slice(0,200)));
   await p.waitForTimeout(450);
   console.log('M',theme,lang,name,JSON.stringify(await p.evaluate(()=>{const r=e=>{if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.left),Math.round(b.right),Math.round(b.top),Math.round(b.bottom)]};const h=document.querySelector('#v .vlhead');const mm=document.querySelector('main'),m=getComputedStyle(mm);const bt=[...(h?h.querySelectorAll('button'):[])].filter(b=>b.getBoundingClientRect().width>0);const tx=document.querySelector('#txt');const gs=e=>e?getComputedStyle(e):null,vt=document.querySelector('#v .vlhead .vtop'),bk=document.querySelector('#v .vlhead .vtop button.vx svg'),cn=document.querySelector('#v .vlhead .vcoin .vr-in')||document.querySelector('#v .vlhead .vcoin');return {mpt:m.paddingTop,hmt:h?gs(h).marginTop+'/'+gs(h).paddingTop:'',vtp:vt?gs(vt).padding:'',backSvg:r(bk),coin:r(cn),body:document.body.className,mainPad:m.paddingLeft+'/'+m.paddingRight,main:r(mm),head:r(h),hm:h?getComputedStyle(h).marginLeft+'/'+getComputedStyle(h).marginRight:'',btns:bt.map(b=>[(b.getAttribute('aria-label')||b.textContent).trim().slice(0,12),...r(b)]),txt:r(tx),firstW:r(document.querySelector('#txt .w'))}}).catch(e=>String(e))));
   const info=await p.evaluate(SEL=>{
    const vis=e=>{const r=e.getBoundingClientRect(),cs=getComputedStyle(e);return r.width>2&&r.height>2&&cs.visibility!=='hidden'&&cs.display!=='none'&&+cs.opacity>0.05&&!e.closest('[hidden],[aria-hidden=true]')};
    const lab=e=>((e.getAttribute('aria-label')||e.title||e.textContent||e.value||e.id||e.className||e.tagName)+'').replace(/\s+/g,' ').trim().slice(0,48);
    const css=e=>e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(typeof e.className==='string'&&e.className?'.'+e.className.trim().split(/\s+/).slice(0,3).join('.'):'');
    const scrollX=e=>{for(let a=e.parentElement;a&&a!==document.body;a=a.parentElement){const o=getComputedStyle(a).overflowX;if((o==='auto'||o==='scroll'||o==='hidden')&&a.scrollWidth>a.clientWidth+1)return a}return null};
    const out={docOverflow:Math.max(0,document.scrollingElement.scrollWidth-innerWidth),off:[],clip:[],small:[],dup:[],plainChk:[],labels:[],styles:{}};
    for(const c of document.querySelectorAll('input[type=checkbox]'))if(vis(c)&&getComputedStyle(c).appearance!=='none')out.plainChk.push(((c.closest('label')||c.parentElement).textContent||'').replace(/\s+/g,' ').trim().slice(0,40));
    const all=[...document.body.querySelectorAll('*')].filter(vis);
    const seenOff=new Set();
    for(const e of all){const r=e.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight*3)continue;
     if((r.right>innerWidth+1.5||r.left<-1.5)&&!scrollX(e)&&getComputedStyle(e).position!=='fixed'||(getComputedStyle(e).position==='fixed'&&(r.right>innerWidth+1.5||r.left<-1.5)&&r.left<innerWidth&&r.right>0)){
      if([...seenOff].some(p=>p.contains(e)))continue;seenOff.add(e);out.off.push(css(e)+' ['+Math.round(r.left)+'…'+Math.round(r.right)+'] "'+lab(e).slice(0,30)+'"')}
     const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>1);
     if(own){const cs=getComputedStyle(e);if(e.scrollWidth>e.clientWidth+2&&cs.overflowX==='hidden'&&cs.textOverflow!=='ellipsis'&&cs.display!=='inline')out.clip.push(css(e)+' "'+lab(e).slice(0,36)+'" ('+e.scrollWidth+'>'+e.clientWidth+')');
      else if(e.scrollHeight>e.clientHeight+3&&cs.overflowY==='hidden'&&!cs.webkitLineClamp.match(/\d/)&&e.clientHeight>0&&cs.display!=='inline')out.clip.push(css(e)+' "'+lab(e).slice(0,36)+'" (dikey '+e.scrollHeight+'>'+e.clientHeight+')')}}
    const cl=[...document.querySelectorAll(SEL)].filter(e=>!e.disabled&&e.type!=='file'&&vis(e)),els=cl.filter(e=>!cl.some(o=>o!==e&&e.contains(o)&&o.tagName!=='INPUT'));
    const byLab={};
    for(const e of els){const r=e.getBoundingClientRect(),l=lab(e);
     if(r.top<innerHeight&&r.bottom>0&&(r.width<36||r.height<36)&&!e.closest('.w,.ss,.vs,#txt,#vpage,#vls,label'))out.small.push(l+' '+Math.round(r.width)+'×'+Math.round(r.height)+' '+css(e));
     (byLab[l]=byLab[l]||[]).push(e);out.labels.push(l);
     if(e.tagName==='BUTTON'&&r.width>70){const cs=getComputedStyle(e),k=Math.round(r.height)+'px r'+cs.borderRadius+' '+cs.fontSize+'/'+cs.fontWeight;(out.styles[k]=out.styles[k]||[]).push(l.slice(0,22))}}
    for(const [l,a] of Object.entries(byLab))if(a.length>1&&l.length>3&&!a[0].closest('#dlist,.drow,.lx-tgrid,#txt,.brd-r,.lcard,.ccard,table,li'))out.dup.push(l+' ×'+a.length);
    return out},SEL).catch(e=>({err:String(e.message).slice(0,200)}));
   const shot=`${P.name}-${theme}-${lang}-${name}.jpg`;if(theme==='light'||/oku-|anki-on|dict-kart|home/.test(name))await p.screenshot({path:path.join(outDir,shot),type:'jpeg',quality:55,scale:'css'}).then(()=>report.shots.push(shot)).catch(()=>{});
   const id=`${P.name}/${theme}/${lang}/${name}`;
   const f={id,errs:[...new Set(errs)],...info};delete f.labels;delete f.styles;
   if(f.errs.length||f.err||f.docOverflow>1||f.off?.length||f.clip?.length||f.small?.length||f.dup?.length||f.plainChk?.length)report.findings.push(f);
   if(P===PROFILES[0]&&theme===THEMES[0]){(report.parity[name]=report.parity[name]||{})[lang]={labels:info.labels||[],styles:info.styles||{}}}
   process.stderr.write('.')
  }
  await ctx.close()
 }
 fs.writeFileSync(path.join(outDir,'rapor.json'),JSON.stringify(report,null,1));console.log('\nbulgu:',report.findings.length,'→',path.join(outDir,'rapor.json'));
 await b.close();srv.close()
})().catch(e=>{console.error(e);process.exit(1)});
