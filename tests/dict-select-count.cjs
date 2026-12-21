// v736: dictionary — selection shows a round tick on each row's picture (no thick frame); the study button sits on the right, left of the A–Z rail;
// tapping its number lets the user choose how many words to study, which is remembered and used.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:412,height:860},deviceScaleFactor:2})).newPage();const errs=[];p.on('pageerror',e=>{if(!/serviceWorker/.test(String(e)))errs.push(String(e))});
await p.route(/translate|wiktionary|youtube|googleapis|ytimg|wikipedia|mymemory/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{const W=ms=>new Promise(r=>setTimeout(r,ms));D.lang='en';delete D.dictStudyN;for(let i=0;i<120;i++)D.words['en:word'+i]={w:'word'+i,l:'en',s:1,lv:1+i%4,tr:i%7?'anlam '+i:'uzun bir anlam satırı '+i+' ve devamı, ikinci satıra taşar belki',addAt:Date.now()-i*1000};save();tab='dict';draw();await W(900);
 const R=e=>{const q=e.getBoundingClientRect();return{t:Math.round(q.top),b:Math.round(q.bottom),l:Math.round(q.left),r:Math.round(q.right)}};const out={};
 const st=document.getElementById('dstudy'),bar=document.getElementById('azbar');out.st=R(st);out.bar=R(bar);out.n0=document.getElementById('dstudyn').textContent;
 document.getElementById('dstudyn').click();await W(250);out.pop=!!document.querySelector('#dsN .dsn-pop');out.opts=[...document.querySelectorAll('#dsN [data-n]')].map(b=>b.textContent.trim());out.tabStill=tab;
 document.querySelector('#dsN [data-n="50"]').click();await W(250);out.n1=document.getElementById('dstudyn').textContent;out.saved=D.dictStudyN;out.keys=dictStudyKeys().length;
 const rows=[...document.querySelectorAll('#dlist .drow')];dSelStart(rows[0].dataset.k);rows[1].click();await W(300);
 const tick=rw=>{const a=rw.getBoundingClientRect(),cs=getComputedStyle(rw,'::before'),th=rw.querySelector('img.th,.dimg').getBoundingClientRect();const x=a.left+parseFloat(cs.left),y=a.top+parseFloat(cs.top);return{on:rw.classList.contains('dsel-on'),outline:getComputedStyle(rw).outlineStyle==='none'?'0px':getComputedStyle(rw).outlineWidth,bg:cs.backgroundImage.slice(0,8),inThumbX:x>th.left&&x+26<=th.right+8,inThumbY:y>=th.top-8&&y<th.top+20}};
 out.t0=tick(rows[0]);out.t1=tick(rows[1]);out.t2=tick(rows[2]);out.tall=tick(rows.find(rw=>rw.getBoundingClientRect().height>rows[0].getBoundingClientRect().height+10)||rows[0]);
 out.barIcons=[...document.querySelectorAll('#dselbar button')].map(b=>b.textContent.trim()).join('|');dSelEnd();return out});
console.log(JSON.stringify(r),errs);
assert(r.st.r<r.bar.l&&r.st.r>r.bar.l-30,'study button on the right, just left of the rail '+JSON.stringify(r.st));assert.strictEqual(r.n0,'120');
assert(r.pop&&r.tabStill==='dict','tapping the number opens the picker, does not start studying');assert.deepStrictEqual(r.opts,['10','20','50','100','Tümü 120']);
assert.strictEqual(r.n1,'50');assert.strictEqual(r.saved,50);assert.strictEqual(r.keys,50);
for(const k of ['t0','t1','t2','tall']){assert(r[k].inThumbX&&r[k].inThumbY,k+' tick on the picture '+JSON.stringify(r[k]));assert.strictEqual(r[k].outline,'0px',k+' no thick frame')}
assert(r.t0.on&&r.t1.on&&!r.t2.on&&/url/.test(r.t0.bg)&&!/url/.test(r.t2.bg),'selected rows show a filled tick, others an empty circle');assert(!/[☑🟥🟨🟩🗑]/u.test(r.barIcons),'no emoji in the selection bar '+r.barIcons);
assert(!errs.length,errs.join());console.log('OK');
await p.evaluate(async()=>{const rows=[...document.querySelectorAll('#dlist .drow')];dSelStart(rows[0].dataset.k);rows[2].click()});await p.waitForTimeout(300);await p.screenshot({path:'/tmp/sel.png'});await b.close()})();
