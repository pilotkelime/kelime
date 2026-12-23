// v820: Keşfet'ten eklenen ders/kurs hesabın öteki cihazına gelir. İki ayrı cihaz (tarayıcı bağlamı), ortak sahte Drive.
// Yarıda kesilme, iki cihazda aynı anda ekleme, silme ve yeniden ekleme: ders kaybolmaz, "Derslerim"e düşmez, çiftlenmez, durduk yere yükleme olmaz.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch(),F=new Map();let id=0,log=[],failPut=null,failGet=null;const er=[];
const mk=(l,q,n,k)=>({l,n,lqid:q,lvl:'Beginner 1',cat:'',cover:'',lessons:Array.from({length:k},(_,i)=>({n:n+' '+(i+1),lqid:q*100+i,pos:i+1,au:'https://s3.amazonaws.com/x/'+q+i+'.mp3',dur:60,lvl:'Beginner 1',tags:[],sents:[['This is lesson number '+(i+1)+' of '+n+'.','Bu '+(i+1)+'. ders.'],['The captain landed safely again.','Kaptan yine güvenle indi.']],ts:[[0,3],[3,6]]}))});
const CS=[mk('en',501,'Sky Stories',4),mk('de',502,'Flug Geschichten',3),mk('ru',503,'Истории',2)];let pack='[';const kat=[];CS.forEach((C,i)=>{if(i)pack+=',';const o=Buffer.byteLength(pack),s=JSON.stringify(C);pack+=s;kat.push({k:C.l+':'+C.lqid,l:C.l,n:C.n,lqid:C.lqid,lvl:1,cat:'Kitaplar',cover:'',desc:'Açıklama',nl:C.lessons.length,p:'PACK',o,z:Buffer.byteLength(s),lk:1,les:C.lessons.map(x=>[x.lqid,x.n,60,1])})});pack=Buffer.from(pack+']');
async function dev(name){const c=await b.newContext({viewport:{width:412,height:838},hasTouch:true,serviceWorkers:'block'}),p=await c.newPage();p.on('pageerror',e=>er.push(name+': '+e.message));
 await p.route(/^https?:\/\/(?!localhost)/,async r=>{const q=r.request(),u=new URL(q.url());if(!/googleapis\.com$/.test(u.host)||!/drive/.test(u.pathname))return r.abort();const H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});
  const js=o=>r.fulfill({status:200,headers:H,contentType:'application/json',body:JSON.stringify(o)}),path=u.pathname.replace(/^.*\/v3\//,''),fid=path.split('files/')[1],Q=u.searchParams.get('q')||'';
  if(/lexora-depo-katalog/.test(Q))return js({files:[{id:'KAT',modifiedTime:'t1'}]});if(fid==='KAT')return js({v:2,courses:kat});if(fid==='PACK'){const m=/bytes=(\d+)-(\d+)/.exec(q.headers().range||'');return r.fulfill({status:206,headers:H,body:pack.subarray(+m[1],+m[2]+1)})}
  if(u.pathname.startsWith('/upload/')){const t=q.postDataBuffer().toString('latin1'),bd=q.headers()['content-type'].split('boundary=')[1],a=t.indexOf('\r\n\r\n')+4,e=t.indexOf('\r\n--'+bd,a),m=JSON.parse(Buffer.from(t.slice(a,e),'latin1').toString()),s=t.indexOf('\r\n\r\n',e)+4,nm=m.name||(F.get(fid)||{}).name;if(failPut&&failPut(nm))return r.fulfill({status:400,headers:H,body:'x'});const i=fid||'f'+(++id);F.set(i,{id:i,name:nm,appProperties:m.appProperties,body:Buffer.from(t.slice(s,t.lastIndexOf('\r\n--'+bd+'--')),'latin1')});log.push('PUT '+nm);return js({id:i})}
  if(q.method()==='DELETE'){F.delete(fid);return r.fulfill({status:204,headers:H})}
  if(path==='about'||/^changes/.test(path))return r.fulfill({status:403,headers:H,body:'x'});
  if(fid){const f=F.get(fid);if(!f)return r.fulfill({status:404,headers:H,body:'x'});if(failGet&&failGet(f.name))return r.fulfill({status:400,headers:H,body:'x'});return r.fulfill({status:200,headers:H,body:f.body})}
  return js({files:[...F.values()].map(f=>({id:f.id,name:f.name,size:String(f.body.length),appProperties:f.appProperties}))})});
 await p.addInitScript(()=>{localStorage.setItem('lexora-gclient','x');for(const k of ['lexora-gtok','lexora-gemtok'])localStorage.setItem(k,JSON.stringify({tok:'t',exp:Date.now()+36e5}))});
 await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.depoDebug);if(name!=='yeni')await p.evaluate(()=>{D.words={};D.texts=[];D.courses=[];DV++});else await p.evaluate(()=>{D.texts=[];D.courses=[];DV++});await p.waitForTimeout(600);
 return{p,name,sync:async()=>{log=[];return p.evaluate(()=>syncNow().then(()=>localStorage.getItem('lexora-gsyncerr'),e=>'HATA '+e.message))},
  idx:()=>p.evaluate(()=>depoDebug.loadIndex(false)),add:(k,l)=>p.evaluate(async([k,l])=>{await depoDebug.loadIndex(false);await depoAdd(k,l||undefined)},[k,l||0]),
  see:()=>p.evaluate(()=>D.texts.map(t=>(D.courses.find(c=>c.id===t.c)||{n:'KURS YOK'}).n+' | '+t.n+' | '+(t.trs?'tr':'')+(t.cues||[]).length).sort()),del:n=>p.evaluate(n=>{const t=D.texts.find(t=>t.n===n);lxTrash.lessons([t.id]);tomb([t.id]);D.texts=D.texts.filter(x=>x!==t);save()},n),boot:()=>p.evaluate(()=>{ensureCourses()})}}
