// v1077 (kılavuz G15, G6, G14): seviyeye göre tur, alt seviyeden yoklama, boşluk işareti; depoya giren iki konu (en agr, de pron); yeni başlıklar.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>typeof grPick==='function'&&typeof grWhy==='function'&&typeof D==='object'&&D);
 const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
  for(const[l,tp]of[['en','agr'],['de','pron'],['en','pres'],['en','quest'],['en','pron'],['de','poss'],['en','part'],['de','konj2v'],['en','caus'],['de','konsek'],['en','subj'],['de','relwas']]){const B=grBank(l).filter(x=>x.tp===tp);o[l+tp]={n:B.length,bad:B.filter(x=>x.opts.length!==3||!x.tr||new Set([x.ans,...x.opts]).size!==4||x.opts.some(z=>{const y=grWhy(x,z);return!y||y.length>150||!/[.]$/.test(y)})).map(x=>x.id),plan:grTopicsAll(l).some(t=>t.id===tp&&t.plan),ids:new Set(grTopicsAll(l).map(t=>t.id)).size===grTopicsAll(l).length,lvAll:grTopics(l).every(t=>GR_LV[l][t.id]),pl:grTopicsAll(l).filter(t=>t.plan).every(t=>GR_CEFR.includes(t.lv)&&t.rule.length>20)}}
  o.enWhy=grWhy(grBank('en').find(x=>x.tp==='agr'),'are');o.deWhy=grWhy(grBank('de').find(x=>x.tp==='pron'),'mich');o.oldWhy=!!grWhy(grBank('en').find(x=>x.tp==='comp'),'tall');
  // seviye seçilmemiş: eski tur
  setAppLang('en');D.gram=null;o.ul0=grUL('en');o.len0=grPick('en').length;
  // B1: 30 turda alt seviye (A1) yoklaması her turda var, üst seviye yok (depoda B2 yok), çoğunluk A2–B1
  grSt('en').ul='B1';let low=0,cur=0,min=9,len=0;for(let i=0;i<30;i++){const P=grPick('en');len+=P.length;const a=P.filter(x=>grTpLv('en',x.tp)<1).length;low+=a;min=Math.min(min,a);cur+=P.filter(x=>grTpLv('en',x.tp)>=1).length;if(new Set(P).size!==P.length)o.dup=1}
  o.len=len/30;o.low=low/30;o.min=min;o.cur=cur/30;
  // v1081: yoklama tuzaklı sorulardan, üç ayrı konudan; az sorulan konu önce; boşluk olan seviyenin öteki konuları öne
  {const G0=D.gram;D.gram=null;const S=grSt('de');S.ul='C1';for(const t of grTopics('de'))if(grTpLv('de',t.id)===2)S.off[t.id]=1;/* v1103: depoda B2 konusu var; B1 konuları da alt seviye sayılır ve GR_HARD yalnız A1–A2 içindir, bu yüzden yoklama burada B1 kapalıyken ölçülür */o.hardOk=['en','de'].every(l=>Object.entries(GR_HARD[l]).every(([t,a])=>a.length===8&&new Set(a).size===8&&a.every(i=>grBank(l).some(x=>x.id===t+':'+i))));
   let hp=0,ds=0;for(let i=0;i<30;i++){const L=grPickLv('de',4).filter(x=>grTpLv('de',x.tp)<2);if(L.length===3&&L.every(x=>grHard('de',x)))hp++;if(new Set(L.map(x=>x.tp)).size===3)ds++}o.probe=[hp,ds];
   for(const t of grTopics('de'))S.t[t.id]={lv:1,c:0,n:5};S.t.neg.n=S.t.adj.n=S.t.wo.n=0;o.least=grPickLv('de',4).filter(x=>grTpLv('de',x.tp)<2).map(x=>x.tp).sort().join();
   for(const k in S.t)S.t[k].n=0;S.t.kasus.gap=1;let nr=9;for(let i=0;i<30;i++){const L=grPickLv('de',4);nr=Math.min(nr,L.filter(x=>x.tp!=='kasus'&&grTpLv('de',x.tp)===1).length);if(L.filter(x=>x.tp==='kasus').length<2)o.noGap=1}o.near=nr;D.gram=G0}
  // C1: depoda o seviyede konu yok → en yakın alt seviye (v1103'ten beri B2: en part) ağırlıklı, yine 10 soru
  grSt('en').ul='C1';const PC=grPick('en');o.c1=[PC.length,PC.filter(x=>grTpLv('en',x.tp)===3).length>=5];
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
  grSt('en').t.art={lv:1,c:0,gap:1};o.gapNew=(q.gapNew||[]).join();grSetUL('');o.clr=[grUL('en'),grGaps('en').length];o.autoU=Math.round(grSt('en').est);
  // yeni kullanıcı: kolaydan zora 4 A1, 3 A2, 3 B1; iki A1 yanlışından sonra B1 soruları tur içinde kolaylaşır; hep yanlış yapan A1'e iner, sonraki tur A1 ağırlıklı
  o.place=['en','de'].map(l=>{D.gram=null;return grPick(l).map(x=>grTpLv(l,x.tp)).join('')});
  {const q0=q;D.gram=null;q={sm:'gram',gr:'en',res:{},ok:0,bad:0,list:grPick('en'),i:0,done:false};const L=q.list;for(let i=0;i<2;i++){q.i=i;put(L[i],1)}o.ease=L.slice(2).filter(x=>grTpLv('en',x.tp)>1).length;for(let i=2;i<10;i++){q.i=i;put(L[i],1)}o.newU=grUL('en');o.newA1=grPick('en').filter(x=>grTpLv('en',x.tp)===0).length;q=q0}
  // gizli kestirim: gerçek seviyesi t olan benzetilmiş kullanıcı 60 soru çözer; ortalama kestirim t'ye yakın çıkmalı (depo B1'e kadar: t≤2)
  o.sim=[0,1,2].map(t=>{let m=0;for(let k=0;k<40;k++){D.gram=null;for(let r=0;r<6;r++)for(const x of grPick('en')){const d=grTpLv('en',x.tp)+(grHard('en',x)?.5:0);grEst('en',x,Math.random()<.25+.75/(1+Math.exp(-1.5*(t-d))))}m+=grSt('en').est}return[t,m/40]});
  // kendi seviyesindeki konuda iki yanlış üst üste de zayıf konu sayılır
  D.gram=null;grSt('en').ul='B1';const C2=grBank('en').filter(x=>x.tp==='cond');put(C2[0],1);const w1=!!grSt('en').t.cond.gap;put(C2[1],1);o.own=!w1&&!!grSt('en').t.cond.gap;q=null;return o});
 const Z=JSON.stringify(r);
 for(const l of['enagr','depron','enpres','enquest','enpron','deposs','enpart','dekonj2v','encaus','dekonsek','ensubj','derelwas']){assert.equal(r[l].n,30,Z);assert.deepEqual(r[l].bad,[],Z);assert(!r[l].plan&&r[l].ids&&r[l].lvAll&&r[l].pl,Z)}
 assert(/çoğul biçimdir; everyone tekil sayılır: is\./.test(r.enWhy),Z);assert(/Akkusativ biçimidir; helfen Dativ ister: mir\./.test(r.deWhy),Z);assert(r.oldWhy,Z);
 assert.equal(r.ul0,2,Z);assert.equal(r.len0,10,Z);assert.equal(r.len,10,Z);assert(!r.dup,Z);assert(r.min>=2&&r.low>=2.5&&r.low<=4,Z);assert(r.cur>=6,Z);assert.deepEqual(r.c1,[10,true],Z);assert(r.hardOk,Z);assert.deepEqual(r.probe,[30,30],Z);assert.equal(r.least,'adj,neg,wo',Z);assert(r.near>=2&&!r.noGap,Z);
 assert(r.asked&&r.gap1,Z);assert.deepEqual(r.gaps,['agr'],Z);assert(r.g2>=2,Z);assert.deepEqual(r.sel,['B1',7,true],Z);assert(/Özne · fiil uyumu/.test(r.gapTxt),Z);assert(r.wide&&r.cefr===20,Z);
 assert.equal(r.gap2,false,Z);assert.equal(r.gapNew,'agr',Z);assert.equal(r.gapCond,false,Z);assert.deepEqual(r.clr,[r.autoU,1],Z);assert(r.sim.every(([t,m])=>Math.abs(t-m)<=.6),Z);assert.equal(r.own,true,Z);assert.deepEqual(r.place,['0000111222','0000111222'],Z);assert.equal(r.ease,0,Z);assert.equal(r.newU,0,Z);assert(r.newA1>=8,Z);assert(!r.err,Z);assert.deepEqual(er,[]);
 await b.close();console.log('PASS gramer-seviye-v1077')})().catch(e=>{console.error(e);process.exit(1)});
