// Bilgi Kartları: günün kelimeleri → ayar sayfası → sade çalışma sayfası (resim, cümle, örnek)
(function(){
const DEF={view:'lq',auto:true,swipe:true,zoom:true,
 f:{term:true,src:true,tr:false,img:false,tags:false,bar:true},
 b:{term:true,src:true,tr:true,img:true,tags:false,note:false,bar:true}};
const FR=[['term','Terim'],['src','Kaynak Metin'],['tr','Çeviri'],['img','Resim'],['tags','Etiketler'],['bar','Durum Çubuğu']];
const BK=[['term','Terim'],['src','Kaynak Metin'],['tr','Çeviri'],['img','Resim'],['tags','Etiketler'],['note','Not'],['bar','Durum Çubuğu']];
const E=s=>typeof esc==='function'?esc(s):String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const L=()=>typeof lang==='function'?lang():(D.lang||'en');
function opt(){const b=D.bk=D.bk||{};if(b.v!==4){b.v=4;b.day=undefined}for(const k of Object.keys(DEF)){if(b[k]===undefined)b[k]=typeof DEF[k]==='object'?{...DEF[k]}:DEF[k]}
 for(const s of['f','b'])for(const k of Object.keys(DEF[s]))if(b[s][k]===undefined)b[s][k]=DEF[s][k];return b}
const dayK=()=>new Date(typeof dayStart==='function'?dayStart():Date.now()).toDateString();
const imgsOf=w=>(w.imgs&&w.imgs.length?w.imgs:(w.img?[w.img]:[])).filter(Boolean);
const mean=w=>String(w.tr||w.en||'').trim();

// Günün kelimeleri = Anki kuyruğu (yeni/öğrenme/tekrar sayıları, sıra ve limitler Anki ayarlarından gelir)
const deckOf=l=>'@L:'+l;
function cnt(l){try{const c=counts(deckOf(l));return{n:c.n||0,l:c.l||0,r:c.r||0,t:(c.n||0)+(c.l||0)+(c.r||0)}}catch(e){return{n:0,l:0,r:0,t:0}}}
window.bkHomeCard=function(l){try{const c=cnt(l);let nx=null;try{nx=nextCard(deckOf(l))}catch(e){}const w=nx&&D.words[nx[0]];
 return`<div class="bk-home"><button type="button" class="bk-home-main" onclick="bkOpen()" aria-label="Günün kelimeleri"><div class="bk-home-body"><div class="bk-kick">Günün kelimeleri</div><div class="bk-home-t">${c.t?`${c.t} kelime hazır`:'Bugünkü kelimeler tamam ✓'}</div>${w?`<div class="bk-home-s">${E(w.w)}${mean(w)?' · '+E(mean(w).split(' / ')[0]):''}</div>`:''}</div><span class="lx-chev" aria-hidden="true">›</span></button><button type="button" class="bk-home-gear" onclick="bkSettingsOpen()" aria-label="Bilgi Kartları ayarları">⚙</button></div>`}catch(x){return''}};

let root=null,st=null,pop=null;
function ensure(){if(root)return root;root=document.createElement('div');root.id='bkL';document.body.appendChild(root);
 pop=()=>{if(root&&root.dataset.open)bkClose(true)};addEventListener('popstate',pop);return root}
function show(h){ensure();root.dataset.open='1';root.innerHTML=h}
window.bkClose=function(fromPop){if(!root)return;const z=document.getElementById('bkZ');if(z)z.remove();root.dataset.open='';root.innerHTML='';root.remove();root=null;st=null;try{speechSynthesis.cancel()}catch(e){}
 if(!fromPop&&history.state&&history.state.bk)history.back();if(typeof draw==='function')draw()};

// ---------- Ayar sayfası ----------
const sw=(on,fn)=>`<button type="button" class="bk-sw${on?' on':''}" role="switch" aria-checked="${on}" onclick="${fn}"><i></i></button>`;
const row=(t,r)=>`<div class="bk-row"><span>${t}</span>${r}</div>`;
function push(){if(!(history.state&&history.state.bk))try{history.pushState({bk:1},'')}catch(e){}}
window.bkOpen=function(){const l=L();if(opt().view==='anki'){startRev(deckOf(l));return}push();bkStart()};
window.bkSettingsOpen=function(){push();st=null;bkSettings()};
window.bkGo=function(){const l=L();if(opt().view==='anki'){const z=document.getElementById('bkL');bkClose();startRev(deckOf(l));return}if(st&&st.k)bkCard();else bkStart()};
window.bkView=function(v){opt().view=v;save();bkSettings()};
window.bkSettings=function(){const l=L(),b=opt(),c=cnt(l),an=b.view==='anki';
 const grp=(s,list)=>list.map(([k,t])=>row(t,sw(b[s][k],`bkTog('${s}','${k}')`))).join('');
 show(`<div class="bk-page"><div class="bk-top"><button type="button" class="bk-ib" onclick="${st&&st.k?'bkCard()':'bkClose()'}" aria-label="Geri">‹</button><b>Bilgi Kartları</b><span class="bk-ib"></span></div>
 <div class="bk-scroll"><div class="bk-sec">GÖRÜNÜM</div><div class="bk-seg"><button type="button" class="${an?'':'on'}" onclick="bkView('lq')">Bilgi Kartı</button><button type="button" class="${an?'on':''}" onclick="bkView('anki')">Anki</button></div>
 <div class="bk-fine">Hangi görünümü seçersen seç, kelimeler Anki kuyruğundan gelir ve cevapların Anki takvimine işlenir (günlük limitler, sıra ve aralıklar Anki ayarlarından).</div>
 ${an?'':`<div class="bk-sec">SEÇENEKLER</div><div class="bk-box">
 ${row('Metinden Sese Otomatik Çal',sw(b.auto,"bkTog('','auto')"))}${row('Kaydırarak yanıtla <small>Sağ: İyi · Sol: Tekrar</small>',sw(b.swipe,"bkTog('','swipe')"))}${row('Resme dokununca büyüt',sw(b.zoom,"bkTog('','zoom')"))}</div>
 <div class="bk-sec">ÖNÜ</div><div class="bk-box">${grp('f',FR)}</div>
 <div class="bk-sec">GERİ</div><div class="bk-box">${grp('b',BK)}</div>`}<div style="height:96px"></div></div>
 <div class="bk-foot"><button type="button" class="bk-go" onclick="bkGo()" ${c.t?'':'disabled'}>Çalış · ${c.t} kelime</button></div></div>`)};
window.bkTog=function(s,k){const b=opt();if(s)b[s][k]=!b[s][k];else b[k]=!b[k];save();const sc=root&&root.querySelector('.bk-scroll'),y=sc?sc.scrollTop:0;bkSettings();const n=root.querySelector('.bk-scroll');if(n)n.scrollTop=y};

// ---------- Çalışma sayfası ----------
window.bkStart=function(){const l=L();st={l,deck:deckOf(l),k:null,flip:false,shown:Date.now(),done:0};bkNext()};
function bkNext(){let c=null;try{c=nextCard(st.deck)}catch(e){}st.k=c?c[0]:null;st.ty=c?c[2].t:0;st.flip=false;st.shown=Date.now();bkCard()}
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
window.bkCard=bkCard;
function cntBar(){const c=cnt(st.l),t=st.ty;return`<b class="bk-cnt"><span class="n${t===0?' cur':''}">${c.n}</span> <span class="l${t===1||t===3?' cur':''}">${c.l}</span> <span class="r${t===2?' cur':''}">${c.r}</span></b>`}
function bkCard(){if(!st)return;const k=st.k;
 if(!k){show(`<div class="bk-page"><div class="bk-top"><span class="bk-ib"></span><b>Tamamlandı</b><button type="button" class="bk-ib" onclick="bkClose()" aria-label="Kapat">✕</button></div><div class="bk-end"><div class="bk-bigok">✓</div><h2>Şimdilik bu kadar</h2><p>${st.done} kart çalışıldı</p></div><div class="bk-foot"><button type="button" class="bk-go" onclick="bkClose()">Kapat</button></div></div>`);return}
 const w=D.words[k],back=st.flip;
 show(`<div class="bk-page"><div class="bk-top"><button type="button" class="bk-ib" onclick="bkClose()" aria-label="Kapat">✕</button>${cntBar()}<button type="button" class="bk-ib" onclick="bkSettings()" aria-label="Ayarlar">⚙</button></div>
 <div class="bk-stage"><div class="bk-card${back?' back':''}" id="bkC">${face(w,back)}</div></div>${opt()[back?'b':'f'].bar?`<div class="bk-pin">${lvBar(w)}</div>`:''}</div>`);
 if(typeof fill==='function')fill();bind();
 if(opt().auto&&!back)setTimeout(()=>bkSay(),250)}
window.bkSay=function(ev){if(ev){ev.stopPropagation()}if(!st)return;const w=D.words[st.k];if(w&&typeof speak==='function')speak(w.w,st.l,1)};
window.bkFlip=function(){if(!st)return;st.flip=!st.flip;bkCard()};
// Çalışma sonucu Anki zamanlayıcısına işlenir: 1 Tekrar, 2 Zor, 3 İyi, 4 Kolay, ✓ Biliyorum (bilinen).
function grade(k,e,kn){const w=D.words[k];if(!w)return;const s=sc(w),t=today(),shown=st&&st.shown;logAct('rev');
 if(s.t===0)t.n++;else if(s.t===2)t.r++;
 w.sc=nextSc(s,e,Date.now(),true);w.due=w.sc.due;syncLv(w);if(kn){w.s=2;logAct('kn')}
 D.revlog=D.revlog||[];D.revlog.push({t:Date.now(),k,e,kn:kn?1:undefined,ty:s.t,iv:s.t===2?s.ivl:0,ni:w.sc.t===2?w.sc.ivl:0,ms:Math.min(60000,Date.now()-(shown||Date.now()))});
 if(D.revlog.length>100000)D.revlog.splice(0,D.revlog.length-100000);
 if(e===1&&s.t===2){const lf=conf().lapse.leechFails||8,n=w.sc.lapses;if(n>=lf&&(n-lf)%Math.max(1,Math.ceil(lf/2))===0)addTag(w,'leech')}}
window.bkAns=function(a){if(!st||!st.k)return;const k=st.k,w=D.words[k];
 try{if(a==='i')w.s=3;else if(a===5)grade(k,4,true);else grade(k,a,false)}catch(x){console.error(x)}
 save();st.done++;bkNext()};
function bind(){const c=document.getElementById('bkC');if(!c)return;let x0=0,y0=0,dx=0,on=false,moved=false;
 c.addEventListener('touchstart',ev=>{const t=ev.touches[0];x0=t.clientX;y0=t.clientY;dx=0;on=true;moved=false},{passive:true});
 c.addEventListener('touchmove',ev=>{if(!on)return;const t=ev.touches[0];dx=t.clientX-x0;if(Math.abs(dx)>10)moved=true;if(st.flip&&opt().swipe&&Math.abs(dx)>Math.abs(t.clientY-y0)){c.style.transform=`translateX(${dx}px) rotate(${dx/40}deg)`;c.classList.toggle('r',dx>60);c.classList.toggle('l',dx<-60)}},{passive:true});
 c.addEventListener('touchend',()=>{on=false;if(st&&st.flip&&opt().swipe&&Math.abs(dx)>90){bkAns(dx>0?3:1);return}c.style.transform='';c.classList.remove('r','l');if(moved)c._sw=Date.now()});
 c.addEventListener('click',ev=>{if(c._sw&&Date.now()-c._sw<350)return;if(ev.target.closest('.bk-spk,.bk-img,.bk-lvb,.bk-sent'))return;bkFlip()})}
window.bkZoom=function(im,ev){if(ev)ev.stopPropagation();if(!im.src)return;const z=document.createElement('div');z.id='bkZ';z.innerHTML=`<img src="${im.src}" alt=""><button type="button" aria-label="Kapat">✕</button>`;z.onclick=()=>z.remove();document.body.appendChild(z)};
})();
