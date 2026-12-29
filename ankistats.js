// Lexi istatistikleri: bugün, gelecek tahmini, kart sayıları, tekrarlar, aralıklar, kolaylık, cevap düğmeleri.
let ast={deck:'',days:30};
function aCards(){const lg0=lang()+':';return Object.entries(D.words).filter(([k,w])=>k.startsWith(lg0)&&w.s==1&&(!ast.deck||(w.deck||'Kendi kelimelerim')===ast.deck||(w.deck||'').startsWith(ast.deck+'::'))).map(([k,w])=>({k,w,s:sc(w)}))}
function bars(vals,labels,colors,h){const mx=Math.max(1,...vals.map(v=>Array.isArray(v)?v.reduce((a,b)=>a+b,0):v));
 return`<div class="achart" style="height:${h||130}px">${vals.map((v,i)=>{const parts=Array.isArray(v)?v:[v];return`<div class="acol" title="${labels[i]}: ${parts.reduce((a,b)=>a+b,0)}"><div class="astack">${parts.map((p,j)=>`<i style="height:${100*p/mx}%;background:${colors[j]}"></i>`).join('')}</div><small>${labels[i]}</small></div>`}).join('')}</div>`}
function pct(a,b){return b?Math.round(100*a/b)+'%':'–'}
function ankiStats(v){const cs=aCards(),ks=new Set(cs.map(c=>c.k)),now=Date.now(),ds=dayStart(now),log=(D.revlog||[]).filter(r=>ks.has(r.k)||!D.words[r.k]&&!ast.deck&&String(r.k).startsWith(lang()+':'));
 const tl=log.filter(r=>r.t>=ds),again=tl.filter(r=>r.e===1).length,trev=tl.filter(r=>r.ty===2),trc=trev.filter(r=>r.e>1).length,sn0=Math.round(tl.reduce((a,r)=>a+(r.ms||0),0)/1000),mins=sn0<60?sn0:Math.round(sn0/60),kt0=new Set(tl.map(r=>r.k)).size;
 // gelecek tahmini
 const N=ast.days,fut=Array(N).fill(0);let over=0;cs.forEach(({k,w,s})=>{if(w.susp||s.t===0||lxWait([k,w,s]))return;const d=Math.floor((dayStart(s.due)-ds)/DAY);if(d<=0)over++;else if(d<N)fut[d]++});fut[0]=over;
 const futL=fut.map((_,i)=>i===0?'bugün':i%5===0?'+'+i:'');
 // kart sayıları
 const c={yeni:0,ogr:0,genc:0,olgun:0,ask:0};cs.forEach(({k,w,s})=>{if(w.susp)c.ask++;else if(s.t===0||lxWait([k,w,s]))c.yeni++;else if(s.t===1||s.t===3)c.ogr++;else if(s.ivl<21)c.genc++;else c.olgun++});const tot=cs.length||1;
 // geçmiş tekrarlar
 const past=[...Array(N)].map((_,i)=>{const a=ds-(N-1-i)*DAY,b=a+DAY,r=log.filter(x=>x.t>=a&&x.t<b);return[r.filter(x=>x.ty===0||x.ty===1).length,r.filter(x=>x.ty===2&&x.iv<21).length,r.filter(x=>x.ty===2&&x.iv>=21).length,r.filter(x=>x.ty===3).length]});
 const pastL=past.map((_,i)=>i===N-1?'bugün':(N-1-i)%5===0?'-'+(N-1-i):'');
 // aralıklar ve kolaylık
 const ib=[[1,1],[2,3],[4,7],[8,14],[15,30],[31,90],[91,365],[366,1e9]],ibL=['1g','2-3g','4-7g','1-2h','2h-1a','1-3a','3a-1y','1y+'];
 const ivs=ib.map(([a,b])=>cs.filter(({w,s})=>!w.susp&&s.t===2&&s.ivl>=a&&s.ivl<=b).length);
 const eb=[[1300,1700],[1701,2100],[2101,2500],[2501,2900],[2901,9999]],ebL=['130-170','171-210','211-250','251-290','290+'];
 const eas=eb.map(([a,b])=>cs.filter(({w,s})=>!w.susp&&s.t===2&&s.fac>=a&&s.fac<=b).length),rc=cs.filter(({s})=>s.t===2),avgE=rc.length?Math.round(rc.reduce((a,{s})=>a+s.fac,0)/rc.length/10):0;
 // cevap düğmeleri (son N gün)
 const lp=log.filter(r=>r.t>=ds-(N-1)*DAY),grp=[['Öğrenme',r=>r.ty!==2],['Genç',r=>r.ty===2&&r.iv<21],['Olgun',r=>r.ty===2&&r.iv>=21]];
 const btn=grp.map(([n,f])=>{const r=lp.filter(f);return{n,c:[1,2,3,4].map(e=>r.filter(x=>x.e===e).length),ok:pct(r.filter(x=>x.e>1).length,r.length)}});
 const young=lp.filter(r=>r.ty===2&&r.iv<21),mature=lp.filter(r=>r.ty===2&&r.iv>=21);
 v.innerHTML=`<div class="phead"><button type="button" onclick="go('rev')" title="Desteler" aria-label="Geri">${lxIcon('back')}</button><b>📈 Lexi istatistikleri</b></div>
 <div class="row"><select onchange="ast.deck=this.value;draw()"><option value="">Tüm desteler (${LNAME[lang()]||lang()})</option>${deckList(lang()).map(d=>`<option ${d===ast.deck?'selected':''}>${esc(d)}</option>`).join('')}</select><select onchange="ast.days=+this.value;draw()">${[[30,'1 ay'],[90,'3 ay'],[365,'1 yıl']].map(([n,t])=>`<option value="${n}" ${ast.days==n?'selected':''}>${t}</option>`).join('')}</select></div>
 <div class="box"><b>Bugün</b><div class="stats dk"><div><b>${kt0}</b><small>kart</small></div><div><b>${tl.length}</b><small>cevap</small></div><div><b>${mins}</b><small>${sn0<60?'saniye':'dakika'}</small></div><div><b>${again}</b><small>Tekrar'a basıldı</small></div><div><b>${pct(trc,trev.length)}</b><small>tekrarda doğru</small></div></div></div>
 <div class="box"><b>Gelecek tahmini</b><small class="sub">Önümüzdeki günlerde gelecek tekrar sayısı (bugün: gecikenler dahil ${over})</small>${bars(fut,futL,['#30a46c'])}<small>Toplam ${fut.reduce((a,b)=>a+b,0)} tekrar · günlük ortalama ${(fut.reduce((a,b)=>a+b,0)/N).toFixed(1)}</small></div>
 <div class="box"><b>Kart sayıları</b><div class="stackbar">${[['yeni','#3b82f6','Yeni'],['ogr','#e5484d','Öğrenme'],['genc','#7ed79a','Genç'],['olgun','#1f7a45','Olgun'],['ask','#f2c037','Askıda']].map(([k,col])=>`<i style="width:${100*c[k]/tot}%;background:${col}"></i>`).join('')}</div>
 <div class="legend">${[['yeni','#3b82f6','Yeni'],['ogr','#e5484d','Öğrenme'],['genc','#7ed79a','Genç (<21g)'],['olgun','#1f7a45','Olgun (21g+)'],['ask','#f2c037','Askıda']].map(([k,col,n])=>`<span><i style="background:${col}"></i>${n}: <b>${c[k]}</b></span>`).join('')}</div></div>
 <div class="box"><b>Tekrarlar</b><small class="sub">Günlük çalışılan kart sayısı</small>${bars(past,pastL,['#3b82f6','#7ed79a','#1f7a45','#e5484d'])}<div class="legend"><span><i style="background:#3b82f6"></i>Öğrenme</span><span><i style="background:#7ed79a"></i>Genç</span><span><i style="background:#1f7a45"></i>Olgun</span><span><i style="background:#e5484d"></i>Yeniden öğrenme</span></div><small>${lp.length} tekrar · ${(lp.length/N).toFixed(1)} / gün</small></div>
 <div class="box"><b>Doğru cevap oranı</b><div class="stats dk"><div><b>${pct(young.filter(r=>r.e>1).length,young.length)}</b><small>genç kartlar</small></div><div><b>${pct(mature.filter(r=>r.e>1).length,mature.length)}</b><small>olgun kartlar</small></div><div><b>${pct(lp.filter(r=>r.ty===2&&r.e>1).length,young.length+mature.length)}</b><small>toplam</small></div></div></div>
 <div class="box"><b>Aralıklar</b>${bars(ivs,ibL,['#3b82f6'],110)}</div>
 <div class="box"><b>Kolaylık</b><small class="sub">Ortalama: %${avgE||'–'}</small>${bars(eas,ebL,['#8e4ec6'],110)}</div>
 <div class="box"><b>Cevap düğmeleri</b><table class="btab"><tr><th></th><th class="a1t">Tekrar</th><th>Zor</th><th class="a3t">İyi</th><th class="a4t">Kolay</th><th>Doğru</th></tr>${btn.map(b=>`<tr><td>${b.n}</td>${b.c.map(x=>`<td>${x}</td>`).join('')}<td><b>${b.ok}</b></td></tr>`).join('')}</table></div>`}
