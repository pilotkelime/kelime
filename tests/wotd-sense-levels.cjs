// Günün kelimesi (tek kart): çok anlamlı kelimede her anlamın seviyesi ayrı işaretlenir; anlam kartı ve kelime seviyesi buna uyar (gerçek kart: die Band, 3 anlam)
const {chromium}=require(process.env.PLAYWRIGHT_PATH);const S=require('./fixtures/wotd-band.json');(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
await p.evaluate(S=>{D.models=S.models;D.words=JSON.parse(JSON.stringify(S.words));revOne('de:band')},S);await p.waitForTimeout(500);
chk('ön yüzde panel yok',!(await p.$('#lxsl')));
await p.evaluate(()=>{rv.ans=true;revShow()});await p.waitForTimeout(500);
const rows=await p.$$eval('#lxsl .lxsl-r',x=>x.length);chk('3 anlam satırı',rows===3);
await p.click('#lxsl .lxsl-r:nth-child(3) button:nth-child(3)');await p.waitForTimeout(300);
await p.click('#lxsl .lxsl-r:nth-child(2) button:nth-child(4)');await p.waitForTimeout(300);
await p.click('#lxsl .lxsl-r:nth-child(4) button:nth-child(5)');await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const w=D.words['de:band'],c=k=>D.words[k]?[D.words[k].s,D.words[k].lv]:null;return{sl:w.sl,lv:w.lv,s:w.s,c1:c('de:band#1'),c2:c('de:band#2'),c3:c('de:band#3'),on:[...document.querySelectorAll('#lxsl .lxsl-r')].map(r=>r.querySelector('button.on')?.textContent)}});
console.log(JSON.stringify(r));
chk('anlam seviyeleri kaydedildi (4,3,✓)',r.sl[0]==4&&r.sl[1]==3&&r.sl[2]==5);
chk('kelime seviyesi en düşük anlam (3)',r.s==1&&r.lv==3);
chk('anlam kartları uydu',(!r.c1||r.c1[1]==4)&&(!r.c2||r.c2[1]==3)&&(!r.c3||r.c3[0]==2));
chk('düğmeler seçili gösteriliyor',r.on.join()==='4,3,✓');
chk('hata yok',!errs.filter(e=>!/serviceWorker/.test(e)).length);console.log(ok?'OK wotd-sense-levels':'FAIL');await b.close();process.exit(ok?0:1)})();
