// Exercise the real dictionary row click and sheet output with a small DOM stub.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('lingq.js','utf8'),dict=fs.readFileSync('lemma.js','utf8');
const lines=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)+a.length));
const words={},imgs=['article','music','road'],tr=['bir','La notası','otoyol'],ex=['A book','Play an A','Take the A road'];
words['en:a']={w:'A',s:1,tr:tr.join(' / '),ex:ex.join(' / '),imgs};
tr.forEach((t,i)=>words['en:a#'+(i+1)]={w:'A',s:1,of:'en:a',sn:i+1,tr:t,ex:ex[i],img:imgs[i],imgs:[imgs[i]]});
const D={words,texts:[],df:{sv:'each'}},blank=()=>'',sh={querySelectorAll:()=>[]},els={'#sh':sh,'#z':{},'#sp':{},'#sug':{}};
const c=vm.createContext({D,window:{},tab:'dict',document:{querySelectorAll:()=>[]},$:s=>els[s]||null,esc:x=>String(x||''),dfo:()=>D.df,thumbObs:blank,lxCopy:blank,wkey:()=> 'en:a',sentenceOf:x=>x,encCtx:()=>null,findLemma:()=>null,lvW:w=>words[w.of]||w,syncLv:blank,lxIcon:blank,typoHtml:blank,seenPendingHtml:blank,dictLinks:blank,bold:x=>x,slPills:blank,fill:blank,bindSeen:blank,lxShOpen:blank,bindSl:blank,typoBind:blank,lxPnBtn:blank,lxShDrop:blank,draw:blank,save:blank,DV:0});
vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'..','langs.js'),'utf8'),c);/* v915: tek dil kaydı */
vm.runInContext([lines(dict,'function dictBind(','function dictMore('),lines(dict,'function lxRowOpen(','\n'),lines(src,'function dictSenseMedia','async function lookup'),lines(src,'function sentsOfW','function pairsHtml'),lines(src,'function pairsHtml','return h+\'<div id="str" hidden></div>\'}')+"return h+'<div id=\"str\" hidden></div>'}",src.split('\n').find(l=>l.startsWith('const senseList=')),lines(src,'function senseHtml(', '\n\n')].join('\n'),c);
function click(k){const row={dataset:{k},querySelector:()=>null,addEventListener(){},classList:{toggle(){}}};c.dictBind([row]);row.onclick({target:{closest:()=>null}});return sh.innerHTML}
const before=JSON.stringify(words);
for(let i=0;i<3;i++){
 const key='en:a#'+(i+1),html=click(key);
 assert.equal(c.window._sn.k,key);
 assert.deepEqual([...html.matchAll(/data-img="([^"]+)"/g)].map(m=>m[1]),[imgs[i]]);
 assert(!html.includes('pgrid'));assert(html.includes(ex[i]));
 tr.forEach((t,j)=>assert.equal(html.includes('class="atr">'+t+'</div>'),j===i));
 els['#z'].onclick();
}
assert.equal(JSON.stringify(words),before);
const second=words['en:a#2'];second.imgs=imgs.slice();second.img=imgs[0];
assert.deepEqual([...click('en:a#2').matchAll(/data-img="([^"]+)"/g)].map(m=>m[1]),['music']);
assert.equal(second.imgs.length,3);
second.imgs=[];second.img='';assert(!click('en:a#2').includes('data-img='));
second.img='manual';assert(click('en:a#2').includes('data-img="manual"'));
D.df.sv='one';const all=click('en:a');assert(all.includes('pgrid'));assert.equal((all.match(/data-img=/g)||[]).length,3);
console.log('PASS: split row -> single large image, meaning and example; legacy, missing, manual images; combined view and unchanged records');
