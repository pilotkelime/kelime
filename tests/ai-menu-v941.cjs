// v941: yapay zekâ menüsü — her satır kendi talimatıyla, seçili asistanda, TEK sayfa açar; bağlantı sınırı aşılmaz; tam metin panoda. 4 dil × (sayfa, cümle, kaydırma, video) × 2 asistan × 6 satır.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const S=process.env.SHOT;
const T={en:'The scale of the effort is huge, and scientists write a summary for journalists. ',de:'Die Größe des Aufwands ist enorm, und Forscher schreiben eine Zusammenfassung für Journalisten. ',ru:'Масштаб работы огромен, и учёные пишут краткое изложение для журналистов. ',el:'Η κλίμακα της προσπάθειας είναι τεράστια και οι επιστήμονες γράφουν μια περίληψη. '};
const NAME={en:'English',de:'German',ru:'Russian',el:'Greek'},KEY={talk:/conversation partner/,shadow:/shadowing session/,sum:/^Summarise the/,sumto:/^Summarise for me in Turkish what has happened so far/,gram:/^Teach me the grammar/,explain:/^Explain the/,quiz:/practice session/};
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});let n=0;
for(const [L,th,w] of [['en','light',412],['de','oled',360],['ru','dark',412],['el','ocean',360]]){
 const ctx=await b.newContext({viewport:{width:w,height:860},isMobile:true,hasTouch:true,serviceWorkers:'block'});await ctx.grantPermissions(['clipboard-read','clipboard-write'],{origin:'http://localhost:8123'});
 const hits=[];await ctx.route(/^https?:\/\/(?!localhost)/,r=>{const u=r.request().url();if(/^https:\/\/(chatgpt\.com|claude\.ai)\//.test(u)){hits.push(u);return r.fulfill({contentType:'text/html',body:'ok'})}return r.abort()});
 const p=await ctx.newPage(),E=[];p.on('pageerror',e=>E.push(e.message));await p.addInitScript(t=>localStorage.setItem('lexora-theme',t),th);await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
 for(const view of ['read','sent','scroll','video'])for(const prov of ['chatgpt','claude'])for(const k of Object.keys(KEY)){
  if(k!=='talk'&&k!=='sum'&&view!=='read')continue;
  await p.evaluate(([L,t,view,prov])=>{document.getElementById('sh2')?.remove();setAppLang(L);D.aiChat=prov;const ws=t.match(/[\p{L}]+/gu);D.words={};for(const w of ws.slice(0,9))D.words[L+':'+w.toLowerCase()]={w,l:L,s:1,lv:1,m:'anlam'};D.courses=[{id:'c',l:L,n:'Kurs'}];const txt=t.repeat(60);
   D.texts=[{id:'t0',l:L,c:'c',n:'Climate “headline” & more',t:txt,...(view==='video'?{yt:'https://www.youtube.com/watch?v=dQw4w9WgXcQ',cues:Array.from({length:60},(_,i)=>({a:i*4,b:i*4+4,t:t.trim()}))}:{})}];D.curCourse='c';cur=0;mode=view==='video'?'read':view;tab=view==='video'?'vlesson':'lesson';draw();claudeMenu()},[L,T[L],view,prov]);
  await p.waitForTimeout(420);// yeni açılan menüde ilk 250 ms dokunuş bilerek yutulur (yanlış dokunma koruması)
  if(S&&view==='read'&&k==='talk')await p.screenshot({path:`${S}/ai-${L}-${prov}.png`});
  const box=await p.evaluate(()=>{const m=document.querySelector('#sh2 .msh'),r=m.getBoundingClientRect();return{over:m.scrollWidth-m.clientWidth,l:r.left,r:r.right,h:r.height,rows:[...m.querySelectorAll('.clo[data-ai]')].map(b=>b.dataset.ai),noicon:[...m.querySelectorAll('.clo>span')].filter(s=>!s.querySelector('svg')).length}});
  assert(box.over<=1&&box.l>=0&&box.r<=w+1,'taşma '+L);assert.equal(box.noicon,0);assert.deepEqual(box.rows,Object.keys(KEY));
  hits.length=0;const pop=ctx.waitForEvent('page',{timeout:5000});await p.locator(`#sh2 [data-ai="${k}"]`).tap();const q=await pop;await q.waitForLoadState().catch(()=>{});await p.waitForTimeout(60);
  const id=[L,view,prov,k].join('/');assert.equal(hits.length,1,id+' tek sayfa: '+hits.length);assert(p.url().startsWith('http://localhost'),id+' uygulama yerinde kalmalı');
  const u=new URL(hits[0]);assert.equal(u.host,prov==='chatgpt'?'chatgpt.com':'claude.ai',id);const enc=hits[0].split('?q=')[1];assert(enc.length<=3500,id+' uzun '+enc.length);
  const txt=u.searchParams.get('q');assert(KEY[k].test(txt),id+' yanlış talimat');assert(txt.includes(NAME[L]),id);assert(/LESSON TEXT:\n.{60}/s.test(txt),id+' ders metni yok');assert(!/ChatGPT|Claude/.test(txt),id+' marka');
  await q.close();await p.bringToFront();const clip=await p.evaluate(()=>navigator.clipboard.readText());assert(KEY[k].test(clip)&&clip.length>=txt.length,id+' pano');n++}
 assert.deepEqual(E,[],L);await ctx.close()}
await b.close();console.log('ai-menu-v941 OK',n)})().catch(e=>{console.error(e);process.exit(1)});
