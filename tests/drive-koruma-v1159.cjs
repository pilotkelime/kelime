// v1159 (kılavuz E10): yeni / boş / verisi kaybolmuş cihaz Drive'daki kaydın üzerine yazamaz, silemez. Gerçek sync.js + sahte Drive; kullanıcı verisi yok.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path'),vm=require('node:vm'),root=path.join(__dirname,'..');
const sync=fs.readFileSync(path.join(root,'sync.js'),'utf8'),src=fs.readFileSync(path.join(__dirname,'sync-word-merge.cjs'),'utf8').replace('list=fakeList;','list=listAll=fakeList;').replace("'const KEEP_LOST=true;'","'const KEEP_LOST=false;'"),copy=v=>structuredClone(v);
const a=src.indexOf('function fixture(){'),b=src.indexOf('function changeRemote'),fixture=eval('('+src.slice(a,b).trim()+')');
const DW=require('./drive-words.js'),N=300,LAST='lexora-gsynclast',GN='lexora-gn';
const eff=f=>DW(Object.entries(f.remote).filter(([n])=>/^wx?-/.test(n)).map(([name,x])=>({...x,name,appProperties:x.props||x.appProperties||{h:x.h}})))(DW.shardOf);
const run=(f,i=true)=>f.c.testRun(()=>{},i),clear=o=>{for(const k of Object.keys(o))delete o[k]};
// Drive: 300 kelime, 40 ders, 3 kurs, ayar, tekrar geçmişi
function drive(){const f=fixture(),c=f.c,h=o=>c.syncDebug.h53(JSON.stringify(o)),sh=k=>'w-'+c.syncDebug.shard(k),R={};
 clear(c.D.words);clear(f.remote);f.kv.delete('sync');for(const k of [LAST,GN,'lexora-gsync'])f.local.delete(k);
 for(let i=0;i<N;i++){const k='en:w'+i;(R[sh(k)]=R[sh(k)]||{})[k]={w:'w'+i,tr:'iyi anlam '+i,s:1,lv:3,amod:1000,sc:{reps:5,lr:1000}}}
 for(const n in R)f.remote[n]={data:R[n],h:h(R[n])};
 const rest={courses:[{id:'c1',l:'en',n:'A'},{id:'c2',l:'de',n:'B'},{id:'c3',l:'en',n:'C'}],hatalar:{en:[{id:'1'}]},gone:['eski'],goal:50,readerPrefs:{fs:30},langs:['en','de'],playlists:{en:{lists:[{ids:['L1']}]}}};f.remote.rest={data:rest,h:h(rest)};
 for(let i=0;i<40;i++){const t={id:'L'+i,l:'en',n:'Ders '+i,t:'Metin '+i,c:'c1',mt:1000,pg:5};f.remote['L-L'+i]={data:t,h:h(t)}}
 const rl=Array.from({length:100},(_,i)=>({t:i+1,k:'en:w'+i,ty:0}));f.remote.revlog={data:rl,h:'100-100'};
 return Object.assign(f,{sh,h,rest0:copy(rest)})}
function intact(f,m){const w=eff(f);for(let i=0;i<N;i++)assert.equal((w['en:w'+i]||{}).tr,'iyi anlam '+i,m+': kelime '+i);assert.equal(w['en:w7'].lv,3);
 const r=f.remote.rest.data;for(const k of ['goal','langs','readerPrefs','gone'])assert.deepEqual(r[k],f.rest0[k],m+': '+k);assert(['c1','c2','c3'].every(id=>r.courses.some(c=>c.id===id)),m+': kurslar');assert(r.hatalar&&r.playlists,m+': hatalar');
 for(let i=0;i<40;i++)assert.equal(f.remote['L-L'+i].data.t,'Metin '+i,m+': ders');assert(f.remote.revlog.data.length>=100,m+': tekrar')}
