async function zipFile(plan,i,progress){
 const z=new JSZip(),total=plan.total,part=i+1;
 // Stable timestamps also make retrying the same part reproducible.
 const date=new Date(plan.at);
 z.file('lexora-part.json',JSON.stringify({app:'kelime-atolyesi',v:1,id:plan.id,part,total}),{date});
 if(!i)z.file('veri.json',plan.data,{date});
 for(const [key,blob] of plan.groups[i])z.file('resimler/'+encodeURIComponent(key),blob,{date,createFolders:false});
 let prev=-1;
 const blob=await z.generateAsync({type:'blob',compression:'STORE'},m=>{
  const pc=Math.floor(m.percent);if(pc!==prev){progress('Parça '+part+'/'+total+' hazırlanıyor · %'+pc);prev=pc}
 });
 const name='kelime-yedek-'+plan.stamp+(total>1?'-parca'+part+'of'+total:'')+'.zip';
 return new File([blob],name,{type:'application/zip',lastModified:plan.at});
}


// Same transfer engine in the service worker and the foreground fallback.
// Index existing images by key and release them in the same transaction
// that advances the confirmed part.
// v749: the worker is stopped by the browser after a few minutes, so every
// run is short (lxTransfer.SLICE), each ZIP goes up in small resumable
// pieces whose offset is saved, and the short-lived Drive grant is kept
// beside the job so a restarted worker continues without the page.
const lxTransfer=(()=>{
 const name='lexora-drive-job-v1',api='https://www.googleapis.com/drive/v3/files';
 let opened;
 function database(){
  if(!opened)opened=new Promise((ok,no)=>{
   const r=indexedDB.open(name,1);
   r.onupgradeneeded=()=>r.result.createObjectStore('q');
   r.onsuccess=()=>{r.result.onversionchange=()=>{r.result.close();opened=null};ok(r.result)};
   r.onerror=()=>{opened=null;no(r.error)};
  });
  return opened
 }
 async function tx(fn,write=true){
  const db=await database();
  return new Promise((ok,no)=>{
   const t=db.transaction('q',write?'readwrite':'readonly');
   let r;
   t.oncomplete=()=>ok(r?.result);
   t.onabort=()=>no(t.error||Error('Yedek sırası kaydedilemedi.'));
   try{r=fn(t.objectStore('q'))}catch(e){t.abort();no(e)}
  })
 }
 const get=k=>tx(q=>q.get(k),false),read=()=>get('job');
 const exclusive=fn=>navigator.locks?navigator.locks.request(name,{ifAvailable:true},l=>l?fn():null):fn();
 const channel=typeof BroadcastChannel==='function'?new BroadcastChannel(name):null;
 const notify=()=>channel?.postMessage('progress');
 const seed=(D,epoch,stamp,limit)=>exclusive(async()=>{
  if(await read())throw Error('Bekleyen yedek var.');
  const at=Date.now(),id=at+'-'+Math.random().toString(36).slice(2);
  const job={id,at,stamp,limit,epoch,words:Object.keys(D.words).length,total:0,images:0,next:0,state:'active',
   msg:'Resimler arka planda hazırlanıyor…',folder:'',link:'',pending:'',verifiedFolder:false};
  // Keep the dictionary in bounded string records. No second Blob store.
  const json=JSON.stringify(D),step=128*1024;
  job.chunks=Math.ceil(json.length/step);
  await tx(q=>{
   q.clear();
   for(let i=0;i<job.chunks;i++)q.put(json.slice(i*step,(i+1)*step),['json',i]);
   q.put(job,'job')
  });notify();return job
 });
 const imagesLock=fn=>navigator.locks?navigator.locks.request(name+'-images',fn):fn();
 async function dictionary(job){
  if(!job.indexed)return get('data'); // v735 already staged
  let seed;
  if(job.chunks){
   const rows=await tx(q=>q.getAll(IDBKeyRange.bound(['json',0],['json',job.chunks-1])),false);
   if(rows.length!==job.chunks)throw Error('Yedek verisi eksik.');
   seed=rows.join('')
  }else seed=await get('seed'); // v735 failed while copying images
  if(!seed)throw Error('Başlangıç verisi eksik.');
  return new Blob(['{"app":"kelime-atolyesi","v":2,"at":'+job.at+',"parts":'+job.total+',"data":',seed,'}'])
 }
 async function prepare(job){
  const groups=[[]];let size=0,images=0;
  const db=await new Promise((ok,no)=>{
   const r=indexedDB.open('kelime-img',1);
   r.onupgradeneeded=()=>r.result.createObjectStore('i');
   r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)
  });
  try{
   await new Promise((ok,no)=>{
    const t=db.transaction('i'),r=t.objectStore('i').openCursor();
    t.onabort=()=>no(t.error||Error('Resim deposu okunamadı.'));t.oncomplete=()=>ok();
    r.onsuccess=()=>{
     const c=r.result;if(!c)return;
     if(!String(c.key).startsWith('t:')){
      const blob=c.value;
      if(!Number.isFinite(blob?.size)){t.abort();return}
      if(size+blob.size>job.limit&&groups.at(-1).length){groups.push([]);size=0}
      groups.at(-1).push([c.key,blob.size]);size+=blob.size;images++
     }
     c.continue()
    }
   })
  }finally{db.close()}
  const total=groups.length;
  // The queue stores just IDs and sizes. The previous version duplicated
  // the entire collection here in one multi-gigabyte write transaction.
  const indexed=true;
  await tx(q=>{
   groups.forEach((g,i)=>q.put(g,i));
   q.put({...job,total,images,indexed},'job')
  });
  Object.assign(job,{total,images,indexed});notify()
 }
 async function imageValues(keys){
  const db=await new Promise((ok,no)=>{
   const r=indexedDB.open('kelime-img',1);
   r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)
  });
  try{
   return await new Promise((ok,no)=>{
    const t=db.transaction('i'),store=t.objectStore('i');
    const rs=keys.map(key=>store.get(key));
    t.oncomplete=()=>ok(rs.map(r=>r.result));t.onabort=()=>no(t.error)
   })
  }finally{db.close()}
 }
 // Preserve the old bytes only when the app is replacing an original
 // that has not yet been confirmed. New imports never require a copy.
 async function protect(list,write){
  return imagesLock(async()=>{
   const j=await read().catch(()=>null);
   if(j?.indexed&&j.next<j.total){
    const keys=[...new Set(list.map(x=>x[0]))];
    const old=await imageValues(keys);
    if(old.some(Boolean)){
     const remaining=await tx(q=>q.getAll(IDBKeyRange.bound(j.next,j.total-1)),false);
     const needed=new Set(remaining.flat().map(x=>x[0]));
     for(let i=0;i<keys.length;i++){
      if(!old[i]||!needed.has(keys[i]))continue;
      const key=['original',j.id,keys[i]];
      if(await get(key))continue;
      const bytes=await old[i].arrayBuffer();
      await tx(q=>{
       const r=q.get('job');
       r.onsuccess=()=>{if(r.result?.id===j.id&&r.result.next<j.total)q.put(bytes,key)}
      })
     }
    }
   }
   return write()
  })
 }
 async function loadGroup(job,i){
  if(!job.indexed)return get(i);
  return imagesLock(async()=>{
   const refs=await get(i);
   if(!refs)throw Error('Resim dizini eksik.');
   const images=await imageValues(refs.map(row=>row[0]));
   const pinned=await new Promise(async(ok,no)=>{
    try{
     const db=await database(),t=db.transaction('q'),q=t.objectStore('q');
     const rs=refs.map(([key])=>q.get(['original',job.id,key]));
     t.oncomplete=()=>ok(rs.map(r=>r.result));t.onabort=()=>no(t.error)
    }catch(e){no(e)}
   });
   return refs.map(([key,size],n)=>{
    const b=pinned[n]?new Blob([pinned[n]]):images[n];
    if(!b||b.size!==size)throw Error('Yedek hazırlanırken bir resim değişti veya silindi. Yeni yedek başlat.');
    return [key,b]
   })
  })
 }
 const STEP=4*1048576,SLICE=150000;
 // Access token of this backup only (drive.file, about one hour). Removed with the job.
 async function keep(id,token,until){await tx(q=>q.put({id,token,until},'grant'))}
 async function grantFor(id){
  const g=await get('grant').catch(()=>null);
  return g&&g.id===id&&g.until>Date.now()+30000?g:null
 }
 const forget=()=>tx(q=>q.delete('grant')).catch(()=>{});
 const clear=id=>exclusive(async()=>{
  const j=await read();if(j?.id!==id)return false;
  await tx(q=>q.clear());notify();return true
 });
 async function pause(id){await tx(q=>q.put(id,'pause'))}
 async function resume(id){
  return exclusive(async()=>{
   const j=await read();
   if(!j||j.id!==id||j.state==='done')return null;
   j.state='active';delete j.authError;delete j.accountMismatch;j.msg='Yedek sürdürülüyor…';
   await tx(q=>{q.delete('pause');q.put(j,'job')});notify();return j
  })
 }
 const transient=msg=>Object.assign(Error(msg),{retry:true});
 async function process(id,token,report,until){
  const plan=await read();
  if(!token||!plan||plan.id!==id||plan.state!=='active')return;
  let {folder,verifiedFolder,link,pending,next}=plan,session=plan.session||'',sent=plan.sent||0,errors=0;
  const pauseNow=()=>Object.assign(Error('Süre doldu.'),{more:true});
  async function checkpoint(msg,remove){
   Object.assign(plan,{folder,verifiedFolder,link,pending,next,session,sent});
   if(msg)plan.msg=msg;
   await tx(q=>{
    if(plan.state==='done')q.clear();
    else if(remove!==undefined){q.delete(remove);if(remove===0){
     q.delete('data');q.delete('seed');
     if(plan.chunks)q.delete(IDBKeyRange.bound(['json',0],['json',plan.chunks-1]))
    }}
    q.put(plan,'job')
   });
   notify();report?.({...plan})
  }
  async function check(){
   if(await get('pause')===id)throw Object.assign(Error('Duraklatıldı.'),{paused:true})
  }
  async function request(token,url,init={},allow404=false){
   const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),init.body instanceof Blob?900000:90000);
   let r;
   try{
    r=await fetch(url,{...init,signal:ac.signal,redirect:'error',cache:'no-store',headers:{...init.headers,Authorization:'Bearer '+token}});
   }catch(_){throw transient('Bağlantı kesildi.')}
   finally{clearTimeout(timer)}
   if(r.status===404&&allow404)return null;
   if(!r.ok){
    if(r.status===429||r.status>=500)throw transient('Drive geçici olarak kullanılamıyor.')
    if(r.status===401){plan.authError=true;await forget();throw Error('Google oturumu sona erdi. Drive’a devam et düğmesine dokun.')}
    if(r.status===404)throw Error('Yedek klasörü bulunamadı. Aynı Google hesabını seç.');
    if(r.status===403)throw Error('Drive iznini ve boş alanı kontrol et.');
    throw Error('Drive işlemi tamamlanamadı ('+r.status+'). Aynı hesapla tekrar dene.');
   }
   return r;
  }
  async function newId(token){
   const {ids}=await (await request(token,api+'/generateIds?count=1&space=drive')).json();
   if(!ids?.[0])throw Error('Drive dosya kimliği alınamadı.');
   return ids[0];
  }
  // v751: every backup lives inside one private 'Lexora Yedekleri' folder
  // that this app created and tagged. Found by its tag, never by name. If it
  // cannot be found or made, the backup goes to My Drive as before.
  async function home(token){
   const q=encodeURIComponent("mimeType='application/vnd.google-apps.folder' and trashed=false and appProperties has { key='lexoraHome' and value='1' }");
   const found=(await (await request(token,api+'?q='+q+'&pageSize=10&fields=files(id,shared,ownedByMe)')).json()).files||[];
   const ok=found.find(f=>f.shared===false&&f.ownedByMe!==false);
   if(ok)return ok.id;
   const id=await newId(token);
   const d=await (await request(token,api+'?fields=id,shared',{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({id,name:'Lexora Yedekleri',mimeType:'application/vnd.google-apps.folder',appProperties:{lexoraHome:'1'}})
   })).json();
   if(d.id!==id||d.shared!==false)throw Error('home');
   return id
  }
  async function destination(token){
   // Only create a private folder. Never search by name or inherit family-folder sharing.
   const fresh=!folder;
   if(fresh){
    if(!plan.home){try{plan.home=await home(token)}catch(e){if(e.retry||plan.authError)throw e;plan.home='-'}}
    folder=await newId(token);await checkpoint()
   }
   const inside=plan.home&&plan.home!=='-'?{parents:[plan.home]}:{};
   const fields='id,trashed,shared,webViewLink,appProperties,mimeType';
   const meta=fresh?null:await request(token,api+'/'+folder+'?fields='+fields,{},true);
   if(!meta&&verifiedFolder){plan.authError=plan.accountMismatch=true;throw Error('Klasör bulunamadı. İlk seçtiğin Google hesabıyla devam et.')}
   const response=meta||await request(token,api+'?fields='+fields,{
    method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({id:folder,name:'Lexora Yedek - '+plan.stamp,mimeType:'application/vnd.google-apps.folder',...inside,appProperties:{lexoraSet:plan.id}})
   });
   const d=await response.json();
   if(d.id!==folder||d.trashed||d.shared!==false||d.appProperties?.lexoraSet!==plan.id||d.mimeType!=='application/vnd.google-apps.folder')
    throw Error('Özel klasör doğrulanamadı. Yükleme durdu. Aynı hesabı kullan veya yeni yedek başlat.');
   verifiedFolder=true;
   if(/^https:\/\/drive\.google\.com\//.test(d.webViewLink||''))link=d.webViewLink;
  }
  function verify(f,file){
   if(f.id!==pending||f.trashed||f.shared!==false||f.name!==file.name||Number(f.size)!==file.size||
      !f.parents?.includes(folder)||f.appProperties?.lexoraSet!==plan.id)
    throw Error('Drive dosyası doğrulanamadı. Yükleme durdu.');
  }
  // One piece of a resumable session. body=null asks Drive how much it has.
  async function piece(token,url,file,from,to){
   const ask=from===undefined;
   const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),ask?60000:120000);
   let r;
   try{
    // 308 is Drive's "send more" answer. redirect:'error' would hide it.
    r=await fetch(url,{method:'PUT',body:ask?'':file.slice(from,to),signal:ac.signal,cache:'no-store',
     headers:{'Content-Range':ask?'bytes */'+file.size:'bytes '+from+'-'+(to-1)+'/'+file.size,Authorization:'Bearer '+token}});
   }catch(_){throw transient('Bağlantı kesildi.')}
   finally{clearTimeout(timer)}
   if(r.redirected||(r.url&&new URL(r.url).origin!==new URL(url).origin))throw Error('Drive yükleme adresi doğrulanamadı.');
   if(r.status===308){
    const m=/bytes=0-(\d+)/.exec(r.headers.get('range')||'');
    return {next:m?+m[1]+1:ask?0:null}
   }
   if(r.ok)return {done:await r.json()};
   if(r.status===404||r.status===410)return {gone:true};
   if(r.status===429||r.status>=500)throw transient('Drive geçici olarak kullanılamıyor.');
   if(r.status===401){plan.authError=true;await forget();throw Error('Google oturumu sona erdi. Drive’a devam et düğmesine dokun.')}
   if(r.status===403)throw Error('Drive iznini ve boş alanı kontrol et.');
   throw Error('Drive işlemi tamamlanamadı ('+r.status+'). Aynı hesapla tekrar dene.');
  }
  async function send(token,file){
   const fields='id,name,size,parents,trashed,shared,appProperties';
   const finish=f=>{session='';sent=0;return verify(f,file)};
   if(pending){
    // A lost final response is not permission to create a second copy.
    const existing=await request(token,api+'/'+pending+'?fields='+fields,{},true);
    if(existing)return finish(await existing.json());
   }else{pending=await newId(token);session='';sent=0;await checkpoint()}
   if(plan.whole)session='';
   if(session){
    // Continue the same upload from the byte Drive confirms.
    const r=await piece(token,session,file);
    if(r.done)return finish(r.done);
    if(r.gone){session='';sent=0}else sent=r.next;
   }
   if(!session){
    const start=await request(token,'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields='+fields,{
     method:'POST',headers:{'Content-Type':'application/json; charset=UTF-8','X-Upload-Content-Type':'application/zip','X-Upload-Content-Length':String(file.size)},
     body:JSON.stringify({id:pending,name:file.name,parents:[folder],mimeType:'application/zip',appProperties:{lexoraSet:plan.id}})
    });
    const url=start.headers.get('location');
    if(!url){
     // Some browsers do not expose Location on cross-origin responses.
     // The first POST contained only metadata. Reuse the reserved file ID.
     await check();
     const boundary='lx'+crypto.randomUUID();
     const metadata=JSON.stringify({id:pending,name:file.name,parents:[folder],mimeType:'application/zip',appProperties:{lexoraSet:plan.id}});
     const body=new Blob(['--'+boundary+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n',metadata,
      '\r\n--'+boundary+'\r\nContent-Type: application/zip\r\n\r\n',file,'\r\n--'+boundary+'--']);
     const result=await request(token,'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields='+fields,{
      method:'POST',headers:{'Content-Type':'multipart/related; boundary='+boundary},body
     });
     return finish(await result.json())
    }
    if(new URL(url).origin!=='https://www.googleapis.com')throw Error('Drive yükleme adresi doğrulanamadı.');
    await check();
    if(plan.whole){
     // This browser hides Drive's progress header: send the ZIP in one request as before.
     const end=await request(token,url,{method:'PUT',headers:{'Content-Type':'application/zip'},body:file});
     return finish(await end.json())
    }
    session=url;sent=0;await checkpoint()
   }
   for(;;){
    await check();
    if(until&&Date.now()>until)throw pauseNow();
    const r=await piece(token,session,file,sent,Math.min(sent+STEP,file.size));
    if(r.done)return finish(r.done);
    if(r.gone){session='';sent=0;await checkpoint();throw transient('Yükleme oturumu yenileniyor.')}
    if(r.next===null){plan.whole=true;session='';sent=0;await checkpoint();throw transient('Yükleme yöntemi değiştiriliyor.')}
    if(r.next<=sent)throw transient('Drive ilerlemeyi onaylamadı.');
    sent=r.next;errors=0;
    await checkpoint('Arka planda yükleniyor · '+(next+1)+'/'+plan.total+' · %'+Math.floor(100*sent/file.size))
   }
  }

  // v750: keep Drive tidy. After a verified backup, older Lexora backup
  // folders go to Drive's trash (recoverable for 30 days): this backup and
  // the newest other complete one stay. Only folders this app created and
  // tagged are touched; a half-finished folder younger than 12 hours may
  // belong to another device and is left alone.
  async function tidy(token){
   const q=encodeURIComponent("mimeType='application/vnd.google-apps.folder' and trashed=false and name contains 'Lexora Yedek - '");
   const list=await (await request(token,api+'?q='+q+'&pageSize=200&fields=files(id,name,createdTime,appProperties,parents)')).json();
   const mine=(list.files||[]).filter(f=>f.id!==folder&&f.appProperties?.lexoraSet&&/^Lexora Yedek - /.test(f.name||''))
    .sort((a,b)=>String(b.createdTime).localeCompare(String(a.createdTime)));
   let kept=0,moved=0;
   for(const f of mine){
    const cq=encodeURIComponent("'"+f.id+"' in parents and trashed=false");
    const kids=(await (await request(token,api+'?q='+cq+'&pageSize=1000&fields=files(name)')).json()).files||[];
    const zips=kids.filter(k=>/^kelime-yedek-.*\.zip$/.test(k.name||''));
    const of=+(/-parca\d+of(\d+)\.zip$/.exec(zips[0]?.name||'')?.[1]||1);
    const complete=zips.length>0&&new Set(zips.map(k=>k.name)).size===of;
    if(complete&&!kept){
     kept=1;
     // The one older backup that stays joins the others in the home folder.
     const at=plan.home&&plan.home!=='-'?plan.home:'';
     if(at&&f.parents?.length&&!f.parents.includes(at))try{
      await request(token,api+'/'+f.id+'?addParents='+at+'&removeParents='+f.parents.join(','),{method:'PATCH',headers:{'Content-Type':'application/json'},body:'{}'})
     }catch(_){}
     continue
    }
    if(!complete&&Date.now()-Date.parse(f.createdTime)<12*3600000)continue;
    await request(token,api+'/'+f.id,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({trashed:true})});
    moved++
   }
   return moved
  }
  if(!plan.total){
   try{await imagesLock(()=>prepare(plan))}
   catch(e){
    plan.state='error';
    await checkpoint(e.name==='QuotaExceededError'?'Yedek için cihazda yeterli boş alan yok.':e.message||'Resimler hazırlanamadı.');
    return 'error'
   }
  }
  while(next<plan.total){
   try{
    if(until&&Date.now()>until)throw pauseNow();
    await check();
    await destination(token);
    await checkpoint();
    const group=await loadGroup(plan,next),data=next?null:await dictionary(plan);
    if(!group||(!next&&!data))throw Error('Yerel yedek parçası bulunamadı.');
    await checkpoint('Arka planda hazırlanıyor · '+(next+1)+'/'+plan.total);
    const file=await zipFile({...plan,groups:{[next]:group},data},next,()=>{});
    await check();
    await checkpoint('Arka planda yükleniyor · '+(next+1)+'/'+plan.total);
    await send(token,file);
    const previous=pending,confirmed=next++;
    pending='';session='';sent=0;errors=0;
    if(next===plan.total)plan.state='done';
    try{await checkpoint(plan.state==='done'?'Drive’da doğrulandı · '+next+'/'+plan.total+' ZIP · '+plan.images+' resim.':next+'/'+plan.total+' parça doğrulandı.',confirmed)}catch(e){next=confirmed;pending=previous;throw e}
    if(plan.state==='done'){
     // The backup is already safe. Tidying is best effort.
     try{const n=await tidy(token);if(n)await checkpoint(plan.msg+' Eski '+n+' yedek klasörü Drive çöp kutusuna taşındı.')}catch(_){}
     return 'done'
    }
   }catch(e){
    // Out of time for this run: progress is saved, the next run continues here.
    if(e.more){await checkpoint();return 'more'}
    if(e.retry&&++errors<=3){
     await checkpoint(e.message+' Otomatik deneme '+errors+'/3…');
     await new Promise(ok=>setTimeout(ok,2000*2**(errors-1)));continue
    }
    plan.state=e.paused?'paused':e.retry?'waiting':'error';
    await checkpoint(next+'/'+plan.total+' parça doğrulandı. '+(e.message||'Yükleme kesildi.'));
    return plan.state
   }
  }
  return 'done'
 }
 const run=(id,token,report,until)=>exclusive(()=>process(id,token,report,until));
 return {read,seed,protect,run,pause,resume,clear,channel,name,keep,grantFor,drop:forget,SLICE}
})();

