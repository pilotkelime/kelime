// Ders menüsü: "Dersin kursuna git" ve "Kursun biten dersleri"
const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(900);let ok=true;const chk=(n,c)=>{console.log(c?'ok ':'FAIL',n);ok=ok&&!!c};
await p.evaluate(()=>{D.courses=[{id:'c1',l:'de',n:'Test Kursu',at:1}];D.texts=[1,2,3].map(n=>({id:'t'+n,l:'de',c:'c1',n:'Ders '+n,t:'Hallo Welt. Das ist ein Test.',done:n<3,at:n}));D.curCourse=null;tab='lib';lessonMenu(2);});
chk('menüde iki yeni düğme',await p.evaluate(()=>/Dersin kursuna git/.test(document.querySelector('#sh2').textContent)&&/Kursun biten dersleri/.test(document.querySelector('#sh2').textContent)));
await p.evaluate(()=>{document.querySelector('#sh2').remove();lessonCourseGo(2,0)});await p.waitForTimeout(300);
chk('kurs ekranı açıldı',await p.evaluate(()=>tab==='course'&&D.curCourse==='c1'));
await p.evaluate(()=>{tab='lib';lessonCourseGo(2,1)});await p.waitForTimeout(400);
chk('biten dersler açık',await p.evaluate(()=>{const d=[...document.querySelectorAll('details.dnl')].find(x=>/Biten dersler/.test(x.textContent));return !!d&&d.open}));
chk('hata yok',!errs.length);console.log(errs.join('|'));console.log(ok?'OK':'FAIL');await b.close();process.exit(ok?0:1)})();
