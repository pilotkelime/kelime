// v828: tekrar aralıkları bütün dillerde ve destelerde aynı kuralla hesaplanır; günlük yeni kart sınırı dil başına ayrı ve eşit işler
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const o=await p.evaluate(()=>{const o={};const real=Date.now.bind(Date);let off=0;Date.now=()=>real()+off;window.revShow=()=>{};window.save=()=>{};conf();
 const first=(l,deck,e)=>{const k=l+':x',w={w:'x',l,s:1,deck};D.words[k]=w;rv={deck:'@L:'+l,k};let s=nextSc(sc(w),e,Date.now(),false),n=0;while(s.t!==2&&n++<5)s=nextSc(s,3,Date.now(),false);delete D.words[k];rv=null;return s.ivl};
 o.first=[['en','İngilizce Tümü'],['de','Almanca Tümü'],['de','Almanca::Alt'],['de',''],['ru','Rusça'],['ru','']].map(([l,d])=>[1,2,3,4].map(e=>first(l,d,e)).join());
 conf().fwDe=FW6.slice();o.own=first('de','Almanca Tümü',3);conf().fwDe=null;
 D.words={};D.revlog=[];D.day=null;for(const[l,dk]of[['en','İngilizce Tümü'],['de','Almanca Tümü'],['ru','']])for(let i=0;i<70;i++)D.words[l+':w'+i]={w:'w'+i,l,s:1,lv:1,tr:'a',deck:dk,note:{cid:1,mid:'m',f:['']}};
 const run=dk=>{let n=0,g=0;for(;;){DV++;const x=nextCard(dk);if(!x||g++>900)break;rv={deck:dk,k:x[0],ans:true};answer(3);n++;if(D.words[x[0]].sc.t!==2)off+=11*6e4}return n};
 o.days=[];for(let d=0;d<3;d++){o.days.push(['en','de','ru'].map(l=>{DV++;const k=counts('@L:'+l);return[k.n,k.l,k.r,run('@L:'+l)].join()}));const t=new Date(Date.now());t.setDate(t.getDate()+1);t.setHours(9,0,0,0);off=t.getTime()-real()}
 return o});
assert.equal(new Set(o.first).size,1,'her dilde aynı ilk aralık: '+o.first.join(' | '));assert.notEqual(String(o.own),o.first[0].split(',')[2],'elle verilen Almanca parametresi geçerli');
for(const d of o.days){assert.equal(new Set(d).size,1,'diller aynı sayar: '+d.join(' | '));assert.equal(d[0],'20,0,0,40')}
assert.deepEqual(er,[]);console.log('PASS fsrs-same-v828',o.first[0]);await b.close()})().catch(e=>{console.error(e);process.exit(1)});