(async()=>{let f,d;
 // 1) Bugünkü gerçek durum: hiç eşitlenmemiş cihazda 13 boş kelime, 3 ders, kendi varsayılan ayarları var
 f=drive();d=f.c.D;for(let i=0;i<13;i++)d.words['en:w'+i]={w:'w'+i,s:1,lv:1,amod:9e12,stAt:9e12,addAt:1};d.words['en:yeni']={w:'yeni',tr:'yeni kelime'};
 d.texts.push({id:'x1',l:'en',t:'deneme',c:'cx'},{id:'x2',l:'de',t:'deneme',c:'cx'},{id:'L3',l:'en',n:'boş',t:'BOZUK',c:'cx',mt:9e12});Object.assign(d,{courses:[{id:'cx',l:'en',n:'Derslerim',mt:9e12}],goal:5,langs:['en'],readerPrefs:{fs:12},gone:['c1','L5'],hatalar:{en:[]},playlists:{}});
 assert.equal(f.c.lxDrvOk(),false,'ilk eşitleme bitmeden depoya / yedeğe yazamaz');await run(f);intact(f,'yeni cihaz');
 assert.equal(Object.keys(d.words).length,N+1);assert.equal(d.words['en:w3'].tr,'iyi anlam 3');assert.equal(eff(f)['en:yeni'].tr,'yeni kelime','Drive\'da olmayan eklenir');assert.equal(d.readerPrefs.fs,12,'görünüm cihaza özel kalır');assert.equal(d.goal,50);assert.equal(d.texts.find(t=>t.id==='L3').t,'Metin 3');
 assert.equal(f.c.lxDrvOk(),true);assert.equal(+f.local.get(GN),N+1);await run(f);intact(f,'ikinci eşitleme');console.log('PASS yeni cihaz: Drive aynen kaldı, cihaz Drive\'daki hâle geldi');
 // 2) Bomboş cihaz
 f=drive();await run(f);intact(f,'boş cihaz');assert.equal(Object.keys(f.c.D.words).length,N);console.log('PASS boş cihaz');
 // 3) Eşitlenmiş cihazın bütün verisi silinmeden kayboldu, eşitleme kaydı duruyor
 f.c.D.words={};for(const k of ['courses','hatalar','playlists','goal'])delete f.c.D[k];f.c.D.revlog=[];f.c.D.texts=[];assert.equal(f.c.lxDrvOk(),false,'verisi kaybolmuş cihaz yazamaz');
 await run(f);intact(f,'verisi kaybolan cihaz');assert.equal(Object.keys(f.c.D.words).length,N);assert.equal(f.c.D.courses.length,3);assert.equal(f.c.D.revlog.length,100);console.log('PASS kayıp veri silme sayılmadı, Drive\'dan geri geldi');
 // 4) Yarısı kayboldu
 for(let i=0;i<150;i++)delete f.c.D.words['en:w'+i];await run(f);intact(f,'yarısı kayıp');assert.equal(Object.keys(f.c.D.words).length,N);
 // 5) Yalnız kurs listesi / tekrar geçmişi boşaldı
 f.c.D.courses=[];f.c.D.revlog=[];await run(f);intact(f,'kurs boş');assert.equal(f.c.D.courses.length,3);console.log('PASS yarım kayıp, boş kurs listesi, boş tekrar geçmişi');
 // 6) Bilerek silme çalışmaya devam eder (tek tek ve çöp kutulu toplu)
 delete f.c.D.words['en:w1'];await run(f);assert.equal(eff(f)['en:w1'],undefined,'tek silme gider');
 const T={};for(let i=100;i<200;i++){T['en:w'+i]=f.c.D.words['en:w'+i];delete f.c.D.words['en:w'+i]}f.c.D.trash=[{id:'z',at:Date.now(),kind:'word',words:T}];await run(f);const w=eff(f);assert.equal(w['en:w150'],undefined,'toplu silme gider');assert.equal(w['en:w250'].tr,'iyi anlam 250');assert.equal(Object.keys(f.c.D.words).length,N-101);console.log('PASS bilerek silme çalışıyor');
 // 7) Eşitlenmiş cihazın düzeltmesi eskisi gibi Drive'a gider
 f.c.D.words['en:w250'].tr='düzelttim';f.c.D.words['en:w250'].amod=5000;await run(f);assert.equal(eff(f)['en:w250'].tr,'düzelttim');console.log('PASS olağan düzeltme gidiyor');
 // 8) Başka Google hesabı: onaysız hiçbir şey yazılmaz
 f=drive();const s=sync.replace('const getText=','let getText=').replace('window.syncDebug={','window.setMe=v=>{lastMe=v};list=listAll=fakeList;put=fakePut;getText=fakeText;setMsg=()=>{};window.testRun=run;window.syncDebug={');vm.runInContext(s,f.c);
 f.c.setMe('ben');await run(f);const once=JSON.stringify(f.remote);f.c.setMe('baskasi');f.c.D.words['en:w2'].tr='karisan';f.allow(false);await assert.rejects(run(f),/başka bir Google hesabı/);await assert.rejects((f.local.set('lexora-gauto','1'),run(f,false)),/başka bir Google hesabı/);assert.equal(JSON.stringify(f.remote),once);console.log('PASS başka hesaba karışmadı');
 // 9) Drive'a yazan bütün öteki yollar aynı kapıdan geçer
 const g=fs.readFileSync(path.join(root,'gemdrive.js'),'utf8');for(const n of ['async function outPut(','async function sendOut(','async function sendText(','window.lxDepoPush=','window.lxAnaPush='])assert(g.slice(g.indexOf(n),g.indexOf(n)+260).includes('lxDrvOk()'),n);assert(/qFile\(t\);.{0,260}lexora-gsynclast/.test(g));
 console.log('OK drive-koruma-v1159')})().catch(e=>{console.error('FAIL',e);process.exit(1)});
