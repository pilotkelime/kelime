// 🇹🇷 bayrağı: çeviri gizli kardeşi boş/eksik olsa da açılır-kapanır; çift tetiklenmez
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(900);let ok=true;
for(const v of ['plain','ok','empty','nosib']){
 const html=await p.evaluate(async v=>{D.words={};const w={w:'sucks',l:'en',s:1,lv:1,tr:'berbat olmak',en:'is awful',ex:'It sucks 😖 to get water up your nose.',extr:'Burnuna su kaçması çok berbat.',pos:'Verb'};
  if(v!=='plain'){const m=BUILTIN;D.models={1:{...m,id:1,flds:['Kelime','Resim','Cümle','Türkçe','İngilizce','Etiketler'],tmpls:[{name:'k',qfmt:m.qfmt,afmt:m.afmt}],css:m.css}};
   const tail=v==='ok'?'<span style="display:none">Burnuna su kaçması çok berbat.</span>':v==='empty'?'<span style="display:none"></span>':'';
   w.note={mid:1,ord:0,f:['sucks','','<div>It <b>sucks</b> 😖 to get water up your nose. <span '+TOG+'>🇹🇷</span>'+tail+'</div>','berbat olmak','is awful','Verb']}}
  D.words['en:sucks']=w;return await cardHtml(w,true,true)},v);
 await p.setContent('<iframe id=f sandbox="allow-scripts" style="width:390px;height:700px"></iframe>');await p.evaluate(h=>{document.getElementById('f').srcdoc=h},html);await p.waitForTimeout(1000);
 const fr=p.frames().find(f=>f!==p.mainFrame());const vis=()=>fr.evaluate(()=>[...document.querySelectorAll('span')].filter(s=>/Burnuna/.test(s.textContent)&&!s.querySelector('span')/* v869: çeviride karşılık <b> içinde */).map(s=>getComputedStyle(s).display).join());
 const fl=await fr.$('.lxflag, span:text-is("🇹🇷")');const bb=await fl.boundingBox();const tap=()=>p.touchscreen.tap(bb.x+bb.width/2,bb.y+bb.height/2);
 const a=await vis();await tap();await p.waitForTimeout(250);const c=await vis();await tap();await p.waitForTimeout(250);const d=await vis();
 const good=a.includes('none')||a==='' ,r=c==='block'&&d==='none';console.log(v,a,c,d);ok=ok&&r}
console.log(errs.join('|'));console.log(ok&&!errs.length?'OK flag-translation':'FAIL');await b.close();process.exit(ok&&!errs.length?0:1)})();
