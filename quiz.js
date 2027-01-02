// Quizlet "Öğren" modu: seçilebilir tur boyu ve soru türü; yanlışlar tekrar sorulur.
function learnCount(){return Math.min(50,Math.max(1,Math.round(+so().learnCount||7)))}
function learnType(){return ['both','mc','wr'].includes(so().learnType)?so().learnType:'mc'}
function lsId(){const L=typeof lsnStudy==='function'&&lsnStudy();if(L&&L.lesson)return'L:'+(L.lesson.id||L.lesson.n);return tab=='study'?'D:'+studyDeck:'L:'+(D.texts[cur]&&D.texts[cur].id)}
function lsState(){D.ls=D.ls||{};return D.ls[lsId()]=D.ls[lsId()]||{lv:{}}}
const nrm=s=>String(s||'').toLowerCase().normalize('NFKC').replace(/[’`]/g,"'").replace(/[^\p{L}\p{N}' ]+/gu,' ').replace(/\s+/g,' ').trim();
function lev(a,b){const m=a.length,n=b.length,d=[...Array(n+1).keys()];for(let i=1;i<=m;i++){let p=d[0];d[0]=i;for(let j=1;j<=n;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[n]}
function firstMean(w){return(w.tr||w.en||'').split('\n')[0].split(' / ')[0].replace(/^\s*\d+[.)]\s*/,'')}
// Partial Fisher-Yates over virtual indices, without copying or shuffling
// the whole deck. Rejected candidates are still consumed, so sampling
// remains uniform without replacement even when meanings repeat.
function studySampleIndices(size,n,accept){
 const out=[],swap=new Map();let left=size;const limit=Math.min(size,Math.max(0,Math.trunc(n)||0));
 while(left&&out.length<limit){
  const pos=Math.floor(Math.random()*left),last=--left,idx=swap.get(pos)??pos,tail=swap.get(last)??last;
  if(pos!==last)swap.set(pos,tail);swap.delete(last);
  if(!accept||accept(idx))out.push(idx);
 }
 return out;
}
function studySample(list,n,accept){return studySampleIndices(list.length,n,accept?i=>accept(list[i]):null).map(i=>list[i])}
// Build one meaning index per test. Excluding an entire meaning group is
// then just sampling the remaining virtual indices, even for duplicate cards.
function studyMeaningSampler(list,keyOf){
 const groups=new Map(),ranges=new Map(),flat=[];
 for(const w of list){const key=keyOf(w);let g=groups.get(key);if(!g)groups.set(key,g=[]);g.push(w)}
 for(const [key,g] of groups){ranges.set(key,[flat.length,g.length]);for(const w of g)flat.push(w)}
 return (w,n)=>{const [start,count]=ranges.get(keyOf(w))||[flat.length,0];return studySampleIndices(flat.length-count,n).map(i=>flat[i<start?i:i+count])};
}
// Same first-match behavior as keyOf(), but a single index for result rows.
function studyResultKeys(words){const keys=new Map();for(const [k,w] of Object.entries(words))if(!keys.has(w))keys.set(w,k);return keys}
let onlyKeys=null;
// v964: Ayarlar satırı kalktı; ilerleme sorunun üstünde ince bir satırdır
/* v1264 (A38): ilerleme satırı bütün modlarda aynıdır: ince çubuk ve "3 / 7" */
function lxProg(i,n,t){i=Math.max(0,Math.min(i,n));return`<div class="lprog"${t?` title="${esc(t)}" aria-label="${esc(i+' / '+n+' · '+t)}"`:''}><div class="lbar"><i class="m" style="width:${n?100*i/n:0}%"></i></div><small>${i} / ${n}</small></div>`}
const lStrip=k=>typeof studyStrip==='function'?studyStrip(k,'lFeedback(false,true)'):dictBtn(k)+starBtn(k);
const lFit=()=>{if(typeof studyFit==='function')studyFit()},lPop=t=>{if(typeof studyPop==='function')studyPop(t)};
function learnPlay(p,all){p.classList?.remove('answered');
 // cevaptan sonra sözlük/ayar açılıp ekran yeniden çizilirse cevaplanmış soruda takılı kalmasın: sıradakine geçilir
 if(q&&q.learn&&q.answered){if(q.pend){if(typeof lxStudyRes==='function')lxStudyRes(q.pend,false);q.pend=null}q.cur=null;q.opts=null;q.answered=false}
 const wordKeys=new Map(Object.entries(D.words).map(([k,w])=>[w,k]));if(onlyKeys)all=all.filter(w=>onlyKeys.has(wordKeys.get(w)));const st=lsState(),keys=all.map(w=>wordKeys.get(w)).filter(Boolean),lv=k=>st.lv[k]||0,done=keys.filter(k=>lv(k)>=2).length,fam=keys.filter(k=>lv(k)===1).length;
/* v1087 (kılavuz A24): yarım kalan tur aynı soruyla sürer (v1267: 7 gün, öteki modlarla aynı); zayıf / yalnız yanlışlar turu ayrı tutulur */
 if((!q||!q.learn)&&!onlyKeys&&st.run){const r=st.run,K=new Set(keys);if(Date.now()-r.at<7*864e5&&r.limit===learnCount()&&r.asked<r.limit&&r.queue.length&&r.round.every(k=>K.has(k)))q={learn:true,queue:r.queue.slice(),round:r.round.slice(),limit:r.limit,asked:r.asked,ok:r.ok,bad:r.bad,cur:null};else delete st.run}
 if(!q||!q.learn){const pending=keys.filter(k=>lv(k)<2),limit=learnCount(),familiar=pending.filter(k=>lv(k)===1).slice(0,limit),fresh=pending.filter(k=>lv(k)===0),pick=familiar.concat((typeof ordNow==='function'?ordNow():so().ord)==='rnd'?studySample(fresh,limit-familiar.length):fresh.slice(0,Math.max(0,limit-familiar.length)));q={learn:true,queue:mix(pick),round:pick,limit:learnCount(),asked:0,ok:0,bad:0,cur:null}}
 const bar=(onlyKeys&&!(typeof mode!=='undefined'&&mode==='weak')?`<div class="fb bad" style="font-weight:400">Yalnızca testte yanlış yaptığın ${all.length} kelime <button class="link" style="width:auto" onclick="onlyKeys=null;q=null;draw()">Tümüne dön</button></div>`:'')+lxProg(Math.min(q.asked+1,q.limit),q.limit,`${done} öğrenildi, ${fam} tanıdık, ${keys.length-done-fam} yeni`);
 if(!keys.length){p.innerHTML='<div class="box">Bu ders/destede anlamı olan kelime yok.</div>';return}
 if(done===keys.length){p.innerHTML=`${bar}<div class="hero fin"><h2>🎉 Hepsini öğrendin!</h2>${keys.length===1?'Kelimeyi iki kez':keys.length+' kelimenin hepsini ikişer kez'} doğru bildin.</div><button class="known" onclick="lsState().lv={};q=null;draw()">↺ Baştan başla</button>${/* v1263 (A37): başlamayacak test önerilmez */(n=>n>=4?`<button onclick="setMode('test')">📝 Test ol</button>`:`<p class="sub">Test için en az 4 kelime gerekir; ${4-n} kelime daha ekle.</p>`)(all.filter(w=>firstMean(w)).length)}`;return}
 if(q.asked>=q.limit||!q.queue.length){const r=q.round;p.innerHTML=`${bar}<div class="box"><h3>Tur bitti</h3>✅ ${q.ok} doğru · ❌ ${q.bad} yanlış<ul class="rlist">${r.map(k=>{const w=D.words[k];return w?`<li><b>${studyHW(w)}</b> — ${esc(defOf(w))} <span>${lv(k)>=2?'🟢 öğrenildi':lv(k)===1?'🟡 tanıdık':'⚪ tekrar'}</span></li>`:''}).join('')}</ul></div><button class="known" onclick="q=null;draw()">▶ Sonraki tur</button>`;return}
 const k=q.cur||(q.cur=q.queue[0]),w=D.words[k];if(!w){q.queue.shift();q.cur=null;return learnPlay(p,all)}
 let written=learnType()==='wr'||(learnType()==='both'&&lv(k)===1);
 const sdM=written?'':sideFor('mc');if(!written){const side=sdM;if(!q.opts){const key=o=>side==='def'?defOf(o):studyTerm(o),answer=key(w),others=studySample(all,3,o=>{if(o===w)return false;const v=key(o);return!!v&&v!==answer});if(others.length<3&&typeof smDistract==='function'&&typeof smCands==='function'){/* az kelime varsa şıklar sözlükten tamamlanır; sorulan kelimeler yine yalnız dersin */const seen=new Set([answer,...others.map(key)]);for(const o of smDistract(w,all,12,side==='def'?'def':'')){const v=key(o);if(others.length>=3)break;if(!v||seen.has(v)||others.includes(o))continue;seen.add(v);others.push(o)}}q.opts=mix([w,...others])}/* v1263 (A37): yanlış şıkkı olmayan soru seçmeli sorulmaz, yazdırılır */if(q.opts.length<2)written=true}
 if(!written){const side=sdM;
  p.innerHTML=`${bar}<div class="box qbox">${lStrip(k)}${promptHtml(w,side,'')}</div><div class="opts">${q.opts.map((o,i)=>`<button class="opt" data-i="${i}">${esc(answerText(o,side))}</button>`).join('')}</div><div id="lf"></div>`;q.side=side;fill();lFit();
  p.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(q.answered)return;q.pick=+b.dataset.i;const o=q.opts[+b.dataset.i],ok=o===w;b.classList.add(ok?'ok':'bad');if(!ok)p.querySelectorAll('.opt').forEach(x=>{if(q.opts[+x.dataset.i]===w)x.classList.add('ok')});lFeedback(ok)})}
 else{const side=sideFor('wr');p.innerHTML=`${bar}<div class="box qbox">${lStrip(k)}${promptHtml(w,side,'')}</div><input id="la" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${side==='def'?'Anlamını yaz':lxLangTr(k.slice(0,k.indexOf(':')))+' karşılığı'}"><button class="known" id="lc">Kontrol et</button><div id="lf"></div>`;q.side=side;fill();lFit();
  const inp=$('#la');inp.focus();const chk=()=>{if(q.answered||!nrm(inp.value))return;const r=checkTyped(inp.value,w,side),cm=window.lxCaseMsg;lFeedback(r==='ok',false,r==='near'||r==='case',inp.value);/* v1192: doğruda kendiliğinden geçebilir, not toast'ta kalır */if(cm){if(r==='ok')toast(cm);else lxCaseNote('#lf',cm)}};$('#lc').onclick=chk;inp.onkeydown=e=>{if(e.key==='Enter')chk()}}
 if(typeof studyAuto==='function')studyAuto()}
