// v1067 (Pilot 27.12): İspanyolca eklendi. Dil algılama (akan metin + kelime listesi), depo paketi, okuma, kelime kartı, sıklık sırası; en/de algılaması bozulmaz.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert'),fs=require('fs');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{}),p=await(await b.newContext({viewport:{width:412,height:915},hasTouch:true,isMobile:true,serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
 await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const P=process.env.PACK?JSON.parse(fs.readFileSync(process.env.PACK,'utf8')):{courses:[{l:'es',n:'Curso',lqid:71,lvl:1,lessons:[{lqid:72,n:'Uno',sents:[['Mi casa es pequeña.','Evim küçük.'],['El niño come una manzana.','Çocuk bir elma yiyor.']]}]}]};
 const r=await p.evaluate(async P=>{const o={};
  o.txt=[webLang('El niño va a la escuela con su madre y no quiere volver a casa',''),webLang('The boy goes to school with his mother and is not at home',''),webLang('Der Junge geht mit der Mutter in die Schule und ist nicht zu Hause',''),webLang('Bu çocuk annesi ile okula gider ve çok mutlu olarak döner','')];
  o.list=[lxWordsLang(['el niño','la mañana','canción','los árboles'],'en'),lxWordsLang(['der Hund','die Tür','schön'],'en')];
  await Promise.all(['en','de','es'].map(fqLoad));o.list2=[lxWordsLang(['house','though','because','which'],'en'),lxWordsLang(['Haus','obwohl','weil','zwischen'],'de')];o.rk=[fqRank('es',{w:'casa'}),fqRank('es',{w:'pequeño'})];
  lxLangGo('es',1);const q=importPackData(P);o.n=q.nL;o.lang=D.lang;const i=D.texts.findIndex(t=>t.l==='es');o.trs=Object.keys(D.texts[i].trs||{}).length;o.lines=D.texts[i].t.split('\n').length;openL(i);await new Promise(z=>setTimeout(z,900));
  o.words=document.querySelectorAll('#v .w').length;o.sw=document.scrollingElement.scrollWidth;return o},P);
 const J=JSON.stringify(r);assert.deepEqual(r.txt,['es','en','de','tr'],J);assert.deepEqual(r.list,['es','de'],J);assert.deepEqual(r.list2,['en','de'],J);assert(r.rk[0]>0&&r.rk[1]>0,J);
 assert.equal(r.n,P.courses[0].lessons.length,J);assert.equal(r.lang,'es',J);assert(r.words>5,J);assert.equal(r.trs,r.lines,J);assert(r.sw<=412,J);assert.deepEqual(er,[],J);
 if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});await b.close();console.log('PASS ispanyolca-v1067',J)})().catch(e=>{console.error(e);process.exit(1)});
