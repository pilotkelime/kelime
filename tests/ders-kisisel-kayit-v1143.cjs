// v1143 (kılavuz O76, O77; Pilot 28.12 15:55 / 15:57): 1) ders hazırlığı yalnız kullanıcının işiyle başlar (yeni ders, açılan ders, okunan dersin ardındaki 2 ders), zamanlayıcının yerini "cevabı gelmeyen işi yeniden başlat" tutar.
// 2) Hazırlık dersin içinde saklanır (x.hz), kullanıcının gizli Drive alanıyla öteki cihaza düzeltmelerle gelir; iki cihazın kararları birleşir; ortak depoya gitmez. Drive sahtedir.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch({}),er=[];
const F=new Map(),feed=[];let id=0,log=[],log2=0,hook=null;const chg=i=>feed.push(i),meta=f=>({id:f.id,name:f.name,size:String(f.body.length),appProperties:f.appProperties});
const phone=async(name,isOld)=>{const c=await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'}),p=await c.newPage();p.nm=name;p.isOld=isOld;p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(name+': '+e.message)});
 if(process.env.SOFT)await p.addInitScript(n=>{window.__lxOvSoft=n},+process.env.SOFT);
 await p.route(/^https?:\/\/(?!localhost)/,async r=>{const q=r.request(),u=new URL(q.url());if(!/googleapis\.com$/.test(u.host)||!/drive/.test(u.pathname))return r.abort();const H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});
  const js=o=>r.fulfill({status:200,headers:H,contentType:'application/json',body:JSON.stringify(o)}),path=u.pathname.replace(/^.*\/v3\//,''),fid=path.split('files/')[1];
  if(u.pathname.startsWith('/upload/')){const t=q.postDataBuffer().toString('latin1'),bd=q.headers()['content-type'].split('boundary=')[1],a=t.indexOf('\r\n\r\n')+4,e=t.indexOf('\r\n--'+bd,a),m=JSON.parse(Buffer.from(t.slice(a,e),'latin1').toString()),c=t.indexOf('\r\n\r\n',e)+4,d=t.lastIndexOf('\r\n--'+bd+'--'),body=Buffer.from(t.slice(c,d),'latin1');
   const h=hook?await hook(p,m.name):'';if(h==='before')return r.fulfill({status:403,headers:H,body:'kesildi'});
   const i=fid||'f'+(++id),o=F.get(i),ap={...(o&&o.appProperties),...m.appProperties};for(const k in ap)if(ap[k]===null)delete ap[k];F.set(i,{id:i,name:m.name,appProperties:ap,body});chg(i);log.push(m.name);if(/^w-/.test(m.name))log2++;
   if(h==='after')return r.fulfill({status:403,headers:H,body:'kesildi'});return js({id:i})}
  if(q.method()==='DELETE'){F.delete(fid);chg(fid);log.push('DEL');return r.fulfill({status:204,headers:H})}
  if(path==='about')return js({user:{permissionId:'u1'}});if(path==='changes/startPageToken')return js({startPageToken:String(feed.length)});
  if(path==='changes'){const ids=[...new Set(feed.slice(+u.searchParams.get('pageToken')))];return js({newStartPageToken:String(feed.length),changes:ids.map(i=>F.has(i)?{fileId:i,removed:false,file:{...meta(F.get(i)),trashed:false}}:{fileId:i,removed:true})})}
  if(fid)return F.has(fid)?r.fulfill({status:200,headers:H,body:F.get(fid).body}):r.fulfill({status:404,headers:H,body:'yok'});
  return js({files:[...F.values()].map(meta)})});
 await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);await p.evaluate(()=>{localStorage.setItem('lexora-gclient','x');localStorage.setItem('lexora-gsync','1');localStorage.setItem('lexora-gtok',JSON.stringify({tok:'t',exp:Date.now()+36e6}));D.texts=[];D.words={};DV++});return p};

