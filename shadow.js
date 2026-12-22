// v796: "Dinle ve tekrar et" okuma modu (shadowing). Cümle modunun üstünde çalışır: cümle okunur → susar, süre çubuğu dolarken kullanıcı söyler → yine okunur ya da sıradaki cümle.
// Metin dersinde telefonun sesi, sesli/videolu derste dersin kendi sesi. Ayar: D.shad {n: her cümle kaç kez, hide: metni gizle, k: söyleme süresi çarpanı}. Bütün dillerde aynı.
(function(){
let S=null;// {id,vid,i,r,ph:'listen'|'say'|'pause',t0,dur,run,t}
const cfg=()=>Object.assign({n:2,hide:false,k:1.4},D.shad||{}),set=o=>{D.shad={...cfg(),...o};saveUi();paint()};
const x=()=>D.texts[cur],inMode=()=>S&&x()&&x().id===S.id&&(S.vid?tab==='vlesson'&&D.vlMode==='sent':tab==='lesson'&&mode==='sent');
const count=()=>S.vid?(x().cues||[]).length:sentsOf(x()).length,at=()=>{if(!S.vid)return x().si||0;let t=null;try{t=yp.getCurrentTime()}catch(_){}if(!Number.isFinite(t))return Math.max(0,vlIdx);const cs=x().cues;let i=0;while(i+1<cs.length&&vlCueTime(cs[i+1])<=t+.05)i++;return i};
const text=()=>{if(S.vid)return x().cues[S.i].t;const[a,b]=sentsOf(x())[S.i];return x().t.slice(a,b).trim()};
const wait=ms=>{const s=S;clearTimeout(s.t);s.t=setTimeout(()=>{if(S===s)tick()},ms)};
function hush(){try{speechSynthesis.cancel()}catch(_){}if(S&&S.vid)vlPause()}
function show(i){S.i=i;if(S.vid){vlIdx=i;vlShowAny(i,true);vlProgress(i,count())}else if((x().si||0)!==i){x().si=i;try{x().pg=pageOfPos(x(),sentsOf(x())[i][0])}catch(_){}saveUi();draw()}}
function listen(){S.ph='listen';S.t0=Date.now();S.began=0;if(S.vid){const cs=x().cues;S.end=vlCueEnd(cs,S.i);vlSeek(S.i,null);try{yp.setPlaybackRate(D.vspd||1)}catch(_){}}else speak(text(),x().l,D.rspd||1);paint();wait(120)}
function say(){const len=S.began?(Date.now()-S.began)/1000:2;S.ph='say';S.t0=Date.now();S.dur=Math.round(1000*Math.min(20,Math.max(2,len*cfg().k+.6)));paint();wait(S.dur)}
function next(){if(S.r+1<cfg().n){S.r++;return listen()}if(S.i+1>=count()){toast('🎉 Dersin bütün cümlelerini söyledin');return stop()}S.r=0;show(S.i+1);listen()}
function tick(){if(!inMode())return stop();if(S.ph==='say')return next();if(S.ph!=='listen')return;const el=Date.now()-S.t0;
 if(S.vid){let t=0,on=false;try{t=yp.getCurrentTime()||0;on=yp.getPlayerState()===1}catch(_){}const a=vlCueTime(x().cues[S.i]);if(on&&!S.began&&t>=a-.4&&t<S.end)S.began=Date.now();if(S.began&&t>=S.end-.06||!S.began&&el>15000){vlPause();if(!S.began){toast('Ses başlamadı, ▶ ile yeniden dene');S.ph='pause';return paint()}return say()}return wait(60)}
 const sp=speechSynthesis.speaking||speechSynthesis.pending;if(sp&&!S.began)S.began=Date.now();if(S.began&&!sp&&el>300)return say();if(!S.began&&el>4000){S.began=Date.now()-text().split(/\s+/).length*420;return say()}wait(100)}
function paint(){let b=document.getElementById('shad');if(!S){if(b)b.remove();document.body.classList.remove('shad','shad-hide');return}
 if(!b){b=document.createElement('section');b.id='shad';b.setAttribute('aria-label','Dinle ve tekrar et');document.body.append(b)}const c=cfg();document.body.classList.add('shad');document.body.classList.toggle('shad-hide',!!c.hide&&S.ph==='listen');
 b.dataset.ph=S.ph;b.innerHTML=`<div class="sh-t"><b role="status">${{listen:'🔊 Dinle',say:'🎙 Şimdi sen söyle',pause:'⏸ Duraklatıldı'}[S.ph]}</b><small>Cümle ${S.i+1} / ${count()} · ${S.r+1}. tekrar / ${c.n}</small><button type="button" class="sh-x" onclick="lxShadow.stop()" aria-label="Modu kapat">${lxIcon('close','solo')}</button></div><div class="sh-bar"><i ${S.ph==='say'?`style="animation-duration:${S.dur}ms"`:''}></i></div>
 <div class="sh-b"><button type="button" onclick="lxShadow.go(-1)" aria-label="Önceki cümle">${lxIcon('previous','solo')}</button><button type="button" onclick="lxShadow.again()" aria-label="Cümleyi yeniden dinle">${lxIcon('repeat','solo')}</button><button type="button" class="sh-p" onclick="lxShadow.toggle()" aria-label="${S.ph==='pause'?'Devam et':'Duraklat'}">${lxIcon(S.ph==='pause'?'play':'pause','solo')}</button><button type="button" onclick="lxShadow.go(1)" aria-label="Sonraki cümle">${lxIcon('next','solo')}</button></div>
 <div class="sh-o"><button type="button" onclick="lxShadow.reps()">Tekrar: ${c.n}</button><button type="button" onclick="lxShadow.time()">Söyleme süresi: ${c.k<1.3?'kısa':c.k>1.6?'uzun':'normal'}</button><button type="button" aria-pressed="${!!c.hide}" onclick="lxShadow.hide()">Dinlerken metin: ${c.hide?'gizli':'açık'}</button></div>`}
function stop(){if(!S)return;clearTimeout(S.t);hush();S=null;paint()}
window.lxShadow={start(){const l=x();if(!l)return;const vid=tab==='vlesson';try{vid?vlPause():rdStop()}catch(_){}if(vid){if(!(l.cues||[]).length){toast('Bu derste cümle zamanı yok');return}if(D.vlMode!=='sent')vlSetMode('sent')}else if(mode!=='sent'){l.si=null;setMode('sent')}S={id:l.id,vid,i:0,r:0};S.i=Math.min(at(),count()-1);show(S.i);listen()},
 stop,on:()=>!!S,toggle(){if(!S)return;if(S.ph==='pause'){S.r=0;show(S.i);listen()}else{clearTimeout(S.t);hush();S.ph='pause';paint()}},
 again(){if(S){clearTimeout(S.t);hush();listen()}},go(d){if(!S)return;clearTimeout(S.t);hush();S.r=0;show(Math.max(0,Math.min(count()-1,S.i+d)));listen()},
 reps(){set({n:cfg().n%4+1})},time(){const k=cfg().k;set({k:k<1.3?1.4:k>1.6?1:2})},hide(){set({hide:!cfg().hide})}};
// ders kapanınca ya da mod değişince kendiliğinden durur
setInterval(()=>{if(S&&!inMode())stop()},500);
})();
