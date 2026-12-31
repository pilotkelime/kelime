const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({args:['--no-sandbox']});
try{for(const [width,height,theme] of [[360,740,'light'],[390,844,'dark'],[800,1280,'light'],[740,360,'dark']]){
 const p=await b.newPage({viewport:{width,height},serviceWorkers:'block',isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
 await p.goto('http://localhost:8123');const ready=()=>p.waitForFunction(()=>window.booted&&window.plFinAdd);await ready();
 await p.evaluate(theme=>{setAppLang('en');go('settings');pickTheme(theme)},theme);
 const shot=async n=>{await p.waitForTimeout(300);if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+n+width+'.png'})};
 await shot('settings');
 const fit=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('.lx-pref-links button,#lxCreate button')].every(e=>e.offsetHeight>=44&&e.scrollWidth<=e.clientWidth+1));
 assert(await fit());
 for(let i=0;i<6;i++){await p.locator('.lx-pref-links button').nth(i).click();await p.waitForTimeout(320);const y=(await p.locator('#lxPref'+i).boundingBox()).y;assert(y>=0&&y<height-45,width+' jump '+i+' '+y)}
 await p.evaluate(()=>{goHome();lxOpenCreate()});await shot('create');assert(await fit(),width+' create');
 assert.equal(await p.locator('#lxCreate .lx-crow').count(),6);
 await p.locator('#lxCreate .lx-crow').last().click();assert.equal(await p.locator('#lxCreate .lx-crow').count(),3);
 await p.locator('#lxImportBack').click();await p.locator('#lxCreate .lx-add-close').click();
 assert.equal(await p.locator('#lxCreate').count(),0);
 await p.evaluate(async()=>{
  const x={l:'en',n:'Luke test',t:'A sentence with enough words for a podcast. '.repeat(2000)};
  D.courses=['a','b'].map(id=>({l:'en',n:'Podcast',id}));
  D.texts=[{...x,id:'media',c:'a',lqid:7100000034001,au:'https://example.org/a.mp3',yt:'youtube',cues:[{s:0,e:2}],trs:{1:'iki'}},{...x,id:'middle',c:'b',pg:1},{...x,id:'read',c:'b',pg:9,trs:{0:'bir'}}];
  D.recent=['media','read'];D.last='middle';D.playlists={en:{ids:['read','media','middle'],i:1,lists:[{id:'a',ids:['media']},{id:'b',ids:['middle']}],on:'a'}};
  ensureCourses();await flush()
 });
 await p.reload();await ready();
 const state=await p.evaluate(()=>{const t=D.texts[0],q=D.playlists.en;
 return [D.texts.length,t.id,t.pg,t.au,t.yt,t.lqid,t.cues?.length,t.trs,D.recent,D.last,q.ids,q.i,q.lists.map(z=>z.ids),plView('en').includes('Luke test')]});
 assert.deepEqual(state,[1,'read',9,'https://example.org/a.mp3','youtube',7100000034001,1,{0:'bir',1:'iki'},['read'],'read',['read'],0,[['read'],['read']],true]);
 assert.deepEqual(errors,[]);await p.close();console.log('PASS',width,theme)
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