function lRun(){try{const st=lsState();if(onlyKeys||!q||!q.learn)return;if(q.asked>=q.limit||!q.queue.length)delete st.run;else st.run={at:Date.now(),queue:q.queue.slice(),round:q.round.slice(),limit:q.limit,asked:q.asked,ok:q.ok,bad:q.bad}}catch(_){}}
function lFeedback(ok,skip,near,typed){if(q.answered)return;q.answered=true;q.asked++;const k=q.cur,w=D.words[k],st=lsState(),f=$('#lf'),box=typeof document!=='undefined'&&document.querySelector?document.querySelector('#p .opts'):null;if(typeof document!=='undefined'&&document.body)document.querySelector('#p')?.classList.add('answered');
 if(ok){q.ok++;st.lv[k]=Math.min(2,(st.lv[k]||0)+1);q.queue.shift();(typeof lxStudyRes==='function'&&lxStudyRes(k,true));lRun();save();lPop(['Harika!','Doğru!','Süper!','Aynen böyle!'][Math.random()*4|0]);const answeredRound=q;/* v1051 (A20): ayar kapalıyken Devam beklenir */if(typeof soAuto!=='function'||soAuto())setTimeout(()=>{if(q===answeredRound)lNext()},1100);else{if(box)box.querySelectorAll('.opt').forEach(x=>{if(q.opts[+x.dataset.i]!==w)x.hidden=true});f.innerHTML='<button class="known lx-devam" onclick="lNext()">Devam</button>';lFit()}return}
 q.prev=st.lv[k]||0;q.bad++;st.lv[k]=0;q.queue.shift();q.pend=skip||!typed?(typeof lxStudyRes==='function'&&lxStudyRes(k,false),null):k;q.queue.splice(Math.min(q.queue.length,2),0,k);lRun();save();
 // seçmelide doğru şık zaten yeşil: ilgisiz şıklar kapanır, yerlerine Devam gelir (sayfa uzamaz)
 /* v1179: yanlışta ya da Bilmiyorum'da seçenekler anlamlarıyla tek kutuda (woBox, Boşluk ile aynı) */if(box&&q.opts){const sel=typeof q.pick==='number'&&!skip?q.pick:-1,sd=q.side;box.querySelectorAll('.opt').forEach(x=>x.hidden=true);box.hidden=true;f.innerHTML=woBox(q.opts,w,sel,o=>sd==='def'?shortDef(o):studyTerm(o),'lNext()');lFit();return}
 if(box){box.querySelectorAll('.opt').forEach(x=>{if(q.opts[+x.dataset.i]===w)x.classList.add('ok');else if(!x.classList.contains('bad'))x.hidden=true});f.innerHTML='<button class="known lx-devam" onclick="lNext()">Devam</button>';lFit();return}
 f.innerHTML=`<div class="fb bad">${skip?'Sorun değil, öğrenmeye devam!':near?'Çok yaklaştın! Küçük bir harf hatası var.':'❌ Henüz değil.'}<div class="corr"><b>${studyHW(w)}</b> = ${esc(defOf(w))}</div>${typed&&!skip?`<small>Senin cevabın: ${esc(typed)}</small>`:''}</div><div class="row"><button class="known lx-devam" onclick="lNext()">Devam</button>${typed&&!skip?'<button onclick="lOverride()">Doğru saydır</button>':''}</div>`;lFit()}
