// Bilgi Kartları: günün kelimeleri → ayar sayfası → sade çalışma sayfası (resim, cümle, örnek)
(function(){
const DEF={n:25,shuf:true,auto:true,swipe:true,zoom:true,
 f:{term:true,src:true,tr:false,img:false,tags:false,bar:true},
 b:{term:true,src:true,tr:true,img:true,tags:false,note:false,bar:true}};
const FR=[['term','Terim'],['src','Kaynak Metin'],['tr','Çeviri'],['img','Resim'],['tags','Etiketler'],['bar','Durum Çubuğu']];
const BK=[['term','Terim'],['src','Kaynak Metin'],['tr','Çeviri'],['img','Resim'],['tags','Etiketler'],['note','Not'],['bar','Durum Çubuğu']];
const E=s=>typeof esc==='function'?esc(s):String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const L=()=>typeof lang==='function'?lang():(D.lang||'en');
function opt(){const b=D.bk=D.bk||{};if(b.v!==3){b.v=3;b.f=undefined;b.b=undefined}for(const k of Object.keys(DEF)){if(b[k]===undefined)b[k]=typeof DEF[k]==='object'?{...DEF[k]}:DEF[k]}
 for(const s of['f','b'])for(const k of Object.keys(DEF[s]))if(b[s][k]===undefined)b[s][k]=DEF[s][k];return b}
const dayK=()=>new Date(typeof dayStart==='function'?dayStart():Date.now()).toDateString();
const imgsOf=w=>(w.imgs&&w.imgs.length?w.imgs:(w.img?[w.img]:[])).filter(Boolean);
const mean=w=>String(w.tr||w.en||'').trim();

// Günlük küme: önce vakti gelenler, sonra yeni kelimeler (önem sırasıyla). Gün boyunca sabit kalır.
function pick(l,n){const now=Date.now();let cs=[];try{cs=cards('@L:'+l)}catch(e){}
 cs=cs.filter(([k,w])=>mean(w)&&!w.of);
 const due=cs.filter(([k,w,s])=>s&&s.t!==0&&(s.due||0)<=now).sort((a,b)=>(a[2].due||0)-(b[2].due||0));
 const dk=new Set(due.map(x=>x[0]));
 const nw=cs.filter(x=>!dk.has(x[0])&&x[2]&&x[2].t===0).sort((a,b)=>{const pa=imgsOf(a[1]).length?1:0,pb=imgsOf(b[1]).length?1:0;return newScore(b[0],b[1])-newScore(a[0],a[1])||pb-pa});
 return[...due,...nw].slice(0,n).map(x=>x[0])}
function daily(l){const b=opt(),d=dayK();b.day=b.day||{};let e=b.day[l];
 if(!e||e.k!==d||e.n!==b.n){e=b.day[l]={k:d,n:b.n,keys:pick(l,b.n),done:{}}}
 e.keys=e.keys.filter(k=>D.words[k]);return e}
window.bkHomeCard=function(l){try{const e=daily(l),left=e.keys.filter(k=>!e.done[k]),w=D.words[left[0]];
 if(!left.length&&!e.keys.length)return'';
 return`<div class="bk-home"><button type="button" class="bk-home-main" onclick="bkOpen()" aria-label="Günün kelimeleri"><div class="bk-home-body"><div class="bk-kick">Günün kelimeleri</div><div class="bk-home-t">${left.length?`${left.length} kelime hazır`:'Bugünkü kelimeler tamam ✓'}</div>${w?`<div class="bk-home-s">${E(w.w)} · ${E(mean(w).split(' / ')[0])}</div>`:''}</div><span class="lx-chev" aria-hidden="true">›</span></button></div>`}catch(x){return''}};

let root=null,st=null,pop=null;
function ensure(){if(root)return root;root=document.createElement('div');root.id='bkL';document.body.appendChild(root);
 pop=()=>{if(root&&root.dataset.open)bkClose(true)};addEventListener('popstate',pop);return root}
function show(h){ensure();root.dataset.open='1';root.innerHTML=h}
window.bkClose=function(fromPop){if(!root)return;const z=document.getElementById('bkZ');if(z)z.remove();root.dataset.open='';root.innerHTML='';root.remove();root=null;st=null;try{speechSynthesis.cancel()}catch(e){}
 if(!fromPop&&history.state&&history.state.bk)history.back();if(typeof draw==='function')draw()};

// ---------- Ayar sayfası ----------
const sw=(on,fn)=>`<button type="button" class="bk-sw${on?' on':''}" role="switch" aria-checked="${on}" onclick="${fn}"><i></i></button>`;
const row=(t,r)=>`<div class="bk-row"><span>${t}</span>${r}</div>`;
window.bkOpen=function(){const l=L();if(!(history.state&&history.state.bk))try{history.pushState({bk:1},'')}catch(e){}
 const e=daily(l);if(e.keys.some(k=>!e.done[k]))bkStart();else bkSettings()};
window.bkSettings=function(){const l=L(),b=opt(),e=daily(l),left=e.keys.filter(k=>!e.done[k]).length;
 const grp=(s,list)=>list.map(([k,t])=>row(t,sw(b[s][k],`bkTog('${s}','${k}')`))).join('');
 show(`<div class="bk-page"><div class="bk-top"><button type="button" class="bk-ib" onclick="bkClose()" aria-label="Geri">‹</button><b>Bilgi Kartları</b><span class="bk-ib"></span></div>
 <div class="bk-scroll"><div class="bk-sec">SEÇENEKLER</div><div class="bk-box">
 ${row('Karıştır',sw(b.shuf,"bkTog('','shuf')"))}${row('Metinden Sese Otomatik Çal',sw(b.auto,"bkTog('','auto')"))}${row('Kaydırarak yanıtla <small>Sağ: biliyorum · Sol: tekrar</small>',sw(b.swipe,"bkTog('','swipe')"))}${row('Resme dokununca büyüt',sw(b.zoom,"bkTog('','zoom')"))}
 ${row('Kelime sayısı',`<span class="bk-n"><button type="button" onclick="bkN(-5)" aria-label="Azalt">−</button><b>${b.n}</b><button type="button" onclick="bkN(5)" aria-label="Artır">+</button></span>`)}</div>
 <div class="bk-sec">ÖNÜ</div><div class="bk-box">${grp('f',FR)}</div>
 <div class="bk-sec">GERİ</div><div class="bk-box">${grp('b',BK)}</div><div style="height:96px"></div></div>
 <div class="bk-foot"><button type="button" class="bk-go" onclick="${st&&st.q&&st.i<st.q.length?'bkCard()':'bkStart()'}" ${left?'':'disabled'}>Çalış · ${left} kelime</button></div></div>`)};
window.bkTog=function(s,k){const b=opt();if(s)b[s][k]=!b[s][k];else b[k]=!b[k];save();const sc=root&&root.querySelector('.bk-scroll'),y=sc?sc.scrollTop:0;bkSettings();const n=root.querySelector('.bk-scroll');if(n)n.scrollTop=y};
window.bkN=function(d){const b=opt();b.n=Math.max(5,Math.min(100,b.n+d));save();const sc=root.querySelector('.bk-scroll'),y=sc.scrollTop;bkSettings();root.querySelector('.bk-scroll').scrollTop=y};

// ---------- Çalışma sayfası ----------
window.bkStart=function(){st=null;const l=L(),b=opt(),e=daily(l);let q=e.keys.filter(k=>!e.done[k]);if(!q.length)return;
 if(b.shuf)q=q.map(k=>[Math.random(),k]).sort((a,c)=>a[0]-c[0]).map(x=>x[1]);
 st={l,q,i:0,flip:false,know:0,rep:0,shown:Date.now()};bkCard()};
function chips(w){const t=String(w.tags||'').split(/\s+/).filter(x=>x&&!/::/.test(x));return t.length?`<div class="bk-tags">${t.slice(0,6).map(x=>`<span>${E(x)}</span>`).join('')}</div>`:''}
function bar(w){const v=w.s==2?5:(w.lv||1);return`<div class="bk-lv" aria-label="Seviye ${v}">${[1,2,3,4,5].map(n=>`<i class="${n<=v?'on':''}"></i>`).join('')}</div>`}
function imgs(w){const a=imgsOf(w);if(!a.length)return'';const z=opt().zoom;return`<div class="bk-imgs${a.length>1?' m':''}">${a.map(s=>`<img class="bk-img" data-img="${E(s)}" alt="" ${z?'onclick="bkZoom(this,event)"':''}>`).join('')}</div>`}
function sentences(w){let ss=[];try{ss=sentsOfW(w)}catch(e){}if(!ss.length)return'';const sn=String(w.tr||'');
 return`<div class="bk-sents">${ss.slice(0,4).map((x,i)=>`<div class="bk-sent" onclick="event.stopPropagation();const t=this.querySelector('.bk-str');if(t)t.hidden=!t.hidden">${bold(x.s,w.w)}${x.t?`<div class="bk-str" hidden>${trBold(x.h?x.t:E(x.t),sn,i,ss.length)}</div>`:''}</div>`).join('')}</div>`}
function meaning(w){const m=mean(w);return m?`<div class="bk-mean">${E(m)}</div>`:''}
function posOf(w){return w.pos?`<div class="bk-pos">${E(w.pos)}</div>`:''}
function lvBar(w){const v=w.s==2?5:(w.lv||1);return`<div class="bk-lvb"><button type="button" class="bk-l0" onclick="bkAns('i')" aria-label="Yoksay">${typeof lxIcon==='function'?lxIcon('eyeoff','solo'):'🚫'}</button>${[1,2,3,4].map(n=>`<button type="button" class="bk-l bk-l${n}${v===n?' cur':''}" onclick="bkAns(${n})" aria-label="Seviye ${n}">${n}</button>`).join('')}<button type="button" class="bk-l5${v===5?' cur':''}" onclick="bkAns(5)" aria-label="Biliyorum">✓</button></div>`}
function face(w,back){const o=opt()[back?'b':'f'];let h='';
 if(o.img)h+=imgs(w);
 h+=`<div class="bk-body">`;
 if(o.term)h+=`<button type="button" class="bk-spk" onclick="bkSay(event)" aria-label="Seslendir">${typeof lxIcon==='function'?lxIcon('speaker','solo'):'🔊'}</button><div class="bk-term">${E(w.w)}</div>`;
 h+=o.tr?meaning(w):'<div class="bk-mean ph"></div>';
 if(o.src)h+=sentences(w);
 if(o.note&&w.hint)h+=`<div class="bk-note">${E(w.hint)}</div>`;
 if(o.tr)h+=posOf(w);
 if(o.tags)h+=chips(w);
 h+=`</div>`;
 return h}
window.bkCard=bkCard;function bkCard(){if(!st)return;const l=st.l,k=st.q[st.i];
 if(!k){const tot=st.q.length;show(`<div class="bk-page"><div class="bk-top"><span class="bk-ib"></span><b>Tamamlandı</b><button type="button" class="bk-ib" onclick="bkClose()" aria-label="Kapat">✕</button></div><div class="bk-end"><div class="bk-bigok">✓</div><h2>${tot} kelime bitti</h2></div><div class="bk-foot"><button type="button" class="bk-go" onclick="bkClose()">Kapat</button></div></div>`);return}
 const w=D.words[k],back=st.flip;
 show(`<div class="bk-page"><div class="bk-top"><button type="button" class="bk-ib" onclick="bkClose()" aria-label="Kapat">✕</button><b>${st.i+1}/${st.q.length}</b><button type="button" class="bk-ib" onclick="bkSettings()" aria-label="Ayarlar">⚙</button></div>
 <div class="bk-stage"><div class="bk-card${back?' back':''}" id="bkC">${face(w,back)}</div></div>${opt()[back?'b':'f'].bar?`<div class="bk-pin">${lvBar(w)}</div>`:''}</div>`);
 if(typeof fill==='function')fill();bind();
 if(opt().auto)setTimeout(()=>bkSay(),250)}
window.bkSay=function(ev){if(ev){ev.stopPropagation()}if(!st)return;const w=D.words[st.q[st.i]];if(w&&typeof speak==='function')speak(w.w,st.l,1)};
window.bkFlip=function(){if(!st)return;st.flip=!st.flip;bkCard()};
// Çalışma sonucu Anki zamanlayıcısına işlenir: 1 Tekrar, 2 Zor, 3 İyi, 4 Kolay, ✓ Biliyorum (bilinen).
function grade(k,e,kn){const w=D.words[k];if(!w)return;const s=sc(w),t=today(),shown=st&&st.shown;logAct('rev');
 if(s.t===0)t.n++;else if(s.t===2)t.r++;
 w.sc=nextSc(s,e,Date.now(),true);w.due=w.sc.due;syncLv(w);if(kn){w.s=2;logAct('kn')}
 D.revlog=D.revlog||[];D.revlog.push({t:Date.now(),k,e,kn:kn?1:undefined,ty:s.t,iv:s.t===2?s.ivl:0,ni:w.sc.t===2?w.sc.ivl:0,ms:Math.min(60000,Date.now()-(shown||Date.now()))});
 if(D.revlog.length>100000)D.revlog.splice(0,D.revlog.length-100000);
 if(e===1&&s.t===2){const lf=conf().lapse.leechFails||8,n=w.sc.lapses;if(n>=lf&&(n-lf)%Math.max(1,Math.ceil(lf/2))===0)addTag(w,'leech')}}
window.bkAns=function(a){if(!st)return;const k=st.q[st.i],w=D.words[k],e=daily(st.l);
 try{if(a==='i')w.s=3;else if(a==='n'){}else if(a===5)grade(k,4,true);else grade(k,a,false)}catch(x){console.error(x)}
 e.done[k]=1;save();st.i++;st.flip=false;st.shown=Date.now();bkCard()};
function bind(){const c=document.getElementById('bkC');if(!c)return;let x0=0,y0=0,dx=0,on=false,moved=false;
 c.addEventListener('touchstart',ev=>{const t=ev.touches[0];x0=t.clientX;y0=t.clientY;dx=0;on=true;moved=false},{passive:true});
 c.addEventListener('touchmove',ev=>{if(!on)return;const t=ev.touches[0];dx=t.clientX-x0;if(Math.abs(dx)>10)moved=true;if(st.flip&&opt().swipe&&Math.abs(dx)>Math.abs(t.clientY-y0)){c.style.transform=`translateX(${dx}px) rotate(${dx/40}deg)`;c.classList.toggle('r',dx>60);c.classList.toggle('l',dx<-60)}},{passive:true});
 c.addEventListener('touchend',()=>{on=false;if(st&&st.flip&&opt().swipe&&Math.abs(dx)>90){bkAns(dx>0?3:'n');return}c.style.transform='';c.classList.remove('r','l');if(moved)c._sw=Date.now()});
 c.addEventListener('click',ev=>{if(c._sw&&Date.now()-c._sw<350)return;if(ev.target.closest('.bk-spk,.bk-img,.bk-lvb,.bk-sent'))return;bkFlip()})}
window.bkZoom=function(im,ev){if(ev)ev.stopPropagation();if(!im.src)return;const z=document.createElement('div');z.id='bkZ';z.innerHTML=`<img src="${im.src}" alt=""><button type="button" aria-label="Kapat">✕</button>`;z.onclick=()=>z.remove();document.body.appendChild(z)};
})();
