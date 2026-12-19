// Kart çalışma ekranında sayfa ve kart overscroll-behavior-y:none (Android çek-yenile kapalı); ekrandan çıkınca geri gelir
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(900);let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
const ob=()=>p.evaluate(()=>getComputedStyle(document.documentElement).overscrollBehaviorY);
chk('ana sayfada çek-yenile açık',await ob()!=='none');
await p.evaluate(async()=>{const fr=document.createElement('iframe');fr.id='cf';fr.setAttribute('sandbox','allow-scripts');document.body.appendChild(fr);await showCard(fr,{w:'x',l:'en',s:1,tr:'t',ex:'A x.',extr:'B.'},false)});await p.waitForTimeout(800);
chk('kart ekranında kapalı',await ob()==='none');
const fr=p.frames().find(x=>x!==p.mainFrame());chk('kart içinde de kapalı',await fr.evaluate(()=>getComputedStyle(document.documentElement).overscrollBehaviorY)==='none');
await p.evaluate(()=>document.querySelector('#cf').remove());await p.waitForTimeout(200);chk('çıkınca geri açık',await ob()!=='none');
console.log(ok?'OK':'FAIL');await b.close();process.exit(ok?0:1)})();
