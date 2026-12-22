// v756: background uploader for the Drive backup ("Yedekle").
// The page compares the device with Drive and hands the list of pictures that
// are missing there to this queue. The service worker uploads them, so the
// phone screen may be off. Same engine in the worker and (as a fallback) the page.
// - Queue and progress live in IndexedDB; every confirmed picture is removed.
// - New files get a reserved Drive id first: a repeated upload after a lost
//   reply answers 409 and never creates a second copy.
// - A worker event is stopped by the browser after a few minutes, so each run
//   lasts SLICE and asks for the next one (Background Sync + open pages).
// - The short-lived Drive token is kept with the job and removed when it ends.
// - v791: with a permanent Google session (gauth.js) the job also carries the
//   renewal details (`auth`), so the worker renews the one-hour token by itself
//   with the screen off. They are removed with the token when the job ends.
const lxUp=(()=>{
 const name='lexora-up-v1',host='https://www.googleapis.com';
 const SLICE=150000,PAR=4;
 let opened;
 function database(){
  if(!opened)opened=new Promise((ok,no)=>{
   const r=indexedDB.open(name,1);
   r.onupgradeneeded=()=>{r.result.createObjectStore('q');r.result.createObjectStore('k')};
   r.onsuccess=()=>{r.result.onversionchange=()=>{r.result.close();opened=null};ok(r.result)};
   r.onerror=()=>{opened=null;no(r.error)};
  });
  return opened
 }
 async function tx(fn,write=true){
  const db=await database();
  return new Promise((ok,no)=>{
   const t=db.transaction(['q','k'],write?'readwrite':'readonly');
   let r;
   t.oncomplete=()=>ok(r?.result);
   t.onabort=()=>no(t.error||Error('Yükleme sırası kaydedilemedi.'));
   try{r=fn(t.objectStore('q'),t.objectStore('k'))}catch(e){t.abort();no(e)}
  })
 }
 const meta=()=>tx(q=>q.get('meta'),false);
 const channel=typeof BroadcastChannel==='function'?new BroadcastChannel(name):null;
 const notify=()=>channel?.postMessage('progress');
 const lock=(fn,wait)=>navigator.locks?navigator.locks.request(name,wait?{}:{ifAvailable:true},l=>l?fn():null):fn();
 const save=m=>tx(q=>q.put(m,'meta')).then(notify);
 // items: [[imageKey, existingDriveFileId|''], …]
 async function start(items,token,until,auth){
  await tx(q=>q.put(1,'stop')); // a running slice leaves after its current pictures
  return lock(async()=>{
   const m={id:Date.now()+'-'+Math.random().toString(36).slice(2),total:items.length,done:0,state:items.length?'active':'done',msg:'',token,until,at:Date.now()};if(auth&&items.length){m.auth=auth;m.self=true}
   await tx((q,k)=>{q.clear();k.clear();for(const [key,rid] of items)k.put({rid:rid||'',id:''},key);q.put(m,'meta')});
   notify();return {...m,token:undefined,auth:undefined}
  },true)
 }
 async function read(){const m=await meta();if(!m)return null;const {token,auth,...rest}=m;return rest}
 async function grant(token,until,auth){
  const m=await meta();if(!m||m.state==='done')return null;
  Object.assign(m,{token,until});if(auth){m.auth=auth;m.self=true}if(['auth','waiting','error'].includes(m.state))m.state='active';
  await tx(q=>{q.delete('stop');q.put(m,'meta')});notify();return m.state
 }
 async function stop(){
  const m=await meta();
  await tx(q=>{q.put(1,'stop');if(m&&m.state!=='done'){m.state='stopped';delete m.token;delete m.auth;m.self=false;q.put(m,'meta')}});notify()
 }
 async function resume(){const m=await meta();if(m?.state==='waiting'&&m.token){m.state='active';await save(m)}}
 const transient=msg=>Object.assign(Error(msg),{retry:true});
 async function call(token,url,init={},ms=90000){
  const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),ms);
  try{return await fetch(url,{...init,signal:ac.signal,cache:'no-store',headers:{...init.headers,Authorization:'Bearer '+token}})}
  catch(_){throw transient('Bağlantı kesildi.')}
  finally{clearTimeout(timer)}
 }
 async function images(keys){
  const db=await new Promise((ok,no)=>{
   const r=indexedDB.open('kelime-img',1);
   r.onupgradeneeded=()=>r.result.createObjectStore('i');
   r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)
  });
  try{
   return await new Promise((ok,no)=>{
    const t=db.transaction('i'),s=t.objectStore('i'),rs=keys.map(k=>s.get(k));
    t.oncomplete=()=>ok(rs.map(r=>r.result));t.onabort=()=>no(t.error)
   })
  }finally{db.close()}
 }
 async function one(token,key,entry,blob){
  const title='i-'+encodeURIComponent(key),bd='lx'+Math.random().toString(36).slice(2);
  const info=entry.rid?{name:title}:{id:entry.id,name:title,parents:['appDataFolder'],appProperties:{}};
  const body=new Blob(['--'+bd+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify(info)+'\r\n--'+bd+'\r\nContent-Type: '+(blob.type||'application/octet-stream')+'\r\n\r\n',blob,'\r\n--'+bd+'--']);
  const r=await call(token,host+'/upload/drive/v3/files'+(entry.rid?'/'+entry.rid:'')+'?uploadType=multipart&fields=id',
   {method:entry.rid?'PATCH':'POST',headers:{'Content-Type':'multipart/related; boundary='+bd},body},blob.size>4000000?300000:120000);
  if(r.ok||(r.status===409&&!entry.rid))return 'ok'; // 409: the reserved id already holds this picture
  if(r.status===404&&entry.rid)return 'recreate';    // the Drive copy was removed meanwhile
  if(r.status===401)throw Object.assign(Error('Google oturumu sona erdi.'),{auth:true});
  let text='';try{text=(await r.text()).slice(0,200)}catch(_){}
  if(r.status===429||r.status>=500||(r.status===403&&/rate|limit/i.test(text)&&!/storage/i.test(text)))throw transient('Drive geçici olarak kullanılamıyor.');
  throw Error(r.status===403?'Drive iznini ve boş alanı kontrol et.':'Drive '+r.status+': '+text.slice(0,120));
 }
 async function process(until){
  let m=await meta();
  if(!m||m.state!=='active')return m?.state;
  const end=async(state,msg)=>{m.state=state;m.msg=msg||'';if(state!=='active'){delete m.token;delete m.auth;m.self=false}await save(m);return state};
  // v791: renew the Drive token from the Lexora server (no Google window).
  const renewSelf=async()=>{
   if(!m.auth)return false;
   let r;
   try{r=await fetch(m.auth.url,{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify({client_id:m.auth.cid,refresh_token:m.auth.rt,scope:m.auth.scope})})}
   catch(_){throw transient('Bağlantı kesildi.')}
   let j={};try{j=await r.json()}catch(_){}
   if(r.ok&&j.access_token){
    const now=await meta();if(now&&now.id===m.id)m=now;
    m.token=j.access_token;m.until=Date.now()+1000*(Number(j.expires_in)||3600);await save(m);return true
   }
   if(r.status===429||r.status===502||r.status===504||(r.status>=500&&r.status!==503))throw transient('Google oturumu yenilenemedi.');
   return false // permission withdrawn or the server is not set up: the page asks the user
  };
  let errors=0,authRetried=false;
  for(;;){
   if(await tx(q=>q.get('stop'),false))return 'stopped';
   if(until&&Date.now()>until)return 'more';
   if(!m.token||m.until<Date.now()+20000){
    let renewed=false;
    try{renewed=await renewSelf()}
    catch(e){
     if(++errors<=3){await new Promise(ok=>setTimeout(ok,2000*2**(errors-1)));continue}
     m.state='waiting';m.msg=e.message;await save(m);return 'waiting'
    }
    if(!renewed)return end('auth','Google oturumu yenilenmeli.');
   }
   const [keys,rows]=await Promise.all([tx((q,k)=>k.getAllKeys(null,PAR*3),false),tx((q,k)=>k.getAll(null,PAR*3),false)]);
   if(!keys.length)return end('done');
   try{
    // Reserve Drive ids for new files once and remember them before uploading.
    const fresh=rows.map((e,i)=>!e.rid&&!e.id?i:-1).filter(i=>i>=0);
    if(fresh.length){
     const r=await call(m.token,host+'/drive/v3/files/generateIds?count='+fresh.length+'&space=appDataFolder');
     if(r.status===401)throw Object.assign(Error('Google oturumu sona erdi.'),{auth:true});
     if(!r.ok)throw transient('Drive geçici olarak kullanılamıyor.');
     const ids=(await r.json()).ids||[];
     if(ids.length<fresh.length)throw transient('Drive kimlik vermedi.');
     fresh.forEach((i,n)=>{rows[i].id=ids[n]});
     await tx((q,k)=>{for(const i of fresh)k.put(rows[i],keys[i])})
    }
    const blobs=await images(keys);
    let next=0,finished=0;const removed=[],again=[];
    const worker=async()=>{
     for(;;){
      const i=next++;if(i>=keys.length)return;
      if(!blobs[i]||!Number.isFinite(blobs[i].size)){removed.push(keys[i]);continue} // deleted on the device meanwhile
      const res=await one(m.token,keys[i],rows[i],blobs[i]);
      if(res==='recreate')again.push(i);else{removed.push(keys[i]);finished++}
     }
    };
    let failure;
    await Promise.all(Array.from({length:PAR},()=>worker().catch(e=>{failure=failure||e;next=keys.length})));
    // Confirmed pictures leave the queue even when a neighbour failed.
    m=await meta()||m;m.done+=removed.length;
    await tx((q,k)=>{for(const key of removed)k.delete(key);for(const i of again)k.put({rid:'',id:''},keys[i]);q.put(m,'meta')});notify();
    if(failure)throw failure;
    errors=0;authRetried=false
   }catch(e){
    if(e.auth){if(m.auth&&!authRetried){authRetried=true;m.until=0;continue}return end('auth','Google oturumu yenilenmeli.')}
    if(e.retry){
     if(++errors<=3){await new Promise(ok=>setTimeout(ok,2000*2**(errors-1)));continue}
     m.state='waiting';m.msg=e.message;await save(m);return 'waiting'
    }
    return end('error',e.message||'Yükleme kesildi.')
   }
  }
 }
 const run=until=>lock(()=>process(until));
 return {name,start,read,grant,stop,resume,run,channel,SLICE}
})();

if(typeof ServiceWorkerGlobalScope!=='undefined'&&self instanceof ServiceWorkerGlobalScope){
 const tag=lxUp.name;
 const again=async()=>{try{await self.registration.sync?.register(tag)}catch(_){}};
 async function pump(){
  const state=await lxUp.run(Date.now()+lxUp.SLICE);
  if(state==='more'){
   await again();
   for(const c of await self.clients.matchAll({type:'window'}))c.postMessage({type:tag,more:true});
   return
  }
  if(state==='waiting')throw Error('Drive offline')
 }
 self.addEventListener('message',e=>{
  if(e.data?.type!==tag||!e.source?.url||!e.source.url.startsWith(self.registration.scope))return;
  e.waitUntil(pump().catch(again))
 });
 self.addEventListener('sync',e=>{
  if(e.tag!==tag)return;
  e.waitUntil((async()=>{
   // Back online: a waiting job continues with the token it still holds.
   await lxUp.resume();
   await pump()
  })())
 })
}
