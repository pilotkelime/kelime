// L28: açık lisanslı tam metinli kaynaklar (feeds/acik.json) vekil sunucu olmadan eklenir; metni siteden alınanlar sonda; M15: Ekle menüsünde LingQ yok; G12: İngilizce soruda "artikel" yazmaz; A19: seçenekler dipten yukarıda.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert'),fs=require('fs');
(async()=>{const m=await import('../tools/fetch-feeds.mjs');
 const t=m.openText('<p>Press Inquiries Press Contact : x y z and more words to pass the limit</p>'+[1,2,3,4,5].map(i=>'<p>Paragraph number '+i+' has enough words to be kept in the lesson text&#8217;s body.</p>').join('')+'<h2>Related Links</h2><p>junk junk junk junk junk junk junk junk junk junk junk</p>');
 assert(!/Press Inquiries|Related|junk/.test(t)&&/text’s body/.test(t)&&t.split('\n\n').length===5,t);
 assert.equal(m.OPEN.every(s=>s.lic&&s.name&&s.feeds.length),true);
 /* L29: kapak yazının sayfasından; site logosu kapak sayılmaz */assert.equal(m.ogImg('<meta property="og:image" content="https://a.b/x.jpg?w=1&amp;h=2">','https://a.b'),'https://a.b/x.jpg?w=1&h=2');assert.equal(m.ogImg('<meta property="og:image" content="/i/site-logo.png">','https://a.b'),'');assert.deepEqual(m.dropLogos([1,2,3].map(()=>({og:1,img:'https://a.b/s.png'}))).map(x=>x.img),['','','']);
 const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:412,height:915},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
 const long='Sentence about science and rockets goes here now. '.repeat(60).trim();
 await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 await p.route(/feeds\/acik\.json/,r=>r.fulfill({json:{items:[{title:'Open article',desc:'d',link:'https://news.mit.edu/x',date:new Date().toISOString(),img:'',text:long,by:'Jane Doe',src:'mit',name:'MIT News',lic:'CC BY-NC-ND 3.0',lang:'en'},{title:'Kurz',link:'https://netzpolitik.org/y',date:'',text:long,src:'netz',name:'netzpolitik.org',lic:'CC BY-NC-SA 4.0',lang:'de'}]}}));
 await p.route(/feeds\/mags\.json/,r=>r.fulfill({json:{items:[{title:'Mag article',desc:'d',link:'https://www.livescience.com/z',date:new Date(Date.now()+9e5).toISOString(),img:'',src:'live',name:'Live Science',lang:'en'},{title:'Old one',desc:'d',link:'https://www.livescience.com/eski',date:'',img:'https://x.test/k.jpg',src:'live',name:'Live Science',lang:'en'}]}}));
 await p.route(/feeds\/(voa|bbc|bbcaudio|youtube|wikinews-de|kolay)\.json/,r=>r.fulfill({json:{items:[]}}));
 await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const r=await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={};setAppLang('en');D.words={};D.courses=[{id:'c',l:'en',n:'K'}];D.texts=[{id:'eski',l:'en',c:'c',n:'Eski',t:'x y',wu:'https://www.livescience.com/eski'}];tab='lib';libSet('feed');await w(1800);
  o.cards=[...document.querySelectorAll('.fdc')].map(e=>e.querySelector('.fdm').textContent+'|'+e.querySelector('b').textContent);o.chips=[...document.querySelectorAll('.fdchips button')].map(e=>e.textContent.trim());
  o.cov=D.texts[0].coverUrl;D.texts=[];document.querySelector('.fdc .fdadd').click();await w(900);o.t=D.texts.map(t=>[t.n,t.t.length,t.lic,t.by,t.wu]);document.getElementById('lxAdded')?.remove();
  tab='home';draw();await w(200);lxOpenCreate();await w(300);o.menu=[...document.querySelectorAll('#lxCreate .lx-crow b')].map(e=>e.textContent);lxCloseCreate();
  tab='study';mode='gram';q={sm:'gram',gr:'en',list:[{id:'x',tp:'art',name:'a · an · the',pre:'I love ',ans:'—',post:' music.',opts:['a','an'],ex:'kural',tr:'çeviri'}],i:0,ok:0,bad:0,res:{}};draw();await w(500);
  o.opts=[...document.querySelectorAll('#p .sm-opt')].map(e=>e.textContent);const f=document.querySelector('#p .sm-foot').getBoundingClientRect();o.gap=Math.round(innerHeight-f.bottom);return o});
 assert(/MIT News/.test(r.cards[0])&&/Live Science.*metin siteden alınır/.test(r.cards[r.cards.length-1]),'sıra: '+r.cards.join(' ; '));
 assert.equal(r.cov,'https://x.test/k.jpg','kapaksız ders kapağını alır');assert(/^MIT News/.test(r.chips[1]),r.chips.join());
 assert.deepStrictEqual(r.t,[['Open article',r.t[0][1],'CC BY-NC-ND 3.0','Jane Doe','https://news.mit.edu/x']]);assert(r.t[0][1]>2500);
 assert(r.menu.includes('Kütüphaneden ders ekle')&&r.menu.includes('Güncel yazı ve video ekle')&&!r.menu.some(x=>/LingQ/.test(x)),r.menu.join());
 assert(r.opts.some(x=>/boş bırakılır/.test(x))&&!r.opts.some(x=>/rtikel/.test(x)),r.opts.join());assert(r.gap>=8,'seçenekler ekran kenarına değiyor: '+r.gap);
 assert.deepStrictEqual(er.filter(e=>!/allow-same/.test(e)),[]);console.log('PASS acik-kaynak-v1029');await b.close()})().catch(e=>{console.error(e);process.exit(1)})
