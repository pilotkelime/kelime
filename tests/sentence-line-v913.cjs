// v913 (Pilot, 24.12): cümle çizgisi, altındaki anlam kelimeden GENİŞ olsa da satır boyunca tek parça ve tek kalınlıktadır (dört yüzey, en/de/ru, açık/koyu).
// Ölçüm: ekran görüntüsünde satırın ilk ve son kelimesi arasındaki her sütunda çizgi rengi aranır.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const FX={de:{s:'Oh, und könnt ihr mir noch ein Hähnchen, drei Gurken und ein Pfund Tomaten mitbringen?',g:{'könnt':['-ebilir misiniz',3],ihr:['ona uzun anlam',4],noch:['hâlâ',4],drei:['üç',4],'hähnchen':['tavuk',1],gurken:['salatalıklar',1],pfund:['yarım kilo',1],mitbringen:['yanında getirmek',1]}},
en:{s:'Oh, and can you go up to my old aunt with ten eggs and a big bag of red apples today?',g:{can:['-ebilir misiniz',3],up:['yukarıya doğru',4],my:['benim',4],aunt:['teyze, hala',1],eggs:['yumurtalar',2],bag:['alışveriş çantası',1],red:['kırmızı renkli',1]}},
ru:{s:'Ну а вы не могли бы мне ещё купить три яйца и сок для дома сегодня вечером?',g:{вы:['siz hepiniz',3],мне:['bana doğru',4],три:['üç tane',4],сок:['meyve suyu',1],дома:['ev için olan',1]}}};
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let bad=0;
for(const L of Object.keys(FX))for(const dark of [0,1]){const p=await(await b.newContext({serviceWorkers:'block',viewport:{width:412,height:915},deviceScaleFactor:3,colorScheme:dark?'dark':'light'})).newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.route(/translate|wiktionary|youtube|googleapis|accounts\.google/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 for(const m of ['scroll','page','sent','txt']){for(const hl of [true,false]){
  await p.evaluate(([L,F,m,hl])=>{D.lang=L;D.vtr=true;D.words={};for(const w in F.g)D.words[L+':'+w]={w,l:L,s:1,lv:F.g[w][1],tr:F.g[w][0]};
   D.readerPrefs={gloss:'all',wordStyle:'sentence',sentHl:hl};applyReaderPrefs();const c=[F.s,F.s];
   if(m==='txt'){D.texts=[{id:'x',l:L,n:'T',t:c.join(' ')}];cur=0;mode='read';tab='lesson';draw()}
   else{D.texts=[{id:'x',l:L,n:'T',t:c.join(' '),trs:['Çeviri satırı burada durur.','Çeviri satırı burada durur.'],au:'x',cues:c.map((s,i)=>({t:s,a:i*5,e:i*5+5,tr:'Çeviri satırı burada durur.'}))}];cur=0;D.vlMode=m;tab='vlesson';draw()}},[L,FX[L],m,hl]);
  await p.waitForTimeout(900);
  await p.evaluate(()=>{const s=document.querySelector('#txt .ss,#vls .vs');if(s)s.classList.add('on')});
  await p.addStyleTag({content:'#vlpen2,.vctl,#vlpg{visibility:hidden!important}'});await p.waitForTimeout(120);
  const q=await p.evaluate(()=>{const e=document.querySelector('#txt .ss.on,#vsent .lxcl,#vls .vs.on .vt,#vpage .vps.on>.vt');if(!e)return null;const c=getComputedStyle(e),rows={};
   e.querySelectorAll('.w').forEach(w=>{const g=document.createRange();g.selectNodeContents(w);const r=g.getClientRects()[0],k=Math.round(r.top/12);const o=rows[k]=rows[k]||{l:1e9,r:0,t:r.top,b:r.bottom};o.l=Math.min(o.l,r.left);o.r=Math.max(o.r,r.right)});
   const d=document.createElement('i');d.style.color='var(--ac,#0d7e80)';document.body.append(d);const col=getComputedStyle(d).color.match(/[\d.]+/g).map(Number);d.remove();
   return{sel:e.className+'/'+e.parentElement.id,disp:c.display,pad:c.padding,bg:c.backgroundColor,rad:c.borderRadius,col,wide:[...e.querySelectorAll('.w')].filter(w=>parseFloat(w.style.marginLeft)>1).length,rows:Object.values(rows),H:innerHeight,ov:document.documentElement.scrollWidth-innerWidth}});
  const png=await p.screenshot({path:`/tmp/sl-${L}-${m}-${dark}${hl?1:0}.png`});
  const R=q&&await p.evaluate(async([u,q])=>{const i=new Image;i.src=u;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);const k=i.width/innerWidth,out=[];
   for(const r of q.rows){if(r.b+14>q.H-150)continue;const y0=Math.round((r.b-6)*k),h=Math.round(18*k),a=Math.round((r.l+3)*k),z=Math.round((r.r-3)*k),d=x.getImageData(a,y0,z-a,h).data,W=z-a,T={};let gap=0;
    for(let X=0;X<W;X++){let n=0,best=0;for(let Y=0;Y<h;Y++){const o=(Y*W+X)*4;if(Math.abs(d[o]-q.col[0])+Math.abs(d[o+1]-q.col[1])+Math.abs(d[o+2]-q.col[2])<40){n++;best=Math.max(best,n)}else n=0}if(!best)gap++;T[best]=(T[best]||0)+1}
    out.push({gap:+(gap/k).toFixed(1),th:Object.entries(T).filter(e=>e[1]>2&&e[0]>0).map(e=>+e[0])})}return out},['data:image/png;base64,'+png.toString('base64'),q]);
  const ok=q&&q.wide>0&&R.length&&R.every(r=>r.gap===0&&Math.max(...r.th)-Math.min(...r.th)<=1)&&q.ov<=0&&!err.length;
  console.log((ok?'ok   ':'FAIL ')+[L,m,dark?'koyu':'açık',hl?'zemin':'-'].join(' ')+(ok?'':' '+JSON.stringify({q:q&&{...q,rows:q.rows.length},R,err})));if(!ok)bad++}}
 await p.close()}
console.log(bad?'FAIL':'PASS');await b.close();process.exit(bad?1:0)})();
