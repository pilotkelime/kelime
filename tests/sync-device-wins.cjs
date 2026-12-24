// v784 (Pilot'un kararı): kelime çakışmasında soru yok, bu cihazdaki kayıt Drive'ın üzerine yazılır, yerini kaybeden sürüm saklanmaz.
// Ortak geçmiş olsun olmasın aynı. Sonraki çalıştırmada yalnız değişen parça gider. Geri yükleme sonrası ilk birleştirme eski kuralda kalır (sorar).
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path'),root=path.join(__dirname,'..');
const sync=fs.readFileSync(path.join(root,'sync.js'),'utf8');assert(sync.includes('const KEEP_LOST=false;'));
const src=fs.readFileSync(path.join(__dirname,'sync-word-merge.cjs'),'utf8');
const copy=v=>structuredClone(v);
const a=src.indexOf('function fixture(){'),b=src.indexOf('function changeRemote');assert(a>0&&b>a,'fixture not found');
const fixture=eval('('+src.slice(a,b).trim()+')');
const N=300;
function setup(mut){
 const f=fixture(),c=f.c,sh=k=>'w-'+c.syncDebug.shard(k),h=o=>c.syncDebug.h53(JSON.stringify(o));
 for(const k of Object.keys(c.D.words))delete c.D.words[k];for(const k of Object.keys(f.remote))delete f.remote[k];
 f.kv.delete('sync');const R={};
 for(let i=0;i<N;i++){const k='en:w'+i;c.D.words[k]={w:'w'+i,tr:'telefon '+i,amod:2000,sc:{reps:3,lr:2000}};(R[sh(k)]=R[sh(k)]||{})[k]={w:'w'+i,tr:'drive '+i,amod:i%2?1000:9000,sc:{reps:i%2?1:7,lr:i%2?1000:9000}}}
 const only='en:driveonly';(R[sh(only)]=R[sh(only)]||{})[only]={w:'driveonly',tr:'yalnız drive'};
 if(mut)mut(c.D.words,R,sh);
 for(const n in R)f.remote[n]={data:R[n],h:h(R[n])};
 f.kv.set('D',copy(c.D));
 let puts=[],gets=[];f.duringPut(n=>puts.push(n));f.duringText(id=>gets.push(id));
 return Object.assign(f,{only,sh,io:()=>{const r={puts,gets};puts=[];gets=[];return r}});
}
const run=(f,inter=true)=>f.c.testRun(()=>{},inter);
const noCopies=f=>{assert.equal(f.kv.has('syncConflictCopies'),false);assert.equal([...f.kv.keys()].filter(k=>String(k).startsWith('syncReplaced-')).length,0)};
(async()=>{
 let f=setup(),r=await run(f),io=f.io();
 for(let i=0;i<N;i++){const k='en:w'+i,w=f.c.D.words[k];assert.equal(w.tr,'telefon '+i);assert.equal(w.sc.reps,i%2?3:7,'v821: ilerleme en son çalışılan cihazdan');assert.deepEqual(copy(w),f.remote[f.sh(k)].data[k],k)}
 assert.equal(f.c.D.words[f.only].tr,'yalnız drive');assert.equal(Object.keys(f.kv.get('sync').wconf||{}).length,0);noCopies(f);
 console.log('PASS: Drive\'da eski VE yeni tarihli farklı kopyalar — soru yok, telefon Drive\'ın üzerine yazıldı, kopya saklanmadı.');
 r=await run(f);io=f.io();assert.deepEqual(io.puts.filter(n=>n.startsWith('w-')),[]);assert.deepEqual(io.gets,[]);
 console.log('PASS: ikinci çalıştırmada hiç kelime parçası gidip gelmedi.');
 const ed=['en:w3','en:w77','en:w201'];for(const k of ed){f.c.D.words[k].tr+=' (düzeltildi)';f.c.D.words[k].amod=3000}
 r=await run(f);io=f.io();assert.deepEqual(io.puts.filter(n=>/^wx?-/.test(n)).map(n=>n.slice(0,3)),['wx-'],'v902: değişen kelimeler tek küçük dosyada gider');noCopies(f);
 console.log('PASS: 3 kelime değişti -> yalnız değişiklik dosyası yüklendi.');
 // Ortak geçmiş varken iki taraf da değişti: yine telefon kazanır, soru yok, kopya yok.
 const k='en:w10',n=f.sh(k);f.c.D.words[k].tr='telefonda yeni';const R=copy(f.remote[n].data);R[k].tr='drive tarafında yeni';f.remote[n]={...f.remote[n],data:R,h:f.c.syncDebug.h53(JSON.stringify(R))};
 await run(f);assert.equal(f.c.D.words[k].tr,'telefonda yeni');{const DW=require('./drive-words.js'),eff=DW(Object.entries(f.remote).filter(([n])=>/^wx?-/.test(n)).map(([name,x])=>({...x,name,appProperties:x.props||x.appProperties||{}})))(DW.shardOf);assert.equal(eff[k].tr,'telefonda yeni')}noCopies(f);
 console.log('PASS: ortak geçmişli gerçek çakışma — telefon kazandı, soru ve kopya yok.');
 f=setup();f.local.set('lexora-restore-paused','1');f.allow(true);await assert.rejects(run(f),/Kelime çakışması/);assert.equal(f.remote[f.sh('en:w0')].data['en:w0'].tr,'drive 0');
 console.log('PASS: geri yükleme sonrası ilk birleştirme hâlâ soruyor.');
 console.log('OK sync-device-wins');
})().catch(e=>{console.error('FAIL',e);process.exit(1)});
