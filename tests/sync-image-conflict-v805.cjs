// v805: aynı resim iki tarafta da değişmişse bu cihazdaki yüklenir; yalnız Drive'da değişmişse iner; ikinci eşitleme boş geçer. Drive bellekte taklit edilir.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const ctx=await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'}),p=await ctx.newPage();
const F=new Map();let id=0,puts=[];
await p.route(/^https?:\/\/(?!localhost)/,async r=>{const q=r.request(),u=new URL(q.url());if(!/googleapis\.com$/.test(u.host)||!/drive/.test(u.pathname))return r.abort();const H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});
 const js=o=>r.fulfill({status:200,headers:H,contentType:'application/json',body:JSON.stringify(o)}),fid=u.pathname.split('/files/')[1];
 if(u.pathname.startsWith('/upload/')){const t=q.postDataBuffer().toString('latin1'),bd=q.headers()['content-type'].split('boundary=')[1],a=t.indexOf('\r\n\r\n')+4,e=t.indexOf('\r\n--'+bd,a),m=JSON.parse(Buffer.from(t.slice(a,e),'latin1').toString()),c=t.indexOf('\r\n\r\n',e)+4,d=t.lastIndexOf('\r\n--'+bd+'--'),body=Buffer.from(t.slice(c,d),'latin1'),i=fid||'f'+(++id);puts.push(m.name);F.set(i,{id:i,name:m.name,appProperties:m.appProperties,body});return js({id:i})}
 if(q.method()==='DELETE'){F.delete(fid);return r.fulfill({status:204,headers:H})}
 if(fid)return r.fulfill({status:200,headers:H,body:F.get(fid).body});
 return js({files:[...F.values()].map(f=>({id:f.id,name:f.name,size:String(f.body.length),appProperties:f.appProperties}))})});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
await p.evaluate(async()=>{localStorage.setItem('lexora-gclient','x');localStorage.setItem('lexora-gtok',JSON.stringify({tok:'t',exp:Date.now()+36e5}));D.words={'en:a':{w:'a',l:'en',tr:'bir',s:1}};DV++;for(const[k,n]of[['both',100],['remote',100],['local',100],['same',100]])await putImgs([[k,new Blob([new Uint8Array(n)],{type:'image/png'})]])});
const T=await p.evaluate(()=>Object.keys(localStorage).join());
const sync=()=>p.evaluate(async()=>{const m=[];await syncNow();for(let i=0;i<100&&!localStorage.getItem('lexora-gsync-last')&&0;i++);return m});
await sync();const by=n=>[...F.values()].find(f=>f.name==='i-'+n);assert(by('both')&&by('remote'),'ilk eşitleme '+T+' '+(await p.evaluate(()=>JSON.stringify(localStorage).slice(0,600))));
by('both').body=Buffer.alloc(170,7);by('remote').body=Buffer.alloc(180,8);
await p.evaluate(async()=>{for(const[k,n]of[['both',140],['local',150]])await putImgs([[k,new Blob([new Uint8Array(n)],{type:'image/png'})]])});
puts=[];await sync();const size=n=>p.evaluate(async n=>(await getImg(n)).size,n);
assert.deepEqual([await size('both'),by('both').body.length],[140,140],'telefondaki resim geçerli');assert.deepEqual([await size('remote'),by('remote').body.length],[180,180]);assert.equal(by('local').body.length,150);assert.deepEqual(puts.filter(n=>/^i-/.test(n)).sort(),['i-both','i-local']);
puts=[];await sync();assert.deepEqual(puts.filter(n=>/^i-/.test(n)),[]);
console.log('PASS sync-image-conflict-v805');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
