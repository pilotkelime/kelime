// v812: resmi eksik kartlar Drive'daki "Resim Bekleyenler" klasörüne kendiliğinden konur; dil başına tek dosya güncellenir, resmi gelen kart düşer, değişmeyince gönderilmez.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert'),fs=require('fs'),SQL='/tmp/sqljs/node_modules/sql.js/dist/sql-asm.js';
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
const F=new Map();let id=0,log=[];const p=await(await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});
await p.route(/^https?:\/\/(?!localhost)/,async r=>{const q=r.request(),u=new URL(q.url());if(/sql-asm\.js/.test(u.pathname))return r.fulfill({body:fs.readFileSync(SQL),contentType:'application/javascript'});if(!/googleapis\.com$/.test(u.host)||!/drive/.test(u.pathname))return r.abort();const H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});
 assert.equal(q.headers().authorization,'Bearer FILE');const js=o=>r.fulfill({status:200,headers:H,contentType:'application/json',body:JSON.stringify(o)}),fid=u.pathname.split('/files/')[1],Q=u.searchParams.get('q')||'';
 if(u.pathname.startsWith('/upload/')){const t=q.postDataBuffer().toString('latin1'),bd=q.headers()['content-type'].split('boundary=')[1],a=t.indexOf('\r\n\r\n')+4,e=t.indexOf('\r\n--'+bd,a),m=JSON.parse(Buffer.from(t.slice(a,e),'latin1').toString()),c=t.indexOf('\r\n\r\n',e)+4,i=fid||'f'+(++id),o=F.get(i)||{id:i,...m};o.body=Buffer.from(t.slice(c,t.lastIndexOf('\r\n--'+bd+'--')),'latin1');F.set(i,o);log.push(q.method()+' '+o.name);return js({id:i})}
 if(q.method()==='POST'){const m=JSON.parse(q.postData()),i='d'+(++id);F.set(i,{id:i,...m});log.push('KLASÖR '+m.name);return js({id:i})}
 const v=/value='(\w+)'/.exec(Q)[1];return js({files:[...F.values()].filter(f=>f.appProperties.lexoraGemOut===v).map(f=>({id:f.id,name:f.name}))})});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxGemOut);
await p.evaluate(()=>{localStorage.setItem('lexora-gclient','x');D.words={};const add=(l,w)=>{const k=l+':'+w;D.words[k]={l,s:1,lv:2,deck:'D',addAt:Date.now(),w,tr:'anlam '+w,ex:'Satz mit '+w+' hier.',aiSenses:[{ex:'Satz mit '+w+' hier.'}]};noteOf(D.words[k]);D.words[k].note={mid:'builtin',f:[w,'','<b>1.</b> Satz mit <b>'+w+'</b> hier.','anlam '+w,'','']}};for(let i=0;i<5;i++)add('en','word'+'abcde'[i]);for(let i=0;i<3;i++)add('de','wort'+'abc'[i]);add('ru','слово');D.gemDrive={seen:{},last:Date.now(),langs:['de','en']};DV++;go('bak')});
// izin yokken kendiliğinden pencere açmaz, durum yazılır
assert.equal(await p.evaluate(()=>lxGemOut.send(false)),null);assert.match(await p.innerText('#lxGemOutInfo'),/Google izni gerekli/);assert.deepEqual(log,[]);
await p.evaluate(()=>localStorage.setItem('lexora-gemouttok',JSON.stringify({tok:'FILE',exp:Date.now()+36e5})));
assert.equal(await p.evaluate(()=>lxGemOut.send(false,true)),2);assert.deepEqual(log,['KLASÖR Lexora Otomasyon','KLASÖR Resim Bekleyenler','POST Resim bekleyenler - Almanca.apkg','POST Gemini talimatı - Almanca.txt','POST Resim bekleyenler - İngilizce.apkg','POST Gemini talimatı - İngilizce.txt']);
const dir=[...F.values()].find(f=>f.name==='Resim Bekleyenler').id;assert([...F.values()].filter(f=>f.body).every(f=>f.parents[0]===dir));assert.match(await p.innerText('#lxGemOutInfo'),/İngilizce 5 · Almanca 3/);
// dosyanın içi: 5 not, hepsinde kutu etiketi ve boş Resim alanı
const inside=()=>p.evaluate(async b64=>{const u=Uint8Array.from(atob(b64),c=>c.charCodeAt(0)),r=await lxSlotRead(new File([u],'x.apkg'),'en',{});return r.notes.map(n=>[n.w,/lxslot_1_[0-9a-z]{6}/.test(n.tags),n.imgs.length])},[...F.values()].find(f=>/İngilizce/.test(f.name)).body.toString('base64'));
let n=await inside();assert.equal(n.length,5);assert(n.every(x=>x[1]&&x[2]===0),JSON.stringify(n));
// değişmedi → gönderilmez; resmi gelen kart düşer, aynı dosya güncellenir
log=[];assert.equal(await p.evaluate(()=>lxGemOut.send(false,true)),0);assert.deepEqual(log,[]);
await p.evaluate(async()=>{const cv=new OffscreenCanvas(8,8);cv.getContext('2d').fillRect(0,0,8,8);await putImgs([['r.png',await cv.convertToBlob()]]);const w=D.words['en:worda'];w.img='r.png';w.imgs=['r.png'];w.tags='kaynak::gemini';w.note.f[1]='<img src="r.png">';DV++});
assert.equal(await p.evaluate(()=>lxGemOut.send(false)),0,'6 saat dolmadan kendiliğinden bakmaz');assert.equal(await p.evaluate(()=>lxGemOut.send(false,true)),1);assert.deepEqual(log,['PATCH Resim bekleyenler - İngilizce.apkg']);n=await inside();assert.deepEqual(n.map(x=>x[0]).sort(),['wordb','wordc','wordd','worde']);
// ders açıkken çalışmaz
await p.evaluate(()=>{D.words['en:wordb'].ex='x';DV++;tab='lesson'});log=[];assert.equal(await p.evaluate(()=>lxGemOut.send(false,true)),null);assert.deepEqual(log,[]);
assert.deepEqual(er,[]);console.log('PASS gem-out-v812');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
