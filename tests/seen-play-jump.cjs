// v684: "Buradan oynat" opens the lesson on the page that holds the sentence (also for sentences found in other lessons, which carry no page) and highlights it.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})).newPage();
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&typeof D!=='undefined');
const r=await p.evaluate(async()=>{D.lang='en';D.words={};D.courses=[{id:'c1',l:'en',n:'K'}];
 const fill=[];for(let i=0;i<120;i++)fill.push('This is filler sentence number '+i+' about nothing at all 🙂.');
 const target='The hospital food was bland 🍚 and had no salt.';
 const text=fill.slice(0,90).join('\n')+'\n'+target+'\n'+fill.slice(90).join('\n');
 D.texts=[{id:'t0',l:'en',c:'c1',n:'Other',t:'Something else here.'},{id:'t1',l:'en',c:'c1',n:'My Own Sentences Emojis 35',t:text,pg:0}];save();cur=0;tab='lesson';
 const h=seenHtml({seen:[]},null,'bland',null,'en');const d=document.createElement('div');d.innerHTML=h;document.body.append(d);
 const btn=d.querySelector('.seenplay');const out={btn:!!btn,html:/playFrom\('t1',null,null/.test(h)};if(!btn)return out;btn.click();d.remove();
 await new Promise(r=>setTimeout(r,900));
 const txt=document.querySelector('#txt');out.tab=tab;out.cur=cur;out.shown=!!txt&&txt.textContent.includes('bland');out.hit=!!document.querySelector('#txt .ss.lx-seenhit')&&document.querySelector('#txt .ss.lx-seenhit').textContent.includes('bland');out.pg=D.texts[1].pg;
 // sentence removed from the lesson, word still there -> jump to the word; nothing there -> stays, no crash
 out.posWord=lxSentPos({t:'Aaa bbb. Very bland soup. Ccc.'},'A sentence that is gone bland.','bland');out.posNone=lxSentPos({t:'Aaa bbb.'},'gone bland.','bland');
 out.posWs=lxSentPos({t:'X y.\nThe hospital  food\nwas bland.'},'The hospital food was bland.','bland');
 // saved entry with a stale page number still lands on the sentence
 D.texts[1].pg=0;D.texts[1].po=0;playFrom('t1',null,0,target,'bland');await new Promise(r=>setTimeout(r,700));out.shown2=document.querySelector('#txt').textContent.includes('bland');
 return out});
console.log(JSON.stringify(r));
assert(r.btn&&r.html&&r.tab==='lesson'&&r.cur===1&&r.shown&&r.hit&&r.pg>0,'jump to sentence page');assert(r.posWord===14&&r.posNone===-1&&r.posWs===5&&r.shown2,'fallbacks');console.log('OK');await b.close()})();
