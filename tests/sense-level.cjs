// v399: anlam başına seviye: gitmek=5 (yazılmaz/bilinen renk), hamle=3 (yazılır, l3 rengi); tüm diller
const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});const p=await(await b.newContext({serviceWorkers:'block'})).newPage();let bad=[];
await p.route(/translate|wiktionary|youtube|googleapis|ytimg/,r=>r.abort());
await p.goto('http://localhost:8123/index.html');await p.waitForFunction(()=>window.booted);
for(const [L,w] of [['en','go'],['de','gehen'],['ru','идти']]){
const r=await p.evaluate(([L,w])=>{D.lang=L;D.readerPrefs={gloss:'learn'};D.words[L+':'+w]={w,l:L,s:1,lv:3,tr:'gitmek / hamle yapmak',sl:{0:5,1:3}};
 const mk=()=>{const d=document.createElement('div');d.innerHTML='<span class="w s1 l3">'+w+'</span>';document.body.append(d);return d};
 const a=mk(),c=mk();lxDecorate(a,L,()=>'Ben eve gitmek istiyorum');lxDecorate(c,L,()=>'Şimdi hamle yapmak sırası');
 const sa=a.firstChild,sc=c.firstChild;return{ga:sa.dataset.gl||'',ca:sa.className,gc:sc.dataset.gl||'',cc:sc.className}},[L,w]);
 const ok=r.ga===''&&/s2/.test(r.ca)&&r.gc.length>0&&/s1/.test(r.cc)&&/l3/.test(r.cc);if(!ok)bad.push(L+' '+JSON.stringify(r))}
console.log(bad.length?'FAIL '+bad.join('\n'):'PASS');await b.close();process.exit(bad.length?1:0)})();
