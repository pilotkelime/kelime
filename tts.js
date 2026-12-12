// Personal cloud voice settings are device-only; provider API key lives in Worker.
const TTS_CONFIG_KEY='lexora-tts-config',TTS_DEFAULT_URL='https://lexora-tts.askarhanifi.workers.dev';
let ttsAudio=null,ttsEpoch=0,ttsController=null;
function ttsConfig(){try{return JSON.parse(localStorage.getItem(TTS_CONFIG_KEY))||{}}catch(e){return{}}}
function ttsConfigured(){const c=ttsConfig();return !!(c.enabled&&/^https:\/\//.test(c.url)&&c.token)}
function ttsEnabled(lang){if(!ttsConfigured())return false;const choice=typeof D==='object'&&D.rvoice?.[lang];return choice==='elevenlabs'||!choice}
function ttsSave(){const url=(document.getElementById('tts-url').value.trim()||TTS_DEFAULT_URL).replace(/\/$/,''),token=document.getElementById('tts-token').value.trim()||ttsConfig().token||'',enabled=document.getElementById('tts-on').checked;
 if(!/^https:\/\//.test(url)){toast('Güvenli https adresi gerekli.');return}
 if(enabled&&!token){toast('Erişim kodunu gir.');document.getElementById('tts-token').focus();return}
 localStorage.setItem(TTS_CONFIG_KEY,JSON.stringify({url,token,enabled}));
 if(enabled&&typeof D==='object'){D.rvoice=D.rvoice||{};D.rvoice[D.texts[cur]?.l||'en']='elevenlabs';save()}
 readerPrefsMenu();toast('ElevenLabs sesi bu telefonda kaydedildi.')}
(function ttsReceiveLink(){const match=location.hash.match(/^#lexora-voice=([a-f0-9]{48})$/i);if(!match)return;
 localStorage.setItem(TTS_CONFIG_KEY,JSON.stringify({url:TTS_DEFAULT_URL,token:match[1],enabled:true}));
 history.replaceState(null,'',location.pathname+location.search);
 sessionStorage.setItem('lexora-tts-linked','1');
})();
window.addEventListener('load',()=>{if(sessionStorage.getItem('lexora-tts-linked')!=='1'||typeof D!=='object')return;
 D.rvoice=D.rvoice||{};D.rvoice.en='elevenlabs';D.rvoice.de='elevenlabs';save();sessionStorage.removeItem('lexora-tts-linked');
});
function ttsStop(){ttsEpoch++;ttsController?.abort();ttsController=null;if(ttsAudio){const audio=ttsAudio;ttsAudio=null;audio.pause();audio.onended?.()}}
async function ttsPlay(text,lang,rate=1){const c=ttsConfig(),epoch=++ttsEpoch,clean=String(text||'').trim();if(!ttsEnabled(lang)||!clean)throw Error('Cloud voice unavailable');
 ttsController?.abort();if(ttsAudio){const old=ttsAudio;ttsAudio=null;old.pause();old.onended?.()}
 const hashBytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify([c.url,clean,lang])));
 const hash=[...new Uint8Array(hashBytes)].map(n=>n.toString(16).padStart(2,'0')).join('');
 const key=new Request(new URL('tts-cache/'+hash+'.mp3',location.href)),cache=await caches.open('lexora-tts-audio-v1');
 let response=await cache.match(key);
 if(!response){const controller=new AbortController();ttsController=controller;try{response=await fetch(c.url,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+c.token},body:JSON.stringify({text:clean,lang}),signal:controller.signal})}finally{if(ttsController===controller)ttsController=null}
  if(!response.ok)throw Error('Cloud voice '+response.status);
  if(epoch===ttsEpoch)await cache.put(key,response.clone()).catch(()=>{})}
 if(epoch!==ttsEpoch)return;
 const blob=await response.blob();if(epoch!==ttsEpoch)return;
 const url=URL.createObjectURL(blob),audio=new Audio(url);ttsAudio=audio;audio.playbackRate=rate;
 try{await new Promise((resolve,reject)=>{audio.onended=resolve;audio.onerror=()=>reject(Error('Audio playback failed'));audio.play().catch(reject)})}
 finally{URL.revokeObjectURL(url);if(ttsAudio===audio)ttsAudio=null}
}
