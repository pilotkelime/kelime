// v412: ÖZEL İSİM — "Rob" ad olarak tanınır (anlam yok, sarı değil, Tekrar'a girmez); küçük harfli "rob" fiil olarak kalır.
// Her okuma yüzeyi x her dil; kesin kurallar (konuşmacı etiketi, "I'm Rob"), elle işaret (D.pn) ve kart düğmeleri.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
const FX={
 en:{lines:['Rob: Hello I’m Rob.','Neil: Nice to meet you Rob, do not rob banks.','Rob: Let us start.'],name:'Rob',low:['rob',[1,'soymak']],ok:['start',[1,'başlamak']],okGl:'başlamak'},
 de:{lines:['Nico: Hallo, ich bin Nico.','Anna: Hallo Nico, ich bin Anna.','Nico: Ich habe Hunger.'],name:'Nico',low:['nico',[1,'nico']],ok:['hunger',[1,'açlık']],okGl:'açlık',okTxt:'Hunger'},
 ru:{lines:['Роб: Привет, я Роб.','Ник: Привет, Роб.','Роб: Начнём работу.'],name:'Роб',low:['роб',[1,'soymak']],ok:['работу',[1,'iş']],okGl:'iş'}
};
const SURF=['paged','scroll','sent','vscroll','vpage','vsent'];
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const bad=[];
const mk=async()=>{const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:420,height:850}})).newPage();p.__err=[];p.on('pageerror',e=>p.__err.push(e.message));await p.route(/translate|wiktionary|youtube|googleapis/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof lxPn==='function');return p};
// ---- A) birim kuralları ----
{const p=await mk();
 const r=await p.evaluate(()=>{D.words['en:rob']={w:'rob',s:1,lv:1,tr:'soymak'};D.words['en:sam']={w:'sam',s:1,lv:1,tr:'x'};D.words['en:remember']={w:'remember',s:1,lv:1,tr:'hatırlamak'};
  const lesson=(id,l,lines)=>({id,l,n:'T',t:lines.join('\n'),trs:null});
  const go=(x,t,l)=>{D.texts=[x];cur=0;const o={};const pp=t.split(/([\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*)/u);for(let i=1;i<pp.length;i+=2)o[pp[i]+'@'+i]=lxPn(pp[i],pp,i,l);return o};
  const out={};
  const L1=lesson('a','en',['Rob: Hello I’m Rob.','Neil: Hi Rob.','Rob: Let us start.']);
  out.speaker=go(L1,'Rob: Hello I’m Rob.','en');
  const L2=lesson('b','en',['Remember: do it now.','Question: why?']);
  out.single=go(L2,'Remember: do it now.','en');
  const L3=lesson('c','en',['Question: what is it?','Answer: a cat.','Question: why?','Answer: because.']);
  out.label=go(L3,'Question: what is it?','en');
  const L4=lesson('d','en',['We met in town.']);
  out.cue=go(L4,'My name is Sam and I like tea.','en');out.cue2=go(L4,'We called Sam yesterday because it was Late.','en');
  out.acr=go(L4,'The BBC said so.','en');
  D.texts=[L1];cur=0;const html=tokHtml('Rob: Hello I’m Rob.','en');out.html=html;D.texts=[L4];
  // D.pn elle işaret
  out.before=go(L4,'Tom came.','en');lxPnSet('en','Tom',1);out.after=go(L4,'Tom came.','en');
  lxPnSet('en','Rob',0);out.off=go(L1,'Rob: Hello I’m Rob.','en');lxPnSet('en','Rob',null);out.back=go(L1,'Rob: Hello I’m Rob.','en');
  // dersin kelimeler listesi
  D.words={};D.texts=[lesson('e','en',['Dana: Hi.','Bob: Hi Dana.','Dana: Bye.'])];cur=0;const rows=lessonBlueRows(D.texts[0]);out.rows=rows.filter(r=>r.t==='Dana').map(r=>!!r.pur);
  return out});
 console.log(JSON.stringify(r));
 assert(r.speaker['Rob@1']===true&&r.speaker['Rob@7']===true,'konuşmacı + I’m Rob: '+JSON.stringify(r.speaker));
 assert(r.single['Remember@1']===null,'tek etiket ad değil');assert(r.label['Question@1']===null,'Question: ad değil');
 assert(r.cue['Sam@7']===true,'name is Sam');
 assert(Object.keys(r.cue2).some(k=>k.startsWith('Sam')&&r.cue2[k]===true),'called Sam ad');assert(Object.keys(r.cue2).some(k=>k.startsWith('Late')&&r.cue2[k]!==true),'Late ad değil');
 assert(Object.values(r.acr).every(v=>v===null),'kısaltma');
 assert((r.html.match(/class="w s3 sa pn"/g)||[]).length===2&&!/class="w s1/.test(r.html),'iki Rob özel isim, sarı değil: '+r.html);
 assert(Object.values(r.before)[0]!==true&&Object.values(r.after)[0]===true,'elle işaret');
 assert(Object.values(r.off)[0]===false&&Object.values(r.back)[0]===true,'elle kapatma/geri alma');
 assert(r.rows.length===1&&r.rows[0]===true,'ders listesinde özel ad: '+JSON.stringify(r.rows));
 assert(!p.__err.length,p.__err.join('|'));await p.close()}
// ---- B) yüzey x dil ----
for(const L of Object.keys(FX))for(const S of SURF){const p=await mk();const F=FX[L];
 await p.evaluate(([L,S,F])=>{D.lang=L;D.vtr=true;D.readerPrefs={gloss:'learn'};D.words={};D.words[L+':'+F.low[0]]={w:F.low[0],l:L,s:1,lv:1,tr:F.low[1][1]};D.words[L+':'+F.ok[0]]={w:F.ok[0],l:L,s:1,lv:1,tr:F.ok[1][1]};
  const cues=F.lines.map((t,i)=>({t,a:i*3,e:i*3+3,tr:'çeviri'}));const vl=S[0]==='v',t=F.lines.join('\n');
  D.texts=[vl?{id:'x1',l:L,n:'T',t,au:'x',cues}:{id:'x1',l:L,n:'T',t,trs:null}];cur=0;
  if(vl){D.vlMode=S==='vscroll'?'scroll':S==='vpage'?'page':'sent';tab='vlesson'}else{tab='lesson';mode=S==='paged'?'read':S==='scroll'?'scroll':'sent'}draw()},[L,S,F]);
 await p.waitForTimeout(1100);
 const r=await p.evaluate(F=>{const W=[...document.querySelectorAll('#txt .w,#vls .w,#vpage .w,#vsent .w')];const nm=W.filter(e=>e.textContent===F.name),ok=W.filter(e=>e.textContent.toLowerCase()===F.ok[0]);
  return{n:W.length,nm:nm.length,pn:nm.every(e=>e.classList.contains('pn')&&e.classList.contains('s3')&&!e.classList.contains('hasgl')&&!e.dataset.gl),okN:ok.length,okGl:ok[0]&&ok[0].dataset.gl,okPn:ok[0]&&ok[0].classList.contains('pn'),inList:[...document.querySelectorAll('#vsent .vswr b')].some(e=>e.textContent===F.name)}},F);
 const ok=r.nm>0&&r.pn&&(!r.okN||r.okGl===F.okGl)&&!r.okPn&&!r.inList&&!p.__err.length;
 console.log((ok?'ok   ':'FAIL ')+L+' '+S+(ok?'':' '+JSON.stringify(r)+p.__err.join('|')));if(!ok)bad.push(L+':'+S);await p.close()}
// ---- C) kart: özel isim değil / özel isim yap ----
{const p=await mk(),full=async()=>{/* kelimeye dokununca önce balon açılır; tam kart 'Sözlük ›' ile */await p.waitForSelector('.lxpk [data-a="full"]',{timeout:4000});await p.evaluate(()=>document.querySelector('.lxpk [data-a="full"]').click())};
 await p.evaluate(()=>{D.words={'en:rob':{w:'rob',l:'en',s:1,lv:1,tr:'soymak'}};D.readerPrefs={gloss:'off'};const t='Rob: Hello I’m Rob.\nNeil: Hi Rob.\nRob: Hello Neil, I met Paris.';D.texts=[{id:'c1',l:'en',n:'T',t,trs:null}];cur=0;tab='lesson';mode='scroll';draw()});
 await p.waitForTimeout(500);
 await p.evaluate(()=>{[...document.querySelectorAll('#txt .w')].find(e=>e.textContent==='Rob').click()});await full();await p.waitForSelector('#unign',{timeout:4000});
 const t1=await p.evaluate(()=>document.querySelector('#unign').textContent);assert(/Özel isim değil/.test(t1),t1);
 await p.evaluate(()=>document.querySelector('#unign').click());await p.waitForTimeout(300);
 const r=await p.evaluate(()=>({pn:D.pn&&D.pn['en:Rob'],ws:D.words['en:rob'].s,cls:[...document.querySelectorAll('#txt .w')].filter(e=>e.textContent==='Rob').map(e=>e.className)}));
 assert(r.pn===0&&r.ws===1,JSON.stringify(r));assert(r.cls.every(c=>!/\bpn\b/.test(c)),JSON.stringify(r));
 await p.evaluate(()=>{[...document.querySelectorAll('#txt .w')].find(e=>e.textContent==='Paris').click()});await full();await p.waitForSelector('#pnb',{timeout:4000});
 await p.evaluate(()=>document.querySelector('#pnb').click());await p.waitForTimeout(300);
 const r2=await p.evaluate(()=>({pn:D.pn['en:Paris'],cls:[...document.querySelectorAll('#txt .w')].filter(e=>e.textContent==='Paris').map(e=>e.className)}));
 assert(r2.pn===1&&r2.cls.every(c=>/\bpn\b/.test(c)),JSON.stringify(r2));
 assert(!p.__err.length,p.__err.join('|'));console.log('ok   kart düğmeleri');await p.close()}
console.log(bad.length?'FAIL '+bad.join(','):'PASS');await b.close();process.exit(bad.length?1:0)})().catch(e=>{console.error(e);process.exit(1)});
