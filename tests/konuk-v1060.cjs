// v1060 (kılavuz D3): davet bağlantısıyla açılan boş cihaz KONUK olur; ElevenLabs, My Mistakes ve otomasyona gönderim kapalıdır,
// depodan okuma açıktır. Bağlantısız açılan cihazda ve kimliği kayıtlı cihazda (Pilot) hiçbir şey değişmez.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});
const open=async(url,init)=>{const c=await b.newContext({serviceWorkers:'block',viewport:{width:412,height:915}});if(init)await c.addInitScript(init);const p=await c.newPage();await p.goto(url);await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');return p};
const probe=p=>p.evaluate(async()=>{const o={};o.guest=lxGuest();o.flag=localStorage.getItem('lexora-konuk');o.cid=localStorage.getItem('lexora-gclient');o.cls=document.documentElement.classList.contains('lx-konuk');
 D.rvoice={};o.tts=ttsEnabled('en');o.opt=/elevenlabs/.test(rdVoiceOptions('en'));o.mm=lxHomeMistakes('en').length>0;o.url=location.search;
 o.gram=await lxGramDepo.send(true).catch(e=>'ERR');o.anlam=await lxCumAnlam.send(true).catch(e=>'ERR');o.out=await lxGemOut.send(true).catch(e=>'ERR');o.push=await lxDepoPush(true).catch(e=>'ERR');o.hata=await lxHata.sync(true).catch(e=>'ERR');return o});
// 1) bağlantısız boş cihaz: eski davranış
let p=await open('http://localhost:8123/index.html');let r=await probe(p);
assert.strictEqual(r.guest,false);assert.strictEqual(r.flag,null);assert.strictEqual(r.cid,null);assert.strictEqual(r.tts,true);assert.strictEqual(r.opt,true);assert.strictEqual(r.mm,true);assert.strictEqual(r.cls,false);
// 2) davet bağlantısı: konuk
p=await open('http://localhost:8123/index.html?davet=1');await p.waitForFunction(()=>localStorage.getItem('lexora-konuk')==='1');r=await probe(p);
assert.strictEqual(r.guest,true);assert.ok(/apps\.googleusercontent\.com$/.test(r.cid));assert.strictEqual(r.url,'');assert.strictEqual(r.cls,true);
assert.strictEqual(r.tts,false,'ElevenLabs konukta kapalı');assert.strictEqual(r.opt,false);assert.strictEqual(r.mm,false,'My Mistakes konukta yok');
assert.strictEqual(r.gram,0);assert.strictEqual(r.anlam,0);assert.strictEqual(r.out,null);assert.strictEqual(r.push,null);assert.strictEqual(r.hata,0);
// yeniden açılışta (bağlantısız, kurulu uygulama) konukluk sürer
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);assert.strictEqual(await p.evaluate(()=>lxGuest()),true);
// 3) kimliği kayıtlı cihaz (Pilot) bağlantıyı açsa da konuk olmaz
p=await open('http://localhost:8123/index.html?davet=1',()=>{try{if(!localStorage.getItem('lexora-gclient'))localStorage.setItem('lexora-gclient','x.apps.googleusercontent.com')}catch(e){}});r=await p.evaluate(()=>({g:lxGuest(),f:localStorage.getItem('lexora-konuk'),c:localStorage.getItem('lexora-gclient'),t:ttsEnabled('en')}));
assert.deepStrictEqual(r,{g:false,f:null,c:'x.apps.googleusercontent.com',t:true});
// 4) konuk, Pilot'un hesabıyla bağlanırsa konukluk kalkar
p=await open('http://localhost:8123/index.html?davet=1');await p.waitForFunction(()=>localStorage.getItem('lexora-konuk')==='1');
r=await p.evaluate(()=>{const put=e=>localStorage.setItem('lexora-grt',JSON.stringify({rt:'x',cid:localStorage.getItem('lexora-gclient'),scopes:[],email:e,at:1}));lxGuest.owner=lxGuest.hs('sahip@example.com');put('baska@example.com');const o={other:lxGuest()};put('sahip@example.com');o.g=lxGuest();o.f=localStorage.getItem('lexora-konuk');return o});
assert.deepStrictEqual(r,{other:true,g:false,f:null});
console.log('konuk-v1060 OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
