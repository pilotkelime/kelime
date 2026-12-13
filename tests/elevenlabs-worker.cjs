const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

test('proxy accepts Lexora without a device token and never exposes its key',async()=>{
  const code=fs.readFileSync(require('node:path').join(__dirname,'../elevenlabs-worker/worker.js'),'utf8').replace('export default','globalThis.worker =');
  const calls=[];
  const context={Request,Response,URL,AbortSignal,fetch:async(url,options)=>{
    calls.push({url,options});return new Response('audio',{status:200,headers:{'Content-Type':'audio/mpeg'}});
  }};
  vm.runInNewContext(code,context);
  const env={ELEVENLABS_API_KEY:'private-key',VOICE_DE:'JBFqnCBsd6RMkjVDRZzb'};
  const request=(text='Hallo',origin='https://pilotkelime.github.io')=>new Request('https://lexora-tts.example.workers.dev/',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json','CF-Connecting-IP':'203.0.113.1'},body:JSON.stringify({text,lang:'de'})});
  assert.equal((await context.worker.fetch(request('Hallo','https://attacker.example'),env)).status,403);
  assert.equal(calls.length,0);
  assert.equal((await context.worker.fetch(request('x'.repeat(1201)),env)).status,400);
  assert.equal(calls.length,0);
  assert.equal((await context.worker.fetch(request(),env)).status,503);
  env.TTS_LIMIT={limit:async()=>({success:false})};
  assert.equal((await context.worker.fetch(request(),env)).status,429);
  assert.equal(calls.length,0);
  env.TTS_LIMIT={limit:async({key})=>({success:key==='reader:203.0.113.1'})};
  const response=await context.worker.fetch(request(),env);
  assert.equal(response.status,200);
  assert.equal(response.headers.get('Content-Type'),'audio/mpeg');
  assert.equal(await response.text(),'audio');
  assert.equal(calls[0].options.headers['xi-api-key'],'private-key');
  assert.equal(calls[0].options.headers.Authorization,undefined);
  assert.equal(response.headers.get('xi-api-key'),null);
  const body=JSON.parse(calls[0].options.body);
  assert.equal(body.model_id,'eleven_multilingual_v2');
  assert.equal(body.voice_settings.use_speaker_boost,true);
});

test('proxy falls back from a paid library voice on ElevenLabs 402',async()=>{
  const code=fs.readFileSync(require('node:path').join(__dirname,'../elevenlabs-worker/worker.js'),'utf8').replace('export default','globalThis.worker =');
  const urls=[];
  const context={Request,Response,URL,AbortSignal,fetch:async(url)=>{urls.push(url);return new Response(urls.length===1?'paid':'audio',{status:urls.length===1?402:200})}};
  vm.runInNewContext(code,context);
  const env={ELEVENLABS_API_KEY:'private-key',VOICE_EN:'sEvGe9OwdHzYMnAxOHZM',TTS_LIMIT:{limit:async()=>({success:true})}};
  const req=new Request('https://lexora-tts.example.workers.dev/',{method:'POST',headers:{Origin:'https://pilotkelime.github.io','Content-Type':'application/json'},body:JSON.stringify({text:'Hello',lang:'en'})});
  const response=await context.worker.fetch(req,env);
  assert.equal(response.status,200);
  assert.match(urls[0],/sEvGe9OwdHzYMnAxOHZM/);
  assert.match(urls[1],/CwhRBWXzGAHq8TQ4Fs17/);
});

test('proxy falls back when a shared voice is missing and exposes only provider status on failure',async()=>{
  const code=fs.readFileSync(require('node:path').join(__dirname,'../elevenlabs-worker/worker.js'),'utf8').replace('export default','globalThis.worker =');
  let calls=0;const context={Request,Response,URL,AbortSignal,fetch:async()=>new Response('provider-secret-detail',{status:++calls===1?404:401})};
  vm.runInNewContext(code,context);
  const env={ELEVENLABS_API_KEY:'private-key',VOICE_EN:'sEvGe9OwdHzYMnAxOHZM',TTS_LIMIT:{limit:async()=>({success:true})}};
  const req=new Request('https://lexora-tts.example.workers.dev/',{method:'POST',headers:{Origin:'https://pilotkelime.github.io','Content-Type':'application/json'},body:JSON.stringify({text:'Hello',lang:'en'})});
  const response=await context.worker.fetch(req,env);assert.equal(calls,2);assert.equal(response.status,502);assert.equal(await response.text(),'Speech service unavailable (ElevenLabs 401)');
});
