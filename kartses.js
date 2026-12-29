// v1202 (Pilot 29.12 "Başka önerin var mı" → 1. öneri, "hünerlerini görelim"): SESLİ KART TEKRARI (L51).
// Playlist'te her dilin kendi "Sesli tekrar" listesi var; içinde tek satır: "Sesli kart tekrarı".
// Oynatınca o dilin zamanı gelen kartları (önce öğrenmedekiler, sonra tekrar zamanı gelenler), yoksa ya da azsa zayıf kartlar,
// o da azsa son eklenenler, en çok 20 kart okunur: kelime · 2 sn bekleme (hatırlamaya çalış) · Türkçe anlam · örnek cümle.
// Ekrana bakmadan, arabada dinlemek için. Dinlemek kartın seviyesini ve Lexi modu zamanlamasını DEĞİŞTİRMEZ (A6).
// Ses: Gemini anahtarı varsa Playlist'in metin okuma yolu (ekran kapalıyken de çalar); yoksa telefonun kendi sesi
// (kelime ve cümle dersin dilinde, anlam Türkçe sesle). Telefon sesiyle okurken ekran açık tutulur (tarayıcı kilitte telefon sesini durdurabilir).
(function(){
const MAX=20,FEW=8;
const NAME='Sesli kart tekrarı',LIST='Sesli tekrar';
const T=(v,n)=>String(v||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim().slice(0,n||400);
// kartın tek Türkçe anlamı (hikaye.js ile aynı yol: ilk anlam, ilk virgüle kadar)
function sense(tr){const s=T(tr,600);let a=(typeof senseList==='function'?(senseList(s)[0]||''):s.split(/\s+\/\s+|\n/)[0]).split(/[;,]/)[0];if(typeof cleanM==='function')try{a=cleanM(a)}catch(e){}return T(a,60)}
// örnek cümlenin ilk cümlesi
function exOf(w){let e=w.ex;if(Array.isArray(e))e=e[0];e=T(e,400);if(!e)return'';const m=e.match(/^.{12,220}?[.!?…](?=\s|$)/);return T(m?m[0]:e,220)}
const skip=w=>!w||!w.w||w.of&&!w.sn||w.src==='hatalar'||w.susp||String(w.w).length>40;
// sıra: öğrenmede/zamanı gelen > zayıf > son eklenen
function pick(l){const out=[],seen=new Set(),add=w=>{if(out.length>=MAX||skip(w))return;const k=w.w+'|'+sense(w.tr);if(seen.has(k))return;const tr=sense(w.tr);if(!tr)return;seen.add(k);out.push({w:T(w.w,40),tr,ex:exOf(w),src:w})};
 let cs=null;try{if(typeof cards==='function')cs=cards('@L:'+l)}catch(e){cs=null}
 if(!cs)cs=Object.entries(D.words||{}).filter(([,w])=>w&&w.l===l&&w.s===1).map(([k,w])=>[k,w,w.sc||{}]);
 cs=cs.filter(x=>x&&x[1]&&x[1].l===l&&!skip(x[1]));
 let eod=Date.now()+864e5;try{if(typeof dayStart==='function'&&typeof DAY!=='undefined')eod=dayStart(Date.now())+DAY}catch(e){}
 const dk='@L:'+l,s=x=>x[2]||{};
 const lrn=cs.filter(x=>(s(x).t===1||s(x).t===3)&&(s(x).due||0)<eod).sort((a,b)=>(s(a).due||0)-(s(b).due||0));
 const rev=cs.filter(x=>{if(s(x).t!==2)return false;try{if(typeof revDue==='function'&&!revDue(x,dk,eod))return false;else if(typeof revDue!=='function'&&(s(x).due||0)>=eod)return false;if(typeof lxWait==='function'&&lxWait(x))return false}catch(e){return(s(x).due||0)<eod}return true}).sort((a,b)=>(s(a).due||0)-(s(b).due||0));
 for(const x of lrn.concat(rev))add(x[1]);
 if(out.length<FEW){const sc=x=>(s(x).lapses||0)*2+(s(x).t===3?3:0);cs.filter(x=>sc(x)>0).sort((a,b)=>sc(b)-sc(a)).forEach(x=>add(x[1]))}
 if(out.length<FEW)cs.filter(x=>s(x).t>0).sort((a,b)=>(b[1].addAt||0)-(a[1].addAt||0)).forEach(x=>{if(out.length<FEW)add(x[1])});
 return out.map(({w,tr,ex})=>({w,tr,ex}))}
// Gemini sesiyle okunacak metin (Playlist'in metin okuma yolu bu metni okur)
const script=cs=>cs.map(c=>`${c.w}. … ${c.tr}. … ${c.ex?c.ex:c.w+'.'}`).join(' … ');
const C={};
function build(l){const cs=pick(l);return C[l]={id:'kt-'+l,l,n:NAME,kt:1,c:'',cards:cs,t:script(cs),at:Date.now()}}
// item: Playlist'in satırı için (önbellekten); fresh: oynatmadan hemen önce kartları yeniden seçer
window.lxKt={NAME,LIST,item:l=>C[l]||build(l),fresh:l=>build(l),pick,
 // ---- telefonun sesi
 P:null,
 play(t,o){this.stop();const S=this.P={t,o:o||{},i:Math.max(0,Math.min((o&&o.from)||0,t.cards.length-1)),seg:0,paused:false,tm:null,run:0};wake(true);go(S);return S},
 pause(){const S=this.P;if(!S||S.paused)return;S.paused=true;S.run++;clearTimeout(S.tm);try{speechSynthesis.cancel()}catch(e){}wake(false);S.o.onState&&S.o.onState(2)},
 resume(){const S=this.P;if(!S||!S.paused)return;S.paused=false;S.seg=0;wake(true);go(S)},
 skip(d){const S=this.P;if(!S)return;S.run++;clearTimeout(S.tm);try{speechSynthesis.cancel()}catch(e){}S.i=Math.max(0,Math.min(S.t.cards.length-1,S.i+(d<0?-1:1)));S.seg=0;if(!S.paused)go(S);else S.o.onCard&&S.o.onCard(S.i)},
 seek(f){const S=this.P;if(!S)return;S.run++;clearTimeout(S.tm);try{speechSynthesis.cancel()}catch(e){}S.i=Math.max(0,Math.min(S.t.cards.length-1,Math.floor(f*S.t.cards.length)));S.seg=0;if(!S.paused)go(S);else S.o.onCard&&S.o.onCard(S.i)},
 stop(){const S=this.P;this.P=null;if(S){S.run++;clearTimeout(S.tm)}try{speechSynthesis.cancel()}catch(e){}wake(false)},
 rate(r){if(this.P)this.P.o.rate=r}};
let WL=null;
async function wake(on){try{if(on){if(!WL&&navigator.wakeLock)WL=await navigator.wakeLock.request('screen')}else if(WL){const w=WL;WL=null;await w.release()}}catch(e){WL=null}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&lxKt.P&&!lxKt.P.paused)wake(true)});
function lang(l){try{return typeof lxLangTts==='function'&&(typeof lxLangIs!=='function'||lxLangIs(l))?lxLangTts(l):l}catch(e){return l}}
function say(S,txt,l,done){const run=S.run;let fin=false;const end=()=>{if(fin||run!==S.run||lxKt.P!==S)return;fin=true;done()};
 let t=txt;try{if(typeof lxSpeakClean==='function')t=lxSpeakClean(t)}catch(e){}if(!t){end();return}
 try{const u=new SpeechSynthesisUtterance(t),lg=lang(l);u.lang=lg;u.rate=(S.o.rate||1)*(l==='tr'?1:.95);const v=typeof pickVoice==='function'?pickVoice(lg):null;if(v){u.voice=v;u.lang=v.lang||lg}
  u.onend=end;u.onerror=e=>{const c=e&&e.error;if(c==='interrupted'||c==='canceled')return;end()};
  speechSynthesis.speak(u);
  // ses motoru takılırsa (bazı telefonlarda onend gelmez) uzunluğa göre sonraki adıma geç
  S.tm=setTimeout(end,Math.max(2500,t.length*140/(S.o.rate||1)))}catch(e){S.tm=setTimeout(end,1200)}}
function go(S){if(lxKt.P!==S||S.paused)return;const cs=S.t.cards,c=cs[S.i];if(!c){S.o.onEnd&&S.o.onEnd();return}
 S.o.onCard&&S.o.onCard(S.i);S.o.onState&&S.o.onState(1);const run=S.run,next=(ms,f)=>{clearTimeout(S.tm);S.tm=setTimeout(()=>{if(run===S.run&&lxKt.P===S&&!S.paused)f()},ms/(S.o.rate||1))};
 const step=()=>{const k=S.seg++;
  if(k===0)say(S,c.w,S.t.l,()=>next(2000,step));
  else if(k===1)say(S,c.tr,'tr',()=>next(700,step));
  else if(k===2&&c.ex)say(S,c.ex,S.t.l,()=>next(1300,step));
  else{S.seg=0;if(S.i+1<cs.length){S.i++;go(S)}else{wake(false);S.o.onEnd&&S.o.onEnd()}}};
 step()}
})();
