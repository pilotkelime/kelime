// v902: DEĞİŞİKLİK DOSYASI. 3 yeni sürüm cihaz (+ istenirse OLD=eski sync.js ile bir eski sürüm cihaz) aynı Drive'ı paylaşır; rastgele düzenleme, silme, ekleme,
// yarışan yazmalar, yarıda kesilen istekler. Sonda: bütün cihazlar aynı, her kelimenin SON düzenlemesi duruyor, silinen geri gelmiyor. SEED, ROUNDS ile çoğaltılır.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),zlib=require('zlib'),fs=require('fs'),assert=require('assert');
let seed=+process.env.SEED||1;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff},ri=n=>Math.floor(rnd()*n);
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),er=[];
const F=new Map(),feed=[];let id=0,log=[],log2=0,hook=null;const chg=i=>feed.push(i),meta=f=>({id:f.id,name:f.name,size:String(f.body.length),appProperties:f.appProperties}),old=process.env.OLD?fs.readFileSync(process.env.OLD,'utf8'):null;
const phone=async(name,isOld)=>{const c=await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'}),p=await c.newPage();p.nm=name;p.isOld=isOld;p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(name+': '+e.message)});
 if(process.env.SOFT)await p.addInitScript(n=>{window.__lxOvSoft=n},+process.env.SOFT);
 if(isOld||process.env.ALLOLD)await p.route(/localhost:8123\/sync\.js/,r=>r.fulfill({body:old,contentType:'application/javascript'}));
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
const N=640,L=['en','de','ru'],key=i=>L[i%3]+':k'+i;
const A=await phone('A'),B=await phone('B'),C=await phone('C'),P=[A,B,C];if(old)P.push(await phone('ESKI',true));
await A.evaluate(([N])=>{const L=['en','de','ru'];for(let i=0;i<N;i++){const l=L[i%3];D.words[l+':k'+i]={l,w:'k'+i,tr:'anlam '+i,ex:'c',s:1,lv:1,amod:1000,stAt:1000,sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,step:0,pos:i}}}DV++},[N]);await A.waitForTimeout(3000);
const err=p=>p.evaluate(()=>localStorage.getItem('lexora-gsyncerr')),sync=async(p,ok=true)=>{await p.evaluate(()=>syncNow());const e=await err(p);if(ok)assert.equal(e,null,p.nm+' '+e);return e},words=p=>p.evaluate(()=>Object.fromEntries(Object.entries(D.words).sort().map(([k,w])=>[k,Object.fromEntries(Object.entries(w).sort())])));
const want={};for(let i=0;i<N;i++)want[key(i)]={tr:'anlam '+i,lv:1};let T=2000,next=N;
for(const p of P)await sync(p);await A.waitForTimeout(2500);for(const p of P)await sync(p);
const settle=async tag=>{for(let r=0;r<3;r++)for(const p of P)await sync(p);const Q=process.env.ALLOLD?P:P.filter(p=>!p.isOld),w=[];for(const p of Q)w.push(await words(p));for(let i=1;i<Q.length;i++){const d=[...new Set([...Object.keys(w[0]),...Object.keys(w[i])])].filter(k=>JSON.stringify(w[i][k])!==JSON.stringify(w[0][k]));assert(!d.length,tag+': '+Q[i].nm+' ≠ A, '+d.length+' kelime: '+d.slice(0,3).map(k=>k+' A='+JSON.stringify(w[0][k])+' '+Q[i].nm+'='+JSON.stringify(w[i][k])+' istenen='+JSON.stringify(want[k])).join(' || '))}
 for(const k in want){const x=w[0][k];if(want[k]===null){if(!old||process.env.ALLOLD)assert(!x,/* eski sürümdeki cihaz silineni geri getirebilir; kayıp değildir, tersi olmamalı */tag+': silinen geri geldi '+k)}else{assert(x,tag+': kayıp '+k);assert.equal(x.tr,want[k].tr,tag+' içerik '+k);assert.equal(x.lv,want[k].lv,tag+' ilerleme '+k+' yazan '+want[k].by)}}for(let z=0;;z++){log=[];const by=[];for(const p of P){const n=log.length;await sync(p);if(log.slice(n).some(x=>/^wx?-/.test(x)))by.push(p.nm+':'+log.slice(n).filter(x=>/^wx?-/.test(x)))}if(!by.length)break;if(process.env.DBG)console.log(tag,'ek tur',z,by.join(' '));assert(z<2,tag+': yazma durulmuyor '+by)}};
