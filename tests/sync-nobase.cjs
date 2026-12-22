// v781: no common sync history (first backup / lost baseline) must not ask conflict questions, and later runs must be incremental.
// Reuses the Drive + IndexedDB mock of sync-word-merge.cjs; no user data.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path'),root=path.join(__dirname,'..');
const sync=fs.readFileSync(path.join(root,'sync.js'),'utf8').replace('const KEEP_LOST=false;','const KEEP_LOST=true;'); // v784: eski kural (sor + kopya sakla) artık yalnız geri yükleme sonrası geçerli; burada o yol sınanır. Yeni varsayılan: sync-device-wins.cjs
const src=fs.readFileSync(path.join(__dirname,'sync-word-merge.cjs'),'utf8');
const copy=v=>structuredClone(v);
const a=src.indexOf('function fixture(){'),b=src.indexOf('function changeRemote');assert(a>0&&b>a,'fixture not found');
const fixture=eval('('+src.slice(a,b).trim()+')');
const N=300;
// Phone: N words. Drive: an OLDER copy of every word under no baseline, plus one Drive-only word.
function setup(mut){
 const f=fixture(),c=f.c,sh=k=>'w-'+c.syncDebug.shard(k),h=o=>c.syncDebug.h53(JSON.stringify(o));
 for(const k of Object.keys(c.D.words))delete c.D.words[k];for(const k of Object.keys(f.remote))delete f.remote[k];
 f.kv.delete('sync');
 const R={};
 for(let i=0;i<N;i++){const k='en:w'+i;c.D.words[k]={w:'w'+i,tr:'telefon '+i,amod:2000,sc:{reps:3,lr:2000}};(R[sh(k)]=R[sh(k)]||{})[k]={w:'w'+i,tr:'drive '+i,amod:1000,sc:{reps:1,lr:1000}}}
 const only='en:driveonly';(R[sh(only)]=R[sh(only)]||{})[only]={w:'driveonly',tr:'yalnız drive'};
 if(mut)mut(c.D.words,R,sh);
 for(const n in R)f.remote[n]={data:R[n],h:h(R[n])};
 f.kv.set('D',copy(c.D));
 let puts=[],gets=[];f.duringPut(n=>puts.push(n));f.duringText(id=>gets.push(id));
 return Object.assign(f,{only,sh,io:()=>{const r={puts,gets};puts=[];gets=[];return r}});
}
const run=(f,inter=true)=>f.c.testRun(()=>{},inter);
const same=f=>{for(const k in f.c.D.words)assert.deepEqual(copy(f.c.D.words[k]),f.remote[f.sh(k)].data[k],k)};
(async()=>{
 let f=setup(),r=await run(f),io=f.io();
 assert(r&&r.noBase===N,'all older Drive copies resolved without asking: '+JSON.stringify(r));
 assert.equal(Object.keys(f.kv.get('sync').wconf||{}).length,0);assert.equal(f.kv.has('syncConflictCopies'),false);
 for(let i=0;i<N;i++){const w=f.c.D.words['en:w'+i];assert.equal(w.tr,'telefon '+i);assert.equal(w.sc.reps,3)}
 assert.equal(f.c.D.words[f.only].tr,'yalnız drive');same(f);
 const kept=[...f.kv.keys()].filter(k=>String(k).startsWith('syncReplaced-')).flatMap(k=>f.kv.get(k).items);
 assert.equal(kept.length,N);assert(kept.every(x=>x[1]==='drive'&&x[2].tr.startsWith('drive ')));
 console.log('PASS: first backup over an older Drive copy — no conflict, no conflict copies, phone data on Drive, Drive-only word kept, replaced versions stored ('+io.puts.length+' uploads).');
 r=await run(f);io=f.io();assert.deepEqual(io.puts.filter(n=>n.startsWith('w-')),[]);assert.deepEqual(io.gets,[]);
 console.log('PASS: second run uploads and downloads no word shard.');
 const ed=['en:w3','en:w77','en:w201'];for(const k of ed){f.c.D.words[k].tr+=' (düzeltildi)';f.c.D.words[k].amod=3000}
 r=await run(f);io=f.io();const want=[...new Set(ed.map(f.sh))].sort();
 assert.deepEqual(io.puts.filter(n=>n.startsWith('w-')).sort(),want);assert.deepEqual(io.gets,[]);assert.equal(r.noBase,0);same(f);
 assert.equal(Object.keys(f.kv.get('sync').wconf||{}).length,0);assert.equal(f.kv.has('syncConflictCopies'),false);
 console.log('PASS: 3 words changed -> only '+want.length+' of 64 shards uploaded, nothing downloaded, no conflict asked.');
 r=await run(f);io=f.io();assert.deepEqual(io.puts.filter(n=>n.startsWith('w-')),[]);

 // Newer study on Drive + newer text on the phone are both kept; a record newer on Drive in every respect wins.
 f=setup((L,R,sh)=>{R[sh('en:w1')]['en:w1'].sc={reps:9,lr:5000};Object.assign(R[sh('en:w2')]['en:w2'],{amod:6000,sc:{reps:8,lr:6000}})});
 r=await run(f);let w=f.c.D.words['en:w1'];assert.equal(w.tr,'telefon 1');assert.equal(w.sc.reps,9);w=f.c.D.words['en:w2'];assert.equal(w.tr,'drive 2');assert.equal(w.sc.reps,8);same(f);
 const lost=[...f.kv.keys()].filter(k=>String(k).startsWith('syncReplaced-')).flatMap(k=>f.kv.get(k).items).filter(x=>x[0]==='en:w2');
 assert(lost.some(x=>x[1]==='cihaz'&&x[2].tr==='telefon 2'));
 console.log('PASS: newer Drive review merged with newer phone text; fully newer Drive record wins and the phone version is stored.');

 // No timestamps at all: a manual Yedekle keeps this phone, an automatic run does not guess.
 const bare=(L,R,sh)=>{L['en:w5']={w:'w5',tr:'telefon'};R[sh('en:w5')]['en:w5']={w:'w5',tr:'drive'}};
 f=setup(bare);await run(f);assert.equal(f.remote[f.sh('en:w5')].data['en:w5'].tr,'telefon');
 f=setup(bare);f.local.set('lexora-gauto','1');let auto;try{auto=await run(f,false)}catch(e){auto=e}
 if(auto&&auto.message){assert.match(auto.message,/Kelime çakışması/);assert.equal(f.remote[f.sh('en:w5')].data['en:w5'].tr,'drive');assert.equal(f.c.D.words['en:w5'].tr,'telefon');console.log('PASS: undated difference — manual backup keeps the phone, automatic run stops without changing either side.')}
 else{assert.equal(auto,undefined,'automatic run must not run or must stop');console.log('PASS: undated difference — manual backup keeps the phone (automatic run is off in this mock).')}

 // After a restore the old rule stays: ask.
 f=setup();f.local.set('lexora-restore-paused','1');f.allow(true);await assert.rejects(run(f),/Kelime çakışması/);assert.equal(f.remote[f.sh('en:w0')].data['en:w0'].tr,'drive 0');
 console.log('PASS: first merge after a restore still asks.');

 // Real two-device conflict (common history present) still stops.
 f=setup();await run(f);f.c.D.words['en:w9'].tr='yerel';const n=f.sh('en:w9');f.remote[n].data['en:w9'].tr='uzak';f.remote[n].h=f.c.syncDebug.h53(JSON.stringify(f.remote[n].data));
 await assert.rejects(run(f),/Kelime çakışması/);assert.equal(f.c.D.words['en:w9'].tr,'yerel');assert.equal(f.remote[n].data['en:w9'].tr,'uzak');
 // ...and "Tümünde bu cihazı koru" still applies after the phone record changed again (Drive copy unchanged).
 f.c.D.words['en:w9'].tr='yerel, yine düzeltildi';f.allow(true);f.c.$=()=>null;await f.c.syncUseDevice();
 assert.equal(f.remote[n].data['en:w9'].tr,'yerel, yine düzeltildi');assert.equal(Object.keys(f.kv.get('sync').wconf).length,0);assert.equal(f.kv.get('syncConflictCopies').length,1);
 f.io();await run(f);assert.deepEqual(f.io().puts.filter(x=>x.startsWith('w-')),[]);
 console.log('PASS: real two-device conflict still asks; the device choice survives a later phone edit and is not asked again.');
 console.log('OK sync-nobase');
})().catch(e=>{console.error('FAIL',e);process.exit(1)});
