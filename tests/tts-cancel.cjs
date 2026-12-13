const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),{webcrypto}=require('node:crypto');
const src=fs.readFileSync('tts.js','utf8');
let lastAudio=null;
class FakeAudio{
 constructor(){lastAudio=this;this.onended=null;this.onerror=null;this.paused=true}
 play(){this.paused=false;return Promise.resolve()}
 pause(){this.paused=true}
}
const ctx={console,crypto:webcrypto,TextEncoder,Blob,Response,Request,URL,AbortController,DOMException,Audio:FakeAudio,setTimeout,
 location:{href:'https://pilotkelime.github.io/kelime/'},caches:{open:async()=>({match:async()=>null,put:async()=>{}})},
 fetch:async()=>new Response(new Blob(['MP3'],{type:'audio/mpeg'}),{status:200}),window:{},D:{rvoice:{en:'elevenlabs'}}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(src,ctx);
(async()=>{const play=ctx.ttsPlay('Hello world','en');for(let i=0;i<20&&!lastAudio;i++)await new Promise(r=>setTimeout(r,5));assert(lastAudio);ctx.ttsStop();await assert.rejects(play,e=>e&&e.name==='AbortError');assert.equal(lastAudio.paused,true);console.log('OK TTS cancellation does not fake an ended event')})().catch(e=>{console.error(e);process.exit(1)});
