// v868: hızlı yedek. Resim yüklenmez; tek dosya yerinde güncellenir; eski sürümden geri yüklenir; resimlere dokunulmaz; kelimelerin çoğu kaybolmuşsa otomatik yedek üstüne yazmaz.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),zlib=require('zlib'),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});
const F=new Map();let id=0,log=[],fail=false;p.on('dialog',d=>d.accept());
await p.route(/^https?:\/\/(?!localhost)/,async r=>{const q=r.request(),u=new URL(q.url());if(!/googleapis\.com$/.test(u.host)||!/drive/.test(u.pathname))return r.abort();const H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*','access-control-expose-headers':'Location'};if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});
 const js=(o,h={})=>r.fulfill({status:200,headers:{...H,...h},contentType:'application/json',body:JSON.stringify(o)}),fid=u.pathname.split('/files/')[1];
 if(u.pathname.startsWith('/upload/')){if(fail)return r.abort();const t=q.postDataBuffer().toString('latin1'),bd=q.headers()['content-type'].split('boundary=')[1],a=t.indexOf('\r\n\r\n')+4,e=t.indexOf('\r\n--'+bd,a),m=JSON.parse(Buffer.from(t.slice(a,e),'latin1').toString()),c=t.indexOf('\r\n\r\n',e)+4,body=Buffer.from(t.slice(c,t.lastIndexOf('\r\n--'+bd+'--')),'latin1'),i=fid||'f'+(++id),f=F.get(i)||{id:i,revs:[]};assert(!fid||!m.parents);Object.assign(f,m);f.revs.push({id:'r'+(++id),modifiedTime:new Date(Date.now()+id*1000).toISOString(),body});F.set(i,f);log.push(q.method()+' '+m.name);return js({id:i,size:String(body.length)})}
 if(q.method()==='POST'){const m=JSON.parse(q.postData()),i='d'+(++id);F.set(i,{id:i,...m});log.push('KLASÖR '+m.name);return js({id:i})}
 if(fid&&/revisions\/\w+$/.test(fid)){const[a,,c]=fid.split('/');return r.fulfill({status:200,headers:H,body:F.get(a).revs.find(x=>x.id===c).body})}
 if(fid&&/revisions$/.test(fid))return js({revisions:F.get(fid.split('/')[0]).revs.map(x=>({id:x.id,modifiedTime:x.modifiedTime,size:String(x.body.length)}))});
 const k=/key='(\w+)'/.exec(u.searchParams.get('q')||'');return js({files:[...F.values()].filter(f=>k&&(f.appProperties||{})[k[1]]&&(!f.revs||f.revs.length)).map(f=>({id:f.id,name:f.name,appProperties:f.appProperties}))})});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxQuick);
