const {chromium}=require(process.env.PLAYWRIGHT_PATH);(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/i.test(e.message))errs.push(e.message)});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(900);
const r=await p.evaluate(async()=>{D.courses=[{id:'c1',n:'Gen'}];D.texts=[];for(let i=1;i<=50;i++)D.texts.push({n:'Bölüm '+i,c:'c1',l:'en',t:'Hello world. Second sentence here.',so:i});save&&save();openL(46);await new Promise(r=>setTimeout(r,500));
 const hasBtn=!!document.querySelector('.vtop .vcourse');lessonJump();const rows=document.querySelectorAll('.lj-row').length;const on=document.querySelector('.lj-row.on .lj-t')?.textContent;
 document.querySelector('.lj-row[data-i="44"]').click();await new Promise(r=>setTimeout(r,600));return{hasBtn,rows,on,cur,sheetGone:!document.querySelector('#sh2')}});
console.log(JSON.stringify(r),errs.join('|'));
if(!r.hasBtn||r.rows!==50||r.on!=='Bölüm 47'||r.cur!==44||errs.length){console.log('FAIL');process.exit(1)}console.log('OK lesson-jump');await b.close()})();
