// v946: kayıtlı öbek çizgisiz, tek parça seviye zemini (docs/KILAVUZ.md O4)
// v393: EŞLİK TESTİ — her okuma yüzeyi x her dil için aynı süsler (öbek, kelime altı anlam) çalışmalı.
// Yeni bir okuma süsü eklendiğinde buraya da onun denetimi eklenir.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const FX={
 en:{t:'Victims are entitled to lifelong anonymity.',words:{'entitled':[2,'yetkili'],'lifelong':[2,'ömür boyu'],'entitled to':[1,'hakkı olmak']},ph:['entitled','to'],gl:'lifelong',glv:'ömür boyu'},
 de:{t:'Er hat Anspruch auf lebenslange Anonymität.',words:{'anspruch':[2,'talep'],'lebenslange':[2,'ömür boyu'],'anspruch auf':[1,'hakkı olmak']},ph:['Anspruch','auf'],gl:'lebenslange',glv:'ömür boyu'},
 ru:{t:'Он имеет право на пожизненную анонимность.',words:{'имеет':[2,'sahip'],'пожизненную':[2,'ömür boyu'],'имеет право':[1,'hakkı olmak']},ph:['имеет','право'],gl:'пожизненную',glv:'ömür boyu'}};
const SURF=['paged','scroll','sent','vscroll','vpage','vsent'];
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const bad=[];
for(const L of Object.keys(FX))for(const S of SURF){const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:420,height:850}})).newPage();const err=[];p.on('pageerror',e=>err.push(e.message));
 await p.route(/translate|wiktionary|youtube|googleapis/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 await p.evaluate(([L,S,F])=>{D.lang=L;D.vtr=true;D.readerPrefs={gloss:'learn'};for(const k in F.words){const[lv,tr]=F.words[k];D.words[L+':'+k]={w:k,l:L,s:1,lv,tr}}
  const cues=[{t:F.t,a:0,e:3,tr:'çeviri'},{t:F.t,a:3,e:6,tr:'çeviri'}];const vl=S[0]==='v';
  D.texts=[vl?{id:'x1',l:L,n:'T',t:F.t,au:'x',cues}:{id:'x1',l:L,n:'T',t:F.t,trs:null}];cur=0;
  if(vl){D.vlMode=S==='vscroll'?'scroll':S==='vpage'?'page':'sent';tab='vlesson'}else{tab='lesson';mode=S==='paged'?'read':S==='scroll'?'scroll':'sent'}draw()},[L,S,FX[L]]);
 await p.waitForTimeout(1100);
 const r=await p.evaluate(F=>{const W=[...document.querySelectorAll('#txt .w,#vls .w,#vpage .w,#vsent .w')];const by=t=>W.filter(e=>e.textContent===t);
  const g=by(F.gl)[0],ph=F.ph.map(t=>by(t)[0]);const cs=e=>e&&getComputedStyle(e);
  return{n:W.length,gl:g&&g.dataset.gl,glTxt:g&&g.textContent,ph:ph.map(e=>!!e&&e.classList.contains('ph')),phGl:ph.map(e=>!!e&&e.classList.contains('hasgl')),ov:ph.map(e=>e&&cs(e).overflow),bw:ph.map(e=>e&&cs(e).borderTopWidth),bg:ph.map(e=>e&&/^none(, none)*$/.test(cs(e).backgroundImage)&&cs(e).backgroundColor===cs(ph[0]).backgroundColor&&cs(e).backgroundColor!=='rgba(0, 0, 0, 0)')}},FX[L]);
 const ok=r.gl===FX[L].glv&&r.glTxt===FX[L].gl&&r.ph.every(Boolean)&&r.phGl.every(Boolean)&&r.ov.every(o=>o==='visible')&&r.bw.every(w=>w==='0px')&&r.bg.every(Boolean)&&!err.length;
 console.log((ok?'ok   ':'FAIL ')+L+' '+S+(ok?'':' '+JSON.stringify(r)+err.join('|')));if(!ok)bad.push(L+':'+S);await p.close()}
console.log(bad.length?'FAIL '+bad.join(','):'PASS');await b.close();process.exit(bad.length?1:0)})();