await p.evaluate(async()=>{localStorage.setItem('lexora-gclient','x');localStorage.setItem('lexora-gemouttok',JSON.stringify({tok:'FILE',exp:Date.now()+36e5}));lxYedek.weekly=async()=>null;D.words={};for(const l of['en','de','ru'])for(let i=0;i<900;i++)D.words[l+':w'+i]={l,w:'w'+i,tr:'anlam "'+i+'" ğüş',s:1,lv:2,sc:{t:2,due:1e12,ivl:5,reps:3}};D.texts=[];for(let i=0;i<95;i++)D.texts.push({id:'t'+i,l:'de',n:'Ders '+i,t:'Metin '+i});D.revlog=[{t:1,k:'en:w1',e:3}];await putImgs([['r.png',new Blob([new Uint8Array(5e5)])]]);DV++;go('bak')});
assert.equal(await p.locator('#lz-drive').isVisible(),false,'tek ana yedek düğmesi');assert.equal(await p.locator('.lx-data-zipcard button:visible',{hasText:'Yedek al'}).count(),1);
await p.waitForTimeout(3500);const before=await p.evaluate(()=>JSON.parse(JSON.stringify({w:D.words,t:D.texts,r:D.revlog})));
await p.tap?.('#lxQbGo').catch(()=>p.click('#lxQbGo'));await p.waitForFunction(()=>/✅ Yedeklendi/.test(document.getElementById('lxQbMsg').textContent));
assert.deepEqual(log,['KLASÖR Lexora Yedekleri','POST Lexora Yedeği.json.gz']);const file=[...F.values()].find(f=>f.revs),o=JSON.parse(zlib.gunzipSync(file.revs[0].body));
assert.deepEqual({w:o.data.words,t:o.data.texts,r:o.data.revlog},before);assert.equal(o.words,2700);assert(file.revs[0].body.length<2e5,'resim yüklenmez');assert.match(await p.innerText('#bs'),/bugün/);
// ikinci yedek: yeni dosya açılmaz, aynı dosya güncellenir
await p.evaluate(()=>{D.words['en:w1'].tr='DEĞİŞTİ';for(let i=100;i<200;i++)delete D.words['ru:w'+i];D.texts.pop();DV++});log=[];await p.click('#lxQbGo');await p.waitForFunction(()=>/2\.600 kelime/.test(document.getElementById('lxQbMsg').textContent));
assert.deepEqual(log,['PATCH Lexora Yedeği.json.gz']);const cur=[...F.values()].find(f=>f.revs);assert.equal(cur.revs.length,2);
// kelimelerin çoğu kaybolduysa otomatik yedek sağlam yedeğe dokunmaz
const keep=await p.evaluate(()=>{window._k=D.words;D.words=Object.fromEntries(Object.entries(D.words).slice(0,50));localStorage.setItem('lexora-gauto','1');localStorage.setItem('lexora-gsynclast','1');const s=JSON.parse(localStorage.getItem('lexora-qb'));s.at=0;localStorage.setItem('lexora-qb',JSON.stringify(s));lxG.has=()=>true;return 1});
log=[];await p.evaluate(()=>lxQuick.auto());assert.deepEqual(log,[]);assert.match(await p.innerText('#lxQbMsg'),/otomatik yedek durdu/);await p.evaluate(()=>{D.words=_k;DV++});
// günde bir: sağlamken alınır, ardından tekrar alınmaz
await p.evaluate(()=>lxQuick.auto());assert.equal(log.length,1);log=[];await p.evaluate(()=>lxQuick.auto());assert.deepEqual(log,[]);
// bağlantı koparsa hata yazılır, son yedek tarihi değişmez
fail=true;const lb=await p.evaluate(()=>D.lastBackup);await p.click('#lxQbGo');await p.waitForFunction(()=>/bağlantı kesildi/.test(document.getElementById('lxQbMsg').textContent));assert.equal(await p.evaluate(()=>D.lastBackup),lb);fail=false;
// geri yükleme: en eski sürüm, resim durur, eşitleme duraklar
await p.evaluate(()=>{const e=document.getElementById('lx-data-restore');e.hidden=false});await p.click('#lx-data-restore >> text=Eski bir güne dön');await p.waitForFunction(()=>document.querySelectorAll('#lxQbList button').length===3);
if(process.env.SHOT){await p.locator('.lx-data-zipcard').screenshot({path:process.env.SHOT+'1.png'});await p.locator('#lx-data-restore').screenshot({path:process.env.SHOT+'2.png'})}
await p.locator('#lxQbList button').last().click();await p.waitForFunction(()=>D.words['en:w1'].tr!=='DEĞİŞTİ');
const after=await p.evaluate(async()=>({d:JSON.parse(JSON.stringify({w:D.words,t:D.texts,r:D.revlog})),i:(await getImg('r.png')).size,p:localStorage.getItem('lexora-restore-paused')}));/* kütüphane açılınca uygulama kurssuz derse kurs atar; yedekle ilgisi yok */after.d.t.forEach(x=>delete x.c);before.t.forEach(x=>delete x.c);assert.deepEqual(after.d,before);assert.equal(after.i,5e5);assert.equal(after.p,'1');
assert.deepEqual(er,[]);console.log('PASS quick-backup-v868');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