function lOverride(){const k=q.cur,st=lsState(),i=q.queue.indexOf(k);q.pend=null;if(typeof lxStudyRes==='function')lxStudyRes(k,true);if(i>=0)q.queue.splice(i,1);st.lv[k]=Math.min(2,(q.prev||0)+1);q.bad--;q.ok++;lRun();save();lNext()}
function lNext(){if(!q||!q.learn)return;if(q.pend){if(typeof lxStudyRes==='function')lxStudyRes(q.pend,false);q.pend=null}q.cur=null;q.opts=null;q.pick=null;q.hold=null;q.answered=false;draw()}

// Quizlet "Eşleştir": 6 çift, süre, yanlışta +1 sn ceza, rekor
let mTimer=null;
function matchPlay(p,all){all=all.filter(w=>firstMean(w));if(all.length<2){p.innerHTML='<div class="box">Eşleştirme için anlamı olan en az 2 kelime gerekiyor.</div>';return}
 D.best=D.best||{};const id=lsId(),best=D.best[id];
 if(!q||!q.match){q={match:true,phase:'start'}}
 if(q.phase==='start'){p.innerHTML=`<div class="hero fin"><h2>⏱ Eşleştir</h2>Kelimeleri anlamlarıyla olabildiğince hızlı eşleştir. Her yanlış eşleşme <b>+1 saniye</b>.<div class="stats"><div><b>${best?fmtT(best):'–'}</b><small>rekorun</small></div><div><b>${Math.min(6,all.length)}</b><small>çift</small></div></div></div><button class="known" onclick="mStart()">▶ Başla</button>`;q.all=all;return}
 if(q.phase==='run'){p.innerHTML=`<div class="mhead"><b id="mtime">${fmtT(mNow())}</b><small>${q.left} çift kaldı${best?' · rekor '+fmtT(best):''}</small><button type="button" class="mfs mlang" onclick="mLang()" aria-label="Anlam dili">${(L=>L.en&&!L.tr?'🇬🇧':'🇹🇷')(soLangs())}</button><button type="button" class="mfs mre" onclick="lxTur.restart()" aria-label="Baştan başla" title="Baştan başla">↺</button><button type="button" class="mfs" onclick="mFull()" aria-label="${so().mfull?'Tam ekrandan çık':'Tam ekran'}">${so().mfull?'✕':'⛶'}</button></div><div class="mgrid">${q.tiles.map((t,i)=>`<button class="mt k${t.k||'m'} ${t.done?'gone':''} ${q.sel===i?'sel':''} ${t.bad?'wrong':''}" data-i="${i}" ${t.done?'disabled':''}>${t.img?`<img data-img="${esc(t.img)}" alt="">${t.cap?`<span class="mcap">${esc(t.cap)}</span>`:''}`:`<span class="mtx">${esc(t.txt)}</span>`}</button>`).join('')}</div>`;fill();mFitSoon();
  p.querySelectorAll('.mt').forEach(b=>b.onclick=()=>mPick(+b.dataset.i));return}
 const t=q.final,isRec=q.rec;p.innerHTML=`<div class="hero fin"><h2>${isRec?'🏆 Yeni rekor!':'✅ Bitti!'}</h2><div class="stats"><div><b>${fmtT(t)}</b><small>süren</small></div><div><b>${fmtT(D.best[id])}</b><small>rekorun</small></div><div><b>${q.miss}</b><small>yanlış (+${q.miss} sn)</small></div></div></div><button class="known" onclick="q={match:true,phase:'start'};mStart()">↺ Tekrar oyna</button>`}
