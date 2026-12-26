// v989 (kılavuz L18; v992 L19: değişen cümlenin eski çevirisi düşer, tekrar eden cümle çeviriyi paylaşır): ders düzenleme. Kendi dersi düzenlenir, kütüphane dersi kilitli; çeviri/zaman/okuma yeri korunur; geri alma; My Mistakes düzeltmesi gece dosyasına dayanır; depo damgası.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const SHOT=process.env.SHOT;
(async()=>{const b=await chromium.launch();for(const[W,H,l,th]of[[412,891,'en','light'],[360,640,'de','dark'],[412,891,'ru','light']]){const p=await(await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));p.on('dialog',d=>d.accept());await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const S={en:['The cat sleeps.','A dog runs fast.','We eat bread.','She reads a book.'],de:['Die Katze schläft.','Ein Hund läuft schnell.','Wir essen Brot.','Sie liest ein Buch.'],ru:['Кошка спит.','Собака бежит быстро.','Мы едим хлеб.','Она читает книгу.']}[l];
 const r=await p.evaluate(async([l,S,th])=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={},$=s=>document.querySelector(s),X=window.lxLesEdDebug;pickTheme(th);setAppLang(l);D.trFixV=2;D.words={};
  window.translateLesson=x=>{window._trq=(window._trq||0)+1};
  D.courses=[{id:'c1',l,n:'Benim'},{id:'c2',l,n:'Kütüphane'}];
  D.texts=[{id:'own',l,c:'c1',n:'Kendi dersim',t:S.join(' '),trs:{0:'T0',1:'T1',2:'T2',3:'T3'},done:1,tg:['x']},
   {id:'lib',l,c:'c2',n:'Kütüphane dersi',t:S.join(' '),src:'lingq',lqid:12345},
   {id:'libau',l,c:'c2',n:'Sesli kütüphane',t:S.join(' '),src:'lingq',lqid:12346,au:'https://x/a.mp3'},
   {id:'cp',l,c:'c1',n:'Kopya',t:S.join(' '),cp:'lib'},
   {id:'yt',l,c:'c1',n:'Video',yt:'abc',t:S.join('\n'),cues:S.map((t,i)=>({a:i*2,b:i*2+2,t,tr:'C'+i}))},
   {id:'wl',l,c:'c1',n:'Liste',t:'a b',keys:['a','b']},
   {id:'au',l,c:'c1',n:'Sesli',t:S.join(' '),au:'https://x/b.mp3',dur:8,cueEst:1,cueAl:1,cues:S.map((t,i)=>({a:i*2,b:i*2+2,t})),trs:{0:'T0',1:'T1',2:'T2',3:'T3'}}];
  o.kind=D.texts.map(lxLesKind).join(',');o.can=D.texts.map(lxLesCan).join(',');
  // menüler
  tab='lib';draw();await w(100);lessonMenu(0);o.m1=[...document.querySelectorAll('#sh2 .msh button')].map(x=>x.textContent.trim()).filter(t=>/Dersi düzenle|Ses ekle|Metni temizle/.test(t)).join('|');$('#sh2').remove();
  lessonMenu(1);o.m2=[...document.querySelectorAll('#sh2 .msh button')].map(x=>x.textContent.trim()).filter(t=>/Dersi düzenle|Ses ekle|Metni temizle/.test(t)).join('|');$('#sh2').remove();
  lessonMenu(2);o.m3=[...document.querySelectorAll('#sh2 .msh button')].map(x=>x.textContent.trim()).filter(t=>/Dersi düzenle|Ses ekle|Metni temizle/.test(t)).join('|');$('#sh2').remove();
  // kilitli: ses ekle penceresi, ad kilitli, kaydet yok
  await lxLesEdit(1);await w(60);o.lock=[!!$('#lxLes .lx-les-lock'),$('#lesN').disabled,!$('#lesT'),!$('#lxLes [data-a=save]'),!!$('#lesAu'),!$('#lxLes [data-a=undo]')];lxLesClose(true);
  await lxLesEdit(2);await w(60);o.lock2=!$('#lxLes');   // sesi olan kütüphane dersi hiç açılmaz
  // düz metin: 2. cümle değişir, sona yeni cümle; okuma yeri 3. cümlede
  const x=D.texts[0];x.po=sentsOf(x)[2][0];x.si=2;const mt0=x.mt||0;await lxLesEdit(0);await w(60);const top=$('.lx-les-top').getBoundingClientRect(),sv=$('.lx-les-save').getBoundingClientRect(),cx=$('.lx-les-x').getBoundingClientRect(),ti=$('.lx-les-top>b').getBoundingClientRect();
  o.lay=[Math.round(sv.height)>=44,Math.round(cx.width)===44&&Math.round(cx.height)===44,Math.abs((ti.left+ti.right)/2-innerWidth/2)<=1,Math.abs((cx.top+cx.bottom)/2-(sv.top+sv.bottom)/2)<=1,document.documentElement.scrollWidth<=innerWidth,Math.abs(cx.left-(innerWidth-sv.right))<=1];
  $('#lesT').value=S[0]+' '+S[1].replace(/.$/,'')+' NEW. '+S[2]+' '+S[3]+' '+S[0];$('#lesN').value='Yeni ad';$('#lxLes [data-a=save]').click();await w(250);
  o.txt=[x.n,sentsOf(x).length,JSON.stringify(x.trs),x.mt>mt0,x.ed>0,x.done,x.tg[0],sentsOf(x).findIndex(([a,b])=>x.po>=a&&x.po<b),!$('#lxLes'),window._trq>0];
  // boş metin kaydedilmez
  await lxLesEdit(0);await w(60);o.undoBtn=!!$('#lxLes [data-a=undo]');$('#lesT').value='   ';$('#lxLes [data-a=save]').click();await w(150);o.empty=[!!$('#lxLes'),x.t.length>10];
  // geri al
  lxLesClose(true);await lxLesEdit(0);await w(60);$('#lxLes [data-a=undo]').click();await w(300);o.undo=[x.n,x.t===S.join(' '),JSON.stringify(x.trs),!$('#lxLes')];await lxLesEdit(0);await w(60);o.undo2=!$('#lxLes [data-a=undo]');lxLesClose(true);
  // zamanlı cümleler: 2. cümle metni, 3. çevirisi değişir, 4. silinir; zamanlar aynen
  const y=D.texts[4];await lxLesEdit(4);await w(60);const L=[...document.querySelectorAll('.lx-les-rows li')];o.rows=L.length;L[1].querySelector('.les-t').value='Changed two.';L[2].querySelector('.les-tr').value='Yeni çeviri';L[3].querySelector('.les-t').value='';$('#lxLes [data-a=save]').click();await w(250);
  o.cue=[y.cues.length,y.cues[1].t,y.cues[1].a,y.cues[1].b,y.cues[1].tr??undefined,y.cues[2].tr,y.cues[2].a,y.t.split('\n').length,y.yt];
  // sesli düz metin: cümle sayısı aynı → hiza korunur; sayı değişince yeniden tahmin
  const z=D.texts[6];await lxLesEdit(6);await w(60);o.auSec=!!$('#lesAu')&&!!$('#lxLes [data-a=audel]');$('#lesT').value=S[0]+' '+S[1]+' Tiny fix here. '+S[3];$('#lxLes [data-a=save]').click();await w(250);o.keep=[z.cueAl,z.cues.length,z.cues[2].a,z.cues[2].t,z.cues[3].b,JSON.stringify(z.trs)];
  await lxLesEdit(6);await w(60);$('#lesT').value=S[0]+' '+S[1];$('#lxLes [data-a=save]').click();await w(250);o.re=[z.cueAl,z.cues.length,z.cues[1].b>z.cues[1].a,z.au];
  // kelime listesi: yalnız ad
  await lxLesEdit(5);await w(60);o.wl=[!$('#lesT'),!$('.lx-les-rows'),!$('#lesAu')];$('#lesN').value='Liste 2';$('#lxLes [data-a=save]').click();await w(200);o.wl.push(D.texts[5].n,D.texts[5].t);
  // kaydedilmemiş değişiklikle kapatma sorar (dialog kabul edilir) ve kaydetmez
  await lxLesEdit(0);await w(60);$('#lesT').value='Zzz.';o.dirty=X.dirty();lxLesClose();o.noSave=x.t===S.join(' ');
  // dersin içinden: DERS İŞLEMLERİ düğmesi ve kayıttan sonra ders yeniden çizilir
  openL(0,true);await w(300);window.readerPrefTab='lesson';readerPrefsMenu();await w(150);const eb=[...document.querySelectorAll('#sh2 .rp-lesson-acts button')].find(q=>/Dersi düzenle/.test(q.textContent));o.inBtn=!!eb;eb.click();await w(200);o.inOpen=!!$('#lxLes')&&!$('#sh2');$('#lesT').value=S[0]+' Brand new sentence. '+S[2];$('#lxLes [data-a=save]').click();await w(400);o.inDraw=[tab,/Brand/.test($('#p').textContent)||/Brand/.test(document.body.textContent)];
  openL(1,true);await w(300);window.readerPrefTab='lesson';readerPrefsMenu();await w(150);o.inLib=[...document.querySelectorAll('#sh2 .rp-lesson-acts button')].map(q=>q.textContent.trim()).filter(t=>/düzenle|Ses ekle/.test(t)).join('|');$('#sh2')?.remove();
  // My Mistakes
  tab='lib';draw();await w(100);D.texts=D.texts.filter(t=>t.id==='own');D.hatalar=null;const FL=(sid,its)=>lxHata.ingest({format:'lexora-hatalar-v1',l,items:its},sid,l);
  FL('f1',[{id:1,right:S[0],tr:'Bir',wrong:'w'},{id:2,right:S[1],tr:'İki'}]);lxHata.rebuild(l);const h=D.texts.find(t=>t.src==='hatalar'),hi=D.texts.indexOf(h);o.hx0=[!!h,lxLesKind(h),lxLesCan(h),h.hxIds.length];
  h.au='https://x/old.mp3';h.dur=5;await lxLesEdit(hi);await w(60);const R=[...document.querySelectorAll('.lx-les-rows li')];o.hxUi=[R.length,$('#lesN').disabled,!$('#lesAu'),R[0].querySelector('.les-tr').value];
  const i0=R.findIndex(q=>q.querySelector('.les-t').value===S[0]);R[i0].querySelector('.les-t').value='Fixed sentence here.';R[i0].querySelector('.les-tr').value='Düzeltilmiş';$('#lxLes [data-a=save]').click();await w(300);
  const id0=Object.keys(D.hatalar.items).find(k=>D.hatalar.items[k].tr==='Düzeltilmiş'),h2=D.texts.find(t=>t.src==='hatalar');
  o.hx1=[!!id0,D.hatalar.items[id0].r,D.hatalar.items[id0].ed>0,h2.t.includes('Fixed sentence here.'),!h2.t.includes(S[0]),h2.cues.some(c=>c.t==='Fixed sentence here.'&&/Düzeltilmiş/.test(c.tr)),!h2.au,D.texts.filter(t=>t.src==='hatalar').length];
  // gece dosyası aynı hatayı yeniden getirir: düzeltme kalır, sayaç artar
  FL('f2',[{id:9,right:S[0],tr:'Bir (dosya)'}]);lxHata.rebuild(l,true);const it=D.hatalar.items[id0],h3=D.texts.find(t=>t.src==='hatalar');o.hx2=[it.r,it.tr,it.n,h3.t.includes('Fixed sentence here.'),Object.keys(D.hatalar.items).length];
  // boş cümle kabul edilmez
  await lxLesEdit(D.texts.indexOf(h3));await w(60);document.querySelector('.lx-les-rows li .les-t').value='';$('#lxLes [data-a=save]').click();await w(200);o.hx3=!!$('#lxLes');lxLesClose(true);
  // geri al
  await lxLesEdit(D.texts.indexOf(h3));await w(60);o.hxUndoBtn=!!$('#lxLes [data-a=undo]');$('#lxLes [data-a=undo]').click();await w(300);o.hx4=[D.hatalar.items[id0].r,D.hatalar.items[id0].tr,!D.hatalar.items[id0].ed];
  // depo damgası: düzenlenen dersin ed alanı var ve eşitleme alanı mt yenilenir
  o.stamp=typeof D.texts[0].ed==='number'&&D.texts[0].mt>=D.texts[0].ed;
  o.S0=S[0];return o},[l,S,th]);
 const J=l+JSON.stringify(r);
 assert.equal(r.kind,'text,lib,lib,lib,cues,list,text',J);assert.equal(r.can,'edit,audio,,audio,edit,edit,edit',J);
 assert.equal(r.m1,'Dersi düzenle|Metni temizle · menü, reklam',J);assert.equal(r.m2,'Ses ekle',J);assert.equal(r.m3,'',J);
 assert(r.lock.every(Boolean)&&r.lock2,J);assert(r.lay.every(Boolean),J);
 assert.deepEqual(r.txt,['Yeni ad',5,'{"0":"T0","2":"T2","3":"T3","4":"T0"}',true,true,1,'x',2,true,true],J);
 assert(r.undoBtn&&r.empty.every(Boolean),J);assert.deepEqual(r.undo,['Kendi dersim',true,'{"0":"T0","1":"T1","2":"T2","3":"T3"}',true],J);assert(r.undo2,J);
 assert.equal(r.rows,4,J);assert.deepEqual(r.cue,[3,'Changed two.',2,4,undefined,'Yeni çeviri',4,3,'abc'],J);
 assert(r.auSec,J);assert.deepEqual(r.keep,[1,4,4,'Tiny fix here.',8,'{"0":"T0","1":"T1","3":"T3"}'],J);assert.equal(r.re[0],0,J);assert.equal(r.re[1],2,J);assert(r.re[2]&&r.re[3],J);
 assert.deepEqual(r.wl,[true,true,true,'Liste 2','a b'],J);assert(r.dirty&&r.noSave,J);assert(r.inBtn&&r.inOpen&&r.inDraw[1],J);assert.equal(r.inLib,'Ses ekle',J);
 assert.deepEqual(r.hx0,[true,'hx','edit',2],J);assert.deepEqual(r.hxUi.slice(0,3),[2,true,true],J);assert(r.hx1.slice(0,1)[0]&&r.hx1[1]==='Fixed sentence here.'&&r.hx1.slice(2,7).every(Boolean)&&r.hx1[7]===1,J);assert.deepEqual(r.hx2,['Fixed sentence here.','Düzeltilmiş',2,true,2],J);assert(r.hx3&&r.hxUndoBtn,J);assert.deepEqual(r.hx4,[r.S0,'Bir',true],J);assert(r.stamp,J);
 assert.deepEqual(er.filter(e=>!/allow-same-origin/.test(e)),[],J);
 if(SHOT){await p.evaluate(async()=>{await lxLesEdit(0)});await p.waitForTimeout(200);await p.screenshot({path:`${SHOT}/les-${l}-text.png`})}
 await p.context().close()}await b.close();console.log('PASS ders-duzen-v989 ')})().catch(e=>{console.error(e);process.exit(1)});
