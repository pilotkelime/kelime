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
 ${(()=>{const n=dupGroups().filter(([g])=>g.startsWith(l+':')).length;return n?`<div class="row"><button onclick="dedupUI()">🧹 ${n} yinelenen kelimeyi birleştir</button></div>`:''})()}
 <div class="langs">${['en','de'].map(x=>`<button class="${x==l?'on':''}" onclick="D.lang='${x}';save();draw()">${FLAG[x]} ${LNAME[x]}</button>`).join('')}</div>
 ${bridgePanel()}
 <input id="dq" placeholder="Kelime veya Türkçe anlam ara…" value="${esc(dq)}" autocapitalize="off" spellcheck="false">
 <div class="dlist">${shown.map(([k,w])=>`<div class="drow" data-k="${esc(k)}">${w.img?`<img data-img="${esc(w.img)}" alt="">`:'<span class="dimg">📝</span>'}<div class="di"><b>${esc(w.w)}</b>${w.ar?` <small>${esc(w.ar)}</small>`:''}<span>${esc(cleanM(w.tr)||cleanM(w.en))}</span></div><span class="lvc ${w.s==2?'':'l'+(w.lv||1)}">${w.s==2?'✓':(w.lv||1)}</span></div>`).join('')||'<div class="box">Depoda kelime yok. ➕ Ekle → Anki destesi ile yükle.</div>'}</div>
 ${res.length>shown.length?`<small class="sub">İlk ${shown.length} sonuç · aramayı daralt</small>`:''}`;fill();
 const inp=$('#dq');let t;inp.oninput=()=>{clearTimeout(t);t=setTimeout(()=>{dq=inp.value;const p=inp.selectionStart;draw();const n=$('#dq');n.focus();n.setSelectionRange(p,p)},250)};
 v.querySelectorAll('.drow').forEach(r=>r.onclick=()=>{const w=D.words[r.dataset.k];card(w.w,w.ex||w.w,r.dataset.k.slice(0,2))})}
// Kelime anahtarı normalleştirme: görünmez karakter, nbsp, HTML, baş/son noktalama, NFC, küçük harf.
function nk(s){return String(s||'').normalize('NFC').replace(/<[^>]*>/g,'').replace(/&nbsp;/gi,' ').replace(/[­​-‏‪-‮⁠-⁤﻿]/g,'').replace(/[\s  - 　]+/g,' ').trim().replace(/^[.,;:!?"“”„«»()\[\]{}*_~\s]+|[.,;:!?"“”„«»()\[\]{}*_~\s]+$/g,'').toLowerCase()}
const wkey=(l,w)=>l+':'+nk(w);
const nkey=k=>k.slice(0,3)+nk(k.slice(3));
function wScore(w){const s=w.sc||{};return(w.note?1000:0)+(w.img?100:0)+(w.s==1?10:0)+(s.reps||0)}
function uniM(a,b){const o=[];for(const p of[a,b].filter(Boolean).join('\n').split(/\n| \/ /)){const t=p.trim();if(t&&!o.some(x=>x.toLowerCase()===t.toLowerCase()))o.push(t)}return o.join(' / ')}
function mergeW(a,b){const ai=a.imgs||(a.img?[a.img]:[]),bi=b.imgs||(b.img?[b.img]:[]);a.imgs=[...new Set([...ai,...bi])];a.img=a.imgs[0]||'';
 a.tr=uniM(a.tr,b.tr);a.en=uniM(a.en,b.en);for(const f of['ex','extr','ar','pos','hint','deck'])if(!a[f]&&b[f])a[f]=b[f];
 if(b.tags)a.tags=[...new Set(((a.tags||'')+' '+b.tags).split(/\s+/).filter(Boolean))].join(' ');
 const sa=a.sc||{},sb=b.sc||{};if(b.sc&&((sb.ivl||0)>(sa.ivl||0)||(sb.reps||0)>(sa.reps||0)&&!(sa.ivl>0))){a.sc=b.sc;a.due=b.due}
 a.lv=Math.max(a.lv||1,b.lv||1);if(b.s==1||a.s==1)a.s=1;else if(!a.s)a.s=b.s;
 if(b.note){const bb={...b};delete bb.alt;a.alt=[...(a.alt||[]),...(b.alt||[]),bb]}if(b.flag&&!a.flag)a.flag=b.flag;return a}
// Aynı kelimenin farklı anahtarlarla tutulan kayıtlarını bul (anahtar ya da görünen yazım aynı)
function dupGroups(){const g={};for(const k in D.words){const w=D.words[k],l=k.slice(0,2),gk=w.of?nkey(k):wkey(l,w.w||k.slice(3));(g[gk]=g[gk]||[]).push(k)}
 return Object.entries(g).filter(([gk,ks])=>ks.length>1||ks[0]!==gk)}
function dedupWords(){let merged=0,rekeyed=0;const remap={};
 for(const[gk,ks]of dupGroups()){ks.sort((x,y)=>wScore(D.words[y])-wScore(D.words[x]));const win=D.words[ks[0]];if(win.w)win.w=String(win.w).normalize('NFC').replace(/[\u00AD\u200B-\u200F\u2060\uFEFF]/g,'').replace(/\u00A0/g,' ').trim().replace(/[.,;:!?]+$/,'');
  for(const k of ks.slice(1)){mergeW(win,D.words[k]);merged++}
  for(const k of ks){delete D.words[k];if(k!==gk)remap[k]=gk}
  const ex=D.words[gk];D.words[gk]=ex&&ex!==win?mergeW(win,ex):win;
  for(const k of ks)if(k!==gk&&nkey(k)===k)D.words[k]={w:k.slice(3),s:win.s==3?3:1,lv:1,of:gk};if(ks[0]!==gk)rekeyed++;if(win.s==1&&!win.of&&typeof syncLv=='function')syncLv(win)}
 if(Object.keys(remap).length){for(const w of Object.values(D.words))if(w.of&&remap[w.of])w.of=remap[w.of];
  for(const r of D.revlog||[])if(remap[r.k])r.k=remap[r.k]}
 for(const w of Object.values(D.words))if(w.of&&(!D.words[w.of]||D.words[w.of]===w))delete w.of;
 lemmaIdx=null;return{merged,rekeyed}}
function dedupUI(){const r=dedupWords();save();toast(`🧹 ${r.merged} yinelenen birleştirildi`);draw()}
