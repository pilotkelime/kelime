// v807: hızlı eşitleme. Bellekte Drive taklidi (değişiklik akışı dahil): az değişiklik = az istek; çalışırken değişen kelime işi kesmez;
// akış güvenilmezse tam listeye döner ve aynı kayıt iki kez yüklenmez; sıkıştırma; Durdur otomatik yedeklemeyi kapatmaz. PERF=1 süre de yazar.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),zlib=require('zlib');const assert=require('assert');
const NW=+process.env.NW||3000,NI=+process.env.NI||2500,LAT=+process.env.LAT||0;
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const ctx=await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'}),p=await ctx.newPage(),er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});
const F=new Map(),feed=[];let id=0,log=[],feedOn=true,noApi=false,onPut=null;const chg=i=>feed.push(i);
const meta=f=>({id:f.id,name:f.name,size:String(f.body.length),appProperties:f.appProperties});
await p.route(/^https?:\/\/(?!localhost)/,async r=>{const q=r.request(),u=new URL(q.url());if(!/googleapis\.com$/.test(u.host)||!/drive/.test(u.pathname))return r.abort();const H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});if(LAT)await new Promise(z=>setTimeout(z,LAT));
 const js=o=>r.fulfill({status:200,headers:H,contentType:'application/json',body:JSON.stringify(o)}),path=u.pathname.replace(/^.*\/v3\//,''),fid=path.split('files/')[1];
 if(u.pathname.startsWith('/upload/')){const t=q.postDataBuffer().toString('latin1'),bd=q.headers()['content-type'].split('boundary=')[1],a=t.indexOf('\r\n\r\n')+4,e=t.indexOf('\r\n--'+bd,a),m=JSON.parse(Buffer.from(t.slice(a,e),'latin1').toString()),c=t.indexOf('\r\n\r\n',e)+4,d=t.lastIndexOf('\r\n--'+bd+'--'),body=Buffer.from(t.slice(c,d),'latin1'),i=fid||'f'+(++id);F.set(i,{id:i,name:m.name,appProperties:m.appProperties,body});chg(i);log.push('PUT '+m.name);if(onPut)await onPut(m.name);return js({id:i})}
 log.push('GET '+path.replace(/files\/.+/,'dosya'));
 if(path==='about')return noApi?r.fulfill({status:403,headers:H,body:'x'}):js({user:{permissionId:'u1'}});
 if(path==='changes/startPageToken')return js({startPageToken:String(feed.length)});
 if(path==='changes'){const from=+u.searchParams.get('pageToken'),ids=[...new Set(feed.slice(from))];return js({newStartPageToken:String(feed.length),changes:feedOn?ids.map(i=>F.has(i)?{fileId:i,removed:false,file:{...meta(F.get(i)),trashed:false}}:{fileId:i,removed:true}):[]})}
 if(fid)return r.fulfill({status:200,headers:H,body:F.get(fid).body});
 let all=[...F.values()];if(u.searchParams.get('q'))all=all.filter(f=>/^wx?-|^rest$|^revlog$/.test(f.name));const s=+(u.searchParams.get('pageToken')||0);return js({files:all.slice(s,s+1000).map(meta),nextPageToken:s+1000<all.length?String(s+1000):undefined})});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
await p.evaluate(async([NW,NI])=>{localStorage.setItem('lexora-gclient','x');localStorage.setItem('lexora-gtok',JSON.stringify({tok:'t',exp:Date.now()+36e5}));D.words={};for(let i=0;i<NW;i++)D.words['en:w'+i]={w:'w'+i,l:'en',tr:'anlam '+i,en:'meaning number '+i,ex:'This is a sample sentence with w'+i+'. '.repeat(20),s:1};D.texts=[{id:'t1',l:'en',n:'Ders',t:'Hello world. '.repeat(200)}];DV++;
 for(let i=0;i<NI;i+=500){const a=[];for(let j=i;j<Math.min(NI,i+500);j++)a.push(['r'+j+'.jpg',new Blob([new Uint8Array(20+j%50)])]);await putImgs(a)}},[NW,NI]);
