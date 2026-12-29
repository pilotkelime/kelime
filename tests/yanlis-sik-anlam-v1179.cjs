// v1179 (plan 2. adım, G10 ile aynı kutu): Öğren, Zayıf ve Boşluk'ta yanlış seçilince seçenekler anlamlarıyla tek kutuda: doğrusu ✓, seçilen ✕, ötekiler ?; dokununca anlamı. Test sonucunda yanlış seçilenin öbür yüzü yazar.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();for(const l of['en','de']){const p=await(await b.newContext({viewport:{width:412,height:850},hasTouch:true,isMobile:true,serviceWorkers:'block',colorScheme:'dark'})).newPage(),er=[];p.on('pageerror',e=>/allow-same-origin|serviceWorker/.test(e.message)||er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
await p.evaluate(l=>{const X={de:['Haus','Baum','Tisch','Lampe','Apfel','Stuhl','Fenster','Held','Buch','Freund'],en:['house','tree','table','lamp','apple','chair','window','hero','book','friend']}[l],P={de:'Wir sehen heute {} im Garten.',en:'We can see {} in the garden.'}[l];lxLangAdd(l);D.lang=l;D.so=null;D.words={};D.ls={};X.forEach((w,i)=>{D.words[l+':'+w.toLowerCase()]={w,l,s:1,lv:1,tr:'anlam'+i,en:'mean'+i,hint:'ipucu'+i,ex:P.replace('{}',w),extr:'Bugün onu görüyoruz.',sc:{t:3,lapses:3,due:0,ivl:1}}});DV++;studyDeck='';lessonWordStudy=null;so().langs={tr:true,en:false,syn:false};so().img=false;so().clType='mc';so().learnType='mc';so().ans='term';so().autoNext=false},l);
const box=async()=>p.evaluate(()=>{const B=document.querySelector('#p .wo-ansb');if(!B)return null;const C=[...B.querySelectorAll('.gr-chip')].map(c=>{const r=c.getBoundingClientRect();return{t:c.textContent.trim(),ok:c.classList.contains('ok'),mine:c.classList.contains('mine'),sel:c.classList.contains('sel'),w:Math.round(r.width),vis:c.offsetParent!==null}});const sh=[...B.querySelectorAll('.gr-why.shw')].map(e=>e.textContent.trim());return{C,sh,next:!!document.querySelector('#p .wo-next')}});
// --- Boşluk: yanlış şık
await p.evaluate(()=>{tab='study';mode='cloze';q=null;draw()});await p.waitForTimeout(400);
const top0=await p.evaluate(()=>Math.round(document.querySelector('#p .sm-sent').getBoundingClientRect().top));
const pk=await p.evaluate(()=>{const j=q.opt.findIndex(o=>o!==q.cur);const r={j,wrong:q.opt[j].w,wtr:q.opt[j].tr,cur:q.cur.w,ctr:q.cur.tr,hint:q.cur.hint,n:q.opt.length};clozeAns(j);return r});await p.waitForTimeout(300);
let x=await box();assert(x,'Boşluk kutu yok');assert.equal(x.C.length,pk.n);assert.equal(await p.locator('#p .sm-opt:visible').count(),0,'eski şıklar gizli');
const mine=x.C.filter(c=>c.mine);assert.equal(mine.length,1);assert(mine[0].sel&&mine[0].t.includes(pk.wrong),JSON.stringify(mine));
assert.equal(x.C.filter(c=>c.ok).length,1);assert(/✓/.test(x.C.find(c=>c.ok).t));assert.equal(x.C.filter(c=>!c.ok&&!c.mine&&/\?/.test(c.t)).length,pk.n-2);
assert.equal(new Set(x.C.map(c=>c.w)).size,1,'düğmeler eşit '+JSON.stringify(x.C.map(c=>c.w)));assert.equal(x.sh.length,1);
assert(x.sh[0].includes(pk.wrong+' = '+pk.wtr)&&x.sh[0].includes(pk.cur+' = '+pk.ctr)&&x.sh[0].includes(pk.hint),x.sh[0]);
{const t1=await p.evaluate(()=>Math.round(document.querySelector('#p .sm-sent').getBoundingClientRect().top));assert(Math.abs(t1-top0)<=1,'cümle yerinde '+top0+' '+t1)/* 1 px: boşluğa kelime yazılınca önceden de oluyor */}
// öteki şıkka dokun
const other=await p.evaluate(()=>{const B=[...document.querySelectorAll('#p .wo-ansb .gr-chip')];const i=B.findIndex(c=>!c.classList.contains('ok')&&!c.classList.contains('mine'));const o=q.opt[i];B[i].click();return o.w+' = '+o.tr});await p.waitForTimeout(150);
x=await box();assert.equal(x.sh.length,1);assert(x.sh[0].includes(other),x.sh[0]+' / '+other);assert(x.C.find(c=>c.mine)&&!x.C.find(c=>c.mine).sel);
if(l==='en')await p.screenshot({path:'/tmp/t/wo-cloze.png'});
const i0=await p.evaluate(()=>q.i);await p.click('#p .wo-next');await p.waitForTimeout(300);assert.equal(await p.evaluate(()=>q.i),i0+1,'Devam geçti');assert.equal(await p.locator('#p .wo-ansb').count(),0);
// Boşluk: Bilmiyorum
await p.evaluate(()=>clozeAns(-1));await p.waitForTimeout(200);x=await box();assert(x&&x.C.filter(c=>c.mine).length===0&&x.C.find(c=>c.ok).sel,'Bilmiyorum: doğrusu seçili');
// Boşluk: doğru cevapta kutu yok
await p.evaluate(()=>smNext());await p.waitForTimeout(300);await p.evaluate(()=>clozeAns(q.opt.indexOf(q.cur)));await p.waitForTimeout(200);assert.equal(await p.locator('#p .wo-ansb').count(),0,'doğruda kutu yok');
// --- Öğren ve Zayıf
for(const m of['learn','weak']){await p.evaluate(m=>{tab='study';mode=m;q=null;draw()},m);await p.waitForTimeout(400);
 const r=await p.evaluate(()=>{const B=[...document.querySelectorAll('#p .opt')],w=D.words[q.cur],i=q.opts.findIndex(o=>o!==w);const o=q.opts[i];B[i].click();return{wrong:o.w,wtr:o.tr,cur:w.w,ctr:w.tr,n:q.opts.length}});await p.waitForTimeout(250);
 x=await box();assert(x,m+' kutu yok');assert.equal(x.C.length,r.n);assert.equal(await p.locator('#p .opt:visible').count(),0,m+' eski şıklar gizli');
 assert(x.C.find(c=>c.mine).t.includes(r.wrong));assert(x.sh[0].includes(r.wrong+' = '+r.wtr)&&x.sh[0].includes(r.cur+' = '+r.ctr),m+x.sh[0]);
 const ov=await p.evaluate(()=>{const P=document.querySelector('#p');return P.scrollWidth-P.clientWidth});assert(ov<=1,'yana taşma '+ov);
 if(l==='en'&&m==='learn')await p.screenshot({path:'/tmp/t/wo-learn.png'});
 await p.click('#p .wo-next');await p.waitForTimeout(300);assert.equal(await p.locator('#p .wo-ansb').count(),0);assert(await p.locator('#p .opt:visible').count()>=2,m+' sonraki soru');
 // Bilmiyorum
 await p.evaluate(()=>lFeedback(false,true));await p.waitForTimeout(200);x=await box();assert(x&&!x.C.some(c=>c.mine)&&x.C.find(c=>c.ok).sel,m+' Bilmiyorum');await p.evaluate(()=>lNext())}
