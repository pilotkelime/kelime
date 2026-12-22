// v793: Görünüm: YAZI BOYUTU ve YAZI KALINLIĞI tek bölüm, hangi yazı olduğu içinde seçilir (5 parça); örnek ve gerçek ders aynı değeri gösterir. en/de/ru, S26 Ultra ölçüsü.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:412,height:838},deviceScaleFactor:+process.env.DSF||1,isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const T={en:['The soothing power of books. We read every day.','soothing'],de:['Ich lese ein gutes Buch. Wir lernen jeden Tag.','buch'],ru:['Я читаю книгу. Мы учимся каждый день.','книгу']};
const cs=(q,ps)=>p.evaluate(([q,ps])=>{const e=document.querySelector(q);if(!e)return null;const c=getComputedStyle(e,ps||undefined);return{px:parseFloat(c.fontSize),w:+c.fontWeight,i:c.fontStyle,ff:c.fontFamily}},[q,ps]);
for(const l of ['en','de','ru']){
 await p.evaluate(([l,t])=>{document.getElementById('sh2')?.remove();lxLookReset(true);D.readerPrefs={gloss:'all',size:21};D.vtr=true;D.words={};D.words[wkey(l,t[1])]={w:t[1],tr:'kitap',s:1,lv:2};setAppLang(l);D.courses=[{id:'c1',l,n:'K'}];D.texts=[{id:'t1',l,c:'c1',n:'Ders',t:t[0],trs:{0:'Çeviri bir.',1:'Çeviri iki.'},showTr:true}];save();cur=0;mode='read';tab='lesson';draw();applyReaderPrefs();window.readerPrefTab='theme';window.rpSecOpen={theme:'YAZI BOYUTU'};readerPrefsMenu()},[l,T[l]]);await p.waitForTimeout(300);
 const before=await cs('#txt .rdtr');
 const m=await p.evaluate(()=>[...document.querySelectorAll('#sh2 details.rp-sec')].map(d=>d.dataset.k));assert.equal(m.filter(k=>/BOYUTU/.test(k)).length,1,m.join());
 const val=k=>p.evaluate(k=>document.querySelector('#sh2 details.rp-sec[data-k="'+k+'"] .rp-sec-v').textContent,k);
 const size=async(part,v)=>{await p.evaluate(([a,v])=>{rpSizePart(a);const r=document.getElementById('rpsr');r.value=v;r.oninput();r.onchange()},[part,v]);await p.waitForTimeout(80);assert(await p.$('#sh2 details[data-k="YAZI BOYUTU"][open]'),'bölüm açık kalmalı')};
 await size('translation',25);assert.equal(await val('YAZI BOYUTU'),'Çeviri · 25px');assert.equal((await cs('#sh2 .rp-pv-t')).px,25);
 let t=await cs('#txt .rdtr');assert.equal(t.px,25);assert.equal(t.i,before.i,'eğiklik boyutla değişmez');
 await size('gloss',60);const g=await cs('#sh2 .rp-pv-w i');assert(Math.abs(g.px-21*.6)<.2,'örnek gerçek oranı gösterir '+g.px);assert(Math.abs((await cs('#txt .w.hasgl','::after')).px-21*.6)<.3);
 await size('list',19);assert.equal((await cs('#sh2 .rp-pv-l b')).px,19);
 await size('peek',130);const pk=await p.evaluate(()=>[document.querySelector('#sh2 .rp-pv-k').hidden,document.querySelector('#sh2 .rp-pv-l').hidden]);assert.deepEqual(pk,[false,true]);assert(Math.abs((await cs('#sh2 .rp-pv-k b')).px-23.4)<.1);
 if(process.env.SHOT){await p.screenshot({path:process.env.SHOT+'/'+l+'-peek.png'});await p.evaluate(()=>rpSizePart('translation'));await p.waitForTimeout(200);await p.screenshot({path:process.env.SHOT+'/'+l+'-tr.png'})}
 // sıfırla yalnız seçili parçayı geri alır
 await p.evaluate(()=>{rpSizePart('translation');document.querySelector('.rp-reset[data-k=size]').click()});assert.equal((await cs('#txt .rdtr')).px,before.px);assert.equal((await p.evaluate(()=>readerPrefs().glSize)),60);
 // kalınlık
 const wt=async(part,v)=>{await p.evaluate(([a,v])=>{rpWeightPart(a);document.querySelector('#sh2 [data-weight="'+v+'"]').click()},[part,v]);await p.waitForTimeout(80)};
 await wt('main','bold');await wt('gloss','normal');await wt('list','normal');await wt('peek','normal');await wt('translation','bold');assert.equal(await val('YAZI KALINLIĞI'),'Çeviri · Kalın');
 assert.equal((await cs('#txt .rdtr')).w,650);assert.equal((await cs('#sh2 .rp-pv-t')).w,650);assert.equal((await cs('#txt .w')).w,650);assert.equal((await cs('#txt .w.hasgl','::after')).w,400);assert.equal((await cs('#sh2 .rp-pv-l b')).w,400);
 const lay=await p.evaluate(()=>{const c=document.querySelector('#sh2 .reader-content');return[c.scrollWidth-c.clientWidth,document.documentElement.scrollWidth-innerWidth]});assert(lay[0]<=0&&lay[1]<=0,lay.join());
 if(process.env.SHOT){await p.evaluate(()=>{document.querySelector('#sh2 details[data-k="YAZI KALINLIĞI"]').open=true});await p.waitForTimeout(500);await p.screenshot({path:process.env.SHOT+'/'+l+'-w.png'})}
 await p.evaluate(()=>{document.getElementById('sh2').remove();document.querySelector('#txt .w.hasgl').click()});await p.waitForTimeout(400);
 const k=await cs('#lxpk .lxpk-w');assert(k&&Math.abs(k.px-23.4)<.1&&k.w===400,JSON.stringify(k));const r=await p.evaluate(()=>{const r=document.getElementById('lxpk').getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight});assert(r,'balon ekranda');
 await p.evaluate(()=>{document.getElementById('lxpk').remove();mode='sent';D.texts[0].si=0;draw()});await p.waitForTimeout(600);
 const li=await cs('.vswr b');assert(li.px===19&&li.w===400,JSON.stringify(li));assert.equal((await cs('#trb')).w,650);
}
// Tekrar eden seçenekler: çeviri yalnız Okuma'da ve menü açık kalır; video/ekran kapalı dinleme yalnız Ders'te yan yana
const d=await p.evaluate(()=>{D.texts[0].yt='https://youtu.be/dQw4w9WgXcQ';const o={};for(const vl of [0,1]){window.rpVl=vl;for(const t of ['read','lesson']){window.readerPrefTab=t;readerPrefsMenu();const c=document.querySelector('#sh2 .reader-content');o[t+vl]=c.textContent;if(t==='lesson'){const r=[...c.querySelectorAll('.rp-lesson-acts button')].map(x=>x.getBoundingClientRect());o['r'+vl]=r.map(x=>Math.round(x.left+x.right));o['b'+vl]=[...c.querySelectorAll('.rp-lesson-acts button')].map(x=>x.textContent.trim())}else o['l'+vl]=[...c.querySelectorAll('.reader-translate option')].map(x=>x.value)}}window.rpVl=0;window.readerPrefTab='read';readerPrefsMenu();D.vtr=false;document.querySelector('.reader-translate>button').click();o.open=!!document.getElementById('sh2')&&D.vtr;return o});
assert(!/Çevirileri getir/.test(d.lesson0+d.lesson1)&&!/ekran kapal/i.test(d.read0+d.read1));assert(d.b0.some(x=>/Video ile izle/.test(x))&&!d.b1.some(x=>/Video ile izle/.test(x)));for(const b of [d.b0,d.b1])assert.equal(b.filter(x=>/Ekran kapalı/.test(x)).length,1);assert.deepEqual(d.l0,['tr','en','de']);assert(d.open);console.log(d.b0.join(' | '),d.r0.join());
if(process.env.SHOT){await p.evaluate(()=>{window.readerPrefTab='lesson';readerPrefsMenu()});await p.screenshot({path:process.env.SHOT+'/lesson.png'})}
assert.deepEqual(er,[]);console.log('PASS part-size-weight en/de/ru');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
