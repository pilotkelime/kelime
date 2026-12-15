// Bilgi Kartları: günün kelimeleri = Anki çalışma ekranı. Bu dosya yalnız (1) ana sayfa kartı, (2) görünüm ayarları ve
// (3) Anki kartındaki alanları ön/geri için süzen bkFilter'ı sağlar. Kuyruk, limitler ve zamanlama tamamen Anki'nindir.
(function(){
const DEF={on:true,
 f:{term:true,src:true,tr:false,img:false,tags:false,note:false},
 b:{term:true,src:true,tr:true,img:true,tags:true,note:true}};
const LST=[['term','Terim'],['src','Kaynak Metin'],['tr','Çeviri'],['img','Resim'],['tags','Etiketler'],['note','Not']];
const E=s=>typeof esc==='function'?esc(s):String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const L=()=>typeof lang==='function'?lang():(D.lang||'en');
function opt(){const b=D.bk=D.bk||{};if(b.v!==5){b.v=5;b.f=undefined;b.b=undefined;b.day=undefined}
 if(b.on===undefined)b.on=DEF.on;for(const s of['f','b']){b[s]=b[s]||{};for(const k of Object.keys(DEF[s]))if(b[s][k]===undefined)b[s][k]=DEF[s][k]}return b}
const mean=w=>String(w.tr||w.en||'').trim();
const deckOf=l=>'@L:'+l;
function cnt(l){try{const c=counts(deckOf(l));return{n:c.n||0,l:c.l||0,r:c.r||0,t:(c.n||0)+(c.l||0)+(c.r||0)}}catch(e){return{n:0,l:0,r:0,t:0}}}
window.bkHomeCard=function(l){try{const c=cnt(l);let nx=null;try{nx=nextCard(deckOf(l))}catch(e){}const w=nx&&D.words[nx[0]];
 return`<div class="bk-home"><button type="button" class="bk-home-main" onclick="bkOpen()" aria-label="Günün kelimeleri"><div class="bk-home-body"><div class="bk-kick">Günün kelimeleri</div><div class="bk-home-t">${c.t?`${c.t} kelime hazır`:'Bugünkü kelimeler tamam ✓'}</div>${w?`<div class="bk-home-s">${E(w.w)}${mean(w)?' · '+E(mean(w).split(' / ')[0]):''}</div>`:''}</div><span class="lx-chev" aria-hidden="true">›</span></button><button type="button" class="bk-home-gear" onclick="bkSettingsOpen()" aria-label="Bilgi Kartları ayarları">⚙</button></div>`}catch(x){return''}};

// Anki kartının alanlarını görünüm ayarına göre süz (ön: f, geri: b). Şablon ve zamanlama değişmez.
window.bkFilter=function(f,back){const b=opt();if(!b.on)return f;const o=b[back?'b':'f'],g={...f};
 if(!o.term)g.Kelime='';if(!o.src)g.Cümle='';if(!o.img)g.Resim='';if(!o.tr){g.Türkçe='';g.İngilizce=''}
 if(g.Etiketler!=null){const d=document.createElement('div');d.innerHTML=g.Etiketler;const h=[...d.querySelectorAll('.hint')];
  if(!o.note)h.forEach(x=>x.remove());if(!o.tags){const keep=o.note?h.map(x=>x.outerHTML).join(''):'';g.Etiketler=keep}else g.Etiketler=d.innerHTML}
 return g};

// Ön yüzde şablonda olmayan ama açılmış alanlar (çeviri, etiket/not) kelimenin altına eklenir
window.bkExtra=function(f,qfmt){const b=opt();if(!b.on)return'';const g=window.bkFilter(f,false),has=n=>new RegExp('{{[^}]*'+n+'\\b').test(qfmt);let h='';
 if(!has('Türkçe')&&g.Türkçe)h+=`<div class="tr">${g.Türkçe}</div>`;if(!has('İngilizce')&&g.İngilizce)h+=`<div class="en">${g.İngilizce}</div>`;
 if(!has('Etiketler')&&g.Etiketler)h+=`<div class="tags">${g.Etiketler}</div>`;return h};

// Anki ekranı (günün kelimeleri): ince üst çubuk + altta Bilgi Kartları seviye çubuğu; cevaplar Anki zamanlayıcısına gider
window.bkTop=function(k,cur){const I=n=>typeof lxIcon==='function'?lxIcon(n,'solo'):'';
 return`<div class="rtop bkt"><button onclick="bkExit()" aria-label="Geri">${I('back')}</button><span class="rdn"><b class="cn">${k.n}</b> <b class="cl">${k.l}</b> <b class="cr">${k.r}</b></span>${rv.undo?`<button title="Geri al" onclick="revUndo()">${I('undo')}</button>`:''}${cur?`<button title="Görünüm" onclick="bkViewOpen()">${I('gear')}</button><button title="Diğer" onclick="revMenu()">${I('more')}</button>`:''}</div>`};
window.bkExit=function(){document.body.classList.remove('reviewing');rv=null;go('home')};
window.bkBar=function(w){const v=w.s==2?5:(w.lv||1);
 return`<div class="bk-lvb"><button type="button" class="bk-l0" onclick="bkIgnore()" aria-label="Yoksay">${typeof lxIcon==='function'?lxIcon('eyeoff','solo'):'🚫'}</button>${[1,2,3,4].map(n=>`<button type="button" class="bk-l bk-l${n}${v===n?' cur':''}" onclick="answer(${n})" aria-label="${['','Tekrar','Zor','İyi','Kolay'][n]}">${n}</button>`).join('')}<button type="button" class="bk-l5${v===5?' cur':''}" onclick="answer(5)" aria-label="Biliyorum">✓</button></div>`};
window.bkIgnore=function(){const w=D.words[rv.k];if(!w)return;snap();w.s=3;save();rv.ans=false;revShow()};

let root=null;
function show(h){if(!root){root=document.createElement('div');root.id='bkL';document.body.appendChild(root);addEventListener('popstate',()=>{if(root&&root.dataset.open)bkClose(true)})}root.dataset.open='1';root.innerHTML=h}
window.bkClose=function(fromPop){if(!root)return;const nh=root.dataset.nh;root.remove();root=null;if(!fromPop&&!nh&&history.state&&history.state.bk)history.back()};
const reviewing=()=>typeof rv!=='undefined'&&rv&&document.body.classList.contains('reviewing');
function push(){if(!(history.state&&history.state.bk))try{history.pushState({bk:1},'')}catch(e){}}
window.bkOpen=function(){rv={deck:deckOf(L()),ans:false,undo:null,bk:1};document.body.classList.add('reviewing');revShow()};
window.bkSettingsOpen=function(){push();bkSettings()};
window.bkViewOpen=function(){bkSettings();root.dataset.nh=1};
window.bkGo=function(){bkClose();if(reviewing()){revShow();return}bkOpen()};

const sw=(on,fn)=>`<button type="button" class="bk-sw${on?' on':''}" role="switch" aria-checked="${on}" onclick="${fn}"><i></i></button>`;
const row=(t,r)=>`<div class="bk-row"><span>${t}</span>${r}</div>`;
window.bkSettings=function(){const l=L(),b=opt(),c=cnt(l);
 const grp=s=>LST.map(([k,t])=>row(t,sw(b[s][k],`bkTog('${s}','${k}')`))).join('');
 show(`<div class="bk-page"><div class="bk-top"><button type="button" class="bk-ib" onclick="bkGo()" aria-label="Geri">‹</button><b>Bilgi Kartları</b><span class="bk-ib"></span></div>
 <div class="bk-scroll"><div class="bk-fine">Günün kelimeleri Anki çalışma ekranında açılır. Kuyruk, günlük limitler ve zamanlama Anki'nindir; burada yalnız kartta nelerin görüneceğini seçersin.</div>
 <div class="bk-sec">GÖRÜNÜM</div><div class="bk-box">${row('Bu görünüm ayarlarını uygula',sw(b.on,"bkTog('','on')"))}</div>
 ${b.on?`<div class="bk-sec">ÖNÜ</div><div class="bk-box">${grp('f')}</div><div class="bk-sec">GERİ</div><div class="bk-box">${grp('b')}</div>`:'<div class="bk-fine">Kapalıyken kart, Anki şablonundaki gibi tam görünür.</div>'}<div style="height:96px"></div></div>
 <div class="bk-foot"><button type="button" class="bk-go" onclick="bkGo()">${reviewing()?'Karta dön':'Çalış · '+c.t+' kelime'}</button></div></div>`)};
window.bkTog=function(s,k){const b=opt();if(s)b[s][k]=!b[s][k];else b[k]=!b[k];save();const sc=root&&root.querySelector('.bk-scroll'),y=sc?sc.scrollTop:0;bkSettings();const n=root.querySelector('.bk-scroll');if(n)n.scrollTop=y};
})();
