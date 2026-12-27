// ElevenLabs reader voice. The provider API key stays in the Cloudflare Worker.
// Lexora uses its fixed Worker URL, so no API key or connection code is stored on the device.
const TTS_DEFAULT_URL='https://lexora-tts.askarhanifi.workers.dev';
let ttsAudio=null,ttsEpoch=0,ttsController=null;
let ttsCancelPlayback=null;
const ttsLessonJobs={};
function ttsConfig(){return{url:TTS_DEFAULT_URL,enabled:true}}
function ttsConfigured(){return !(typeof lxGuest==='function'&&lxGuest())}/* v1060: ElevenLabs yalnız Pilot'ta; konukta telefon sesi */
function ttsEnabled(lang){if(!ttsConfigured())return false;const v=typeof D==='object'&&D.rvoice&&D.rvoice[lang];return v==='elevenlabs'||!v}
function ttsAbortError(){try{return new DOMException('Playback stopped','AbortError')}catch(_){const e=Error('Playback stopped');e.name='AbortError';return e}}
function ttsStop(){ttsEpoch++;ttsController?.abort();ttsController=null;const cancel=ttsCancelPlayback;ttsCancelPlayback=null;if(ttsAudio){const audio=ttsAudio;ttsAudio=null;audio.onended=null;audio.onerror=null;audio.pause()}if(cancel)cancel(ttsAbortError())}
const ttsSleep=ms=>new Promise(r=>setTimeout(r,ms));
async function ttsHash(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(String(s)));return[...new Uint8Array(b)].map(n=>n.toString(16).padStart(2,'0')).join('')}
async function ttsFetchBlob(text,lang,signal){const c=ttsConfig(),clean=String(text||'').replace(/\s+/g,' ').trim();if(!ttsConfigured()||!clean)throw Error('ElevenLabs bağlantısı hazır değil');
 const hash=await ttsHash(JSON.stringify([c.url,clean,lang])),key=new Request(new URL('tts-cache/'+hash+'.mp3',location.href)),cache=await caches.open('lexora-tts-audio-v1');
 const hit=await cache.match(key);if(hit)return hit.blob();
 let response;for(let attempt=0;attempt<4;attempt++){response=await fetch(c.url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:clean,lang}),signal});
  if(response.status!==429)break;await ttsSleep(10000)}
 if(!response||!response.ok){const detail=response?await response.text().catch(()=>''):'';throw Error(detail||('Ses servisi '+(response?response.status:'yanıt vermedi')))}
 await cache.put(key,response.clone()).catch(()=>{});return response.blob()}
function ttsChunks(text,limit=1050){const clean=String(text||'').replace(/[\p{Extended_Pictographic}️‍]/gu,'').replace(/\s+/g,' ').trim(),parts=clean.match(/[^.!?]+(?:[.!?]+[\"'”’)]*|$)/g)||[clean],out=[];let cur='';
 const add=s=>{s=s.trim();if(!s)return;if(s.length>limit){if(cur){out.push(cur);cur=''}const ws=s.split(/\s+/);let z='';for(const w of ws){if(z&&(z.length+w.length+1)>limit){out.push(z);z=''}z+=(z?' ':'')+w}if(z)out.push(z);return}if(cur&&(cur.length+s.length+1)>limit){out.push(cur);cur=''}cur+=(cur?' ':'')+s};
 parts.forEach(add);if(cur)out.push(cur);return out}
async function ttsPlay(text,lang,rate=1){const epoch=++ttsEpoch,clean=String(text||'').trim();if(!ttsEnabled(lang)||!clean)throw Error('Cloud voice unavailable');
 ttsController?.abort();const cancel=ttsCancelPlayback;ttsCancelPlayback=null;if(ttsAudio){const old=ttsAudio;ttsAudio=null;old.onended=null;old.onerror=null;old.pause()}if(cancel)cancel(ttsAbortError())
 const controller=new AbortController();ttsController=controller;let blob;try{blob=await ttsFetchBlob(clean,lang,controller.signal)}finally{if(ttsController===controller)ttsController=null}
 if(epoch!==ttsEpoch)return;const url=URL.createObjectURL(blob),audio=new Audio(url);ttsAudio=audio;audio.playbackRate=rate;
 try{await new Promise((resolve,reject)=>{let done=false;const finish=(fn,v)=>{if(done)return;done=true;if(ttsCancelPlayback===stop)ttsCancelPlayback=null;fn(v)},stop=e=>finish(reject,e);ttsCancelPlayback=stop;audio.onended=()=>finish(resolve);audio.onerror=()=>finish(reject,Error('Audio playback failed'));audio.play().catch(e=>finish(reject,e))})}
 finally{URL.revokeObjectURL(url);if(ttsAudio===audio)ttsAudio=null}}
async function ttsGenerateLesson(x,onProgress){if(!x||x.au)return x;if(!ttsConfigured())throw Error('ElevenLabs bağlantısı hazır değil');x.id=x.id||uid('t');if(ttsLessonJobs[x.id])return ttsLessonJobs[x.id];
 return ttsLessonJobs[x.id]=(async()=>{let driveReady=true;if(window.lxDriveAudioReady)try{await lxDriveAudioReady()}catch(_){driveReady=false}const chunks=ttsChunks(x.t);if(!chunks.length)throw Error('Bu derste okunacak metin yok');
  const blobs=[];for(let i=0;i<chunks.length;i++){onProgress?.(i+1,chunks.length);blobs.push(await ttsFetchBlob(chunks[i],x.l))}
  const blob=new Blob(blobs,{type:'audio/mpeg'}),sig=(await ttsHash(x.l+'|'+x.t)).slice(0,12),url=new URL('__audio/'+x.id+'-tts-'+sig+'.mp3',location.href).href;
  if(!window.lxAuStore)throw Error('Ses deposu hazır değil');await lxAuStore(url,blob);x.au=url;x.auLocal=1;x.auTts='elevenlabs';x.auTextHash=sig;x.mt=Date.now();if(window.lxEstCues)lxEstCues(x);save();
  try{if(!driveReady)throw Error('Drive eşitlemesi hazır değil');if(window.lxDriveSaveLessonAudio)await lxDriveSaveLessonAudio(x,blob);else throw Error('Drive eşitlemesi hazır değil');delete x.auDrivePending;save()}catch(e){x.auDrivePending=1;save();toast('Ses telefona kaydedildi. Drive yüklemesi ilk eşitlemede tamamlanacak.')}
  return x})().finally(()=>{delete ttsLessonJobs[x.id]})}