// ilk resimler Drive'da hazır olsun
for(let j=0;j<NI;j++){const i='f'+(++id);F.set(i,{id:i,name:'i-r'+j+'.jpg',body:Buffer.alloc(20+j%50)})}
const sync=async n=>{log=[];const t=Date.now();await p.evaluate(()=>syncNow());const m=await p.evaluate(()=>[document.getElementById('syncbar-t').textContent,localStorage.getItem('lexora-gsyncerr')]);if(process.env.PERF)console.log(n,(Date.now()-t)+' ms',log.length+' istek',log.filter(x=>/^PUT/.test(x)).length+' yükleme');return m};
const puts=()=>log.filter(x=>/^PUT/.test(x)).sort(),names=()=>{const c={};for(const f of F.values())c[f.name]=(c[f.name]||0)+1;return Object.entries(c).filter(x=>x[1]>1)};
// uygulamanın bir kerelik iç düzeltmeleri (kurs, kapak…) bitsin
let m=await sync('ısınma');await p.waitForTimeout(3500);m=await sync('ilk eşitleme');assert.match(m[0],/Eşitlendi/,m.join());
{const f=[...F.values()].find(f=>/^w-/.test(f.name)),raw=zlib.gunzipSync(f.body);assert(JSON.parse(raw.toString()));assert(raw.length>f.body.length*3,'sıkışma')}
m=await sync('değişiklik yok (akış ilk doğrulama)');assert.deepEqual(puts(),[]);
m=await sync('değişiklik yok');assert.deepEqual(puts(),[]);assert(log.length<=4,'boşta az istek '+log.join());
const one=()=>p.evaluate(()=>{D.words['en:w5'].tr='yeni '+Math.random();DV++});
await one();await sync('1 kelime değişti');assert.equal(puts().length,1);assert(log.length<=5,log.join());
if(!process.env.PERF){
 // eski düz (sıkıştırılmamış) kayıt da okunur; başka cihazın değişikliği iner
 const f=[...F.values()].find(f=>/^w-/.test(f.name)&&JSON.parse(zlib.gunzipSync(f.body))['en:w9']),o=JSON.parse(zlib.gunzipSync(f.body));o['en:w9'].tr='öbür cihazdan';f.body=Buffer.from(JSON.stringify(o));f.appProperties={h:'baska'};chg(f.id);
 F.set('x1',{id:'x1',name:'i-yeni.jpg',body:Buffer.alloc(33)});chg('x1');
 m=await sync('uzak');assert.equal(await p.evaluate(()=>D.words['en:w9'].tr),'öbür cihazdan');assert.equal(await p.evaluate(async()=>(await getImg('yeni.jpg')).size),33);
 // değiştirilen ve yeni resim bulunur
 await p.evaluate(()=>putImgs([['r3.jpg',new Blob([new Uint8Array(999)])],['r_yeni.jpg',new Blob([new Uint8Array(88)])]]));await p.evaluate(()=>{window._ms=[];new MutationObserver(()=>_ms.push(document.getElementById('syncbar-t').textContent)).observe(document.getElementById('syncbar-t'),{childList:true,characterData:true,subtree:true})});await sync('resim');assert((await p.evaluate(()=>_ms)).some(x=>/Yeni resimler: \d\/2/.test(x)),'yalnız yeni resimler sayılır');assert.deepEqual(puts().filter(x=>/ i-/.test(x)),['PUT i-r3.jpg','PUT i-r_yeni.jpg']);
 await sync('boş');assert.deepEqual(puts(),[]);
 // v809: Drive'da aynı resmin ve aynı kelime parçasının eski ikinci kopyası, boş resim: hiçbiri tekrar tekrar inip çıkmaz
 for(let j=0;j<20;j++)F.set('0eski'+j,{id:'0eski'+j,name:'i-r'+(100+j)+'.jpg',body:Buffer.alloc(777+j)}),chg('0eski'+j);{const w=[...F.values()].find(f=>/^w-/.test(f.name));F.set('zeski',{...w,id:'zeski',appProperties:{h:'eski'},body:Buffer.from('{}')});chg('zeski')}
 F.set('bos',{id:'bos',name:'i-bos.jpg',body:Buffer.alloc(0)});chg('bos');await sync('kopyalar');assert.deepEqual(puts(),[]);
 for(let t=0;t<2;t++){m=await sync('kopyalar yine');assert.deepEqual(puts(),[]);assert(!log.some(x=>/dosya/.test(x)),'boşuna indirme '+log.join());assert.match(m[0],/↑0 ↓0/)}assert.equal(await p.evaluate(async()=>(await getImg('r105.jpg')).size),20+105%50);
 F.delete('zeski');chg('zeski');
 // eşitleme sırasında sürekli çalışılıyor: iş kesilmez, geç değişiklik sonraki seferde gider
 await p.evaluate(()=>{for(let i=0;i<400;i++)D.words['en:w'+i].lv=2;DV++});let k=0;onPut=async n=>{if(/^w-/.test(n))await p.evaluate(k=>{for(let i=0;i<30;i++)D.words['en:w'+(k*30+i)].tr='çalışırken '+k;DV++},k++)};
 m=await sync('çalışırken');onPut=null;assert.match(m[0],/Eşitlendi/,m.join());assert.equal(m[1],null);await sync('ardından');
 const DW=require('./drive-words.js'),all=DW([...F.values()].filter(f=>/^wx?-/.test(f.name)).map(f=>({...f,data:JSON.parse(f.body[0]===0x1f?zlib.gunzipSync(f.body):f.body)})))(DW.shardOf);assert.deepEqual(all,await p.evaluate(()=>JSON.parse(JSON.stringify(D.words))),'Drive = telefon');
 // akış yeni kaydı göstermiyor: tam listeye dönülür, ders iki kez yüklenmez
 feedOn=false;await p.evaluate(()=>{D.texts.push({id:'t2',l:'en',n:'İki',t:'Second lesson.'});DV++});await sync('akış bozuk');assert(puts().includes('PUT L-t2'));await sync('akış bozuk 2');assert.deepEqual(puts(),[]);feedOn=true;
 noApi=true;await one();await sync('api yok');assert.equal(puts().length,1);await sync('api yok 2');assert.deepEqual(puts(),[]);noApi=false;
 assert.deepEqual(names().filter(x=>!/^i-r1[01]\d\.jpg/.test(x[0])),[],'aynı addan iki kayıt yok');
 // Durdur: ayar açık kalır, kendiliğinden çalışma bekler, Yedekle devam eder
 await p.evaluate(()=>{syncSetAuto(true);D.words['en:w1'].tr='dur';DV++;syncNow();setTimeout(syncStop,30)});await p.waitForTimeout(900);const st=await p.evaluate(async()=>{const r=[localStorage.getItem('lexora-gauto'),+localStorage.getItem('lexora-gstop')>Date.now()];return r});assert.deepEqual(st,['1',true]);
 log=[];await p.evaluate(()=>syncDebug.auto());assert.deepEqual(log,[]);m=await sync('devam');assert.match(m[0],/Eşitlendi/);assert.equal(await p.evaluate(()=>localStorage.getItem('lexora-gstop')),null);
}else{await p.evaluate(()=>{for(let i=0;i<100;i++)D.words['en:w'+i*7].lv=3;DV++});await sync('100 kelime çalışıldı')}
assert.deepEqual(er,[]);console.log('PASS sync-fast-v807');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