const sync=async p=>{await p.evaluate(()=>syncNow());assert.equal(await p.evaluate(()=>localStorage.getItem('lexora-gsyncerr')),null)};
const prep=p=>p.evaluate(async()=>{setAppLang('en');await lxCmnLoad('en');window.mk=(id,x)=>({id,l:'en',c:'c',n:'Ders '+id,t:'They waited quietly on the bank of river '+id+'. The captain repaired the broken engine yesterday. Everyone thanked Detroit before the journey. She carried a light bag through the station.',trs:{0:'Kıyıda sessizce beklediler.',1:'Kaptan motoru onardı.',2:'Herkes teşekkür etti.',3:'Hafif bir çanta taşıdı.'},...x});
 window.up=[];window.fires=0;window.list=[];window.body={};window.lxDrv.ftok=async()=>'t';window.lxDriveRoTok=async()=>'t';window.lxDrvTx.dirs=async()=>({out:'O',inn:'I'});window.lxDrvTx.outPut=async(t,d,g,n,bl)=>{up.push([n,JSON.parse(await bl.text())])};window.lxDrvTx.api=async q=>q.startsWith('files?')?{files:q.includes(encodeURIComponent("'anlam-'"))?list.filter(f=>/^anlam/.test(f.name)):list.filter(f=>/^gramer/.test(f.name))}:new Blob([JSON.stringify(body[q.match(/files\/([^?]+)/)[1]])]);
 const F=fetch;window.fetch=async(u,x)=>String(u).startsWith(lxHaz.SRV)?(fires++,new Response('{"ok":true}',{status:200})):F(u,x);window.an=()=>up.filter(u=>/^anlam/.test(u[0])).map(u=>u[1].c[0].x);window.gr=()=>up.filter(u=>/^gramer/.test(u[0]));window.off=0;const N=Date.now;Date.now=()=>N()+off;window.wt_=ms=>new Promise(r=>setTimeout(r,ms));
 window.answer=()=>{for(const[n,j]of up){const id='F'+n;if(list.some(f=>f.id===id))continue;list.push({id,name:n.replace('-is-','-'),md5Checksum:id});body[id]=/^anlam/.test(n)?{format:'lexora-anlam-v1',batch:j.batch,q:j.q.map(q=>({k:q.k,m:0,tr:q.w==='bank'?'kıyı':q.w==='on'?'-de':'deneme'})),c:j.c.filter(c=>c.i===1).map(c=>({x:c.x,k:c.k,i:1,s:j.s[c.r].s,o:j.s[c.r].tr||'',tr:'Kaptan dün bozuk motoru tamir etti.'})),n:(j.n||[]).map(a=>({k:a.k,t:'ad',tr:'',i:"Amerika'da bir şehir"}))}:{format:'lexora-gramer-depo-v1',batch:j.batch,lessons:j.lessons.map(l=>{const i=l.s.findIndex(s=>/repaired/.test(s)),s=l.s[i],a=s.indexOf('repaired');return{h:l.h,l:l.l,q:[{si:i,tp:grTopics('en')[0].id,pre:s.slice(0,a),ans:'repaired',post:s.slice(a+8),opts:['repair','repairing','repairs'],w:['Yalın hâldir, geçmiş değildir.','Tek başına yüklem olamaz.','Geniş zamandır, dün ile olmaz.'],ex:'Geçmişte biten iş için past simple kullanılır.'}]}})}}};
 D.anPrep={};D.gramPrep={};D.ctxSense={};D.nmX={};D.phX={};D.words={'en:bank':{w:'bank',l:'en',s:1,lv:1,tr:'banka',addAt:1}};DV++});
