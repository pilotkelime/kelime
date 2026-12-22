// toplanan paketi temizler, kategori verir, ≤5 MB'lık dosyalara böler. kullanım: node split.cjs girdi dil-adı
const fs=require('fs'),vm=require('vm');const [,,inp,lname]=process.argv;
const src=fs.readFileSync('/home/claude/kelime/lqcats.js','utf8');const g={window:{},addEventListener(){},console,setTimeout(){}};g.window=g;vm.createContext(g);try{vm.runInContext(src,g)}catch(e){console.log('uyarı',e.message)}
const P=JSON.parse(fs.readFileSync(inp,'utf8'));const by={};let drop=0;
for(const C of P.courses){const n=C.lessons.length;C.lessons=C.lessons.filter(x=>(x.sents&&x.sents.length)||x.t);drop+=n-C.lessons.length;if(!C.lessons.length)continue;delete C.total;C.cat=g.lqCatOfTags(C);(by[C.cat]=by[C.cat]||[]).push(C)}
console.log(Object.entries(by).map(([k,v])=>k+':'+v.length).join(' '),'atılan',drop);
const slug=s=>s.toLocaleLowerCase('tr').replace(/[çğıöşü]/g,c=>({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u'}[c])).replace(/[^a-z0-9]+/g,'-');
let files=[],cur=[],sz=0,i=1;const LIM=5e6;const flush=()=>{if(!cur.length)return;const f=`lexora-lingq-${lname}-ek-${String(i++).padStart(2,'0')}.json`;fs.writeFileSync(f,JSON.stringify({kind:'kelime-dersleri',v:2,from:'lingq',at:Date.now(),courses:cur}));files.push([f,fs.statSync(f).size,cur.length,cur.reduce((n,c)=>n+c.lessons.length,0)]);cur=[];sz=0};
for(const k of Object.keys(by).sort())for(const C of by[k]){const b=Buffer.byteLength(JSON.stringify(C));if(sz+b>LIM)flush();cur.push(C);sz+=b}flush();console.table(files);
