// v827: hiç sorulmamış kelime elle 2'ye çıkarılıp 1'e indirilince sıranın başına (yeniden öğrenme) geçmez, yeni kart olur ve önem sırasında bekler;
// gerçekten cevaplanmış kart 1'e indirilince eskisi gibi yeniden öğrenmeye girer; eski hatalı kayıtlar açılışta onarılır. Üç dilde aynı.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{const o={};D.words={};D.revlog=[];D.day=null;conf();const mk=(l,w,x={})=>D.words[l+':'+w]={w,l,s:1,lv:1,tr:'anlam',en:'x',ex:'A '+w+' b.',extr:'t',hint:'h',pos:'Noun',tags:'Siklik::2_Orta',cfx:1,...x};
 for(const l of['en','de','ru']){const dk='@L:'+l,k=l+':yeni';mk(l,'yeni');mk(l,'onemli',{tags:'Siklik::3_Cok_sik'});mk(l,'eski');DV++;
  lxRowLvSet(k,2);const a=[D.words[k].sc.t,D.words[k].sc.mn,D.words[k].lv];lxRowLvSet(k,1);DV++;const c=counts(dk),s=D.words[k].sc,first=(nextCard(dk)||[])[0],q=newQueue(dk,cards(dk)).map(x=>x[0].slice(3)).slice(0,2);
  // gerçekten cevaplanmış kart
  rv={deck:dk,k:l+':eski',ans:true};const w=D.words[l+':eski'];w.sc=nextSc(sc(w),4,Date.now(),true);D.revlog.push({t:1,k:l+':eski',e:4});syncLv(w);const e0=[w.sc.t,w.sc.mn];setLevel(w,1);DV++;rv=null;
  // eski sürümden kalan hatalı kayıt + gerçek unutma
  mk(l,'bozuk',{sc:{t:3,due:5,ivl:3,fac:2500,reps:1,lapses:0,step:0,pos:7,stab:3,diff:5,lr:5}});mk(l,'unutulan',{sc:{t:3,due:5,ivl:3,fac:2500,reps:4,lapses:1,step:0,pos:8}});
  o[l]={a,t:s.t,reps:s.reps,mn:s.mn,lv:D.words[k].lv,l:c.l,first,q,e0,e:w.sc.t}}
 o.fix=lxLrnRepair();o.after=['en','de','ru'].map(l=>[D.words[l+':bozuk'].sc.t,D.words[l+':bozuk'].sc.pos,D.words[l+':unutulan'].sc.t]);return o});
for(const l of['en','de','ru']){const x=r[l];assert.deepEqual(x.a,[2,1,2],l);assert.deepEqual([x.t,x.reps,x.mn,x.lv,x.l],[0,0,undefined,1,0],l+JSON.stringify(x));assert.deepEqual(x.q.slice().sort(),['eski','onemli'],'yeni kart sıranın başına geçmedi: '+x.q);assert.equal(x.q[0],'onemli');assert.equal(x.first,l+':onemli');assert.deepEqual(x.e0,[2,undefined]);assert.equal(x.e,3,'cevaplanmış kart yeniden öğrenmeye girer')}
assert.equal(r.fix,3);assert.deepEqual(r.after,[[0,7,3],[0,7,3],[0,7,3]]);
assert.deepEqual(er,[]);console.log('PASS level-new-v827');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
