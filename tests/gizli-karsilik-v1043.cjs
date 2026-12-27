// v1043 (Pilot 27.12) — Eksik anlam penceresinde gizli karşılık: yazılan / çeviriden seçilen karşılık bir anlama dokununca o anlamın GİZLİ karşılığı olur
// (kartta görünmez, yeni anlam açılmaz, cümlede o anlamı seçtirir); anlamın altında görünür, ✕ ile kalkar; aynı karşılık bekleyen "yeni anlam" isteğinden düşer. en/de/ru, 2 genişlik.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
const P={en:['object','objects','A museum collects objects.'],de:['Gegenstand','Gegenstände','Ein Museum sammelt Gegenstände.'],ru:['предмет','предметы','Музей собирает предметы.']};
(async()=>{const b=await chromium.launch();for(const[l,W]of[['en',412],['de',360],['ru',412]]){const p=await(await b.newContext({viewport:{width:W,height:860},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const r=await p.evaluate(async([l,c])=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={},k=l+':'+c[0].toLowerCase(),TR='nesne, cisim, eşya / itiraz etmek, karşı çıkmak / amaç, hedef, gaye',ctr='Müze, ilginç ve değerli şeylerin, sanat eserleri veya bilimsel objeler gibi toplandığı yerdir.';
  setAppLang(l);D.words={[k]:{w:c[0],l,s:1,lv:1,tr:TR,en:'a / b / c',umean:[{t:'objeler',ok:0,at:1},{t:'obje',ok:1,at:2}]},[l+':solo']:{w:'solo',l,s:1,lv:1,tr:'tek'}};DV++;
  const W0=()=>D.words[k],q=s=>document.querySelector('#sh2 '+s),qa=s=>[...document.querySelectorAll('#sh2 '+s)],inp=()=>document.getElementById('waM'),note=()=>(q('#waR')||{}).textContent||'';
  lxWA.sense(k,{tr:ctr,s:c[2],i:0});await w(300);
  o.open=[qa('.wa-hp [data-a=h]').map(e=>e.textContent),qa('[data-a=alt]').length,qa('.wa-um>div').length,qa('.wa-hid').length];
  o.before=senseOfCtx(senseList(TR),ctr,'',W0().alt);
  // boşken
  qa('.wa-hp [data-a=h]')[0].click();await w(100);o.empty=[/Önce karşılığı/.test(note()),JSON.stringify(W0().alt||null)];
  // çeviriden seç → 1. anlamın gizli karşılığı
  qa('[data-a=k]').find(e=>e.textContent==='objeler').click();o.picked=inp().value;qa('.wa-hp [data-a=h]')[0].click();await w(150);
  o.a1=[JSON.stringify(W0().alt),W0().tr===TR,W0().umean.map(u=>u.t).join(),/1\. anlamın gizli karşılığı/.test(note()),qa('.wa-hid button').map(e=>e.textContent.trim()),!!document.getElementById('sh2'),inp().value];
  o.after=senseOfCtx(senseList(TR),ctr,'',W0().alt);
  // yaz → aynı anlam; bekleyen "yeni anlam" isteği düşer
  inp().value='obje';qa('.wa-hp [data-a=h]')[0].click();await w(150);o.a2=[JSON.stringify(W0().alt),W0().umean===undefined,qa('.wa-um>div').length];
  // başka anlama taşı
  inp().value='obje';qa('.wa-hp [data-a=h]')[2].click();await w(150);o.move=JSON.stringify(W0().alt);
  // kartta yazan karşılık gizli olmaz
  inp().value='nesne';qa('.wa-hp [data-a=h]')[1].click();await w(150);o.vis=[JSON.stringify(W0().alt),/kartta zaten yazıyor/.test(note())];
  // ✕ ile kaldır
  qa('.wa-hid button').find(e=>e.dataset.t==='obje').click();await w(150);o.rm=[JSON.stringify(W0().alt),qa('.wa-hid button').length];
  // "Ekle" (yeni anlam yolu) değişmedi; denetimden sonra çeviri düğmeleri ve anlam düğmeleri çalışır
  inp().value='acayip';q('form .wa-b.main').click();for(let i=0;i<60&&!/doğrulanamadı|ulaşılamadı|eklendi/.test(note());i++)await w(100);o.add=[!!q('[data-a=deep]'),qa('[data-a=alt]').length];
  inp().value='';qa('[data-a=k]').find(e=>e.textContent==='bilimsel').click();o.chipAfter=inp().value;inp().value='cisimcik';qa('.wa-hp [data-a=h]')[0].click();await w(150);o.afterCheck=JSON.stringify(W0().alt);
  // sığma
  o.fit=qa('button').every(e=>{const r=e.getBoundingClientRect();return r.width===0||(r.left>=0&&r.right<=innerWidth+1)});o.tap=qa('.wa-hp [data-a=h],.wa-hid button').every(e=>e.getBoundingClientRect().height>=36);
  // tek anlamlı kelime
  lxWA.sense(l+':solo');await w(200);o.solo=qa('.wa-hp [data-a=h]').length;inp().value='yalnız';qa('.wa-hp [data-a=h]')[0].click();await w(100);o.soloAlt=JSON.stringify(D.words[l+':solo'].alt);return o},[l,P[l]]);
 const J=l+JSON.stringify(r);console.log(J);
 assert.equal(r.open[0].length,3,J);assert(/^1\. nesne/.test(r.open[0][0]),J);assert.deepEqual(r.open.slice(1),[0,2,0],J);assert.equal(r.before,null,J);assert.deepEqual(r.empty,[true,'null'],J);assert.equal(r.picked,'objeler',J);
 assert.deepEqual(r.a1,['{"0":"objeler"}',true,'obje',true,['objeler'],true,''],J);assert.equal(r.after,0,J);assert.deepEqual(r.a2,['{"0":"objeler, obje"}',true,0],J);assert.equal(r.move,'{"0":"objeler","2":"obje"}',J);
 assert.deepEqual(r.vis,['{"0":"objeler","2":"obje"}',true],J);assert.deepEqual(r.rm,['{"0":"objeler"}',1],J);assert.deepEqual(r.add,[true,0],J);assert.equal(r.chipAfter,'bilimsel',J);assert.equal(r.afterCheck,'{"0":"objeler, cisimcik"}',J);assert(r.fit&&r.tap,J);assert.equal(r.solo,1,J);assert.equal(r.soloAlt,'{"0":"yalnız"}',J);
 assert.deepEqual(er,[],J);if(l==='en'){await p.evaluate(async()=>{const k='en:object';D.words[k].alt={0:'objeler, obje'};lxWA.sense(k,{tr:'Müze, ilginç ve değerli şeylerin, sanat eserleri veya bilimsel objeler gibi toplandığı yerdir.',s:'x',i:0});await new Promise(r=>setTimeout(r,300))});await p.screenshot({path:'/tmp/t/gk.png'})}await p.context().close()}await b.close();console.log('PASS gizli-karsilik-v1043')})().catch(e=>{console.error(e);process.exit(1)});
