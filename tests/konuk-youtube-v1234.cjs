// L57: konuk, anahtarsız YouTube dersi ekler; altyazıyı sahibin cihazı alır, paylaşılan klasöre koyar, metin konuğun dersine yerleşir. Drive ve altyazı servisi taklittir.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert/strict');
(async()=>{const b=await chromium.launch({args:['--no-sandbox']}),E=[],F=new Map();let calls=0;
const dev=async(url,init)=>{const c=await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}});if(init)await c.addInitScript(init);const p=await c.newPage();p.on('pageerror',e=>E.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 await p.exposeFunction('_fs',(op,a)=>{if(op==='put'){F.set(a.name,{name:a.name,body:a.body,owner:a.owner});return 1}if(op==='list')return[...F.values()].filter(f=>f.name===a.n||a.n===''&&f.name.startsWith('lexora-altyazi-')&&f.name!=='lexora-altyazi-istek.json').map(f=>({id:f.name,name:f.name,size:f.body.length,modifiedTime:new Date().toISOString(),owners:[{emailAddress:f.owner}]}));return F.get(a.id).body});
 await p.goto(url);await p.waitForFunction(()=>window.booted&&window.lxKonukYt);
 await p.evaluate(me=>{window.lxDriveRoTok=async()=>'t';lxDrv.ftok=async()=>'t';lxKonukDers.on=()=>lxGuest();lxKonukDers.dirs=async()=>({out:'out'});window.lxDrvOk=()=>true;
  lxDrvTx.outPut=async(t,d,tag,name,bl)=>{await _fs('put',{name,body:await bl.text(),owner:me})};
  lxDrv.getAgain=async u=>{u=new URL(u);const q=u.searchParams.get('q');if(q)return{ok:true,json:async()=>({files:await _fs('list',{n:/^name='/.test(q)?'lexora-altyazi-istek.json':''})})};const id=u.pathname.split('/').pop();return{ok:true,json:async()=>u.searchParams.get('fields')?{permissions:[{emailAddress:'konuk@x.org'}]}:JSON.parse(await _fs('get',{id}))}};
  window.openL=i=>{window._op=i}},init?'sahip@x.org':'konuk@x.org');return p};
const k=await dev('http://localhost:8123/index.html?davet=1');await k.waitForFunction(()=>lxGuest());
const o=await dev('http://localhost:8123/index.html',()=>{try{localStorage.setItem('lexora-gclient','x.apps.googleusercontent.com');localStorage.setItem('lexora-youtube-caption-key','anahtar')}catch(e){}});
await o.exposeFunction('_say',()=>++calls);await o.evaluate(()=>{window.youtubeTranscriptCaptions=async(id,l)=>{await _say();if(id==='BBBBBBBBBBB')throw new Error('Bu video için hazır altyazı bulunamadı.');return{title:'Deneme',cues:[{a:0,z:2,t:'The old bridge is quiet.'},{a:2,z:4,t:'We walk slowly to the river.'}],src:'youtube-captions'}};aiCfg=()=>({key:''})});
const add=async id=>{await k.evaluate(id=>{tab='vid';draw();document.querySelector('#yt').value='https://youtu.be/'+id},id);return k.evaluate(async()=>{const n=document.querySelector('.lx-ytkey')?.textContent||'';await importYoutubeLesson(false,document.querySelector('#lessonYtImport'));const x=D.texts.at(-1);return{n,p:x&&x.ytPending,a:!!(x&&x.ytAsk),c:D.texts.length}})};
let r=await add('AAAAAAAAAAA');assert.match(r.n,/Anahtar gerekmez/);assert.equal(r.p,true);assert.equal(r.a,true);assert.equal(r.c,1);
await k.waitForFunction(()=>JSON.parse(localStorage.getItem('lexora-kyt')||'{}').h?.includes('AAAAAAAAAAA'));
assert.equal(await o.evaluate(()=>lxKonukYt.run()),1);assert.equal(await o.evaluate(()=>lxKonukYt.run()),0);assert.equal(calls,1);
await k.evaluate(()=>lxKonukYt.run());r=await k.evaluate(()=>{const x=D.texts[0];return{p:x.ytPending,a:x.ytAsk,t:x.t,n:x.n,c:x.cues.length,l:x.l}});
assert.deepEqual(r,{p:undefined,a:undefined,t:'The old bridge is quiet.\nWe walk slowly to the river.',n:'Deneme',c:2,l:'en'});
// altyazısı olmayan video: iki denemeden sonra konuğa söylenir, video kalır
await add('BBBBBBBBBBB');await k.waitForFunction(()=>JSON.parse(localStorage.getItem('lexora-kyt')).h.includes('BBBBBBBBBBB'));await o.evaluate(()=>lxKonukYt.run());await o.evaluate(()=>{const s=JSON.parse(localStorage.getItem('lexora-kyt'));s.e.enBBBBBBBBBBB.at=0;localStorage.setItem('lexora-kyt',JSON.stringify(s));return lxKonukYt.run()});
await k.evaluate(()=>lxKonukYt.run());r=await k.evaluate(()=>{const x=D.texts[1];return{p:x.ytPending,a:x.ytAsk,e:x.ytErr}});assert.equal(r.p,true);assert.equal(r.a,undefined);assert.match(r.e,/altyazı bulunamadı/);
// sahibin kendi eklemesi değişmedi; yabancının isteği okunmaz
assert.equal(await o.evaluate(()=>lxKonukYt.on()),false);F.set('lexora-altyazi-istek.json',{name:'lexora-altyazi-istek.json',owner:'baska@x.org',body:JSON.stringify({format:'lexora-altyazi-istek-v1',v:{CCCCCCCCCCC:'en'}})});const c0=calls;await o.evaluate(()=>lxKonukYt.run());assert.equal(calls,c0);
// depodaki yazısız video dersi: sahipte eklenince yazısı kendiliğinden gelir, konuk aynı dosyadan alır (servis bir kez çağrılır)
const PK={kind:'kelime-dersleri',v:2,from:'depo',courses:[{l:'en',n:'Kanal',lqid:71,lvl:1,cat:'Çocuk',lessons:[{lqid:72,n:'Renkler',yt:'https://www.youtube.com/watch?v=DDDDDDDDDDD',ask:1,sents:[],dur:60},{lqid:73,n:'Boş'}]}]};F.delete('lexora-altyazi-istek.json');
for(const p of[o,k]){assert.equal(await p.evaluate(P=>importPackData(P).nL,PK),1);await p.evaluate(()=>lxKonukYt.run());await p.waitForFunction(()=>{const x=D.texts.find(x=>x.lqid==72);return x&&!x.ytPending&&x.cues.length===2&&x.n==='Renkler'})}assert.equal(calls,c0+1);
// önceden yazısız kaydedilmiş video bir kez kendiliğinden sıraya girer
await o.evaluate(()=>{D.texts.push({id:'eski1',l:'en',n:'Eski video',t:'',cues:[],yt:'https://youtu.be/EEEEEEEEEEE',ytPending:true})});await o.evaluate(()=>lxKonukYt.run());assert.equal(await o.evaluate(()=>{const x=D.texts.find(x=>x.id==='eski1');return x.cues.length+'|'+!!x.ytPending}),'2|false');
// bağlanmamış konuk: anahtar değil, Google bağlantısı istenir
r=await k.evaluate(()=>{lxKonukDers.on=()=>false;return lxYtKeyNote()});assert.match(r,/Google hesabınla bağlan/);
assert.deepEqual(E,[]);await b.close();console.log('PASS konuk-youtube-v1234')})().catch(e=>{console.error(e);process.exit(1)});
