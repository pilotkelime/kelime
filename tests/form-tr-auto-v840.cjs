// v840: köke bağlı biçimlerin kendi çevirisi otomasyonla biçime uygun hâle gelir (bicim-*.json paketleri). Yalnız tr/en değişir; bağ, seviye, tekrar, resim, kök kartı aynen kalır;
// sonradan değişen biçime dokunulmaz ve yeni hâliyle yeniden gider; kökte olmayan anlam kökü anlam denetimine sokar. Üç dil.
const zlib=require('zlib');const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();const F=new Map();let id=0;const p=await(await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>Object.defineProperty(Navigator.prototype,'onLine',{configurable:true,get:()=>true}));/* ağ tümüyle test içinde taklit edilir; bilgisayar çevrimdışıysa da uygulama çevrimiçi sanmalı */await p.route(/^https?:\/\/(?!localhost)/,async r=>{const q=r.request(),u=new URL(q.url());if(!/googleapis\.com$/.test(u.host)||!/drive/.test(u.pathname))return r.abort();const H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});
 const js=o=>r.fulfill({status:200,headers:H,contentType:'application/json',body:JSON.stringify(o)}),rest=u.pathname.split('/files/')[1]||'',fid=rest.split('/')[0],Q=u.searchParams.get('q')||'';
 if(u.pathname.startsWith('/upload/')){const t=q.postDataBuffer().toString('latin1'),bd=q.headers()['content-type'].split('boundary=')[1],a=t.indexOf('\r\n\r\n')+4,e=t.indexOf('\r\n--'+bd,a),m=JSON.parse(Buffer.from(t.slice(a,e),'latin1').toString()),c=t.indexOf('\r\n\r\n',e)+4,i=fid||'f'+(++id),o=F.get(i)||{id:i,...m};o.body=Buffer.from(t.slice(c,t.lastIndexOf('\r\n--'+bd+'--')),'latin1');F.set(i,o);return js({id:i})}
 if(q.method()==='POST'){const m=JSON.parse(q.postData()),i='d'+(++id);F.set(i,{id:i,...m});return js({id:i})}
 if(q.method()==='PATCH'&&fid){const m=JSON.parse(q.postData());if(m.trashed)F.delete(fid);return js({id:fid})}
 if(fid){const f=F.get(fid);if(!f)return r.fulfill({status:404,headers:H,body:'x'});return u.searchParams.get('alt')?r.fulfill({status:200,headers:H,body:f.body}):js({id:f.id,name:f.name,mimeType:f.mimeType})}
 const pr=/'(\w+)' in parents/.exec(Q);if(pr)return js({files:[...F.values()].filter(f=>(f.parents||[])[0]===pr[1]).map(f=>({id:f.id,name:f.name,size:String((f.body||'').length),md5Checksum:f.id,mimeType:f.mimeType}))});
 const v=(/value='(\w+)'/.exec(Q)||[])[1];return js({files:v?[...F.values()].filter(f=>f.appProperties&&f.appProperties.lexoraGemOut===v).map(f=>({id:f.id,name:f.name})):[]})});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxTxt);
const L=['en','de','ru'];
await p.evaluate(()=>{for(const[k,t]of[['lexora-gemouttok','FILE'],['lexora-gemtok','RO']])localStorage.setItem(k,JSON.stringify({tok:t,exp:Date.now()+36e5}));localStorage.setItem('lexora-gclient','x');localStorage.setItem('lexora-gsynclast',localStorage.getItem('lexora-gsynclast')||'1')/* v1159 */;localStorage.setItem('lexora-gemdrive-on','1');D.words={};
 for(const l of['en','de','ru']){const W=(w,x={})=>D.words[l+':'+w]={w,l,s:1,lv:1,tr:'anlam '+w,en:'syn',...x};
  W('scrape',{tr:'kazımak, sıyırmak / sıyrık',en:'scratch / graze',ex:'Scrape the pan.',img:'a.jpg',imgs:['a.jpg','b.jpg'],lv:3,hint:'ipucu',pos:'Verb / Noun',cfx:1,aiSenses:[{ex:'Scrape the pan.',tr:'a'},{ex:'A scrape.',tr:'b'}]});
  W('scraping',{tr:'kazımak / zar zor geçinmek',en:'x',of:l+':scrape',sc:{t:2,ivl:9,due:5,reps:4,lapses:1,fac:2500,step:0},seen:[{s:'c'}]});W('scraped',{tr:'kazımak',en:'y',of:l+':scrape'});W('degisen',{tr:'eski',en:'z',of:l+':scrape'});
  W('resimli',{tr:'kazımak',of:l+':scrape',img:'c.jpg'});W('kendi',{tr:'kazımak',lem:l+':scrape',cfx:1});W('yalniz',{tr:'tek'});W('bos',{tr:'',of:l+':scrape'});
  D.words[l+':scrape#1']={w:'scrape',l,s:1,lv:1,of:l+':scrape',sn:1,tr:'kazımak, sıyırmak'}}DV++;go('bak')});
