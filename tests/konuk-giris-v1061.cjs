// v1061 (kılavuz D3): konuk "Drive’a bağlan" deyince TEK pencere açılır (sessiz deneme yok), depo klasör kimliğiyle okunur, sözlük deposu ve ilk
// eşitleme kendiliğinden başlar. Paylaşılmamış hesapta neden yazılır. Sahte Google + sahte Drive; gerçek hesap denenmez.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});
const run=async(mode,url='?davet=1')=>{const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:800,height:1280}})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 await p.addInitScript(mode=>{const S=window.S={code:0,token:0,q:[],mode};
  window.google={accounts:{oauth2:{initCodeClient:o=>({requestCode(){S.code++;if(mode==='blocked')return setTimeout(()=>o.error_callback({type:'popup_failed_to_open'}),5);setTimeout(()=>o.callback({code:'C'}),5)}}),initTokenClient:o=>({requestAccessToken(){S.token++;setTimeout(()=>o.error_callback({type:'popup_failed_to_open'}),5)}})}}};
  const J=(x,s=200)=>new Response(JSON.stringify(x),{status:s,headers:{'content-type':'application/json'}}),real=window.fetch.bind(window);
  const A='https://www.googleapis.com/auth/',SC=[A+'drive.appdata',A+'drive.file',A+'drive.readonly'];
  window.fetch=async(u,o)=>{u=String(u&&u.url||u);if(!/^https?:/.test(u)||u.includes('localhost'))return real(u,o);
   if(u.endsWith('/g/status'))return J({ok:true});
   if(u.endsWith('/g/exchange'))return J({access_token:'T',refresh_token:'R',expires_in:3600,scope:(mode==='noread'?SC.slice(0,2):SC).join(' ')});
   if(u.endsWith('/g/refresh'))return J({access_token:'T',expires_in:3600});
   if(u.includes('/about'))return J({user:{emailAddress:'konuk@example.com'}});
   const d=decodeURIComponent(u);
   if(d.includes('alt=media')&&d.includes('/KAT'))return J({v:2,courses:[{k:'en-1',l:'en',n:'Deneme kursu',les:[[1,'Ders 1',60,1]],p:'P',o:0,z:1}]});
   if(d.includes('alt=media')&&d.includes('/SOZ'))return J({format:'lexora-sozluk-depo-v1',l:'en',cards:[{w:'harbor',card:{pos:'noun',cefr:'B1',freq:2,hint:'ipucu',senses:[{tr:'liman',en:'port',sentence:'The <b>harbor</b> is calm.',sentence_tr:'Liman sakin.'}]}}],forms:[]});
   if(d.includes('files?q=')){S.q.push(d);if(mode==='unshared')return J({files:[]});
    if(d.includes("'1C1o7PeVuqCdFYH7opK41ZIFY0M4C_v3X' in parents")&&d.includes('lexora-depo-katalog.json'))return J({files:[{id:'KAT',modifiedTime:'2026-01-01'}]});
    if(d.includes("'1wUtEQ0IElGlhWWttqryCFQss2bJ7a79H' in parents"))return J({files:[{id:'SOZ',name:'lexora-sozluk-en-20261227-1001.json',modifiedTime:'2026-01-01'}]});}
   return J({files:[],changes:[],newStartPageToken:'1',startPageToken:'1'})}},mode);
 await p.goto('http://localhost:8123/index.html'+url);await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
 if(url)await p.waitForFunction(()=>localStorage.getItem('lexora-konuk')==='1');
 await p.evaluate(()=>{window.syncN=0;window.syncNow2=async()=>{window.syncN++};tab='depo';draw()});return{p,errs}};
