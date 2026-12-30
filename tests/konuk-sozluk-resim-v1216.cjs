// v1216 (Pilot 30.12: "kızımın sözlüğü sürekli kayboluyor, eşitleme yok, resimler tabletine gitmiyor"; kılavuz K36, E11, R41). Gerçek uygulama kodu + dosya tutan sahte Drive; sahip ve konuk iki ayrı tarayıcı.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert');
const EK='1HOs1KN2mk_k9PDBU0pKbE1bGF01xYRoO',H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*','access-control-expose-headers':'*'},U='http://localhost:8123/index.html';
// S.F: kimlik → dosya {name,parents,owner,body}; appDataFolder hesap başına ayrı
const S={F:new Map(),ch:[],id:0,dead:{}};
async function drive(p,me){await p.route(/^https?:\/\/(?!localhost)/,async r=>{const q=r.request(),u=new URL(q.url()),js=(o,s=200)=>r.fulfill({status:s,headers:H,contentType:'application/json',body:JSON.stringify(o)}),F=S.F;if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});
 if(/\/status$/.test(u.pathname))return js({ok:true});if(/\/refresh$/.test(u.pathname))return S.dead[me]?js({error:'invalid_grant'},400):js({access_token:'AT'+me,expires_in:3600});
 if(!/googleapis\.com$/.test(u.host))return r.abort();if(q.headers().authorization!=='Bearer AT'+me)return js({},401);
 const V=f=>({id:f.id,name:f.name,size:String(f.body?f.body.length:0),mimeType:f.mimeType||f.ct,appProperties:f.appProperties||{},modifiedTime:f.mt,owners:[{emailAddress:f.owner}],permissions:f.perm||[]}),app=f=>(f.parents||[]).includes('appDataFolder');
 if(u.pathname.endsWith('/startPageToken'))return js({startPageToken:String(S.ch.length)});if(u.pathname.endsWith('/changes'))return js({changes:[...new Set(S.ch.slice(+u.searchParams.get('pageToken')))].filter(i=>F.has(i)&&app(F.get(i))&&F.get(i).owner===me).map(i=>({fileId:i,removed:false,file:V(F.get(i))})),newStartPageToken:String(S.ch.length)});
 if(u.pathname.endsWith('/about'))return js({user:{emailAddress:me,permissionId:me}});const fid=(u.pathname.split('/files/')[1]||'').split('/')[0];
 if(/\/permissions$/.test(u.pathname)){const f=F.get(fid);(f.perm=f.perm||[]).push(JSON.parse(q.postData()));return js({id:'p'})}
 if(u.pathname.startsWith('/upload/')){const t=q.postDataBuffer().toString('latin1'),bd=((q.headers()['content-type']||'').split('boundary=')[1]||'').replace(/"/g,''),a=t.indexOf('\r\n\r\n')+4,e=t.indexOf('\r\n--'+bd,a),m=JSON.parse(Buffer.from(t.slice(a,e),'latin1').toString()),c=t.indexOf('\r\n\r\n',e)+4,i=fid||'f'+(++S.id);F.set(i,{owner:me,...(F.get(i)||{}),...m,id:i,ct:(/Content-Type: ([^\r]+)/.exec(t.slice(e))||[])[1],mt:new Date(1.8e12+S.ch.length*1000).toISOString(),body:Buffer.from(t.slice(c,t.lastIndexOf('\r\n--'+bd)),'latin1')});S.ch.push(i);return js({id:i})}
 if(fid){const f=F.get(fid);if(!f)return js({},404);if(q.method()==='PATCH')return js({id:fid});return u.searchParams.get('alt')==='media'?r.fulfill({status:200,headers:H,body:f.body}):js(V(f))}
 if(q.method()==='POST'){const m=JSON.parse(q.postData()),i='d'+(++S.id);F.set(i,{...m,id:i,owner:me,mt:'2026-12-30T00:00:00Z'});return js({id:i})}
 const Q=u.searchParams.get('q')||'';if(u.searchParams.get('spaces')==='appDataFolder')return js({files:[...F.values()].filter(f=>app(f)&&f.owner===me&&(!Q||/^wx?-|^(rest|revlog|gemref)$/.test(f.name))).map(V)});
 const pa=/'([^']+)' in parents/.exec(Q),eq=/name='([^']+)'/.exec(Q),co=/name contains '([^']+)'/.exec(Q),tg=/value='([^']+)'/.exec(Q),sh=/sharedWithMe=true/.test(Q);
 return js({files:[...F.values()].filter(f=>!app(f)&&(!pa||(f.parents||[]).includes(pa[1]))&&(!eq||f.name===eq[1])&&(!co||f.name.includes(co[1]))&&(!tg||(f.appProperties||{}).lexoraGemOut===tg[1]&&f.owner===me)&&(!sh||f.owner!==me&&(f.perm||[]).some(x=>x.emailAddress===me))).map(V)})})}
