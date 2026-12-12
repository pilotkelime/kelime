// Sesli web derslerinin (VOA, BBC...) sesini cihaza indirir (Cache API 'lexora-audio'); CORS izin vermezse sessizce internetten çalmaya devam eder.
(function(){const AC='lexora-audio';
window.lxAudioSave=async function(url){try{if(!/^https:/.test(url||'')||!('caches' in window))return false;const c=await caches.open(AC);if(await c.match(url))return true;const r=await fetch(url,{mode:'cors'});if(!r.ok||r.type==='opaque')return false;await c.put(url,r);return true}catch(e){return false}};
window.lxAudioLocal=async function(url){try{if(!('caches' in window))return'';const r=await (await caches.open(AC)).match(url);return r?URL.createObjectURL(await r.blob()):''}catch(e){return''}};
})();