let {p,errs}=await run('ok');await p.click('text=Drive’a bağlan');await p.waitForFunction(()=>/Deneme kursu/.test(document.body.innerText));
for(let i=0;i<60&&!(await p.evaluate(async()=>(await lxSozluk.info()).at>0&&window.syncN===1));i++)await p.waitForTimeout(250);
let r=await p.evaluate(async()=>({code:S.code,token:S.token,has:lxG.has(lxG.SCOPES[2]),mail:lxG.info().email,guest:lxGuest(),card:!!(await lxSozluk.lookup('en','harbor')),ek:S.q.some(x=>x.includes("'1HOs1KN2mk_k9PDBU0pKbE1bGF01xYRoO' in parents"))}));
assert.deepStrictEqual(r,{code:1,token:0,has:true,mail:'konuk@example.com',guest:true,card:true,ek:true});assert.deepStrictEqual(errs,[]);
for(const[m,rx]of[['blocked',/Tarayıcı Google penceresini açtırmadı/],['noread',/görüntüleme izni işaretlenmedi/],['unshared',/konuk@example\.com hesabına açık değil/]]){({p}=await run(m));await p.click('text=Drive’a bağlan');await p.waitForFunction(s=>new RegExp(s).test(document.body.innerText),rx.source);assert.strictEqual(await p.evaluate(()=>S.token),0)}
// v1062: konuk BOŞ başlar (örnek ders yok, silinmişler D.gone'da); 'Tümü' depodaki kategorileri gösterir, hiçbir şey kendiliğinden eklenmez
({p}=await run('ok'));await p.waitForFunction(()=>!D.texts.length&&!D.courses.length);r=await p.evaluate(()=>({gone:D.gone.length>=2}));assert.deepStrictEqual(r,{gone:true});
await p.evaluate(()=>go('home'));await p.waitForFunction(()=>/Henüz İngilizce dersin yok/.test(document.body.innerText)&&!/Çalışmaya devam et/.test(document.body.innerText));
await p.evaluate(()=>{tab='lib';libSet('courses')});await p.click('text=Drive’a bağlan');await p.waitForFunction(()=>/Hazır dersler/.test(document.body.innerText)&&/Deneme kursu/.test(document.body.innerText));
r=await p.evaluate(()=>({n:D.texts.length,x:document.documentElement.scrollWidth<=innerWidth}));assert.deepStrictEqual(r,{n:0,x:true});if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});
// ders eklenince olağan kütüphane; yeniden açılışta örnekler geri gelmez
await p.evaluate(async()=>{D.texts.push({id:'kk1',l:'en',t:'A real lesson about ships.',n:'Benim dersim',src:'text'});ensureCourses();save();await flush();draw()});assert.ok(await p.evaluate(()=>!document.querySelector('#depoList')));
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);await p.waitForTimeout(800);assert.deepStrictEqual(await p.evaluate(()=>D.texts.map(t=>t.id)),['kk1']);
// v1063: hesap kilidi. İlk hesap kilitlenir; başka hesap reddedilir ve oturum yazılmaz; eşitleme de aynı kapıdan geçer, denetimsiz pencere açılmaz
({p}=await run('ok'));r=await p.evaluate(async()=>{const o={};await lxGuest.connect(true);o.k=localStorage.getItem('lexora-konuk-hesap');const F=window.fetch;let mail='baska@example.com';window.fetch=(u,x)=>String(u).includes('/about')?Promise.resolve(new Response(JSON.stringify({user:{emailAddress:mail}}),{status:200})):F(u,x);
 lxG.forget();['lexora-gtok','lexora-gemtok'].forEach(x=>localStorage.removeItem(x));for(const w of['connect','sync']){try{w==='connect'?await lxGuest.connect():(syncDebug.setInter(true),await syncDebug.token());o[w]='BAGLANDI'}catch(e){o[w]=/ait\. baska@example\.com ile bağlanılmadı/.test(e.message)}}
 o.rt=localStorage.getItem('lexora-grt');mail='';try{await lxGuest.connect();o.bos='BAGLANDI'}catch(e){o.bos=/okunamadı/.test(e.message)}
 mail='konuk@example.com';await lxGuest.connect(true);o.again=lxG.info().email;o.token=S.token;return o});
assert.deepStrictEqual(r,{k:'konuk@example.com',connect:true,sync:true,rt:null,bos:true,again:'konuk@example.com',token:0});
// kaydı olan konuk cihazına sahibin hesabı bağlanamaz
({p}=await run('ok'));r=await p.evaluate(async()=>{lxGuest.owner=lxGuest.hs('konuk@example.com');D.words['en:sea']={w:'sea',l:'en',s:1};try{await lxGuest.connect();return 'BAGLANDI'}catch(e){return /başka bir kullanıcının/.test(e.message)&&!localStorage.getItem('lexora-grt')&&lxGuest()}});assert.strictEqual(r,true);
// konuk olmayan cihaz: eski sessiz yol ve ada göre arama aynen
({p}=await run('ok',''));assert.strictEqual(await p.evaluate(()=>D.texts.length),2);r=await p.evaluate(async()=>{localStorage.setItem('lexora-gclient','x.apps.googleusercontent.com');localStorage.setItem('lexora-gemtok',JSON.stringify({tok:'T',exp:Date.now()+3e6}));S.q=[];await lxSozluk.sync(false);await depoRefresh();const o={par:S.q.some(x=>x.includes('in parents')),n:S.q.length>=3};localStorage.removeItem('lexora-gemtok');try{await lxDriveRoTok(true)}catch(e){}o.token=S.token;o.code=S.code;return o});
assert.deepStrictEqual(r,{par:false,n:true,token:2,code:0});
console.log('konuk-giris-v1061 OK');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
