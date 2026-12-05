// Kelime deposu (sözlük gibi): çekimli biçimi depodaki köke bağlama, Sözlük ekranı.
let lemmaIdx=null;
const IRR_EN=(()=>{const m={},v='be was were been|have had|do did done|go went gone|get got gotten|make made|say said|see saw seen|come came|take took taken|know knew known|give gave given|find found|think thought|tell told|become became|leave left|feel felt|bring brought|begin began begun|keep kept|hold held|write wrote written|stand stood|hear heard|let|mean meant|set|meet met|run ran|pay paid|sit sat|speak spoke spoken|lie lay lain|lead led|read|grow grew grown|lose lost|fall fell fallen|send sent|build built|understand understood|draw drew drawn|break broke broken|spend spent|cut|rise rose risen|drive drove driven|buy bought|wear wore worn|choose chose chosen|seek sought|throw threw thrown|catch caught|deal dealt|win won|forget forgot forgotten|lend lent|sell sold|fight fought|eat ate eaten|teach taught|shake shook shaken|hide hid hidden|ride rode ridden|bite bit bitten|fly flew flown|drink drank drunk|swim swam swum|sing sang sung|ring rang rung|sink sank sunk|steal stole stolen|freeze froze frozen|wake woke woken|bear bore borne|tear tore torn|swear swore sworn|beat beaten|feed fed|flee fled|bend bent|bleed bled|blow blew blown|burn burnt|dig dug|dream dreamt|forgive forgave forgiven|hang hung|hit|hurt|kneel knelt|lay laid|light lit|prove proven|quit|shine shone|shoot shot|shut|slide slid|spin spun|split|spread|stick stuck|sting stung|strike struck|sweep swept|swing swung|weep wept|wind wound|withdraw withdrew withdrawn|show shown|sleep slept|stand stood|undertake undertook undertaken|overcome overcame|arise arose arisen',p='child children|man men|woman women|person people|mouse mice|foot feet|tooth teeth|goose geese|ox oxen|criterion criteria|phenomenon phenomena|analysis analyses|crisis crises|thesis theses|datum data|medium media|life lives|knife knives|wife wives|leaf leaves|half halves|wolf wolves|shelf shelves|thief thieves';
 for(const ln of (v+'|'+p).split('|')){const[b,...fs]=ln.split(' ');fs.forEach(f=>m[f]=b)}return m})();

