// v1212 (O95): elle sayfa çevrilince / kaydırılınca üstteki numara ve çizgi bakılan yeri gösterir; çalan cümleye dönünce çalanı
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright'),assert=require('assert');
(async()=>{const b=await chromium.launch({args:['--no-sandbox']}),er=[];
for(const l of['en','de','ru'])for(const m of['page','scroll']){const p=await(await b.newContext({viewport:{width:412,height:838},serviceWorkers:'block'})).newPage();p.on('pageerror',e=>/serviceWorker|sandbox/.test(e.message)||er.push(e.message));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
const r=await p.evaluate(async([l,m])=>{const W=ms=>new Promise(r=>setTimeout(r,ms));const L=Array.from({length:120},(_,i)=>({en:'This is a sentence about rivers and hills ',de:'Das ist ein Satz über Flüsse und Berge ',ru:'Это предложение о реках и горах '})[l]+i+'.');
 D.words={};D.courses=[{id:'c',n:'K',l}];D.texts=[{id:'t',l,c:'c',n:'B',t:L.join('\n'),au:'x',cues:L.map((t,i)=>({a:i*3,b:i*3+3,t}))}];D.vlMode=m;DV++;setAppLang(l);openL(0);await W(1200);
 const S=()=>({n:+document.getElementById('vprog-count').textContent.split('/')[0],w:parseFloat(document.getElementById('vprog').style.width)||0,pg:vlPg,v:vlTopRow()});const o=[S()];
 const ileri=async()=>{if(m==='page')vlPage(1);else{vlUserScroll();const sc=document.getElementById('vlscroll');(sc&&sc.scrollHeight>sc.clientHeight+4?sc:window).scrollBy(0,400)}await W(800)};
 for(let i=0;i<3;i++){await ileri();o.push(S())}
 vlSmooth(0,1,D.texts[0].cues);o.push(S());/* çalan ses bakılan yeri bozmaz */
 if(m==='page'){vlPage(-1);await W(800);o.push(S());for(let i=0;i<60&&vlPg<vlPgCount()-1;i++){vlPage(1);await W(30)}await W(800);const son=S();vlFree=0;vlShowAny(0,true);vlViewProg();await W(500);return{o,son,don:S()}}
 vlFree=0;vlShowAny(0,true);vlViewProg();await W(900);return{o,don:S()}},[l,m]);
 const k=l+' '+m+' '+JSON.stringify(r);assert.strictEqual(r.o[0].n,1,k);
 for(let i=1;i<4;i++){assert(r.o[i].n>r.o[i-1].n&&r.o[i].w>r.o[i-1].w,'numara ve çizgi ilerler '+k);assert.strictEqual(r.o[i].n,r.o[i].v+1,'bakılan cümle '+k);assert(Math.abs(r.o[i].w-100*r.o[i].v/120)<.2,k)}
 assert.deepStrictEqual([r.o[4].n,r.o[4].w],[r.o[3].n,r.o[3].w],k);if(m==='page'){assert(r.o[5].n<r.o[4].n,'geri çevirince azalır '+k);assert.deepStrictEqual([r.son.n,r.son.w],[120,100],'son sayfa '+k)}
 assert.strictEqual(r.don.n,1,'çalana dönünce '+k);await p.close()}
assert.deepStrictEqual(er,[]);await b.close();console.log('PASS elle-sayfa-ilerleme')})().catch(e=>{console.error(String(e&&e.stack||e).slice(0,1500));process.exit(1)});
