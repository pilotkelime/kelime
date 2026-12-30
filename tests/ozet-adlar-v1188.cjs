// v1188 (plan 6. adım): yapay zekâ menüsünde "Buraya kadar özetle" yalnız dersin başından okunan cümleye kadarki metni verir (cümle / sayfa / video, 3 dil);
// "Bu dersteki kelimelerin" > pembe bölümünde Hepsi / Adlar / Gereksiz? ayrımı, ortalı ve simetrik; toplu yok say görünen kadarını alır.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});let n=0;
for(const w of[360,412]){const p=await(await b.newContext({viewport:{width:w,height:840},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 for(const l of['en','de','ru'])for(const view of['sent','read','video']){
  const r=await p.evaluate(([l,view])=>{document.getElementById('sh2')?.remove();setAppLang(l);D.words={};const W={en:'Sentence',de:'Satz',ru:'Фраза'}[l];const S=Array.from({length:40},(_,i)=>`${W} number ${i+1} is here.`);D.courses=[{id:'c',l,n:'K'}];
   D.texts=[{id:'t',l,c:'c',n:'Story',t:S.join(' '),si:11,...(view==='video'?{yt:'https://www.youtube.com/watch?v=aaaaaaaaaaa',cues:S.map((t,i)=>({a:i*3,b:i*3+3,t}))}:{})}];D.curCourse='c';cur=0;mode=view==='video'?'read':view;tab=view==='video'?'vlesson':'lesson';draw();if(view==='video')vlIdx=11;
   claudeMenu();const rows=[...document.querySelectorAll('#sh2 .clo[data-ai]')].map(b=>b.dataset.ai),lab=document.querySelector('#sh2 [data-ai=sumto] b').textContent;document.getElementById('sh2').remove();
   const full=lxAiText('sumto',0),sum=lxAiText('sum',0);D.texts[0].t=D.texts[0].t.repeat(1);
   return{rows,lab,full,sum,pg:view==='read'?pagesOf(D.texts[0])[0][1]:0,len:S.join(' ').length}},[l,view]);
  const id=w+l+view;assert.deepEqual(r.rows,['talk','shadow','sum','sumto','gram','explain','quiz'],id);assert.equal(r.lab,'Buraya kadar özetle',id);
  assert(/^Summarise for me in Turkish what has happened so far/.test(r.full),id);assert(/Do not guess or reveal/.test(r.full),id);assert(!/My new words/.test(r.full),id);
  const body=r.full.split('LESSON TEXT:\n')[1];assert(body.startsWith(/^\S+/.exec(body)[0])&&/ number 1 is here\./.test(body),id+' baştan başlamalı');
  if(view!=='read'){assert(/ number 12 is here\.$/.test(body),id+' okunan cümlede bitmeli: '+body.slice(-40));assert(!/ number 13 /.test(body),id+' sonrası girmemeli');assert(/sentence 12 of 40/.test(r.full),id)}
  else assert(/page 1 of/.test(r.full)&&body.length<=r.pg+2,id);n++}
 // bağlantı sınırı: uzun derste baştan kısalır, okunan cümle kalır
 const lk=await p.evaluate(()=>{const S=Array.from({length:400},(_,i)=>`This is a long sentence with the number ${i+1} in it.`);D.texts=[{id:'t',l:'en',c:'c',n:'Long',t:S.join(' '),si:299}];cur=0;mode='sent';tab='lesson';draw();const u=lxAiText('sumto',LX_AI_MAX),e=encodeURIComponent(u).length;return{e,end:u.slice(-30),cut:u.includes('[…] '),has1:/number 1 in it/.test(u)}});
 assert(lk.e<=3500,'uzun '+lk.e);assert(/number 300 in it\.$/.test(lk.end),lk.end);assert(lk.cut&&!lk.has1,JSON.stringify(lk));
 // Adlar ayrımı
 for(const l of['en','de']){const N=['Johnny','Harry','Olivia'],H={en:'Hello there',de:'hallo dort'}[l];
  const o=await p.evaluate(async([l,N,H])=>{document.getElementById('sh2')?.remove();D.pn={};D.lang=l;const lines=[...N,...N].map(n=>n+': '+H+'! Zzzz.');D.courses=[{id:'c',l,n:'K'}];D.texts=[{id:'tn'+l,l,c:'c',n:'B',t:lines.join('\n')}];D.words={};cur=0;mode='read';tab='lesson';draw();
   window.lwFilter='pur';window.lwPurSub='all';lessonWordsPanel();const vis=()=>[...document.querySelectorAll('.lesson-words-list [data-k=pur]')].filter(b=>!b.hidden).map(b=>b.querySelector('b').textContent).sort();
   const sub=document.querySelector('.lw-sub'),bs=[...sub.querySelectorAll('button')].map(b=>{const r=b.getBoundingClientRect();return{t:b.textContent.trim(),w:Math.round(r.width),h:Math.round(r.height)}}),sr=sub.getBoundingClientRect(),sh=document.querySelector('.lesson-words-sheet').getBoundingClientRect();
   const o={all:vis(),bs,mid:Math.abs((sr.left+sr.right)/2-(sh.left+sh.right)/2),over:sub.scrollWidth-sub.clientWidth,bulk:document.querySelector('#lwBulk').textContent};
   document.querySelector('[data-ps=nm]').click();await new Promise(r=>setTimeout(r,60));o.nm=vis();o.bulkN=document.querySelector('#lwBulk').textContent;o.note=!!document.querySelector('.lw-subn');o.on=document.querySelector('[data-ps].on').dataset.ps;
   document.querySelector('[data-ps=use]').click();await new Promise(r=>setTimeout(r,60));o.use=vis();
   document.querySelector('[data-ps=nm]').click();await new Promise(r=>setTimeout(r,60));document.querySelector('#lwBulk').click();await new Promise(r=>setTimeout(r,300));o.s=N.map(n=>(D.words[l+':'+n.toLowerCase()]||{}).s);o.zz=(D.words[l+':zzzz']||{}).s;window.lwPurSub='all';return o},[l,N,H]);
  const id=w+l;assert.deepEqual(o.all,[...N,'Zzzz'].sort(),id+JSON.stringify(o));assert.deepEqual(o.nm,[...N].sort(),id);assert.deepEqual(o.use,['Zzzz'],id);assert.equal(o.on,'nm');assert(!o.note,'açıklama satırı kalktı (v1215)');
  assert.deepEqual(o.bs.map(b=>b.t),['Hepsi 4','Adlar 3','Gereksiz? 1'],id);assert(new Set(o.bs.map(b=>b.w)).size===1&&new Set(o.bs.map(b=>b.h)).size===1,id+' eş boy '+JSON.stringify(o.bs));assert(o.mid<=1.5&&o.over<=0,id+' ortalı');
  assert(/Bu 4 kelimenin/.test(o.bulk)&&/Bu 3 adın/.test(o.bulkN),id);assert.deepEqual(o.s,[3,3,3],id);assert.notEqual(o.zz,3,id+' gereksiz yok sayılmamalı');n++}
 assert.deepEqual(er,[],String(w));await p.context().close()}
await b.close();console.log('ozet-adlar-v1188 OK',n)})().catch(e=>{console.error(e);process.exit(1)});
