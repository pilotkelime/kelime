const fs=require('fs'),vm=require('vm');const g={addEventListener(){},console,setTimeout(){}};g.window=g;vm.createContext(g);try{vm.runInContext(fs.readFileSync('/home/claude/kelime/lqcats.js','utf8'),g)}catch(e){}
const [,,dir,idsJson]=process.argv,ids=JSON.parse(idsJson),K=JSON.parse(fs.readFileSync('katalog-eski.json','utf8'));
const L=s=>{if(s==null||s==='')return 0;if(typeof s==='number')return s>=1&&s<=6?Math.round(s):0;const t=String(s).toLowerCase(),b=/begin/.test(t)?1:/inter/.test(t)?3:/adv/.test(t)?5:0;if(/^[1-6]$/.test(t))return +t;return b?b+(/2/.test(t)?1:0):0};
const TL=n=>{const m=/\b(A1|A2|B1|B2|C1|C2)\b/i.exec(n);return m?['A1','A2','B1','B2','C1','C2'].indexOf(m[1].toUpperCase())+1:/beginner|anfänger/i.test(n)?1:/intermediate/i.test(n)?3:/advanced|fortgeschritt/i.test(n)?5:0};
const by=new Map(K.courses.map(c=>[c.k,c]));let add=0,dup=0;
for(const [name,id] of Object.entries(ids)){const b=fs.readFileSync(dir+'/'+name);
 let p=b.indexOf('"courses":')+10;while(b[p]!==91)p++;p++;for(;;){while(b[p]===44||b[p]===32||b[p]===10||b[p]===13)p++;if(b[p]===93)break;const s=p;let d=0,q=false;for(;;p++){const c=b[p];if(q){if(c===92)p++;else if(c===34)q=false}else if(c===34)q=true;else if(c===123||c===91)d++;else if(c===125||c===93){if(--d===0){p++;break}}}
  const C=JSON.parse(b.subarray(s,p).toString('utf8'));const ls=(C.lessons||[]).filter(x=>x.lqid);if(!C.lqid||!ls.length)continue;const k=C.l+':'+C.lqid;
  const T=C.cat==='LingQ Guided'?'Temel Kurslar':g.lqCatOfTags(C),tagcat=(C.cat&&!/LingQ/.test(C.cat)&&C.cat!=='')?C.cat:'',cat=T!=='Diğer'?T:(tagcat||'Diğer');
  const e={k,l:C.l,n:String(C.n).slice(0,140),lqid:C.lqid,lvl:L(C.lvl)||L(ls[0].lvl)||TL(C.n+' '+(C.tags||[]).join(' ')),cat,cover:/^https:\/\//.test(C.cover||'')?C.cover:'',desc:String(C.desc||'').slice(0,160),nl:ls.length,na:ls.filter(x=>x.au||x.yt).length,lk:+C.likes||0,p:id,o:s,z:p-s,les:ls.map(x=>[x.lqid,String(x.n||'').slice(0,90),Math.round(+x.dur||0),x.au?1:x.yt?2:0])};
  const o=by.get(k);if(o){dup++;if(o.nl>=e.nl)continue}by.set(k,e);add++}}
const cs=[...by.values()],out=JSON.stringify({v:2,at:Date.now(),courses:cs});fs.writeFileSync('lexora-depo-katalog.json',out);
for(const l of ['en','de','ru','el']){const x=cs.filter(c=>c.l===l),m={};x.forEach(c=>m[c.cat]=(m[c.cat]||0)+1);console.log(l,x.length,'kurs',x.reduce((s,c)=>s+c.nl,0),'ders','sesli',x.reduce((s,c)=>s+c.na,0),'seviyesiz',x.filter(c=>!c.lvl).length,JSON.stringify(m))}
console.log('eklenen',add,'yinelenen',dup,'boyut',Buffer.byteLength(out));
// doğrulama: her yeni kursun bayt aralığı dosyadan okununca aynı kurs
for(const c of cs.filter(c=>Object.values(ids).includes(c.p))){const nm=Object.keys(ids).find(n=>ids[n]===c.p),b=fs.readFileSync(dir+'/'+nm),C=JSON.parse(b.subarray(c.o,c.o+c.z).toString('utf8'));if(C.lqid!==c.lqid||C.lessons.filter(x=>x.lqid).length!==c.nl)throw Error('aralık '+c.k)}console.log('aralıklar doğru')
