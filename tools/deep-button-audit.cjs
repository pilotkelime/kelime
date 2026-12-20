// Lexora derin düğme denetimi: gerçekçi verilerle her ekran/pencerede
// Çalıştır: PLAYWRIGHT_PATH=... node tools/deep-button-audit.cjs > rapor.json  (her tıklamadan önce sayfa yeniden yüklenir; ~10 dk)
// 1) JS hatası veren, 2) etkisiz, 3) başka öğenin altında kalan (üst üste binen), 4) aynı ekranda tekrarlanan düğmeler.
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_PATH);
const root=process.argv[2]||path.join(__dirname,'..');
const types={'.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/json','.txt':'text/plain'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(root,p);if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f))});
const SKIP=/(^|\s)(sil|silinsin)\b|sıfırla|temizle|tümünü|geri yükle|eşitle|drive|çıkış|reset|delete|kaldır|izin|hesap|google|indir|paylaş|yükle|dışa aktar|içe aktar|gönder|biliyorum|askıya/i;
const fixture=JSON.parse(fs.readFileSync(path.join(root,'tests/fixtures/multi-sense.json'),'utf8')).words;
const W=ms=>`await new Promise(r=>setTimeout(r,${ms}))`;
const SCREENS=[
 ['home',"go('home')"],['lib',"go('lib')"],['course',"openC(D.texts[0].c)"],
 ['lesson',"openL(0)"],['lesson-de',"openL(1)"],
 ['lesson-wordsheet',`openL(0);${W(500)};(document.querySelector('#v .w, #v [data-k], #v span.w')||{click(){}}).click()`],
 ['dict',"go('dict')"],['dict-wordsheet',`go('dict');${W(500)};document.querySelector('#dlist .drow').click()`],
 ['add:video',"go('add');lxSetAddTab('video')"],['add:text',"go('add');lxSetAddTab('text')"],['add:file',"go('add');lxSetAddTab('file')"],['add:vocab',"go('add');lxSetAddTab('vocab')"],
 ['vid',"go('vid')"],['rev',"go('rev')"],['study',"go('study')"],['anki-study',"go('study')"],
 ['browse',"go('browse')"],['astats',"go('astats')"],['stats',"go('stats')"],['settings',"go('settings')"],['bak',"go('bak')"],['repair',"go('repair')"],['export',"go('export')"],['lqimp',"go('lqimp')"],
];
const SEL='button,a[href],a[onclick],[onclick],summary,select,[role=button],input[type=checkbox],input[type=radio]';
(async()=>{
 await new Promise(r=>srv.listen(0,r));const base='http://localhost:'+srv.address().port;
 const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
 const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block',hasTouch:true});
 await ctx.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 const p=await ctx.newPage();let errs=[];
 p.on('pageerror',e=>errs.push('JS: '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|ERR_|net::/.test(m.text()))errs.push('console: '+m.text().slice(0,160))});
 p.on('dialog',d=>d.dismiss().catch(()=>{}));p.on('popup',pp=>pp.close().catch(()=>{}));
 await p.goto(base+'/index.html');await p.waitForFunction(()=>window.booted,null,{timeout:15000}).catch(()=>{});await p.waitForTimeout(800);
 await p.evaluate(fx=>{
  D.words=Object.assign(D.words||{},fx);
  const en=['the','old','lighthouse','keeper','rarely','spoke','every','evening','climbed','stairs'];en.forEach((w,i)=>{if(!D.words['en:'+w])D.words['en:'+w]={w,l:'en',s:i%3?1:2,lv:1+i%4,tr:'anlam '+i,en:'meaning '+i,ex:'The '+w+' is here.'}});
  ['haus','baum','wettbewerb'].forEach((w,i)=>D.words['de:'+w]={w,l:'de',s:1,lv:2,tr:'anlam'+i,ex:'Der '+w+' ist hier.'});
  D.texts.push({id:'t-a1',l:'en',n:'Audit lesson',t:'The old lighthouse keeper rarely spoke, but every evening he climbed the stairs to light the lamp. Ships far out at sea relied on that small flame.'});
  D.texts.push({id:'t-a2',l:'de',n:'Audit Lektion',t:'Das alte Haus steht neben einem großen Baum. Jeden Abend sitzt der Mann im Garten und liest ein Buch.'});
  save();if(typeof DV!=='undefined')DV++;
 },fixture);
 await p.reload();await p.waitForFunction(()=>window.booted,null,{timeout:15000}).catch(()=>{});await p.waitForTimeout(800);
 const reset=async()=>{await p.reload();await p.waitForFunction(()=>window.booted,null,{timeout:15000}).catch(()=>{});await p.waitForTimeout(250);await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>{try{d.close()}catch(e){}});const s=document.getElementById('sh');if(s)s.innerHTML='';const s2=document.getElementById('sh2');if(s2)s2.remove()}).catch(()=>{})};
 const out={screens:{},errors:[],noEffect:[],covered:[],duplicates:[],offscreen:[]};
 for(const[name,setup]of SCREENS){
  const go=async()=>{await reset();errs=[];await p.evaluate(`(async()=>{${setup}})()`).catch(e=>errs.push('setup: '+e.message));await p.waitForTimeout(450)};
  await go();
  if(errs.length)out.errors.push({screen:name,button:'(ekran açılışı)',errors:[...new Set(errs)]});
  // görünür tıklanabilirler + çakışma/tekrar analizi
  const info=await p.evaluate(SEL=>{
   const vis=e=>{const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return r.width>2&&r.height>2&&cs.visibility!=='hidden'&&cs.display!=='none'&&+cs.opacity>0.05&&!e.closest('[hidden],[aria-hidden=true]')};
   const all=[...document.querySelectorAll(SEL)].filter(e=>!e.disabled&&e.type!=='file'&&vis(e));
   // iç içe tıklanabilirlerde en içtekini tut
   const els=all.filter(e=>!all.some(o=>o!==e&&e.contains(o)&&o.tagName!=='INPUT'));
   const lab=e=>((e.getAttribute('aria-label')||e.title||e.textContent||e.value||e.id||e.className||e.tagName)+'').replace(/\s+/g,' ').trim().slice(0,50);
   const covered=[],offscreen=[];
   els.forEach(e=>{const r=e.getBoundingClientRect();
    if(r.right<1||r.left>innerWidth-1)offscreen.push(lab(e)+' (yatay taşma x='+Math.round(r.left)+')');
    if(r.top<0||r.bottom>innerHeight)return;
    const pts=[[r.left+r.width/2,r.top+r.height/2],[r.left+4,r.top+4],[r.right-4,r.bottom-4]];
    let hidden=0,by='';for(const[x,y]of pts){const t=document.elementFromPoint(x,y);if(t&&t!==e&&!e.contains(t)&&!t.contains(e)){hidden++;by=lab(t.closest(SEL)||t)+' <'+(t.id?'#'+t.id:t.className&&t.className.baseVal===undefined?'.'+(t.className+'').split(' ')[0]:t.tagName)+'>'}}
    if(hidden>=2)covered.push(lab(e)+'  ⟵ üstünde: '+by);});
   const byLab={},byAct={};
   els.forEach(e=>{const l=lab(e).toLowerCase();if(l&&l.length>1&&!/^\d+$/.test(l))(byLab[l]=byLab[l]||[]).push(e);const a=e.getAttribute('onclick');if(a&&a.length>6)(byAct[a]=byAct[a]||[]).push(lab(e))});
   const dups=[];Object.entries(byLab).forEach(([l,a])=>{if(a.length>1){const acts=new Set(a.map(e=>e.getAttribute('onclick')||e.dataset.act||''));dups.push('“'+l+'” ×'+a.length+(acts.size>1?' (farklı işler)':' (aynı iş)'))}});
   Object.entries(byAct).forEach(([a,ls])=>{const u=[...new Set(ls.map(x=>x.toLowerCase()))];if(ls.length>1&&u.length>1)dups.push('aynı işi yapan farklı düğmeler: '+u.map(x=>'“'+x+'”').join(' + ')+'  → '+a.slice(0,70))});
   return{labels:els.map(lab),covered,dups,offscreen,count:els.length}},SEL);
  out.screens[name]=info.count;
  info.covered.forEach(c=>out.covered.push(name+' → '+c));info.dups.forEach(c=>out.duplicates.push(name+' → '+c));info.offscreen.forEach(c=>out.offscreen.push(name+' → '+c));
  for(let i=0;i<Math.min(info.labels.length,150);i++){
   const label=info.labels[i];if(SKIP.test(label))continue;
   await go();
   const res=await p.evaluate(([i,SEL])=>{
    const vis=e=>{const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return r.width>2&&r.height>2&&cs.visibility!=='hidden'&&cs.display!=='none'&&+cs.opacity>0.05&&!e.closest('[hidden],[aria-hidden=true]')};
    const all=[...document.querySelectorAll(SEL)].filter(e=>!e.disabled&&e.type!=='file'&&vis(e));const els=all.filter(e=>!all.some(o=>o!==e&&e.contains(o)&&o.tagName!=='INPUT'));
    const e=els[i];if(!e)return'gone';if(e.tagName==='SELECT')return'select';
    const sig=()=>{let h=5381;const t=document.documentElement.innerHTML+'|'+(typeof tab!=='undefined'?tab:'')+'|'+location.hash+'|'+[...document.querySelectorAll('input,select,textarea')].map(x=>x.checked+x.value).join()+'|'+Object.keys(localStorage).map(k=>localStorage.getItem(k).length).join()+'|'+(document.fullscreenElement?1:0)+'|'+(window.speechSynthesis&&speechSynthesis.speaking?1:0)+[...document.querySelectorAll('audio,video')].map(m=>m.paused).join();for(let k=0;k<t.length;k++)h=((h<<5)+h+t.charCodeAt(k))|0;return h};
    window.__opened=0;const wo=window.open;window.open=function(){window.__opened++;return null};
    const before=sig();try{e.click()}catch(x){return'throw '+x.message}window.__sb=before;window.__sig=sig;return'ok'},[i,SEL]).catch(e=>'eval '+e.message);
   await p.waitForTimeout(350);
   if(res==='ok'){const same=await p.evaluate(()=>!window.__opened&&window.__sig&&window.__sig()===window.__sb).catch(()=>false);if(same)out.noEffect.push(name+' → '+label)}
   if(typeof res==='string'&&/^(throw|eval)/.test(res))errs.push(res);
   if(errs.length)out.errors.push({screen:name,button:label,errors:[...new Set(errs)].slice(0,3)});
  }
 }
 console.log(JSON.stringify(out,null,1));
 await b.close();srv.close();
})().catch(e=>{console.error(e);process.exit(1)});
