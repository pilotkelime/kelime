// Y5. Isolated browser context, no real data. Count full text reads rather than timing CI.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({args:['--no-sandbox']});
 try{
 for(const colorScheme of ['light','dark']){
  const p=await b.newPage({viewport:{width:390,height:844},colorScheme,serviceWorkers:'block'});
  await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
  const r=await p.evaluate(()=>{
   let reads=0;
   D.courses=[{id:'c',l:'en',n:'One'},{id:'d',l:'en',n:'Two'}];D.gone=[];
   const make=(id,n,t,c='c')=>({id,n,t,c,l:'en'});
   D.texts=Array.from({length:120},(_,i)=>({...make('row'+i,'Unit '+(i%3),''),get t(){reads++;return 'A rather long text for reading. '.repeat(150)+i}}));
   ensureCourses();const n=D.texts.length,first=reads;reads=0;ensureCourses();const again=reads;
   const long='This is the same lesson with different spacing.';
   D.courses.push({id:'d',l:'en',n:'Two'});
   D.texts=[make('a','A',long),{...make('b','A',long.toUpperCase()),pg:5},make('c','A',long+'!'),
    {...make('s','Short','Hi'),yt:'one'},{...make('t','Short','Hi'),yt:'two'},
    make('f',' unit ',long,'d'),{...make('g','UNIT',long),done:true},
    {...make('h','Unit',long,'d'),cp:true}];
   D.last='f';D.recent=['f','g'];D.playlists={en:{ids:['f','g']}};
   ensureCourses();
   return {n,first,again,ids:D.texts.map(x=>x.id),last:D.last,recent:D.recent,playlist:D.playlists.en.ids};
  });
  assert.equal(r.n,120);assert(r.first<=480 && r.again<=240,JSON.stringify(r));
  assert.deepEqual(r.ids,['b','c','s','t','g','h']);assert.equal(r.last,'g');
  assert.deepEqual(r.recent,['g']);assert.deepEqual(r.playlist,['g']);
  console.log(colorScheme,r);await p.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
