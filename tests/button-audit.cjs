// Her ekrandaki görünür düğme/bağlantıyı tek tek tıklar; sayfa hatası veya konsol hatası veren düğmeleri listeler.
// Çalıştır: PLAYWRIGHT_PATH=... node tests/button-audit.cjs   (yıkıcı düğmeler atlanır, boş bir profil kullanılır)
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const root=path.join(__dirname,'..'),types={'.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';const f=path.join(root,p);if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f))});
const SKIP=/(^|\s)(sil|silinsin)\b|sıfırla|temizle|tümünü|geri yükle|eşitle|drive|çıkış|reset|delete|kaldır|izin|hesap|google|yedeği indir|paylaş/i;
const SCREENS=[['lib',"go('lib')"],['dict',"go('dict')"],['add:video',"go('add');lxSetAddTab('video')"],['add:text',"go('add');lxSetAddTab('text')"],['add:file',"go('add');lxSetAddTab('file')"],['add:vocab',"go('add');lxSetAddTab('vocab')"],['vid',"go('vid')"],['rev',"go('rev')"],['study',"go('rev');setMode&&0"],['browse',"go('browse')"],['astats',"go('astats')"],['stats',"go('stats')"],['settings',"go('settings')"],['bak',"go('bak')"],['lesson',"openL(0)"]];
(async()=>{
 await new Promise(r=>srv.listen(0,r));const base='http://localhost:'+srv.address().port;
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
 const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await ctx.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 const p=await ctx.newPage();let errs=[];
 p.on('pageerror',e=>errs.push('JS: '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|ERR_/.test(m.text()))errs.push('console: '+m.text())});
 p.on('dialog',d=>d.dismiss().catch(()=>{}));p.on('popup',pp=>pp.close().catch(()=>{}));
 await p.goto(base+'/index.html');await p.waitForTimeout(1200);
 await p.evaluate(()=>{const t=['The old lighthouse keeper rarely spoke, but every evening he climbed the stairs to light the lamp.','Ships far out at sea relied on that small flame, though the sailors never learned his name.'].join(' ');D.texts.push({id:'t-audit',l:'en',n:'Audit lesson',t});D.words=D.words||{};save();});
 const report=[],noEffect=[];let total=0,noop=0;
 for(const[name,setup]of SCREENS){
  const go=async()=>{await p.evaluate(setup);await p.waitForTimeout(350)};
  await go();
  const list=await p.evaluate(()=>[...document.querySelectorAll('#v button,#v a,#v [onclick],#v summary,#v select,main button,.tabbar button,nav button,nav a')].filter((e,i,a)=>a.indexOf(e)===i&&e.offsetParent!==null&&!e.disabled&&e.type!=='file').map(e=>((e.getAttribute('aria-label')||e.textContent||e.id||e.tagName)+'').replace(/\s+/g,' ').trim().slice(0,40)));
  for(let i=0;i<Math.min(list.length,120);i++){
   const label=list[i];if(SKIP.test(label))continue;total++;
   await go();errs=[];
   const res=await p.evaluate(i=>{const els=[...document.querySelectorAll('#v button,#v a,#v [onclick],#v summary,#v select,main button,.tabbar button,nav button,nav a')].filter((e,k,a)=>a.indexOf(e)===k&&e.offsetParent!==null&&!e.disabled&&e.type!=='file');const e=els[i];if(!e)return'gone';if(e.tagName==='SELECT')return'select';const sig=()=>{let h=5381;const t=document.body.innerHTML+'|'+(typeof tab!=='undefined'?tab:'')+'|'+JSON.stringify(Object.keys(localStorage).map(k=>localStorage.getItem(k).length));for(let k=0;k<t.length;k++)h=((h<<5)+h+t.charCodeAt(k))|0;return h};const before=sig();try{e.click()}catch(x){return'throw '+x.message}window.__sigBefore=before;window.__sig=sig;return'ok'},i).catch(e=>'eval '+e.message);
   await p.waitForTimeout(300);
   if(res==='ok'){const same=await p.evaluate(()=>window.__sig&&window.__sig()===window.__sigBefore).catch(()=>false);if(same){noop++;noEffect.push(name+' → '+label)}}
   if(res&&res.startsWith&&(res.startsWith('throw')||res.startsWith('eval')))errs.push(res);
   if(errs.length)report.push({screen:name,button:label,errors:[...new Set(errs)]});
  }
 }
 console.log(JSON.stringify({buttonsClicked:total,problems:report,noVisibleEffect:noEffect},null,1));
 await b.close();srv.close();
})().catch(e=>{console.error(e);process.exit(1)});
