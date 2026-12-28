// S11: metin paketlerinde dil payı en 45 / de 45 / ru 10; öncelik kümesi ve bir kart bile kaybolmaz; biten dilin payı ötekilere geçer.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME,args:['--no-sandbox']}:{args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof lxLangMix==='function');
const r=await p.evaluate(()=>{const mk=(l,n,s='')=>Array.from({length:n},(_,i)=>l+':'+s+i),c=a=>a.reduce((o,k)=>{const l=k.split(':')[0];o[l]=(o[l]||0)+1;return o},{});
 const all=[...mk('ru',300),...mk('de',300),...mk('en',300)],m=lxLangMix(all,k=>k),packs=[];for(let i=0;i<20;i++)packs.push(c(m.slice(i*10,i*10+10)));
 const cl=k=>/:p/.test(k)?'1':'0',pr=[...mk('en',10,'p'),...mk('en',100),...mk('de',100)],q=lxLangMix(pr,k=>k,cl);
 return{all:all.length,set:new Set(m).size,h:c(m.slice(0,200)),packs,ord:m.filter(k=>/^de/.test(k)).slice(0,5),first:q.slice(0,10),next:c(q.slice(10,20)),q20:c(q.slice(0,20)),only:lxLangMix(mk('ru',7),k=>k),noru:c(lxLangMix([...mk('en',50),...mk('de',50)],k=>k).slice(0,40)),el:lxLangMix([...mk('el',3),...mk('en',3)],k=>k).length,empty:lxLangMix([],k=>k)}});
assert.equal(r.set,r.all,'kart kaybolmaz');assert.deepEqual(r.h,{en:90,de:90,ru:20});
for(const x of r.packs)assert(x.en>=4&&x.en<=5&&x.de>=4&&x.de<=5&&x.ru===1,JSON.stringify(x));
assert.deepEqual(r.ord,['de:0','de:1','de:2','de:3','de:4'],'dil içindeki sıra korunur');
assert(r.first.every(k=>/^en:p/.test(k)),'öncelikli kartlar önce');assert.deepEqual(r.q20,{en:10,de:10},'öncelikli kümede öne geçen dil sonra dengelenir');
assert.equal(r.only.length,7);assert.deepEqual(r.noru,{en:20,de:20});assert.equal(r.el,6);assert.deepEqual(r.empty,[]);
// gerçek paket sırası: Drive taklidiyle ilk paket
const Fs=[];let id=0;await p.route(/googleapis\.com/,async t=>{const q=t.request(),H={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'},js=o=>t.fulfill({status:200,headers:H,contentType:'application/json',body:JSON.stringify(o)});if(q.method()==='OPTIONS')return t.fulfill({status:200,headers:H});
 if(/\/upload\//.test(q.url())){Fs.push(q.postDataBuffer().toString('utf8'));return js({id:'u'+(++id)})}if(q.method()==='POST')return js({id:'d'+(++id)});return js({files:[]})});
await p.evaluate(()=>{for(const[k,t]of[['lexora-gemouttok','FILE'],['lexora-gemtok','RO']])localStorage.setItem(k,JSON.stringify({tok:t,exp:Date.now()+36e5}));localStorage.setItem('lexora-gclient','x');localStorage.setItem('lexora-gsynclast',localStorage.getItem('lexora-gsynclast')||'1')/* v1159 */;localStorage.setItem('lexora-gemdrive-on','1');D.words={};D.gemDrive={seen:{},last:Date.now()};const add=(l,n)=>{D.words[l+':'+n]={w:n,l,s:1,lv:1,tr:'anlam',addAt:Date.now()};DV++};
 for(let i=0;i<30;i++)add('ru','слово'+'абвгдежзиклмнопрстуфхцчшщэюяёъ'[i]);const az='abcdefghijklmnopqrstuvwxyzäöüß';for(let i=0;i<30;i++)add('de','wort'+az[i]);for(let i=0;i<26;i++)add('en','word'+az[i]);go('bak')});
const n=await p.evaluate(()=>lxTxt.send(true)),pk=Fs.filter(x=>/"name":"metin-/.test(x));assert(n>=8,'paket '+n);
for(const x of pk.slice(0,5)){const ks=[...new Set([...x.matchAll(/"(en|de|ru):[^"#]+":\{/g)].map(m=>m[0]))],c=l=>ks.filter(k=>k.startsWith('"'+l)).length;assert(c('en')>=4&&c('de')>=4&&c('ru')===1,`paket: en ${c('en')} de ${c('de')} ru ${c('ru')}`)}
assert.deepEqual(er,[]);console.log('PASS dil-payi-v1007');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
