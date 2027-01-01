// v1232 (K37): ters bağ (Katze → Katzen) tek işlemde çevrilir; görünen seviye değişmez, kart / not / resim / biçimin tekrarı aynen kalır, geri alınabilir,
// eski sürümün beklettiği işlem yeni dosya gelmeden uygulanır. Bütün diller.
const zlib=require('zlib');const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();const F=new Map();let id=0;const p=await(await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>Object.defineProperty(Navigator.prototype,'onLine',{configurable:true,get:()=>true}));/* ağ tümüyle test içinde taklit edilir; bilgisayar çevrimdışıysa da uygulama çevrimiçi sanmalı */await p.route(/^https?:\/\/(?!localhost)/,async r=>{const q=r.request(),u=new URL(q.url());if(!/googleapis\.com$/.test(u.host)||!/drive/.test(u.pathname))return r.abort();const H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});
 const js=o=>r.fulfill({status:200,headers:H,contentType:'application/json',body:JSON.stringify(o)}),rest=u.pathname.split('/files/')[1]||'',fid=rest.split('/')[0],Q=u.searchParams.get('q')||'';
 if(u.pathname.startsWith('/upload/')){const t=q.postDataBuffer().toString('latin1'),bd=q.headers()['content-type'].split('boundary=')[1],a=t.indexOf('\r\n\r\n')+4,e=t.indexOf('\r\n--'+bd,a),m=JSON.parse(Buffer.from(t.slice(a,e),'latin1').toString()),c=t.indexOf('\r\n\r\n',e)+4,i=fid||'f'+(++id),o=F.get(i)||{id:i,...m};o.body=Buffer.from(t.slice(c,t.lastIndexOf('\r\n--'+bd+'--')),'latin1');F.set(i,o);return js({id:i})}
 if(q.method()==='POST'){const m=JSON.parse(q.postData()),i='d'+(++id);F.set(i,{id:i,...m});return js({id:i})}
 if(q.method()==='PATCH'&&fid){const m=JSON.parse(q.postData());if(m.trashed)F.delete(fid);return js({id:fid})}
 if(fid){const f=F.get(fid);if(!f)return r.fulfill({status:404,headers:H,body:'x'});return u.searchParams.get('alt')?r.fulfill({status:200,headers:H,body:f.body}):js({id:f.id,name:f.name,mimeType:f.mimeType})}
 const pr=/'(\w+)' in parents/.exec(Q);if(pr)return js({files:[...F.values()].filter(f=>(f.parents||[])[0]===pr[1]).map(f=>({id:f.id,name:f.name,size:String((f.body||'').length),md5Checksum:f.id,mimeType:f.mimeType}))});
 const v=(/value='(\w+)'/.exec(Q)||[])[1];return js({files:v?[...F.values()].filter(f=>f.appProperties&&f.appProperties.lexoraGemOut===v).map(f=>({id:f.id,name:f.name})):[]})});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxTxt);
await p.evaluate(()=>{for(const[k,t]of[['lexora-gemouttok','FILE'],['lexora-gemtok','RO']])localStorage.setItem(k,JSON.stringify({tok:t,exp:Date.now()+36e5}));localStorage.setItem('lexora-gclient','x');localStorage.setItem('lexora-gsynclast','1');localStorage.setItem('lexora-gemdrive-on','1');D.words={};D.gemDrive={seen:{},last:Date.now()};
 for(const l of['en','de','ru']){const W=(w,x)=>D.words[l+':'+w]={w,l,s:1,lv:1,tr:'anlam '+w,ex:'Cümle.',img:w+'.jpg',note:{mid:w,f:['x']},addAt:111,...x},sc=(ivl,reps)=>({t:2,ivl,due:9e12,reps,lapses:1,fac:2500,step:0,lr:5});
  W('ayni',{lem:l+':aynin',lv:3,sc:sc(10,4)});W('aynin',{lv:3,sc:sc(12,6)});
  W('dusuk',{lem:l+':dusukn',sc:sc(3,2),lv:2,sl:[1,2]});W('dusukn',{lv:4,sc:sc(40,9)});
  W('bilinen',{lem:l+':bilinenn',lv:2,sc:sc(3,2)});W('bilinenn',{s:2,lv:4});
  W('ogren',{lem:l+':ogrenn',s:2,lv:4,sc:sc(30,5)});W('ogrenn',{lv:2,sc:sc(3,3)});
  D.words[l+':kartsiz']={w:'kartsiz',l,s:1,lv:1,tr:'aslan',of:l+':kartsizn'};W('kartsizn',{lv:3,sc:sc(10,4),addAt:222});
  W('cok',{lem:l+':cokn'});W('cokn',{});W('coku',{of:l+':cokn'});
  W('elle',{lem:l+':ellen',nolink:1});W('ellen',{});W('degisti',{});W('degistin',{});W('yok',{s:3,lem:l+':yokn'});W('yokn',{})}DV++;go('bak')});
