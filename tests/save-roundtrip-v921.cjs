// v921: KAYIT GİDİŞ-DÖNÜŞÜ. Diskteki veri her zaman bellektekiyle AYNI kalır.
// Rastgele değişiklikler (düzenleme, ekleme, silme, ders değişikliği) → kayıt → sayfayı yeniden aç → bellekteki son hâl ile kelimesi kelimesine karşılaştır.
// Ayrıca: başka bir yazardan (geri yükleme yolu) sonra ve sayfa gizliyken de doğru; kayıt sürerken çağrılan flush() GERÇEKTEN bitince döner
// (eskiden hemen dönüyordu; ardından sayfa yenilenirse son değişiklik yazılmadan kalabiliyordu). SEED ve ROUNDS ortam değişkeniyle değişir.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
const SEED=+(process.env.SEED||7),ROUNDS=+(process.env.ROUNDS||40);
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
const cx=await b.newContext({viewport:{width:384,height:824},serviceWorkers:'block'}),p=await cx.newPage(),er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
const boot=async()=>{await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted,null,{timeout:30000});await p.waitForTimeout(300)};
await boot();
// 6.000 kelime (9 parça) + 130 ders (4 parça)
await p.evaluate(async()=>{D.words={};D.texts=[];D.courses=[{id:'c',l:'en',n:'K'}];for(let i=0;i<6000;i++)D.words['en:w'+i]={w:'w'+i,l:'en',s:1,lv:1+i%4,tr:'anlam '+i+' ğüşiöç',ex:'Cümle '+i+'.',sc:{t:2,due:i,ivl:1,fac:2500,reps:1}};for(let i=0;i<130;i++)D.texts.push({id:'t'+i,l:'en',c:'c',n:'Ders '+i,t:'Alfa beta gamma '+i+'.'});DV++;save();await flush()});
const snap=()=>p.evaluate(()=>JSON.stringify([D.words,D.texts.map(t=>({...t,ua:0,coverTry:0}))]));
const disk=async()=>{await boot();return snap()};
// kısa fark özeti (dev çıktı yerine): ilk farklı kelime/ders
const same=(a,b,msg)=>{if(a===b)return;const[A,T]=JSON.parse(a),[B,U]=JSON.parse(b),ka=Object.keys(A),kb=Object.keys(B),d=[];if(ka.length!==kb.length)d.push('kelime sayısı '+ka.length+' ≠ '+kb.length);if(ka.join()!==kb.join()&&ka.length===kb.length)d.push('anahtar sırası farklı');for(const k of new Set([...ka,...kb])){if(JSON.stringify(A[k])!==JSON.stringify(B[k])){d.push(k+': '+JSON.stringify(A[k])+' ≠ '+JSON.stringify(B[k]));if(d.length>4)break}}if(T.length!==U.length)d.push('ders sayısı '+T.length+' ≠ '+U.length);for(let i=0;i<Math.max(T.length,U.length)&&d.length<8;i++)if(JSON.stringify(T[i])!==JSON.stringify(U[i]))d.push('ders '+i+': '+JSON.stringify(T[i]).slice(0,160)+' ≠ '+JSON.stringify(U[i]).slice(0,160));assert.fail(msg+' → '+d.join(' | ').slice(0,1500))};
let s=SEED;const R=n=>{s=(s*1103515245+12345)&0x7fffffff;return s%n};
// 1) ilk kayıt tam, özetler kuruldu
same(await disk(),await snap(),'ilk kayıt');
await p.evaluate(async()=>{save();await flush()});
// 2) tek kelime değişikliği
await p.evaluate(async()=>{save();await flush()});
await p.evaluate(async()=>{D.words['en:w3000'].lv=4;D.words['en:w3000'].tr='değişti';save();await flush()});
// 3) değişiklik yokken kayıt
await p.evaluate(async()=>{save();await flush()});
// 4) rastgele turlar
for(let r=0;r<ROUNDS;r++){const ops=[];for(let j=0,n=1+R(4);j<n;j++){const k=R(10);ops.push(k<5?['edit',R(6000)]:k<7?['add',1e6+r*10+j]:k<8?['del',R(6000)]:k<9?['text',R(130)]:['addtext',r*10+j])}
 await p.evaluate(async ops=>{for(const [o,i] of ops){if(o==='edit'){const w=D.words['en:w'+i];if(w){w.lv=1+(w.lv||0)%4;w.sc.due+=7;w.note='n'+Math.random()}}else if(o==='add')D.words['en:x'+i]={w:'x'+i,l:'en',s:1,lv:1,tr:'yeni '+i,sc:{t:2,due:i,ivl:1,fac:2500,reps:1}};else if(o==='del')delete D.words['en:w'+i];else if(o==='text'){const t=D.texts[i%D.texts.length];t.pg=(t.pg||0)+1}else D.texts.push({id:'n'+i,l:'en',c:'c',n:'Yeni '+i,t:'Delta '+i+'.'})}save();await flush()},ops);
 if(r%8===7||r===ROUNDS-1){const mem=await snap();same(await disk(),mem,'tur '+r+': disk = bellek');await p.evaluate(async()=>{save();await flush()})}}
// 5) başka yazar araya girerse (restoreKv yolu) sonraki kayıt yine doğru
await p.evaluate(async()=>{save();await flush()});
await p.evaluate(async()=>{await restoreKv(s=>{s.put({at:1},'autosnap-test')});D.words['en:w1'].tr='yazar sonrası';save();await flush()});
{const mem=await snap();same(await disk(),mem,'yazar sonrası disk = bellek')}
// 6) sayfa gizliyken (tek seferlik büyük kayıt) de doğru, ardından normal kayıt da
await p.evaluate(async()=>{save();await flush();Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>'hidden'});D.words['en:w10'].tr='gizli 1';save();await flush()});
{const mem=await snap();same(await disk(),mem,'gizli kayıt disk = bellek')}
await p.evaluate(async()=>{Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>'hidden'});D.words['en:w11'].tr='gizli 2';save();await flush()});
{const mem=await snap();same(await disk(),mem,'gizli tam kayıt disk = bellek')}
// 7) kayıt sürerken ikinci değişiklik: ikinci flush() bitince ikisi de diskte
await p.evaluate(async()=>{save();await flush();D.words['en:w20'].tr='bir';save();const a=flush();D.words['en:w5900'].tr='iki';save();const b=flush();await b});
{const mem=await snap();same(await disk(),mem,'eşzamanlı kayıt disk = bellek');assert.deepEqual(await p.evaluate(()=>[D.words['en:w20'].tr,D.words['en:w5900'].tr]),['bir','iki'])}
assert.deepEqual(er,[]);console.log('PASS save-roundtrip-v921 (seed '+SEED+', '+ROUNDS+' tur)');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
