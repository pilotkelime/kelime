// v1056 (Pilot 27.12) — İki cihaz da çalışmışsa günlük istatistik TOPLANARAK birleşir; hiçbir gün, süre, coin kaybolmaz; aynı eşitleme iki kez çalışınca iki kez toplanmaz. Eşitleme sürerken işleyen süre korunur.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const sync=fs.readFileSync(path.join(__dirname,'..','sync.js'),'utf8');const src=fs.readFileSync(path.join(__dirname,'sync-word-merge.cjs'),'utf8');
const copy=v=>JSON.parse(JSON.stringify(v));const a=src.indexOf('function fixture(){'),b=src.indexOf('function changeRemote');const vm=require('node:vm'),root=path.join(__dirname,'..');const fixture=eval('('+src.slice(a,b).trim()+')');
(async()=>{const f=fixture(),c=f.c,h=o=>c.syncDebug.h53(JSON.stringify(o)),run=()=>c.testRun(()=>{},true);
 c.D.log={'2026-12-25':{lt_de:600,rd_de:100},'2026-12-26':{lt_de:300}};c.D.wcst={'de:haus':5,'de:hund':2};f.kv.set('D',copy(c.D));await run();
 assert(f.remote.rest,'rest yok');const setR=fn=>{const d=copy(f.remote.rest.data);fn(d);f.remote.rest={...f.remote.rest,data:d,h:h(d)}};
 // öbür cihaz: 26'sında +200 sn, 27'sinde yeni gün; bu cihaz: 26'sında +50 sn, 27'sinde okuma, 24'ü eksik kalmış gün
 setR(d=>{d.log['2026-12-26'].lt_de=500;d.log['2026-12-27']={lt_de:120,kn_de:4};d.wcst['de:hund']=5;d.wcst['de:katze']=1});
 c.D.log['2026-12-26'].lt_de=350;c.D.log['2026-12-27']={rd_de:40,lt_de:30,kn_de:2};c.D.wcst['de:haus']=5;c.D.wcst['de:maus']=3;
 await run();const want={'2026-12-25':{lt_de:600,rd_de:100},'2026-12-26':{lt_de:550},'2026-12-27':{rd_de:40,lt_de:150,kn_de:6}};
 assert.deepEqual(copy(c.D.log),want);assert.deepEqual(copy(f.remote.rest.data.log),want);assert.deepEqual(copy(c.D.wcst),{'de:haus':5,'de:hund':5,'de:katze':1,'de:maus':3});
 await run();await run();assert.deepEqual(copy(c.D.log),want,'tekrar toplanmaz');
 // yalnız öbür cihaz değişti
 setR(d=>{d.log['2026-12-27'].lt_de+=10});await run();assert.equal(c.D.log['2026-12-27'].lt_de,160);
 // eşitleme sürerken bu cihazda süre işledi
 setR(d=>{d.log['2026-12-27'].rd_de+=5});let once=true;f.duringPut(()=>{if(once){once=false;c.D.log['2026-12-27'].lt_de+=5}});c.D.log['2026-12-27'].lt_de+=1;await run();f.duringPut(()=>{});assert.equal(c.D.log['2026-12-27'].rd_de,45);assert(c.D.log['2026-12-27'].lt_de>=161,JSON.stringify(c.D.log));await run();assert.equal(c.D.log['2026-12-27'].lt_de,f.remote.rest.data.log['2026-12-27'].lt_de);assert.equal(c.D.log['2026-12-27'].lt_de,166);
 console.log('PASS istatistik-esitleme-v1056')})().catch(e=>{console.error('FAIL',e);process.exit(1)});
