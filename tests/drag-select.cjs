// v394: uzun bas + sürükle ile çok kelimeli seçim (düz okuma ve sesli ders); kısa dokunuş tek kelime kartını açar
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const bad=[];
for(const S of['paged','vsent','vscroll']){const ctx=await b.newContext({serviceWorkers:'block',viewport:{width:420,height:850},hasTouch:true,isMobile:true});const p=await ctx.newPage();const err=[];p.on('pageerror',e=>err.push(e.message));
 await p.route(/translate|wiktionary|youtube|googleapis/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 await p.evaluate(S=>{D.lang='de';D.vtr=false;D.readerPrefs={gloss:'off'};const t='Ich habe heute keine Zeit für diese Sache.';const cues=[{t,a:0,e:3},{t:'Zweiter Satz hier.',a:3,e:6}];
  if(S==='paged'){D.texts=[{id:'x',l:'de',n:'T',t,trs:null}];tab='lesson';mode='read'}else{D.texts=[{id:'x',l:'de',n:'T',t,au:'x',cues}];D.vlMode=S==='vsent'?'sent':'scroll';tab='vlesson';mode='read'}cur=0;draw()},S);
 await p.waitForTimeout(900);
 const pos=await p.evaluate(()=>{const W=[...document.querySelectorAll('#txt .w,#vls .w,#vsent .w')];const r=t=>{const e=W.find(x=>x.textContent===t).getBoundingClientRect();return[e.x+e.width/2,e.y+e.height/2]};return{habe:r('habe'),keine:r('keine')}});
 const cdp=await ctx.newCDPSession(p);const T=(type,pt)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:pt[0],y:pt[1]}]});
 // uzun bas + sürükle
 await T('touchStart',pos.habe);await p.waitForTimeout(500);await T('touchMove',[pos.habe[0]+10,pos.habe[1]]);await T('touchMove',pos.keine);await p.waitForTimeout(120);
 const mid=await p.evaluate(()=>document.querySelectorAll('.w.lx-drag').length);await T('touchEnd');await p.waitForTimeout(500);
 const card=await p.evaluate(()=>(document.querySelector('#sh .lqw')||{}).textContent||'');
 const ok=mid===3&&/^habe heute keine$/i.test(card.trim())&&!err.length;if(!ok)bad.push(S+':'+mid+':'+card+':'+err.join('|'));console.log(S,mid,JSON.stringify(card));
 // kısa dokunuş: tek kelime
 await p.evaluate(()=>{if(window._cardClose)window._cardClose()});await p.waitForTimeout(300);
 await p.touchscreen.tap(pos.habe[0],pos.habe[1]);await p.waitForTimeout(400);
 const c2=await p.evaluate(()=>{const b=document.querySelector('#lxpk .lxpk-w');return b?b.firstChild.textContent:''});await p.evaluate(()=>{try{lxPeekClose()}catch(_){}});if(c2.trim()!=='habe')bad.push(S+' tap:'+c2);
 await ctx.close()}
console.log(bad.length?'FAIL '+bad.join(';'):'PASS');await b.close();process.exit(bad.length?1:0)})();
