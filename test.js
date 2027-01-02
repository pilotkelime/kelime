// Quizlet "Test": ayar ekranı, karışık soru türleri (doğru/yanlış, çoktan seçmeli, yazma, eşleştirme), sonuç ve gözden geçirme.
const TT={tf:'Doğru / Yanlış',mc:'Çoktan seçmeli',wr:'Yazma',mt:'Eşleştirme'};
function tOpt(){return D.testOpt=D.testOpt||{n:10,types:{tf:true,mc:true,wr:true,mt:true}}}
function testPlay(p,all){all=all.filter(w=>firstMean(w));if(all.length<4){p.innerHTML='<div class="box">Test için anlamı olan en az 4 kelime gerekiyor.</div>';return}
 if(!q||!q.test)q={test:true,phase:'setup'};const o=tOpt();
 if(q.phase==='setup'){p.innerHTML=`<div class="box"><h3>📝 Test ayarları</h3><label>Soru sayısı (en fazla ${all.length})<input id="tn" type="number" min="1" max="${all.length}" value="${Math.min(o.n,all.length)}"></label>
  <b>Soru türleri</b>${Object.entries(TT).map(([k,n])=>`<label class="auto"><input type="checkbox" data-t="${k}" ${o.types[k]?'checked':''}> ${n}</label>`).join('')}<div id="tm"></div><button class="known" id="tgo">Testi başlat</button></div>`;
  $('#tgo').onclick=()=>{const types=Object.keys(TT).filter(k=>p.querySelector(`[data-t=${k}]`).checked);if(!types.length){$('#tm').textContent='En az bir soru türü seç.';return}
   o.n=Math.max(1,Math.min(all.length,+$('#tn').value||10));o.types=Object.fromEntries(Object.keys(TT).map(k=>[k,types.includes(k)]));save();q.qs=makeTest(all,o.n,types);q.ans={};q.phase='run';draw();scrollTo(0,0)};return}
 if(q.phase==='run'){let html='',no=0;const grp=t=>q.qs.filter(x=>x.t===t);
  for(const t of Object.keys(TT)){const qs=grp(t);if(!qs.length)continue;html+=`<h3 class="tsec">${TT[t]} <small>${t==='mt'?qs.reduce((a,x)=>a+x.items.length,0):qs.length} soru</small></h3>`;
   if(t==='mt'){for(const m of qs)html+=`<div class="box tq"><div class="mtl">${m.opts.map((o,i)=>`<div><b>${'ABCDE'[i]}</b> ${esc(defOf(o))}</div>`).join('')}</div>${m.items.map((w,i)=>`<div class="mtr"><span>${++no}. <b>${studyHW(w)}</b></span><select class="${q.ans['mt'+m.g+'_'+i]!=null?'on':''}" data-q="mt" data-i="${m.g}_${i}"><option value="">–</option>${m.opts.map((o,j)=>`<option value="${j}" ${q.ans['mt'+m.g+'_'+i]==j?'selected':''}>${'ABCDE'[j]}</option>`).join('')}</select></div>`).join('')}</div>`;continue}
   for(const x of qs){const id=x.id;no++;
    if(t==='tf')html+=`<div class="box tq"><small>${no}.</small><h3>${studyHW(x.w)}</h3><div class="tfm">${esc(defOf(x.shown))}</div><div class="row">${['Doğru','Yanlış'].map((n,i)=>`<button class="tb ${q.ans[id]===i?'on':''}" data-q="${id}" data-v="${i}">${n}</button>`).join('')}</div></div>`;
    if(t==='mc'){const sd=sideFor('mc');html+=`<div class="box tq qbox"><small>${no}.</small>${promptHtml(x.w,sd,'')}<div class="opts">${x.opts.map((o,i)=>`<button class="opt tb ${q.ans[id]===i?'on':''}" data-q="${id}" data-v="${i}">${esc(answerText(o,sd))}</button>`).join('')}</div></div>`}
    if(t==='wr')html+=`<div class="box tq qbox"><small>${no}.</small>${promptHtml(x.w,sideFor('wr'),'')}<input class="ti" data-q="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(q.ans[id]||'')}" placeholder="${sideFor('wr')==='def'?'Anlamını yaz':'Kelimeyi yaz'}"></div>`}}
  const answered=Object.keys(q.ans).length;
  p.innerHTML=html+`<button class="known" id="tsend">Testi gönder</button><button type="button" onclick="lxTur.restart()">↺ Yeni test</button><div id="tw"></div>`;
  p.querySelectorAll('.tb').forEach(b=>b.onclick=()=>{q.ans[b.dataset.q]=+b.dataset.v;b.parentNode.querySelectorAll('.tb').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',String(x===b))})});
  p.querySelectorAll('.ti').forEach(i=>i.oninput=()=>{q.ans[i.dataset.q]=i.value});
  p.querySelectorAll('select[data-q=mt]').forEach(s=>s.onchange=()=>{s.classList.toggle('on',s.value!=='');if(s.value==='')delete q.ans['mt'+s.dataset.i];else q.ans['mt'+s.dataset.i]=+s.value});
  $('#tsend').onclick=()=>{const total=q.qs.reduce((a,x)=>a+(x.t==='mt'?x.items.length:1),0),got=Object.keys(q.ans).filter(k=>q.ans[k]!==''&&q.ans[k]!=null).length;
   if(got<total&&!q.warned){q.warned=true;$('#tw').innerHTML=`<div class="fb bad">${total-got} soru boş. Yine de göndermek için tekrar bas.</div>`;return}grade2();q.phase='done';draw();scrollTo(0,0)};return}
 // sonuç
 const resultKeys=studyResultKeys(D.words),r=q.res,pc=Math.round(100*r.ok/r.total),msg=pc===100?'Mükemmel!':pc>=80?'Çok iyi!':pc>=50?'Fena değil, biraz daha çalış.':'Öğren modunda biraz çalışmaya ne dersin?';
 const row=x=>`<div class="box trow ${x.ok?'ok':'bad'}"><span>${x.ok?'✅':'❌'}</span><div><small>${TT[x.t]}</small><br>${starBtn(resultKeys.get(x.w))}<b>${studyHW(x.w)}</b> — ${esc(defOf(x.w))}${x.ok?'':`<br><small>Senin cevabın: ${esc(x.given||'boş')}</small>`}</div></div>`,bad=r.rows.filter(x=>!x.ok),good=r.rows.filter(x=>x.ok);// v918: önce yanlışlar, doğrular kapalı bölümde
 p.innerHTML=`<div class="hero fin"><h2>${pc}% · ${msg}</h2><div class="stats"><div><b>${r.ok}</b><small>doğru</small></div><div><b>${r.total-r.ok}</b><small>yanlış</small></div><div><b>${r.total}</b><small>soru</small></div></div></div>
 <div class="row"><button class="known" onclick="q={test:true,phase:'setup'};draw()">↺ Yeni test</button>${r.wrong.length?'<button onclick="wrongToLearn()">Yanlışları Öğren\'de çalış</button>':''}</div>
 ${bad.length?`<h3 class="tsec">Yanlışların <small>${bad.length}</small></h3>${bad.map(row).join('')}`:''}${good.length?`<details class="tgood"${bad.length?'':' open'}><summary>Doğruların <small>${good.length}</small></summary>${good.map(row).join('')}</details>`:''}`}
function makeTest(all,n,types){const lp=typeof lsnPick==='function'?lsnPick(all,n):null,pick=lp?mix(lp):studySample(all,n),qs=[];let id=0,i=0,byMeaning=null;const other=(w,count)=>{if(!byMeaning)byMeaning=studyMeaningSampler(all,firstMean);return byMeaning(w,count)};
 const mtN=types.includes('mt')?Math.min(5,Math.max(types.length===1?n:Math.round(n/types.length),pick.length>=3?3:0)):0,mtItems=mtN?pick.splice(0,Math.min(mtN,pick.length)):[],rest=types.filter(t=>t!=='mt');
 // v805: yalnız eşleştirme seçiliyse bütün sorular 5'e kadar eşit gruplara bölünür; her grubun cevabı ayrı tutulur (g)
 if(!rest.length)mtItems.push(...pick.splice(0));for(let g=0,left=Math.ceil(mtItems.length/5);left;g++,left--){const items=mtItems.splice(0,Math.ceil(mtItems.length/left));qs.push({t:'mt',g,items,opts:mix([...items])})}
 for(const w of pick){const t=rest[i++%rest.length];if(!t)break;const x={t,w,id:'q'+(id++)};
  if(t==='tf'){x.truth=Math.random()<.5;x.shown=x.truth?w:other(w,1)[0]||w;if(x.shown===w)x.truth=true}
  if(t==='mc')x.opts=mix([w,...(sideFor('mc')==='term'?studySample(all,3,o=>o!==w):other(w,3))]);qs.push(x)}
 return qs.sort((a,b)=>Object.keys(TT).indexOf(a.t)-Object.keys(TT).indexOf(b.t))}
function grade2(){const rows=[];for(const x of q.qs){
  if(x.t==='mt'){x.items.forEach((w,i)=>{const a=q.ans['mt'+x.g+'_'+i],ok=a!=null&&x.opts[a]===w;rows.push({t:'mt',w,ok,given:a!=null?'ABCDE'[a]+': '+defOf(x.opts[a])+(x.opts[a]!==w?' = '+studyTerm(x.opts[a]):''):''})});continue}
  const a=q.ans[x.id];let ok=false,given='';
  if(x.t==='tf'){ok=a!=null&&(a===0)===x.truth;given=a==null?'':(a===0?'Doğru':'Yanlış')+' (gösterilen: '+defOf(x.shown)+(x.shown!==x.w?' = '+studyTerm(x.shown):'')+')'}
  if(x.t==='mc'){ok=a!=null&&x.opts[a]===x.w;given=a!=null?answerText(x.opts[a],sideFor('mc'))+(x.opts[a]!==x.w?' = '+answerText(x.opts[a],sideFor('mc')==='def'?'term':'def'):''):''/* v1179: yanlış seçilenin öbür yüzü (kelime = anlam) */}
  if(x.t==='wr'){given=a||'';ok=checkTyped(given,x.w,sideFor('wr'))==='ok'}
  rows.push({t:x.t,w:x.w,ok,given})}
 const resultKeys=studyResultKeys(D.words),wrong=rows.filter(r=>!r.ok).map(r=>resultKeys.get(r.w)).filter(Boolean);q.res={rows,ok:rows.filter(r=>r.ok).length,total:rows.length,wrong};
 if(typeof lxStudyRes==='function')rows.forEach(r=>{const k=resultKeys.get(r.w);if(k)lxStudyRes(k,!!r.ok)});D.testLog=D.testLog||[];D.testLog.push({t:Date.now(),id:lsId(),ok:q.res.ok,total:q.res.total});save()}
function wrongToLearn(){const st=lsState(),w=q.res.wrong;w.forEach(k=>st.lv[k]=0);save();setMode('learn');onlyKeys=new Set(w);q=null;draw()}
