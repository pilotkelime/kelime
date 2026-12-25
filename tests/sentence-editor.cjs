// v395: kartın "Cümleyi düzenle" penceresi: cümleyi değiştirir, aynı hata derste başka yerdeyse tek onayla hepsini düzeltir; kart/okuyucu bozulmaz
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const bad=[];
for(const S of['paged','vsent']){const ctx=await b.newContext({serviceWorkers:'block',viewport:{width:400,height:850},hasTouch:true,isMobile:true});const p=await ctx.newPage();const err=[];p.on('pageerror',e=>err.push(e.message));
 await p.route(/translate|wiktionary|youtube|googleapis/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 await p.evaluate(S=>{D.lang='en';D.readerPrefs={gloss:'off'};const t='There wasthe high-profile case in France. It was big. Wasthe end near? Yes.';
  if(S==='paged'){D.texts=[{id:'r1',l:'en',n:'BBC',t,trs:null}];tab='lesson';mode='read'}else{const cues=[{t:'There wasthe high-profile case in France.',a:0,e:3},{t:'It was big.',a:3,e:6},{t:'Wasthe end near?',a:6,e:9}];D.texts=[{id:'r1',l:'en',n:'BBC',t:cues.map(c=>c.t).join(' '),au:'x',cues}];D.vlMode='sent';tab='vlesson';mode='read'}cur=0;draw()},S);
 await p.waitForTimeout(800);
 await p.evaluate(()=>{[...document.querySelectorAll('#txt .w,#vsent .w')].find(e=>e.textContent==='wasthe').click()});await p.waitForSelector('#lxpk .lxpk-dict');await p.waitForTimeout(400);/* v821: pencere açıldıktan sonraki ilk 250 ms'de dokunuş sayılmaz */await p.tap('#lxpk .lxpk-dict');/* v682: ilk dokunuş küçük pencere, kart 'Sözlük ›' ile */await p.waitForSelector('#sh .lqw');await p.waitForTimeout(400);
 await p.tap('#typol');await p.waitForSelector('#lxedt',{timeout:3000});
 const init=await p.evaluate(()=>({v:document.querySelector('#lxedt').value,shClosed:!document.querySelector('#sh .lqw')}));
 await p.fill('#lxedt','There was the high-profile case in France.');await p.waitForTimeout(150);
 const chk=await p.evaluate(()=>({vis:!document.querySelector('#lxedl').hidden,txt:document.querySelector('#lxedn').textContent}));
 await p.tap('#lxeds');await p.waitForTimeout(700);
 const r=await p.evaluate(()=>({t:D.texts[0].t,cues:(D.texts[0].cues||[]).map(c=>c.t),ed:!!document.getElementById('lxed'),tab,body:document.body.innerText.slice(0,400)}));
 const ok=/^There wasthe high-profile case in France\.$/.test(init.v)&&init.shClosed&&chk.vis&&/1 yerde daha: wasthe → was the/.test(chk.txt)&&r.t.startsWith('There was the high-profile case in France. It was big. Was the end near?')&&!r.ed&&!err.length&&(S==='paged'||r.cues[2]==='Was the end near?');
 console.log(S,ok?'ok':'FAIL '+JSON.stringify({init,chk,r,err}));if(!ok)bad.push(S);await ctx.close()}
console.log(bad.length?'FAIL '+bad:'PASS');await b.close();process.exit(bad.length?1:0)})();
