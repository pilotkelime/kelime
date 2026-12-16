const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{performance}=require('node:perf_hooks');
const s=fs.readFileSync('lingq.js','utf8'),part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
function oldSentence(text,word){const re=new RegExp('(^|[^\\p{L}])'+word.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}])','iu');return((text.match(/[^.!?\n]+[.!?]*/g)||[]).find(x=>re.test(x))||'').trim()}
function oldPick(text,word,cur){const re=new RegExp('(^|[^\\p{L}])'+word.replace(/[.*+?^$${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}])','iu'),ss=(text.match(/[^.!?\n]+[.!?]*/g)||[]).map(x=>x.trim()).filter(x=>re.test(x));const c0=cur.trim();return ss.find(x=>x.includes(c0)||c0.includes(x))||ss.find(x=>x.includes(c0.slice(0,14)))||ss[0]||''}
let reads=0,activePanel=null,clock=0;const all=[];
const D={texts:all,words:{}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const c=vm.createContext({D,cur:0,lang:()=> 'en',esc,bold:esc,performance:{now(){clock+=1;return clock}},setTimeout,document:{querySelector(q){return activePanel}}});
vm.runInContext(part('function sentenceOf','function bold')+part('function pickSent','function encCtx')+part('function seenSnip','function playFrom')+part('const TYPO_OK=','function lxTypoCtx'),c);
c.findLemma=()=>null;
function panel(){let open=false;const b={setAttribute(k,v){this[k]=v}},body={textContent:''},p={isConnected:true,classList:{toggle(){return open=!open},contains(){return open},add(){open=true}},querySelector(q){return q==='.seenhd'?b:body},set outerHTML(v){this.html=v;this.isConnected=false;activePanel={classList:{add(){}},querySelector(){return b}}}};return {p,b,body}}
const same=(actual,expected)=>assert.equal(JSON.stringify(actual),JSON.stringify(expected));
(async()=>{
 for(const t of ['One plane. Then plane flew! Plane landed?','  Ruhe. Das Kind spielt. Ein Kind läuft.','No match.','carry on! Carry on later.','C++? C++ works.','   !','Кошка спит. Кошка ест.'])for(const w of ['plane','Kind','carry on','C++','Кошка','nonexistent'])for(const cur of ['','Then plane flew!','Plane landed? extra','Carry on later.','Das Kind spielt.','Кошка ест.']){assert.equal(c.sentenceOf(t,w),oldSentence(t,w));assert.equal(c.pickSent(t,w,cur),oldPick(t,w,cur))}
 console.log('PASS sentence selection matches prior behavior across languages and context priorities');
 for(let i=0;i<500;i++)all.push({id:'l'+i,l:i===499?'de':'en',n:'Lesson '+i,get t(){reads++;return ('Ordinary sentences without the requested vocabulary. ').repeat(100)+(i<3?' Target appears here.':'')}});
 const old=c.seenOthers('target','en',new Set(),4);assert.equal(old.length,3);const snapshot=JSON.stringify(old);reads=0;
 const p=panel();activePanel=p.p;
 assert(c.seenPendingHtml({},null).includes('Cümlelerim'));c.bindSeen({},null,'target','en');assert.equal(reads,0);
 console.log('PASS collapsed word sheet does not read any lesson text');
 const pending=p.b.onclick();assert.equal(p.body.textContent,'Cümleler aranıyor…');assert.equal(reads,0);await pending;
 assert(p.p.html.includes('Target appears here'));assert(p.p.html.includes('Lesson 2'));assert.equal(p.b['aria-expanded'],'true');
 const later=await c.seenOthersLater('target','en',new Set(),4,()=>true);assert.equal(JSON.stringify(later),snapshot);
 console.log('PASS expanded panel preserves matching sentences, newest-first order, and immediate feedback');
 let ticks=0;const interval=setInterval(()=>ticks++,0);let go=true;const work=c.seenOthersLater('missing','en',new Set(),4,()=>go);setTimeout(()=>go=false,0);assert.equal(await work,null);clearInterval(interval);assert(ticks>0);
 console.log('PASS long archive scan yields and cancels');
 const p2=panel();activePanel=p2.p;c.bindSeen({},null,'target','en');const a=p2.b.onclick();await p2.b.onclick();await a;assert(!p2.p.html);assert.equal(p2.b['aria-expanded'],'false');
 const p3=panel();activePanel=p3.p;c.bindSeen({},null,'missing','en');const b=p3.b.onclick();p3.p.isConnected=false;await b;assert(!p3.p.html);
 console.log('PASS close/reopen and switching words cannot overwrite another panel');
 const p4=panel();activePanel=p4.p;c.bindSeen({},null,'missing','en');await p4.b.onclick();assert.equal(p4.body.textContent,'Bu kelime için cümle bulunamadı.');assert.equal(p4.b['aria-expanded'],'true');
 console.log('PASS no-results state and controls');
 const p5=panel();activePanel=p5.p;const saved=Array.from({length:4},(_,i)=>({id:'s'+i,n:'Saved',s:'Saved sentence '+i}));reads=0;c.bindSeen({seen:saved},null,'target','en');await p5.b.onclick();assert.equal(reads,0);assert(p5.p.html.includes('Saved sentence 0'));assert(p5.p.html.includes('ders silindi'));
 console.log('PASS four saved sentences preserve existing content without archive scan');
 assert(s.includes('${seenPendingHtml(w,base)}'));assert(s.includes('fill();bindSeen(w,base,word,l)'));assert(!s.includes('${seenHtml(w,base,word)}'));
 console.log('PASS actual card-open path uses deferred search');
 const lex={};for(let i=0;i<14273;i++)lex['en:entry'+i]={w:'entry'+i};lex['en:here']={};lex['en:work']={};lex['en:world']={};
 let scans=0;D.words=new Proxy(lex,{ownKeys(t){scans++;return Reflect.ownKeys(t)}});assert.equal(c.lxTypoSuggest('here','en'),'');assert.equal(c.lxTypoSuggest('theworld','en'),'the world');assert.equal(c.lxTypoSuggest('work','en'),'');assert.equal(c.lxTypoSuggest('random','de'),'');assert.equal(scans,0);
 delete D.words['en:world'];D.words['en:word']={};assert.equal(c.lxTypoSuggest('theworld','en'),'');assert.equal(c.lxTypoSuggest('theword','en'),'the word');assert.equal(scans,0);
 console.log('PASS spelling check uses direct word lookups, no 14,273-key scan; replacements immediately visible');

 const text='Target is first. '+('A long ordinary sentence. ').repeat(20000),median=arr=>arr.sort((a,b)=>a-b)[Math.floor(arr.length/2)],oldMs=[],newMs=[];
 for(let i=0;i<30;i++){let n=performance.now();oldSentence(text,'target');oldMs.push(performance.now()-n);n=performance.now();c.sentenceOf(text,'target');newMs.push(performance.now()-n)}
 console.log('Benchmark first matching sentence (20,001 sentences): old '+median(oldMs).toFixed(3)+'ms, new '+median(newMs).toFixed(3)+'ms (Node VM)');
})().catch(e=>{console.error(e);process.exitCode=1});
