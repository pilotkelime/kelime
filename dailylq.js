// Günün Kelime Paketi: her gün dilin için 25 kelimelik paket (önce öğrenilen/sarı kelimeler). Günün kelimesi aynen kalır.
(function(){
const N=25;
const e=s=>typeof esc==='function'?esc(s):String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dayKey=()=>typeof dkey==='function'?dkey():new Date().toISOString().slice(0,10);
const hs=s=>{let h=0;for(let i=0;i<s.length;i++)h=((h<<5)-h+s.charCodeAt(i))|0;return Math.abs(h)};
function meanOf(w){return(typeof wMean==='function'?wMean(w):'')||w.m||w.tr||w.t||(Array.isArray(w.senses)&&w.senses[0]&&(w.senses[0].tr||w.senses[0].m))||''}
window.lqPackPick=function(l){const dk=dayKey();return memo('lqpack|'+l+'|'+dk,()=>{const pre=l+':',all=Object.entries(D.words||{}).filter(([k,w])=>k.startsWith(pre)&&w&&w.s!==3);
 const lq=all.filter(([,w])=>w.s===1),rest=all.filter(([,w])=>w.s!==1);const ord=a=>a.map(x=>[hs(dk+x[0]),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
 return[...ord(lq),...ord(rest)].slice(0,N).map(([k,w])=>({key:k,word:w.w||k.slice(pre.length),mean:meanOf(w)}))})};
function st(){const d=D.dailyLq;return d&&d.day===dayKey()?d:{day:dayKey(),done:[]}}
window.lqPackDone=function(key){const d=st();if(!d.done.includes(key))d.done.push(key);D.dailyLq=d};
window.lqPackStudy=function(i){const l=typeof lang==='function'?lang():(D.lang||'en'),p=lqPackPick(l);if(!p.length)return;const seq=p.map(x=>x.key);document.getElementById('lqpack')&&document.getElementById('lqpack').remove();
 const d=st(),start=typeof i==='number'?i:Math.max(0,seq.findIndex(k=>!d.done.includes(k)));rv={deck:'@L:'+l,ans:false,undo:null,only:seq[start<0?0:start],seq,si:start<0?0:start};document.body.classList.add('reviewing');revShow()};
window.lqPackOpen=function(){const l=typeof lang==='function'?lang():(D.lang||'en'),p=lqPackPick(l),d=st();if(!p.length)return;document.getElementById('lqpack')&&document.getElementById('lqpack').remove();
 const m=document.createElement('div');m.id='lqpack';m.className='lqpack-bg';m.onclick=ev=>{if(ev.target===m)m.remove()};
 m.innerHTML=`<div class="lqpack-sh" role="dialog" aria-label="Günün Kelime Paketi"><div class="lqpack-h"><b>Günün Kelime Paketi</b><span>${d.done.length}/${p.length}</span><button type="button" onclick="document.getElementById('lqpack').remove()" aria-label="Kapat">✕</button></div><div class="lqpack-l">${p.map((x,i)=>`<button type="button" class="lqpack-r${d.done.includes(x.key)?' ok':''}" onclick="lqPackStudy(${i})"><b>${e(x.word)}</b><small>${e(x.mean)||'Anlamı görmek için dokun'}</small></button>`).join('')}</div><button type="button" class="lqpack-go" onclick="lqPackStudy()">▶ Sırayla çalış</button></div>`;document.body.appendChild(m)};
function card(){const l=typeof lang==='function'?lang():(D.lang||'en'),p=lqPackPick(l);if(!p.length)return'';const d=st(),next=p.find(x=>!d.done.includes(x.key))||p[0];
 return`<section class="lx-lqp" aria-label="Günün Kelime Paketi"><div class="lx-lqp-h"><b>Günün Kelime Paketi</b><span class="lx-lqp-n">${p.length} Kelime${d.done.length?' · '+d.done.length+' tamam':''}</span></div><button type="button" class="lx-lqp-w" onclick="lqPackOpen()"><b>${e(next.word)}</b><small>${e(next.mean)||'Anlamı görmek için dokun'}</small></button></section>`}
const w=()=>{if(typeof window.lxRenderHome!=='function'||window.lxRenderHome.__lqp)return;const o=window.lxRenderHome;const f=function(){const r=o.apply(this,arguments);try{return r+card()}catch(x){return r}};f.__lqp=1;window.lxRenderHome=f};
w();addEventListener('load',()=>{w()});
})();
