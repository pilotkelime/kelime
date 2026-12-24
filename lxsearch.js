// v888 (Pilot): BÜTÜN ARAMA KUTULARI TEK KALIP. Solda büyüteç, içinde ne yazılacağını söyleyen ipucu (sığmazsa sola akar),
// sağda mikrofon (sesli arama); yazı yazılınca mikrofonun yerinde ✕. Sözlükteki kutu (#dq, lemma.js) bu kalıbın ilk örneğidir ve kendi kodunu korur.
// Yeni bir arama kutusu eklenirken şablonda yalnız lxSq({...}) çağrılır; dil, tema ve ekran ayrımı yoktur.
//   lxSq({cls:'dış kutu sınıfı (yoksa lxsq-box)', attrs:'input nitelikleri (id, value, oninput…)', hint:'ipucu', lens:false → büyüteç dışarıdan gelir})
(function(){
const H=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ico=n=>typeof lxIcon==='function'?lxIcon(n,'solo'):'';
const SR=()=>window.SpeechRecognition||window.webkitSpeechRecognition;
window.lxSq=function(o){o=o||{};const hint=H(o.hint||'Aradığınızı yazın');
 return`<label class="lxsq ${o.cls||'lxsq-box'}">${o.lens===false?'':typeof o.lens==='string'?o.lens:`<span class="lxsq-lens" aria-hidden="true">${ico('search')}</span>`}<span class="lxsq-f"><input type="search" ${o.attrs||''} placeholder="${hint}" autocomplete="off" enterkeyhint="search"><span class="lxsq-hint" aria-hidden="true"><span class="lxsq-run"><i>${hint}</i></span></span>${SR()?`<button type="button" class="lxsq-mic" onclick="lxSqVoice(this)" title="Sesli ara" aria-label="Sesli ara">${ico('mic')}</button>`:''}<button type="button" class="lxsq-clr${o.clr?' '+o.clr:''}" onmousedown="event.preventDefault()" onclick="lxSqClear(this)" title="Temizle" aria-label="Aramayı temizle">✕</button></span></label>`};
const inputOf=b=>{const f=b&&b.closest&&b.closest('.lxsq');return f?f.querySelector('input'):null};
const put=(i,v)=>{i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}))};
window.lxSqClear=function(b){const i=inputOf(b);if(!i)return;const id=i.id;put(i,'');const n=i.isConnected?i:(id&&document.getElementById(id));if(n)n.focus()};

// ---- ipucu: sığıyorsa durur, sığmıyorsa kesintisiz sola akar (sözlükteki dqHintFit ile aynı ölçü)
const seen=new WeakSet();let ro=null;
function fit(h){const run=h.firstElementChild,one=run&&run.firstElementChild;if(!one||!h.clientWidth)return;const w=one.offsetWidth,go=w>h.clientWidth+1;h.classList.toggle('go',go);
 if(go&&run.children.length<2)run.append(one.cloneNode(true));else if(!go&&run.children.length>1)run.lastElementChild.remove();
 if(go){run.style.setProperty('--sqw',w+48+'px');run.style.setProperty('--sqt',Math.round((w+48)/32)+2+'s')}}
function scan(){for(const h of document.querySelectorAll('.lxsq-hint')){if(seen.has(h))continue;seen.add(h);fit(h);if(window.ResizeObserver){ro=ro||new ResizeObserver(es=>{for(const e of es)if(e.target.isConnected)fit(e.target)});ro.observe(h)}}}
let q=false;const soon=()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;try{scan()}catch(e){}})};
window.lxSqFit=scan;
const start=()=>{try{new MutationObserver(soon).observe(document.body,{childList:true,subtree:true})}catch(e){}soon()};
if(document.body)start();else addEventListener('DOMContentLoaded',start);

