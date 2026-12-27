// v1073: aylık tam kopya. Sahte Drive dosya tutar; yarıda kesilince kaldığı yerden sürer, 9 MB üstü dosya bölünür, parçalar birleşince aslıyla aynıdır; konukta çalışmaz.
// Ayrıca çekimli biçim (tengo) depodaki biçim listesinden köküne (tener) bağlanır: es, de, ru aynı.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert'),crypto=require('crypto'),path=require('path'),JSZip=require(path.join(__dirname,'../vendor/jszip.min.js'));
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:412,height:900},serviceWorkers:'block'})).newPage(),er=[],F=new Map();let id=0,fail=0,ro=0;p.on('pageerror',e=>er.push(e.message));
const FO='application/vnd.google-apps.folder',add=(o)=>{const i=o.id||'x'+(++id);F.set(i,{id:i,mimeType:'application/json',...o});return i},sha=x=>crypto.createHash('sha256').update(x).digest('hex');
await p.route(/^https?:\/\/(?!localhost)/,async r=>{const q=r.request(),u=new URL(q.url()),H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};if(!/googleapis\.com$/.test(u.host)||!/drive/.test(u.pathname))return r.abort();if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});
 const js=(o,s=200)=>r.fulfill({status:s,headers:H,contentType:'application/json',body:JSON.stringify(o)}),fid=(u.pathname.split('/files/')[1]||'').split('/')[0],Q=u.searchParams.get('q')||'',au=q.headers().authorization;if(!/^Bearer (T|W)$/.test(au))return js({},401);
 if(u.pathname.startsWith('/upload/')){assert.equal(au,'Bearer W');if(fail&&!--fail)return js({},500);const t=q.postDataBuffer(),s=t.toString('latin1'),bd=q.headers()['content-type'].split('boundary=')[1],a=s.indexOf('\r\n\r\n')+4,e=s.indexOf('\r\n--'+bd,a),m=JSON.parse(t.subarray(a,e).toString()),c=s.indexOf('\r\n\r\n',e)+4,body=Buffer.from(t.subarray(c,s.lastIndexOf('\r\n--'+bd+'--')));return js({id:add({...m,body}),size:String(body.length)})}
 if(q.method()==='POST')return js({id:add(JSON.parse(q.postData()))});
 if(fid){const f=F.get(fid);if(!f)return js({},404);if(u.searchParams.get('fields')==='size')return js({size:String(f.body.length)});if(au==='Bearer T')ro++;return r.fulfill({status:200,headers:H,body:f.body})}
 let L=[...F.values()];const pr=/'([^']+)' in parents/.exec(Q),k=/key='(\w+)' and value='(\w+)'/.exec(Q);if(pr)L=L.filter(f=>(f.parents||[])[0]===pr[1]);else if(k)L=L.filter(f=>(f.appProperties||{})[k[1]]===k[2]);else L=/lexora-sozluk-/.test(Q)?L.filter(f=>/^lexora-sozluk-/.test(f.name)):[];
 return js({files:L.map(f=>({id:f.id,name:f.name,mimeType:f.mimeType,modifiedTime:'2026-12-27T00:00:00Z',...(f.body?{size:String(f.body.length)}:{})}))})});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxYedek&&window.lxSozluk);