const A=await phone('A'),B=await phone('B');await prep(A);await prep(B);
// ---- tetikleyenler
const r=await A.evaluate(async()=>{const o={};D.courses=[{id:'c',l:'en',n:'K'},{id:'k',l:'en',n:'Kurs'}];D.texts=[mk('eski',{c:'c'})];DV++;tab='lib';libView='home';draw();await lxHaz.tick();await lxHaz.tick();o.idle=[up.length,fires];
 // kütüphaneden topluca eklenen kurs hazırlanmaz
 for(let i=1;i<=6;i++)D.texts.push(mk('k'+i,{c:'k',src:'lingq',lqid:100+i,so:i}));await lxHaz.tick();o.bulk=[up.length,fires];
 // kursun dersi açılınca o ders ve ardındaki 2 ders gider, ajan BİR kez başlar
 openL(D.texts.findIndex(x=>x.id==='k1'));await wt_(300);await lxHaz.tick();o.open=[an().sort(),fires];o.first=up.filter(u=>/^anlam/.test(u[0])).sort((a,b)=>a[0]<b[0]?1:-1)[0][1].c[0].x;o.show=['k1','k2'].map(i=>lxHaz.show(D.texts.find(x=>x.id===i)));
 // cevap gelmezse yeniden başlatılır: 20 dk, sonra 1 saat; arada başlatılmaz
 off+=10*6e4;await lxHaz.tick();o.f10=fires;off+=11*6e4;await lxHaz.tick();o.f21=fires;off+=30*6e4;await lxHaz.tick();o.f51=fires;off+=31*6e4;await lxHaz.tick();o.f82=fires;
 answer();off+=13e3;await lxHaz.tick();await lxGramDepo.take(false);o.st=['k1','k2','k3','k4'].map(i=>lxHaz.state(D.texts.find(x=>x.id===i)));off+=9*36e5;const f=fires,n=up.length;await lxHaz.tick();o.quiet=[fires-f,up.length-n];
 // hazır dersi 4 gün sonra yeniden açmak iş başlatmaz; ardındaki ders hazır olduğu için o da
 tab='lib';draw();await lxHaz.tick();off+=4*864e5;openL(D.texts.findIndex(x=>x.id==='k1'));await wt_(200);await lxHaz.tick();o.re=[fires-f,an().length];
 // ardındaki ders hazır değilse sıradaki ikisi gider
 openL(D.texts.findIndex(x=>x.id==='k3'));await wt_(200);off+=2e4;await lxHaz.tick();o.nx=an().slice(3).sort();answer();off+=13e3;await lxHaz.tick();await lxGramDepo.take(false);await lxHaz.tick();await lxHaz.tick();await lxHaz.tick();
 // kendi eklediği tek ders hemen; adını değiştirmek yeniden hazırlatmaz; metnini değiştirmek hazırlatır
 tab='lib';draw();D.texts.push(mk('ben',{src:'web'}));await lxHaz.tick();o.ben=an().slice(5);answer();off+=13e3;await lxHaz.tick();await lxGramDepo.take(false);off+=13e3;await lxHaz.tick();const x=D.texts.find(z=>z.id==='ben');o.hz=!!(x.hz&&x.hz.g);const c0=an().length;x.n='Yeni ad';x.ed=x.mt=Date.now();await lxHaz.tick();o.name=[lxHaz.state(x),an().length-c0];
 const K=(i,w,id)=>D.ctxSense[ctxSenseKey('en',w,sentsOf(D.texts.find(z=>z.id===id)).map(([a,b])=>D.texts.find(z=>z.id===id).t.slice(a,b).trim())[i])];o.k1=K(0,'bank','k1');o.dep=JSON.stringify(window.lxOrtakDers?1:0);return o});
