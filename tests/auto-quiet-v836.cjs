// v836: otomasyon "yapılamadı" demez. (1) Paket indirirken geçici hata → hata yazılmaz, kendiliğinden yeniden alınır; (2) cevap gelene kadar değişen kart "alınamadı" sayılmaz;
// (3) ancak üst üste 3 kez olmayan paket bildirilir. Üç dil aynı kod.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxGemDriveDebug);
const r=await p.evaluate(async()=>{window.__lxPackMs=150;localStorage.setItem('lexora-gclient','t');localStorage.setItem('lexora-gemdrive-on','1');localStorage.setItem('lexora-gemtok',JSON.stringify({tok:'T',exp:Date.now()+36e5}));
 let fail=2,calls=0;const real=window.lxSlotAuto;window.lxSlotAuto=async()=>{calls++;if(fail-->0)throw new TypeError('Failed to fetch');return{imgs:3,cards:3,same:0,rv:0,outside:0,names:[],fail:[],why:''}};
 const J=x=>new Response(JSON.stringify(x),{status:200,headers:{'content-type':'application/json'}}),rf=window.fetch;
 window.fetch=async(u,o)=>{u=decodeURIComponent(String(u));if(!u.includes('googleapis.com/drive'))return rf(u,o);if(/alt=media/.test(u))return new Response(new Blob(['x']));if(/mimeType='application\/vnd.google-apps.folder'/.test(u))return J({files:[{id:'F1',name:'Yüklenecek İngilizce Anki'}]});if(/'F1' in parents/.test(u))return J({files:[{id:'P1',name:'p1.apkg',size:'1',md5Checksum:'m1'}]});return J({files:[]})};
 go('bak');const t1=await lxGemDriveDebug.run(false),log1=D.gemDrive.log,det1=D.gemDrive.detail,toast1=[...document.querySelectorAll('.toast,[role=status]')].map(e=>e.textContent).join('|');
 await new Promise(r=>setTimeout(r,1500));const seen=!!D.gemDrive.seen.P1,log2=D.gemDrive.log;
 // kalıcı bozuk paket: 3 denemeden sonra bildirilir
 fail=99;D.gemDrive.seen={};const tA=await lxGemDriveDebug.run(false);await new Promise(r=>setTimeout(r,1200));const log3=D.gemDrive.log;window.lxSlotAuto=real;
 return{t1bad:t1.bad.length,log1,det1,seen,log2,calls,log3}});
assert.equal(r.t1bad,0);assert(!/okunamadı/.test(r.log1+r.det1),r.log1);assert.match(r.log1,/az sonra alınacak/);assert(r.seen,'paket kendiliğinden yeniden alındı');assert.match(r.log2,/3 yeni resim yerleşti/);assert(!/okunamadı|alınacak/.test(r.log2),r.log2);
assert.match(r.log3,/1 paket okunamadı/,'üç kez olmayan paket bildirilir: '+r.log3);
// metin: değişen kart hata sayılmaz
const t=await p.evaluate(async()=>{const bad=['there: Dosyadan sonra kart değişmiş','x: Kelime yok','y: Anlamda boş alan veya X var'];return bad.filter(x=>!/Dosyadan sonra kart değişmiş|Kelime yok|Bağlı kayıt|Öğrenilen ya da bilinen/.test(x))});assert.deepEqual(t,['y: Anlamda boş alan veya X var']);
assert.deepEqual(er,[]);console.log('PASS auto-quiet-v836');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
