const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();
const errs=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const now=Date.now(),o={};D.lang='en';D.words={};conf().new.perDay=3;conf().rev.perDay=2;
 const mk=(n,o2)=>Object.assign({w:n,l:'en',s:1,lv:2,tr:'x',en:'y',hint:'h',ex:'e '+n,deck:'D',addAt:now,sc:{t:2,ivl:5,due:now+9e9,fac:2500,reps:2,lapses:0}},o2);
 // yeni kartlar
 for(let i=0;i<8;i++)D.words['en:n'+i]=mk('n'+i,{lv:1,sc:{t:0,due:0,ivl:0,fac:0,reps:0,lapses:0,step:0,pos:i}});
 // vadesi gelen 3, 2 gün sonraki 2, unutulan 1
 for(let i=0;i<3;i++)D.words['en:r'+i]=mk('r'+i,{sc:{t:2,ivl:5,due:now-1000,fac:2500,reps:2,lapses:0}});
 for(let i=0;i<2;i++)D.words['en:a'+i]=mk('a'+i,{sc:{t:2,ivl:5,due:dayStart()+2*DAY+5,fac:2500,reps:2,lapses:0}});
 D.words['en:f0']=mk('f0',{sc:{t:2,ivl:5,due:now+30*DAY,fac:2500,reps:2,lapses:1}});D.revlog=[{t:now-DAY,k:'en:f0',e:1,ty:2,ni:1}];
 // anlam kardeşleri
 D.words['en:bank']=mk('bank',{s:1,spl:2,sc:{t:2,ivl:5,due:now+9e9,fac:2500,reps:2,lapses:0}});
 for(const i of[1,2])D.words['en:bank#'+i]=mk('bank',{of:'en:bank',sn:i,sc:{t:2,ivl:5,due:now-1000-i,fac:2500,reps:2,lapses:0}});
 DV++;const K='@L:en',c0=counts(K);o.c0=[c0.n,c0.r];
 window._t=today();_t.xn={en:5};_t.xr={en:10};_t.ah={en:3};_t.fg={en:['en:f0']};DV++;const c1=counts(K);o.c1=[c1.n,c1.r];
 delete _t.xn;delete _t.xr;delete _t.ah;delete _t.fg;DV++;
 // kardeş gömme
 rv={deck:K,k:'en:bank#1',ans:true,shown:now,undo:null};answer(3);o.sib=D.words['en:bank#2'].bury===dayStart();revUndo();o.sibUndo=D.words['en:bank#2'].bury===undefined;
 // vade
 rv={deck:K,k:'en:r0',ans:true,shown:now,undo:null};revDueSheet();document.getElementById('pdue').value='4';revDueDo();o.due=Math.round((D.words['en:r0'].sc.due-dayStart())/DAY);
 // unut
 rv={deck:K,k:'en:r1',ans:true,shown:now,undo:null};revForgetDo();o.forget=D.words['en:r1'].sc.t===0&&D.words['en:r1'].lv===1;
 // sil
 rv={deck:K,k:'en:r2',ans:true,shown:now,undo:null};revDeleteDo();o.del=!D.words['en:r2'];
 // bilgi
 rv={deck:K,k:'en:f0',ans:true,shown:now,undo:null};revInfo();o.info=document.body.innerText.includes('Kart bilgisi')&&document.body.innerText.includes('Unutma');closeSheet();
 // deste ad
 D.words['en:n0'].deck='A::B';D.words['en:n1'].deck='A';adDeckRenameDo.call&&0;
 return o});
console.log(JSON.stringify(r));
assert.deepStrictEqual(r.c0,[3,2],'limitler');assert.ok(r.c1[0]===8&&r.c1[1]>=2,'limit artırma/ileri tekrar '+JSON.stringify(r.c1));
assert.ok(r.sib&&r.sibUndo,'kardeş gömme ve geri al');assert.ok(r.due===4,'vade '+r.due);assert.ok(r.forget&&r.del&&r.info,'unut/sil/bilgi');
const r2=await p.evaluate(()=>{const o={};
 // deste yeniden adlandır / sil
 window.adLS=window.adLS||{};document.body.insertAdjacentHTML('beforeend','<input id="pdn" value="Z">');adDeckRenameDo('en|A');o.ren=[D.words['en:n0'].deck,D.words['en:n1'].deck];
 document.getElementById('pdn').remove();adDeckDeleteDo('en|Z');o.del=[D.words['en:n0'].deck,D.words['en:n1'].deck];
 // bul-değiştir
 D.words['en:n2'].tr='kedi köpek';D.words['en:n3'].tr='kedi';document.body.insertAdjacentHTML('beforeend','<input id="pfind" value="kedi"><input id="prep" value="pisi"><div id="pmsg"></div><button id="pgo" hidden></button>');
 window.adLS=window.adLS;adFindReplDo(false);o.cnt=document.getElementById('pmsg').textContent;adFindReplDo(true);o.rep=[D.words['en:n2'].tr,D.words['en:n3'].tr];
 // klavye
 D.words={};const now=Date.now();D.words['en:k']={w:'k',l:'en',s:1,lv:2,tr:'x',hint:'h',ex:'e',deck:'D',addAt:now,sc:{t:2,ivl:5,due:now-1000,fac:2500,reps:2,lapses:0}};DV++;
 document.body.classList.add('reviewing');window._adIn=true;startRev(encodeURIComponent('@L:en'));return o});
await p.waitForTimeout(600);
assert.ok(r2.ren[0]==='Z::B'&&r2.ren[1]==='Z','yeniden adlandır '+r2.ren);assert.ok(r2.del.every(x=>x==='Kendi kelimelerim'),'deste sil '+r2.del);
assert.ok(/2 yerde, 2 kartta/.test(r2.cnt)&&r2.rep[0]==='pisi köpek'&&r2.rep[1]==='pisi','bul-değiştir '+JSON.stringify(r2));
await p.keyboard.press('Space');await p.waitForTimeout(300);const ans=await p.evaluate(()=>rv.ans);await p.keyboard.press('3');await p.waitForTimeout(500);
const after=await p.evaluate(()=>({reps:D.words['en:k'].sc.reps,ans:rv.ans}));
console.log(JSON.stringify({ans,after}));assert.ok(ans&&after.reps===3,'klavye kısayolu');
// beyaz tahta
await p.evaluate(()=>{D.words['en:k2']={w:'k2',l:'en',s:1,lv:2,tr:'x',hint:'h',ex:'e',deck:'D',addAt:Date.now(),sc:{t:2,ivl:5,due:Date.now()-1000,fac:2500,reps:2,lapses:0}};DV++;revShow();revBoard()});
const wb=await p.evaluate(()=>!!document.querySelector('#wb canvas'));assert.ok(wb,'beyaz tahta');
assert.ok(!errs.length,'sayfa hataları: '+errs.join('|'));
console.log('OK ankiplus');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
