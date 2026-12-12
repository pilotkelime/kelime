// Sesli web derslerinin (VOA, BBC...) sesini cihaza indirir (Cache API 'lexora-audio'); CORS izin vermezse sessizce internetten çalmaya devam eder.
(function(){const AC='lexora-audio';
window.lxAudioSave=async function(url){try{if(!/^https:/.test(url||'')||!('caches' in window))return false;const c=await caches.open(AC);if(await c.match(url))return true;const r=await fetch(url,{mode:'cors'});if(!r.ok||r.type==='opaque')return false;await c.put(url,r);return true}catch(e){return false}};
window.lxAuHas=async function(url){try{return!!(await (await caches.open(AC)).match(url))}catch(e){return false}};
window.lxAuBlob=async function(url){try{const r=await (await caches.open(AC)).match(url);return r?await r.blob():null}catch(e){return null}};
window.lxAuStore=async function(url,blob){await (await caches.open(AC)).put(url,new Response(blob,{headers:{'Content-Type':blob.type||'audio/mpeg'}}))};
const INF={};
window.lxAuEnsure=function(x){const url=x.au;if(INF[url])return INF[url];return INF[url]=(async()=>{if(await lxAuHas(url))return true;if(!window.lxDriveAudio)throw new Error('Drive eşitlemesi kapalı');const key=decodeURIComponent(String(url).split('/').pop());const b=await lxDriveAudio(key);await lxAuStore(url,b);return true})().finally(()=>{delete INF[url]})};
window.lxAudioLocal=async function(url){try{if(!('caches' in window))return'';const r=await (await caches.open(AC)).match(url);return r?URL.createObjectURL(await r.blob()):''}catch(e){return''}};

const HH=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cur_=()=>D.texts[cur];
function rows(x){return sentsOf(x).map((a,i)=>({t:String(x.t).slice(a[0],a[1]).trim(),tr:(x.trs||[])[i]||''})).filter(r=>/\p{L}/u.test(r.t))}
window.lxEstCues=function(x){if((x.cues||[]).length)return false;const rs=rows(x);if(!rs.length)return false;x.cues=rs.map(r=>({a:0,b:0,t:r.t,tr:r.tr}));x.cueEst=1;return true};
async function finish(x,dur){if(dur>0)x.dur=Math.round(dur);
 lxEstCues(x);
 if(x.cueEst&&x.dur&&typeof lqEstimate==='function')lqEstimate(x,x.dur);
 x.mt=Date.now();save();if(x.auLocal&&window.lxAlign&&x.cueEst&&!x.cueAl)await (window.lxAlignBest?lxAlignBest(x):lxAlign(x));const m=document.getElementById('sh2');if(m)m.remove();try{toast('Ses derse eklendi 🎧')}catch(e){}openL(cur)}
function durOf(src){return new Promise(r=>{const a=new Audio();a.preload='metadata';a.onloadedmetadata=()=>r(isFinite(a.duration)?a.duration:0);a.onerror=()=>r(0);a.src=src;setTimeout(()=>r(0),8000)})}
window.lxAuPane=function(x){const has=!!x.au,mm=x.dur?Math.floor(x.dur/60)+':'+String(x.dur%60).padStart(2,'0'):'';
 return `<small>DERS SESİ</small><p style="margin:6px 0 10px;font-size:14px;line-height:1.4">${has?'✅ Bu derse ses bağlı'+(x.auLocal?' (dosya bu cihazda saklı)':' (bağlantı)')+(mm?' · '+mm:''):'Bu derste ses yok. ChatGPT veya ElevenLabs ile ürettiğin ses dosyasını ekle; cümle zamanları metnin uzunluğuna göre otomatik tahmin edilir.'}</p>
 <input type="file" id="auf" accept="audio/*,.mp3,.m4a,.wav,.ogg,.aac" hidden onchange="lxAuFile(this)">
 <button type="button" class="fdpv-add" style="margin-bottom:10px" onclick="document.getElementById('auf').click()">📁 Ses dosyası seç</button>
 <div style="display:flex;gap:8px;margin-bottom:10px"><input id="aurl" type="url" inputmode="url" placeholder="https://…/ses.mp3" style="flex:1;min-height:48px;border-radius:12px;border:1px solid #0003;padding:0 12px;font-size:15px"><button type="button" onclick="lxAuUrl()" style="min-height:48px;min-width:72px;border-radius:12px;border:0;background:#0f8b8d;color:#fff;font-weight:700">Ekle</button></div>
 ${has&&x.auLocal&&(x.cues||[]).length?'<small>CÜMLE ZAMANLARI</small><p style="margin:4px 0 8px;font-size:13px;opacity:.8">'+(x.cueAl===2?'✅ Gemini ile hizalandı':x.cueAl?'✅ Ses analiziyle hizalandı':'⚠️ Zamanlar tahmini')+'. Kayma varsa yeniden hizala.</p><button type="button" onclick="lxAuRealign(\'gem\')" style="min-height:46px;border-radius:12px;border:0;background:#0f8b8d;color:#fff;font-weight:700;width:100%;margin-bottom:8px">🎯 Gemini ile hizala (önerilir)</button><button type="button" onclick="lxAuRealign(\'sil\')" style="min-height:44px;border-radius:12px;border:1px solid #0003;background:transparent;color:inherit;width:100%;margin-bottom:8px">〰️ Ses analiziyle hizala</button>':''}${has?'<button type="button" onclick="lxAuClear()" style="min-height:44px;border-radius:12px;border:1px solid #0003;background:transparent;color:inherit;width:100%">🗑 Sesi kaldır</button>':''}`};
window.lxAuFile=async function(inp){const f=inp.files&&inp.files[0],x=cur_();if(!f||!x)return;try{toast('Ses ekleniyor…');x.id=x.id||uid('t');const ext=(f.name.split('.').pop()||'mp3').replace(/[^\w]/g,'').slice(0,5)||'mp3',url=new URL('__audio/'+x.id+'-'+Date.now()+'.'+ext,location.href).href;
  const c=await caches.open('lexora-audio');if(x.auLocal&&x.au)try{await c.delete(x.au)}catch(e){}
  await c.put(url,new Response(f,{headers:{'Content-Type':f.type||'audio/mpeg'}}));const d=await durOf(URL.createObjectURL(f));x.au=url;x.auLocal=1;await finish(x,d)}catch(e){toast('Ses eklenemedi: '+(e.message||e))}};
window.lxAuUrl=async function(){const x=cur_(),u=(document.getElementById('aurl')||{}).value||'';if(!x)return;if(!/^https:\/\/\S+$/.test(u.trim())){toast('https:// ile başlayan bir ses bağlantısı yapıştır');return}
  try{toast('Ses denetleniyor…');const d=await durOf(u.trim());if(!d){toast('Bu bağlantı ses olarak açılmadı');return}if(x.auLocal&&x.au)try{await (await caches.open('lexora-audio')).delete(x.au)}catch(e){}x.au=u.trim();delete x.auLocal;await finish(x,d)}catch(e){toast('Eklenemedi: '+(e.message||e))}};
window.lxAuClear=async function(){const x=cur_();if(!x)return;if(x.auLocal&&x.au)try{await (await caches.open('lexora-audio')).delete(x.au)}catch(e){}delete x.au;delete x.auLocal;if(x.cueEst){delete x.cues;delete x.cueEst}x.mt=Date.now();save();const m=document.getElementById('sh2');if(m)m.remove();toast('Ses kaldırıldı');openL(cur)};

// Sesi olup cümle zamanı olmayan web dersleri (VOA/BBC) ses oynatıcı ekranında açılsın diye bir kez tahmini cue üretilir.
setTimeout(()=>{try{if(!window.D||!D.texts||D.auCueV>=1)return;let n=0;for(const t of D.texts)if(t.au&&t.src==='web'&&lxEstCues(t))n++;D.auCueV=1;if(n)save()}catch(e){}},4000);

// Kaynak sesi (VOA vb.) cihaza indirilip kendi __audio adresimize alınır; eşitleme Drive'a yükler, başka cihaz ▶'e basınca Drive'dan çeker.
window.lxAuImport=async function(t){try{if(!t||!t.au||t.auLocal||!/^https:/.test(t.au)||!('caches' in window))return false;let b=null;for(const f of [u=>u,u=>'https://corsproxy.io/?url='+encodeURIComponent(u),u=>'https://api.allorigins.win/raw?url='+encodeURIComponent(u)]){try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),60000);const r=await fetch(f(t.au),{mode:'cors',signal:ac.signal,credentials:'omit'});clearTimeout(tm);if(!r.ok)continue;const x=await r.blob();if(x.size>=20000&&x.size<=80e6&&!/^text\/|html|json/.test(x.type)){b=x;break}}catch(e){}}if(!b)return false;
 t.id=t.id||uid('t');const ty=/^audio\//.test(b.type)?b.type:'audio/mpeg',ext=/mp4|m4a|aac/.test(ty)?'m4a':/ogg/.test(ty)?'ogg':/wav/.test(ty)?'wav':'mp3',url=new URL('__audio/'+t.id+'-'+Date.now()+'.'+ext,location.href).href;
 await lxAuStore(url,new Blob([b],{type:ty}));if(!D.texts.includes(t))return false;t.auSrc=t.au;t.au=url;t.auLocal=1;t.mt=Date.now();save();if(window.lxAlign&&t.cueEst&&!t.cueAl)lxAlign(t);return true}catch(e){return false}};
