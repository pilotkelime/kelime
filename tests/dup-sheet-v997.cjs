// v997: (1) "yinelenen kelimeyi birleştir" önce kelimeleri gösterir; çakışmayanlar tek tuşla, kayıtları farklı olan "Bunu tut" ile birleşir; dokunulamayan grup sayılmaz.
// (2) "Anlamı eksik" süzgecindeki düğme kelimeleri hazırlama sırasına alır: topluca bilinen olan kelime de girer, seviyesi değişmez (kılavuz S8, K18).
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();let shot=0;
for(const [W,th] of [[412,'light'],[360,'dark']]){const p=await(await b.newContext({viewport:{width:W,height:860},serviceWorkers:'block',isMobile:true,hasTouch:true})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
 await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.dedupUI&&window.lxTrGapsQueue);
 await p.evaluate(th=>{document.documentElement.dataset.theme=th;D.lang='en';D.words={
  'en:calamari':{w:'calamari',l:'en',s:1,lv:2,tr:'kalamar'},'en:cala\u00ADmari':{w:'cala\u00ADmari',l:'en',s:1,lv:1},
  'en:diameter':{w:'diameter',l:'en',s:1,lv:1,tr:'çap',img:'a.png',imgs:['a.png']},'en:diameter.':{w:'diameter.',l:'en',s:1,lv:3,tr:'çap, genişlik',img:'b.png',imgs:['b.png']},
  'en:runs':{w:'runs',l:'en',s:1,lv:1,of:'en:run'},'en:run':{w:'run',l:'en',s:1,lv:1,tr:'koşmak'},'en:runs.':{w:'runs.',l:'en',s:1,lv:1,of:'en:run'},
  'en:astonishments':{w:'astonishments',l:'en',s:2},'en:help with':{w:'help with',l:'en',s:1,lv:1,addAt:Date.now()}};
  D.keyNorm=1;tab='dict';DV++;draw()},th);await p.waitForTimeout(900);
 const btn=p.locator('#dxtra button',{hasText:'yinelenen'});assert.match(await btn.textContent(),/2 yinelenen kelimeyi birleştir/,'dokunulamayan grup sayılmaz');
 await btn.tap();await p.waitForTimeout(250);
 let s=await p.evaluate(()=>{const m=document.querySelector('.msh.lx-dup'),r=m.getBoundingClientRect();return{t:m.textContent,g:m.querySelectorAll('.dupg').length,keep:m.querySelectorAll('.dupr button').length,go:m.querySelector('.dupgo')?.textContent,in:r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight+1,ov:document.documentElement.scrollWidth>innerWidth,n:Object.keys(D.words).length}});
 assert(s.g===2&&s.keep===2&&/1 kelimeyi birleştir/.test(s.go)&&/calamari/.test(s.t)&&/kalamar/.test(s.t)&&/diameter/.test(s.t)&&/resimli/.test(s.t)&&!/runs/.test(s.t)&&s.in&&!s.ov&&s.n===9,'pencere '+JSON.stringify(s));
 if(!shot++||W===360)await p.screenshot({path:`/home/claude/shots/dup-${W}.png`});
 await p.locator('.msh.lx-dup .dupgo').tap();await p.waitForTimeout(350);
 s=await p.evaluate(()=>({cal:D.words['en:calamari'],soft:Object.keys(D.words).some(k=>k.includes('\u00AD')),open:!!document.querySelector('.msh.lx-dup'),g:document.querySelectorAll('.msh.lx-dup .dupg').length,go:!!document.querySelector('.dupgo')}));
 assert(s.cal.tr==='kalamar'&&s.cal.lv===2&&!s.soft&&s.open&&s.g===1&&!s.go,'kendiliğinden birleşen '+JSON.stringify(s));
 await p.locator('.msh.lx-dup .dupr button').nth(1).tap();await p.waitForTimeout(1500);
 s=await p.evaluate(()=>({d:D.words['en:diameter'],dot:!!D.words['en:diameter.'],open:!!document.querySelector('.msh.lx-dup'),btn:[...document.querySelectorAll('#dxtra button')].some(b=>/yinelenen/.test(b.textContent)),runs:!!D.words['en:runs']&&!!D.words['en:runs.']&&!!D.words['en:run']}));
 assert(s.d&&s.d.w==='diameter'&&/genişlik/.test(s.d.tr)&&s.d.img==='b.png'&&/* v1136 (R36): öbür kaydın resmi başka cümlenin altına eklenmez */!s.d.imgs.includes('a.png')&&!s.dot&&!s.open&&!s.btn&&s.runs,'bunu tut '+JSON.stringify(s));
 // (2)
 await p.evaluate(()=>{window.__sent=[];lxSozluk.fill=async()=>false;lxTxt.send=async(a,b)=>{window.__sent.push([a,b]);return 1};dfo().chk='notr';DV++;draw()});await p.waitForTimeout(700);
 const q=p.locator('#dmisq button');assert.match(await q.textContent(),/2 kelimeyi tamamla/);assert.strictEqual(await p.evaluate(()=>lxFixRows('en').some(r=>r.key==='en:astonishments')),false,'S8: topluca bilinen sırada değil');
 await q.tap();await p.waitForTimeout(500);
 s=await p.evaluate(()=>({a:D.words['en:astonishments'],sent:window.__sent,rows:lxFixRows('en').map(r=>r.key).sort(),toast:document.querySelector('.toast,#toast')?.textContent||''}));
 assert(s.a.prep===1&&s.a.s==2&&JSON.stringify(s.sent)==='[[true,true]]'&&s.rows.includes('en:astonishments')&&s.rows.includes('en:help with'),'sıraya alma '+JSON.stringify(s));
 assert.deepStrictEqual(er,[]);console.log('ok',W,th,s.toast.slice(0,90));await p.context().close()}
await b.close();console.log('dup-sheet-v997 OK')})().catch(e=>{console.error(e);process.exit(1)});
