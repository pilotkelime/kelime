// v1002 — K19: Anlamı böl / birleştir (resim, seviye, bayrak anlamla taşınır; geri al). Cümledeki anlam bayat karardan ikinci kez eklenmez. Sayfa modunda cümle atlama sayfayı çevirir. Kart düzenlerken alt çubuk gizli.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');const SHOT=process.env.SHOT;
(async()=>{const b=await chromium.launch();for(const[W,H,l]of[[412,891,'en'],[360,700,'de']]){const p=await(await b.newContext({viewport:{width:W,height:H},serviceWorkers:'block'})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));p.on('dialog',d=>d.accept());await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 const r=await p.evaluate(async l=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={},$=s=>document.querySelector(s),K=l+':knock out';setAppLang(l);D.trFixV=2;D.words={};D.ctxSense={};
  // kart: metin otomasyonuyla aynı yoldan kurulur
  D.words[K]={w:'knock out',l,s:1,lv:1,addAt:Date.now()};aiApply(K,{pos:'Phrasal verb',hint:'KNOCK OUT: nakavt etmek',senses:[{tr:'bayıltmak, devre dışı bırakmak',en:'render unconscious, eliminate',sentence:'The punch could <b>knock out</b> any opponent.',sentence_tr:'Yumruk her rakibi bayıltabilirdi.'},{tr:'elemek',en:'eliminate from a contest',sentence:'They <b>knock out</b> the champions.',sentence_tr:'Şampiyonları elediler.'}]});
  const W0=D.words[K];W0.imgs=['a.png','b.png'];W0.img='a.png';W0.sl={0:3,1:2};W0.fr=[1];
  o.can=lxAnlam.can(K);o.info0=lxAnlam.info(K).map(s=>s.tr+'|'+s.en+'|'+(s.sentence?1:0));
  // pencere
  lxAnlam.open(K);await w(150);const sh=$('.lx-ab');o.ui=[!!sh,sh.querySelectorAll('.lx-ab-s').length,sh.querySelectorAll('.lx-ab-s')[0].querySelectorAll('.lx-ab-c[data-j]').length,sh.querySelectorAll('[data-a=merge]').length,sh.querySelector('[data-a=split]').disabled,document.documentElement.scrollWidth<=innerWidth,[...sh.querySelectorAll('.lx-btn,.lx-ab-c[data-j],.lx-ab-x')].every(e=>e.getBoundingClientRect().height>=44)];
  sh.querySelectorAll('.lx-ab-s')[0].querySelectorAll('.lx-ab-c[data-j]')[1].click();await w(50);o.en=!sh.querySelector('[data-a=split]').disabled;sh.querySelector('[data-a=split]').click();await w(300);
  const A=D.words[K];o.split=[A.tr,A.en,JSON.stringify(A.sl),A.imgs.length,A.imgs[0],A.imgs[2],JSON.stringify(A.fr),!$('.lx-ab'),!!$('#undob'),lxUed.open(A),/ikiye böldü/.test(A.ued.h[0]),/^KULLANICI DÜZELTMESİ/.test(await lxUed.issue(K))];
  // geri al
  $('#undob button').click();await w(200);const B=D.words[K];o.undo=[B.tr,B.imgs.join(','),JSON.stringify(B.sl),!B.ued];
  // yeniden böl, sonra birleştir
  lxAnlam.split(K,0,[1]);await w(100);o.again=D.words[K].tr;lxAnlam.merge(K,1);await w(100);const C=D.words[K];o.merge=[C.tr,C.en,C.imgs.filter(x=>x&&!/bos/.test(x)).join(','),JSON.stringify(C.sl)];
  // bayat "cümledeki anlam" kararı: yeni anlam açmaz, var olan anlamı seçer
  lxAnlam.split(K,0,[1]);await w(100);document.getElementById('undob')?.remove();const T=senseList(D.words[K].tr);o.T=T.join('|');
  return o},l);
 const J=l+JSON.stringify(r);assert(r.can,J);assert.deepEqual(r.info0,['bayıltmak, devre dışı bırakmak|render unconscious, eliminate|1','elemek|eliminate from a contest|1'],J);
 assert.deepEqual(r.ui,[true,2,2,1,true,true,true],J);assert(r.en,J);
 assert.equal(r.split[0],'bayıltmak / devre dışı bırakmak / elemek',J);assert.equal(r.split[1],'render unconscious / eliminate / eliminate from a contest',J);assert.equal(r.split[2],'{"0":3,"1":1,"2":2}',J);assert.equal(r.split[3],3,J);assert.equal(r.split[4],'a.png',J);assert.equal(r.split[5],'b.png',J);assert.equal(r.split[6],'[2]',J);assert(r.split.slice(7).every(Boolean),J);
 assert.deepEqual(r.undo,['bayıltmak, devre dışı bırakmak / elemek','a.png,b.png','{"0":3,"1":2}',true],J);
 assert.equal(r.again,'bayıltmak / devre dışı bırakmak / elemek',J);assert.equal(r.merge[0],'bayıltmak, devre dışı bırakmak / elemek',J);assert.equal(r.merge[1],'render unconscious, eliminate / eliminate from a contest',J);assert.equal(r.merge[2],'a.png,b.png',J);assert.equal(r.merge[3],'{"0":3,"1":2}',J);
 assert.deepEqual(er.filter(e=>!/allow-same-origin/.test(e)),[],J);
 // sayfa modunda cümle atlama
 const s=await p.evaluate(async l=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),o={};D.rdAutoKnown=false;const S=Array.from({length:60},(_,i)=>'Sentence number '+(i+1)+' is here for the long page test today.');D.courses=[{id:'c',l,n:'K'}];D.texts=[{id:'t',l,c:'c',n:'T',t:S.join(' ')}];DV++;D.rdMode0='read';openL(0,true);await w(600);const n=()=>document.querySelectorAll('#txt .ss:not(.nxts .ss)').length,first=()=>document.querySelector('#txt .ss').textContent.trim().slice(0,22);o.p0=[LAY.lp,n(),first()];rdJ=n()-1;rdSkip(1);await w(700);o.p1=[LAY.lp,rdJ,first(),document.querySelector('#txt .ss.on')?document.querySelector('#txt .ss.on').textContent.trim().slice(0,22):''];rdSkip(-1);await w(700);o.p2=[LAY.lp,rdJ===n()-1,!!document.querySelector('#txt .ss.on')];rdSkip(-1);await w(100);o.p3=[LAY.lp,rdJ===n()-2];
  // kart düzenleyici açıkken alt çubuk gizli
  document.body.classList.add('editing');const bar=document.querySelector('.vctl,.rdctl');o.bar=bar?getComputedStyle(bar).display:'yok';document.body.classList.remove('editing');o.bar2=bar?getComputedStyle(bar).display:'yok';
  // resimde tarayıcı menüsü engellenir
  const im=document.createElement('img');document.body.append(im);const ev=new MouseEvent('contextmenu',{bubbles:true,cancelable:true});im.dispatchEvent(ev);o.ctx=ev.defaultPrevented;im.remove();return o},l);
 const J2=l+JSON.stringify(s);assert.equal(s.p0[0],0,J2);assert.equal(s.p1[0],1,J2);assert.equal(s.p1[1],0,J2);assert.notEqual(s.p1[2],s.p0[2],J2);assert.equal(s.p1[3],s.p1[2],J2);assert.deepEqual(s.p2,[0,true,true],J2);assert.deepEqual(s.p3,[0,true],J2);assert.equal(s.bar,'none',J2);assert.notEqual(s.bar2,'none',J2);assert(s.ctx,J2);
 if(SHOT&&l==='en'){await p.evaluate(()=>{tab='dict';draw();lxAnlam.open('en:knock out')});await p.waitForTimeout(300);await p.screenshot({path:SHOT+'/ab.png'})}
 await p.context().close()}await b.close();console.log('PASS anlam-bol-v1002')})().catch(e=>{console.error(e);process.exit(1)});
