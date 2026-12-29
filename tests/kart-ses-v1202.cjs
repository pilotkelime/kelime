// v1202 (L51): Playlist'te sabit "Sesli tekrar" listesi: zamanı gelen kartlar telefonun sesiyle okunur (kelime · bekleme · Türkçe anlam · örnek cümle)
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const fs=require('fs');fs.mkdirSync('/tmp/t',{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const vw of [360,412]){
const p=await (await b.newContext({viewport:{width:vw,height:844},serviceWorkers:'block'})).newPage();const er=[];p.on('pageerror',e=>er.push(e.message));
await p.addInitScript(()=>{window.__say=[];const SS={speaking:false,pending:false,cancel(){SS.q=null},resume(){},pause(){},getVoices:()=>[],speak(u){window.__say.push({t:u.text,l:u.lang});SS.q=u;setTimeout(()=>{if(SS.q===u&&u.onend)u.onend()},15)}};Object.defineProperty(window,'speechSynthesis',{value:SS,configurable:true});window.SpeechSynthesisUtterance=function(t){this.text=t}});
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1200);
const W=ms=>p.waitForTimeout(ms);
for(const lang of ['en','de']){
 const r=await p.evaluate(lang=>{const now=Date.now(),day=864e5;D.lang=lang;D.playlists={};D.courses=[{id:'c'+lang,l:lang,n:'Kurs'}];D.texts=[{id:lang+'0',l:lang,c:'c'+lang,n:'Ders 0',t:'hello world hello world hello world hello world hello',yt:'https://youtu.be/aaaaaaaaaaa'}];
  const mk=(w,tr,ex,sc,add)=>{D.words[lang+':'+w]={w,l:lang,s:1,lv:2,tr,ex,sc,addAt:add||now}};
  for(const k of Object.keys(D.words))if(k.startsWith(lang+':'))delete D.words[k];
  mk('late','geç','I was late again.',{t:2,due:now+30*day,ivl:30,fac:2500,reps:5,lapses:0},now-5000);
  mk('decide','karar vermek','We must decide today. Then we go.',{t:2,due:now-2*day,ivl:3,fac:2500,reps:4,lapses:1},now-9000);
  mk('borrow','ödünç almak','Can I borrow your pen?',{t:1,due:now-60000,ivl:0,fac:2500,reps:1,lapses:0,step:0},now-8000);
  mk('weak','zayıf','',{t:2,due:now+40*day,ivl:40,fac:2500,reps:6,lapses:3},now-7000);
  save();const before=JSON.stringify(Object.values(D.words).filter(w=>w.l===lang).map(w=>w.sc));
  plCfg();const it=lxKt.fresh(lang);tab='lib';libSet('playlist');return{before,cards:it.cards.map(c=>c.w),tabs:[...document.querySelectorAll('.pl-tabs button')].map(e=>e.textContent.trim())}},lang);
 assert.deepStrictEqual(r.cards.slice(0,2),['borrow','decide'],'learning first, then due review: '+r.cards);
 assert(r.cards.includes('weak')&&r.cards.indexOf('weak')>1,'weak card fills a short list: '+r.cards);
 assert(r.tabs.includes('Sesli tekrar'),'fixed tab: '+r.tabs);
 await p.evaluate(()=>plUse('kt'));await W(300);
 let v=await p.evaluate(()=>{const h=document.querySelector('.plhero'),hr=h.getBoundingClientRect();return{hero:h.querySelector('.plhi span').textContent,kind:[...document.querySelectorAll('#pllist .plk')].map(e=>e.textContent),more:document.querySelectorAll('#pllist .plbtns button').length,add:!!document.querySelector('.plpickrow'),note:(document.querySelector('.plhn')||{}).textContent||'',over:document.documentElement.scrollWidth-innerWidth,hl:hr.left,hr:innerWidth-hr.right,tab:[...document.querySelectorAll('.pl-tabs button')].find(e=>/Sesli/.test(e.textContent)).textContent}});
 assert(/^\d+ kart · bakmadan dinle$/.test(v.hero),v.hero);assert.deepStrictEqual(v.kind,['Kart']);assert.strictEqual(v.more,0,'no row menu');assert(!v.add,'no course add on fixed list');
 assert(/seviyesini ve tekrar zamanını değiştirmez/.test(v.note));assert(v.over<=0,'no sideways scroll');assert(Math.abs(v.hl-v.hr)<=1,'hero centred');assert.strictEqual(v.tab.trim(),'Sesli tekrar','no count on fixed tab');
 await p.evaluate(()=>{window.__say.length=0;plPlay(0)});await W(400);
 await p.waitForFunction(()=>window.__say.length>=5,null,{timeout:8000});
 let s=await p.evaluate(()=>window.__say.slice(0,5));
 assert.strictEqual(s[0].t,'borrow');assert(s[0].l.startsWith(lang),'word in lesson language '+s[0].l);
 assert.strictEqual(s[1].t,'ödünç almak');assert(/^tr/i.test(s[1].l),'meaning in Turkish '+s[1].l);
 assert.strictEqual(s[2].t,'Can I borrow your pen?');assert.strictEqual(s[3].t,'decide');assert.strictEqual(s[4].t,'karar vermek');
 const ui=await p.evaluate(()=>({bg:(document.querySelector('#plbg')||{}).textContent||'',ct:(document.querySelector('#plcurt')||{}).textContent,dt:(document.querySelector('#pldurt')||{}).textContent}));
 assert(/Telefonun sesiyle okunur/.test(ui.bg),ui.bg);assert(/^\d+ kart$/.test(ui.dt),JSON.stringify(ui));
 // duraklat, sonra devam: aynı kart baştan
 await p.evaluate(()=>plToggle());await W(100);const n0=await p.evaluate(()=>window.__say.length);await W(500);assert.strictEqual(await p.evaluate(()=>window.__say.length),n0,'paused');
 await p.evaluate(()=>plToggle());await W(150);assert(await p.evaluate(n=>window.__say.length>n,n0),'resumed');
 // ileri: sonraki kart
 await p.evaluate(()=>{window.__say.length=0;plSkip(5)});await W(120);const sk=await p.evaluate(()=>window.__say[0]&&window.__say[0].t);assert(['decide','weak','late','borrow'].includes(sk),'skip '+sk);
 await p.evaluate(()=>plStop());await W(100);
 // seviye ve zamanlama değişmedi
 const after=await p.evaluate(lang=>JSON.stringify(Object.values(D.words).filter(w=>w.l===lang).map(w=>w.sc)),lang);assert.strictEqual(after,r.before,'scheduling untouched');
 // sabit liste açıkken eklenen ders ilk listeye gider; sabit listenin adı değişmez, silinmez
 const z=await p.evaluate(()=>{plToggleLesson(0);plRename();plClear();plDelete();const c=plCfg();return{fix:c.lists.find(x=>x.id==='kt').ids,first:c.lists[0].ids,on:c.on,n:c.lists.length}});
 assert.deepStrictEqual(z.fix,['kt-'+lang]);assert(z.first.includes(lang+'0'),'lesson went to first list');assert.strictEqual(z.on,'kt');
 await p.evaluate(()=>plUse('a'));await W(200);
 const pick=await p.evaluate(()=>{plPick([D.texts[0].id]);const r=[...document.querySelectorAll('#plPickL button')].map(e=>e.textContent);document.getElementById('sh2').remove();return r});assert(!pick.some(x=>/Sesli/.test(x)),'not offered as target '+pick);
 if(vw===360){await p.evaluate(()=>plUse('kt'));await W(200);await p.screenshot({path:`/tmp/t/kt-${lang}.png`});}
}
assert.deepStrictEqual(er.filter(e=>!/YT|youtube/i.test(e)),[]);
console.log('kart-ses-v1202 ok',vw)}
await b.close()})().catch(e=>{console.error(e);process.exit(1)});