const isCard=w=>w&&w.s==1&&!w.of;
function buildLemmaIdx(){lemmaIdx={};for(const k in D.words){const w=D.words[k];if(w.of||w.s==3)continue;const l=k.slice(0,2),add=f=>{f=f.toLowerCase().replace(/[^\p{L}'’-]/gu,'');if(f.length>1){const kk=l+':'+f;if(!D.words[kk]&&!lemmaIdx[kk])lemmaIdx[kk]=k}};
  const forms=String(w.ar||'');for(const p of forms.split(/[–—,/;()]|\s-\s/))p.trim().split(/\s+/).forEach(t=>{if(!/^(der|die|das|sich)$/i.test(t))add(t)});
  const pl=forms.match(/,\s*-(\p{L}+)/u);if(pl&&l==='de')add(w.w+pl[1])}}
function lemmaCands(t,l){const c=[];if(l==='en'){if(IRR_EN[t])c.push(IRR_EN[t]);const r=[[/ies$/,'y'],[/ied$/,'y'],[/ier$/,'y'],[/iest$/,'y'],[/ves$/,'f'],[/ses$/,'s'],[/xes$/,'x'],[/ches$/,'ch'],[/shes$/,'sh'],[/s$/,''],[/'s$/,''],[/’s$/,''],[/ed$/,''],[/ed$/,'e'],[/ing$/,''],[/ing$/,'e'],[/er$/,''],[/est$/,''],[/ly$/,''],[/ily$/,'y']];
  for(const[a,b]of r)if(a.test(t)){const x=t.replace(a,b);c.push(x);if(/(\p{L})\1$/u.test(x))c.push(x.slice(0,-1))}}
 else{for(const s of['ern','en','er','es','em','e','n','s','t','st','et','te','ten','test'])if(t.endsWith(s)&&t.length-s.length>2)c.push(t.slice(0,-s.length));
  const g=t.match(/^ge(\p{L}+?)(t|en)$/u);if(g){c.push(g[1]+'en',g[1]+'n')}c.push(...c.map(x=>x+'en'),...c.map(x=>x+'n'))}
 return[...new Set(c)].filter(x=>x.length>1&&x!==t)}
function findLemma(l,word){const t=word.toLowerCase(),k=l+':'+t,w=D.words[k];if(w&&w.of&&D.words[w.of])return w.of;if(w&&(w.tr||w.note))return null;
 if(!lemmaIdx)buildLemmaIdx();if(lemmaIdx[k]&&D.words[lemmaIdx[k]])return lemmaIdx[k];
 for(const x of lemmaCands(t,l)){const kk=l+':'+x;if(D.words[kk]&&!D.words[kk].of&&(D.words[kk].tr||D.words[kk].note))return kk}return null}
// Sözlük ekranı
let dq='';
function dictScreen(v){const l=lang(),all=Object.entries(D.words).filter(([k,w])=>k.startsWith(l+':')&&!w.of&&w.s!=3&&(w.tr||w.note)),withImg=all.filter(([k,w])=>w.img).length,q=norm(dq.trim());
 let res=all;if(q){const pre=[],inW=[],inM=[];for(const e of all){const ww=norm(e[1].w);if(ww.startsWith(q))pre.push(e);else if(ww.includes(q))inW.push(e);else if(norm((e[1].tr||'')+' '+(e[1].en||'')).includes(q))inM.push(e)}res=[...pre.sort((a,b)=>a[1].w.length-b[1].w.length),...inW,...inM]}
 else res=all.slice().sort((a,b)=>((sc(a[1]).pos||0)-(sc(b[1]).pos||0)));
 const shown=res.slice(0,80);
 v.innerHTML=`<div class="phead"><b>📖 Sözlük · ${FLAG[l]}</b><small>${all.length} kelime · ${withImg} resimli</small></div>
 <div class="langs">${['en','de'].map(x=>`<button class="${x==l?'on':''}" onclick="D.lang='${x}';save();draw()">${FLAG[x]} ${LNAME[x]}</button>`).join('')}</div>
 ${bridgePanel()}
 <input id="dq" placeholder="Kelime veya Türkçe anlam ara…" value="${esc(dq)}" autocapitalize="off" spellcheck="false">
 <div class="dlist">${shown.map(([k,w])=>`<div class="drow" data-k="${esc(k)}">${w.img?`<img data-img="${esc(w.img)}" alt="">`:'<span class="dimg">📝</span>'}<div class="di"><b>${esc(w.w)}</b>${w.ar?` <small>${esc(w.ar)}</small>`:''}<span>${esc(cleanM(w.tr)||cleanM(w.en))}</span></div><span class="lvc ${w.s==2?'':'l'+(w.lv||1)}">${w.s==2?'✓':(w.lv||1)}</span></div>`).join('')||'<div class="box">Depoda kelime yok. ➕ Ekle → Anki destesi ile yükle.</div>'}</div>
 ${res.length>shown.length?`<small class="sub">İlk ${shown.length} sonuç · aramayı daralt</small>`:''}`;fill();
 const inp=$('#dq');let t;inp.oninput=()=>{clearTimeout(t);t=setTimeout(()=>{dq=inp.value;const p=inp.selectionStart;draw();const n=$('#dq');n.focus();n.setSelectionRange(p,p)},250)};
 v.querySelectorAll('.drow').forEach(r=>r.onclick=()=>{const w=D.words[r.dataset.k];card(w.w,w.ex||w.w,r.dataset.k.slice(0,2))})}
