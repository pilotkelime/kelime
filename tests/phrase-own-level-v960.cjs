// v960 (kılavuz O4 + A9): öbek ayrı, içindeki kelime ayrı derecelenir ve ayrı boyanır. Öbek 1–3 = tek parça bant, 4 = noktalı çizgi; kelime kendi renginde kutu, bilinen kelimede kutu yok, yenide mavi.
// Kelimenin/öbeğin düğmesi yalnız kendisini değiştirir; metin rengi = küçük penceredeki yuvarlak. 3 dil × 6 okuma yüzeyi × açık/koyu.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:384,height:824},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted&&window.lxSozluk);
const T={de:{s:'Brauchen Sie sonst noch etwas dazu?',ph:'sonst noch etwas',tr:'Bununla başka bir şey istiyor musunuz?'},en:{s:'We looked in front of houses today.',ph:'in front of',tr:'Bugün evlerin önünde baktık.'},ru:{s:'Мы были друг с другом вчера.',ph:'друг с другом',tr:'Dün birbirimizle beraberdik.'}};let n=0;
for(const l of Object.keys(T))for(const kind of['text','scroll','sent','vscroll','vpage','vsent'])for(const theme of['light','dark'])for(const gloss of['off','all']){
 const r=await p.evaluate(async([l,t,kind,theme,gloss])=>{const W=ms=>new Promise(r=>setTimeout(r,ms));pickTheme(theme);D.lang=l;D.readerPrefs={gloss,size:20};const V=kind[0]==='v',ws=t.ph.split(' ');
  D.words={};const A=(w,s,lv,tr)=>D.words[l+':'+w]={w,l,s,lv,tr:tr||'anlam',en:'m',ex:'x'};A(t.ph,1,4,'öbek anlamı');A(ws[0],1,1,'1. ilk\n2. öteki');A(ws[1],1,2);A(ws[2],2,5);DV++;
  D.texts=[V?{id:'k1',l,n:'T',t:t.s,au:'http://localhost:8123/x.mp3',cues:[{a:0,b:4,t:t.s,tr:t.tr}]}:{id:'k1',l,n:'T',t:t.s,trs:null}];cur=0;if(V)D.vlMode=kind==='vscroll'?'scroll':kind==='vpage'?'page':'sent';tab=V?'vlesson':'lesson';mode=V?'read':kind==='text'?'read':kind;draw();await W(330);
  const S='#txt,#vls,#vpage,#vsent',sp=()=>[...document.querySelectorAll(S.split(',').map(x=>x+' .w.ph').join(','))].slice(0,3),box=()=>sp()[0].closest(S);
  const look=()=>sp().map(e=>{const c=getComputedStyle(e),q=getComputedStyle(e,'::before'),r=e.getBoundingClientRect();return{t:e.textContent,own:[...e.classList].filter(x=>/^(s\d|l\d)$/.test(x)).join(' '),pl:[...e.classList].filter(x=>/^pl/.test(x)).join(),band:c.backgroundColor,dots:/^repeating/.test(c.backgroundImage),pill:q.content!=='none'&&/linear/.test(q.backgroundImage)?q.backgroundImage:'',und:c.textDecorationLine,l:r.left,r:r.right,top:r.top,gl:e.dataset.gl}});
  const lvl=async(i,n,ph)=>{const s=sp()[i];lxWordTap(s,box(),t.s,l,!!ph);await W(20);const pk=document.getElementById('lxpk'),bdg=(pk.querySelector('.lxpk-h .lvc,.lxpk-h .lxpk-kn')||{}).textContent;if(n){const b=[...pk.querySelectorAll('.lxpk-lv button')][n-1];b.click();await W(60)}else lxPeekClose();return bdg};
  const o={a:look()};o.b0=await lvl(0);o.b1=await lvl(1);o.bp=await lvl(1,0,1);
  await lvl(1,3);o.w3=look();o.phS=[D.words[l+':'+t.ph].s,D.words[l+':'+t.ph].lv];
  await lvl(0,2);o.f2=look();o.b2=await lvl(0);
  await lvl(1,2,1);o.p2=look();o.wS=[D.words[l+':'+ws[1]].lv];
  await lvl(1,5);o.k=look();delete D.words[l+':'+ws[1]];DV++;lxSurfRefresh();await W(60);o.neu=look();document.getElementById('undob')?.remove();return o},[l,T[l],kind,theme,gloss]);
 const id=[l,kind,theme,gloss].join(' '),J=x=>id+' '+JSON.stringify(x);n++;
 assert.equal(r.a.length,3,J(r.a));assert.deepEqual(r.a.map(x=>x.own),['s1 l1','s1 l2','s2'],J(r.a));assert(r.a.every(x=>x.pl==='pl4'&&x.dots&&x.band==='rgba(0, 0, 0, 0)'&&x.und==='none'),J(r.a));assert(r.a[0].pill&&r.a[1].pill&&!r.a[2].pill&&r.a[0].pill!==r.a[1].pill,J(r.a));
 for(let i=0;i<2;i++)if(Math.abs(r.a[i].top-r.a[i+1].top)<4)assert(r.a[i+1].l-r.a[i].r<=.6,'bölünmez '+J(r.a));if(gloss==='all')assert(r.a[0].gl==='öbek anlamı'&&!r.a[1].gl&&!r.a[2].gl,'tek anlam '+J(r.a));
 assert.deepEqual([r.b0,r.b1,r.bp],['1','2','4'],id);assert.deepEqual(r.w3.map(x=>x.own+x.pl),['s1 l1pl4','s1 l3pl4','s2pl4'],J(r.w3));assert.deepEqual(r.phS,[1,4],id);
 assert.equal(r.f2[0].own,'s1 l2',J(r.f2));assert.equal(r.b2,'2',id);
 assert(r.p2.every(x=>x.pl==='pl2'&&!x.dots&&x.band===r.p2[0].band&&x.band!=='rgba(0, 0, 0, 0)'),J(r.p2));assert.deepEqual(r.p2.map(x=>x.own),['s1 l2','s1 l3','s2'],J(r.p2));assert.deepEqual(r.wS,[3]);
 assert(r.k[1].own==='s2'&&!r.k[1].pill&&r.k[1].pl==='pl2',J(r.k));assert(r.neu[1].own==='s0'&&r.neu[1].pill,J(r.neu))}
assert.deepEqual(er,[]);await b.close();console.log('PASS phrase-own-level-v960 '+n)})().catch(e=>{console.error(e);process.exit(1)});