// ---- sesli arama: ders dilinde dinler; 'Türkçe söyle' ile dil değişir. Bulunan söz kutuya yazılır ve arama kendiliğinden çalışır.
const VL=()=>typeof LX_VLANG!=='undefined'?LX_VLANG:{en:'en-US',de:'de-DE',ru:'ru-RU',el:'el-GR',tr:'tr-TR'};
const VN=()=>typeof LX_VNAME!=='undefined'?LX_VNAME:{en:'İngilizce',de:'Almanca',ru:'Rusça',el:'Yunanca',tr:'Türkçe'};
let rec=null,tgt=null;
const say=t=>{try{toast(t)}catch(e){}};
const cur=()=>{try{return lang()}catch(e){return'en'}};
const field=()=>{if(!tgt)return null;if(tgt.el&&tgt.el.isConnected)return tgt.el;const n=(tgt.id&&document.getElementById(tgt.id))||(tgt.sel&&document.querySelector(tgt.sel));if(n)tgt.el=n;return n||null};
function stop(){const r=rec;rec=null;try{r&&r.abort()}catch(e){}try{if(typeof lxVR!=='undefined'&&lxVR===r)lxVR=null}catch(e){}document.getElementById('lxsqv')?.remove();document.querySelectorAll('.lxsq-mic.on').forEach(b=>b.classList.remove('on'))}
window.lxSqVoiceStop=stop;
window.lxSqVoice=function(b,vl){const R=SR();if(!R)return say('Bu tarayıcı sesli aramayı desteklemiyor.');
 if(b){const i=inputOf(b);if(!i)return;if(rec&&!vl)return stop();const box=i.closest('.lxsq');tgt={el:i,id:i.id,sel:box&&box.dataset.sq?'.lxsq[data-sq="'+box.dataset.sq+'"] input':''}}
 if(!tgt)return;try{if(typeof lxVoiceStop==='function')lxVoiceStop()}catch(e){}if(rec){const o=rec;rec=null;try{o.abort()}catch(e){}}
 const l=vl||cur(),r=rec=new R();try{lxVR=r}catch(e){}r.lang=VL()[l]||l;r.interimResults=true;r.maxAlternatives=1;
 let bar=document.getElementById('lxsqv');if(!bar){bar=document.createElement('div');bar.id='lxsqv';bar.setAttribute('role','status');document.body.appendChild(bar)}
 const other=l==='tr'?cur():'tr';
 bar.innerHTML=`<span class="lxsqv-t"><span class="lxsqv-i" aria-hidden="true">${ico('mic')}</span><b id="lxsqvt">Dinliyorum… (${H(VN()[l]||l)})</b></span><span class="lxsqv-b"><button type="button" onclick="lxSqVoice(null,'${other}')">${H(VN()[other]||other)} söyle</button><button type="button" onclick="lxSqVoiceStop()">Vazgeç</button></span>`;
 const f=field();if(f){const m=f.closest('.lxsq')?.querySelector('.lxsq-mic');if(m)m.classList.add('on')}
 r.onresult=e=>{const x=e.results[e.results.length-1],t=String(x[0].transcript||'').trim().replace(/[.?!…]+$/,''),o=document.getElementById('lxsqvt');if(o)o.textContent=t||'…';
  if(x.isFinal&&t){rec=null;stop();const i=field();if(!i)return;put(i,t);const n=field();if(n&&n.form&&typeof n.form.requestSubmit==='function'){try{n.form.requestSubmit()}catch(_){}}}};
 r.onerror=e=>{if(rec!==r)return;const c=e&&e.error;stop();if(c!=='aborted')say(c==='not-allowed'||c==='service-not-allowed'?'Mikrofon izni gerekli: tarayıcı sorduğunda izin ver.':c==='no-speech'?'Ses duyulmadı. Yeniden dene.':c==='network'?'Sesli arama için internet gerekli.':'Sesli arama olmadı. Yeniden dene.')};
 r.onend=()=>{if(rec===r)stop()};try{r.start()}catch(e){stop();say('Sesli arama başlatılamadı.')}};
})();
