const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:400,height:850}})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{await fqLoad('en');
 D.lang='en';D.words={};D.conf=undefined;conf().nm1=1;conf().newMinLv=2;
 const mk=(w,o)=>{D.words['en:'+w]={w,s:1,lv:2,tr:'x',hint:'ipucu',ex:'örnek',...o}};
 // Anki'den gelen yeni kartlar (kendi sırası)
 mk('zeta',{note:{cid:1,f:[]},sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,step:0,pos:2}});
 mk('alpha',{note:{cid:2,f:[]},sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,step:0,pos:1}});
 // Lexora'da eklenenler
 mk('rare',{tags:'Siklik::1_Nadir'});mk('common',{tags:'Siklik::3_Cok_sik',cefr:'A1'});mk('mid',{tags:'Siklik::2_Orta'});mk('lvl1',{lv:1,tags:'Siklik::3_Cok_sik'});
 mk('give up',{tags:'Siklik::3_Cok_sik',pos:'Phrasal verb'});
 // sıklık listesinde olmayanlar: yıldızlı önce, sonra Anki sırası, en son yıldızsız yerel
 mk('qxown',{});mk('qxstar',{tags:'Siklik::3_Cok_sik'});
 for(const [w,pos] of [['qxzeta',2],['qxalpha',1]])mk(w,{note:{cid:9+pos,f:[]},sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,step:0,pos}});
 // vadesi gelmiş Anki tekrarı
 mk('review',{note:{cid:3,f:[]},sc:{t:2,due:dayStart()-86400000,ivl:5,fac:2500,reps:3,lapses:0,step:0}});
 DV++;_nq=null;const cs=cards('@L:en'),q=newQueue('@L:en',cs).map(x=>x[0].slice(3));
 const c=counts('@L:en');
 const R=w=>fqRank('en',D.words['en:'+w]);return{q,c,rank:Object.fromEntries(['common','mid','rare','alpha','zeta'].map(w=>[w,R(w)])),un:['qxown','qxstar','qxalpha','qxzeta'].map(R),pool:newPool(cs).length}});
console.log(JSON.stringify(r));
// v466/v570 (kılavuz A1): sıra kullanım sıklığıdır, Anki'den gelen kart öne geçmez. Listede olmayan kelime sona: önce yıldız, eşitse Anki kartı kendi sırasıyla. Öbek araya dağıtılır (v753), tek kelime bitince sona.
const ranked=['common','mid','rare','alpha','zeta'].sort((a,b)=>r.rank[a]-r.rank[b]);
const ok=Object.values(r.rank).every(x=>x>0)&&r.un.every(x=>!x)&&r.q.join()===[...ranked,'qxstar','qxalpha','qxzeta','qxown'].flatMap((x,i)=>i===6?['give up',x]:[x]).join()&&!r.q.includes('lvl1')&&r.c.r===1;
await p.evaluate(()=>{tab='rev';revLegacy()});await p.waitForTimeout(300);
const txt=await p.evaluate(()=>(document.querySelector('.rev-queue')||{}).textContent||'');
// v975: yazı gerçek sırayı anlatır ve kuyruğun gerçekten ilk 8 kelimesini gösterir
const ui=/Anki'den ilerlemeyi al/.test(txt)&&/kullanım sıklığına göre/.test(txt)&&!/önce Anki/.test(txt)&&txt.includes('Sıradaki yeni kelimeler: '+r.q.slice(0,8).join(' · '));if(!ui)console.log(txt);
console.log(ok&&ui?'PASS':'FAIL',ok,ui);await b.close();process.exit(ok&&ui?0:1)})();