// Öğren: anlam seçenekli yön (def)
await p.evaluate(()=>{so().ans='def';mode='learn';q=null;draw()});await p.waitForTimeout(350);
const rd=await p.evaluate(()=>{const B=[...document.querySelectorAll('#p .opt')],w=D.words[q.cur],i=q.opts.findIndex(o=>o!==w);const o=q.opts[i];B[i].click();return o.w+' = '+o.tr});await p.waitForTimeout(250);x=await box();assert(x.sh[0].includes(rd)&&x.C.find(c=>c.mine).t.includes(rd.split(' = ')[1]),x.sh[0]);
// --- Test: sonuçta yanlış seçilenin öbür yüzü
await p.evaluate(()=>{so().ans='term';D.testOpt={n:4,types:{tf:false,mc:true,wr:false,mt:false}};mode='test';q=null;draw()});await p.waitForTimeout(300);await p.click('#tgo');await p.waitForTimeout(300);
const tw=await p.evaluate(()=>q.qs.map(x=>{const i=x.opts.findIndex(o=>o!==x.w);q.ans[x.id]=i;return x.opts[i].w+' = '+x.opts[i].tr}));await p.click('#tsend');await p.waitForTimeout(300);
const rows=await p.evaluate(()=>[...document.querySelectorAll('#p .trow.bad')].map(e=>e.textContent));assert.equal(rows.length,tw.length);tw.forEach(t=>assert(rows.some(r=>r.includes(t)),t+' / '+rows.join('|')));
assert.deepEqual(er,[]);await p.context().close()}await b.close();console.log('PASS yanlis-sik-anlam')})().catch(e=>{console.error(String(e&&e.stack||e).slice(0,1500));process.exit(1)});