const dir=await p.evaluate(()=>{const t=JSON.stringify({tok:'W',exp:Date.now()+36e5,at:Date.now()});localStorage.setItem('lexora-gclient','x');localStorage.setItem(lxDrv.FT,t);localStorage.setItem('lexora-gemtok',JSON.stringify({tok:'T',exp:Date.now()+36e5,at:Date.now()}));window.lxAutoCycle=null;return lxGuest.dir});
const home=add({name:'Lexora Yedekleri',mimeType:FO,appProperties:{lexoraHome:'1'}}),sub=add({name:'Almanca',mimeType:FO,parents:[dir.ders]}),src=new Map();
const put=(par,yol,name,body)=>{add({name,parents:[par],body});src.set(yol+'/'+name,body)};
for(let i=0;i<30;i++)put(dir.soz,'sozluk','p'+i+'.json',Buffer.from('{"şu":'+i+'}'));put(sub,'dersler/Almanca','kurs.json',Buffer.from('{"k":1}'));put(dir.ek,'ekler','ek.json',Buffer.from('{}'));put(dir.ders,'dersler','kapak.bin',crypto.randomBytes(20*1048576));
add({name:'p0.json',parents:[dir.soz],body:Buffer.from('ikinci')});// aynı adlı iki dosya: ikisi de kopyalanır
const yd=crypto.randomBytes(10*1048576);add({name:'Lexora Yedeği.json.gz',parents:[home],appProperties:{lexoraQuick:'1'},body:yd});
const kop=()=>[...F.values()].find(f=>(f.appProperties||{}).lexoraAylik),lst=()=>[...F.values()].find(f=>f.name==='lexora-aylik.json');
fail=2;assert.equal(await p.evaluate(()=>lxYedek.monthly(false)),null);assert(!lst(),'yarım kopyada liste yok');assert.match(await p.evaluate(()=>lxYedek.ayInfo()),/Yarım kaldı/);
// v1075: liste alındıktan sonra yerinde yenilenen depo dosyası kopyayı kilitlemez, yeni hâli kopyalanır
{const N=Buffer.from('{"şu":"yenilenmiş, daha uzun"}'),f=[...F.values()].find(f=>f.name==='kapak.bin');f.body=crypto.randomBytes(20*1048576+77);src.set('dersler/kapak.bin',f.body);for(const x of F.values())if(x.name==='p7.json')x.body=N;src.set('sozluk/p7.json',N)}
const M=await p.evaluate(()=>lxYedek.monthly(false));assert(M,await p.evaluate(()=>lxYedek.ayInfo()));assert.equal([...F.values()].filter(f=>(f.appProperties||{}).lexoraAylik).length,1,'aynı klasörde sürer');assert.equal(kop().parents[0],home);
assert.deepEqual(JSON.parse(lst().body.toString()).files,M.files);assert.equal(M.depo,src.size+1);assert.deepEqual(M.miss,[]);
const got=new Map();for(const o of M.files){const B=Buffer.concat(o.parts.map(x=>{const f=F.get(x.id);assert.equal(f.parents[0],kop().id);assert(f.body.length<=9*1048576);assert.equal(sha(f.body),x.sha256);return f.body}));assert.equal(sha(B),o.sha256);if(o.name==='lexora-yedek.json.gz'){assert(o.parts.length===2&&B.equals(yd));continue}const z=await JSZip.loadAsync(B);for(const n of Object.keys(z.files))if(!z.files[n].dir)got.set(n,await z.files[n].async('nodebuffer'))}
assert.equal(got.size,src.size+1);for(const[n,x]of src)assert(got.has(n)&&(n==='sozluk/p0.json'||got.get(n).equals(x)),n);assert.equal([...got.values()].filter(x=>x.toString()==='ikinci').length,1);
const due=await p.evaluate(()=>{const g=d=>Date.now()-d*864e5;return[lxYedek.ayDue({}),lxYedek.ayDue({ayAt:g(1)}),lxYedek.ayDue({ayAt:g(33)})]});assert.deepEqual(due,[true,false,true]);
await p.evaluate(()=>go('bak'));await p.waitForSelector('#lxAyGo',{state:'attached'});assert.match(await p.textContent('#lxAyMsg'),/depo dosyası ve yedek/);
// biçim → kök
const card=(w,tr)=>({w,card:{pos:'Verb',cefr:'A1',freq:3,yds:false,category:'Temel',hint:'<b>ipucu</b> burada',senses:[{tr,en:'have · poseer',def:'d',sentence:'a <b>'+w+'</b> 🙂 b',sentence_tr:'<b>'+tr+'</b>',image_prompt:'a girl holding a dog'}]}});
for(const[l,w,f]of[['es','tener','tengo'],['de','haben','hatte'],['ru','дать','дал']])add({name:'lexora-sozluk-'+l+'-20261227-1001.json',body:Buffer.from(JSON.stringify({format:'lexora-sozluk-depo-v1',l,cards:[card(w,'sahip olmak')],forms:[[f,w,'biçim çevirisi']]}))});
const R=await p.evaluate(async()=>{await lxSozluk.sync(true);const o={};for(const[l,w,f]of[['es','tener','tengo'],['de','haben','hatte'],['ru','дать','дал']]){const k=l+':'+f;delete D.words[l+':'+w];D.words[k]={w:f,l,s:1,lv:1,prep:1,addAt:1};const r=await lxSozluk.fill(k);o[l]=[r,D.words[k].of,D.words[k].tr,D.words[l+':'+w]?.tr,D.words[l+':'+w]?.depo]}return o});
for(const[l,w]of[['es','tener'],['de','haben'],['ru','дать']])assert.deepEqual(R[l],[true,l+':'+w,'biçim çevirisi','sahip olmak',1],l+JSON.stringify(R[l]));
// konukta aylık kopya yok
assert.equal(await p.evaluate(()=>{localStorage.setItem('lexora-konuk','1');return lxYedek.monthly(true)}),null);
assert.deepEqual(er,[]);console.log('OK aylik-kopya-v1073',M.files.map(o=>o.name+'×'+o.parts.length).join(' '));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
