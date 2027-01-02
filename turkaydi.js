// v1267 (kılavuz A39, Pilot 02.01.2027: "Tamam olsun"): yarıda bırakılan çalışma turu kaldığı yerden sürer. Bütün modlar, diller ve desteler TEK yoldan geçer:
// Kart, Yaz, Boşluk, Cümle kur, Dikte, Söyle, Gramer, Zayıf, Eşleştir, Test. Öğren kendi kaydını kullanır (quiz.js lRun), dersten açılan Kart D.fcPos'u (A16). Hızlı tur sürelidir, hep baştan başlar.
// Tur, çalışmadan çıkınca / mod değişince / uygulama arkaya gidince yazılır; biten tur silinir. Kayıt yalnız bu cihazdadır (localStorage), veriye ve eşitlemeye girmez; cevaplar zaten her soruda kaydedilir.
(function(){
const LS='lexora-tur',KEEP=7*864e5,MAX=14,WIN=300,LIST=['fc','write','cloze','build','dict','say'];
let T=null;
const rd=()=>{try{return JSON.parse(localStorage.getItem(LS)||'{}')||{}}catch(_){return{}}};
const wr=S=>{try{const k=Object.keys(S).sort((a,b)=>S[b].at-S[a].at).slice(0,MAX),o={};k.forEach(x=>o[x]=S[x]);localStorage.setItem(LS,JSON.stringify(o))}catch(_){}};
const hash=a=>{let h=5381;for(const s of a)for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return a.length+'.'+h.toString(36)};
// Hangi listenin turu: ders / sözlükten seçilenler / deste. Başka liste ya da başka sıra ayarı eski turu getirmez.
function ctx(){if(tab!=='study'||mode==='learn'||mode==='fast')return'';const s=lessonWordStudy;let c;
 if(s&&s.dict)c='S:'+hash(s.keys||[]);
 else if(s){const id=s.lesson&&s.lesson.id;if(!id||mode==='fc'||mode==='build')return'';c='L:'+id+(s.lv!=null?':'+s.lv:'')}
 else c='D:'+studyDeck+(window.lxPlanOnly&&lxPlanOnly.d===studyDeck?':plan:'+dkey():'');
 return[mode,c,mode==='gram'?'':(so().star?'y':'')+ordNow(),mode==='match'?[so().pic&&so().img?1:0,so().picPair||''].join(''):''].join('|')}
function keyer(ws){const need=new Set(ws),m=new Map();for(const k in D.words){const w=D.words[k];if(need.has(w)&&!m.has(w)){m.set(w,k);if(m.size===need.size)break}}return w=>m.get(w)}
const has=a=>a.every(Boolean);
// Oturumu saklanacak hâle getirir; başlanmamış ya da bitmiş turda null
function pack(z,m){
 if(m==='gram'){if(z.sm!=='gram')return null;const i=z.i+(z.done?1:0);return i>0&&i<z.list.length?{g:z.gr,l:z.list,i,ok:z.ok,bad:z.bad,res:z.res||{}}:null}
 if(m==='build'&&z.game){const i=z.i+(z.done?1:0);return i>0&&i<z.list.length?{game:z.game,lv:z.lv,l:z.list,i,ok:z.ok,bad:z.bad,wr:z.wrong.map(w=>z.list.indexOf(w)),retry:z.retry}:null}
 if(LIST.includes(m)){if(!z.list||(z.sm||m)!==m)return null;const i=z.i+(z.done||z.wait?1:0),n=z.list.length;if(!(i>0&&i<n))return null;
  /* Kart ve Yaz'da liste bütün destedir (on binlerce kelime): yalnız yakın çevresi saklanır */const a=Math.max(0,i-20),L=z.list.slice(a,i+WIN),W=z.wrong||[],K=keyer([...L,...W]),l=L.map(K);if(!has(l))return null;
  return{l,a,n,i,ok:z.ok,bad:z.bad||0,wr:W.map(K).filter(Boolean),res:z.res}}
 if(m==='weak'){if(!z.learn)return null;return z.asked>0&&z.asked<z.limit&&z.queue.length?{q:z.queue,r:z.round,lim:z.limit,as:z.asked,ok:z.ok,bad:z.bad}:null}
 if(m==='match'){if(z.phase!=='run'||!(z.miss||z.left<z.pick.length))return null;const p=z.pick.map(keyer(z.pick));return has(p)&&z.left?{p,t:z.tiles.map(x=>({...x,bad:false})),el:Date.now()-z.t0,pen:z.pen,miss:z.miss,left:z.left,mb:z.mb}:null}
 if(m==='test'){if(z.phase!=='run'||!Object.values(z.ans).some(v=>v!==''&&v!=null))return null;const all=z.qs.flatMap(x=>[x.w,x.shown,...(x.items||[]),...(x.opts||[])]).filter(Boolean),K=keyer(all);if(!has(all.map(K)))return null;
  return{qs:z.qs.map(x=>({...x,w:x.w&&K(x.w),shown:x.shown&&K(x.shown),items:x.items&&x.items.map(K),opts:x.opts&&x.opts.map(K)})),ans:z.ans}}
 return null}
function unpack(r,m,all){const W=k=>D.words[k];
 if(m==='gram')return r.g===gramLang()?{sm:'gram',gr:r.g,list:r.l,i:r.i,ok:r.ok,bad:r.bad,res:r.res}:null;
 if(r.game)return m==='build'&&!lessonWordStudy&&r.game===sbGameLang()?{sm:'build',game:r.game,lv:r.lv,list:r.l,i:r.i,ok:r.ok,bad:r.bad,wrong:r.wr.map(i=>r.l[i]).filter(Boolean),retry:r.retry}:null;
 if(LIST.includes(m)){if(m==='build'&&!(lessonWordStudy&&lessonWordStudy.dict))return null;const ok=m==='cloze'?w=>smBlank(w):m==='build'?w=>sbTokens(w):()=>true,A=new Set(all),L=[],at=r.i-r.a;let i=r.i;
  /* sorulmuş kelime listede kalır (sayı kaymasın); sıradakilerden silinen, bilinen yapılan ya da cümlesi değişip sorulamayan atlanır */r.l.forEach((k,j)=>{const w=W(k);if(j<at){if(w)L.push(w);else i--}else if(w&&A.has(w)&&ok(w))L.push(w)});
  if(LIST.indexOf(m)<2&&r.n>r.l.length){const S=new Set(L),rest=mix(all.filter(w=>!S.has(w)));L.unshift(...rest.splice(0,r.a));i=Math.min(i,L.length);L.push(...rest)}
  if(!(i>=0&&i<L.length))return null;const z={list:L,i,ok:r.ok,flip:false};return LIST.indexOf(m)<2?Object.assign(z,r.res?{res:r.res}:{}):Object.assign(z,{sm:m,bad:r.bad,wrong:r.wr.map(W).filter(Boolean)})}
 if(m==='weak')return r.r.every(W)?{learn:true,queue:r.q,round:r.r,limit:r.lim,asked:r.as,ok:r.ok,bad:r.bad,cur:null}:null;
 if(m==='match'){const p=r.p.map(W);if(!has(p))return null;mTimerGo();return{match:true,phase:'run',all:all.filter(w=>firstMean(w)),pick:p,t0:Date.now()-r.el,pen:r.pen,miss:r.miss,left:r.left,sel:null,tiles:r.t,mb:r.mb}}
 if(m==='test'){let bad=0;const w=k=>{const v=W(k);if(!v)bad=1;return v},qs=r.qs.map(x=>({...x,w:x.w&&w(x.w),shown:x.shown&&w(x.shown),items:x.items&&x.items.map(w),opts:x.opts&&x.opts.map(w)}));return bad?null:{test:true,phase:'run',qs,ans:r.ans}}
 return null}
function put(){if(!T)return;try{const S=rd(),r=pack(T.q,T.m);if(r){r.at=Date.now();S[T.c]=r}else if(S[T.c])delete S[T.c];else return;wr(S)}catch(e){console.warn('tur',e)}}
window.lxTur={
 get(all){try{if(mode==='gram'&&window.__grFocus)return null;const c=ctx(),r=c&&rd()[c];if(!r||!(Date.now()-r.at<KEEP))return null;const z=unpack(r,mode,all);if(z)toast('Kaldığın yerden sürüyor',1800);return z}catch(e){console.warn('tur',e);return null}},
 leave(){if(T&&T.q!==q){put();T=null}},
 note(){try{const c=q&&ctx();T=c?{q,m:mode,c}:null}catch(_){T=null}},
 drop(){try{const c=T?T.c:ctx(),S=rd();T=null;if(c&&S[c]){delete S[c];wr(S)}}catch(_){}},
 restart(){lxTur.drop();clearInterval(mTimer);try{closeStudySettings()}catch(_){}q=null;draw()},
 /* ayarlar penceresindeki düğme yalnız tur sürerken görünür */on(){return!!(T&&T.q===q&&pack(q,mode))}
};
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')put()});addEventListener('pagehide',put);
})();
