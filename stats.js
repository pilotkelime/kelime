// İstatistikler (LingQ): günlük kayıt, günlük LingQ hedefi, seri, son 14 gün grafiği.
const dkey=(t)=>{const d=t?new Date(t):new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function goal(){return D.goal||20}
function logAct(kind,n){if(n===0)return;n=n||1;D.log=D.log||{};const k=dkey(),l=lang?lang():'en',e=D.log[k]=D.log[k]||{};const key=kind+'_'+l;const before=(e['lq_'+l]||0);
 e[key]=(e[key]||0)+n;if(kind==='lq'&&before<goal()&&e[key]>=goal())setTimeout(()=>toast('🎯 Günlük LingQ hedefi tamam!'),300)}
function dayVal(k,kind,l){const e=(D.log||{})[k]||{};return e[kind+'_'+l]||0}
function streak(l){let n=0;const d=new Date();if(dayVal(dkey(d),'lq',l)<goal())d.setDate(d.getDate()-1);
 while(dayVal(dkey(d),'lq',l)>=goal()){n++;d.setDate(d.getDate()-1)}return n}
function heroStats(){const l=lang(),t=dayVal(dkey(),'lq',l),g=goal(),p=Math.min(100,Math.round(100*t/g));
 return`<div class="goalrow" onclick="tab='stats';draw()"><div class="ring" style="--p:${p}"><span>${t}/${g}</span></div><div><b>🔥 ${streak(l)} gün seri</b><small>Bugünkü LingQ hedefi · istatistikler için dokun</small></div></div>`}
function statsScreen(v){const l=lang(),all=Object.entries(D.words).filter(([k])=>k.startsWith(l+':')).map(x=>x[1]),lv=[1,2,3,4].map(n=>all.filter(w=>w.s==1&&(w.lv||1)==n).length);
 const days=[...Array(14)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-13+i);return d}),rows=days.map(d=>({d,k:dkey(d),lq:dayVal(dkey(d),'lq',l),kn:dayVal(dkey(d),'kn',l),rv:dayVal(dkey(d),'rev',l),rd:dayVal(dkey(d),'rd',l)}));
 const mx=Math.max(goal(),...rows.map(r=>Math.max(r.lq,r.kn)),1),td=rows[13],sum=f=>rows.reduce((a,r)=>a+r[f],0);
 v.innerHTML=`<div class="phead"><button onclick="go('lib')" title="Kütüphane">←</button><b>📊 ${FLAG[l]} İstatistikler</b></div><div class="hero">${heroStats()}</div>
 <div class="box"><b>Bugün</b><div class="stats dk"><div><b>${td.lq}</b><small>yeni LingQ</small></div><div><b>${td.kn}</b><small>biliniyor oldu</small></div><div><b>${td.rv}</b><small>kart tekrarı</small></div><div><b>${td.rd}</b><small>okunan kelime</small></div></div></div>
 <div class="box"><b>Son 14 gün</b><small class="lg"><i class="c1"></i>yeni LingQ <i class="c2"></i>biliniyor oldu <i class="c3"></i>hedef</small>
 <div class="chart">${rows.map(r=>`<div class="col" title="${r.k}"><div class="bars"><i class="b1" style="height:${100*r.lq/mx}%"></i><i class="b2" style="height:${100*r.kn/mx}%"></i></div><small>${r.d.getDate()}</small></div>`).join('')}<div class="gl" style="bottom:calc(${100*goal()/mx}% * .78 + 18px)"></div></div>
 <small>14 günde: ${sum('lq')} LingQ · ${sum('kn')} biliniyor · ${sum('rv')} tekrar · ${sum('rd').toLocaleString('tr')} kelime okundu</small></div>
 <div class="box"><b>Kelimelerin</b><div class="stats dk"><div><b>${all.filter(w=>w.s==2).length}</b><small>bilinen</small></div><div><b>${all.filter(w=>w.s==1).length}</b><small>LingQ</small></div><div><b>${all.filter(w=>w.s==3).length}</b><small>yok sayılan</small></div></div>
 <div class="lvbar">${lv.map((n,i)=>`<div><i class="l${i+1}" style="height:${Math.max(4,100*n/Math.max(1,...lv))}%"></i><b>${n}</b><small>Seviye ${i+1}</small></div>`).join('')}</div></div>
 <div class="box"><b>Günlük LingQ hedefi</b><small style="display:block">Her gün bu kadar yeni kelimeye seviye verirsen seri devam eder.</small><div class="row">${[10,20,30,50,75].map(n=>`<button class="${goal()==n?'on':''}" onclick="D.goal=${n};save();draw()">${n}</button>`).join('')}</div></div>`}
