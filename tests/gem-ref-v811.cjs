// v811: Gemini paketinden gelen resim Drive'a ikinci kez yüklenmez; yeni cihaz resmi paketten çıkarır; paket silinince resim telefondan yüklenir. Drive bellekte.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert'),fs=require('fs'),SQL='/tmp/sqljs/node_modules/sql.js/dist/sql-asm.js';
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
const F=new Map(),feed=[];let id=0,log=[],packs=[],gone=new Set();
const open=async()=>{const p=await(await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'})).newPage();p.er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))p.er.push(e.message)});
 await p.route(/^https?:\/\/(?!localhost)/,async r=>{const q=r.request(),u=new URL(q.url());if(/sql-asm\.js/.test(u.pathname))return r.fulfill({body:fs.readFileSync(SQL),contentType:'application/javascript'});if(!/googleapis\.com$/.test(u.host)||!/drive/.test(u.pathname))return r.abort();const H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});
 const js=o=>r.fulfill({status:200,headers:H,contentType:'application/json',body:JSON.stringify(o)}),path=u.pathname.replace(/^.*\/v3\//,''),fid=path.split('files/')[1],Q=u.searchParams.get('q')||'';
 if(u.pathname.startsWith('/upload/')){const t=q.postDataBuffer().toString('latin1'),bd=q.headers()['content-type'].split('boundary=')[1],a=t.indexOf('\r\n\r\n')+4,e=t.indexOf('\r\n--'+bd,a),m=JSON.parse(Buffer.from(t.slice(a,e),'latin1').toString()),c=t.indexOf('\r\n\r\n',e)+4,d=t.lastIndexOf('\r\n--'+bd+'--'),i=fid||'f'+(++id);F.set(i,{id:i,name:m.name,appProperties:m.appProperties,body:Buffer.from(t.slice(c,d),'latin1')});feed.push(i);log.push(m.name);return js({id:i})}
 if(q.headers().authorization==='Bearer RO'){// Gemini klasörleri (yalnız okuma)
  if(/mimeType/.test(Q))return js({files:[{id:'FE',name:'Yüklenecek İngilizce Anki'}]});if(/in parents/.test(Q))return js({files:packs.filter(x=>!gone.has(x.id)&&!x.moved).map(({body,moved,...x})=>x)});const P=packs.find(x=>x.id===fid);if(!P||gone.has(fid))return r.fulfill({status:404,headers:H,body:'x'});if(u.searchParams.get('alt')){log.push('PAKET '+fid);return r.fulfill({status:200,headers:H,body:P.body})}return js({id:P.id,trashed:false,md5Checksum:P.md5Checksum})}
 const meta=f=>({id:f.id,name:f.name,size:String(f.body.length),appProperties:f.appProperties});
 if(path==='about')return js({user:{permissionId:'u'}});if(path==='changes/startPageToken')return js({startPageToken:String(feed.length)});
 if(path==='changes')return js({newStartPageToken:String(feed.length),changes:[...new Set(feed.slice(+u.searchParams.get('pageToken')))].map(i=>({fileId:i,file:meta(F.get(i))}))});
 if(fid)return r.fulfill({status:200,headers:H,body:F.get(fid).body});return js({files:[...F.values()].filter(f=>!Q||/^w-|^rest$|^revlog$|^gemref$/.test(f.name)).map(meta)})});
 await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxSlotAuto);await p.evaluate(()=>{localStorage.setItem('lexora-gclient','x');localStorage.setItem('lexora-gtok',JSON.stringify({tok:'t',exp:Date.now()+36e5}));localStorage.setItem('lexora-gemtok',JSON.stringify({tok:'RO',exp:Date.now()+36e5}));localStorage.setItem('lexora-gemdrive-on','1');D.gemDrive={seen:{},last:Date.now(),log:''}});return p};
