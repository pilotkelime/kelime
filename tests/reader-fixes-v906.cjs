// v906 (Pilot'un ekran görüntüleri): cümle çizgisi anlamlı kelimede kesilmez; öbek çerçevesi yalnız kelimeyi sarar; "All:" konuşmacı adı değildir;
// ders kelimelerinden açılan kart kapanınca aynı listeye (süzgeç, arama, kaydırma) dönülür; "front" satırı öbeğin anlamını gösterir.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
const FX={en:{all:'All',n:'Harry',ph:'get back to',t:["I'll get back to you soon.","He sat in front of me."]},de:{all:'Alle',n:'Jonas',ph:'warten auf',t:['Wir warten auf dich heute.','Das ist zum Beispiel gut.']},ru:{all:'Все',n:'Иван',ph:'потому что',t:['Он знал потому что читал.','Он имел в виду это.']}};
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});let bad=0;
for(const L of Object.keys(FX)){const F=FX[L],p=await(await b.newContext({serviceWorkers:'block',viewport:{width:412,height:915},deviceScaleFactor:2})).newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.route(/translate|wiktionary|youtube|googleapis|accounts\.google/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
 await p.evaluate(([L,F])=>{D.lang=L;D.words={};const c=[...F.t,F.all+': Aa bb!',F.all+': Bb aa!',F.n+': Aa bb!',F.n+': Bb aa!'];D.words[L+':'+F.ph]={w:F.ph,l:L,s:1,lv:1,tr:'anlam'};
  for(let i=0;i<30;i++){const w='zza'+String.fromCharCode(97+i%26)+(i>25?'q':'');D.words[L+':'+w]={w,l:L,s:1,lv:1,tr:'t'+i};c.push('Aa '+w+'.')}
  if(L==='en')D.words['en:front']={w:'front',l:L,s:1,lv:4,tr:'liderliğini yapmak'};
  D.readerPrefs={gloss:'all',wordStyle:'sentence',sentHl:true};applyReaderPrefs();D.texts=[{id:'x',l:L,n:'T',t:c.join(' '),au:'x',cues:c.map((s,i)=>({t:s,a:i,e:i+1}))}];cur=0;D.vlMode='scroll';tab='vlesson';draw()},[L,F]);await p.waitForTimeout(1300);
 const line=await p.evaluate(()=>{const r=document.querySelector('#vls .vs.on');if(!r)return null;const g=r.querySelector('.w.hasgl');const a=getComputedStyle(g),z=getComputedStyle(r.querySelector('.vt'));return[g.textContent,a.textDecorationLine,a.textDecorationColor===z.textDecorationColor,a.textUnderlineOffset===z.textUnderlineOffset]});
 await p.screenshot({path:`/tmp/fix-${L}.png`,clip:{x:0,y:0,width:412,height:420}});
 const w0=F.ph.split(' ')[0];await p.evaluate(w=>[...document.querySelectorAll('.w.ph')].find(e=>e.textContent===w).click(),w0);await p.waitForTimeout(500);
 await p.evaluate(()=>document.querySelector('#lxpk [data-a=ph]')?.click());await p.waitForTimeout(500);const fr=await p.evaluate(()=>{const f=document.querySelector('.lxph-box');if(!f)return null;const w=document.querySelector('.w.ph'),r=w.getBoundingClientRect(),q=f.getBoundingClientRect(),fs=parseFloat(getComputedStyle(w).fontSize);return{h:q.height,fs,top:q.top<=r.top,out:r.bottom-q.bottom}});
 await p.screenshot({path:`/tmp/fr-${L}.png`,clip:{x:0,y:0,width:412,height:420}});
 await p.evaluate(()=>{const k=document.querySelector('#lxpk');if(k)k.remove();document.querySelectorAll('.lxph-box').forEach(e=>e.remove())});
 const nm=await p.evaluate(([L,F])=>{const S=lxSpeakers(D.texts[0]);return[S.has(F.all.toLowerCase()),S.has(F.n.toLowerCase())]},[L,F]);
 await p.evaluate(()=>{window.lwFilter='lq';lessonWordsPanel()});await p.waitForTimeout(500);
 const front=await p.evaluate(()=>{const e=[...document.querySelectorAll('.lesson-words-list [data-k="lq"]')].find(e=>e.querySelector('b').textContent==='front');return e?e.querySelector('small').textContent:''});
 const before=await p.evaluate(()=>{const l=document.querySelector('.lesson-words-list');l.scrollTop=300;return l.scrollTop});
 await p.evaluate(()=>[...document.querySelectorAll('.lesson-words-list [data-k="lq"]')][12].click());await p.waitForTimeout(700);
 const card=await p.evaluate(()=>[!!document.querySelector('#sh .lq'),!!document.querySelector('.lesson-words-sheet')]);await p.evaluate(()=>window._cardClose());await p.waitForTimeout(700);
 const back=await p.evaluate(()=>[!!document.querySelector('#sh .lq'),!!document.querySelector('.lesson-words-sheet'),window.lwFilter,(document.querySelector('.lesson-words-list')||{}).scrollTop]);
 // arama açıkken de aynı aramaya dönülür
 await p.fill('.lw-sr input','zzac');await p.waitForTimeout(400);await p.evaluate(()=>document.querySelector('.lw-res [data-j],.lw-res [data-k]').click());await p.waitForTimeout(600);await p.evaluate(()=>window._cardClose());await p.waitForTimeout(600);
 const srch=await p.evaluate(()=>{const s=document.querySelector('.lesson-words-sheet');return s?[s.querySelector('.lw-sr input').value,s.querySelector('.lw-res').hidden]:null});
 // Kapat derse döner; metinden açılan kart listeyi AÇMAZ
 await p.evaluate(()=>document.querySelector('#sh2').remove());await p.evaluate(()=>card(D.texts[0].t.split(' ')[1],D.texts[0].t,D.lang));await p.waitForTimeout(400);await p.evaluate(()=>window._cardClose());await p.waitForTimeout(500);const no=await p.evaluate(()=>!!document.querySelector('.lesson-words-sheet'));
 const ok=line&&line[1]==='underline'&&line[2]&&line[3]&&fr&&fr.top&&fr.h<fr.fs*1.7&&fr.out>4&&!nm[0]&&nm[1]&&(L!=='en'||/^in front of · /.test(front))&&before>0&&card[0]&&!card[1]&&!back[0]&&back[1]&&back[2]==='lq'&&Math.abs(back[3]-before)<3&&srch&&srch[0]==='zzac'&&!srch[1]&&!no&&!err.length;
 console.log((ok?'ok   ':'FAIL ')+L+(ok?'':' '+JSON.stringify({line,fr,nm,front,before,card,back,srch,no,err})));if(!ok)bad++}
console.log(bad?'FAIL':'PASS');await b.close();process.exit(bad?1:0)})();
