// v808: başka cihazın (ya da eski bir kaydın) görünüm ayarı bu cihazdaki ayarı değiştirmez; yeni cihaz ilk kez alır; iki cihaz birbirini boşuna yükletmez.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'sync-word-merge.cjs'),'utf8'),root=path.join(__dirname,'..');const copy=v=>structuredClone(v);
const sync=fs.readFileSync(path.join(root,'sync.js'),'utf8'),a=src.indexOf('function fixture(){'),b=src.indexOf('function changeRemote');const fixture=eval('('+src.slice(a,b).trim()+')');
(async()=>{const f=fixture(),run=()=>f.c.testRun(()=>{},true);let puts=[];f.duringPut(n=>puts.push(n));const h=o=>f.c.syncDebug.h53(JSON.stringify(o));
 const mine={appearance:{dict:{size:17,tr:14}}};f.c.D.readerPrefs=copy(mine);f.c.D.goal=5;await run();assert.deepEqual(copy(f.remote.rest.data.readerPrefs),mine);
 const other={appearance:{dict:{size:26,tr:24}}};const R=copy(f.remote.rest.data);R.readerPrefs=other;R.goal=9;f.remote.rest={data:R,h:h(R)};puts=[];await run();
 assert.deepEqual(copy(f.c.D.readerPrefs),mine,'görünüm yerinde');assert.equal(f.c.D.goal,9,'öbür ayarlar gelir');assert.deepEqual(puts,[]);await run();assert.deepEqual(puts,[],'boşuna yükleme yok');assert.deepEqual(copy(f.c.D.readerPrefs),mine);
 const next={appearance:{dict:{size:20,tr:15}}};f.c.D.readerPrefs=copy(next);await run();assert.deepEqual(copy(f.remote.rest.data.readerPrefs),next);assert.deepEqual(copy(f.c.D.readerPrefs),next);
 // yeni cihaz
 delete f.c.D.readerPrefs;f.kv.delete('sync');await run();assert.deepEqual(copy(f.c.D.readerPrefs),next);
 assert.match(fs.readFileSync(path.join(root,'index.html'),'utf8'),/html\{-webkit-text-size-adjust:100%/);console.log('PASS look-stays-v808')})().catch(e=>{console.error(e);process.exit(1)});
