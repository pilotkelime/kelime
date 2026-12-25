// v936 (Pilot 25.12: "konuşmacının sesiyle alttaki yazı cümle modunda bile örtüşmüyor" — Derek Sivers dersi):
// ses kaydı ile YouTube videosu ayrı kurgu (videoda duraklar kesik). Her cümlenin videodaki anı hazır dosyadan (vidsync/en/127610.json) gelir; altyazı anahtarı YOK.
// Zamanlar gerçek: LingQ'nun cümle zamanları (ts) ve videonun kendi altyazısından çıkan cümle anları.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert'),fs=require('fs'),path=require('path');
const TS=[0,8.23,14.67,15.39,21.83,25.35,31.59,34.03,36.91,41.07,43.75,48.67,56.43,62.63,68.63,72.07,77.99,80.55,86.71,92.31,95.07,96.87,101.11,106.75,113.11,121.03,126.83,132.83,142.91,152.67,154.99,160.91,164.27,167.95,194.39,202.03,202.71,205.27];
const BK=JSON.parse(fs.readFileSync(path.join(__dirname,'..','vidsync','en','127610.json'),'utf8'));
(async()=>{assert.equal(BK.n,38);assert.equal(BK.c.length,TS.length);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const open=async o=>{const p=await(await b.newContext({viewport:{width:412,height:891},serviceWorkers:'block'})).newPage();p.errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))p.errs.push(e.message)});
 await p.route(/translate|wiktionary|googleapis|ytimg|wikipedia|mymemory|x\.test|accounts\.google/,r=>r.abort());await p.route(/youtube\.com/,r=>r.abort());
 await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 await p.evaluate(o=>{window.__pl=null;window.__made=0;window.YT={PlayerState:{PLAYING:1},Player:function(id,opt){const t=this;window.__made++;t.t=opt.playerVars.start||0;t.st=2;t.opt=opt;t.getCurrentTime=()=>t.t;t.seekTo=v=>{t.t=v};t.getPlayerState=()=>t.st;t.playVideo=()=>{t.st=1};t.pauseVideo=()=>{t.st=2};t.destroy=()=>{};t.setPlaybackRate=()=>{};t.getDuration=()=>226;window.__pl=t;setTimeout(()=>opt.events.onReady&&opt.events.onReady({target:t}),50)}};window.ytApi=()=>Promise.resolve();try{ytApi=window.ytApi}catch(_){}
  localStorage.removeItem('lexora-youtube-caption-key');window.__calls=0;youtubeTranscriptCaptions=async()=>{window.__calls++;throw new Error('anahtar yok')};
  const S=o.TS.map((_,i)=>i===37?'(Applause)':'Sentence number '+i+' of the talk is spoken here.');
  const x={id:'t',lqid:127610,c:'c',l:'en',n:'Derek Sivers: Keep your goals to yourself',t:S.join(' '),au:'https://x.test/a.mp3',dur:207,cues:S.map((t,i)=>({a:o.est?i*5:o.TS[i],b:o.est?i*5+5:(o.TS[i+1]||207.84),t,tr:'ç'+i}))};
  if(o.est)x.cueEst=207;if(o.noau)delete x.au;if(o.noau)x.yt='https://www.youtube.com/watch?v=NHopJHSlVo4';if(o.split){const q=x.cues[5];x.cues.splice(5,1,{...q,b:28},{...q,a:28})}if(o.unsure)LX_VIDSYNC.en[127610]=0;if(o.broken){o.broken.forEach((v,i)=>{if(v!=null)x.cues[i].a=v});x.yt='https://www.youtube.com/watch?v=NHopJHSlVo4';x.yv={id:'NHopJHSlVo4',k:1}}if(o.sheet){const m=document.createElement('div');m.id='sh2';document.body.append(m)}if(o.old){x.yt='https://www.youtube.com/watch?v=NHopJHSlVo4';x.yv={id:'NHopJHSlVo4',o:[[0,-3.9]],r:.9}}
  if(o.mode)D.vlMode=o.mode;D.trFixV=2;D.lang='en';D.words={};D.courses=[{id:'c',l:'en',n:'TED'}];D.texts=[x];save();openL(0)},{...o,TS});
 if(!o.unsure)await p.waitForFunction(()=>D.texts[0].yv&&D.texts[0].yv.k===2,null,{timeout:8000});await p.waitForTimeout(700);return p};
 // 1) gerçek zamanlı ders: çapalar, video kimliği, anahtar istenmez, ses kaydının zamanı değişmez
 let p=await open({}),r=await p.evaluate(()=>{const x=D.texts[0];return{yt:x.yt,w:lxVidW(x),k:x.yv.k,a:x.cues.map(c=>c.a),id:window.__pl&&window.__pl.opt.videoId,tab,calls:window.__calls,made:window.__made}});
 assert.equal(r.yt,'https://www.youtube.com/watch?v=NHopJHSlVo4');assert.equal(r.id,'NHopJHSlVo4');assert.equal(r.tab,'vlesson');assert.equal(r.calls,0,'altyazı servisi çağrılmaz');assert.deepEqual(r.a,TS,'ses kaydının (LingQ) zamanları yerinde');
 assert.equal(r.w.length,BK.c.filter(v=>v!=null).length);
 // her cümleye gidince video TAM o cümlenin söylendiği ana gider; video o andayken yazı o cümlededir
 for(let i=0;i<TS.length;i++){if(BK.c[i]==null)continue;const q=await p.evaluate(i=>{const x=D.texts[0];yp.seekTo(x.cues[i].a,true);const v=window.__pl.t;window.__pl.t=v+.25;const t=yp.getCurrentTime();let k=-1;x.cues.forEach((c,j)=>{if(c.a<=t+.05)k=j});return[v,k]},i);
  assert(Math.abs(q[0]-BK.c[i])<.02,'cümle '+i+' videoda '+BK.c[i]+' olmalı, '+q[0]);assert.equal(q[1],i,'video '+(BK.c[i]+.25)+' sn iken yazı cümle '+i+' olmalı')}
 // eski hata: tek fark (-3,9 sn) ile ilk cümle 12 sn, son cümleler 12–15 sn kayıyordu
 assert(Math.abs(BK.c[1]-(TS[1]-3.9))>10&&Math.abs(BK.c[34]-(TS[34]-3.9))>10);
 r=await p.evaluate(()=>[yp.getDuration(),D.texts[0].cues[36].a]);assert(r[0]>r[1],'süre ders zamanına çevrilir '+r);
 assert(!p.errs.length,p.errs.join());await p.close();
 // 2) üç okuma modunda da video ilerledikçe doğru cümle işaretlenir (takip tek yerden: ders zamanı)
 for(const mode of['sent','page','list']){p=await open({mode});for(const i of[1,3,12,33,34,36]){await p.evaluate(v=>{window.__pl.st=1;window.__pl.t=v+.3},BK.c[i]);await p.waitForTimeout(650);
   r=await p.evaluate(()=>({k:vlIdx,m:D.vlMode,shown:typeof vlShownIdx==='function'?vlShownIdx():null}));assert.equal(r.k,i,mode+': video '+BK.c[i]+' sn → cümle '+i+', bulunan '+r.k)}
  assert(!p.errs.length,mode+': '+p.errs.join());await p.close()}
 // 3) zamanı tahmini olan ders. Ses kaydı varsa LingQ'nun kendi zamanı yazılır ve video çapayla çevrilir (ses takibi de doğru kalır); ses yoksa zamanlar videodan kurulur
 p=await open({est:1});r=await p.evaluate(()=>({est:D.texts[0].cueEst,a:D.texts[0].cues.map(c=>c.a),tr:D.texts[0].cues[5].tr,t:(yp.seekTo(D.texts[0].cues[34].a,true),window.__pl.t)}));assert(!r.est&&r.tr==='ç5');assert.deepEqual(r.a,TS);assert(Math.abs(r.t-BK.c[34])<.02,r.t);await p.close();
 p=await open({est:1,noau:1});r=await p.evaluate(()=>({est:D.texts[0].cueEst,a:D.texts[0].cues.map(c=>c.a),w:lxVidW(D.texts[0])}));assert(!r.est&&!r.w);r.a.forEach((a,i)=>{if(BK.c[i]!=null)assert(Math.abs(a-BK.c[i])<.011,i+': '+a);if(i)assert(a>=r.a[i-1])});await p.close();
 // 3b) v936–951'de ses dersinin zamanları video zamanıyla değişmişti: geri düzelir
 p=await open({broken:BK.c});r=await p.evaluate(()=>({a:D.texts[0].cues.map(c=>c.a),t:(yp.seekTo(D.texts[0].cues[34].a,true),window.__pl.t)}));assert.deepEqual(r.a,TS);assert(Math.abs(r.t-BK.c[34])<.02,r.t);await p.close();
 // 3c) ses hizalaması cümle zamanlarını sonradan değiştirse de video–yazı bozulmaz; eşleme pencere açıkken gelse de ekrandaki video yeniden kurulmadan düzelir
 p=await open({sheet:1});r=await p.evaluate(()=>{const x=D.texts[0],m=window.__made;x.cues.forEach((q,i)=>q.a=+(q.a*.97+1).toFixed(2));yp.seekTo(x.cues[33].a,true);const t=window.__pl.t;return{m,t,sheet:!!document.getElementById('sh2')}});assert(r.m===1&&r.sheet&&Math.abs(r.t-BK.c[33])<.03,JSON.stringify(r));await p.close();
 // 4) eski sürümde tek farkla kaydedilmiş ders açılınca kendiliğinden düzelir
 p=await open({old:1});r=await p.evaluate(()=>({o:D.texts[0].yv.o,n:lxVidW(D.texts[0]).length,t:(yp.seekTo(D.texts[0].cues[34].a,true),window.__pl.t)}));assert(!r.o&&r.n===36&&Math.abs(r.t-BK.c[34])<.02,JSON.stringify(r));assert(!p.errs.length,p.errs.join());await p.close();
 // 5) v940: ses kaydı olmayan videolu ders de düzelir, cümle zamanları (LingQ) değişmez
 p=await open({noau:1});r=await p.evaluate(()=>({a:D.texts[0].cues.map(c=>c.a),t:(yp.seekTo(D.texts[0].cues[34].a,true),window.__pl.t)}));assert.deepEqual(r.a,TS);assert(Math.abs(r.t-BK.c[34])<.02,r.t);await p.close();
 // 6) telefonda cümle sayısı farklı (bölünmüş): ders zamanlarıyla çapalanır
 p=await open({split:1});r=await p.evaluate(()=>({n:D.texts[0].cues.length,t:(yp.seekTo(D.texts[0].cues[35].a,true),window.__pl.t)}));assert(r.n===39&&Math.abs(r.t-BK.c[34])<.02,JSON.stringify(r));await p.close();
 // 7) elle ince ayar: yalnız videoyu kaydırır, video yerinde kalır, sıfırlanır; menüde görünür
 p=await open({});r=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),x=D.texts[0];yp.seekTo(x.cues[12].a,true);const v0=window.__pl.t;lxVidNudge(.5);await w(400);const v1=window.__pl.t;yp.seekTo(x.cues[12].a,true);const v2=window.__pl.t;window.rpVl=1;window.readerPrefTab='read';readerPrefsMenu();await w(400);const m=[...document.querySelectorAll('#sh2 button')].filter(b=>/^Yazı (erken|geç)$/.test(b.textContent)).length;document.getElementById('sh2')?.remove();lxVidNudge(0);await w(400);yp.seekTo(x.cues[12].a,true);return{v0,v1,v2,v3:window.__pl.t,m,s:x.vsh}});assert(Math.abs(r.v2-r.v0-.5)<.02&&Math.abs(r.v1-r.v0)<1.1&&Math.abs(r.v3-r.v0)<.02&&r.m===2&&r.s===undefined,JSON.stringify(r));assert(!p.errs.length,p.errs.join());await p.close();
 if(process.env.SHOT){p=await open({});await p.evaluate(()=>{lxVidNudge(.5);window.rpVl=1;window.readerPrefTab='read';readerPrefsMenu();[...document.querySelectorAll('#sh2 small')].find(e=>/KAYIYORSA/.test(e.textContent)).scrollIntoView({block:'center'})});await p.waitForTimeout(500);await p.screenshot({path:process.env.SHOT});await p.close()}
 // 8) denetlenemeyen video: ders ses kaydıyla açılır, düğme videoya geçirir
 p=await open({unsure:1});r=await p.evaluate(async()=>{const x=D.texts[0],s0=vlMediaState(x),pl0=!!window.__pl;vlMediaTap();await new Promise(r=>setTimeout(r,500));return{s0,pl0,s1:vlMediaState(x),pl1:!!window.__pl}});assert(r.s0==='audio'&&!r.pl0&&r.s1==='video'&&r.pl1,JSON.stringify(r));await p.close();
 // 9) LingQ'nun 1 saat hatası: zamanlar düzelir, eski eşleme silinip yeniden kurulur; gerçekten uzun derse dokunulmaz
 p=await open({});r=await p.evaluate(()=>{const mk=(add,dur)=>({lqid:1,dur,yv:{w:[[0,0]]},cues:[0,3,8,12].map((a,i)=>({a:i?a+add:0,b:a+add+2,t:'s'}))});const a=mk(3600,20),b=mk(3600,4000),c=mk(0,20);return{a:lqHourFix(a),at:a.cues.map(q=>q.a),av:a.yv,b:lqHourFix(b),bt:b.cues[1].a,c:lqHourFix(c)}});assert(r.a&&r.at.join()==='0,3,8,12'&&!r.av&&!r.b&&r.bt===3603&&!r.c,JSON.stringify(r));await p.close();
 await b.close();console.log('OK video-sync')})().catch(e=>{console.error(e.message);process.exit(1)});
