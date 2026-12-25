// ChatGPT Android'de PAYLAŞ ile açılır: art arda iki farklı derste her seferinde O dersin metni gider; menü açıkken ders listesi kaysa da ders karışmaz. Paylaşım bozuksa bağlantı açılır, vazgeçilirse hiçbir şey açılmaz.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const S=process.env.SHOT;
const KEY={talk:/conversation partner/,shadow:/shadowing session/,sum:/^Summarise/,gram:/^Teach me the grammar/,explain:/^Explain the/,quiz:/practice session/};
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});let n=0;
for(const [L,th] of [['en','light'],['de','oled'],['ru','dark'],['el','ocean']]){
 const ctx=await b.newContext({viewport:{width:412,height:891},isMobile:true,hasTouch:true,serviceWorkers:'block',userAgent:'Mozilla/5.0 (Linux; Android 16; SM-S948B) AppleWebKit/537.36 Chrome/143.0 Mobile Safari/537.36'});
 let links=0;await ctx.route(/^https?:\/\/(?!localhost)/,r=>{if(/chatgpt\.com|claude\.ai/.test(r.request().url())){links++;return r.fulfill({contentType:'text/html',body:'ok'})}return r.abort()});
 const p=await ctx.newPage(),E=[];p.on('pageerror',e=>E.push(e.message));await p.addInitScript(t=>{localStorage.setItem('lexora-theme',t);window.S0=[];window.SM='ok';navigator.share=d=>{S0.push({t:d.text,act:navigator.userActivation.isActive});return SM==='ok'?Promise.resolve():Promise.reject(new DOMException('x',SM))}},th);
 await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
 const open=(i,view)=>p.evaluate(([L,i,view])=>{document.getElementById('sh2')?.remove();setAppLang(L);D.aiChat='chatgpt';D.words={};D.courses=[{id:'c',l:L,n:'K'}];D.texts=[0,1,2].map(j=>{const s=`Lesson${j} marker sentence number one here. `;return{id:'t'+j,l:L,c:'c',n:'Ders'+j,t:s.repeat(120),...(view==='video'?{yt:'https://www.youtube.com/watch?v=dQw4w9WgXcQ',cues:Array.from({length:60},(_,q)=>({a:q*4,b:q*4+4,t:s.trim()}))}:{})}});D.curCourse='c';cur=i;mode=view==='video'?'read':view;tab=view==='video'?'vlesson':'lesson';draw();claudeMenu()},[L,i,view]);
 const go=async k=>{await p.waitForTimeout(420);const m=await p.evaluate(()=>S0.length);await p.locator(`#sh2 [data-ai="${k}"]`).tap();await p.waitForTimeout(80);return p.evaluate(m=>S0.slice(m),m)};
 for(const view of ['read','sent','scroll','video'])for(const [i,k] of [[1,'talk'],[2,'talk'],...(view==='read'?Object.keys(KEY).map(k=>[1,k]):[])]){await open(i,view);if(S&&view==='read'&&i===1&&k==='talk')await p.screenshot({path:`${S}/share-${L}.png`});const r=await go(k);assert.equal(r.length,1);assert(r[0].act);assert(KEY[k].test(r[0].t),k);assert(r[0].t.includes(`"Ders${i}"`)&&r[0].t.includes(`Lesson${i} marker`),view);assert(![0,1,2].some(j=>j!==i&&r[0].t.includes('Lesson'+j)),'başka ders karıştı');n++}
 assert.equal(links,0,'paylaşırken bağlantı açılmamalı');
 // menü açıkken eşitleme öndeki dersi silerse
 await open(1,'read');await p.evaluate(()=>{D.texts=D.texts.filter(t=>t.id!=='t0')});let r=await go('talk');assert(r[0].t.includes('"Ders1"')&&!r[0].t.includes('Lesson2'),'ders kaydı');
 await p.evaluate(()=>{SM='AbortError'});await open(1,'read');await go('talk');await p.waitForTimeout(200);assert.equal(links,0,'vazgeçince açılmamalı');
 await p.evaluate(()=>{SM='NotAllowedError'});await open(1,'read');await go('talk');await p.waitForTimeout(500);assert.equal(links,1,'yedek bağlantı');
 assert.deepEqual(E,[]);await ctx.close()}
await b.close();console.log('ai-share OK',n)})().catch(e=>{console.error(e);process.exit(1)});
