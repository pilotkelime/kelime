// O32: grading the form must not grade an unrelated sense of its lemma.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({args:['--no-sandbox']});
 try{
 for(const theme of ['light','dark']){
  const page=await browser.newPage({viewport:{width:372,height:768},serviceWorkers:'block',colorScheme:theme});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
  await page.goto('http://localhost:8123/index.html');
  await page.waitForFunction(()=>window.booted&&window.lxHaz);
  await page.evaluate(theme=>{
   setAppLang('de');document.body.classList.toggle('dark',theme==='dark');
   const s='Erst trainieren wir, dann wird gespielt.',tr='Önce antrenman yapıyoruz, sonra oyun oynanıyor.';
   D.texts=[{id:'nicos',l:'de',n:'Nicos Weg',t:s,cues:[{t:s,s:0,e:4,tr}],trs:{0:tr}}];
   cur=0;tab='vlesson';D.ctxSense={};D.rdAutoKnown=false;
   D.words={'de:werden':{w:'werden',l:'de',s:1,lv:1,tr:'-ilmek / olacak, oluyor / dönüşmek / hâline gelmek',sl:{0:2,1:1,2:4,3:5}},
    'de:wird':{w:'wird',l:'de',s:1,lv:1,lem:'de:werden',hint:'werden',tr:'olacak, oluyor / edilmek'}};
   DV++;window.lwFilter='lq';lessonWordsPanel();
  },theme);
  const badge=page.locator('.lesson-words-list:not(.lw-res) [data-k="lq"] .lvc').first();
  await page.waitForTimeout(450);
  assert.equal(await badge.innerText(),'1');
  await badge.click();
  await page.locator('#lvp3 [data-q="3"]').click();
  await page.waitForSelector('#undob');
  await page.waitForTimeout(200);
  const check=()=>page.evaluate(()=>[lessonWordRows(D.texts[0])[0]?.lv,...Object.values(D.words['de:werden'].sl)]);
  assert.deepEqual(await check(),[3,2,3,4,5]);
  assert.equal(await badge.innerText(),'3');
  assert.match(await page.locator('#undob span').innerText(),/wird \(olacak\).*3/);
  await page.locator('#undob button').click();
  await page.waitForTimeout(400);
  assert.deepEqual(await check(),[1,2,1,4,5]);
  assert.equal(await badge.innerText(),'1');
  // A second grade must touch only the same sense, even when marked known.
  await badge.click();await page.locator('#lvp3 [data-q="5"]').click();
  await page.waitForTimeout(400);
  assert.deepEqual((await check()).slice(1),[2,5,4,5]);
  const untouched=await page.evaluate(()=>{
   const word={w:'Testwort',l:'de',s:1,lv:1,tr:'bir / iki / üç',sl:{0:1,1:2,2:4}};
   D.words['de:testwort']=word;
   const row={key:'de:testwort',t:'Testwort',b:word,w:word,ri:-1,si:-1,st:'Ein Testwort.',trs:'',m:'belirsiz'};
   const before=JSON.stringify(word);
   lxQuickLevel(row.t,row.st,'de',5,undefined,row.key,undefined,undefined,row);
   return before===JSON.stringify(D.words[row.key]);
  });
  assert(untouched);
  assert.deepEqual(errors,[]);await page.close();console.log('PASS',theme);
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
