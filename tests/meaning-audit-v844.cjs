// v844: GENEL ANLAM DENETİMİ. Başka eksiği olmayan, anlamları hiç denetlenmemiş kartlar metin otomasyonuna yavaşça girer (aynı anda tek paket, çalışılanlar önce);
// gerçek eksikleri bekletmez, bilgi satırında ayrı sayılır, cevabı gelen kart bir daha gitmez. Üç dil.
const zlib=require('zlib');const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();const F=new Map();let id=0;const p=await(await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,async r=>{const q=r.request(),u=new URL(q.url());if(!/googleapis\.com$/.test(u.host)||!/drive/.test(u.pathname))return r.abort();const H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:H});
 const js=o=>r.fulfill({status:200,headers:H,contentType:'application/json',body:JSON.stringify(o)}),rest=u.pathname.split('/files/')[1]||'',fid=rest.split('/')[0],Q=u.searchParams.get('q')||'';
 if(u.pathname.startsWith('/upload/')){const t=q.postDataBuffer().toString('latin1'),bd=q.headers()['content-type'].split('boundary=')[1],a=t.indexOf('\r\n\r\n')+4,e=t.indexOf('\r\n--'+bd,a),m=JSON.parse(Buffer.from(t.slice(a,e),'latin1').toString()),c=t.indexOf('\r\n\r\n',e)+4,i=fid||'f'+(++id),o=F.get(i)||{id:i,...m};o.body=Buffer.from(t.slice(c,t.lastIndexOf('\r\n--'+bd+'--')),'latin1');F.set(i,o);return js({id:i})}
 if(q.method()==='POST'){const m=JSON.parse(q.postData()),i='d'+(++id);F.set(i,{id:i,...m});return js({id:i})}
 if(q.method()==='PATCH'&&fid){const m=JSON.parse(q.postData());if(m.trashed)F.delete(fid);return js({id:fid})}
 if(fid){const f=F.get(fid);if(!f)return r.fulfill({status:404,headers:H,body:'x'});return u.searchParams.get('alt')?r.fulfill({status:200,headers:H,body:f.body}):js({id:f.id,name:f.name,mimeType:f.mimeType})}
 const pr=/'(\w+)' in parents/.exec(Q);if(pr)return js({files:[...F.values()].filter(f=>(f.parents||[])[0]===pr[1]).map(f=>({id:f.id,name:f.name,size:String((f.body||'').length),md5Checksum:f.id,mimeType:f.mimeType}))});
 const v=(/value='(\w+)'/.exec(Q)||[])[1];return js({files:v?[...F.values()].filter(f=>f.appProperties&&f.appProperties.lexoraGemOut===v).map(f=>({id:f.id,name:f.name})):[]})});
await p.addInitScript(()=>Object.defineProperty(navigator,'onLine',{get:()=>true}));/* bilgisayarın gerçek ağ durumu sonucu etkilemesin: Drive bu testte sahte */await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxTxt);await p.evaluate(()=>{window.__lxNoDn=1;window.__lxDnMin=1e9});
await p.evaluate(()=>{for(const[k,t]of[['lexora-gemouttok','FILE'],['lexora-gemtok','RO']])localStorage.setItem(k,JSON.stringify({tok:t,exp:Date.now()+36e5}));localStorage.setItem('lexora-gclient','x');localStorage.setItem('lexora-gsynclast',localStorage.getItem('lexora-gsynclast')||'1')/* v1159 */;localStorage.setItem('lexora-gemdrive-on','1');D.words={};window.__lxNoAud=1;window.__lxAudP=1});
// eksiği olmayan tam kartlar: boş kart otomasyon cevabıyla doldurulur
const mk=w=>({lemma:w,forms:w,pos:'Adverb',cefr:'B1',yds:false,freq:2,category:'Günlük',hint:'<b>'+w+'</b> ipucu',senses:[{tr:'anlam '+w,en:'one, two',def:'d',sentence:'The <b>'+w+'</b> 🏠 is here today again for us.',sentence_tr:'<b>Bir</b> burada.',image_prompt:'a house',from:0}]});
const WS=['alfa','beta','gama','delta','eps','zeta','eta','teta','yota','kapa','lamda','mu'];
await p.evaluate(async([WS,tpl])=>{const now=Date.now()-40*864e5;for(const l of['en','de','ru'])for(const w of WS)D.words[l+':'+w]={w,l,s:1,lv:w==='mu'?3:1,addAt:now};DV++;
 for(const k of Object.keys(D.words)){const w=D.words[k];await lxClaudeAuto([{key:k,rev:lxRevision(w),card:JSON.parse(tpl.replace(/WORD/g,w.w))}])}for(const k in D.words){D.words[k].addAt=now;delete D.words[k].mau}DV++},[WS,JSON.stringify(mk('WORD'))]);
