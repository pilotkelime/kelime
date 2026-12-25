// v929: videomap.js'deki ders Keşfet kataloğunda Video sayılır; tablo biçimi sağlam.
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');const assert=require('assert');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),p=await b.newPage();await p.route(/googleapis|youtube|accounts\.google/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async()=>{const bad=[];let n=0;for(const l in LX_VIDMAP)for(const i in LX_VIDMAP[l]){n++;if(!/^\d+$/.test(i)||!/^~?[\w-]{11}$/.test(LX_VIDMAP[l][i]))bad.push(i)}
 const db=await new Promise((o,e)=>{const q=indexedDB.databases();q.then(o,e)});return{n,bad,langs:Object.keys(LX_VIDMAP),cand:[lxVidCand({l:'en',lqid:27045690}),lxVidCand({l:'el',lqid:5303500}),lxVidCand({l:'en',lqid:1376254})]}});
assert(!r.bad.length&&r.n>=562,JSON.stringify(r));assert.deepEqual(r.cand,['bywWgD9yJq0','DehMAG21WpQ','']);
const src=require('fs').readFileSync(__dirname+'/../depo.js','utf8').match(/const vidMark=.*\n/)[0];const m=new Function('LX_VIDMAP',src+'return vidMark')({en:{5:'x'}});const d=m({courses:[{l:'en',les:[[5,'a',1,1],[6,'b',1,1]]},{l:'fr',les:[[5,'c',1,0]]}]});assert.deepEqual(d.courses.map(c=>c.les.map(x=>x[3])),[[2,1],[0]]);
await b.close();console.log('OK',r.n)})().catch(e=>{console.error(e.message);process.exit(1)});
