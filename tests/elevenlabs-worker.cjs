const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

test('proxy rejects missing token and forwards a valid request without exposing its key',async()=>{
  const code=fs.readFileSync(require('node:path').join(__dirname,'../elevenlabs-worker/worker.js'),'utf8').replace('export default','globalThis.worker =');
  let upstream;
  const context={Request,Response,URL,AbortSignal,fetch:async(url,options)=>{
    upstream={url,options};return new Response('audio',{status:200,headers:{'Content-Type':'audio/mpeg'}});
  }};
  vm.runInNewContext(code,context);
  const env={ELEVENLABS_API_KEY:'private-key',LEXORA_ACCESS_TOKEN:'private-token',VOICE_DE:'JBFqnCBsd6RMkjVDRZzb'};
  const request=(token,text='Hallo')=>new Request('https://lexora-tts.example.workers.dev/',{method:'POST',headers:{Origin:'https://pilotkelime.github.io','Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify({text,lang:'de'})});
  assert.equal((await context.worker.fetch(request(),env)).status,401);
  assert.equal(upstream,undefined);
  assert.equal((await context.worker.fetch(request('private-token','x'.repeat(1201)),env)).status,400);
  assert.equal(upstream,undefined);
  assert.equal((await context.worker.fetch(request('private-token'),env)).status,503);
  env.TTS_LIMIT={limit:async()=>({success:false})};
  assert.equal((await context.worker.fetch(request('private-token'),env)).status,429);
  assert.equal(upstream,undefined);
  env.TTS_LIMIT={limit:async()=>({success:true})};
  const response=await context.worker.fetch(request('private-token'),env);
  assert.equal(response.status,200);
  assert.equal(response.headers.get('Content-Type'),'audio/mpeg');
  assert.equal(await response.text(),'audio');
  assert.equal(upstream.options.headers['xi-api-key'],'private-key');
  assert.equal(upstream.options.headers.Authorization,undefined);
  assert.equal(response.headers.get('xi-api-key'),null);
  assert.equal(JSON.parse(upstream.options.body).model_id,'eleven_multilingual_v2');
});
