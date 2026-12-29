// v1193: katalogdaki 'cek' listesi yalnız sahibin cihazında kütüphaneye bir kez iner (kursun tamamı ya da yalnız seçilen dersler);
// ikinci çalışmada bir şey eklenmez, kopya ders olmaz, konukta hiç çalışmaz, Drive'a yazma isteği gitmez.
const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch(require('fs').existsSync('/usr/bin/google-chrome')?{executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']}:{});
const p=await(await b.newContext({viewport:{width:384,height:824},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.depoDebug&&window.lxDepoCek);
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));await depoDebug.wipe();
 const mkL=(id,n)=>({n,lqid:id,au:'https://example.org/'+id+'.mp3',dur:60,lvl:6,tags:[],sents:[[n],['Please, sir, I want some more.'],['The master was a fat, healthy man.']],ts:[[0,2],[2,5],[5,9]]});
 const cs=[{l:'en',n:'Oliver Twist',lqid:7100000035000,lvl:6,cat:'Kitaplar',lessons:[mkL(7100000035001,'Chapter I'),mkL(7100000035002,'Chapter II'),mkL(7100000035003,'Chapter III')]},{l:'en',n:"Luke's English Podcast",lqid:7100000034000,lvl:4,cat:'Podcast',lessons:[mkL(7100000034001,'Ep 1'),mkL(7100000034002,'Ep 2'),mkL(7100000034003,'Ep 3')]}];
 const enc=new TextEncoder();let txt='{"kind":"kelime-dersleri","courses":[';const kat=[];
 cs.forEach((C,i)=>{if(i)txt+=',';const o=enc.encode(txt).length,s=JSON.stringify(C);txt+=s;kat.push({k:C.l+':'+C.lqid,l:C.l,n:C.n,lqid:C.lqid,lvl:C.lvl,cat:C.cat,cover:'',desc:'',nl:3,na:3,lk:0,p:'PACK',o,z:enc.encode(s).length,les:C.lessons.map(x=>[x.lqid,x.n,60,1])})});txt+=']}';
 const bytes=enc.encode(txt),KAT=JSON.stringify({v:2,at:1,courses:kat,cek:[{k:'en:7100000035000',at:1},{k:'en:7100000034000',ids:[7100000034002],at:1},{k:'en:999',at:1}]});
 const calls=[];const real=window.fetch;window.fetch=async(u,o)=>{u=String(u);if(!/googleapis\.com/.test(u))return real(u,o);const m=(o&&o.method)||'GET',rg=o&&o.headers&&o.headers.Range;calls.push(m);
  if(/files\/PACK/.test(u)){if(rg){const [a,z]=rg.slice(6).split('-').map(Number);return new Response(bytes.slice(a,z+1),{status:206})}return new Response(bytes,{status:200})}
  if(/files\/KAT/.test(u))return new Response(KAT,{status:200});return new Response(JSON.stringify({files:[{id:'KAT',modifiedTime:'t1'}]}),{status:200})};
 localStorage.setItem('lexora-gclient','test');localStorage.setItem('lexora-gemtok',JSON.stringify({tok:'T',exp:Date.now()+3600e3}));
 const cnt=()=>D.texts.filter(x=>x&&x.l==='en'&&String(x.lqid).startsWith('71000000')).length;
 // konuk: hiçbir şey inmez
 const g0=window.lxGuest;window.lxGuest=()=>true;depoDebug.reset();await depoDebug.loadIndex(false);const gN=await lxDepoCek();const gC=cnt();window.lxGuest=g0;
 depoDebug.reset();await depoDebug.loadIndex(false);const n1=await lxDepoCek();const c1=cnt(),ep=D.texts.filter(x=>x&&String(x.lqid).startsWith('710000003400')).map(x=>x.n);
 const n2=await lxDepoCek();const c2=cnt();delete D.depoCek;const n3=await lxDepoCek();const c3=cnt();
 const ot=D.texts.find(x=>x&&x.lqid==7100000035001);await W(200);
 return{gN,gC,n1,c1,ep,n2,c2,n3,c3,au:ot&&ot.au,cues:ot&&(ot.cues||[]).length,done:Object.keys(D.depoCek||{}).sort(),methods:[...new Set(calls)]}});
assert.strictEqual(r.gN,0,'konukta çalışmaz');assert.strictEqual(r.gC,0);
assert.strictEqual(r.n1,4,'Oliver Twist 3 ders + LEP 1 seçilen ders');assert.strictEqual(r.c1,4);assert.deepStrictEqual(r.ep,['Ep 2']);
assert.strictEqual(r.n2,0,'ikinci kez inmez');assert.strictEqual(r.c2,4);assert.strictEqual(r.c3,4,'yeniden çalışsa da kopya ders olmaz');
assert.strictEqual(r.au,'https://example.org/7100000035001.mp3');assert.strictEqual(r.cues,3);
assert.deepStrictEqual(r.done,['en:7100000034000|1','en:7100000035000|1']);assert.deepStrictEqual(r.methods,['GET'],'Drive’a yazma yok');
assert(!errs.length,errs.join());console.log('OK depo-cek');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
