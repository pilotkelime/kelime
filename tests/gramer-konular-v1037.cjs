// v1037 (kılavuz G6, G13): yeni depo konuları (İngilizce comp / quant / prep, Almanca modalv / trenn / neg) ve derste geçen konunun öne alınması.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
const YENI={en:['comp','quant','prep'],de:['modalv','trenn','neg']};
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.grWhy&&window.grSeen);
 for(const l of['en','de']){const r=await p.evaluate(([l,Y])=>{const o={};setAppLang(l);D.gram=null;D.words={};const B=grBank(l);o.tp=grTopics(l).map(t=>t.id);o.n=Y.map(t=>B.filter(x=>x.tp===t).length);
  // her yeni soruda 4 seçenek ve her yanlış seçenek için soruya özel neden
  o.bad=B.filter(x=>Y.includes(x.tp)&&(x.opts.length!==3||!x.tr||x.opts.some(z=>{const y=grWhy(x,z);return!y||y.length>150||!/[.]$/.test(y)}))).map(x=>x.id);
  const T={en:{t:'She is taller than her brother. We met on Monday and stayed until six. There is not much time and only a few people came.',w:['comp','quant','prep']},de:{t:'Ich kann heute nicht kommen. Der Zug kommt um acht Uhr an. Wir haben kein Auto und er muss arbeiten.',w:['modalv','neg','trenn']}}[l],
   Z={en:'Hello there my friend.',de:'Hallo mein lieber Freund.'}[l];
  o.seen=grSeen({l,t:T.t}).sort();o.want=T.w.slice().sort();o.none=grSeen({l,t:Z});o.cue=grSeen({l,cues:[{t:T.t}],t:''}).length;
  // dersten çalışma: dersin kendi sorularından sonra önce derste görülen konuların depo soruları gelir
  const x={id:'gk',l,n:'GK',t:T.t+(l==='en'?' The bridge was built by hand.':' Ich bleibe zu Hause, weil ich krank bin.')};lessonWordStudy={lesson:x};const pk=grLessonPick(l)||[];o.len=pk.length;const dep=pk.filter(q=>!q.les),k=dep.findIndex(q=>!Y.includes(q.tp)&&!grLessonBank(x).some(b=>GRL_TOPIC[b.tp.slice(2)]===q.tp));o.first=dep.slice(0,k<0?dep.length:k).length;o.dep=dep.length;o.yeni=dep.filter(q=>Y.includes(q.tp)).length;lessonWordStudy=null;
  // kapalı konu gelmez
  const S=grSt(l);S.off[Y[0]]=1;lessonWordStudy={lesson:x};o.off=(grLessonPick(l)||[]).some(q=>q.tp===Y[0]);delete S.off[Y[0]];lessonWordStudy=null;return o},[l,YENI[l]]);
  const J=l+JSON.stringify(r);assert.equal(r.tp.length,14,J);assert(YENI[l].every(t=>r.tp.includes(t)),J);assert.deepEqual(r.n,[30,30,30],J);assert.deepEqual(r.bad,[],J);assert.deepEqual(r.seen,r.want,J);assert.deepEqual(r.none,[],J);assert.equal(r.cue,3,J);
  assert.equal(r.len,10,J);assert(r.dep>=1&&r.yeni>=1&&r.first>=1,J);assert.equal(r.off,false,J)}
 assert.deepEqual(er,[]);await b.close();console.log('PASS gramer-konular-v1037')})().catch(e=>{console.error(e);process.exit(1)});
