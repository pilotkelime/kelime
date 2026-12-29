// v1170 (A29; Pilot 29.12): derste elle seviye verilmiş ama hiç sorulmamış kart Lexi'de tekrar gibi öne geçmez, sıklık sırasında yeni kart olarak bekler; seviyesi kalır. Bütün dillerde aynı.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(e.message))er.push(e.message)});await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(()=>{const o={},G=864e5;D.words={};D.revlog=[];D.day=null;conf().senseCards=true;const ds=dayStart();const mk=(l,w,x={})=>D.words[l+':'+w]={w,l,s:1,lv:1,tr:'anlam',en:'x',ex:'A '+w+' b.',extr:'t',hint:'h',pos:'Noun',tags:'Siklik::1_Nadir',cfx:1,...x};
 for(const l of['en','de','ru']){const dk='@L:'+l,K=w=>l+':'+w,S=x=>({t:2,ivl:3,fac:2500,due:ds-G,reps:1,lapses:0,step:0,pos:1,stab:3,diff:5,lr:ds-4*G,...x});
  mk(l,'nadir');mk(l,'sik',{tags:'Siklik::3_Cok_sik'});mk(l,'sorulmus',{lv:2,sc:S()});D.revlog.push({t:1,k:K('sorulmus'),e:3});
  mk(l,'ankili',{lv:2,sc:S(),note:{cid:5}});mk(l,'eskiel',{lv:2,sc:S()});/* bayraksız eski kayıt */
  mk(l,'anlamli',{tr:'a / b',spl:2});D.revlog.push({t:1,k:K('anlamli'),e:3});D.words[K('anlamli')+'#1']={w:'anlamli',l,s:1,lv:2,tr:'a',en:'x',ex:'A',extr:'t',of:K('anlamli'),sn:1,sc:S(),cfx:1};
  setLevel(D.words[K('nadir')],2);D.words[K('nadir')].sc.due=ds-G;DV++;window.NPV=(window.NPV||0)+1;
  const c=counts(dk),cs=cards(dk),rev=cs.filter(x=>x[2].t===2&&revDue(x,dk,ds+G)&&!lxWait(x)).map(x=>x[0].slice(3)).sort(),q=newQueue(dk,cs).map(x=>x[0].slice(3)).filter(x=>!x.includes('#'));
  const lv0=D.words[K('nadir')].lv,so=[...lxStudyOrder(l).keys()].map(x=>x.slice(3));
  rv={deck:dk,k:K('nadir'),ans:true};const n0=counts(dk);const fin=revShow;revShow=()=>{};answer(3);revShow=fin;const w=D.words[K('nadir')];
  o[l]={r:c.r,rev,q,lv0,ilk:so[0],nl:D.day.nl[l],rl:D.day.rl[l]||0,sonra:[w.sc.t,w.sc.mn,w.lv>=2,lxWait([K('nadir'),w,w.sc]),newQueue(dk,cards(dk)).some(x=>x[0]===K('nadir'))],melt:lxMeltSets(l).all.map(x=>x.slice(3)).sort()};rv=null;
  setLevel(D.words[K('sik')],3);DV++;const n1=D.day.nl[l];lxStudyRes(K('sik'),3);o[l].cal=[D.day.nl[l]-n1,newQueue(dk,cards(dk)).some(x=>x[0]===K('sik'))]}
 return o});
for(const l of['en','de','ru']){const x=r[l],J=l+JSON.stringify(x);assert.deepEqual(x.rev,['ankili','anlamli#1','sorulmus'],J);assert.equal(x.r,3,J);assert.equal(x.q[0],'sik',J);assert(x.q.includes('nadir')&&x.q.includes('eskiel'),J);assert.equal(x.lv0,2,J);assert(!/nadir|eskiel/.test(x.ilk),J);assert.equal(x.nl,1,J);assert.equal(x.rl,0,J);assert.deepEqual(x.sonra,[2,undefined,true,false,false],J);assert(!x.melt.includes('eskiel')&&x.melt.includes('sorulmus'),J);assert.deepEqual(x.cal,[1,false],J)}
assert.deepEqual(er,[]);await b.close();console.log('PASS seviye-bekler-v1170')})().catch(e=>{console.error(String(e&&e.stack||e).slice(0,2000));process.exit(1)});
