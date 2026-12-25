const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{
 localStorage.setItem('lexora-gclient','x.apps.googleusercontent.com');const TOK=Object.keys(localStorage).find(k=>/gtok/.test(k))||'lexora-gtok';localStorage.setItem(TOK,JSON.stringify({tok:'t',exp:Date.now()+36e5}));
 const store={};let up=[];const real=window.fetch;
 window.fetch=async(u,o)=>{u=String(u);if(!u.includes('googleapis.com'))return real(u,o);
  if(u.includes('/upload/drive')){const t=await o.body.text();const m=t.match(/"name":"([^"]+)"/);const name=m[1];const body=t.split('\r\n\r\n').slice(2).join('\r\n\r\n').replace(/\r\n--lx[^]*$/,'');store[name]={id:'id'+name,name,size:String(body.length),body};up.push(name);return new Response(JSON.stringify({id:'id'+name}),{status:200})}
  if(u.includes('alt=media')){const id=decodeURIComponent(u.split('/files/')[1].split('?')[0]);const f=Object.values(store).find(x=>x.id===id);return new Response(new Blob([f?f.body:''],{type:'audio/mpeg'}),{status:200})}
  if(u.includes('/drive/v3/files')&&!u.includes('/files/')){const qm=decodeURIComponent((u.match(/[?&]q=([^&]*)/)||[,''])[1]).match(/name='([^']+)'/);return new Response(JSON.stringify({files:Object.values(store).filter(x=>!qm||x.name===qm[1]).map(x=>({id:x.id,name:x.name,size:x.size,appProperties:{}}))}),{status:200})}
  return new Response('{}',{status:200})};
 const au=new URL('__audio/t1-1.mp3',location.href).href;D.courses=[{id:'c1',l:'en',n:'K'}];D.texts=[{id:'t1',l:'en',c:'c1',n:'Own',t:'Hello there. Second line.',au,auLocal:1}];D.gone=[];
 await lxAuStore(au,new Blob(['ABCDEFGHIJ'],{type:'audio/mpeg'}));save();window.booted=true;
 await syncNow2();const uploaded=up.filter(n=>n.startsWith('a-')),before=up.length;
 await lxDriveSaveLessonAudio(D.texts[0],new Blob(['KLMNOP'],{type:'audio/mpeg'}));const direct=up.slice(before);
 // 2. cihaz: yerel ses sil, eşitle
 await (await caches.open('lexora-audio')).delete(au);const had=await lxAuHas(au);
 await syncNow2();const lazy=!(await lxAuHas(au));await lxAuEnsure({au});const back=await lxAuHas(au);const bl=await lxAuBlob(au);
 return{uploaded,direct,had,lazy,back,size:bl&&bl.size}});
assert(r.uploaded.length===1&&r.uploaded[0]==='a-t1-1.mp3'&&r.direct.includes('a-t1-1.mp3')&&r.direct.includes('L-t1')&&!r.had&&r.lazy&&r.back&&r.size===6,JSON.stringify(r));
console.log('OK',JSON.stringify(r),er);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
