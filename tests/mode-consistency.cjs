// Okuma tercihleri (yazı tipi, kalınlık, boyut, satır aralığı) tüm modlarda aynı sonucu vermeli
const {chromium}=require(process.env.PLAYWRIGHT_PATH);const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'})).newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1000);
const T='Wohin willst du? Ich gehe jetzt nach Hause. Das ist gut. Wir sehen uns morgen.';
const fonts=['system','sans','rounded','serif','book','mono','hand','fun','cond','thin','ital','wide'];
for(const [font,weight,size,line] of fonts.map((f,i)=>[f,i%2?'bold':'normal',17+i%4*4,[1.4,1.65,2][i%3]])){
 const sig={};
 for(const m of ['scroll','page','sent','rread','rsent']){
  await p.evaluate(async([m,T,font,weight,size,line])=>{const vid=m[0]!=='r';D.courses=[{id:'c',n:'K',l:'de'}];D.texts=[{id:'t',l:'de',c:'c',n:'V',t:T,cues:vid?[{a:10,b:13,t:'Wohin willst du?'},{a:13,b:16,t:'Ich gehe jetzt nach Hause.'},{a:16,b:19,t:'Das ist gut.'},{a:19,b:22,t:'Wir sehen uns morgen.'}]:undefined,yt:vid?'abc':undefined}];D.words={};D.vlMode=vid?m:undefined;D.readerPrefs={font,weight,size,line,theme:'app'};save();setAppLang('de');cur=0;openL(0);await new Promise(r=>setTimeout(r,700));if(vid){vlIdx=0;if(m==='sent')vlSentShow(0)}else if(m==='rsent'){mode='sent';D.texts[0].si=0;sentMode(D.texts[0])}await new Promise(r=>setTimeout(r,150))},[m,T,font,weight,size,line]);
  sig[m]=await p.evaluate(()=>{const e=document.querySelector('#vsent .vt .w,#vpage .w,#vls .vs .w,#txt .w');const c=getComputedStyle(e);return[c.fontFamily,c.fontWeight,c.fontSize,c.lineHeight,c.letterSpacing,c.fontStyle].join('|')})}
 const vals=[...new Set(Object.values(sig))];console.log(font,weight,size,line,vals.length===1?'ok':JSON.stringify(sig));
 assert.ok(vals.length===1,'modlar arasında fark: '+font+' '+JSON.stringify(sig))}
console.log('OK mode-consistency');await b.close()})().catch(e=>{console.error(e.message||e);process.exit(1)});
