// ElevenLabs reader voice. The provider API key stays in the Cloudflare Worker.
// The separate Worker access token stays in this device's localStorage.
const TTS_CONFIG_KEY='lexora-tts-config',TTS_DEFAULT_URL='https://lexora-tts.askarhanifi.workers.dev';
let ttsAudio=null,ttsEpoch=0,ttsController=null;
const ttsLessonJobs={};
function ttsConfig(){try{return JSON.parse(localStorage.getItem(TTS_CONFIG_KEY))||{}}catch(e){return{}}}
function ttsConfigured(){const c=ttsConfig();return !!(c.enabled&&/^https:\/\//.test(c.url)&&c.token)}
function ttsEnabled(lang){if(!ttsConfigured())return false;const v=typeof D==='object'&&D.rvoice&&D.rvoice[lang];return v==='elevenlabs'||!v}
function ttsSave(){const url=(document.getElementById('tts-url').value.trim()||TTS_DEFAULT_URL).replace(/\/$/,''),token=document.getElementById('tts-token').value.trim()||ttsConfig().token||'',enabled=document.getElementById('tts-on').checked;
 if(!/^https:\/\//.test(url)){toast('Güvenli https adresi gerekli.');return}
 if(enabled&&!token){toast('Erişim kodunu gir.');document.getElementById('tts-token').focus();return}
 localStorage.setItem(TTS_CONFIG_KEY,JSON.stringify({url,token,enabled}));
 if(enabled&&typeof D==='object'){const l=D.texts&&D.texts[cur]&&D.texts[cur].l||'en';D.rvoice=D.rvoice||{};D.rvoice[l]='elevenlabs';save()}
 readerPrefsMenu();toast('ElevenLabs sesi bu telefonda kaydedildi.')}
function ttsStop(){ttsEpoch++;ttsController?.abort();ttsController=null;if(ttsAudio){const audio=ttsAudio;ttsAudio=null;audio.pause();audio.onended?.()}}
const ttsSleep=ms=>new Promise(r=>setTimeout(r,ms));
async function ttsHash(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(String(s)));return[...new Uint8Array(b)].map(n=>n.toString(16).padStart(2,'0')).join('')}
async function ttsFetchBlob(text,lang,signal){const c=ttsConfig(),clean=String(text||'').replace(/\s+/g,' ').trim();if(!ttsConfigured()||!clean)throw Error('ElevenLabs bağlantısı hazır değil');
 const hash=await ttsHash(JSON.stringify([c.url,clean,lang])),key=new Request(new URL('tts-cache/'+hash+'.mp3',location.href)),cache=await caches.open('lexora-tts-audio-v1');
 const hit=await cache.match(key);if(hit)return hit.blob();
 let response;for(let attempt=0;attempt<4;attempt++){response=await fetch(c.url,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+c.token},body:JSON.stringify({text:clean,lang}),signal});
  if(response.status!==429)break;await ttsSleep(10000)}
 if(!response||!response.ok)throw Error('Ses servisi '+(response?response.status:'yanıt vermedi'));
 await cache.put(key,response.clone()).catch(()=>{});return response.blob()}
function ttsChunks(text,limit=1050){const clean=String(text||'').replace(/[\p{Extended_Pictographic}️‍]/gu,'').replace(/\s+/g,' ').trim(),parts=clean.match(/[^.!?]+(?:[.!?]+[\"'”’)]*|$)/g)||[clean],out=[];let cur='';
 const add=s=>{s=s.trim();if(!s)return;if(s.length>limit){if(cur){out.push(cur);cur=''}const ws=s.split(/\s+/);let z='';for(const w of ws){if(z&&(z.length+w.length+1)>limit){out.push(z);z=''}z+=(z?' ':'')+w}if(z)out.push(z);return}if(cur&&(cur.length+s.length+1)>limit){out.push(cur);cur=''}cur+=(cur?' ':'')+s};
 parts.forEach(add);if(cur)out.push(cur);return out}
async function ttsPlay(text,lang,rate=1){const epoch=++ttsEpoch,clean=String(text||'').trim();if(!ttsEnabled(lang)||!clean)throw Error('Cloud voice unavailable');
 ttsController?.abort();if(ttsAudio){const old=ttsAudio;ttsAudio=null;old.pause();old.onended?.()}
 const controller=new AbortController();ttsController=controller;let blob;try{blob=await ttsFetchBlob(clean,lang,controller.signal)}finally{if(ttsController===controller)ttsController=null}
 if(epoch!==ttsEpoch)return;const url=URL.createObjectURL(blob),audio=new Audio(url);ttsAudio=audio;audio.playbackRate=rate;
 try{await new Promise((resolve,reject)=>{audio.onended=resolve;audio.onerror=()=>reject(Error('Audio playback failed'));audio.play().catch(reject)})}
 finally{URL.revokeObjectURL(url);if(ttsAudio===audio)ttsAudio=null}}
async function ttsGenerateLesson(x,onProgress){if(!x||x.au)return x;if(!ttsConfigured())throw Error('ElevenLabs bağlantısı hazır değil');x.id=x.id||uid('t');if(ttsLessonJobs[x.id])return ttsLessonJobs[x.id];
 return ttsLessonJobs[x.id]=(async()=>{if(window.lxDriveAudioReady)await lxDriveAudioReady();const chunks=ttsChunks(x.t);if(!chunks.length)throw Error('Bu derste okunacak metin yok');
  const blobs=[];for(let i=0;i<chunks.length;i++){onProgress?.(i+1,chunks.length);blobs.push(await ttsFetchBlob(chunks[i],x.l))}
  const blob=new Blob(blobs,{type:'audio/mpeg'}),sig=(await ttsHash(x.l+'|'+x.t)).slice(0,12),url=new URL('__audio/'+x.id+'-tts-'+sig+'.mp3',location.href).href;
  if(!window.lxAuStore)throw Error('Ses deposu hazır değil');await lxAuStore(url,blob);x.au=url;x.auLocal=1;x.auTts='elevenlabs';x.auTextHash=sig;x.mt=Date.now();if(window.lxEstCues)lxEstCues(x);save();
  try{if(window.lxDriveSaveLessonAudio)await lxDriveSaveLessonAudio(x,blob);else throw Error('Drive eşitlemesi hazır değil');delete x.auDrivePending;save()}catch(e){x.auDrivePending=1;save();toast('Ses telefona kaydedildi. Drive yüklemesi ilk eşitlemede tamamlanacak.')}
  return x})().finally(()=>{delete ttsLessonJobs[x.id]})}
// The URL fragment is removed immediately and never sent to GitHub Pages or the Worker.
(function ttsReceiveLink(){const m=location.hash.match(/^#lexora-voice=([a-f0-9]{48})$/i);if(!m)return;localStorage.setItem(TTS_CONFIG_KEY,JSON.stringify({url:TTS_DEFAULT_URL,token:m[1],enabled:true}));sessionStorage.setItem('lexora-tts-linked','1');history.replaceState(null,'',location.pathname+location.search)})();
addEventListener('load',()=>{if(sessionStorage.getItem('lexora-tts-linked')!=='1'||typeof D!=='object')return;D.rvoice=D.rvoice||{};D.rvoice.en='elevenlabs';D.rvoice.de='elevenlabs';save();sessionStorage.removeItem('lexora-tts-linked');toast('ElevenLabs sesi hazır')});
