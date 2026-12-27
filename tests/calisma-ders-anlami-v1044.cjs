// v1044 (Pilot 27.12, roll) — Dersten çalışırken sorulan anlam, dersin kelime listesindeki anlamın aynısıdır (tek kaynak).
// Çevirideki kelime iki ayrı anlamda da yazıyorsa ("rulo, yoklama listesi" / "rulo ekmek") çeviri tek başına kesin sayılmaz; yapay zekâ kararı ya da iğne geçerlidir.
// Kelime derste iki anlamda geçiyorsa: cümleden açılan çalışmada o cümlenin anlamı, ders sonunda en az bilinen anlam. en/de/ru.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();for(const l of['en','de','ru']){const p=await(await b.newContext({viewport:{width:412,height:860},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>{if(!/serviceWorker|sandbox/i.test(e.message))er.push(e.message)});await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const r=await p.evaluate(async l=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={},W={en:'roll',de:'Rolle',ru:'ролл'}[l],k=l+':'+W.toLowerCase(),TR='yuvarlanmak, dönmek / rulo, yoklama listesi / rulo ekmek, küçük ekmek';
  const S1={en:'He ordered a long roll yesterday evening.',de:'Er bestellte gestern eine lange Rolle dort.',ru:'Он заказал вчера длинный ролл там.'}[l],S2={en:'A sandwich is bread or a roll with some filling.',de:'Ein Sandwich ist Brot oder eine Rolle mit Belag.',ru:'Сэндвич это хлеб или ролл с начинкой.'}[l];
  setAppLang(l);D.readerPrefs={...(D.readerPrefs||{}),glossAi:false};D.ctxSense={};D.words={[k]:{w:W,l,s:1,lv:1,tr:TR,en:'turn / cylinder, register / bun'},[l+':well']:{w:'well',l,s:1,lv:1,tr:'kuyu / iyi, güzel'},[l+':white']:{w:'white',l,s:1,lv:1,tr:'beyazı, yumurta akı / beyaz'},[l+':buy']:{w:'buy',l,s:1,lv:1,tr:'almak / satın almak'}};
  D.courses=[{id:'c',l,n:'K'}];D.texts=[{id:'t',l,c:'c',n:'T',t:S1+' '+S2,trs:{0:'Dün akşam uzun bir rulo sipariş etti.',1:'Sandviç, biraz dolgulu ekmek veya rulodur.'}}];DV++;D.rdMode0='sent';openL(0,true);await w(500);const x=D.texts[0],R=D.words[k];
  const cx=(s,t)=>{const c=lxCtx(l,W.toLowerCase(),R,s,t);return[c.i,!!c.sure,!!c.amb]},rows=()=>lessonWordRows(x).filter(q=>q.w===R).map(q=>[q.si,q.m]);
  o.c1=cx(S1,x.trs[0]);o.c2=cx(S2,x.trs[1]);o.rows=rows();o.mean=ctxMean(R,x.trs[0],{l,word:W.toLowerCase(),s:S1});
  // başka kelimelerde eski kesinlik bozulmaz
  const one=(key,t)=>{const c=lxCtx(l,key,D.words[l+':'+key],'',t);return[c.i,!!c.sure]};o.keep=[one('well','Bu çok iyi bir fikir.'),one('white','Beyaz bir ev gördüm.'),one('buy','Dün bir araba satın aldı.')];
  const study=async(m,fin,si)=>{tab='lesson';mode='sent';x.si=si||0;draw();await w(150);startLessonWordStudy(m,[k],fin);await w(350);const v=studySenseView(R);return[studySenseIx(R),cleanM(studyField(R,'tr')),v.tr,(document.querySelector('#p')||{}).textContent.includes('yoklama')]};
  o.fin=await study('learn',true);o.fc=await study('fc',true);
  // yapay zekâ ilk cümleyi de çözdü → tek anlam
  D.ctxSense[ctxSenseKey(l,W.toLowerCase(),S1)]={m:3,st:'rulo ekmek, küçük ekmek',at:Date.now()};DV++;o.ai=cx(S1,x.trs[0]);o.rowsAi=rows();
  // kullanıcı ilk cümlede 2. anlamı iğneledi → derste iki anlam
  D.ctxSense[ctxSenseKey(l,W.toLowerCase(),S1)]={u:1,m:2,st:'rulo, yoklama listesi',at:Date.now()};R.sl={0:1,1:3,2:1};DV++;o.rows2=rows().map(q=>q[0]);
  o.two=[(await study('learn',true))[0],(await study('learn',false,0))[0],(await study('learn',false,1))[0]];R.sl={0:1,1:1,2:3};DV++;o.weak=(await study('learn',true))[0];return o},l);
 const J=l+JSON.stringify(r);console.log(J);
 assert.deepEqual(r.c1,[1,false,true],J);assert.deepEqual(r.c2,[2,true,false],J);assert.deepEqual(r.rows,[[2,'rulo ekmek, küçük ekmek']],J);assert(/^rulo/.test(r.mean),J);assert.deepEqual(r.keep,[[1,true],[1,true],[1,true]],J);
 assert.deepEqual(r.fin.slice(0,2),[2,'rulo ekmek, küçük ekmek'],J);assert.equal(r.fin[3],false,J);assert.equal(r.fc[2],'rulo ekmek, küçük ekmek',J);assert.deepEqual(r.ai,[2,true,false],J);assert.deepEqual(r.rowsAi,[[2,'rulo ekmek, küçük ekmek']],J);
 assert.deepEqual(r.rows2.slice().sort(),[1,2],J);assert.deepEqual(r.two,[2,1,2],J);assert.equal(r.weak,1,J);assert.deepEqual(er,[],J);await p.context().close()}await b.close();console.log('PASS calisma-ders-anlami-v1044')})().catch(e=>{console.error(e);process.exit(1)});
