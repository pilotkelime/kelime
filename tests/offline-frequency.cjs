// Exercise actual frequency loader and retry logic, without DOM or network.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/../lemma.js','utf8'),code=src.slice(src.indexOf('const FQ='),src.indexOf('// Satır küçük resmi'));
let response=new Response('offline',{status:503}),calls=0,draws=0,now=0,online;
const c={window:{addEventListener:(type,cb)=>{if(type==='online')online=cb}},tab:'dict',draw:()=>draws++,norm:s=>s.toLowerCase(),Date:{now:()=>now},fetch:async()=>{calls++;return response.clone()}};
vm.runInNewContext(code+'\nthis.api={fqLoad,fqRank,fqReady,FQ}',c);
const {fqLoad,fqRank,fqReady,FQ}=c.api;
(async()=>{
 await fqLoad('en');assert.equal(fqRank('en',{w:'the'}),0);assert(fqReady('en'));assert(FQ.en.failed);await fqLoad('en');assert.equal(calls,1);
 response=new Response('<html>wrong</html>',{headers:{'Content-Type':'text/html'}});now=31000;assert(!fqReady('en'));await fqLoad('en');assert(FQ.en.failed);assert.equal(calls,2);
 response=new Response('the\r\nto\r\nand\r\n',{headers:{'Content-Type':'text/plain'}});online();await FQ.en.p;await new Promise(r=>setImmediate(r));assert(!FQ.en.failed);assert.equal(fqRank('en',{w:'and'}),3);assert.equal(draws,1);
 console.log('PASS: HTTP failure and HTML body rejected; fallback avoids redraw loop; online retry restores valid rank.');
 c.tab='rev';response=new Response('<!doctype html><html>bad</html>',{headers:{'Content-Type':'text/plain'}});await fqLoad('de');assert(FQ.de.failed);response=new Response('die\nder\nund\n');online();await FQ.de.p;await new Promise(r=>setImmediate(r));assert.equal(fqRank('de',{w:'der'}),2);assert.equal(draws,1);
 console.log('PASS: mislabeled HTML rejected, reconnect does not redraw review screen.');
})().catch(e=>{console.error(e);process.exitCode=1});