const gaps=()=>p.evaluate(async()=>{const G=await lxTextGaps();return[...G].map(([k,v])=>[k,v.join('|')])});
assert.equal((await gaps()).length,0,'denetim kapalıyken tam kart sıraya girmez: '+JSON.stringify((await gaps()).slice(0,2)));
await p.evaluate(()=>{delete window.__lxNoAud;D.words['en:alfa'].mau=2;DV++});
let G=await gaps();assert.equal(G.length,35,'denetlenmemiş 35 kart');assert(G.every(x=>/^Anlam denetimi:/.test(x[1])));assert.deepEqual(G.slice(0,3).map(x=>x[0].slice(3)),['mu','mu','mu'],'çalışılan kartlar önce');
// aynı anda TEK denetim paketi gider; bilgi satırında eksik sayısına karışmaz
await p.evaluate(()=>{go('bak');return lxTxt.send(true)});let packs=[...F.values()].filter(f=>/^metin-/.test(f.name));assert.equal(packs.length,1,'tek paket');const P=JSON.parse(packs[0].body.toString()),keys=Object.keys(P.words);assert.equal(keys.length,10);assert(keys.every(k=>/Anlam denetimi/.test(P.words[k].issues.join())));
await p.evaluate(()=>{DV++;return lxTxt.send(true)});assert.equal([...F.values()].filter(f=>/^metin-/.test(f.name)).length,1,'cevap gelmeden ikinci denetim paketi gitmez');
assert.match(await p.evaluate(()=>lxTxt.info()),/Metni eksik kart yok\. Anlam denetimi bekleyen: 35 kart/);
// gerçek eksik (yeni kelime) denetimi beklemez
await p.evaluate(()=>{D.words['en:yeni']={w:'yeni',l:'en',s:1,lv:1,addAt:Date.now()};DV++;return lxTxt.send(true)});{const m=[...F.values()].filter(f=>/^metin-/.test(f.name));assert.equal(m.length,2);assert.deepEqual(Object.keys(JSON.parse(m[1].body.toString()).words),['en:yeni'],'gerçek eksik ayrı pakette');await new Promise(r=>setTimeout(r,1100))}
// cevap: değişiklik olmasa da kart denetlenmiş sayılır ve bir daha gitmez; eksik anlam eklenir
const inn=[...F.values()].find(f=>f.name==='Metni Tamamlananlar').id;
const ans={format:'lexora-claude-fix-v1',cards:keys.map(k=>{const w=P.words[k].w,c=mk(w);c.senses[0].from=1;if(k===keys[0])c.senses.push({tr:'ikinci anlam',en:'second, other',def:'d',sentence:'A new <b>'+w+'</b> 🌙 came to us late tonight.',sentence_tr:'<b>İkinci</b> geldi.',image_prompt:'night',from:0});return{key:k,rev:P.words[k].rev,trev:P.words[k].trev,card:c}})};
console.log('ÖNCE',JSON.stringify(await p.evaluate(()=>[D.txtOut.pk,Object.keys(D.txtOut.sent).length])));F.set('a1',{id:'a1',name:packs[0].name,parents:[inn],mimeType:'application/json',body:Buffer.from(JSON.stringify(ans))});await p.evaluate(()=>lxQuickTake());
const R=await p.evaluate(ks=>ks.map(k=>[D.words[k].mau,D.words[k].tr]),keys);assert(R.every(x=>x[0]===2),'denetlendi işareti: '+JSON.stringify(R.slice(0,2))+' '+await p.evaluate(()=>lxTxt.info()));assert.match(R[0][1],/ikinci anlam/,'eksik anlam eklendi');
G=await gaps();assert.equal(G.filter(x=>/^Anlam denetimi/.test(x[1])).length,25);assert(!G.some(x=>keys.includes(x[0])&&/^Anlam denetimi/.test(x[1])));
// v845: varsayılan sınır 6 paket
await p.evaluate(()=>{delete window.__lxAudP;for(let i=0;i<200;i++)D.words['en:alfa'+i]={...D.words['en:beta'],w:'alfa'+i,mau:undefined,ex:String(D.words['en:beta'].ex).replace('beta','alfa'+i)};DV++;return lxTxt.send(true)});const open6=await p.evaluate(()=>new Set(Object.values(D.txtOut.sent).filter(s=>s[3]).map(s=>s[2])).size);assert(open6>1&&open6<=14,'açık denetim paketi: '+open6);
assert.deepEqual(er,[]);console.log('PASS meaning-audit-v844');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
