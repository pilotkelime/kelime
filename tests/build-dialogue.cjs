const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});
 try{
  const p=await b.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});
  await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
  await p.goto('http://localhost:8123/index.html');
  await p.waitForFunction(()=>window.booted);
  for(const theme of ['light','dark']){
   const result=await p.evaluate(theme=>{
    document.documentElement.dataset.theme=theme;
    window.speak=()=>{};
    if(!document.querySelector('#p'))document.body.insertAdjacentHTML('beforeend','<div id="p"></div>');
    const t='– Wie oft trainiert ihr?',tr='– Ne sıklıkla antrenman yapıyorsunuz?';
    const lesson={l:'de',n:'Training',t,cues:[{t,tr,a:0,b:3}]};
    tab='study';mode='build';lessonWordStudy={lesson,sent:{kind:'cues',i:0}};q=null;
    sbLessonPlay(document.querySelector('#p'),lessonWordStudy);
    const bank=q.sb.tk.slice(),ask=document.querySelector('.sb-askt').textContent;
    for(let i=0;i<bank.length;i++)sbPick(i);
    sbCheck(false);
    return [bank,ask,q.sbOk,lesson.cues[0].t,sbChunks('- So zweimal im Monat?'),sbChunks('—Как у вас дела?'),sbChunks('A well-known word – yes.'),sbDialogue('-5 °C')];
   },theme);
   assert.deepEqual(result,[['Wie','oft','trainiert','ihr?'],'Ne sıklıkla antrenman yapıyorsunuz?',true,'– Wie oft trainiert ihr?',['So','zweimal','im','Monat?'],['Как','у','вас','дела?'],['A','well-known','word –','yes.'],'-5 °C']);
  }
 }finally{await b.close()}
})();