(async()=>{const b=await chromium.launch({args:['--no-sandbox']}),er=[];
const open=async(me,guest)=>{const c=await b.newContext({serviceWorkers:'block',viewport:{width:800,height:1205}}),p=await c.newPage();p.on('pageerror',e=>er.push(me+': '+e.message));await drive(p,me);
 await p.addInitScript(([me,g])=>{if(localStorage.getItem('t0'))return;localStorage.setItem('t0','1');localStorage.setItem('lexora-gclient','x');localStorage.setItem('lexora-gsrv','1');if(g){localStorage.setItem('lexora-konuk','1');localStorage.setItem('lexora-konuk-hesap',me)}else{localStorage.setItem('lexora-gsynclast','1');localStorage.setItem('lexora-gauto','0')}
  localStorage.setItem('lexora-grt',JSON.stringify({rt:'R',cid:'x',email:me,at:1,scopes:['appdata','file','readonly'].map(x=>'https://www.googleapis.com/auth/drive.'+x)}))},[me,guest]);await p.goto(U);await p.waitForFunction(()=>window.booted&&window.lxKonukResim);return p};
const re=async p=>{await p.goto(U);await p.waitForFunction(()=>window.booted&&window.lxKonukResim)},SA='sahip@example.com',KO='konuk@example.com';
S.F.set(EK,{id:EK,name:'Depo Ekleri',mimeType:'application/vnd.google-apps.folder',owner:SA,perm:[{emailAddress:SA},{emailAddress:KO}],parents:[]});S.F.set('1wUtEQ0IElGlhWWttqryCFQss2bJ7a79H',{id:'1wUtEQ0IElGlhWWttqryCFQss2bJ7a79H',name:'Sözlük Deposu',owner:SA,perm:[],parents:[]});
let k=await open(KO,1);
// ---- K36: ana sayfadaki Yeni / Bilinen kısayolu sözlüğü kalıcı süzmez
const add=(p,L)=>p.evaluate(async L=>{for(const[l,w,tr,ex,img]of L)D.words[l+':'+w]={w,l,s:1,lv:2,tr,en:'x',ex,extr:'çeviri',hint:'ipucu',addAt:Date.now(),amod:Date.now(),...(img?{img,imgs:[img]}:{})};DV++;save();await flush()},L);
const C=['en','de','ru','es','el'].map(l=>[l,l==='de'?'Hafen':'harbor'.slice(0,5)+l,'liman','The '+l+' boat is in the harbor today.']);await add(k,C);
const rows=()=>k.evaluate(()=>document.querySelectorAll('#dlist .drow').length);
await k.evaluate(()=>{D.lang='en';lxOpenKnown()});assert.equal(await rows(),0);assert(/Kelimelerin duruyor: 1/.test(await k.textContent('#dlist')));await k.click('text=Hepsini göster');assert.equal(await rows(),1);
await k.evaluate(async()=>{lxOpenKnown();save();await flush()});await re(k);await k.evaluate(()=>go('dict'));assert.equal(await rows(),1,'yeniden açılınca süzgeç yok');
await k.evaluate(()=>{lxOpenKnown();goHome()});await k.evaluate(()=>go('dict'));assert.equal(await rows(),1,'çıkıp girince süzgeç yok');await k.evaluate(()=>{lxOpenNew()});assert.equal(await rows(),1);
await k.evaluate(async()=>{D.df={...D.df,lv:'k'};delete D.dfKnownFix;D.lang='en';save();await flush()});await re(k);await k.evaluate(()=>go('dict'));assert.equal(await rows(),1,'eskiden kalmış süzgeç bir kez kalkar');
await k.evaluate(async()=>{D.df.lv='2,3';save();await flush()});await re(k);assert.equal(await k.evaluate(()=>D.df.lv),'2,3','kullanıcının kendi süzgeci durur');await k.evaluate(()=>{D.df.lv='all';delete D.words['el:harboel'];D.lang='el';save();go('dict')});assert(/sözlüğün henüz boş/.test(await k.textContent('#dlist')));await k.click('text=İngilizce · 1 kelime');assert.equal(await rows(),1);
// ---- E11: küçük sözlük ve boşalan depo
await add(k,Array.from({length:8},(_,i)=>['en','kel'+i,'anlam','Cümle '+i+'.']));const N=await k.evaluate(()=>Object.keys(D.words).length);
const sync=async()=>{await k.evaluate(()=>syncNow());assert.equal(await k.evaluate(()=>localStorage.getItem('lexora-gsyncerr')),null)};await sync();
await k.evaluate(async()=>{D.words={};DV++;save();await flush()});await sync();assert.equal(await k.evaluate(()=>Object.keys(D.words).length),N,'küçük sözlük Drive’dan geri gelir');
await k.evaluate(async()=>{const T={};T['en:kel0']=D.words['en:kel0'];delete D.words['en:kel0'];D.trash=[{id:'z',at:Date.now(),kind:'word',words:T}];DV++;save();await flush()});await sync();assert.equal(await k.evaluate(()=>!!D.words['en:kel0']),false,'bilerek silinen gelmez');
await k.evaluate(async()=>{D.goal=77;save();await flush()});await sync();
await k.evaluate(async()=>{noSave=true;const d=await dataDb();await new Promise(ok=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').clear();t.oncomplete=ok})});await re(k);await sync();assert.deepEqual(await k.evaluate(()=>[Object.keys(D.words).length,D.goal]),[N-1,77],'boşalan depo: kelimeler ve ayarlar geri gelir');
// oturum düşünce görünür kutu; sağlamken yok
await k.evaluate(()=>{goHome();lxGuest.bag()});assert.equal(await k.locator('#lxkBag').count(),0);
S.dead[KO]=1;await k.evaluate(()=>{for(const x of['lexora-gtok','lexora-gemtok','lexora-gemouttok'])localStorage.removeItem(x);return lxG.fresh(lxG.SCOPES[0]).catch(()=>{})});await k.evaluate(()=>lxGuest.bag());assert(/bağlantın kesildi/.test(await k.textContent('#lxkBag')));
{const z=await k.evaluate(()=>{const e=document.getElementById('lxkBag').getBoundingClientRect(),n=document.getElementById('nav').getBoundingClientRect();return[e.left>=0,e.right<=innerWidth,e.bottom<=n.top+1]});assert.deepEqual(z,[true,true,true])}if(process.env.SHOT)await k.screenshot({path:process.env.SHOT});
S.dead[KO]=0;await k.evaluate(()=>{localStorage.setItem('lexora-grt',JSON.stringify({rt:'R',cid:'x',email:'konuk@example.com',at:1,scopes:lxG.SCOPES}));lxGuest.bag()});assert.equal(await k.locator('#lxkBag').count(),0);
// ---- R41: resimler (bütün diller aynı)
const s=await open(SA,0);const pic=(p,c)=>p.evaluate(async c=>{const o=new OffscreenCanvas(60,80),x=o.getContext('2d');x.fillStyle=c;x.fillRect(0,0,60,80);x.fillStyle='#fff';for(let i=0;i<30;i++)x.fillRect(i*2,i*2,3,1);const bl=await o.convertToBlob({type:'image/jpeg'}),n='lxpic_'+await lxPhotoHash(bl)+'.jpg';await putImgs([[n,bl]]);return n},c);
const L=[];let ci=0;for(const c of C)L.push([...c,await pic(s,['red','blue','green','navy','teal'][ci++])]);
L.push(['en','kel1','anlam','BAŞKA cümle.',L[0][4]],['en','kel2','anlam','Cümle 2.',L[1][4]],['en','kel3','anlam','Cümle 3.',L[2][4]]);await add(s,L);await s.evaluate(()=>{lxFlPut(D.words['en:kel2'],1,1);D.words['en:kel3'].rd=[0];tab='dict'});
await add(k,[C[4]]);await k.evaluate(()=>{tab='dict';return lxKonukResim.run()});const ist=[...S.F.values()].find(f=>f.name==='lexora-resim-istek.json');assert(ist&&ist.owner===KO,'istek konuğun Drive’ında');assert(!/liman|Cümle|konuk@/.test(ist.body.toString()),'istekte kişisel içerik yok');
assert.equal(await s.evaluate(()=>lxKonukResim.run()),5,'cümlesi aynı 5 resim; farklı cümle, kırmızı bayrak ve gizli resim gitmez');assert.equal([...S.F.values()].filter(f=>/^lexora-resim-[a-z]{2}-/.test(f.name)&&f.parents[0]===EK).length,5);assert.equal(await s.evaluate(()=>lxKonukResim.run()),0,'ikinci kez gitmez');
// indirme sürerken eklenen kelime kaybolmaz
const pr=k.evaluate(()=>{const g=window.lxSlotApply||0;const o=lxPhotoHash;let once=0;lxPhotoHash=async b=>{if(!once++){D.words['en:arada']={w:'arada',l:'en',s:1,lv:1,tr:'x',addAt:Date.now()};D.words['en:kel5'].lv=4}return o(b)};return lxKonukResim.run().finally(()=>{lxPhotoHash=o})});assert.equal(await pr,5);
const st=await k.evaluate(async C=>{const o=[];for(const c of C){const w=D.words[c[0]+':'+c[1]];o.push([!!w.img&&!!(await getImg(w.img)),w.lv,!!lxFl(w,1)])}return{o,arada:!!D.words['en:arada'],lv:D.words['en:kel5'].lv,yok:['kel1','kel2','kel3'].some(x=>D.words['en:'+x].img)}},C);
assert.deepEqual(st,{o:C.map(()=>[true,2,false]),arada:true,lv:4,yok:false},JSON.stringify(st));
await re(k);assert.equal(await k.evaluate(()=>!!D.words['en:arada']&&D.words['en:kel5'].lv===4),true);
// eşitlemeyle resim konuğun kendi hesabına yazılır
await sync();assert.equal([...S.F.values()].filter(f=>f.owner===KO&&f.name.startsWith('i-lxpic_')).length,5);
// sahip resmi yenilerse konuğunki de yenilenir
const nw=await pic(s,'purple');await s.evaluate(async nw=>{const w=D.words['en:harboen'];w.img=nw;w.imgs=[nw];DV++;save();await flush()},nw);assert.equal(await s.evaluate(()=>lxKonukResim.run()),1);await k.evaluate(()=>{tab='dict';return lxKonukResim.run()});assert.equal(await k.evaluate(()=>D.words['en:harboen'].img),nw);
// paylaşım listesinde olmayan hesabın isteği okunmaz
S.F.set('yb',{id:'yb',name:'Lexora Ders İstekleri',mimeType:'application/vnd.google-apps.folder',owner:'yabanci@example.com',perm:[{emailAddress:SA}],parents:[]});await s.evaluate(async()=>{D.words['en:gizli']={w:'gizli',l:'en',s:1,lv:1,tr:'a',ex:'Gizli cümle.',img:D.words['en:harboen'].img,imgs:[D.words['en:harboen'].img]};save();await flush()});
const h=await s.evaluate(()=>lxSlotHash('en:gizli','Gizli cümle.'));S.F.set('yi',{id:'yi',name:'lexora-resim-istek.json',owner:'yabanci@example.com',parents:['yb'],body:Buffer.from(JSON.stringify({format:'lexora-resim-istek-v1',w:{'en:gizli':[h]}}))});assert.equal(await s.evaluate(()=>lxKonukResim.run()),0);
// ---- ortak.js: hiç gitmemiş parça önce
const ord=await s.evaluate(async()=>{D.words={};for(let i=0;i<900;i++)for(const l of['en','de'])D.words[l+':w'+i]={w:'w'+i,l,s:1,lv:1,tr:'a',en:'b',hint:'c',ex:'d'};DV++;localStorage.removeItem('lexora-ana');const G=[];const put=async(l,n)=>{G.push(l+':'+n)};await lxAna.push(put,()=>true,40);for(const k in D.words)if(k.startsWith('en:'))D.words[k].amod=5;await lxAna.push(put,()=>true,40);return new Set(G.filter(x=>x.startsWith('de'))).size});assert.equal(ord,32,'Almanca parçaların hepsi gider');
assert.deepEqual(er,[]);await b.close();console.log('PASS konuk-sozluk-resim-v1216')})().catch(e=>{console.error(String(e&&e.stack||e).slice(0,2500));process.exit(1)});