if(typeof ServiceWorkerGlobalScope!=='undefined'&&self instanceof ServiceWorkerGlobalScope){
 let grant;
 const tag=lxTransfer.name;
 const again=async()=>{try{await self.registration.sync?.register(tag)}catch(_){}};
 async function pump(){
  const job=await lxTransfer.read();
  if(!job||job.state==='done'){grant=null;return}
  // A restarted worker has lost its memory: take the grant saved with the job.
  if(!grant||grant.id!==job.id){const g=await lxTransfer.grantFor(job.id);grant=g?{id:g.id,token:g.token}:null}
  if(!grant)return;
  const key=grant;
  if(job.state==='waiting')await lxTransfer.resume(job.id);
  // The browser stops a worker event after about five minutes. Work in
  // short runs and ask for the next one. Progress is saved after each piece.
  const state=await lxTransfer.run(key.id,key.token,null,Date.now()+lxTransfer.SLICE);
  if(state==='more'){
   await again();
   for(const c of await self.clients.matchAll({type:'window'}))c.postMessage({type:tag,more:true});
   return
  }
  if(grant===key&&state&&state!=='waiting')grant=null;
  if(state==='waiting')throw Error('Drive offline')
 }
 self.addEventListener('message',e=>{
  if(e.data?.type!==tag||!e.source?.url||!e.source.url.startsWith(self.registration.scope))return;
  if(e.data.token&&(!grant||grant.id!==e.data.id||grant.token!==e.data.token))grant={token:e.data.token,id:e.data.id};
  e.waitUntil(pump().catch(again))
 });
 self.addEventListener('sync',e=>{
  if(e.tag!==tag)return;
  e.waitUntil(pump())
 })
}