await settle('başlangıç');
// az değişiklik = tek küçük dosya
await A.evaluate(()=>{const k=Object.keys(D.words);for(let i=0;i<60;i++)D.words[k[i*7]].hint='x'+i;DV++});log=[];await sync(A);{const q=log.filter(n=>/^wx?-/.test(n));if(!process.env.ALLOLD&&!process.env.SOFT)assert(q.length<=6&&q.some(n=>/^wx-/.test(n)),'az dosya '+q)}await settle('60 kelime');
const ROUNDS=+process.env.ROUNDS||6;
for(let r=0;r<ROUNDS;r++){
 // Her turda bir kelimenin içeriğini en çok bir cihaz, ilerlemesini en çok bir (belki başka) cihaz değiştirir: hiçbiri kaybolmamalı.
 const jobs=P.map(()=>[]),used=new Set(),has=[];for(const p of P)has.push(p.isOld?new Set(Object.keys(await words(p))):null);const pick=k=>{const p=ri(P.length);return has[p]&&!has[p].has(k)?0:p};for(let j=0;j<40+ri(60);j++){const i=ri(next),k=key(i);if(used.has(k)||!want[k])continue;used.add(k);const t=++T,x=rnd(),p=pick(k);
  if(x<.08){jobs[p].push([k,'del',t]);want[k]=null}else{if(x<.6){jobs[p].push([k,'tr',t]);want[k]={...want[k],tr:'y'+t}}if(x>.35){const q=pick(k);jobs[q].push([k,'lv',t]);want[k]={...want[k],lv:1+t%4,by:P[q].nm}}}}
 for(let j=0;j<4;j++){const k=key(next++),t=++T;jobs[ri(P.length)].push([k,'add',t]);want[k]={tr:'y'+t,lv:1}}
 for(let i=0;i<P.length;i++)await P[i].evaluate(js=>{for(const[k,a,t]of js){if(a==='del')delete D.words[k];else if(a==='add')D.words[k]={l:k.slice(0,2),w:k.slice(3),tr:'y'+t,ex:'c',s:1,lv:1,amod:t,stAt:t,sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,step:0,pos:t}};else if(a==='tr'){D.words[k].tr='y'+t;D.words[k].amod=t}else{D.words[k].lv=1+t%4;D.words[k].stAt=t}}DV++},jobs[i]);
 const mode=r%3;
 if(mode===1){let left=3;hook=async(p,n)=>left>0&&/^wx?-/.test(n)&&rnd()<.6?(left--,rnd()<.5?'before':'after'):''; // yarıda kesilen yazma
  for(const p of P)await sync(p,false);hook=null}
 if(mode===2){let done=false;hook=async(p,n)=>{if(!done&&p===P[0]&&/^wx?-/.test(n)){done=true;await sync(P[1],false);await sync(P[2],false)}return''}; // A yazarken B ve C araya girer
  await sync(P[0],false);hook=null}
 if(mode===0&&rnd()<.5)await Promise.all(P.map(p=>sync(p,false)));
 await settle('tur '+(r+1)+' mod '+mode)}
// eski sürümdeki cihaz güncellenince öbürleriyle aynı olur
if(old&&!process.env.ALLOLD){const p=P[3];await p.unroute(/localhost:8123\/sync\.js/);await p.evaluate(()=>new Promise(r=>{save();setTimeout(r,1500)}));await p.reload();await p.waitForFunction(()=>window.booted);p.isOld=false;await settle('eski cihaz güncellendi')}
// yeni cihaz her şeyi doğru alır
{const Y=await phone('YENI');await sync(Y);assert.deepEqual(await words(Y),await words(A),'yeni cihaz')}
console.log('tam yazılan parça:',log2,'dosyalar',[...F.values()].filter(f=>/^wx-/.test(f.name)).map(f=>f.name+':'+Object.keys(JSON.parse(f.body[0]===0x1f?zlib.gunzipSync(f.body):f.body).e).length).join(' '));
assert.deepEqual(er,[]);console.log('PASS sync-changes-v902');await b.close()})().catch(e=>{console.error(String(e&&e.stack||e).slice(0,1500));process.exit(1)});