let IQ=Promise.resolve();window.lxAuImportQ=t=>IQ=IQ.then(()=>lxAuImport(t));
// Sesi kaydedilmemiş eski web derslerinde, kaynak sayfada ses var mı diye bir kez bakılır (açılışta en çok 3 ders; bulunamazsa 30 gün sonra tekrar).
setTimeout(async()=>{try{if(!window.D||!D.texts||!window.webAudioFor)return;let n=0;for(const t of D.texts){if(n>=3)break;if(!t||t.src!=='web'||t.au||!/^https?:/.test(t.wu||'')||/wikipedia\.org|wikinews\.org/.test(t.wu)||Date.now()-(t.auChk||0)<2592e6)continue;t.auChk=Date.now();n++;const a=await webAudioFor(t.wu);if(a){t.au=a;lxEstCues(t);t.mt=Date.now();lxAuImportQ(t)}}if(n)save()}catch(e){}},12000);
setTimeout(()=>{try{if(!window.D||!D.texts)return;let n=0;for(const t of D.texts){if(n>=4)break;if(t&&t.src==='web'&&t.au&&!t.auLocal&&/^https:/.test(t.au)&&Date.now()-(t.auTry||0)>864e5){t.auTry=Date.now();n++;lxAuImportQ(t)}}if(n)save()}catch(e){}},7000);
})();
