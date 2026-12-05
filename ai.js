// Gemini entegrasyonu: anahtar yalnızca bu cihazda (yedeğe girmez). Anlam, kart alanları ve resim üretme.
const GEM='https://generativelanguage.googleapis.com/v1beta/';
const AIK='kelime-ai';
function aiCfg(){try{return JSON.parse(localStorage.getItem(AIK))||{}}catch(e){return{}}}
function aiSave(c){try{localStorage.setItem(AIK,JSON.stringify(c))}catch(e){}}
const aiProv=()=>{const c=aiCfg();return c.prov||(c.ckey?'claude':'gemini')};
const aiReady=()=>{const c=aiCfg();return aiProv()==='claude'?!!c.ckey:!!c.key};
const aiName=()=>aiProv()==='claude'?'Claude':'Gemini';
const ANT='https://api.anthropic.com/v1/';
async function antFetch(path,body){const c=aiCfg();if(!c.ckey)throw new Error('Önce ⚙️ Ayarlar\'dan Claude API anahtarını gir.');
 const r=await fetch(ANT+path,{method:body?'POST':'GET',headers:{'x-api-key':c.ckey,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true','content-type':'application/json'},body:body?JSON.stringify(body):undefined});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error((j.error&&j.error.message)||('HTTP '+r.status));return j}
async function antModels(){const j=await antFetch('models?limit=100'),ms=(j.data||[]).map(m=>m.id);return{list:ms,def:ms.find(m=>/haiku/.test(m))||ms.find(m=>/sonnet/.test(m))||ms[0]}}
async function gemFetch(path,body){const c=aiCfg();if(!c.key)throw new Error('Önce ⚙️ Ayarlar\'dan Gemini API anahtarını gir.');
 const r=await fetch(GEM+path,{method:body?'POST':'GET',headers:{'x-goog-api-key':c.key,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error((j.error&&j.error.message)||('HTTP '+r.status));return j}
async function aiModels(){const j=await gemFetch('models?pageSize=1000'),ms=(j.models||[]).filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')).map(m=>m.name.replace('models/',''));
 const txt=ms.filter(n=>/gemini/.test(n)&&!/image|tts|live|audio|embed|native|computer|robotics/.test(n)),img=ms.filter(n=>/image/.test(n)&&/gemini/.test(n));
 const ver=n=>+((n.match(/(\d+(?:\.\d+)?)/)||[])[1]||0),best=(l,re)=>l.filter(n=>re.test(n)).sort((a,b)=>ver(b)-ver(a)||a.length-b.length)[0];
 return{txt,img,defTxt:best(txt,/flash(?!-lite)/)||best(txt,/flash/)||txt[0],defImg:best(img,/flash-lite-image/)||best(img,/flash-image/)||img[0]}}
async function aiJson(prompt){const c=aiCfg();
 if(aiProv()==='claude'){const j=await antFetch('messages',{model:c.cmodel||'claude-haiku-5-5',max_tokens:1500,messages:[{role:'user',content:prompt+'\nRespond with the JSON object only, no other text.'}]});
  const t=(j.content||[]).map(p=>p.text||'').join(''),a=t.indexOf('{'),b=t.lastIndexOf('}');try{return JSON.parse(t.slice(a,b+1))}catch(e){throw new Error('Yapay zekâ cevabı okunamadı')}}
 const m=c.txt||'gemini-flash-latest';
 const j=await gemFetch(`models/${m}:generateContent`,{contents:[{role:'user',parts:[{text:prompt}]}],generationConfig:{responseMimeType:'application/json',temperature:0.4}});
 const t=((j.candidates||[])[0]?.content?.parts||[]).map(p=>p.text||'').join('');try{return JSON.parse(t.replace(/^```json|```$/g,''))}catch(e){throw new Error('Yapay zekâ cevabı okunamadı')}}
function cardPrompt(word,sentence,l){const L=l==='de'?'German':'English';return`You are a lexicographer helping a Turkish speaker learn ${L}. Target: "${word}"${sentence?` as used in this sentence: "${sentence}"`:''}.
Return ONLY JSON with these keys:
"lemma": dictionary form of the target (keep multi-word phrases as phrases),
"pos": part of speech in English (Noun, Verb, Adjective, Adverb, Phrase, Phrasal verb, Idiom...),
"cefr": A1-C2, "freq": 1-3 (3 = very common),
"category": short Turkish topic label like "Havacılık / Lojistik" or "Günlük",
"tr": Turkish meaning(s) that fit${sentence?' this sentence':''}, most fitting first, comma separated; if clearly different senses use "1. ...\\n2. ...",
"en": English synonyms or a very short definition (max 6 words),
"article": ${l==='de'?'for nouns: article + singular + plural like "der Flug, die Flüge"; otherwise ""':'""'},
"sentence": ${sentence?'the given sentence, unchanged':'one short natural example sentence (max 14 words)'}, with the target wrapped in <b></b> and ONE fitting emoji right after it,
"sentence_tr": natural Turkish translation, with the Turkish equivalent of the target wrapped in <b></b>,
"hint": a short memory tip in this style: "COMPULSION → <b>zorlantı</b> (zorla yaptıran şey)" or "BOAT-YARD = tekne + avlu → <b>tersane</b>",
"image_prompt": one English sentence describing a simple scene that illustrates the example sentence, no text in the image.`}
function hintHtml(h){return`<div class="hint" style="margin:14px 6px 4px;padding:10px 12px;border-radius:12px;font-size:17px;line-height:1.45;text-align:left;background:rgba(242,194,0,.15);border-left:4px solid #f2c200;color:#a07800"><span style="display:block;font-size:13px;font-weight:bold;opacity:.8;margin-bottom:2px">💡 Hafıza ipucu</span>${h}</div>`}
const TOG='onclick="var t=this.nextElementSibling;t.style.display=(t.style.display==\'block\')?\'none\':\'block\'" style="cursor:pointer;font-size:15px;padding:0 4px;white-space:nowrap;opacity:.8"';
const safeB=s=>esc(String(s||'')).replace(/&lt;b&gt;/g,'<b>').replace(/&lt;\/b&gt;/g,'</b>').replace(/\n/g,'<br>');
// Yapay zekâ sonucunu kelimeye ve (varsa) not alanlarına uygula
function aiApply(k,r){const w=D.words[k];if(!w)return;const plainS=s=>String(s||'').replace(/<[^>]*>/g,'');
 if(r.tr)w.tr=plainS(r.tr);if(r.en)w.en=plainS(r.en);if(r.article)w.ar=plainS(r.article);if(r.pos)w.pos=r.pos;if(r.hint)w.hint=plainS(r.hint);
 if(r.sentence)w.ex=plainS(r.sentence).replace(/\s+/g,' ').trim();if(r.sentence_tr)w.extr=plainS(r.sentence_tr);
 const n=noteOf(w),m=D.models[n.mid],f=[...n.f],set=(name,v)=>{const i=m.flds.indexOf(name);if(i>=0&&v!=null)f[i]=v};
 set('Kelime',esc(w.w));
 if(r.sentence)set('Cümle',`<div>${safeB(r.sentence)} <span ${TOG}>🇹🇷</span><span style="display:none;font-size:16px;font-style:italic;opacity:.85;margin:2px 0 4px">${safeB(r.sentence_tr)}</span></div>`);
 if(r.tr)set('Türkçe',safeB(r.tr));if(r.en)set('İngilizce',esc(plainS(r.en)));
 set('Etiketler',`${'⭐'.repeat(Math.max(1,Math.min(3,+r.freq||1)))} ${esc(r.pos||'')}${r.cefr?' · '+esc(r.cefr):''}${r.category?' · '+esc(r.category):''}${r.article?' · '+esc(r.article):''}${r.hint?hintHtml(safeB(r.hint)):''}`);
 w.note={...(w.note||{}),mid:n.mid,f,ord:w.note&&w.note.ord||0};w.aiPrompt=r.image_prompt||w.aiPrompt;save()}
async function aiImage(k){const w=D.words[k],c=aiCfg();if(!c.img)throw new Error('Resim modeli seçili değil. ⚙️ Ayarlar → Modelleri getir.');
 const scene=w.aiPrompt||`A simple scene illustrating: ${w.ex||w.w}`,prompt=`${scene} Warm hand-drawn storybook illustration, soft watercolor and ink, friendly characters, clean background, portrait orientation, absolutely no text or letters in the image.`;
 const body=g=>({contents:[{role:'user',parts:[{text:prompt}]}],generationConfig:Object.assign({responseModalities:['IMAGE']},g)});let j;
 try{j=await gemFetch(`models/${c.img}:generateContent`,body({imageConfig:{aspectRatio:'3:4'}}))}catch(e){j=await gemFetch(`models/${c.img}:generateContent`,body({}))}
 const part=((j.candidates||[])[0]?.content?.parts||[]).find(p=>p.inlineData||p.inline_data);if(!part)throw new Error('Resim üretilemedi (model resim döndürmedi).');
 const d=part.inlineData||part.inline_data,bin=atob(d.data),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
 const blob=await shrink(new Blob([u],{type:d.mimeType||d.mime_type||'image/png'})),name='ai-'+Date.now()+'-'+(w.w||'img').replace(/[^\p{L}\p{N}]+/gu,'_').slice(0,30)+'.jpg';await putImgs([[name,blob]]);
 const n=noteOf(w),m=D.models[n.mid],i=m.flds.indexOf('Resim'),f=[...n.f];if(i>=0)f[i]=`<img src="${name}">`;w.note={...(w.note||{}),mid:n.mid,f,ord:w.note&&w.note.ord||0};w.imgs=[name];w.img=name;save();return name}
// Okumadaki kelime kartı için
async function aiForSheet(word,src,l,k){const b=$('#aib');if(b){b.disabled=true;b.textContent='✨ Düşünüyor…'}
 try{const sent=sentenceOf(src||'',word)||'',r=await aiJson(cardPrompt(word,sent,l)),set=(id,v)=>{const e=$('#'+id);if(e&&v)e.value=String(v).replace(/<[^>]*>/g,'')};
  set('tr',r.tr);set('en',r.en);if(r.lemma&&r.lemma.toLowerCase()!==word.toLowerCase()){set('w',r.lemma);const d=$('#w')&&$('#w').closest('details');if(d)d.open=true}if(l==='de')set('ar',r.article);
  const st=$('#str');if(st&&r.sentence_tr)st.textContent='🇹🇷 '+r.sentence_tr.replace(/<[^>]*>/g,'');const pe=$('#pos');if(pe&&r.pos)pe.textContent=r.pos+(r.cefr?' · '+r.cefr:'');
  window._aiLast={k,r};if(b){b.textContent='✨ '+aiName()+' dolduruldu';}}
 catch(e){if(b){b.disabled=false;b.textContent='✨ '+aiName()}toast(e.message)}}
// Toplu doldurma (kart tarayıcısından)
async function aiBulk(keys,withImg){const m=$('#bm2');let ok=0,bad=0;for(let i=0;i<keys.length;i++){const k=keys[i],w=D.words[k];if(!w)continue;m.innerHTML=`<div class="box">✨ ${i+1}/${keys.length}: <b>${esc(w.w)}</b>…</div>`;
  try{const r=await aiJson(cardPrompt(w.w,w.ex||'',k.slice(0,2)));aiApply(k,r);if(withImg)await aiImage(k);ok++}catch(e){bad++;if(/key|anahtar|API_KEY|permission|quota/i.test(e.message)){m.innerHTML=`<div class="box">Durdu: ${esc(e.message)}</div>`;break}}}
 toast(`✨ ${ok} kart dolduruldu${bad?', '+bad+' hata':''}`);draw()}
// Ayarlar ekranı
function settingsScreen(v){const c=aiCfg(),pv=aiProv();v.innerHTML=`<div class="phead"><button onclick="go('lib')" title="Kütüphane">←</button><b>⚙️ Ayarlar</b></div>
 <div class="box"><h3>✨ Yapay zekâ</h3><small class="sub">Anlam bulma ve kart doldurma hangisiyle yapılsın? Resim üretme her zaman Gemini ile.</small>
 <div class="sorow"><button class="${pv==='claude'?'on':''}" onclick="aiSetProv('claude')">🤖 Claude</button><button class="${pv==='gemini'?'on':''}" onclick="aiSetProv('gemini')">✨ Gemini</button></div></div>
 <div class="box"><h3>🤖 Claude</h3><small class="sub">Anahtar yalnızca bu telefonda saklanır; yedeğe ve GitHub'a girmez. Claude API kullanımı Claude aboneliğinden ayrı, console.anthropic.com'daki krediyle ödenir.</small>
 <label>Claude API anahtarı<input id="cak" type="password" autocomplete="off" value="${esc(c.ckey||'')}" placeholder="sk-ant-…"></label>
 <div class="row"><button onclick="cKeySave()">Kaydet</button><button onclick="cLoadModels()">Modelleri getir</button></div>
 <label>Model<select id="cam">${(c.clist||[c.cmodel||'claude-haiku-5-5']).map(n=>`<option ${n===(c.cmodel||'claude-haiku-5-5')?'selected':''}>${esc(n)}</option>`).join('')}</select></label>
 <div class="row"><button onclick="cModelSave()">Modeli kaydet</button><button onclick="aiTest('claude')">Dene</button></div><div id="cim"></div>
 <small class="sub">Anahtarı almak için: console.anthropic.com → API Keys → Create Key. Önerilen model: Haiku (hızlı ve ucuz).</small></div>
 <div class="box"><h3>✨ Gemini</h3><small class="sub">Anahtar yalnızca bu telefonda saklanır; yedek dosyasına ve GitHub'a girmez. Kullanım ücreti Google hesabından ödenir; Google AI Studio'da harcama sınırı koymanı öneririm.</small>
 <label>API anahtarı<input id="aik" type="password" autocomplete="off" value="${esc(c.key||'')}" placeholder="AIza…"></label>
 <div class="row"><button onclick="aiKeySave()">Kaydet</button><button onclick="aiLoadModels()">Modelleri getir</button></div>
 <label>Metin modeli<select id="aitm">${(c.txtList||[c.txt||'gemini-flash-latest']).map(n=>`<option ${n===c.txt?'selected':''}>${esc(n)}</option>`).join('')}</select></label>
 <label>Resim modeli<select id="aiim"><option value="">— resim üretme kapalı —</option>${(c.imgList||(c.img?[c.img]:[])).map(n=>`<option ${n===c.img?'selected':''}>${esc(n)}</option>`).join('')}</select></label>
 <div class="row"><button onclick="aiModelSave()">Modeli kaydet</button><button onclick="aiTest('gemini')">Dene</button></div><div id="aim"></div>
 <small class="sub">Anahtarı almak için: aistudio.google.com → Get API key.</small></div>
 <div class="box"><h3>🔊 Ses testi</h3><small class="sub">Otomatik okuma sorununu bulmak için. Her düğmeye bas, duyup duymadığını not et.</small><div id="sndt"></div></div>`;sndDiag()}
function aiKeySave(){const c=aiCfg();c.key=$('#aik').value.trim();aiSave(c);$('#aim').textContent=c.key?'✅ Anahtar kaydedildi.':'Anahtar silindi.'}
async function aiLoadModels(){aiKeySave();const m=$('#aim');m.textContent='Modeller getiriliyor…';try{const r=await aiModels(),c=aiCfg();c.txtList=r.txt;c.imgList=r.img;if(!c.txt||!r.txt.includes(c.txt))c.txt=r.defTxt;if(!c.img||!r.img.includes(c.img))c.img=r.defImg||'';aiSave(c);draw();$('#aim').textContent=`✅ ${r.txt.length} metin, ${r.img.length} resim modeli bulundu.`}catch(e){m.textContent='Hata: '+e.message}}
function aiModelSave(){const c=aiCfg();c.txt=$('#aitm').value;c.img=$('#aiim').value;aiSave(c);$('#aim').textContent='✅ Model kaydedildi.'}
async function aiTest(pv){const c=aiCfg(),old=c.prov;c.prov=pv;aiSave(c);const m=$(pv==='claude'?'#cim':'#aim');m.textContent='Deneniyor…';try{const r=await aiJson(cardPrompt('get the hang of','Driving is hard, but you will get the hang of it.','en'));m.innerHTML=`✅ Çalışıyor: <b>get the hang of</b> = ${esc(String(r.tr||'').replace(/<[^>]*>/g,''))}<br><small>${esc(String(r.hint||'').replace(/<[^>]*>/g,''))}</small>`}catch(e){m.textContent='Hata: '+e.message}finally{const d=aiCfg();d.prov=old;aiSave(d)}}
// Ses tanı: hangi yöntem telefonda çalışıyor?
function sndDiag(){const box=$('#sndt');if(!box)return;let vs=[];try{vs=speechSynthesis.getVoices()}catch(e){}
 const has=l=>vs.filter(v=>v.lang.toLowerCase().replace('_','-').startsWith(l)).length;
 box.innerHTML=`<small class="sub">speechSynthesis: ${'speechSynthesis'in window?'var':'YOK'} · ses sayısı: ${vs.length} (EN ${has('en')}, DE ${has('de')}, TR ${has('tr')})</small>
 ${[['a','1) Uygulama: hemen oku'],['b','2) Uygulama: 1 sn sonra oku'],['c','3) Uygulama: 3 sn sonra oku'],['d','4) Kart çerçevesi: kendiliğinden oku'],['e','5) Kart çerçevesi: dokununca oku']].map(([id,t])=>`<div class="sdrow"><button onclick="sdRun('${id}')">${t}</button><span id="sd${id}">–</span></div>`).join('')}<div id="sdf"></div>`}
function sdSay(id,delay){const el=$('#sd'+id);el.textContent='bekleniyor…';setTimeout(()=>{try{const u=new SpeechSynthesisUtterance('Test '+id.toUpperCase()+'. Hello.');u.lang='en-US';const v=pickVoice('en-US');if(v)u.voice=v;
 u.onstart=()=>el.textContent='✅ başladı';u.onerror=e=>el.textContent='❌ hata: '+(e.error||'?');u.onend=()=>{if(el.textContent==='bekleniyor…')el.textContent='⚠️ bitti ama başlamadı'};speechSynthesis.speak(u);setTimeout(()=>{if(el.textContent==='bekleniyor…')el.textContent='❌ hiç başlamadı (sessiz)'},4000)}catch(e){el.textContent='❌ '+e.message}},delay)}
function sdRun(id){if(id==='a')return sdSay('a',0);if(id==='b')return sdSay('b',1000);if(id==='c')return sdSay('c',3000);
 const el=$('#sd'+id),auto=id==='d';el.textContent='bekleniyor…';
 const s=`<script>function go(){try{var u=new SpeechSynthesisUtterance("Test ${id.toUpperCase()}. Frame.");u.lang="en-US";u.onstart=function(){parent.postMessage({sd:"${id}",r:"✅ başladı"},"*")};u.onerror=function(e){parent.postMessage({sd:"${id}",r:"❌ hata: "+e.error},"*")};speechSynthesis.speak(u)}catch(e){parent.postMessage({sd:"${id}",r:"❌ "+e.message},"*")}}${auto?'setTimeout(go,300)':''}<\/script>`;
 $('#sdf').innerHTML=`<iframe sandbox="allow-scripts" allow="autoplay" style="width:100%;height:${auto?0:60}px;border:1px solid var(--line);border-radius:8px" srcdoc='${(auto?'':'<button onclick="go()" style="font-size:18px;padding:10px">Buraya dokun</button>')+s.replace(/'/g,"&#39;")}'></iframe>`;
 setTimeout(()=>{if(el.textContent==='bekleniyor…')el.textContent=auto?'❌ hiç başlamadı (sessiz)':'çerçevedeki düğmeye dokun'},4000)}
addEventListener('message',e=>{if(e.data&&e.data.sd){const el=document.getElementById('sd'+e.data.sd);if(el)el.textContent=e.data.r}});

function aiSetProv(p){const c=aiCfg();c.prov=p;aiSave(c);draw()}
function cKeySave(){const c=aiCfg();c.ckey=$('#cak').value.trim();if(c.ckey&&!c.prov)c.prov='claude';aiSave(c);$('#cim').textContent=c.ckey?'✅ Anahtar kaydedildi.':'Anahtar silindi.'}
async function cLoadModels(){cKeySave();const m=$('#cim');m.textContent='Modeller getiriliyor…';try{const r=await antModels(),c=aiCfg();c.clist=r.list;if(!c.cmodel||!r.list.includes(c.cmodel))c.cmodel=r.def;aiSave(c);draw();$('#cim').textContent=`✅ ${r.list.length} model bulundu.`}catch(e){m.textContent='Hata: '+e.message}}
function cModelSave(){const c=aiCfg();c.cmodel=$('#cam').value;aiSave(c);$('#cim').textContent='✅ Model kaydedildi.'}
