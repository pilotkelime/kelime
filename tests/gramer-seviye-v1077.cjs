// v1077 (kılavuz G15, G6, G14): seviyeye göre tur, alt seviyeden yoklama, boşluk işareti; depoya giren iki konu (en agr, de pron); yeni başlıklar.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>typeof grPick==='function'&&typeof grWhy==='function'&&typeof D==='object'&&D);
 const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
  for(const[l,tp]of[['en','agr'],['de','pron']]){const B=grBank(l).filter(x=>x.tp===tp);o[l]={n:B.length,bad:B.filter(x=>x.opts.length!==3||!x.tr||new Set([x.ans,...x.opts]).size!==4||x.opts.some(z=>{const y=grWhy(x,z);return!y||y.length>150||!/[.]$/.test(y)})).map(x=>x.id),plan:grTopicsAll(l).some(t=>t.id===tp&&t.plan),ids:new Set(grTopicsAll(l).map(t=>t.id)).size===grTopicsAll(l).length,lvAll:grTopics(l).every(t=>GR_LV[l][t.id]),pl:grTopicsAll(l).filter(t=>t.plan).every(t=>GR_CEFR.includes(t.lv)&&t.rule.length>20)}}
  o.enWhy=grWhy(grBank('en').find(x=>x.tp==='agr'),'are');o.deWhy=grWhy(grBank('de').find(x=>x.tp==='pron'),'mich');o.oldWhy=!!grWhy(grBank('en').find(x=>x.tp==='comp'),'tall');
  // seviye seçilmemiş: eski tur
  setAppLang('en');D.gram=null;o.ul0=grUL('en');o.len0=grPick('en').length;
  // B1: 30 turda alt seviye (A1) yoklaması her turda var, üst seviye yok (depoda B2 yok), çoğunluk A2–B1
  grSt('en').ul='B1';let low=0,cur=0,min=9,len=0;for(let i=0;i<30;i++){const P=grPick('en');len+=P.length;const a=P.filter(x=>grTpLv('en',x.tp)<1).length;low+=a;min=Math.min(min,a);cur+=P.filter(x=>grTpLv('en',x.tp)>=1).length;if(new Set(P).size!==P.length)o.dup=1}
  o.len=len/30;o.low=low/30;o.min=min;o.cur=cur/30;
  // C1: depoda o seviyede konu yok → en yakın alt seviye (B1) ağırlıklı, yine 10 soru
  grSt('en').ul='C1';const PC=grPick('en');o.c1=[PC.length,PC.filter(x=>grTpLv('en',x.tp)===2).length>=5];
  // boşluk: B1 kullanıcısı A1 konusunda yanlış yapar → işaret; sonraki turlarda o konudan en az 2 soru; dört doğru kapatır
  grSt('en').ul='B1';studyDeck='@L:en';tab='study';mode='gram';q=null;draw();await w(200);
  const X=grBank('en').filter(x=>x.tp==='agr'),put=(x,j)=>{q.cur=x;q.opt=[x.ans,...x.opts];q.done=false;try{gramAns(j)}catch(e){o.err=String(e)}};
  put(X[5],1);o.asked=true;o.gap1=!!(grSt('en').t.agr||{}).gap;o.gaps=grGaps('en').map(t=>t.id);
  let g2=9;for(let i=0;i<20;i++)g2=Math.min(g2,grPick('en').filter(x=>x.tp==='agr').length);o.g2=g2;
  // ayarlar: seçim kutusu ve boşluk satırı
  openStudySettings();await w(250);const sel=document.querySelector('#sh .gr-ul select'),sh=document.querySelector('#sh .study-settings-sheet');o.sel=sel?[sel.value,sel.options.length,sel.getBoundingClientRect().height>=44]:null;o.gapTxt=(document.querySelector('#sh .gr-gap')||{}).textContent||'';o.wide=sh.scrollWidth<=sh.clientWidth+1;o.cefr=document.querySelectorAll('#sh .gr-cefr').length;closeStudySettings();
  // dört doğru üst üste boşluğu kapatır (durum üzerinden)
  const T=grSt('en').t.agr;for(let i=0;i<4;i++)put(X[i],0);
  o.gap2=!!T.gap;
  // üst seviyedeki yanlış boşluk sayılmaz; "Seçilmedi" boşlukları temizler
  put(grBank('en').find(x=>x.tp==='cond'),1);o.gapCond=!!(grSt('en').t.cond||{}).gap;
  grSt('en').t.art={lv:1,c:0,gap:1};o.gapNew=(q.gapNew||[]).join();grSetUL('');o.clr=[grUL('en'),grGaps('en').length];q=null;return o});
 const Z=JSON.stringify(r);
 for(const l of['en','de']){assert.equal(r[l].n,30,Z);assert.deepEqual(r[l].bad,[],Z);assert(!r[l].plan&&r[l].ids&&r[l].lvAll&&r[l].pl,Z)}
 assert(/çoğul biçimdir; everyone tekil sayılır: is\./.test(r.enWhy),Z);assert(/Akkusativ biçimidir; helfen Dativ ister: mir\./.test(r.deWhy),Z);assert(r.oldWhy,Z);
 assert.equal(r.ul0,-1,Z);assert.equal(r.len0,10,Z);assert.equal(r.len,10,Z);assert(!r.dup,Z);assert(r.min>=2&&r.low>=2.5&&r.low<=4,Z);assert(r.cur>=6,Z);assert.deepEqual(r.c1,[10,true],Z);
 assert(r.asked&&r.gap1,Z);assert.deepEqual(r.gaps,['agr'],Z);assert(r.g2>=2,Z);assert.deepEqual(r.sel,['B1',7,true],Z);assert(/Özne · fiil uyumu/.test(r.gapTxt),Z);assert(r.wide&&r.cefr===14,Z);
 assert.equal(r.gap2,false,Z);assert.equal(r.gapNew,'agr',Z);assert.equal(r.gapCond,false,Z);assert.deepEqual(r.clr,[-1,0],Z);assert(!r.err,Z);assert.deepEqual(er,[]);
 await b.close();console.log('PASS gramer-seviye-v1077')})().catch(e=>{console.error(e);process.exit(1)});