const sync=async p=>{log=[];const m=await p.evaluate(async()=>{await syncNow();return document.getElementById('syncbar-t').textContent});assert.match(m,/Eşitlendi/,m);return m};
const A=await open();
// iki paket hazırla
for(const [n,w] of [['P1','bank'],['P2','tree']]){const b64=await A.evaluate(async([w,n])=>{const png=async s=>{const cv=new OffscreenCanvas(16,16),x=cv.getContext('2d');for(let i=0;i<256;i++){x.fillStyle='hsl('+((i*7+s.length*31+s.charCodeAt(0)*13)%360)+' 80% 50%)';x.fillRect(i%16,i>>4,1,1)}return cv.convertToBlob({type:'image/png'})};
 const k='en:'+w;D.words[k]={l:'en',s:1,lv:2,deck:'D',addAt:Date.now(),w,tr:'anlam '+w,ex:'This is a '+w+' sentence.',aiSenses:[{ex:'This is a '+w+' sentence.'}]};noteOf(D.words[k]);D.words[k].note={mid:'builtin',f:[w,'','<b>1.</b> This is a <b>'+w+'</b> sentence.','anlam '+w,'','']};DV++;
 await putImgs([['g_'+w+'.png',await png(w)]]);const slot=lxSlotBuild('en',lxSlotList('en').list.find(x=>x[0].startsWith(k))),x1=(()=>{const n=noteOf(slot[1]),f=n.f.slice(),i=n.m.flds.indexOf('Resim');f[i]='<img src="g_'+w+'.png">';return{...slot[1],deck:'G',note:{mid:n.mid,f}}})();
 const keep=D.words;D.words={x1};let bl;try{bl=(await buildApkg('G',false,true,()=>{})).blob}finally{D.words=keep}const u=new Uint8Array(await bl.arrayBuffer());let s='';for(const c of u)s+=String.fromCharCode(c);return btoa(s)},[w,n]);packs.push({id:n,name:n+'.apkg',md5Checksum:'m'+n,size:'999',body:Buffer.from(b64,'base64')})}
const gem=p=>p.evaluate(async()=>{const r=await lxGemDriveNow();return[r&&r.packs,r&&r.imgs,D.gemDrive.log]});
await sync(A);let g=await gem(A);assert.deepEqual(g.slice(0,2),[2,2],g.join());await sync(A);
const pics=()=>log.filter(x=>/^i-lxpic/.test(x));assert.deepEqual(pics(),[],'resim yeniden yüklenmedi');assert(log.includes('gemref'));await sync(A);assert(!log.includes('gemref'));assert.deepEqual(pics(),[]);
const names=await A.evaluate(()=>['bank','tree'].map(w=>D.words['en:'+w].img));assert(names.every(n=>/^lxpic_[0-9a-f]{64}\.png$/.test(n)),names.join());
// yeni cihaz: kelimeler Drive'dan, resimler paketten
const B=await open();await sync(B);assert(log.filter(x=>/^PAKET/.test(x)).length===2,log.join());assert.deepEqual(pics(),[]);
assert(await B.evaluate(async ns=>{for(const n of ns){const x=await getImg(n);if(!x||'lxpic_'+await lxPhotoHash(x)+'.png'!==n)return false}return D.words['en:bank'].img===ns[0]},names),'yeni cihazda resimler tam');log=[];await sync(B);assert(!log.some(x=>/PAKET|gemref|i-/.test(x)),log.join());
// P1 klasörden taşındı: kayıt geçerli. P2 silindi: resmi telefondan yüklenir
packs[0].moved=true;gone.add('P2');await gem(A);await sync(A);assert.deepEqual(pics(),['i-'+names[1]]);await sync(A);assert.deepEqual(pics(),[]);await sync(B);assert.deepEqual(pics(),[]);
const C=await open();await sync(C);assert(await C.evaluate(async ns=>!!(await getImg(ns[0]))&&!!(await getImg(ns[1])),names),'üçüncü cihaz ikisini de alır');
assert.deepEqual([...A.er,...B.er,...C.er],[]);console.log('PASS gem-ref-v811');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