const A=await dev('A'),full=(n,k)=>Array.from({length:k},(_,i)=>`${n} | ${n} ${i+1} | tr2`);
// 1) A üç dilde kurs/ders ekler; hiç görmemiş cihaz B aynı hesapla açılınca hepsi yerli yerinde gelir
await A.add('en:501');await A.add('de:502',50201);await A.add('ru:503');await A.sync();const all1=[...full('Sky Stories',4),'Flug Geschichten | Flug Geschichten 2 | tr2',...full('Истории',2)].sort();assert.deepEqual(await A.see(),all1);
const B=await dev('B');await B.sync();await B.boot();assert.deepEqual(await B.see(),all1,'yeni cihaza geldi');
assert.equal(await B.p.evaluate(async()=>{D.lang='en';go('depo');await new Promise(r=>setTimeout(r,500));return !!document.querySelector('.kf-own svg')}),true,'Keşfet öteki cihazda da "ekli" gösterir');
await B.sync();await A.sync();await B.sync();const quiet=log.filter(x=>/PUT L-/.test(x));assert.deepEqual(quiet,[],'durduk yere ders yüklenmez');
// 2) A kursun kalanını yüklerken yarıda kesilir (ders dosyaları gitti, kurs bilgisi gitmedi) → B'de ders yanlış kursa düşmez
await A.p.evaluate(()=>{D.words['en:zz']={w:'zz',l:'en',s:1};});await A.p.evaluate(async()=>{const mk=(id,n)=>({id,l:'en',c:'cYENI',n,t:'New lesson text here '+n,cues:null,src:'lingq',mt:Date.now()});D.courses.push({id:'cYENI',l:'en',n:'Yarım Kurs',at:1,mt:Date.now()});D.texts.push(mk('tY1','Yarım 1'),mk('tY2','Yarım 2'));save()});
failPut=n=>n==='rest';await A.sync();failPut=null;assert([...F.values()].some(f=>f.name==='L-tY1')&&!(await B.see()).some(x=>/Yarım/.test(x)));
await B.sync();await B.boot();assert(!(await B.see()).some(x=>/Yarım/.test(x)),'kursu gelmemiş ders bekletilir: '+await B.see());await B.sync();
await A.sync();await B.sync();await B.boot();const y=(await B.see()).filter(x=>/Yarım/.test(x));assert.deepEqual(y,['Yarım Kurs | Yarım 1 | 0','Yarım Kurs | Yarım 2 | 0']);await A.sync();await A.boot();assert.deepEqual(await A.see(),await B.see());
// 3) B dersleri aldı, kurs/ayar dosyası inemeden kesildi ve uygulama yeniden açıldı
const C=await dev('C');let nRest=0;failPut=n=>n==='rest'||/^w-/.test(n);await C.sync();failPut=null;await C.boot();assert(!(await C.see()).some(x=>/Derslerim|KURS YOK/.test(x)),'yarım eşitlemede kurs doğru: '+await C.see());await C.sync();await C.boot();assert.deepEqual(await C.see(),await A.see());
// 4) aynı kurs iki cihazda çevrimdışı ayrı ayrı eklenir → tek kopya, sonra sessiz
await A.del('Flug Geschichten 2');await A.sync();await B.sync();await B.boot();await C.sync();await C.boot();assert(!(await B.see()).some(x=>/Flug/.test(x)),'silinen ders öteki cihazda da silinir');
await A.add('de:502');await B.add('de:502');await A.sync();await B.sync();await B.boot();for(let i=0;i<3;i++){await A.sync();await A.boot();await B.sync();await B.boot()}
const f=full('Flug Geschichten',3);assert.deepEqual((await A.see()).filter(x=>/Flug/.test(x)),f,'A: tek kopya, silinen ders yeniden eklenebildi');assert.deepEqual((await B.see()).filter(x=>/Flug/.test(x)),f,'B');assert.deepEqual(await A.see(),await B.see());
for(let i=0;i<2;i++){await A.sync();await B.sync()}
await A.sync();const q1=log.filter(x=>/PUT L-/.test(x));await B.sync();const q2=log.filter(x=>/PUT L-/.test(x));assert.deepEqual([q1,q2],[[],[]],'gidip gelme yok');
await C.sync();await C.boot();assert.deepEqual(await C.see(),await A.see());
// 5) v821: aynı kelime ve ders iki cihazda eşitlenmeden çalışıldı → en son çalışılanın ilerlemesi iki yerde de geçerli, içerik kaybolmaz
for(const [l,w] of [['en','wing'],['de','Flug'],['ru','небо']]){const k=l+':'+w.toLowerCase();
 await A.p.evaluate(([k,w,l])=>{D.words[k]={w,l,s:1,lv:1,tr:'anlam',sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,step:0,pos:1}};save()},[k,w,l]);await A.sync();await B.sync();
 const lv=(X,n,note)=>X.p.evaluate(([k,n,note])=>{const w=D.words[k];setLevel(w,n);if(note){w.hint=note;w.amod=Date.now()}save()},[k,n,note]),read=X=>X.p.evaluate(k=>{const w=D.words[k];return[w.s,w.lv,w.hint||'']},k);
 await lv(B,2,'B notu');await A.p.waitForTimeout(15);await lv(A,4);await A.sync();await B.sync();await A.sync();assert.deepEqual(await read(A),[1,4,'B notu'],l+' A son');assert.deepEqual(await read(B),[1,4,'B notu'],l+' B');
 await lv(A,2,'A notu');await A.p.waitForTimeout(15);await lv(B,5);await A.sync();await B.sync();await A.sync();assert.equal((await read(A))[0],2,l+': B en son "biliyorum" dedi');assert.deepEqual(await read(A),await read(B));}
const T='Sky Stories 2',go=(X,o)=>X.p.evaluate(([n,o])=>{const t=D.texts.find(t=>t.n===n);Object.assign(t,o);lxTouch(t.id);save()},[T,o]),rd=X=>X.p.evaluate(n=>{const t=D.texts.find(t=>t.n===n);return[t.pg||0,t.si||0,!!t.done,(t.tg||[]).join()]},T);
await A.sync();await B.sync();await go(A,{pg:3,si:9,done:true,tg:['A etiketi'],mt:Date.now()+5});await A.p.waitForTimeout(15);await go(B,{pg:5,si:14});await A.sync();await B.sync();await A.sync();const want=[5,14,true,'A etiketi'];assert.deepEqual(await rd(B),want,'ders: yer B’den, bitmişlik ve etiket A’dan');assert.deepEqual(await rd(A),want);
await A.sync();await B.sync();await A.sync();assert.deepEqual(log.filter(x=>/PUT (L-|w-)/.test(x)),[],'sonra sessiz');
assert.deepEqual(er,[]);console.log('PASS depo-sync-v820');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
