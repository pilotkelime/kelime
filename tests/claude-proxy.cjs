// Claude sunucu (Worker) yolu: şifreyle worker'a gider, anahtar gönderilmez; worker kuralları.
const assert=require('assert');
(async()=>{
 const W=(await import('../claude-worker/worker.js')).default,O='https://pilotkelime.github.io';
 let up=[];global.fetch=async(u,o)=>{up.push([u,o]);return new Response(JSON.stringify({data:[{id:'claude-haiku-5-5'},{id:'claude-opus-5-5'}]}),{status:200})};
 const env={ANTHROPIC_API_KEY:'sk-ant-x',LEXORA_PASS:'p1'},rq=(p,h,m='GET',b)=>new Request('https://lexora.x.workers.dev'+p,{method:m,headers:h,body:b});
 assert.equal((await W.fetch(rq('/v1/models',{Origin:'https://evil.com','X-Lexora-Pass':'p1'}),env)).status,403);
 assert.equal((await W.fetch(rq('/v1/models',{Origin:O,'X-Lexora-Pass':'no'}),env)).status,401);
 let r=await W.fetch(rq('/v1/models',{Origin:O,'X-Lexora-Pass':'p1'}),env),j=await r.json();
 assert.deepEqual(j.data.map(m=>m.id),['claude-haiku-5-5']);assert.equal(up[0][1].headers['x-api-key'],'sk-ant-x');
 assert.equal((await W.fetch(rq('/v1/messages',{Origin:O,'X-Lexora-Pass':'p1','content-type':'application/json'},'POST',JSON.stringify({model:'claude-opus-5-5',max_tokens:10})),env)).status,400);
 up=[];r=await W.fetch(rq('/v1/messages',{Origin:O,'X-Lexora-Pass':'p1','content-type':'application/json'},'POST',JSON.stringify({model:'claude-haiku-5-5',max_tokens:99999,messages:[]})),env);
 assert.equal(r.status,200);assert.equal(JSON.parse(up[0][1].body).max_tokens,8000);
 // uygulama tarafı: ai.js
 const fs=require('fs'),vm=require('vm'),ls={};const ctx={localStorage:{getItem:k=>ls[k]??null,setItem:(k,v)=>ls[k]=v},calls:[],console};
 ctx.fetch=async(u,o)=>{ctx.calls.push([u,o]);return{ok:true,json:async()=>({content:[{text:'{"a":1}'}]})}};
 vm.createContext(ctx);vm.runInContext(fs.readFileSync(__dirname+'/../ai.js','utf8').split('\n').slice(0,16).join('\n')+'\nthis.antFetch=antFetch;this.aiReady=aiReady;this.aiProv=aiProv;',ctx);
 assert.equal(ctx.aiReady(),false);ls['kelime-ai']=JSON.stringify({cpass:'p1'});assert.equal(ctx.aiProv(),'claude');assert.equal(ctx.aiReady(),true);
 await ctx.antFetch('messages',{model:'claude-haiku-5-5'});const [u,o]=ctx.calls[0];
 assert.equal(u,'https://lexora.askarhanifi.workers.dev/v1/messages');assert.equal(o.headers['X-Lexora-Pass'],'p1');assert(!o.headers['x-api-key']);
 console.log('OK');
})().catch(e=>{console.error(e);process.exit(1)});
