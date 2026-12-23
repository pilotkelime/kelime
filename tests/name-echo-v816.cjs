// v816: çeviri servisi büyük harfli kelimeyi aynen geri verirse (Rinaldi) özel ad sayılır; ortak kelimeler (film, Podcast) sayılmaz
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:412,height:838},hasTouch:true,serviceWorkers:'block'}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));let calls=0,down=false;
const DIC={homemaker:['ev kadını',1],film:['film',1],podcast:['podcast',0],garden:['bahçe',1],garten:['bahçe',1],hilft:['yardım eder',1],сад:['bahçe',1],'маре':['Mare',0],'усталые':['Yorgun',0]};
await p.route(/^https?:\/\/(?!localhost)/,r=>{const u=new URL(r.request().url());if(down||!/translate\.googleapis/.test(u.host))return r.abort();const q=u.searchParams.get('q');calls++;const d=DIC[q.toLowerCase()];const RU={'Ринальди':'Rinaldi'};const main=d?d[0]:RU[q]||(/rinaldi|castell|valli/i.test(q)?q:'anlam');return r.fulfill({json:[[[main,q]],d&&d[1]?[['noun',[main,main+'lar']]]:null,u.searchParams.get('sl')]})});
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const T={en:['Rinaldi was a homemaker. Film night. She had a garden.',['Rinaldi'],['Film','homemaker','garden']],de:['Rinaldi hilft. Der Podcast über den Garten.',['Rinaldi'],['Podcast','Garten']],ru:['Ринальди мама. Усталые люди. Сад.',['Ринальди'],['Усталые','Сад']]};
for(const l in T){const [t,N,C]=T[l];await p.evaluate(([l,t])=>{D.lang=l;D.words={};D.courses=[{id:'c'+l,l,n:'K'}];D.texts=[{id:'t'+l,l,c:'c'+l,n:'S',t,si:0}];cur=0;mode='sent';tab='lesson';draw()},[l,t]);await p.waitForTimeout(700);
 const pur=()=>p.evaluate(()=>[...document.querySelectorAll('#p .vspk .vswr')].map(r=>r.dataset.t));assert.deepEqual(await pur(),N,l+' cümle modu');
 const rows=()=>p.evaluate(()=>{const o={blue:[],pur:[]};lessonBlueRows(D.texts[0]).forEach(r=>o[r.pur?'pur':'blue'].push(r.t));return o});
 await p.evaluate(()=>{window.lwFilter='blue';lessonWordsPanel()});await p.waitForTimeout(900);let r=await rows();assert.deepEqual(r.pur,N,l+' '+JSON.stringify(r));C.forEach(w=>assert(r.blue.includes(w),l+' '+w));
 assert(await p.evaluate(n=>/Özel ad.*\s1/.test(document.querySelector('[data-f="pur"]').textContent)&&![...document.querySelectorAll('.lw-blue')].some(b=>b.querySelector('b').textContent===n),N[0]),'liste kendiliğinden yenilendi');
 // Mavi yap: kalıcı olarak kelime sayılır
 await p.click('[data-f="pur"]');await p.click('.lw-un');r=await rows();assert(r.blue.includes(N[0])&&!r.pur.length,'mavi yap');await p.evaluate(()=>{D.words={};DV++;document.getElementById('sh2').remove()})}
// listeye dokunulduysa satır yer değiştirmez, yalnız işaretlenir
await p.evaluate(()=>{LX_ECHO={};D.lang='en';D.texts=[{id:'q',l:'en',c:'cen',n:'S',t:'Castelluccio sang. Garden.',si:0}];mode='read';tab='lib';window.lwFilter='blue';lessonWordsPanel();document.querySelector('.lesson-words-sheet').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))});await p.waitForTimeout(600);
assert.deepEqual(await p.evaluate(()=>[...document.querySelectorAll('.lw-blue')].map(b=>b.querySelector('b').textContent+b.querySelector('.lvc').textContent)),['Castelluccioad?','sangyeni','Gardenyeni']);
// internet yokken hiçbir şey ad sayılmaz
down=true;assert.equal(await p.evaluate(async()=>{LX_ECHO={};await toTr('Valli','en').catch(()=>{});return lxEcho('en','Valli')}),false);
assert.deepEqual(er,[]);console.log('PASS name-echo-v816');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
