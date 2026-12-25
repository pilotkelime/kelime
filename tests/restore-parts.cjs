// Real ZIP archives with a transaction-aware mock of IndexedDB; no personal data.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path'),JSZip=require(path.join(__dirname,'../vendor/jszip.min.js'));
const src=fs.readFileSync(path.join(__dirname,'../restore-parts.js'),'utf8');
const cp=v=>structuredClone(v);
function makeDB(names){const stores=new Map(names.map(n=>[n,new Map()]));return {stores,transaction(ns){
 ns=Array.isArray(ns)?ns:[ns];const shadow=new Map(ns.map(n=>[n,new Map(stores.get(n))]));let aborted=false;
 const t={error:null,abort(){aborted=true},objectStore(n){const s=shadow.get(n);return {get(k){const r={};queueMicrotask(()=>{r.result=cp(s.get(k));r.onsuccess?.()});return r},add(v,k){if(s.has(k)){aborted=true;t.error=Object.assign(Error('duplicate'),{name:'ConstraintError'});return} s.set(k,cp(v))},put(v,k){s.set(k,cp(v))},clear(){s.clear()}}}};
 setImmediate(()=>{if(aborted){t.onabort?.();return}for(const [n,s] of shadow)stores.set(n,s);t.oncomplete?.()});return t
}}}
function fixture(shared=makeDB(['meta','parts','keys'])){
 const img=makeDB(['i']),messages=[],out={restores:0,failAt:null,adds:0},ui={bm:{textContent:''},restoreStage:{textContent:'',innerHTML:''}};
 // Node JSZip needs a byte array; browser JSZip directly accepts Blob/File.
 const c={window:null,navigator:{},document:{getElementById:k=>ui[k]},Blob,Uint8Array,confirm:()=>true,indexedDB:{open(){const r={};queueMicrotask(()=>{r.result=shared;r.onsuccess()});return r}},JSZip:{loadAsync:async(b,o)=>{const z=await JSZip.loadAsync(b instanceof Blob?Buffer.from(await b.arrayBuffer()):b,o);for(const f of Object.values(z.files)){const a=f.async.bind(f);f.async=type=>type==='blob'?a('uint8array').then(x=>new Blob([x])):a(type)}return z}},
 idb:async()=>img,mem:{},urls:{},dataUrls:{},safeRestore:async(next,images,prep)=>{out.restores++;await prep();out.data=next},restoreImageGet:async k=>img.stores.get('i').get(k),go(){},toast:t=>messages.push(t)};
 c.window=c;vm.createContext(c);vm.runInContext(src,c);return {c,api:c.restorePartsDebug,stage:shared,img,ui,messages,out};
}
async function make(part,total,opts={}){
 const name=opts.name||'kelime-yedek-2026-12-16_14-00'+(total>1?'-parca'+part+'of'+total:'')+'.zip';
 const z=new JSZip();if(opts.id)z.file('lexora-part.json',JSON.stringify({app:'kelime-atolyesi',v:1,id:opts.id,part:opts.manifestPart||part,total}));
 if(part===1||opts.extraData)z.file('veri.json',JSON.stringify({app:'kelime-atolyesi',v:2,at:1797426000000,parts:opts.dataTotal||total,data:{words:{'en:test':{w:'test'}},texts:[]}}));
 z.file('resimler/'+encodeURIComponent(opts.key||'img'+part+'.jpg'),opts.contents||'image-'+part);const blob=new Blob([await z.generateAsync({type:'uint8array',compression:'STORE'})]);Object.defineProperty(blob,'name',{value:name});return blob;
}
async function add(f,file){const info=await f.api.inspect(file,file.name);await f.api.stagePut(file,info)}
(async()=>{
 let f=fixture(),files=await Promise.all(Array.from({length:94},(_,i)=>make(i+1,94)));
 for(const p of files.slice(0,47))await add(f,p);
 assert.equal((await f.api.read('meta','current')).received.length,47);
 await f.c.restoreParts.apply();assert.equal(f.out.restores,0);
 // Reopen a new application instance, keeping only the persistent staging DB.
 f=fixture(f.stage);let m=await f.api.read('meta','current');assert.equal(m.received.length,47);assert.equal(f.api.missing(m).length,47);
 await assert.rejects(add(f,files[0]),/zaten hazır/);
 await assert.rejects(add(f,await make(48,94,{name:'kelime-yedek-2026-12-16_14-01-parca48of94.zip'})),/başka bir yedek/);
 await assert.rejects(add(f,await make(48,94,{key:'img1.jpg'})),/Aynı resim/);
 assert.equal((await f.api.read('meta','current')).received.length,47);
 for(const p of files.slice(47))await add(f,p);
 m=await f.api.read('meta','current');assert.equal(m.received.length,94);assert.equal(m.imageCount,94);assert.equal(f.api.missing(m).length,0);
 console.log('PASS: 94 real legacy ZIP parts, progress 47/94 across reload, missing part prevention, duplicates and mixed groups rejected.');
 // Existing same-key different image: preflight rejects, does not begin data restore.
 f.img.stores.get('i').set('img20.jpg',new Blob(['different']));
 await f.c.restoreParts.apply();assert.equal(f.out.restores,0);assert.match(f.ui.bm.textContent,/üzerine yazılmadı/);assert.equal(await f.img.stores.get('i').get('img20.jpg').text(),'different');assert.equal((await f.api.read('meta','current')).received.length,94);
 console.log('PASS: conflicting existing image is preserved; all staged ZIPs remain.');
 f.img.stores.get('i').set('img20.jpg',new Blob(['image-20']));
 // Simulate a failed import after several successful image transactions, then resume.
 const original=f.c.idb;let count=0;f.c.idb=async()=>{if(++count===10)throw Error('mock quota failure');return original()};
 await f.c.restoreParts.apply();assert.equal(f.out.restores,1);assert(!f.out.data);assert.equal((await f.api.read('meta','current')).received.length,94);
 f.c.idb=original;await f.c.restoreParts.apply();assert.equal(f.out.restores,2);assert(f.out.data.words['en:test']);assert.equal(f.img.stores.get('i').size,94);assert.equal(await f.api.read('meta','current'),undefined);
 console.log('PASS: interrupted image import resumes without overwriting existing files; final data commit only after all images.');
 f=fixture();await add(f,await make(2,3,{id:'backup-A'}));await assert.rejects(add(f,await make(1,3,{id:'backup-B'})),/başka bir yedek/);await assert.rejects(add(f,await make(1,3,{id:'backup-A',manifestPart:2})),/kimliği/);await assert.rejects(add(f,await make(1,3,{id:'backup-A',dataTotal:4})),/parça sayısı/);
 await add(f,await make(1,3,{id:'backup-A'}));await add(f,await make(3,3,{id:'backup-A'}));assert.equal(f.api.missing(await f.api.read('meta','current')).length,0);
 console.log('PASS: new part manifest identifier, part number and declared count validated.');
 f=fixture();let p=await make(1,1);const bytes=new Uint8Array(await p.arrayBuffer());let pos=Buffer.from(bytes).indexOf('image-1');assert(pos>=0);bytes[pos]^=1;const bad=new Blob([bytes]);Object.defineProperty(bad,'name',{value:p.name});await assert.rejects(add(f,bad),/CRC32/);assert.equal(await f.api.read('meta','current'),undefined);
 await assert.rejects(add(f,await make(2,2,{extraData:true})),/yalnızca ilk/);await add(f,await make(1,1,{name:'renamed.zip'}));assert.equal((await f.api.read('meta','current')).received.length,1);console.log('PASS: corrupt CRC, misplaced data rejected; renamed single-part legacy backup accepted.');
})().catch(e=>{console.error(e);process.exitCode=1})