const J=JSON.stringify(r);assert.deepEqual(r.idle,[0,0],J);assert.deepEqual(r.bulk,[0,0],J);assert.deepEqual(r.open,[['k1','k2','k3'],1],J);assert.equal(r.first,'k1',J);assert.deepEqual(r.show,['wait','q'],J);assert.deepEqual([r.f10,r.f21,r.f51,r.f82],[1,2,2,3],J);assert.deepEqual(r.st,['ok','ok','ok',''],J);assert.deepEqual(r.quiet,[0,0],J);assert.deepEqual(r.re,[0,3],J);assert.deepEqual(r.nx,['k4','k5'],J);assert.deepEqual(r.ben,['ben'],J);assert(r.hz,J);assert.deepEqual(r.name,['ok',0],J);assert.equal(r.k1.tr,'kıyı',J);
// ---- öteki cihaz: hazırlık düzeltmelerle gelir, yapay zekâ çalışmaz
await A.evaluate(()=>{off=0;save()});await A.waitForTimeout(1200);await sync(A);
const lf=[...F.values()].filter(f=>/^L-/.test(f.name)).length;assert(lf>=8,'ders dosyaları '+lf);
// en zor durum: genel karar listesi hiç gelmese de (dolup silinmiş) ders kendi hazırlığını taşır
await sync(B);const q=await B.evaluate(async()=>{const o={};D.ctxSense={};D.nmX={};D.anPrep={};D.gramPrep={};off=0;const i=D.texts.findIndex(x=>x.id==='k1'),x=D.texts[i];o.st=lxHaz.state(x);openL(i);await wt_(300);await lxHaz.tick();const s=sentsOf(x).map(([a,b])=>x.t.slice(a,b).trim());o.st=lxHaz.state(x);o.bank=(D.ctxSense[ctxSenseKey('en','bank',s[0])]||{}).tr;o.tr=x.trs[1];o.nm=(D.nmX['en:Detroit']||{}).i;await lxGramDepo.warm(x);o.g=(lxGramDepo.have(x)||[]).map(z=>z.ans);o.up=an();o.fires=fires;o.gl=[...document.querySelectorAll('.w')].filter(e=>e.textContent==='bank').map(e=>e.dataset.gl||'')[0];return o});
const Q=JSON.stringify(q);assert.equal(q.st,'ok',Q);assert.equal(q.bank,'kıyı',Q);assert.equal(q.tr,'Kaptan dün bozuk motoru tamir etti.',Q);assert.equal(q.nm,"Amerika'da bir şehir",Q);assert.deepEqual(q.g,['repaired'],Q);assert.deepEqual([q.up,q.fires],[[],0],Q);
// ---- iki cihaz birden karar yazdı: ikisi de kalır, kullanıcının seçimi öne geçer
await A.waitForTimeout(500);for(let i=0;i<2;i++){await sync(B);await sync(A)}
await A.evaluate(()=>{D.ctxSense['en:x|1']={m:0,tr:'a',a:1,at:5};D.ctxSense['en:x|2']={m:0,tr:'ajan',a:1,at:9e15};D.anPrep.wait={onb1:[Date.now(),1,['zz'],{}]};DV++});await B.evaluate(()=>{D.ctxSense['en:y|1']={m:0,tr:'b',a:1,at:5};D.ctxSense['en:x|2']={m:0,tr:'benim',u:1,at:1};D.anPrep.dn={onb1:1};DV++});
for(let i=0;i<3;i++){await sync(A);await sync(B)}
for(const p of[A,B]){const m=await p.evaluate(()=>[['en:x|1','en:y|1','en:x|2'].map(k=>(D.ctxSense[k]||{}).tr),!!(D.anPrep.wait||{}).onb1]);assert.deepEqual(m,[['a','b','benim'],false],p.nm+JSON.stringify(m))}
await A.evaluate(()=>{window.w0=JSON.stringify(D.words['en:bank'].tr)});assert.equal(await A.evaluate(()=>w0),'"banka"','kart değişmez');
assert.deepEqual(er.filter(e=>!/YT|allow-same/.test(e)),[]);await b.close();console.log('PASS ders-kisisel-kayit-v1143')})().catch(e=>{console.error(String(e&&e.stack||e).slice(0,2500));process.exit(1)});
