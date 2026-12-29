// v1192 (plan 7. adım, Pilot 29.12 "Almancada yanlış say"): yazarak cevapta yalnız büyük-küçük harf farkı: her dilde doğru + not; Almancada büyük harfli kelimede (isim) yanlış + not.
// Yaz, Dikte, Boşluk (yazarak), Öğren (yazma), Test aynı kural; en, de, ru; 360 ve 412 px.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});let n=0;
for(const vw of[360,412])for(const l of['en','de','ru']){const p=await(await b.newContext({viewport:{width:vw,height:836},isMobile:true,hasTouch:true,serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const r=await p.evaluate(async l=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),$=s=>document.querySelector(s),o={};speak=()=>{};setAppLang(l);
  const W={en:[['London','Londra'],['house','ev']],de:[['Haus','ev'],['gehen','gitmek']],ru:[['Москва','Moskova'],['дом','ev']]}[l];
  const go=m=>{D.words={};W.forEach(([t,tr],i)=>D.words[l+':'+t.toLowerCase()]={w:t,l,s:1,lv:1,tr,en:'x'+i,ex:'One <b>'+t+'</b> is here now.',extr:'Burada.',sc:{t:2,due:0,ivl:1,fac:2500,reps:3,lapses:3}});DV++;studyDeck='@L:'+l;so().img=false;so().learnType='wr';so().clType='wr';so().ans='term';tab='study';mode=m;q=null;draw()};
  const flip=t=>t[0]===t[0].toUpperCase()?t.toLowerCase():t[0].toUpperCase()+t.slice(1);
  // ortak kural
  o.rule=W.map(([t])=>({t,exact:checkTyped(t,{w:t,l,tr:'x'},'term'),flip:checkTyped(flip(t),{w:t,l,tr:'x'},'term'),msg:(checkTyped(flip(t),{w:t,l,tr:'x'},'term'),lxCaseMsg),none:(checkTyped(t,{w:t,l,tr:'x'},'term'),lxCaseMsg),def:checkTyped('EV',{w:t,l,tr:'ev'},'def')}));
  // Yaz
  o.yaz=[];for(const k of[0,1]){go('write');const cw=q.list[q.i];$('#a').value=flip(cw.w);check();await w(80);o.yaz.push({w:cw.w,ok:/✅/.test($('#f .box').textContent),note:($('#f .case-note')||{}).textContent||''});}
  // Dikte
  o.dikte=[];for(const k of[0,1]){go('dict');await w(150);const cw=q.cur;$('#sa').value=flip(cw.w);dictAns();await w(80);o.dikte.push({w:cw.w,ok:$('#sf .fb').classList.contains('ok'),note:($('#sf .case-note')||{}).textContent||'',dev:!!$('#sf .known')})}
  // Boşluk yazarak
  o.cloze=[];{go('cloze');await w(150);const cw=q.cur;if($('#sa')){$('#sa').value=flip(cw.w);clozeAns(-2);await w(80);o.cloze.push({w:cw.w,gap:$('#gap').className,note:($('#sf .case-note')||{}).textContent||''})}}
  // tam yazılış: not yok
  {go('dict');await w(150);const cw=q.cur;$('#sa').value=cw.w;dictAns();await w(80);o.exact=!$('#sf .case-note')&&$('#sf .fb').classList.contains('ok')}
  // not ekrandan taşmıyor
  {go('write');$('#a').value=flip(q.list[q.i].w);check();await w(60);const e=$('#f .case-note'),R=e&&e.getBoundingClientRect();o.fit=!e||R.left>=0&&R.right<=innerWidth+1&&getComputedStyle(e).textAlign==='center'}
  return o},l);
 const id=vw+l,bad=t=>l==='de'&&/^\p{Lu}/u.test(t);
 for(const x of r.rule){assert.equal(x.exact,'ok',id);assert.equal(x.none,'',id);assert.equal(x.flip,bad(x.t)?'case':'ok',id+' '+x.t);assert(x.msg.includes(x.t),id+x.msg);if(bad(x.t))assert(/^Almancada isim büyük harfle yazılır/.test(x.msg),x.msg);assert.equal(x.def,'ok')}
 for(const x of r.yaz){assert.equal(x.ok,!bad(x.w),id+' yaz '+x.w);assert(x.note.includes(x.w),id+' yaz not '+JSON.stringify(x))}
 for(const x of r.dikte){assert.equal(x.ok,!bad(x.w),id+' dikte '+x.w);assert(x.note.includes(x.w)&&x.dev,id+' dikte not '+JSON.stringify(x))}
 for(const x of r.cloze){assert.equal(/\bok\b/.test(x.gap),!bad(x.w),id+' boşluk '+JSON.stringify(x));assert(x.note.includes(x.w),id+' boşluk not')}
 assert.equal(r.cloze.length,1,id+' boşluk yazma kutusu yok');assert(r.exact,id+' tam yazılışta not çıkmamalı');assert(r.fit,id+' not ortalı ve ekranda');assert.deepEqual(er,[],id);n++;await p.context().close()}
await b.close();console.log('harf-v1192 OK',n)})().catch(e=>{console.error(e);process.exit(1)});
