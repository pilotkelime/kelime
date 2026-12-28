// ChatGPT 4. test turu: E7 (iki pencere, hemen yenileme), K32 (liste), O45 (kart 'Bu cümlede'), L34 (web metni), O46 (yatay), S13 (sayaç)
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch(),er=[];const mk=async(W,H,c)=>{c=c||await b.newContext({viewport:{width:W,height:H},isMobile:true,hasTouch:true,serviceWorkers:'block'});const p=await c.newPage();p.on('pageerror',e=>{if(!/YT|ytApi|allow-same/.test(e.message))er.push(e.message)});await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);return p};
const ready=p=>p.waitForFunction(()=>window.booted&&!window._lxStale);
// Y8a iki pencere
let A=await mk(360,740);const ctx=A.context();
await A.evaluate(async()=>{setAppLang('en');D.courses=[{id:'c',l:'en',n:'K'}];D.words={'en:ilk':{w:'ilk',l:'en',s:1,lv:1,tr:'ilk',addAt:1}};D.texts=[{id:'t0',l:'en',c:'c',n:'0',t:'Hi there.'}];save();await flush()});
let B=await mk(360,740,ctx);
await A.evaluate(async()=>{D.words['en:apple']={w:'apple',l:'en',s:1,lv:1,tr:'elma',addAt:Date.now()};Object.assign(D.words['en:ilk'],{tr:'A düzeltti',amod:Date.now()});save();await flush()});
await Promise.all([B.waitForNavigation({timeout:20000}),B.evaluate(()=>{D.words['en:pear']={w:'pear',l:'en',s:1,lv:1,tr:'armut',addAt:Date.now()};D.texts.push({id:'tb',l:'en',c:'c',n:'B dersi',t:'From B.'});(D.revlog=D.revlog||[]).push({t:Date.now(),k:'en:pear',e:3,ty:0});save();flush()})]);
await ready(B);await B.waitForTimeout(800);
const m=await B.evaluate(async()=>{await flush();const d=await dataGet();return{w:Object.keys(d.words).filter(k=>/apple|pear/.test(k)).sort(),i:d.words['en:ilk'].tr,x:d.texts.map(x=>x.id).sort(),r:(d.revlog||[]).filter(r=>r.k==='en:pear').length,ls:Object.keys(localStorage).filter(k=>k.startsWith('lx-kurtar')).length}});
assert.deepStrictEqual(m,{w:['en:apple','en:pear'],i:'A düzeltti',x:['t0','tb'],r:1,ls:0},JSON.stringify(m));
// Y8b hemen yenileme (5 kez), silinen kelime geri gelmez
for(let i=0;i<5;i++){await B.evaluate(i=>{D.texts.push({id:'h'+i,l:'en',c:'c',n:'H'+i,t:'Hello '+i});save();D.words['en:zed'+i]={w:'zed'+i,l:'en',s:1,lv:1,tr:'z',addAt:Date.now()};save();location.reload()},i).catch(()=>{});await B.waitForLoadState();await ready(B);assert(await B.evaluate(i=>D.texts.some(x=>x.id==='h'+i)&&!!D.words['en:zed'+i],i),'yenilemede kayboldu '+i)}
assert.strictEqual(await B.evaluate(()=>D.texts.filter(x=>/^h/.test(x.id)).length),5);
// geri yükleme dönemi değişmişse eski defter kullanılmaz
await B.evaluate(()=>localStorage.setItem('lx-kurtar-eski',JSON.stringify({at:Date.now(),ep:'baska',words:{'en:hayalet':{w:'hayalet',s:1,addAt:Date.now()}}})));await B.reload();await ready(B);assert(await B.evaluate(()=>!D.words['en:hayalet']&&!localStorage.getItem('lx-kurtar-eski')));
await ctx.close();
// K32 liste + O43 kelime listesi dersi
let p=await mk(360,740);
const k=await p.evaluate(()=>{D.courses=[{id:'c',l:'en',n:'K'}];const w={w:'crane',l:'en',tr:'turna',s:1};const o=[lxImpSense(w,'vinç'),w.tr,lxImpSense(w,'turna'),lxImpSense(w,'kren'),w.tr];const x={w:'a',tr:''};lxImpSense(x,'bir');o.push(x.tr);return o});
assert.deepStrictEqual(k,[true,'turna / vinç',false,true,'turna / vinç / kren','bir']);
const s=await p.evaluate(()=>{D.words={'en:shield':{w:'shield',l:'en',s:1,lv:1,tr:'koruyucu siper',addAt:1}};D.texts=[{id:'a',l:'en',c:'c',n:'L',t:'shield, crane',keys:['en:shield']},{id:'b',l:'en',c:'c',n:'M',t:'The shield is big.'}];tab='lesson';const S='shield, crane';D.ctxSense={[ctxSenseKey('en','shield',S)]:{m:0,tr:'kalkan olmak',at:5},[ctxSenseKey('en','shield','The shield is big.')]:{m:0,tr:'kalkan',at:5}};cur=0;const a=lxCtx('en','shield',D.words['en:shield'],S,'').part;cur=1;const w=D.words['en:shield'],c=lxCtx('en','shield',w,'The shield is big.','').part;w.ued={at:9,h:[]};return[a,c,lxCtx('en','shield',w,'The shield is big.','').part]});
assert.deepStrictEqual(s,['koruyucu siper','kalkan','koruyucu siper']);
// O45 kart
for(const v of[0,1]){const c=await p.evaluate(async v=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),S='We waited on the bank of the river.';setAppLang('en');D.words={'en:bank':{w:'bank',l:'en',s:1,lv:1,tr:'banka',addAt:1}};D.ctxSense={[ctxSenseKey('en','bank',S)]:{m:0,tr:'kıyı',at:5}};D.texts=[{id:'v'+v,l:'en',c:'c',n:'A',t:S,trs:{0:'Kıyıda bekledik.'},...(v?{yt:'https://youtu.be/dQw4w9WgXcQ',cues:[{t:S,a:0,b:4}]}:{})}];cur=0;openL(0,true);setMode('sent');await w(500);card('bank',S,'en');await w(300);const h=document.querySelector('#sh .lx-here'),o=[h&&h.querySelector('b').textContent,document.getElementById('ankim').textContent.includes('banka'),D.words['en:bank'].tr];h.querySelector('[data-hl="2"]').click();await w(200);/* v1150 (O87): "Karta ekle" yerine seviye */{const q=(D.words['en:bank'].umean||[])[0]||{};o.push(q.t,q.lv,D.words['en:bank'].lv)}$('#sh').innerHTML='';return o},v);assert.deepStrictEqual(c,['kıyı',true,'banka','kıyı',2,1],JSON.stringify(c))}
// L34 web
const w=await p.evaluate(()=>{const P='The telescope has captured the deepest and sharpest infrared image of the distant universe to date.',md=`Title: First Deep Image From Webb Telescope - NASA
URL Source: https://x.y
Markdown Content:
[Explore](https://n/a)
* [Search](https://n/s)
### [Other headline about rockets](https://n/1)
5 min read
# First Deep Image From Webb Telescope

${Array(12).fill(0).map((_,i)=>P+' It was number '+i+' of the [galaxy cluster](https://n/g) pictures.').join('\n\n')}

## Share

* [Facebook](https://f)

## Details

Last Updated
Jul 12, 2022
Editor
Someone Name

## Explore More

### [Another story headline here](https://n/2)
4 min read
Sitemap
Was this page helpful?
Yes
No
Submit`,r=webFromMarkdown(md);const L=['Intro sentence is here and it is long enough.',...Array(12).fill(P),'Details',...Array(12).fill(P)];return{t:r.text,keep:webTailCut(L).length===L.length,lo:webGoodRatio(['Explore','Menu here','News now'])}});
assert(w.t.startsWith('The telescope has'),w.t.slice(0,200));assert(/galaxy cluster/.test(w.t)&&/number 11/.test(w.t));assert(!/Explore|headline|Facebook|Details|Sitemap|Submit|helpful|min read|Editor/.test(w.t),w.t.slice(-300));assert(w.keep);assert.strictEqual(w.lo,0);
// düzenleyince mod kalır; sayaç
const st=await p.evaluate(()=>{D.revlog=[{t:Date.now(),k:'en:a',e:3,ms:4000,ty:0},{t:Date.now(),k:'en:a',e:3,ms:8000,ty:0},{t:Date.now(),k:'en:b',e:3,ms:0,ty:0}];const a=adStudyLine();D.revlog.forEach(r=>r.ms=0);return[a,adStudyLine()]});assert.deepStrictEqual(st,['Bugün 2 kart, 3 cevap · 12 sn (kart başına 6,0 sn)','Bugün 2 kart, 3 cevap']);await p.close();
// Y9 yatay
p=await mk(740,360);const y=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),R=e=>e.getBoundingClientRect(),o={};setAppLang('en');D.courses=[{id:'c',l:'en',n:'K'}];D.words={'en:walrus':{w:'walrus',l:'en',s:1,lv:1,tr:'mors',ex:'The big walrus is near.',addAt:1}};D.texts=[{id:'a',l:'en',c:'c',n:'U',t:'The walrus boats river. We fly now.'}];cur=0;openL(0,true);for(const m of['read','scroll','sent']){setMode(m);await w(400);const b=document.querySelector('.vtop [aria-label="Geri"]');o[m]=b.offsetHeight>=44&&R(b).top>=0&&R(document.querySelector('.rd-pills')).right<=740}
 lessonStudyMode('fc',true);await w(500);q.flip=true;draw();await w(900);toast('deneme');const T=R([...document.querySelectorAll('.toast')].pop()),B=[...document.querySelectorAll('.fc-rate button,.study-card-actions button')].map(R);o.toast=B.every(x=>T.bottom<=x.top);o.btn=B.length===8&&B.every(x=>x.bottom<=360&&x.height>=44&&x.right<=740);return o});
const f=p.frames().find(x=>x!==p.mainFrame());y.tr=await f.evaluate(()=>{const r=document.querySelector('.tr').getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight});
assert.deepStrictEqual(y,{read:true,scroll:true,sent:true,toast:true,btn:true,tr:true},JSON.stringify(y));
assert.deepStrictEqual(er,[]);console.log('PASS rapor4-v1074');await b.close()})().catch(e=>{console.error(e);process.exit(1)})
