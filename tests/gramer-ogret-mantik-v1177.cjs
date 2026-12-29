// v1177 (G17; Pilot 29.12: "akuzatif deyip parantez içinde i hali gibi biraz daha açıklayıcı"): tarayıcısız mantık testi.
// Her dilin her gramer sorusunda: terim Türkçe karşılığını bir kez alır, HTML bozulmaz, "Kuralı öğren" kartı vardır. Ekran resmindeki soru Akkusativ kartını açar.
const vm=require('vm'),fs=require('fs'),assert=require('assert'),R=__dirname+'/../';
const el=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k==='style'||k==='dataset'?{}:k==='classList'?{add(){},remove(){},toggle(){},contains(){return false}}:k==='querySelectorAll'?()=>[]:el(),apply:()=>el()});
const c={console,setTimeout,clearTimeout,localStorage:{getItem(){return null},setItem(){},removeItem(){}},navigator:{},location:{href:'',search:'',hash:''},addEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}})};
c.document={getElementById:()=>null,querySelector:()=>null,querySelectorAll:()=>[],createElement:()=>el(),addEventListener(){},body:el(),documentElement:el()};c.window=c;c.self=c;vm.createContext(c);
vm.runInContext("var esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;');var lxIcon=n=>'<svg></svg>';",c);
for(const f of['gramer.js','gramerneden.js','gramerkart.js','gramerkartek.js','gramerogret.js'])vm.runInContext(fs.readFileSync(R+f,'utf8'),c,{filename:f});
const E=s=>vm.runInContext(s,c),G=c.lxGrGloss,LN=E('Object.keys(GR)');
// her dilin karşılık listesi ve kartları var (sonra eklenen dil de)
for(const l of LN){assert(c.LX_GR_GLOSS[l]&&c.LX_GR_GLOSS[l].length>10,'GLOSS yok: '+l);assert(c.LX_GR_CARD[l],'CARD yok: '+l)}
let n=0;for(const l of LN)for(const x of E(`grBank('${l}')`)){n++;const h=G(E(`esc(${JSON.stringify(x.ex)})`),l);
 assert.equal((h.match(/<span/g)||[]).length,(h.match(/<\/span>/g)||[]).length,x.id);assert(!/\)\s*<span class="gr-trm">/.test(h)&&!/\(\s*<span/.test(h),'çift karşılık '+x.id);
 const k=c.lxGrLearn(x,l);assert(k&&k.t,'kart yok '+l+':'+x.id);assert(c.lxGrLearnHtml(k,l).length>40)}
assert(n>900,'soru sayısı '+n);
for(const k in E('GRL')){const own=/^d/.test(k)?'de':'en';if(k==='an')continue;assert(c.lxGrLearn({tp:'L-'+k,ex:''},own),'ders kalıbı kartsız L-'+k)}
for(const l in E('GR_PLAN'))for(const t of E('GR_PLAN')[l])assert(c.lxGrLearn({tp:t[0],ex:''},l),'plan kartsız '+t[0]);
// karşılıklar
assert.equal(G('çoğul Akkusativde biçimi welche olur.','de'),'çoğul Akkusativde <span class="gr-trm">(-i hâli)</span> biçimi welche olur.');
assert.equal(G('Dativ hâlinde dem; Dativ yine.','de'),'Dativ <span class="gr-trm">(-e)</span> hâlinde dem; Dativ yine.');
assert(/Genitiv <span class="gr-trm">\(-in hâli\)<\/span>/.test(G('Genitiv ister.','de')));assert(/Nominativ <span class="gr-trm">\(yalın hâl\)<\/span>/.test(G('Özne Nominativ olur.','de')));
assert.equal(G('Akkusativ (-i) gerekir.','de'),'Akkusativ (-i) gerekir.','yazıda karşılık varsa eklenmez');
assert(/past simple <span class="gr-trm">/.test(G('Burada past simple gerekir.','en')));
// ekran resmindeki soru (Pilot 29.12): welche / Akkusativ çoğul → Akkusativ kartı, tabloda Akkusativ satırı vurgulu
const x={tp:'indef',pre:'Und ',ans:'welche',post:' Sprachen sprichst du, Nico?',ex:'welcher, der gibi çekilir; çoğul Akkusativde biçimi welche olur.',opts:['welche','welcher','welchen','welches'],w:['','Eril tekil ya da Genitiv çoğul biçimidir; burada Akkusativ çoğul gerekir.','',''],l:'de'};
const k=c.lxGrLearn(x,'de');assert.equal(k.t,'Akkusativ');assert.equal(k.tb.hl,1);const h=c.lxGrLearnHtml(k,'de');assert(/class="hl"/.test(h)&&/-i hâli/.test(h)&&/Akılda tut/.test(h),h.slice(0,300));
assert(/Kuralı öğren: <b>Akkusativ<\/b>/.test(c.lxGrLearnBtn(x,'de')));
console.log('PASS gramer-ogret-mantik-v1177 ('+n+' soru)');
