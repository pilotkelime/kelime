// v1191 (O29, Pilot 29.12: "Sayfa modunda çeviri açıksa altta kayboluyor… kaydırma açık olmalı"): tek cümle çevirisiyle
// sayfadan uzunsa sayfa kendi içinde kayar, çevirinin sonu okunur. Sığan sayfa kaymaz; çeviri kapanınca kaydırma kalkar;
// sayfa çevirince yeni sayfa baştan başlar; sayfa çevirme (A7) kaydırılıp görünmeyen mavileri de bilinen yapar.
// Sesli derste uzun cümle iki sayfaya bölünür, hiçbir yeri sayfanın altında kaybolmaz.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
const LONG={en:"Several viewers and journalists recognized the unusuality of the game's multiple nominations days before its public release, as the jury had early access; Manni L. Perez's Best Performance nomination marked the first official confirmation of her role in the game.",
 de:"Viele Zuschauer und Journalisten bemerkten die Ungewöhnlichkeit der zahlreichen Nominierungen des Spiels schon Tage vor seiner öffentlichen Veröffentlichung, weil die Jury frühen Zugang hatte, und die Nominierung als beste Darstellerin war die erste offizielle Bestätigung ihrer Rolle in diesem Spiel.",
 ru:"Многие зрители и журналисты заметили необычность номинаций игры за несколько дней до её выхода, поскольку у жюри был ранний доступ, а номинация за лучшую роль стала первым подтверждением её участия в игре."};
const TR='Birçok izleyici ve gazeteci, jürinin erken erişimi olduğu için oyunun halka açık çıkışından günler önce birden fazla adaylığının olağandışılığını fark etti; En İyi Performans adaylığı, oyundaki rolünün ilk resmî doğrulaması oldu ve duyuruyu izleyen uzun haftalarda bunun hakkında söylenen pek çok başka şey.';
(async()=>{const b=await chromium.launch();const out={};
for(const l of['en','de','ru']){const p=await(await b.newContext({viewport:{width:384,height:824},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const r=await p.evaluate(async([l,long,trl])=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={};setAppLang(l);D.words={};D.rdAutoKnown=false;D.vtr=true;D.readerPrefs={...(D.readerPrefs||{}),size:26};
  const sh={en:['Short one here.','Another short sentence.','The end came quickly.','Nobody was hurt.'],de:['Hier ist ein kurzer Satz.','Noch ein kurzer Satz.','Das Ende kam schnell.','Niemand wurde verletzt.'],ru:['Это короткое предложение.','Ещё одно короткое.','Конец пришёл быстро.','Никто не пострадал.']}[l];
  const S=[sh[0],sh[1],long,sh[2],sh[3]],T={0:'Kısa bir tane.',1:'Başka kısa cümle.',2:trl,3:'Son çabuk geldi.',4:'Kimse yaralanmadı.'};
  D.courses=[{id:'c',l,n:'K'}];D.texts=[{id:'t',l,c:'c',n:'T',t:S.join(' '),trs:T}];DV++;D.rdMode0='read';openL(0,true);await w(2500);
  const box=()=>document.getElementById('txt'),gi=()=>[...box().querySelectorAll('.ss')].map(e=>+e.dataset.gi),st=()=>({gi:gi(),ov:box().hasAttribute('data-rdov'),oy:getComputedStyle(box()).overflowY,top:box().scrollTop,fits:box().scrollHeight<=box().clientHeight+2,sh:box().scrollHeight,ch:box().clientHeight,trh:(box().querySelector('.rdtr')||{}).hidden});
  o.p0=st();turn(1);await w(900);o.p1=st();
  // çevirinin sonu kaydırınca görünür, altta solma sona gelince kalkar
  const tr=box().querySelector('.rdtr'),bb=()=>box().getBoundingClientRect().bottom;o.mask0=getComputedStyle(box()).maskImage||getComputedStyle(box()).webkitMaskImage;o.hidden0=tr.getBoundingClientRect().bottom>bb()+1;box().scrollTop=1e5;await w(400);o.endVis=tr.getBoundingClientRect().bottom<=bb()+1;o.end=box().hasAttribute('data-rdend');o.mask1=getComputedStyle(box()).maskImage||getComputedStyle(box()).webkitMaskImage;
  // geri ve ileri: yeni sayfa baştan başlar
  turn(1);await w(900);o.p2=st();turn(-1);await w(900);o.back=st();
  // çeviri kapanınca uzun cümle sığar, kaydırma kalkar
  toggleLessonTr();await w(1200);o.notr=st();toggleLessonTr();await w(1200);o.tr2=st();
  // A7: sayfa çevirince uzun cümlenin kaydırılıp görünmeyen üst kısmındaki maviler de bilinen olur
  D.rdAutoKnown=true;const fb=box().querySelector('.w.s0'),fk=l+':'+fb.textContent.toLowerCase();box().scrollTop=1e5;await w(300);o.lastHidden=fb.getBoundingClientRect().bottom<box().getBoundingClientRect().top;turn(1);await w(900);o.known=!!(D.words[fk]&&D.words[fk].s==2);
  // ses: uzun cümle iki sayfaya bölünür, hiçbir satırı sayfanın altında kalmaz
  D.vlMode='page';const cues=S.map((t,i)=>({a:i*4,b:i*4+4,t,tr:T[i]}));D.texts.push({id:'v',l,c:'c',n:'V',t:S.join(' '),cues,au:'x.mp3'});save();openL(1);await w(1800);
  const sc=document.getElementById('vlpagescroll'),sb=sc.getBoundingClientRect().bottom;o.vlCut=[...document.querySelectorAll('#vpage .vps[data-i="2"] .vt, #vpage .vps[data-i="2"] .vps-tr')].flatMap(e=>[...e.getClientRects()]).filter(r=>r.bottom>sb+1).length;o.vlPages=vlPgCount();
  return o},[l,LONG[l],TR]);
 out[l]=r;const J=l+' '+JSON.stringify(r);
 assert(!r.p0.ov&&r.p0.oy==='hidden'&&r.p0.fits,'sığan sayfa kaymaz '+J);
 assert.deepEqual(r.p1.gi,[2],J);assert(r.p1.ov&&r.p1.oy==='auto'&&!r.p1.fits&&r.p1.top===0,'uzun cümle sayfası kayar '+J);
 assert(r.hidden0&&r.endVis&&r.end,'çevirinin sonu kaydırınca görünür '+J);assert(/gradient/.test(r.mask0)&&!/gradient/.test(r.mask1),'solma '+J);
 assert(!r.p2.ov&&r.back.ov&&r.back.top===0,'sayfa çevirince baştan '+J);
 assert(!r.notr.ov&&r.notr.fits&&r.tr2.ov,'çeviri kapanınca kaydırma yok '+J);
 assert(r.lastHidden&&r.known,'A7 görünmeyen maviyi de bilinen yapar '+J);
 assert.equal(r.vlCut,0,'ses sayfası '+J);assert(r.vlPages>=2,J);assert.deepEqual(er,[],J);console.log(J);await p.context().close()}
await b.close();console.log('PASS sayfa-kaydir-ceviri-v1191')})().catch(e=>{console.error(e);process.exit(1)});
