// v392: sesli/videolu ders (Almanca vb.) görünümünde kelime altı anlam + akıcı ilerleme çizgisi
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let bad=[];
for(const M of['scroll','page','sent']){const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:400,height:850}})).newPage();let err=[];p.on('pageerror',e=>err.push(e.message));
await p.route(/translate|wiktionary|youtube|googleapis/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
await p.evaluate((M)=>{D.lang='de';D.vtr=true;D.readerPrefs={gloss:'learn'};D.vlMode=M;
 D.words['de:gesundheit']={w:'gesundheit',l:'de',s:1,lv:2,tr:'sağlık'};
 const cues=[['Die Gesundheit ist das wichtigste Gut.',0,3],['Ich gehe jeden Tag spazieren.',3,6],['Das Wetter ist heute sehr schön.',6,9]].map(([t,a,e])=>({t,a,e,tr:'çeviri'}));
 D.texts=[{id:'d1',l:'de',n:'Deutsch',t:cues.map(c=>c.t).join(' '),au:'x',cues}];cur=0;tab='vlesson';mode='read';draw()},M);
await p.waitForTimeout(1000);
const r=await p.evaluate(()=>{const e=document.querySelector('.w.hasgl');const x=D.texts[0];vlSmooth(0,1.5,x.cues);const w1=document.getElementById('vprog').style.width;vlSmooth(1,4.5,x.cues);const w2=document.getElementById('vprog').style.width;return{gl:e&&e.dataset.gl,tx:e&&e.textContent,w1,w2,n:document.querySelectorAll('.w.hasgl').length}});
const ok=r.gl==='sağlık'&&r.tx==='Gesundheit'&&Math.abs(parseFloat(r.w1)-16.67)<.5&&Math.abs(parseFloat(r.w2)-50)<.5&&!err.length;if(!ok)bad.push(M+JSON.stringify(r)+err.join('|'));console.log(M,JSON.stringify(r));await p.close()}
console.log(bad.length?'FAIL '+bad.join(';'):'PASS');await b.close();process.exit(bad.length?1:0)})();
