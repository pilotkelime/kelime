// v992 (kılavuz L19): ÇEVİRİ PARMAK İZİ. Ders metni değişince (kelime ekle/çıkar) çeviri düğmesi yalnız değişen cümleleri yeniden çevirir;
// değişmeyen (yeri kaymış olsa da) cümlenin çevirisi kalır; elle yazılan çeviri cümlesi aynıyken korunur; bütün hedef diller (tr/en/de) ve
// bütün modlar (sayfa, kaydırma, cümle, video). Eski (izsiz) çeviri kabul edilir; v989 düzenleme yedeğinden bir kezlik onarım; My Mistakes'e dokunulmaz.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();for(const l of['en','de','ru']){const p=await(await b.newContext({viewport:{width:412,height:891},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));p.on('dialog',d=>d.accept());await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxTrFresh&&window.lxTrSigMig);
 const S={en:['The cat sleeps.','A dog runs fast.','We eat bread.','She reads a book.'],de:['Die Katze schläft.','Ein Hund läuft schnell.','Wir essen Brot.','Sie liest ein Buch.'],ru:['Кошка спит.','Собака бежит быстро.','Мы едим хлеб.','Она читает книгу.']}[l];
 const r=await p.evaluate(async([l,S])=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={};D.words={};D.trFixV=2;D.trSigMig=1;
  const calls=[];window.translateBatchToTr=async(lines,lang,target)=>{calls.push(...lines.map(s=>target+':'+s));return lines.map(s=>'['+target+'] '+s)};
  const tgts=['tr','en','de'].filter(t=>t!==l);
  D.courses=[{id:'c1',l,n:'Benim'}];
  const mk=()=>({id:'t'+Math.random(),l,c:'c1',n:'Ders',t:S.join(' '),trs:{0:'OLD0',1:'OLD1',2:'OLD2',3:'OLD3'},translations:Object.fromEntries(tgts.filter(t=>t!=='tr').map(t=>[t,{cues:{},sentences:{0:t+'0',1:t+'1',2:t+'2',3:t+'3'}}]))});
  // 1) eski izsiz çeviri kabul edilir: hiçbiri silinmez, eksik yok
  const x=mk();D.texts=[x];o.adopt=[lxTrFresh(x),lessonTranslationMissing(x,'tr'),Object.keys(x.trh||{}).length];
  // 2) 2. cümleye kelime eklenir → yalnız o cümle eksik ve yalnız o çevrilir, bütün hedef dillerde
  x.t=[S[0],S[1].replace(/(\S+)$/,'very $1'),S[2],S[3]].join(' ');
  o.miss=tgts.map(t=>lessonTranslationMissing(x,t));calls.length=0;
  for(const t of tgts)await translateLesson(x,{target:t,quiet:true});
  o.only=[calls.length===tgts.length,calls.every(c=>/very/.test(c)),x.trs[0],x.trs[2],x.trs[3],/very/.test(x.trs[1])];
  o.oth=tgts.filter(t=>t!=='tr').map(t=>{const g=x.translations[t].sentences;return[g[0],g[2],/very/.test(g[1])]});
  // 3) başa yeni cümle eklenir: kayan cümlelerin çevirisi yeni yerine taşınır, yalnız yeni cümle çevrilir
  x.t='Brand new start. '+x.t;lxTrFresh(x);o.shift=[x.trs[1],x.trs[3],x.trs[4],!x.trs[0]];calls.length=0;await translateLesson(x,{target:'tr',quiet:true});o.shiftCalls=calls.slice();
  // 4) cümle silinir: çevirisi kalan cümlelerle karışmaz
  x.t=sentsOf(x).map(([a,b])=>x.t.slice(a,b).trim()).filter((s,i)=>i!==2).join(' ');lxTrFresh(x);o.del=[x.trs[0],x.trs[1],x.trs[2],x.trs[3],x.trs[4]];
  // 5) zamanlı ders (video): değişen cümlenin çevirisi düşer, elle yazılan kalır; çeviri düğmesi yalnız değişeni çevirir
  const y={id:'vid',l,c:'c1',n:'Video',yt:'abc',t:S.join('\n'),cues:S.map((t,i)=>({a:i*2,b:i*2+2,t,tr:'C'+i})),translations:{}};y.cues[3].trM=1;y.cues[3].tr='Elle';y.trs={0:'s0',1:'s1',2:'s2',3:'s3'};
  D.texts.push(y);lxTrFresh(y);y.cues[1].t=S[1].replace(/(\S+)$/,'very $1');y.t=y.cues.map(c=>c.t).join('\n');
  o.cueMiss=lessonTranslationMissing(y,'tr');calls.length=0;await translateLesson(y,{target:'tr',quiet:true});
  o.cue=[y.cues[0].tr,/very/.test(y.cues[1].tr),y.cues[2].tr,y.cues[3].tr,y.cues[3].trM,calls.length,calls.every(c=>/very/.test(c)),y.trs[0],y.trs[2]];
  y.cues[3].t='Changed manual.';lxTrFresh(y);o.cueMan=[y.cues[3].tr,y.cues[3].trM];
  // 6) aynı cümle iki kez: çeviri paylaşılır, istek gitmez
  const z={id:'dup',l,c:'c1',n:'Dup',t:S[0]+' '+S[1],trs:{0:'A',1:'B'}};D.texts.push(z);lxTrFresh(z);z.t=S[0]+' '+S[1]+' '+S[0];lxTrFresh(z);o.dup=[z.trs[2],lessonTranslationMissing(z,'tr')];
  // 7) My Mistakes'e dokunulmaz
  const h={id:'hx',l,c:'c1',n:'My Mistakes',src:'hatalar',t:S[0],cues:[{a:0,b:2,t:S[0],tr:'Bir',trh:'zzz'}]};o.hx=[lxTrFresh(h),h.cues[0].tr];
  // 8) bir kezlik onarım: v989 düzenleme yedeğinde metni değişip çevirisi kalan zamanlı cümle
  const v={id:'v989',l,c:'c1',n:'Eski düzenleme',yt:'q',t:S.join('\n'),cues:S.map((t,i)=>({a:i,b:i+1,t,tr:'K'+i}))};v.cues[2].t='Edited in v989.';D.texts.push(v);
  const db=await dataDb();await new Promise(ok=>{const tx=db.transaction('kv','readwrite');tx.objectStore('kv').put({v989:{at:Date.now(),s:{cues:S.map((t,i)=>({a:i,b:i+1,t,tr:'K'+i}))}}},'lesEdBak');tx.oncomplete=ok});
  const q0=window.queueLessonTranslations;let qd=0;window.queueLessonTranslations=a=>{qd=a.length};D.trSigMig=0;const n=await lxTrSigMig();window.queueLessonTranslations=q0;
  o.mig=[n,v.cues[2].tr,v.cues[1].tr,qd,D.trSigMig];
  // 9) modlar: eski çeviri hiçbir modda görünmez, yenisi görünür
  const m=mk();m.id='modes';D.texts=[m];D.vtr=true;D.vtrLang='tr';m.showTr=true;lxTrFresh(m);m.t=[S[0],S[1].replace(/(\S+)$/,'very $1'),S[2],S[3]].join(' ');await translateLesson(m,{target:'tr',quiet:true});
  o.modes={};for(const md of['read','scroll','sent']){D.rdMode0=md;openL(0,true);await w(250);if(md==='sent'){m.si=1;draw();await w(200)}const tx=document.body.innerText;o.modes[md]=[!/OLD1/.test(tx),md!=='sent'||/\[tr\].*very/.test(tx)||/\[tr\]/.test(document.getElementById('trb')?.textContent||'')]}
  const vv={id:'vv',l,c:'c1',n:'V',au:'https://x/a.mp3',dur:8,t:S.join('\n'),cues:S.map((t,i)=>({a:i*2,b:i*2+2,t,tr:'VOLD'+i}))};D.texts=[vv];lxTrFresh(vv);vv.cues[0].t=S[0].replace(/(\S+)$/,'very $1');
  openL(0);await w(400);o.vtab=tab;o.vstale=!document.body.innerText.includes('VOLD0');
  return o},[l,S]);
 const J=l+JSON.stringify(r),T=['tr','en','de'].filter(t=>t!==l);
 assert.deepEqual(r.adopt,[0,false,4],J);assert(r.miss.every(Boolean),J);
 assert.deepEqual(r.only,[true,true,'OLD0','OLD2','OLD3',true],J);r.oth.forEach((g,i)=>{const t=T.filter(t=>t!=='tr')[i];assert.deepEqual(g,[t+'0',t+'2',true],J)});
 assert(r.shift[0]==='OLD0'&&/very/.test(r.shift[1]||'')===false&&r.shift[2]==='OLD3'&&r.shift[3],J);assert.deepEqual(r.shiftCalls,['tr:Brand new start.'],J);
 assert.deepEqual(r.del.slice(1),['OLD0','OLD2','OLD3',undefined],J);
 assert(r.cueMiss,J);assert.deepEqual(r.cue,['C0',true,'C2','Elle',1,2,true,'s0','s2'],J);assert.deepEqual(r.cueMan,[undefined,undefined],J);
 assert.deepEqual(r.dup,['A',false],J);assert.deepEqual(r.hx,[0,'Bir'],J);assert.deepEqual(r.mig,[1,undefined,'K1',1,1],J);
 for(const md of['read','scroll','sent'])assert(r.modes[md].every(Boolean),J+md);assert.equal(r.vtab,'vlesson',J);assert(r.vstale,J);
 assert.deepEqual(er.filter(e=>!/allow-same-origin/.test(e)),[],J);await p.context().close()}await b.close();console.log('PASS tr-sig-v992')})().catch(e=>{console.error(e);process.exit(1)});
