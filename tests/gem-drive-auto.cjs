// v785: Gemini paketleri Drive'daki "Yüklenecek…" klasörlerinden kendiliğinden alınır (sahte Drive). Yalnız okuma; işlenen paket bir daha işlenmez;
// yerleştirme kuralı elle yüklemeyle aynı (kendi cümlesiyle eşleşen resim kendi anlamına).
const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch(require('fs').existsSync('/usr/bin/google-chrome')?{executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']}:{});
const p=await(await b.newContext({viewport:{width:384,height:824},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const fs0=require('fs'),SQL0=require('path').join(__dirname,'../vendor/sql-asm.js');if(fs0.existsSync(SQL0))await p.route('**/sql.js/**/sql-asm.js',r=>r.fulfill({body:fs0.readFileSync(SQL0),contentType:'application/javascript'}));
await p.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>true}));/* bilgisayarın gerçek ağ durumu sonucu etkilemesin: Drive bu testte sahte */await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxGemDriveNow&&window.lxSlotAuto);
const r=await p.evaluate(async()=>{
 const png=async c=>{const cv=new OffscreenCanvas(8,8),x=cv.getContext('2d');x.fillStyle=c;x.fillRect(0,0,8,8);return await cv.convertToBlob({type:'image/png'})};
 await putImgs([['a.png',await png('#f00')],['b.png',await png('#0f0')],['g1.png',await png('#00f')]]);
 const base={l:'en',s:1,lv:2,deck:'D',addAt:Date.now()};
 D.words={'en:bank':{...base,w:'bank',tr:'banka / kıyı / para yatırmak',ex:'I go to the bank.',tags:'kaynak::gemini',imgs:['a.png','b.png'],img:'a.png',aiSenses:[{ex:'I go to the bank.'},{ex:'We sat on the river bank.'},{ex:'I bank my salary every month.'}]}};
 {noteOf(D.words['en:bank']);D.words['en:bank'].note={mid:'builtin',f:['bank','<div><img src="a.png"><img src="b.png"></div>','<b>1.</b> I go to the <b>bank</b>.<br><b>2.</b> We sat on the river <b>bank</b>.<br><b>3.</b> I <b>bank</b> my salary every month.','<b>1.</b> banka<br><b>2.</b> kıyı<br><b>3.</b> para yatırmak','','']}}
 DV++;const L=lxSlotList('en').list.map(x=>lxSlotBuild('en',x)),slot=L.find(([k])=>k==='en:bank@2')[1];
 const withImg=(w,names)=>{const n=noteOf(w),f=n.f.slice(),i=n.m.flds.indexOf('Resim');f[i]=names.map(x=>'<img src="'+x+'">').join('');return{...w,deck:'G',note:{mid:n.mid,f}}};
 const keep=D.words;D.words={x1:withImg(slot,['g1.png'])};let blob;try{blob=(await buildApkg('G',false,true,()=>{})).blob}finally{D.words=keep}
 // sahte Drive
 const calls=[];let md5='m1';const realFetch=window.fetch;
 window.fetch=async(u,o)=>{u=String(u);if(!u.startsWith('https://www.googleapis.com/drive/v3/'))return realFetch(u,o);calls.push((o&&o.method||'GET')+' '+decodeURIComponent(u.split('/drive/v3/')[1]).slice(0,60));
  const J=x=>new Response(JSON.stringify(x),{status:200,headers:{'content-type':'application/json'}});
  if(/alt=media/.test(u))return new Response(blob,{status:200});
  if(/mimeType/.test(decodeURIComponent(u)))return J({files:[{id:'F1',name:'Yüklenecek İngilizce Anki'},{id:'F2',name:'Eski Yüklenecek'}]});
  if(/'F1' in parents/.test(decodeURIComponent(u)))return J({files:[{id:'P1',name:'gemini 1.apkg',size:String(blob.size),modifiedTime:'2026-12-22T10:00:00Z',md5Checksum:md5},{id:'N1',name:'notlar.txt',size:'5'}]});
  return J({files:[{id:'X9',name:'yanlış klasör.apkg',size:'9',md5Checksum:'z'}]})};
 localStorage.setItem('lexora-gclient','test');localStorage.setItem('lexora-gemtok',JSON.stringify({tok:'T',exp:Date.now()+3600e3}));
 const before=(lxSlotInfo(D.words['en:bank'])[2]||{}).img||'';
 const t1=await lxGemDriveNow(),after=(lxSlotInfo(D.words['en:bank'])[2]||{}).img||'',seen1=JSON.parse(JSON.stringify(D.gemDrive.seen)),n1=calls.length;
 const t2=await lxGemDriveNow(),media2=calls.slice(n1).filter(c=>/alt=media/.test(c)).length;
 md5='m2';const t3=await lxGemDriveNow();
 // v810: düğmeye hiç basılmadan, yalnız kalıcı oturumla saatte bir çalışır; paket yarıda da kaydedilir; ders açıkken ekran yeniden çizilmez
 localStorage.removeItem('lexora-gemdrive-on');const n0=calls.length;D.gemDrive.last=Date.now()-61*60e3;lxGemDriveAuto();await new Promise(r=>setTimeout(r,300));const noPerm=calls.length-n0;
 localStorage.setItem('lexora-grt',JSON.stringify({rt:'r',cid:'test',scopes:['https://www.googleapis.com/auth/drive.readonly']}));D.gemDrive.last=Date.now()-61*60e3;lxGemDriveAuto();await new Promise(r=>setTimeout(r,600));const withPerm=calls.length-n0;lxGemDriveAuto();await new Promise(r=>setTimeout(r,200));const again=calls.length-n0-withPerm;
 go('bak');const box=document.querySelector('.lx-data-gem').innerText;
 return{noPerm,withPerm,again,box,before,after,t1,t2,t3,seen1,media2,log:D.gemDrive.log,methods:[...new Set(calls.map(c=>c.split(' ')[0]))],wrong:calls.some(c=>/X9/.test(c)),info:lxGemDriveInfo()}});
assert.strictEqual(r.before,'','3. anlamın resmi başta boş');assert(r.after,'3. anlamın resmi yerleşti: '+JSON.stringify(r.t1)+' '+r.log);
assert.strictEqual(r.t1.packs,1);assert.strictEqual(r.t1.imgs,1);assert(r.seen1.P1&&r.seen1.P1.g==='m1');
assert.strictEqual(r.t2.packs,0,'aynı paket ikinci kez işlenmez');assert.strictEqual(r.media2,0,'ikinci bakışta dosya indirilmez');
assert.strictEqual(r.t3.packs,1,'Drive’da değişen paket yeniden işlenir');assert.strictEqual(r.t3.imgs,0);
assert.deepStrictEqual(r.methods,['GET'],'Drive’a yalnız okuma isteği gider');assert(!r.wrong,'adı Yüklenecek ile başlamayan klasöre bakılmaz');
assert.strictEqual(r.noPerm,0);assert(r.withPerm>0,'kalıcı oturumla kendiliğinden');assert.strictEqual(r.again,0,'saatte bir');assert(/Bugün 1 paket/.test(r.box)&&/Son bakış/.test(r.box),r.box);assert(!errs.length,errs.join());assert(r.log.length<140,'özet kısa: '+r.log);console.log('OK gem-drive-auto',r.log);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