const snap=()=>p.evaluate(()=>JSON.stringify(Object.fromEntries(Object.entries(D.words).map(([k,w])=>{const{tr,en,ftx,fmiss,amod,...r}=w;return[k,r]}))));const before=await snap();
await p.evaluate(()=>lxTxt.send(true));
const packs=[...F.values()].filter(f=>/^bicim-/.test(f.name));assert.equal(packs.length,1,'tek biçim paketi');const P=JSON.parse(packs[0].body.toString());assert.equal(P.format,'lexora-form-v1');assert(P.talimat.join(' ').includes('kazıma, kazıyan'));
assert.deepEqual(P.forms.map(x=>x.key).sort(),L.flatMap(l=>[l+':degisen',l+':scraped',l+':scraping']).sort(),'yalnız kendi kartı olmayan, anlamı olan bağlı biçimler');
const f0=P.forms.find(x=>x.key==='en:scraping');assert.equal(f0.root,'scrape');assert.equal(f0.root_tr,'kazımak, sıyırmak / sıyrık');assert.equal(f0.tr,'kazımak / zar zor geçinmek');assert(f0.sig);
// aynı biçim cevap gelmeden yeniden gönderilmez
await p.evaluate(()=>{DV++;return lxTxt.send(true)});assert.equal([...F.values()].filter(f=>/^bicim-/.test(f.name)).length,1);
// kullanıcı bu arada bir biçimi değiştirdi
await p.evaluate(()=>{for(const l of['en','de','ru'])D.words[l+':degisen'].tr='yeni';DV++});
const inn=[...F.values()].find(f=>f.name==='Metni Tamamlananlar').id;
const ans={format:'lexora-form-fix-v1',forms:P.forms.map(x=>({key:x.key,sig:x.sig,tr:/scraping/.test(x.key)?'kazıma, kazıyan / zar zor geçinme':/scraped/.test(x.key)?'kazıdı, kazınmış':'bozuk',en:/scraping/.test(x.key)?'scratching, rubbing / getting by':'scratched',root_miss:/scraping/.test(x.key)?['zar zor geçinmek']:[]})).concat([{key:'en:resimli',sig:'x',tr:'olmaz'},{key:'en:yok',sig:'x',tr:'olmaz'},{key:'en:scrape',sig:'x',tr:'olmaz'}])};
F.set('a1',{id:'a1',name:packs[0].name,parents:[inn],mimeType:'application/json',body:Buffer.from(JSON.stringify(ans))});await p.evaluate(()=>lxQuickTake());
const W=await p.evaluate(()=>D.words);for(const l of L){assert.equal(W[l+':scraping'].tr,'kazıma, kazıyan / zar zor geçinme',l);assert.equal(W[l+':scraping'].en,'scratching, rubbing / getting by');assert.equal(W[l+':scraped'].tr,'kazıdı, kazınmış');assert.equal(W[l+':degisen'].tr,'yeni','sonradan değişen biçime dokunulmaz');assert(!W[l+':degisen'].ftx);assert(W[l+':scraping'].ftx);
 assert.equal(W[l+':scrape'].tr,'kazımak, sıyırmak / sıyrık','kök kartı değişmez');assert.deepEqual(W[l+':scrape'].fmiss.t,['zar zor geçinmek']);assert.equal(W[l+':resimli'].tr,'kazımak');assert.equal(W[l+':scraping'].of,l+':scrape')}
assert.equal(await snap(),before,'çeviri dışında hiçbir alan değişmedi (bağ, seviye, tekrar, resim, cümle)');
// kökte olmayan anlam: kök, metin otomasyonunun anlam denetimine girer
const gi=await p.evaluate(async()=>[...(await lxTextGaps())].filter(([k])=>/:scrape$/.test(k)).map(([k,v])=>v.join('|')));assert.equal(gi.length,3);assert(gi.every(x=>/biçimlerinde geçen şu anlam bu kartta yok.*zar zor geçinmek/.test(x)),gi[0]);
// düzeltilen biçim bir daha gitmez; değişen biçim yeni hâliyle yeniden gider
await p.evaluate(()=>{DV++;return lxTxt.send(true)});const p2=[...F.values()].filter(f=>/^bicim-/.test(f.name)&&f.parents[0]!==inn);assert.equal(p2.length,1);const P2=JSON.parse(p2[0].body.toString());assert.deepEqual(P2.forms.map(x=>x.key).sort(),L.map(l=>l+':degisen').sort());assert.equal(P2.forms[0].tr,'yeni');
assert.match(await p.evaluate(()=>lxTxt.info()),/Bugün 6 biçim çevirisi denetlendi/);
assert.deepEqual(er,[]);console.log('PASS form-tr-auto-v840');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
