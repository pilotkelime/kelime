const {chromium}=require(process.env.PLAYWRIGHT_PATH),assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{D.texts=[1,2,3,4].map(n=>({id:'t'+n,n:'Ders '+n,t:'Das ist ein Test. '+n,l:'de',c:'c1',done:n<3}));D.courses=[{id:'c1',n:'Kurs',l:'de'}];D.curCourse='c1';D.last='t3';D.libEdit=false;tab='course';draw();const d=[...document.querySelectorAll('details.dnl')].map(x=>({t:x.querySelector('summary').textContent.trim(),open:x.open,rows:x.querySelectorAll('.lrow2').length}));return d});
console.log(JSON.stringify(r));assert.ok(r.find(x=>/Biten/.test(x.t)&&x.open&&x.rows===2));assert.ok(r.find(x=>/Tüm dersler/.test(x.t)&&x.rows===4));assert.deepEqual(errs.filter(e=>!/serviceWorker/.test(e)),[]);console.log('OK course-all');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