const fmtT=ms=>(ms/1000).toFixed(1)+' sn';
const mNow=()=>q&&q.t0?Date.now()-q.t0+q.pen:0;
function shortDef(w){const s=String(defOf(w)||'').split(' · ')[0].split(/\s*[,;/]\s*/).filter(Boolean);let o=s[0]||'';if(s[1]&&(o+', '+s[1]).length<=28)o+=', '+s[1];return o.length>40?o.slice(0,38)+'…':o}
function mStart(){const all=q.all||pool().filter(w=>firstMean(w)),seen=new Set(),pick=[],lp=typeof lsnPick==='function'&&typeof lsnStudy==='function'&&lsnStudy()&&ordNow()==='level'?lsnMatch(all):null;for(const w of lp||mix(all)){const d=shortDef(w).toLowerCase(),t=String(studyTerm(w)).toLowerCase();if(seen.has('d'+d)||seen.has('t'+t))continue;seen.add('d'+d);seen.add('t'+t);pick.push(w);if(pick.length>=6)break}if(lp)lsnPick(pick,pick.length);
 q={match:true,phase:'run',all,pick,t0:Date.now(),pen:0,miss:0,left:pick.length,sel:null,tiles:mix(pick.flatMap((w,i)=>{const pic=so().pic&&hasPic(w),img=pic?(w.img||w.imgs[0]):'';const wordSide=pic&&so().picPair==='word';return[{i,txt:studyTerm(w),img,k:'w',cap:img&&!wordSide?w.w:''},{i,txt:wordSide?w.w:shortDef(w),k:wordSide?'w':'m'}]}))};
 mTimerGo();draw()}