const shown=()=>p.evaluate(()=>Object.fromEntries(Object.entries(D.words).map(([k,w])=>{const r=lvW(w);return[k,r.s==3?'yok':r.s==2?5:r.lv||1]})));
const link=()=>p.evaluate(()=>Object.fromEntries(Object.entries(D.words).map(([k,w])=>[k,w.of?'of>'+w.of:w.lem?'lem>'+w.lem:''])));
const body=()=>p.evaluate(()=>JSON.stringify(Object.entries(D.words).map(([k,w])=>{const{of,lem,nolink,amod,s,lv,sl,sc,stAt,prep,...r}=w;if(/kartsiz$/.test(k))delete r.addAt;/* kartsız tekil eklenme gününü biçimden alır */return[k,r]})));
const full=()=>p.evaluate(()=>JSON.stringify(Object.entries(D.words).map(([k,w])=>{const{amod,stAt,...r}=w;return[k,Object.fromEntries(Object.entries(r).sort())]})));
const form=()=>p.evaluate(()=>JSON.stringify(Object.entries(D.words).filter(([k])=>/:(ayni|dusuk|bilinen|ogren|kartsiz|cok|elle|degisti|yok)n$/.test(k)).map(([k,w])=>[k,w.s,w.lv,w.sc])));
const s0=await shown(),b0=await body(),f0=await full(),n0=await form(),L=['en','de','ru'],N=['ayni','dusuk','bilinen','ogren','kartsiz','cok','elle','degisti','yok'],OK=N.slice(0,5);
await p.evaluate(()=>lxTxt.send(true));const inn=[...F.values()].find(f=>f.name==='Metni Tamamlananlar').id,put=(n,name,o)=>F.set(n,{id:n,name,parents:[inn],mimeType:'application/json',body:Buffer.from(JSON.stringify(o))});
const ops=[];for(const l of L)for(const w of N)ops.push({k:l+':'+w+'n',from:'',to:l+':'+w,flip:1});
put('t1','kok-20270101-1.json',{format:'lexora-root-fix-v1',ops});await p.evaluate(()=>lxTxt.take());
const A=await link(),s1=await shown();for(const l of L){for(const w of OK){assert.equal(A[l+':'+w],'',l+w);assert.equal(A[l+':'+w+'n'],'lem>'+l+':'+w)}
 assert.equal(A[l+':cok'],'lem>'+l+':cokn','başka biçimi olan kök çevrilmez');assert.equal(A[l+':elle'],'lem>'+l+':ellen','elle ayrılmışa dokunulmaz');assert.equal(A[l+':degistin'],'');assert.equal(A[l+':yok'],'lem>'+l+':yokn')}
assert.deepEqual(s1,s0,'görünen seviye hiçbir kelimede değişmedi');assert.equal(await body(),b0);assert.equal(await form(),n0,'biçimin kendi seviyesi ve tekrarı aynı');
const q=await p.evaluate(()=>['en','de','ru'].map(l=>{const a=D.words[l+':ayni'],d=D.words[l+':dusuk'],k=D.words[l+':kartsiz'];return[a.sc.ivl,a.sc.reps,d.sc.reps,d.sc.lapses,d.sl===undefined,isCard(k),k.prep,k.tr,findLemma(l,'ayni')]}));for(const x of q)assert.deepEqual(x,[10,4,2,1,true,true,1,'aslan',null]);
// geri alma: bağ, seviye ve tekrar ilk hâline döner
put('t2','kok-geri.json',{format:'lexora-root-fix-v1',undo:true});await p.evaluate(()=>lxTxt.take());assert.equal(await full(),f0,'geri alma');
// eski sürümde bekletilmiş işlem, yeni dosya olmadan uygulanır; sürüm başına bir kez
await p.evaluate(o=>{D.txtOut.rootWait=o;delete D.txtOut.rootFlipV},ops.filter(o=>/aynin$/.test(o.k)));await p.evaluate(()=>lxTxt.take());const B=await link();for(const l of L)assert.equal(B[l+':aynin'],'lem>'+l+':ayni');assert.equal(await p.evaluate(()=>D.txtOut.rootWait.length),0);
assert.deepEqual(er,[]);console.log('PASS ters-bag-v1232');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
