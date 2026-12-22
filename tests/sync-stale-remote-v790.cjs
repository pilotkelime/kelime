// v790: Drive'daki kayıt bu cihazdakinden ESKİ bir düzenlemeye aitse (amod küçük, içerik farklı) bu cihazdaki düzeltilmiş kartın üzerine yazılmaz;
// yeni ya da aynı tarihli Drive değişikliği eskisi gibi alınır.
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'sync-word-merge.cjs'),'utf8');
const vm=require('node:vm'),root=path.join(__dirname,'..'),sync=fs.readFileSync(path.join(root,'sync.js'),'utf8');
const copy=v=>structuredClone(v);
const a=src.indexOf('function fixture(){'),b=src.indexOf('function changeRemote');const fixture=eval('('+src.slice(a,b).trim()+')');
(async()=>{
 const f=fixture(),c=f.c,sh=k=>'w-'+c.syncDebug.shard(k),h=o=>c.syncDebug.h53(JSON.stringify(o));
 for(const k of Object.keys(c.D.words))delete c.D.words[k];for(const k of Object.keys(f.remote))delete f.remote[k];f.kv.delete('sync');
 const fixed=k=>({w:k.slice(3),tr:'aşı',en:'vaccination',ex:'Der Arzt gibt Bonbons.',extr:'Doktor şeker veriyor.',hint:'impfen',pos:'Noun',amod:5000,cfx:1,s:1,lv:1});
 const K=['de:impfung','de:schrecken','de:wieviel','de:neuer'];for(const k of K)c.D.words[k]=fixed(k);
 f.kv.set('D',copy(c.D));
 const run=()=>c.testRun(()=>{},true);
 await run();// ilk yedek: Drive = düzeltilmiş
 for(const k of K)assert.equal(f.remote[sh(k)].data[k].extr,'Doktor şeker veriyor.');
 // başka bir cihaz eski veriyi Drive'a yazdı (amod yok / küçük), bir karta ise gerçekten daha yeni bir düzenleme yazdı
 const put=(k,w)=>{const n=sh(k),R=copy(f.remote[n].data);R[k]=w;f.remote[n]={...f.remote[n],data:R,h:h(R)}};
 put('de:impfung',{w:'impfung',tr:'aşı',en:'vaccination',ex:'Der Arzt gibt Bonbons.',tags:'LingQ',s:1,lv:1});
 put('de:schrecken',{w:'schrecken',tr:'korku',ex:'Schnecken erschrecken.',amod:1000,s:1,lv:2,sc:{reps:2,lr:9000}});
 put('de:neuer',{...fixed('de:neuer'),tr:'Drive\'da yeni düzeltme',amod:9000});
 put('de:wieviel',{...fixed('de:wieviel'),lv:3});// içerik aynı, yalnız çalışma durumu değişti
 const r=await run();
 assert.equal(c.D.words['de:impfung'].extr,'Doktor şeker veriyor.','eski Drive kaydı düzeltilmiş kartı ezdi');
 assert.equal(c.D.words['de:impfung'].hint,'impfen');
 assert.equal(c.D.words['de:schrecken'].extr,'Doktor şeker veriyor.');
 assert.equal(c.D.words['de:neuer'].tr,'Drive\'da yeni düzeltme','yeni tarihli Drive düzeltmesi alınmalı');
 assert.equal(c.D.words['de:wieviel'].lv,3,'içerik aynıyken Drive\'daki çalışma durumu alınmalı');
 assert.equal(r.stale,2);
 // Drive de düzeldi
 assert.equal(f.remote[sh('de:impfung')].data['de:impfung'].extr,'Doktor şeker veriyor.');
 assert.equal(f.remote[sh('de:schrecken')].data['de:schrecken'].extr,'Doktor şeker veriyor.');
 const r2=await run();assert.equal(r2.stale,0);
 console.log('OK sync-stale-remote-v790')
})().catch(e=>{console.error('FAIL',e);process.exit(1)});
