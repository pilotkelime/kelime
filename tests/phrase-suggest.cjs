// v860: ÖBEK ÖNERİSİ — sık öbekler her okuma yüzeyinde ve her dilde soluk mavi öneri olarak işaretlenir (sözlüğe eklenmeden),
// kelime penceresindeki "Öbek önerisi" satırı öbek kartını KÖK biçimiyle açar, eklenince çekimli biçim de gerçek öbek olur, ayar kapatınca kalkar.
// Ayrıca: uzun bas + sürükle seçimi altı anlamlı kelimede çerçeveyi anlamın dışına taşırmaz, sayfa çevirmez, yarıda kesilince takılı kalmaz.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const FX={
 en:{t:'They worried about him in spite of that.',sug:[['worried','about','worry about'],['in','spite','of','in spite of']],add:'worry about'},
 de:{t:'Ich warte auf dich, zum Beispiel heute.',sug:[['warte','auf','warten auf'],['zum','Beispiel','zum Beispiel']],add:'warten auf'},
 ru:{t:'Он имел в виду это, потому что знал.',sug:[['имел','в','виду','иметь в виду'],['потому','что','потому что']],add:'иметь в виду'}};
const SURF=['paged','scroll','sent','vscroll','vpage','vsent'];
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const bad=[];
const open=async(ctx,L,S,t,prep)=>{const p=await ctx.newPage();p._err=[];p.on('pageerror',e=>p._err.push(e.message));
 await p.route(/translate|wiktionary|youtube|googleapis|accounts\.google/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 await p.evaluate(([L,S,t,prep])=>{D.lang=L;D.vtr=false;D.readerPrefs={gloss:'all'};if(prep)new Function(prep)();const cues=[{t,a:0,e:3},{t,a:3,e:6}],vl=S[0]==='v';
  D.texts=[vl?{id:'x1',l:L,n:'T',t,au:'x',cues}:{id:'x1',l:L,n:'T',t,trs:null}];cur=0;
  if(vl){D.vlMode=S==='vscroll'?'scroll':S==='vpage'?'page':'sent';tab='vlesson'}else{tab='lesson';mode=S==='paged'?'read':S==='scroll'?'scroll':'sent'}draw()},[L,S,t,prep||'']);
 await p.waitForTimeout(1200);return p};
const Q='#txt .w,#vls .w,#vpage .w,#vsent .w';
for(const L of Object.keys(FX))for(const S of SURF){const F=FX[L],ctx=await b.newContext({serviceWorkers:'block',viewport:{width:412,height:915}}),p=await open(ctx,L,S,F.t);
 const st=()=>p.evaluate(([Q,F])=>{const W=[...document.querySelectorAll(Q)].filter(e=>e.getClientRects().length),by=t=>W.find(e=>e.textContent===t);
  return{txt:[...new Set(W.map(e=>e.closest('.vs,.vps,.vt,.ss,#txt')))][0].textContent.includes(F.t.slice(0,12)),sug:F.sug.map(g=>g.slice(0,-1).map(t=>{const e=by(t);return e?[e.classList.contains('phs'),e.dataset.phs||'',e.classList.contains('ph'),getComputedStyle(e).backgroundImage!=='none']:null})),all:W.filter(e=>e.classList.contains('phs')).length,ov:document.documentElement.scrollWidth>innerWidth+1}},[Q,F]);
 let r=await st(),ok=r.txt&&!r.ov&&r.sug.every((g,i)=>g.every(x=>x&&x[0]&&x[1]===F.sug[i][F.sug[i].length-1]&&!x[2]&&x[3]));
 // pencere: ilk dokunuş kelimenin kendi penceresi + "Öbek önerisi" satırı; satır öbek kartını kök biçimle açar
 const w0=F.sug[0][0];await p.evaluate(([Q,w0])=>[...document.querySelectorAll(Q)].find(e=>e.textContent===w0&&e.getClientRects().length).click(),[Q,w0]);await p.waitForTimeout(350);
 const pk=await p.evaluate(()=>{const k=document.querySelector('#lxpk'),bt=k&&k.querySelector('[data-a=phs]');return{w:k?k.querySelector('.lxpk-w').firstChild.textContent:'',b:bt?bt.querySelector('b').textContent:'',fit:k?k.getBoundingClientRect().right<=innerWidth&&k.getBoundingClientRect().left>=0:false}});
 // v869: satıra dokununca öbek tek dokunuşla 1. seviyeyle eklenir (kök biçim); çekimli biçim artık GERÇEK öbek (ph), öteki öneri duruyor
 await p.evaluate(()=>document.querySelector('#lxpk [data-a=phs]')&&document.querySelector('#lxpk [data-a=phs]').click());await p.waitForTimeout(1300);
 const card=await p.evaluate(([L,k])=>{const w=D.words[L+':'+k];return w&&w.s===1&&(w.lv||1)===1?k:''},[L,F.add]);
 ok=ok&&pk.w===w0&&pk.b===F.add&&pk.fit&&card===F.add;
 const r2=await st();ok=ok&&r2.sug[0].every(x=>x&&!x[0]&&x[2])&&r2.sug[1].every(x=>x&&x[0]);
 // ayar kapalı: öneri yok
 await p.evaluate(()=>lxLSet('rp','phSug',false));await p.waitForTimeout(1200);const r3=await st();ok=ok&&r3.all===0&&r3.sug[0].every(x=>x&&x[2]);
 ok=ok&&!p._err.length;console.log((ok?'ok   ':'FAIL ')+L+' '+S+(ok?'':' '+JSON.stringify({r,pk,card,r2,r3})+p._err.join('|')));if(!ok)bad.push(L+':'+S);await ctx.close()}
// v869: öbek ilk görüldüğü ders bitince başka derste önerilmez; ders bitmeden önerilmeye devam eder. Yeni öbek kartında "Ekle" düğmesi 1. seviyeyle ekler.
for(const L of Object.keys(FX)){const F=FX[L],ctx=await b.newContext({serviceWorkers:'block',viewport:{width:412,height:915}}),p=await open(ctx,L,'scroll',F.t);
 const n=()=>p.evaluate(Q=>[...document.querySelectorAll(Q)].filter(e=>e.classList.contains('phs')).length,Q);
 const two=async done=>{await p.evaluate(([t,L,done])=>{D.texts[0].done=done;D.texts.push({id:'x2',l:L,n:'T2',t,trs:null});cur=D.texts.length-1;tab='lesson';mode='scroll';draw()},[F.t,L,done]);await p.waitForTimeout(900);const v=await n();await p.evaluate(()=>{D.texts.pop();cur=0;draw()});await p.waitForTimeout(600);return v};
 const n0=await n(),open2=await two(false),done2=await two(true);
 // kart: sürükleyerek seçilen yeni öbekte "Ekle"
 await p.evaluate(Q=>{const W=[...document.querySelectorAll(Q)];card(W[0].textContent+' '+W[1].textContent,D.texts[0].t,D.texts[0].l,{one:()=>{}})},Q);await p.waitForTimeout(500);
 const ad=await p.evaluate(()=>{const a=document.querySelector('#sh #lqadd');if(!a)return null;const r=a.getBoundingClientRect(),s=document.querySelector('#sh .lq').getBoundingClientRect(),w=document.querySelector('#sh .lqw').textContent;a.click();return{sym:Math.abs((r.left-s.left)-(s.right-r.right))<2,h:r.height,w}});await p.waitForTimeout(500);
 const sv=ad?await p.evaluate(([L,w])=>{const e=D.words[L+':'+w.toLowerCase()];return!!e&&e.s===1&&(e.lv||1)===1&&!document.querySelector('#sh #lqadd')},[L,ad.w]):false;
 const ok=n0>0&&open2===n0&&done2===0&&!!ad&&ad.sym&&ad.h>=44&&sv&&!p._err.length;console.log((ok?'ok   ':'FAIL ')+'seen/ekle '+L+(ok?'':' '+JSON.stringify({n0,open2,done2,ad,sv})+p._err.join('|')));if(!ok)bad.push('seen:'+L);await ctx.close()}
// uzun bas + sürükle: altı anlamlı kelimede çerçeve anlamı içine almaz; sayfa çevrilmez; kesilen dokunuş takılı çerçeve bırakmaz
for(const S of['paged','scroll','vscroll','vpage']){const ctx=await b.newContext({serviceWorkers:'block',viewport:{width:412,height:915},hasTouch:true,isMobile:true});
 const t='Venture capital – it\'s so exciting right now.',p=await open(ctx,'en',S,t,"D.words['en:venture']={w:'venture',l:'en',s:1,lv:4,tr:'girişim'}");
 const pos=await p.evaluate(Q=>{const W=[...document.querySelectorAll(Q)].filter(e=>e.getClientRects().length),r=t=>{const e=W.find(x=>x.textContent===t).getBoundingClientRect();return[e.x+e.width/2,e.y+10]};return{a:r('Venture'),b:r('capital')}},Q);
 const cdp=await ctx.newCDPSession(p),T=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(q=>({x:q[0],y:q[1]}))});
 await T('touchStart',[pos.a]);await p.waitForTimeout(500);await T('touchMove',[[pos.a[0]+10,pos.a[1]]]);await T('touchMove',[pos.b]);await p.waitForTimeout(120);
 const mid=await p.evaluate(Q=>{const e=[...document.querySelectorAll(Q)].find(x=>x.textContent==='Venture'&&x.getClientRects().length),c=getComputedStyle(e),f=getComputedStyle(e,'::before');return{n:document.querySelectorAll('.w.lx-drag').length,gl:e.classList.contains('hasgl'),ow:c.outlineStyle,fh:parseFloat(f.height),eh:e.getBoundingClientRect().height,fs:parseFloat(c.fontSize)}},Q);
 await T('touchEnd',[]);await p.waitForTimeout(600);
 const fin=await p.evaluate(()=>({card:(document.querySelector('#sh .lqw')||{}).textContent||'',stuck:document.querySelectorAll('.w.lx-drag').length,done:/Ders tamamlandı/.test(document.body.textContent)}));
 let ok=mid.n===2&&mid.gl&&mid.ow==='none'&&mid.fh>0&&mid.fh<mid.fs*1.7&&mid.fh<mid.eh-4&&fin.card.trim()==='Venture capital'&&!fin.stuck&&!fin.done;
 // ikinci parmak: çerçeve takılı kalmaz
 await p.evaluate(()=>{try{window._cardClose&&window._cardClose()}catch(_){}const s=document.querySelector('#sh');if(s)s.remove()});await p.waitForTimeout(300);
 await T('touchStart',[pos.a]);await p.waitForTimeout(500);await T('touchMove',[pos.b]);await p.waitForTimeout(100);await T('touchStart',[pos.b,[pos.b[0]+60,pos.b[1]+200]]);await p.waitForTimeout(100);
 const two=await p.evaluate(()=>document.querySelectorAll('.w.lx-drag').length);await T('touchEnd',[]);await p.waitForTimeout(300);
 ok=ok&&two===0&&!p._err.length;console.log((ok?'ok   ':'FAIL ')+'drag '+S+(ok?'':' '+JSON.stringify({mid,fin,two})+p._err.join('|')));if(!ok)bad.push('drag:'+S);await ctx.close()}
console.log(bad.length?'FAIL '+bad.join(','):'PASS');await b.close();process.exit(bad.length?1:0)})();
