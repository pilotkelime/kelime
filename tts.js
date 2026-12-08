// Personal cloud voice settings are device-only; provider API key lives in Worker.
const TTS_CONFIG_KEY='lexora-tts-config';
let ttsAudio=null,ttsEpoch=0;
function ttsConfig(){try{return JSON.parse(localStorage.getItem(TTS_CONFIG_KEY))||{}}catch(e){return{}}}
function ttsEnabled(){const c=ttsConfig();return !!(c.enabled&&/^https:\/\//.test(c.url)&&c.token)}
function ttsSave(){const url=document.getElementById('tts-url').value.trim().replace(/\/$/,''),token=document.getElementById('tts-token').value.trim()||ttsConfig().token||'',enabled=document.getElementById('tts-on').checked;
 if(url&&!/^https:\/\//.test(url)){toast('Güvenli https adresi gerekli.');return}
 localStorage.setItem(TTS_CONFIG_KEY,JSON.stringify({url,token,enabled}));readerPrefsMenu();toast('Ses ayarları bu telefonda kaydedildi.')}
function ttsStop(){ttsEpoch++;if(ttsAudio){const audio=ttsAudio;audio.pause();audio.onended?.();ttsAudio=null}}
async function ttsPlay(text,lang,rate=1){const c=ttsConfig(),epoch=++ttsEpoch,clean=String(text||'').trim();if(!ttsEnabled()||!clean)throw Error('Cloud voice unavailable');
 const hashBytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify([c.url,clean,lang])));
 const hash=[...new Uint8Array(hashBytes)].map(n=>n.toString(16).padStart(2,'0')).join('');
 const key=new Request(new URL('tts-cache/'+hash+'.mp3',location.href)),cache=await caches.open('lexora-tts-audio-v1');
 let response=await cache.match(key);
 if(!response){response=await fetch(c.url,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+c.token},body:JSON.stringify({text:clean,lang})});
  if(!response.ok)throw Error('Cloud voice '+response.status);
  await cache.put(key,response.clone())}
 if(epoch!==ttsEpoch)return;
 const blob=await response.blob();if(epoch!==ttsEpoch)return;
 const url=URL.createObjectURL(blob),audio=new Audio(url);ttsAudio=audio;audio.playbackRate=rate;
 try{await new Promise((resolve,reject)=>{audio.onended=resolve;audio.onerror=()=>reject(Error('Audio playback failed'));audio.play().catch(reject)})}
 finally{URL.revokeObjectURL(url);if(ttsAudio===audio)ttsAudio=null}
}