function mTimerGo(){clearInterval(mTimer);mTimer=setInterval(()=>{const e=document.getElementById('mtime');if(!e||!q||q.phase!=='run'){clearInterval(mTimer);return}e.textContent=fmtT(mNow())},100)}
function mLang(){const o=so(),L=soLangs(),toEn=!(L.en&&!L.tr);L.tr=!toEn;L.en=toEn;soLangs();save();if(q&&q.pick)q.tiles.forEach(t=>{if(t.k==='m'&&!t.done)t.txt=shortDef(q.pick[t.i])});draw()}
function mFit(){document.querySelectorAll('#p .mt .mtx,#p .mt .mcap').forEach(s=>{const b=s.parentNode;s.style.fontSize='';let fs=parseFloat(getComputedStyle(s).fontSize)||16,n=0;while(n++<40&&fs>9&&(s.scrollWidth>s.clientWidth+1||b.scrollHeight>b.clientHeight+1)){fs-=1;s.style.fontSize=fs+'px'}})}
function mFitSoon(){if(typeof requestAnimationFrame==='function')requestAnimationFrame(()=>requestAnimationFrame(mFit))}
function mFull(){so().mfull=!so().mfull;save();draw()}
function mPick(i){const t=q.tiles[i];if(t.done)return;if(q.sel===null||q.sel===i){q.sel=q.sel===i?null:i;draw();return}
 const a=q.tiles[q.sel];if(a.i===t.i){a.done=t.done=true;q.left--;q.sel=null;/* v1013: Eşleştir de seviyeye işler; yanlış eşleştirilen kelime yanlış sayılır */try{const w=q.pick&&q.pick[t.i],k=w&&keyOf(w);if(k&&typeof lxStudyRes==='function')lxStudyRes(k,!(q.mb&&q.mb[t.i]))}catch(_){}
  if(!q.left){clearInterval(mTimer);q.final=mNow();const id=lsId();q.rec=!D.best[id]||q.final<D.best[id];if(q.rec)D.best[id]=q.final;q.phase='done';save()}draw();return}
 q.pen+=1000;q.miss++;q.mb=q.mb||{};q.mb[a.i]=q.mb[t.i]=1;a.bad=t.bad=true;const s=q.sel;q.sel=null;draw();setTimeout(()=>{if(!q||!q.tiles)return;q.tiles[s].bad=false;t.bad=false;draw()},450)}
